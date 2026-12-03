import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { WebSocket } from 'ws';
import { createMythosForgeApp } from '../../server.ts';
import type {
  Campaign,
  CharacterSheet,
  CombatRoomState,
  ConnectedRoomUser,
  MapToken,
  StagedMonsterEntry,
} from '../types/ttrpg.ts';
import {
  getPersonalRoomIdForUser,
  type AuthenticatedUser,
} from './auth.ts';
import { rollServerDiceFormula } from './combatDice.ts';
import type { CombatRealtimeHubOptions } from './combatRealtimeHub.ts';
import { attachWebSocketUpgradeGuard } from './securityMiddleware.ts';

const aliceGm: AuthenticatedUser = {
  uid: 'uid_alice_gm',
  email: 'alice.gm@example.com',
  emailVerified: true,
  name: 'Alice GM',
  isAdmin: false,
};

const bobPlayer: AuthenticatedUser = {
  uid: 'uid_bob_p1',
  email: 'bob.p1@example.com',
  emailVerified: true,
  name: 'Bob Player',
  isAdmin: false,
};

const carolPlayer: AuthenticatedUser = {
  uid: 'uid_carol_p2',
  email: 'carol.p2@example.com',
  emailVerified: true,
  name: 'Carol Player',
  isAdmin: false,
};

const malloryOutsider: AuthenticatedUser = {
  uid: 'uid_mallory_out',
  email: 'mallory@example.com',
  emailVerified: true,
  name: 'Mallory Outsider',
  isAdmin: false,
};

const unverifiedUser: AuthenticatedUser = {
  uid: 'uid_unverified_p3',
  email: 'unverified@example.com',
  emailVerified: false,
  name: 'Unverified User',
  isAdmin: false,
};

const TOKENS: Record<string, AuthenticatedUser> = {
  'tok-alice': aliceGm,
  'tok-bob': bobPlayer,
  'tok-carol': carolPlayer,
  'tok-mallory': malloryOutsider,
  'tok-unverified': unverifiedUser,
};

const stagedBoss: StagedMonsterEntry = {
  monsterId: 'mon-lich',
  name: 'Archlich',
  system: '5e-2024',
  sourceBook: 'Monster Manual',
  crOrLevel: 'CR 21',
  creatureType: 'Undead',
  size: 'Medium',
  sizeSquares: 1,
  ac: 17,
  hpMax: 135,
  initMod: 3,
  speed: '30 ft.',
  color: '#7c3aed',
  summary: 'Hidden boss staged on DM deck',
  actionsSummary: 'Paralyzing Touch',
  quantity: 1,
};

function makeFixtureData() {
  const campaign: Campaign = {
    id: 'camp-obsidian',
    name: 'Obsidian Sanctum',
    system: '5e-2024',
    dmUid: aliceGm.uid,
    dmName: aliceGm.name,
    description: 'Multiplayer combat test campaign',
    inviteCode: 'OBSID-9911',
    roomId: 'room-obsidian',
    status: 'Active',
    players: [
      {
        id: 'cp-bob',
        userId: bobPlayer.uid,
        playerName: bobPlayer.name,
        characterId: 'char-bob',
        characterName: 'Bram',
        joinedAt: '2026-12-01',
      },
      {
        id: 'cp-carol',
        userId: carolPlayer.uid,
        playerName: carolPlayer.name,
        characterId: 'char-carol',
        characterName: 'Lyra',
        joinedAt: '2026-12-01',
      },
    ],
    onDeckMonsters: [stagedBoss],
    createdAt: '2026-12-01',
  };

  const bobChar = {
    id: 'char-bob',
    ownerUid: bobPlayer.uid,
    campaignId: campaign.id,
    name: 'Bram',
    system: '5e-2024',
  } as CharacterSheet;

  const carolChar = {
    id: 'char-carol',
    ownerUid: carolPlayer.uid,
    campaignId: campaign.id,
    name: 'Lyra',
    system: '5e-2024',
  } as CharacterSheet;

  const bobToken: MapToken = {
    id: 'tok-bob',
    characterId: bobChar.id,
    name: 'Bram',
    kind: 'pc',
    system: '5e-2024',
    x: 2,
    y: 2,
    sizeSquares: 1,
    color: '#2563eb',
    hpCurrent: 40,
    hpMax: 40,
    ac: 17,
    initiative: 12,
    initMod: 2,
    actionsRemaining: 1,
    maxActions: 1,
    conditions: [],
    ownerUid: bobPlayer.uid,
    ownerName: bobPlayer.name,
  };

  const carolToken: MapToken = {
    ...bobToken,
    id: 'tok-carol',
    characterId: carolChar.id,
    name: 'Lyra',
    x: 4,
    y: 2,
    initMod: 4,
    initiative: 15,
    ownerUid: carolPlayer.uid,
    ownerName: carolPlayer.name,
  };

  const goblinToken: MapToken = {
    ...bobToken,
    id: 'tok-goblin',
    characterId: undefined,
    name: 'Shadow Goblin',
    kind: 'npc',
    x: 8,
    y: 6,
    hpCurrent: 12,
    hpMax: 12,
    ac: 15,
    initMod: 3,
    initiative: 10,
    ownerUid: undefined,
    ownerName: undefined,
  };

  const room: CombatRoomState = {
    roomId: campaign.roomId,
    ownerUid: aliceGm.uid,
    campaignId: campaign.id,
    name: 'Obsidian Vault',
    playersCanViewMap: true,
    system: '5e-2024',
    gridCols: 16,
    gridRows: 12,
    round: 1,
    activeTurnIndex: 0,
    tokens: [bobToken, carolToken, goblinToken],
    terrain: { '5,5': 'wall' },
    fog: { '8,6': true },
    aoeTemplates: [],
    rollLog: [],
    connectedUsers: [],
    onDeckMonsters: [stagedBoss],
  };

  return { campaign, bobChar, carolChar, room };
}

