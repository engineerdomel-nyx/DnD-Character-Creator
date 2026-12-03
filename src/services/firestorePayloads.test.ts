import assert from 'node:assert/strict';
import test from 'node:test';
import { createInitialRoomState, SEED_CHARACTERS } from '../data/seedCharacters';
import {
  buildCampaignDmPrivatePayload,
  buildCampaignFirestorePayload,
  buildCharacterFirestorePayload,
  buildCombatRoomFirestorePayload,
  buildHomebrewFirestorePayload,
  buildStarterWorkspaceForUser,
  buildTacticalMapFirestorePayload,
  computeCombatRoomMutation,
  normalizeInviteCode,
  sanitizeMapBackgroundUrl,
  stripUndefinedDeep,
} from './firestorePayloads';

test('normalizeInviteCode parses raw codes and full invite URLs cleanly', () => {
  assert.equal(normalizeInviteCode('vaelor-5524'), 'VAELOR-5524');
  assert.equal(
    normalizeInviteCode('https://mythosforge.app/?join=ashen-7741&tab=options'),
    'ASHEN-7741'
  );
  assert.equal(normalizeInviteCode('?invite=crypt-9021'), 'CRYPT-9021');
  assert.equal(normalizeInviteCode('a'), '');
});

test('sanitizeMapBackgroundUrl allows safe images and blocks XSS or oversized payloads', () => {
  assert.equal(
    sanitizeMapBackgroundUrl('/images/hero-banner.png'),
    '/images/hero-banner.png'
  );
  assert.equal(
    sanitizeMapBackgroundUrl('https://cdn.example.com/map.webp'),
    'https://cdn.example.com/map.webp'
  );
  assert.equal(sanitizeMapBackgroundUrl('javascript:alert(1)'), undefined);
  assert.equal(sanitizeMapBackgroundUrl('data:text/html;base64,PHNjcmlwdD4='), undefined);
  assert.equal(
    sanitizeMapBackgroundUrl(`data:image/png;base64,${'A'.repeat(460000)}`),
    undefined
  );
});

test('stripUndefinedDeep removes undefined fields while preserving null and class sentinels', () => {
  class FakeSentinel {
    readonly _methodName = 'serverTimestamp';
  }
  const sentinel = new FakeSentinel();
  const cleaned = stripUndefinedDeep({
    keep: 'ok',
    drop: undefined,
    nullable: null,
    nested: { a: 1, b: undefined },
    arr: [1, undefined, { x: 'y', z: undefined }],
    ts: sentinel,
  });

  assert.equal('drop' in cleaned, false);
  assert.equal(cleaned.nullable, null);
  assert.deepEqual(cleaned.nested, { a: 1 });
  assert.deepEqual(cleaned.arr, [1, { x: 'y' }]);
  assert.equal(cleaned.ts, sentinel);
});

test('buildCharacterFirestorePayload strips undefined and enforces schema bounds', () => {
  const char = {
    ...SEED_CHARACTERS[0],
    level: 99,
    name: 'A'.repeat(200),
    notes: 'N'.repeat(9000),
  };
  const payload = buildCharacterFirestorePayload('uid_owner_1', char, [
    'uid_dm_1',
    'uid_dm_1',
    'bad id with spaces!',
  ]);

  assert.equal(payload.ownerUid, 'uid_owner_1');
  assert.equal(payload.level, 20);
  assert.equal((payload.name as string).length, 100);
  assert.equal((payload.notes as string).length, 8000);
  assert.deepEqual(payload.sharedWithDmUids, ['uid_dm_1']);
});

test('buildCampaignFirestorePayload strictly excludes secret inviteCode and onDeckMonsters', () => {
  const workspace = buildStarterWorkspaceForUser('uid_dm_alpha', 'Lord Vaelor');
  const camp = workspace.campaigns[0];
  const campDoc = buildCampaignFirestorePayload('uid_dm_alpha', camp);
  const dmPrivateDoc = buildCampaignDmPrivatePayload(
    camp.id,
    'uid_dm_alpha',
    camp.inviteCode,
    camp.onDeckMonsters
  );

  assert.equal('inviteCode' in campDoc, false);
  assert.equal('onDeckMonsters' in campDoc, false);
  assert.ok((campDoc.memberUids as string[]).includes('uid_dm_alpha'));
  assert.equal(dmPrivateDoc.dmUid, 'uid_dm_alpha');
  assert.equal(dmPrivateDoc.inviteCode, camp.inviteCode);
});

test('buildCombatRoomFirestorePayload excludes connectedUsers and onDeckMonsters', () => {
  const room = createInitialRoomState('room-alpha');
  const doc = buildCombatRoomFirestorePayload('uid_dm_alpha', room, ['uid_player_1']);

  assert.equal('connectedUsers' in doc, false);
  assert.equal('onDeckMonsters' in doc, false);
  assert.deepEqual(doc.memberUids, ['uid_dm_alpha', 'uid_player_1']);
});

