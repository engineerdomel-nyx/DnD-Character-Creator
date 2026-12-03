import assert from 'node:assert/strict';
import test from 'node:test';
import {
  canWriteCharacter,
  DM_COMBAT_SYNC_CHARACTER_FIELDS,
  getPersonalRoomIdForUser,
  sanitizeCampaignForUser,
  sanitizePortraitUrl,
  WsTicketStore,
  type AuthenticatedUser,
} from './auth.ts';
import {
  authorizeCampaignAction,
  authorizeCharacterAction,
  authorizeCombatRoomEvent,
  authorizeHomebrewAction,
  authorizeMapAction,
  authorizeSourcebookFileAction,
  authorizeWsUpgrade,
  detectSpoofedIdentityClaims,
  GM_ONLY_ROOM_EVENTS,
  PERMISSION_MATRIX,
  sanitizeCombatRoomForActor,
  stripUntrustedIdentityFields,
} from './permissions.ts';
import type {
  Campaign,
  CharacterSheet,
  CombatRoomState,
  HomebrewEntry,
  MapToken,
  StagedMonsterEntry,
  TacticalMap,
} from '../types/ttrpg.ts';

const aliceDm: AuthenticatedUser = {
  uid: 'uid_alice_dm',
  email: 'alice@example.com',
  emailVerified: true,
  name: 'Alice DM',
  isAdmin: false,
};

const bobPlayer: AuthenticatedUser = {
  uid: 'uid_bob_player',
  email: 'bob@example.com',
  emailVerified: true,
  name: 'Bob Player',
  isAdmin: false,
};

const carolPlayer: AuthenticatedUser = {
  uid: 'uid_carol_player',
  email: 'carol@example.com',
  emailVerified: true,
  name: 'Carol Player',
  isAdmin: false,
};

const malloryOutsider: AuthenticatedUser = {
  uid: 'uid_mallory_outsider',
  email: 'mallory@example.com',
  emailVerified: true,
  name: 'Mallory',
  isAdmin: false,
};

const unverifiedUser: AuthenticatedUser = {
  uid: 'uid_unverified',
  email: 'newbie@example.com',
  emailVerified: false,
  name: 'Unverified',
  isAdmin: false,
};

const stagedDragon: StagedMonsterEntry = {
  monsterId: 'mon-red-dragon',
  name: 'Adult Red Dragon',
  system: '5e-2024',
  sourceBook: 'Monster Manual',
  crOrLevel: 'CR 17',
  creatureType: 'Dragon',
  size: 'Huge',
  sizeSquares: 3,
  ac: 19,
  hpMax: 256,
  initMod: 0,
  speed: '40 ft., fly 80 ft.',
  color: '#b91c1c',
  summary: 'Boss encounter staged behind DM screen',
  actionsSummary: 'Fire Breath',
  quantity: 1,
};

const sampleCampaign: Campaign = {
  id: 'camp-citadel',
  name: 'Shattered Citadel',
  system: '5e-2024',
  dmUid: aliceDm.uid,
  dmName: 'Alice DM',
  description: 'Dark dungeon campaign',
  inviteCode: 'TOP-SECRET-777',
  roomId: 'room-citadel',
  status: 'Active',
  players: [
    {
      id: 'cp-bob',
      userId: bobPlayer.uid,
      playerName: 'Bob Player',
      characterId: 'char-bob',
      characterName: 'Bram',
      joinedAt: '2026-12-01',
    },
    {
      id: 'cp-carol',
      userId: carolPlayer.uid,
      playerName: 'Carol Player',
      characterId: 'char-carol',
      characterName: 'Lyra',
      joinedAt: '2026-12-01',
    },
  ],
  onDeckMonsters: [stagedDragon],
  createdAt: '2026-12-01',
};

const bobChar = {
  id: 'char-bob',
  ownerUid: bobPlayer.uid,
  campaignId: sampleCampaign.id,
  name: 'Bram',
  system: '5e-2024',
} as CharacterSheet;

const carolChar = {
  id: 'char-carol',
  ownerUid: carolPlayer.uid,
  campaignId: sampleCampaign.id,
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
  y: 3,
  sizeSquares: 1,
  color: '#2563eb',
  hpCurrent: 32,
  hpMax: 32,
  ac: 16,
  initiative: 14,
  initMod: 2,
  actionsRemaining: 1,
  maxActions: 1,
  conditions: [],
  ownerUid: bobPlayer.uid,
  ownerName: 'Bob Player',
};