interface TestWsMessage {
  kind: string;
  [key: string]: unknown;
}

class TestWsClient {
  readonly ws: WebSocket;
  readonly messages: TestWsMessage[] = [];
  private waiters: Array<(msg: TestWsMessage) => void> = [];

  constructor(ws: WebSocket) {
    this.ws = ws;
    ws.on('message', (raw) => {
      const parsed = JSON.parse(raw.toString('utf-8')) as TestWsMessage;
      this.messages.push(parsed);
      const pending = [...this.waiters];
      this.waiters = [];
      for (const w of pending) w(parsed);
    });
  }

  send(payload: Record<string, unknown>) {
    this.ws.send(JSON.stringify(payload));
  }

  clearMessages() {
    this.messages.length = 0;
  }

  async waitFor(
    predicate: (msg: TestWsMessage) => boolean,
    timeoutMs = 3000
  ): Promise<TestWsMessage> {
    const existing = this.messages.find(predicate);
    if (existing) return existing;

    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error(`Timed out waiting for WS message. Received: ${JSON.stringify(this.messages)}`));
      }, timeoutMs);

      const check = (msg: TestWsMessage) => {
        if (predicate(msg)) {
          clearTimeout(timer);
          resolve(msg);
        } else {
          this.waiters.push(check);
        }
      };
      this.waiters.push(check);
    });
  }

  async close(): Promise<void> {
    if (this.ws.readyState === WebSocket.CLOSED) return;
    await new Promise<void>((resolve) => {
      this.ws.once('close', () => resolve());
      this.ws.close();
    });
  }
}

async function startRealtimeTestServer(combatHubOptions?: CombatRealtimeHubOptions) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mythosforge-rt-test-'));
  const { app, combatHub } = createMythosForgeApp({
    verifyToken: async (token) => TOKENS[token] ?? null,
    pdfsDir: tmpDir,
    combatHubOptions: {
      heartbeatIntervalMs: 0,
      disconnectGraceMs: 80,
      ...combatHubOptions,
    },
  });

  const fixture = makeFixtureData();
  combatHub.registerCampaign(fixture.campaign);
  combatHub.registerCharacter(fixture.bobChar);
  combatHub.registerCharacter(fixture.carolChar);
  combatHub.registerRoom(fixture.room, [aliceGm.uid, bobPlayer.uid, carolPlayer.uid]);

  const server = http.createServer(app);
  attachWebSocketUpgradeGuard(server, {
    isProduction: true,
    handleAuthorizedUpgrade: (req, socket, head) =>
      combatHub.handleUpgrade(req, socket, head),
  });

  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve());
  });
  const addr = server.address();
  assert.ok(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  const wsBaseUrl = `ws://127.0.0.1:${addr.port}`;

  async function requestTicket(
    token: string,
    roomId = fixture.campaign.roomId,
    characterId?: string
  ) {
    const res = await fetch(`${baseUrl}/api/combat/ws-ticket`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ roomId, characterId }),
    });
    const body = (await res.json()) as Record<string, unknown>;
    return { status: res.status, body };
  }

  async function connectClient(
    token: string,
    options?: { roomId?: string; characterId?: string; lastSeq?: number }
  ): Promise<TestWsClient> {
    const { status, body } = await requestTicket(
      token,
      options?.roomId ?? fixture.campaign.roomId,
      options?.characterId
    );
    assert.equal(status, 200, `Expected 200 ticket for ${token}, got ${status}: ${JSON.stringify(body)}`);
    const wsPath = String(body.wsPath);
    const fullUrl =
      options?.lastSeq !== undefined
        ? `${wsBaseUrl}${wsPath}&lastSeq=${options.lastSeq}`
        : `${wsBaseUrl}${wsPath}`;

    const ws = new WebSocket(fullUrl);
    const client = new TestWsClient(ws);
    await new Promise<void>((resolve, reject) => {
      ws.once('open', () => resolve());
      ws.once('error', reject);
    });
    await client.waitFor((m) => m.kind === 'snapshot');
    return client;
  }

  return {
    baseUrl,
    wsBaseUrl,
    port: addr.port,
    combatHub,
    fixture,
    requestTicket,
    connectClient,
    close: async () => {
      combatHub.close();
      await new Promise<void>((resolve) => server.close(() => resolve()));
      fs.rmSync(tmpDir, { recursive: true, force: true });
    },
  };
}