test('buildTacticalMapFirestorePayload enforces grid bounds and safe background URLs', () => {
  const doc = buildTacticalMapFirestorePayload(
    'uid_dm_1',
    {
      id: 'map-1',
      name: 'Obsidian Keep',
      description: 'Fortress',
      gridCols: 999,
      gridRows: 2,
      terrain: { '1,1': 'wall' },
      visibleToPlayers: false,
      backgroundImageUrl: 'javascript:alert(1)',
    },
    ['uid_player_1']
  );

  assert.equal(doc.gridCols, 36);
  assert.equal(doc.gridRows, 8);
  assert.equal('backgroundImageUrl' in doc, false);
  assert.equal(doc.visibleToPlayers, false);
  assert.deepEqual(doc.memberUids, ['uid_dm_1', 'uid_player_1']);
});

test('buildHomebrewFirestorePayload initializes valid anti-stuffing upvote fields', () => {
  const doc = buildHomebrewFirestorePayload('uid_author_1', {
    id: 'hb-blade-1',
    title: 'Obsidian Flameblade',
    system: '5e-2024',
    category: 'Magic Weapon',
    author: 'Forgemaster',
    summary: 'Burns foes with ember fire.',
    mechanicsText: 'Deals +1d6 fire damage.',
    damageDice: '1d8 + 1d6 fire',
  });

  assert.equal(doc.authorUid, 'uid_author_1');
  assert.equal(doc.isPublic, true);
  assert.equal(doc.upvotes, 1);
  assert.deepEqual(doc.upvotedBy, ['uid_author_1']);
});

test('computeCombatRoomMutation enforces DM vs Player permission boundaries', () => {
  const baseRoom = createInitialRoomState('room-test');
  baseRoom.tokens = baseRoom.tokens.map((t) =>
    t.kind === 'pc' ? { ...t, ownerUid: 'uid_player_1' } : t
  );
  const pcTok = baseRoom.tokens.find((t) => t.kind === 'pc')!;
  const npcTok = baseRoom.tokens.find((t) => t.kind === 'npc')!;

  // Player CAN move own PC token
  const allowedMove = computeCombatRoomMutation(
    baseRoom,
    'token:move',
    { tokenId: pcTok.id, x: 5, y: 5 },
    'uid_player_1',
    false,
    pcTok.characterId
  );
  assert.equal(allowedMove.deniedReason, undefined);
  assert.ok(allowedMove.roomPatch?.tokens);

  // Player CANNOT move NPC token
  const deniedNpcMove = computeCombatRoomMutation(
    baseRoom,
    'token:move',
    { tokenId: npcTok.id, x: 2, y: 2 },
    'uid_player_1',
    false,
    pcTok.characterId
  );
  assert.ok(deniedNpcMove.deniedReason);
  assert.equal(deniedNpcMove.roomPatch, undefined);

  // Player CANNOT alter fog of war, terrain, visibility, or advance turn
  for (const dmOnlyEvent of [
    'fog:toggle',
    'fog:cover-all',
    'fog:clear-all',
    'terrain:paint',
    'map:visibility',
    'combat:next-turn',
    'combat:roll-initiative',
    'ondeck:upsert',
  ]) {
    const res = computeCombatRoomMutation(
      baseRoom,
      dmOnlyEvent,
      { key: '0,0', hidden: false, terrain: 'wall', visible: true },
      'uid_player_1',
      false
    );
    assert.ok(res.deniedReason, `Expected ${dmOnlyEvent} to be denied for player`);
  }

  // Verified DM CAN alter fog of war & advance turn
  const dmFog = computeCombatRoomMutation(
    baseRoom,
    'fog:cover-all',
    {},
    'uid_dm_1',
    true
  );
  assert.equal(dmFog.deniedReason, undefined);
  assert.ok(Object.keys((dmFog.roomPatch?.fog as Record<string, boolean>) ?? {}).length > 0);
});

test('buildStarterWorkspaceForUser produces deterministic non-colliding IDs per UID', () => {
  const wsA = buildStarterWorkspaceForUser('uid_alice_123456', 'Alice');
  const wsB = buildStarterWorkspaceForUser('uid_bob_987654', 'Bob');

  assert.ok(wsA.characters.length > 0);
  assert.ok(wsA.campaigns.length > 0);
  assert.ok(wsA.maps.length > 0);
  assert.equal(wsA.rooms.length, wsA.campaigns.length);

  assert.notEqual(wsA.characters[0].id, wsB.characters[0].id);
  assert.notEqual(wsA.campaigns[0].id, wsB.campaigns[0].id);
  assert.notEqual(wsA.campaigns[0].inviteCode, wsB.campaigns[0].inviteCode);
  assert.notEqual(wsA.rooms[0].roomId, wsB.rooms[0].roomId);
  assert.equal(wsA.campaigns[0].dmUid, 'uid_alice_123456');
});