const carolToken: MapToken = {
  ...bobToken,
  id: 'tok-carol',
  characterId: carolChar.id,
  name: 'Lyra',
  ownerUid: carolPlayer.uid,
  ownerName: 'Carol Player',
  x: 4,
  y: 3,
};

const goblinToken: MapToken = {
  ...bobToken,
  id: 'tok-goblin',
  characterId: undefined,
  name: 'Goblin Ambush',
  kind: 'npc',
  ownerUid: undefined,
  ownerName: undefined,
  x: 8,
  y: 6,
};

const sampleRoom: CombatRoomState = {
  roomId: 'room-citadel',
  ownerUid: aliceDm.uid,
  campaignId: sampleCampaign.id,
  name: 'Citadel Crypt',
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
  backgroundImageUrl: '/images/mf_hero_citadel.jpg',
  rollLog: [],
  connectedUsers: [],
  onDeckMonsters: [stagedDragon],
};

test('PERMISSION_MATRIX covers all core resources without gaps', () => {
  const resources = new Set(PERMISSION_MATRIX.map((r) => r.resource));
  for (const expected of [
    'compendium',
    'user_profile',
    'character',
    'campaign',
    'campaign_invite',
    'tactical_map',
    'combat_room',
    'combat_event',
    'ws_connection',
    'sourcebook_pdf',
    'homebrew',
  ]) {
    assert.ok(resources.has(expected as (typeof PERMISSION_MATRIX)[number]['resource']), `Missing ${expected}`);
  }
});

test('stripUntrustedIdentityFields and detectSpoofedIdentityClaims neutralize client privilege injection', () => {
  const spoofedBody = {
    tokenId: 'tok-bob',
    x: 4,
    y: 5,
    role: 'GM',
    ownerUid: aliceDm.uid,
    userId: aliceDm.uid,
    isAdmin: true,
    permissions: ['*'],
  };
  const clean = stripUntrustedIdentityFields(spoofedBody);
  assert.deepEqual(clean, { tokenId: 'tok-bob', x: 4, y: 5 });

  const flags = detectSpoofedIdentityClaims({
    headers: { 'x-role': 'GM', 'x-user-id': aliceDm.uid },
    query: { role: 'GM', ownerUid: aliceDm.uid },
    body: { isAdmin: true },
  });
  assert.ok(flags.includes('header:x-role'));
  assert.ok(flags.includes('header:x-user-id'));
  assert.ok(flags.includes('query:role'));
  assert.ok(flags.includes('query:ownerUid'));
  assert.ok(flags.includes('body:isAdmin'));
});

test('character authorization separates owner full edit/delete from DM scoped combat-sync and blocks others', () => {
  // Unauthenticated & unverified users blocked
  assert.equal(authorizeCharacterAction(null, 'read', bobChar, [sampleCampaign]).status, 401);
  assert.equal(
    authorizeCharacterAction(
      { ...unverifiedUser, uid: bobPlayer.uid },
      'update_full',
      bobChar,
      [sampleCampaign]
    ).code,
    'EMAIL_UNVERIFIED'
  );

  // Owner has full read, update, delete, but cannot reassign ownerUid
  assert.equal(authorizeCharacterAction(bobPlayer, 'read', bobChar, [sampleCampaign]).allowed, true);
  assert.equal(
    authorizeCharacterAction(bobPlayer, 'update_full', bobChar, [sampleCampaign], ['className', 'level']).allowed,
    true
  );
  assert.equal(
    authorizeCharacterAction(bobPlayer, 'update_full', bobChar, [sampleCampaign], ['ownerUid']).allowed,
    false
  );
  assert.equal(authorizeCharacterAction(bobPlayer, 'delete', bobChar, [sampleCampaign]).allowed, true);

  // Campaign DM can read and sync ONLY combat fields (hp, conditions, inventory, weapons, goldPieces, heroPoints)
  assert.equal(authorizeCharacterAction(aliceDm, 'read', bobChar, [sampleCampaign]).allowed, true);
  assert.equal(
    authorizeCharacterAction(
      aliceDm,
      'update_combat_sync',
      bobChar,
      [sampleCampaign],
      Array.from(DM_COMBAT_SYNC_CHARACTER_FIELDS)
    ).allowed,
    true
  );
  // DM CANNOT delete or alter core fields (className, abilities, level, ownerUid)
  assert.equal(authorizeCharacterAction(aliceDm, 'delete', bobChar, [sampleCampaign]).allowed, false);
  assert.equal(
    authorizeCharacterAction(aliceDm, 'update_full', bobChar, [sampleCampaign], ['className']).allowed,
    false
  );
  assert.equal(
    authorizeCharacterAction(aliceDm, 'update_combat_sync', bobChar, [sampleCampaign], ['hp', 'abilities']).allowed,
    false
  );
  assert.equal(canWriteCharacter(aliceDm, bobChar, [sampleCampaign]), false);
  assert.equal(canWriteCharacter(aliceDm, bobChar, [sampleCampaign], ['hp', 'conditions']), true);

  // Another party member (Carol) and outsider (Mallory) cannot read/write/delete Bob's sheet
  assert.equal(authorizeCharacterAction(carolPlayer, 'read', bobChar, [sampleCampaign]).allowed, false);
  assert.equal(authorizeCharacterAction(carolPlayer, 'update_combat_sync', bobChar, [sampleCampaign], ['hp']).allowed, false);
  assert.equal(authorizeCharacterAction(malloryOutsider, 'read', bobChar, [sampleCampaign]).allowed, false);
  assert.equal(authorizeCharacterAction(malloryOutsider, 'delete', bobChar, [sampleCampaign]).allowed, false);
});