test('server-side cryptographic dice formula parser evaluates valid dice and rejects abusive expressions', () => {
  const det = rollServerDiceFormula('2d20kh1+5', (() => {
    const seq = [4, 18];
    let i = 0;
    return () => seq[i++ % seq.length];
  })());
  assert.ok(det);
  assert.deepEqual(det.rolls, [4, 18]);
  assert.deepEqual(det.keptRolls, [18]);
  assert.equal(det.total, 23);
  assert.equal(det.formula, '2d20kh1+5');

  const disadv = rollServerDiceFormula('2d20kl1-2', (() => {
    const seq = [17, 3];
    let i = 0;
    return () => seq[i++ % seq.length];
  })());
  assert.ok(disadv);
  assert.deepEqual(disadv.keptRolls, [3]);
  assert.equal(disadv.total, 1);

  assert.equal(rollServerDiceFormula('999d20'), null);
  assert.equal(rollServerDiceFormula('1d1'), null);
  assert.equal(rollServerDiceFormula('javascript:alert(1)'), null);
});

test('WS ticket issuance and upgrade enforce authentication, verified email, campaign membership, single-use tickets, and block role spoofing', async () => {
  const srv = await startRealtimeTestServer();
  try {
    // Unauthenticated ticket request -> 401
    const noAuth = await fetch(`${srv.baseUrl}/api/combat/ws-ticket`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roomId: srv.fixture.campaign.roomId }),
    });
    assert.equal(noAuth.status, 401);

    // Unverified email -> 403
    const unverifiedRes = await srv.requestTicket('tok-unverified');
    assert.equal(unverifiedRes.status, 403);

    // Non-member outsider -> 403
    const outsiderRes = await srv.requestTicket('tok-mallory');
    assert.equal(outsiderRes.status, 403);

    // Legitimate player ticket derives Player role (ignores any spoofed query/body role)
    const bobTicketRes = await srv.requestTicket('tok-bob', srv.fixture.campaign.roomId, 'char-bob');
    assert.equal(bobTicketRes.status, 200);
    assert.equal(bobTicketRes.body.role, 'Player');

    // Spoofed ?role=GM appended to /ws/combat is rejected at HTTP upgrade
    const spoofedUpgrade = await new Promise<string>((resolve, reject) => {
      const sock = net.createConnection({ host: '127.0.0.1', port: srv.port }, () => {
        sock.write(
          [
            `GET ${String(bobTicketRes.body.wsPath)}&role=GM HTTP/1.1`,
            `Host: 127.0.0.1:${srv.port}`,
            'Upgrade: websocket',
            'Connection: Upgrade',
            'Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==',
            'Sec-WebSocket-Version: 13',
            '',
            '',
          ].join('\r\n')
        );
      });
      let out = '';
      sock.on('data', (c) => (out += c.toString('utf-8')));
      sock.on('end', () => resolve(out));
      sock.on('close', () => resolve(out));
      sock.on('error', reject);
    });
    assert.match(spoofedUpgrade, /^HTTP\/1\.1 401 Unauthorized/);

    // First legitimate WS connection consumes the single-use ticket
    const ws1 = new WebSocket(`${srv.wsBaseUrl}${String(bobTicketRes.body.wsPath)}`);
    await new Promise<void>((resolve, reject) => {
      ws1.once('open', () => resolve());
      ws1.once('error', reject);
    });

    // Reusing the exact same ticket MUST be rejected with 401
    const reuseStatus = await new Promise<number>((resolve) => {
      const ws2 = new WebSocket(`${srv.wsBaseUrl}${String(bobTicketRes.body.wsPath)}`);
      ws2.once('unexpected-response', (_req, res) => resolve(res.statusCode ?? 0));
      ws2.once('open', () => {
        ws2.close();
        resolve(200);
      });
    });
    assert.equal(reuseStatus, 401);
    ws1.close();
  } finally {
    await srv.close();
  }
});

test('simultaneous GM + 2 Players stay synchronized across initiative, turns, server-side dice, token moves, maps, and GM fog-of-war permissions', async () => {
  // Deterministic dice sequence for server-authoritative rolls
  const d20Seq = [15, 7, 19, 14];
  let d20Idx = 0;
  const srv = await startRealtimeTestServer({
    rollD20: () => d20Seq[d20Idx++ % d20Seq.length],
    rollDie: () => 14,
  });

  const clients: TestWsClient[] = [];
  try {
    const gm = await srv.connectClient('tok-alice');
    const p1 = await srv.connectClient('tok-bob', { characterId: 'char-bob' });
    const p2 = await srv.connectClient('tok-carol', { characterId: 'char-carol' });
    clients.push(gm, p1, p2);

    // 1. All 3 clients observe synchronized live presence (GM + 2 Players)
    const p2Presence = await p2.waitFor(
      (m) =>
        (m.kind === 'presence' || m.kind === 'snapshot') &&
        Array.isArray(m.presence) &&
        (m.presence as ConnectedRoomUser[]).length === 3
    );
    assert.equal((p2Presence.presence as ConnectedRoomUser[]).length, 3);

    // 2. Fog-of-war & DM deck redaction on initial snapshot:
    // GM sees fogged Shadow Goblin + onDeckMonsters; Players see NEITHER
    const gmSnap = gm.messages.find((m) => m.kind === 'snapshot')!;
    const p1Snap = p1.messages.find((m) => m.kind === 'snapshot')!;
    const gmRoom0 = gmSnap.room as CombatRoomState;
    const p1Room0 = p1Snap.room as CombatRoomState;

    assert.equal(gmRoom0.tokens.some((t) => t.id === 'tok-goblin'), true);
    assert.equal((gmRoom0.onDeckMonsters ?? []).length, 1);
    assert.equal(p1Room0.tokens.some((t) => t.id === 'tok-goblin'), false);
    assert.equal(p1Room0.onDeckMonsters, undefined);

    // 3. Player attempting GM-only fog/turn/initiative events is rejected with 403 GM_REQUIRED
    p1.send({
      kind: 'event',
      eventId: 'evt-p1-hack-fog',
      type: 'fog:clear-all',
      payload: { role: 'GM' },
    });
    const fogDenied = await p1.waitFor(
      (m) => m.kind === 'error' && m.eventId === 'evt-p1-hack-fog'
    );
    assert.equal(fogDenied.status, 403);
    assert.equal(fogDenied.code, 'GM_REQUIRED');

    p2.send({
      kind: 'event',
      eventId: 'evt-p2-hack-turn',
      type: 'combat:next-turn',
      payload: {},
    });
    const turnDenied = await p2.waitFor(
      (m) => m.kind === 'error' && m.eventId === 'evt-p2-hack-turn'
    );
    assert.equal(turnDenied.status, 403);

    // 4. GM reveals fog at (8,6) -> Shadow Goblin becomes visible to both Players!
    gm.send({
      kind: 'event',
      eventId: 'evt-gm-reveal-goblin',
      type: 'fog:toggle',
      payload: { key: '8,6', hidden: false },
    });
    const p1Reveal = await p1.waitFor(
      (m) => m.kind === 'event' && m.eventId === 'evt-gm-reveal-goblin'
    );
    const p2Reveal = await p2.waitFor(
      (m) => m.kind === 'event' && m.eventId === 'evt-gm-reveal-goblin'
    );
    assert.equal(
      (p1Reveal.room as CombatRoomState).tokens.some((t) => t.id === 'tok-goblin'),
      true
    );
    assert.equal(
      (p2Reveal.room as CombatRoomState).tokens.some((t) => t.id === 'tok-goblin'),
      true
    );

    // 5. Server-authoritative initiative roll synchronizes identical order to all 3 clients
    gm.send({
      kind: 'event',
      eventId: 'evt-gm-init',
      type: 'combat:roll-initiative',
      payload: {},
    });
    const [gmInit, p1Init, p2Init] = await Promise.all([
      gm.waitFor((m) => m.kind === 'event' && m.eventId === 'evt-gm-init'),
      p1.waitFor((m) => m.kind === 'event' && m.eventId === 'evt-gm-init'),
      p2.waitFor((m) => m.kind === 'event' && m.eventId === 'evt-gm-init'),
    ]);
    // d20Seq: Bob 15+2=17, Carol 7+4=11, Goblin 19+3=22 -> Order: Goblin (22), Bob (17), Carol (11)
    const expectedOrder = ['tok-goblin', 'tok-bob', 'tok-carol'];
    assert.deepEqual(
      (gmInit.room as CombatRoomState).tokens.map((t) => t.id),
      expectedOrder
    );
    assert.deepEqual(
      (p1Init.room as CombatRoomState).tokens.map((t) => t.id),
      expectedOrder
    );
    assert.deepEqual(
      (p2Init.room as CombatRoomState).tokens.map((t) => t.id),
      expectedOrder
    );

    // 6. Server-authoritative next turn synchronizes activeTurnIndex to all 3 clients
    gm.send({
      kind: 'event',
      eventId: 'evt-gm-turn-1',
      type: 'combat:next-turn',
      payload: {},
    });
    const [gmTurn, p1Turn, p2Turn] = await Promise.all([
      gm.waitFor((m) => m.kind === 'event' && m.eventId === 'evt-gm-turn-1'),
      p1.waitFor((m) => m.kind === 'event' && m.eventId === 'evt-gm-turn-1'),
      p2.waitFor((m) => m.kind === 'event' && m.eventId === 'evt-gm-turn-1'),
    ]);
    assert.equal((gmTurn.room as CombatRoomState).activeTurnIndex, 1);
    assert.equal((p1Turn.room as CombatRoomState).activeTurnIndex, 1);
    assert.equal((p2Turn.room as CombatRoomState).activeTurnIndex, 1);

    // 7. Token move ownership: Bob moves own token (allowed), tries Carol's token (denied 403)
    p1.send({
      kind: 'event',
      eventId: 'evt-bob-move-self',
      type: 'token:move',
      payload: { tokenId: 'tok-bob', x: 6, y: 5 },
    });
    const [gmMove, p2Move] = await Promise.all([
      gm.waitFor((m) => m.kind === 'event' && m.eventId === 'evt-bob-move-self'),
      p2.waitFor((m) => m.kind === 'event' && m.eventId === 'evt-bob-move-self'),
    ]);
    const bobOnGm = (gmMove.room as CombatRoomState).tokens.find((t) => t.id === 'tok-bob')!;
    const bobOnP2 = (p2Move.room as CombatRoomState).tokens.find((t) => t.id === 'tok-bob')!;
    assert.deepEqual({ x: bobOnGm.x, y: bobOnGm.y }, { x: 6, y: 5 });
    assert.deepEqual({ x: bobOnP2.x, y: bobOnP2.y }, { x: 6, y: 5 });

    p1.send({
      kind: 'event',
      eventId: 'evt-bob-move-carol',
      type: 'token:move',
      payload: { tokenId: 'tok-carol', x: 1, y: 1 },
    });
    const carolMoveDenied = await p1.waitFor(
      (m) => m.kind === 'error' && m.eventId === 'evt-bob-move-carol'
    );
    assert.equal(carolMoveDenied.status, 403);

    // 8. Server-authoritative chat:roll ignores spoofed client total (999) and computes 14+5=19
    p1.send({
      kind: 'event',
      eventId: 'evt-bob-roll',
      type: 'chat:roll',
      payload: {
        event: {
          id: 'roll-bob-sword',
          label: 'Longsword Attack',
          formula: '1d20+5',
          rolls: [20],
          total: 999,
        },
      },
    });
    const gmRollMsg = await gm.waitFor(
      (m) => m.kind === 'event' && m.eventId === 'evt-bob-roll'
    );
    const latestRoll = (gmRollMsg.room as CombatRoomState).rollLog[0];
    assert.equal(latestRoll.total, 19);
    assert.deepEqual(latestRoll.rolls, [14]);
    assert.equal(latestRoll.serverVerified, true);
    assert.equal(latestRoll.actorUid, bobPlayer.uid);

    // 9. Map sync with malicious URL sanitization
    gm.send({
      kind: 'event',
      eventId: 'evt-gm-map-load',
      type: 'map:load',
      payload: {
        id: 'map-crypt',
        name: 'Sunken Crypt',
        gridCols: 12,
        gridRows: 10,
        terrain: { '3,3': 'pillar' },
        fog: { '9,9': true },
        backgroundImageUrl: 'javascript:alert(1)',
        visibleToPlayers: true,
      },
    });
    const p2MapMsg = await p2.waitFor(
      (m) => m.kind === 'event' && m.eventId === 'evt-gm-map-load'
    );
    const p2MapRoom = p2MapMsg.room as CombatRoomState;
    assert.equal(p2MapRoom.name, 'Sunken Crypt');
    assert.equal(p2MapRoom.gridCols, 12);
    assert.equal(p2MapRoom.terrain['3,3'], 'pillar');
    assert.equal(p2MapRoom.backgroundImageUrl, undefined);
  } finally {
    await Promise.all(clients.map((c) => c.close()));
    await srv.close();
  }
});