test('campaign authorization enforces DM-only mutations and strips BOTH inviteCode and onDeckMonsters for players', () => {
  assert.equal(authorizeCampaignAction(null, 'read', sampleCampaign).status, 401);
  assert.equal(authorizeCampaignAction(malloryOutsider, 'read', sampleCampaign).allowed, false);
  assert.equal(authorizeCampaignAction(bobPlayer, 'read', sampleCampaign).allowed, true);
  assert.equal(authorizeCampaignAction(bobPlayer, 'leave', sampleCampaign).allowed, true);

  // Player cannot perform any DM-only campaign mutations
  for (const dmAction of [
    'update',
    'delete',
    'manage_roster',
    'view_invite_code',
    'manage_on_deck',
  ] as const) {
    assert.equal(
      authorizeCampaignAction(bobPlayer, dmAction, sampleCampaign).code,
      'GM_REQUIRED',
      `Player should be denied campaign.${dmAction}`
    );
    assert.equal(
      authorizeCampaignAction(aliceDm, dmAction, sampleCampaign).allowed,
      true,
      `DM should be allowed campaign.${dmAction}`
    );
  }

  // Sanitization strips BOTH inviteCode AND onDeckMonsters for players
  const bobView = sanitizeCampaignForUser(bobPlayer, sampleCampaign);
  assert.equal(bobView.inviteCode, '');
  assert.equal(bobView.onDeckMonsters, undefined);

  const dmView = sanitizeCampaignForUser(aliceDm, sampleCampaign);
  assert.equal(dmView.inviteCode, 'TOP-SECRET-777');
  assert.equal(dmView.onDeckMonsters?.length, 1);
});

test('map authorization hides DM-private maps and blocks non-DM writes/deletes', () => {
  const hiddenMap = {
    id: 'map-hidden',
    ownerUid: aliceDm.uid,
    campaignId: sampleCampaign.id,
    visibleToPlayers: false,
  } as TacticalMap;

  const sharedMap = {
    id: 'map-shared',
    ownerUid: aliceDm.uid,
    campaignId: sampleCampaign.id,
    visibleToPlayers: true,
  } as TacticalMap;

  assert.equal(authorizeMapAction(bobPlayer, 'read', hiddenMap, [sampleCampaign]).allowed, false);
  assert.equal(authorizeMapAction(bobPlayer, 'read', sharedMap, [sampleCampaign]).allowed, true);
  assert.equal(authorizeMapAction(bobPlayer, 'update', sharedMap, [sampleCampaign]).code, 'GM_REQUIRED');
  assert.equal(authorizeMapAction(bobPlayer, 'push_to_room', sharedMap, [sampleCampaign]).code, 'GM_REQUIRED');
  assert.equal(authorizeMapAction(bobPlayer, 'delete', sharedMap, [sampleCampaign]).code, 'OWNER_REQUIRED');
  assert.equal(authorizeMapAction(malloryOutsider, 'read', sharedMap, [sampleCampaign]).allowed, false);
  assert.equal(authorizeMapAction(aliceDm, 'update', sharedMap, [sampleCampaign]).allowed, true);
  assert.equal(authorizeMapAction(aliceDm, 'delete', sharedMap, [sampleCampaign]).allowed, true);
});

test('authorizeCombatRoomEvent denies EVERY GM-only event for players even when payload spoofs role=GM', () => {
  for (const gmEvent of GM_ONLY_ROOM_EVENTS) {
    const decision = authorizeCombatRoomEvent(
      bobPlayer,
      gmEvent,
      { role: 'GM', ownerUid: aliceDm.uid, isAdmin: true, tokenId: 'tok-goblin' },
      sampleRoom,
      [sampleCampaign],
      [bobChar, carolChar]
    );
    assert.equal(
      decision.allowed,
      false,
      `Player must NEVER execute GM event ${gmEvent} even with spoofed role=GM`
    );
    assert.equal(decision.code, 'GM_REQUIRED');

    const dmDecision = authorizeCombatRoomEvent(
      aliceDm,
      gmEvent,
      {},
      sampleRoom,
      [sampleCampaign],
      [bobChar, carolChar]
    );
    assert.equal(dmDecision.allowed, true, `DM should be allowed ${gmEvent}`);
  }
});

test('authorizeCombatRoomEvent enforces strict token ownership and rejects outsiders & unknown events', () => {
  // Bob can move his own PC token and roll dice
  assert.equal(
    authorizeCombatRoomEvent(
      bobPlayer,
      'token:move',
      { tokenId: bobToken.id, x: 3, y: 3 },
      sampleRoom,
      [sampleCampaign],
      [bobChar, carolChar]
    ).allowed,
    true
  );
  assert.equal(
    authorizeCombatRoomEvent(
      bobPlayer,
      'chat:roll',
      { event: { total: 18 } },
      sampleRoom,
      [sampleCampaign],
      [bobChar, carolChar]
    ).allowed,
    true
  );

  // Bob CANNOT move Carol's PC token or an NPC goblin token
  assert.equal(
    authorizeCombatRoomEvent(
      bobPlayer,
      'token:move',
      { tokenId: carolToken.id, x: 1, y: 1, role: 'GM' },
      sampleRoom,
      [sampleCampaign],
      [bobChar, carolChar]
    ).allowed,
    false
  );
  assert.equal(
    authorizeCombatRoomEvent(
      bobPlayer,
      'token:move',
      { tokenId: goblinToken.id, x: 1, y: 1, role: 'GM' },
      sampleRoom,
      [sampleCampaign],
      [bobChar, carolChar]
    ).allowed,
    false
  );

  // Bob CANNOT upsert an NPC token or a token linked to Carol's character
  assert.equal(
    authorizeCombatRoomEvent(
      bobPlayer,
      'token:upsert',
      { token: { id: 'tok-fake-npc', kind: 'npc', name: 'Tarrasque' }, role: 'GM' },
      sampleRoom,
      [sampleCampaign],
      [bobChar, carolChar]
    ).allowed,
    false
  );
  assert.equal(
    authorizeCombatRoomEvent(
      bobPlayer,
      'token:upsert',
      { token: { id: 'tok-hijack', kind: 'pc', characterId: carolChar.id, ownerUid: bobPlayer.uid } },
      sampleRoom,
      [sampleCampaign],
      [bobChar, carolChar]
    ).allowed,
    false
  );

  // Outsider & unverified user denied completely
  assert.equal(
    authorizeCombatRoomEvent(
      malloryOutsider,
      'chat:roll',
      { role: 'GM' },
      sampleRoom,
      [sampleCampaign],
      [bobChar]
    ).allowed,
    false
  );
  assert.equal(
    authorizeCombatRoomEvent(
      { ...unverifiedUser, uid: bobPlayer.uid },
      'chat:roll',
      {},
      sampleRoom,
      [sampleCampaign],
      [bobChar]
    ).code,
    'EMAIL_UNVERIFIED'
  );

  // Unknown event denied by default (even for DM)
  assert.equal(
    authorizeCombatRoomEvent(
      aliceDm,
      'system:drop-table',
      {},
      sampleRoom,
      [sampleCampaign],
      [bobChar]
    ).code,
    'INVALID_EVENT'
  );
});