test('presence disconnect grace period, reconnection, and lastSeq state recovery converge diverged clients', async () => {
  const srv = await startRealtimeTestServer({ disconnectGraceMs: 60 });
  const clients: TestWsClient[] = [];
  try {
    const gm = await srv.connectClient('tok-alice');
    const p1 = await srv.connectClient('tok-bob', { characterId: 'char-bob' });
    const p2 = await srv.connectClient('tok-carol', { characterId: 'char-carol' });
    clients.push(gm, p1);

    const p2Snap = p2.messages.find((m) => m.kind === 'snapshot')!;
    const seqBeforeDisconnect = Number(p2Snap.stateVersion);

    // Confirm GM sees all 3 participants online before Carol disconnects
    await gm.waitFor(
      (m) =>
        m.kind === 'presence' &&
        (m.presence as ConnectedRoomUser[]).length === 3
    );
    gm.clearMessages();

    // Carol disconnects abruptly
    await p2.close();

    // GM immediately sees Carol marked as 'reconnecting' during grace period
    const reconnectingMsg = await gm.waitFor(
      (m) =>
        m.kind === 'presence' &&
        (m.presence as ConnectedRoomUser[]).some(
          (u) => u.uid === carolPlayer.uid && u.status === 'reconnecting'
        )
    );
    assert.ok(reconnectingMsg);

    // After grace period expires (~60ms), Carol is cleanly removed from active presence
    const offlineMsg = await gm.waitFor(
      (m) =>
        m.kind === 'presence' &&
        !(m.presence as ConnectedRoomUser[]).some((u) => u.uid === carolPlayer.uid)
    );
    assert.equal((offlineMsg.presence as ConnectedRoomUser[]).length, 2);

    // While Carol is offline, GM advances 2 turns and moves Bob's token (3 mutations)
    gm.send({ kind: 'event', eventId: 'evt-miss-1', type: 'combat:next-turn', payload: {} });
    await gm.waitFor((m) => m.kind === 'ack' && m.eventId === 'evt-miss-1');
    gm.send({ kind: 'event', eventId: 'evt-miss-2', type: 'combat:next-turn', payload: {} });
    await gm.waitFor((m) => m.kind === 'ack' && m.eventId === 'evt-miss-2');
    gm.send({
      kind: 'event',
      eventId: 'evt-miss-3',
      type: 'token:move',
      payload: { tokenId: 'tok-bob', x: 7, y: 7 },
    });
    const lastGmEvt = await gm.waitFor((m) => m.kind === 'event' && m.eventId === 'evt-miss-3');
    const expectedSeq = Number(lastGmEvt.seq);

    // Carol reconnects supplying lastSeq -> receives recovery snapshot with exact converged state
    const p2Reconnected = await srv.connectClient('tok-carol', {
      characterId: 'char-carol',
      lastSeq: seqBeforeDisconnect,
    });
    clients.push(p2Reconnected);

    const recoveredSnap = p2Reconnected.messages.find((m) => m.kind === 'snapshot')!;
    assert.equal(recoveredSnap.stateVersion, expectedSeq);
    assert.equal(recoveredSnap.missedEventsCount, 3);
    const recoveredRoom = recoveredSnap.room as CombatRoomState;
    const gmRoom = lastGmEvt.room as CombatRoomState;
    assert.equal(recoveredRoom.round, gmRoom.round);
    assert.equal(
      recoveredRoom.tokens.find((t) => t.id === 'tok-bob')?.x,
      7
    );
    assert.equal(
      recoveredRoom.tokens.find((t) => t.id === 'tok-bob')?.y,
      7
    );

    // Also verify REST state recovery endpoint returns missed events
    const restRecovery = await fetch(
      `${srv.baseUrl}/api/combat/rooms/${srv.fixture.campaign.roomId}/state?sinceSeq=${seqBeforeDisconnect}`,
      { headers: { Authorization: 'Bearer tok-carol' } }
    );
    assert.equal(restRecovery.status, 200);
    const restBody = (await restRecovery.json()) as {
      stateVersion: number;
      missedEvents: unknown[];
      requiresFullResync: boolean;
    };
    assert.equal(restBody.stateVersion, expectedSeq);
    assert.equal(restBody.missedEvents.length, 3);
    assert.equal(restBody.requiresFullResync, false);
  } finally {
    await Promise.all(clients.map((c) => c.close()));
    await srv.close();
  }
});

test('duplicate event prevention (idempotency), payload validation, and rate limiting protect room integrity', async () => {
  const srv = await startRealtimeTestServer({
    eventRateLimitMax: 4,
    eventRateLimitWindowMs: 5000,
  });
  const clients: TestWsClient[] = [];
  try {
    const gm = await srv.connectClient('tok-alice');
    clients.push(gm);

    // 1. Idempotency: Sending the same eventId twice advances activeTurnIndex ONLY ONCE
    gm.send({
      kind: 'event',
      eventId: 'evt-idempotent-turn',
      type: 'combat:next-turn',
      payload: {},
    });
    const firstAck = await gm.waitFor(
      (m) => m.kind === 'ack' && m.eventId === 'evt-idempotent-turn'
    );
    assert.equal(firstAck.duplicate, false);
    const firstSeq = firstAck.seq;

    // Replay same eventId over REST endpoint -> returns duplicate: true, same seq, no second turn advance
    const replayRes = await fetch(
      `${srv.baseUrl}/api/combat/rooms/${srv.fixture.campaign.roomId}/events`,
      {
        method: 'POST',
        headers: {
          Authorization: 'Bearer tok-alice',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          eventId: 'evt-idempotent-turn',
          type: 'combat:next-turn',
          payload: {},
        }),
      }
    );
    assert.equal(replayRes.status, 200);
    const replayBody = (await replayRes.json()) as {
      duplicate: boolean;
      seq: number;
      room: CombatRoomState;
    };
    assert.equal(replayBody.duplicate, true);
    assert.equal(replayBody.seq, firstSeq);
    assert.equal(replayBody.room.activeTurnIndex, 1);

    // 2. Payload validation rejects invalid terrain / coordinates / oversized fog batches
    gm.send({
      kind: 'event',
      eventId: 'evt-bad-terrain',
      type: 'terrain:paint',
      payload: { key: '99,99', terrain: 'invalid-lava' },
    });
    const badTerrain = await gm.waitFor(
      (m) => m.kind === 'error' && m.eventId === 'evt-bad-terrain'
    );
    assert.equal(badTerrain.status, 400);
    assert.equal(badTerrain.code, 'INVALID_PAYLOAD');

    // 3. Rate limiter blocks bursts beyond maxRequests (4) with 429 RATE_LIMITED
    gm.send({
      kind: 'event',
      eventId: 'evt-rate-4',
      type: 'terrain:paint',
      payload: { key: '1,1', terrain: 'water' },
    });
    await gm.waitFor((m) => m.kind === 'ack' && m.eventId === 'evt-rate-4');

    gm.send({
      kind: 'event',
      eventId: 'evt-rate-5-blocked',
      type: 'terrain:paint',
      payload: { key: '1,2', terrain: 'water' },
    });
    const rateLimited = await gm.waitFor(
      (m) => m.kind === 'error' && m.eventId === 'evt-rate-5-blocked'
    );
    assert.equal(rateLimited.status, 429);
    assert.equal(rateLimited.code, 'RATE_LIMITED');
    assert.ok(typeof rateLimited.retryAfterMs === 'number' && rateLimited.retryAfterMs > 0);
  } finally {
    await Promise.all(clients.map((c) => c.close()));
    await srv.close();
  }
});