test('sanitizeCombatRoomForActor strips onDeckMonsters and obscures hidden maps from players', () => {
  const playerVisible = sanitizeCombatRoomForActor(bobPlayer, sampleRoom, [sampleCampaign]);
  assert.equal(playerVisible.onDeckMonsters, undefined);
  assert.equal(playerVisible.backgroundImageUrl, '/images/mf_hero_citadel.jpg');

  const hiddenRoom: CombatRoomState = {
    ...sampleRoom,
    playersCanViewMap: false,
  };
  const playerHidden = sanitizeCombatRoomForActor(bobPlayer, hiddenRoom, [sampleCampaign]);
  assert.equal(playerHidden.onDeckMonsters, undefined);
  assert.equal(playerHidden.backgroundImageUrl, undefined);
  assert.deepEqual(playerHidden.terrain, {});
  assert.equal(playerHidden.tokens.some((t) => t.kind === 'npc'), false);

  // DM still receives full room including onDeckMonsters and map
  const dmHidden = sanitizeCombatRoomForActor(aliceDm, hiddenRoom, [sampleCampaign]);
  assert.equal(dmHidden.onDeckMonsters?.length, 1);
  assert.equal(dmHidden.backgroundImageUrl, '/images/mf_hero_citadel.jpg');
  assert.equal(dmHidden.tokens.some((t) => t.kind === 'npc'), true);
});

test('authorizeWsUpgrade blocks unauthenticated, spoofed ?role=GM, replayed, and revoked-membership upgrades', () => {
  const store = new WsTicketStore();
  const rooms = { [sampleRoom.roomId]: sampleRoom };

  // 1. Missing ticket with ?role=GM -> 401 rejected
  const noTicket = authorizeWsUpgrade({
    rawUrl: '/ws?room=room-citadel&role=GM&uid=uid_alice_dm',
    ticketStore: store,
    campaigns: [sampleCampaign],
    rooms,
  });
  assert.equal(noTicket.allowed, false);
  assert.equal(noTicket.status, 401);
  assert.ok(noTicket.spoofedParamsDetected.includes('query:role'));

  // 2. Player with valid ticket tries ?role=GM escalation -> allowed ONLY as Player, spoof flagged!
  const bobTicket = store.issue(bobPlayer, 'room-citadel', 'Player', 'char-bob', 1000);
  const bobUpgrade = authorizeWsUpgrade({
    rawUrl: `/ws?room=room-citadel&ticket=${bobTicket}&role=GM`,
    ticketStore: store,
    campaigns: [sampleCampaign],
    rooms,
    nowMs: 1500,
  });
  assert.equal(bobUpgrade.allowed, true);
  assert.equal(bobUpgrade.session?.role, 'Player');
  assert.equal(bobUpgrade.session?.user.uid, bobPlayer.uid);
  assert.ok(bobUpgrade.spoofedParamsDetected.includes('query:role'));

  // 3. Replay of same ticket -> 401 rejected
  const replay = authorizeWsUpgrade({
    rawUrl: `/ws?room=room-citadel&ticket=${bobTicket}`,
    ticketStore: store,
    campaigns: [sampleCampaign],
    rooms,
    nowMs: 1600,
  });
  assert.equal(replay.allowed, false);
  assert.equal(replay.status, 401);

  // 4. Player kicked from campaign after ticket issuance -> 403 rejected at upgrade time!
  const kickedTicket = store.issue(bobPlayer, 'room-citadel', 'Player', 'char-bob', 2000);
  const campaignWithoutBob: Campaign = {
    ...sampleCampaign,
    players: sampleCampaign.players.filter((p) => p.userId !== bobPlayer.uid),
  };
  const kickedUpgrade = authorizeWsUpgrade({
    rawUrl: `/ws?room=room-citadel&ticket=${kickedTicket}`,
    ticketStore: store,
    campaigns: [campaignWithoutBob],
    rooms,
    nowMs: 2100,
  });
  assert.equal(kickedUpgrade.allowed, false);
  assert.equal(kickedUpgrade.status, 403);

  // 5. Unverified user rejected even with ticket
  const unverifiedTicket = store.issue(
    { ...unverifiedUser, uid: aliceDm.uid },
    getPersonalRoomIdForUser(aliceDm.uid),
    'GM',
    '',
    3000
  );
  const unverifiedUpgrade = authorizeWsUpgrade({
    rawUrl: `/ws?room=${getPersonalRoomIdForUser(aliceDm.uid)}&ticket=${unverifiedTicket}`,
    ticketStore: store,
    campaigns: [sampleCampaign],
    rooms,
    nowMs: 3100,
  });
  assert.equal(unverifiedUpgrade.allowed, false);
  assert.equal(unverifiedUpgrade.status, 403);
});