test('cold-start WebSocket room bootstrap verifies authoritative Firestore ownership and blocks attacker pre-claims', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mythosforge-bootstrap-sec-'));
  const coldRoomId = 'room-cold-authoritative';
  const { app, combatHub } = createMythosForgeApp({
    verifyToken: async (token) => TOKENS[token] ?? null,
    pdfsDir: tmpDir,
    combatHubOptions: {
      heartbeatIntervalMs: 0,
      verifyRoomOwnership: async (roomId) => {
        if (roomId === coldRoomId) {
          return {
            exists: true,
            ownerUid: aliceGm.uid,
            campaignId: 'camp-cold',
            memberUids: [aliceGm.uid, bobPlayer.uid],
            name: 'Authoritative Dungeon',
            system: '5e-2024',
          };
        }
        return { exists: false, memberUids: [] };
      },
    },
  });
  const server = http.createServer(app);
  attachWebSocketUpgradeGuard(server, {
    isProduction: true,
    handleAuthorizedUpgrade: (req, socket, head) =>
      combatHub.handleUpgrade(req, socket, head),
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const address = server.address();
  assert.ok(address && typeof address === 'object');
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    // 1. Mallory attempts to pre-claim Alice's cold room before Alice connects -> 403 FORBIDDEN
    const malloryAttack = await fetch(`${baseUrl}/api/combat/ws-ticket`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-mallory',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        roomId: coldRoomId,
        bootstrapRoom: {
          ownerUid: malloryOutsider.uid,
          memberUids: [malloryOutsider.uid],
        },
      }),
    });
    assert.equal(malloryAttack.status, 403);

    // 2. Bob (verified member) connects with a spoofed ownerUid -> gets Player role only, NOT GM
    const bobTicket = await fetch(`${baseUrl}/api/combat/ws-ticket`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-bob',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        roomId: coldRoomId,
        bootstrapRoom: {
          ownerUid: bobPlayer.uid,
        },
      }),
    });
    assert.equal(bobTicket.status, 200);
    const bobBody = (await bobTicket.json()) as { role: string };
    assert.equal(bobBody.role, 'Player');

    // 3. Alice (verified DM owner) connects -> receives GM role
    const aliceTicket = await fetch(`${baseUrl}/api/combat/ws-ticket`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-alice',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ roomId: coldRoomId }),
    });
    assert.equal(aliceTicket.status, 200);
    const aliceBody = (await aliceTicket.json()) as { role: string };
    assert.equal(aliceBody.role, 'GM');

    // 4. Non-existent room cannot be cold-bootstrapped even if caller claims ownerUid
    const nonexistentRes = await fetch(`${baseUrl}/api/combat/ws-ticket`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-mallory',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        roomId: 'room-does-not-exist',
        bootstrapRoom: { ownerUid: malloryOutsider.uid },
      }),
    });
    assert.equal(nonexistentRes.status, 403);
  } finally {
    combatHub.close();
    await new Promise<void>((resolve) => server.close(() => resolve()));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('production cold bootstrap blocks unverified non-personal rooms while allowing personal sandbox rooms and sanitizing token portraitUrl', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mythosforge-prod-bootstrap-'));
  const { app, combatHub } = createMythosForgeApp({
    verifyToken: async (token) => TOKENS[token] ?? null,
    pdfsDir: tmpDir,
    combatHubOptions: {
      heartbeatIntervalMs: 0,
      verifyRoomOwnership: undefined,
      allowUnverifiedRoomBootstrap: false,
    },
  });
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const address = server.address();
  assert.ok(address && typeof address === 'object');
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    // Non-personal room rejected without authoritative verification
    const blocked = await fetch(`${baseUrl}/api/combat/ws-ticket`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-mallory',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        roomId: 'room-unverified-campaign',
        bootstrapRoom: { ownerUid: malloryOutsider.uid },
      }),
    });
    assert.equal(blocked.status, 403);

    // Caller's own personal room succeeds and strips unsafe token portraitUrl
    const personalRoomId = getPersonalRoomIdForUser(aliceGm.uid);
    const personalRes = await fetch(`${baseUrl}/api/combat/ws-ticket`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-alice',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        roomId: personalRoomId,
        bootstrapRoom: {
          ownerUid: aliceGm.uid,
          tokens: [
            {
              id: 'tok-xss',
              name: 'XSS Token',
              kind: 'npc',
              system: '5e-2024',
              x: 1,
              y: 1,
              sizeSquares: 1,
              color: '#dc2626',
              hpCurrent: 10,
              hpMax: 10,
              ac: 12,
              initiative: 10,
              initMod: 0,
              actionsRemaining: 1,
              maxActions: 1,
              conditions: [],
              portraitUrl: 'javascript:alert(1)',
            },
            {
              id: 'tok-safe',
              name: 'Safe Token',
              kind: 'pc',
              system: '5e-2024',
              x: 2,
              y: 2,
              sizeSquares: 1,
              color: '#2563eb',
              hpCurrent: 20,
              hpMax: 20,
              ac: 15,
              initiative: 12,
              initMod: 2,
              actionsRemaining: 1,
              maxActions: 1,
              conditions: [],
              portraitUrl: '/images/hero.png',
            },
          ],
        },
      }),
    });
    assert.equal(personalRes.status, 200);

    const stateRes = await fetch(`${baseUrl}/api/combat/rooms/${personalRoomId}/state`, {
      headers: { Authorization: 'Bearer tok-alice' },
    });
    assert.equal(stateRes.status, 200);
    const stateBody = (await stateRes.json()) as { room: CombatRoomState };
    const xssTok = stateBody.room.tokens.find((t) => t.id === 'tok-xss');
    const safeTok = stateBody.room.tokens.find((t) => t.id === 'tok-safe');
    assert.equal(xssTok?.portraitUrl, undefined);
    assert.equal(safeTok?.portraitUrl, '/images/hero.png');
  } finally {
    combatHub.close();
    await new Promise<void>((resolve) => server.close(() => resolve()));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