test('sourcebook file and homebrew authorization enforce strict ownership and verified email', () => {
  const validBooks = new Set(['rb-5e14-phb']);

  assert.equal(
    authorizeSourcebookFileAction(null, 'upload', aliceDm.uid, 'rb-5e14-phb', validBooks).status,
    401
  );
  assert.equal(
    authorizeSourcebookFileAction(unverifiedUser, 'upload', unverifiedUser.uid, 'rb-5e14-phb', validBooks).code,
    'EMAIL_UNVERIFIED'
  );
  assert.equal(
    authorizeSourcebookFileAction(bobPlayer, 'delete', aliceDm.uid, 'rb-5e14-phb', validBooks).code,
    'OWNER_REQUIRED'
  );
  assert.equal(
    authorizeSourcebookFileAction(aliceDm, 'upload', aliceDm.uid, '../etc/passwd', validBooks).status,
    404
  );
  assert.equal(
    authorizeSourcebookFileAction(aliceDm, 'upload', aliceDm.uid, 'rb-5e14-phb', validBooks).allowed,
    true
  );

  const hb: HomebrewEntry = {
    id: 'hb-1',
    title: 'Moonblade',
    system: '5e-2024',
    category: 'Magic Weapon',
    author: 'Bob',
    authorUid: bobPlayer.uid,
    levelOrCr: 'Rare',
    summary: 'Radiant blade',
    mechanicsText: '+1 longsword',
    upvotes: 1,
    createdAt: '2026-12-01',
  };
  assert.equal(authorizeHomebrewAction(bobPlayer, 'update', hb).allowed, true);
  assert.equal(authorizeHomebrewAction(carolPlayer, 'update', hb).code, 'OWNER_REQUIRED');
  assert.equal(authorizeHomebrewAction(carolPlayer, 'delete', hb).code, 'OWNER_REQUIRED');
  assert.equal(authorizeHomebrewAction(carolPlayer, 'upvote', hb).allowed, true);
  assert.equal(authorizeHomebrewAction(unverifiedUser, 'create').code, 'EMAIL_UNVERIFIED');
});

test('DM combat sync allows experiencePoints and sanitizePortraitUrl rejects unsafe schemes/private hosts', () => {
  assert.equal(DM_COMBAT_SYNC_CHARACTER_FIELDS.has('experiencePoints'), true);
  assert.equal(
    authorizeCharacterAction(
      aliceDm,
      'update_combat_sync',
      bobChar,
      [sampleCampaign],
      ['experiencePoints']
    ).allowed,
    true
  );
  assert.equal(
    canWriteCharacter(aliceDm, bobChar, [sampleCampaign], ['experiencePoints', 'goldPieces']),
    true
  );

  // Safe portrait URLs accepted
  assert.equal(sanitizePortraitUrl('/images/paladin.webp'), '/images/paladin.webp');
  assert.equal(
    sanitizePortraitUrl('https://cdn.example.com/portraits/hero.png'),
    'https://cdn.example.com/portraits/hero.png'
  );
  assert.equal(
    sanitizePortraitUrl('data:image/png;base64,iVBORw0KGgo='),
    'data:image/png;base64,iVBORw0KGgo='
  );

  // Unsafe schemes, traversal, HTTP, and private SSRF hosts rejected
  assert.equal(sanitizePortraitUrl('javascript:alert(1)'), undefined);
  assert.equal(sanitizePortraitUrl('data:text/html;base64,PHNjcmlwdD4='), undefined);
  assert.equal(sanitizePortraitUrl('http://example.com/insecure.png'), undefined);
  assert.equal(sanitizePortraitUrl('https://127.0.0.1/secret.png'), undefined);
  assert.equal(sanitizePortraitUrl('/images/../etc/passwd'), undefined);
});

