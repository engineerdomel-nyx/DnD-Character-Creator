import test from 'node:test';
import assert from 'node:assert/strict';
import type {
  Campaign,
  CharacterInventoryItem,
  CharacterSheet,
  TacticalMap,
} from '../types/ttrpg';
import {
  enqueueOfflineMutation,
  getOfflineScope,
  listCampaignCheckpoints,
  listOfflineConflicts,
  listOfflineMutations,
  resetMemoryOfflineStore,
  type OfflinePendingMutation,
} from './offlineDb';
import {
  authorizeOfflineMutation,
  detectOfflineConflict,
  OFFLINE_DATA_CAPABILITIES,
  replayOfflineQueue,
  resolveConflictPayload,
  type OfflineRemoteRecord,
  type OfflineSyncAdapter,
} from './offlineSyncEngine';
import {
  CAMPAIGN_AUTOSAVE_INTERVAL_MS,
  CampaignAutoSaveController,
} from './campaignAutosave';

function makeBaseCharacter(overrides: Partial<CharacterSheet> = {}): CharacterSheet {
  return {
    id: 'char-lyra',
    ownerUid: 'uid-player-1',
    campaignId: 'camp-storm',
    name: 'Lyra Thorne',
    system: '5e-2024',
    ancestry: 'Elf',
    className: 'Ranger',
    level: 5,
    portraitUrl: '',
    abilities: { str: 12, dex: 18, con: 14, int: 10, wis: 15, cha: 10 },
    hp: { current: 42, max: 42, temp: 0 },
    armor: {
      baseAc: 12,
      maxDex: null,
      shieldBonus: 0,
      itemBonus: 0,
      armorProficiency: 'trained',
      category: 'light',
    },
    speed: 30,
    castingAbility: 'wis',
    castingProficiency: 'trained',
    spellSlots: [],
    heroPoints: 1,
    conditions: [],
    saves: [],
    skills: [],
    weapons: [],
    spells: [],
    features: [],
    notes: 'Initial expedition notes',
    goldPieces: 50,
    inventory: [
      {
        id: 'item-longsword',
        name: 'Longsword',
        category: 'weapon',
        costGp: 15,
        quantity: 1,
        equipped: true,
      },
    ],
    ...overrides,
  };
}

function makeCampaign(overrides: Partial<Campaign> = {}): Campaign {
  return {
    id: 'camp-storm',
    name: 'Stormwreck Keep',
    system: '5e-2024',
    dmUid: 'uid-dm-1',
    dmName: 'Dungeon Master Alice',
    description: 'Campaign test fixture',
    inviteCode: 'STORM-1234',
    roomId: 'room-storm',
    status: 'Active',
    players: [
      {
        id: 'cp-1',
        userId: 'uid-player-1',
        playerName: 'Bob',
        characterId: 'char-lyra',
        characterName: 'Lyra Thorne',
        joinedAt: '2026-12-01',
      },
    ],
    createdAt: '2026-12-01',
    ...overrides,
  };
}

test('OFFLINE_DATA_CAPABILITIES classifies read-write, read-only, and online-only tiers clearly', () => {
  const tiers = new Set(OFFLINE_DATA_CAPABILITIES.map((c) => c.tier));
  assert.equal(tiers.has('offline-read-write'), true);
  assert.equal(tiers.has('offline-read-only'), true);
  assert.equal(tiers.has('online-only'), true);
});

test('airplane-mode queueing preserves earliest baseSnapshot across repeated edits and auto-pushes on reconnect', async () => {
  resetMemoryOfflineStore();
  const scope = getOfflineScope('uid-player-1');
  const baseChar = makeBaseCharacter();
  const edit1 = makeBaseCharacter({ notes: 'Draft note 1', goldPieces: 60 });
  const edit2 = makeBaseCharacter({ notes: 'Draft note 2 (final offline)', goldPieces: 75 });

  // Two offline edits to the same character while in airplane mode
  await enqueueOfflineMutation({
    scope,
    collection: 'characters',
    entityId: baseChar.id,
    operation: 'upsert',
    payload: edit1,
    baseSnapshot: baseChar,
    actorUid: 'uid-player-1',
    actorRole: 'Player',
  });
  await enqueueOfflineMutation({
    scope,
    collection: 'characters',
    entityId: baseChar.id,
    operation: 'upsert',
    payload: edit2,
    baseSnapshot: edit1, // Should NOT overwrite original baseChar!
    actorUid: 'uid-player-1',
    actorRole: 'Player',
  });

  const queued = await listOfflineMutations(scope);
  assert.equal(queued.length, 1);
  assert.equal((queued[0].baseSnapshot as CharacterSheet).notes, 'Initial expedition notes');
  assert.equal((queued[0].payload as CharacterSheet).notes, 'Draft note 2 (final offline)');

  const remoteStore = new Map<string, OfflineRemoteRecord>([
    [
      `characters:${baseChar.id}`,
      {
        exists: true,
        data: baseChar,
        ownerUid: 'uid-player-1',
        sharedWithDmUids: ['uid-dm-1'],
      },
    ],
  ]);

  let pushedPayload: unknown = null;
  const adapter: OfflineSyncAdapter = {
    async fetchRemote(collection, entityId) {
      return remoteStore.get(`${collection}:${entityId}`) ?? { exists: false };
    },
    async pushUpsert(collection, entityId, payload) {
      pushedPayload = payload;
      remoteStore.set(`${collection}:${entityId}`, {
        exists: true,
        data: payload,
        ownerUid: 'uid-player-1',
        sharedWithDmUids: ['uid-dm-1'],
      });
    },
    async pushDelete() {},
  };

  // While still in airplane mode -> deferred cleanly, nothing pushed
  const offlineSummary = await replayOfflineQueue({
    scope,
    actor: { uid: 'uid-player-1', emailVerified: true },
    liveCampaigns: [makeCampaign()],
    adapter,
    isOnline: false,
  });
  assert.equal(offlineSummary.deferredCount, 1);
  assert.equal(offlineSummary.pushedCount, 0);
  assert.equal((await listOfflineMutations(scope)).length, 1);

  // Reconnect -> auto-pushed with zero conflict confirmation required!
  const reconnectSummary = await replayOfflineQueue({
    scope,
    actor: { uid: 'uid-player-1', emailVerified: true },
    liveCampaigns: [makeCampaign()],
    adapter,
    isOnline: true,
  });
  assert.equal(reconnectSummary.pushedCount, 1);
  assert.equal(reconnectSummary.conflicts.length, 0);
  assert.equal(reconnectSummary.rejected.length, 0);
  assert.equal((pushedPayload as CharacterSheet).goldPieces, 75);
  assert.equal((await listOfflineMutations(scope)).length, 0);
});

test('two devices editing disjoint fields (Player edits notes offline, DM updates HP online) auto-merge without prompting', async () => {
  resetMemoryOfflineStore();
  const scope = getOfflineScope('uid-player-1');
  const baseChar = makeBaseCharacter();

  // Device A (DM online) lowers HP during battle
  const dmRemoteChar = makeBaseCharacter({
    hp: { current: 24, max: 42, temp: 0 },
  });

  // Device B (Player offline) edits character notes
  const playerOfflineChar = makeBaseCharacter({
    notes: 'Found secret silver key under the throne.',
  });

  await enqueueOfflineMutation({
    scope,
    collection: 'characters',
    entityId: baseChar.id,
    operation: 'upsert',
    payload: playerOfflineChar,
    baseSnapshot: baseChar,
    actorUid: 'uid-player-1',
    actorRole: 'Player',
  });

  const mergedPushed: CharacterSheet[] = [];
  const adapter: OfflineSyncAdapter = {
    async fetchRemote() {
      return {
        exists: true,
        data: dmRemoteChar,
        ownerUid: 'uid-player-1',
        sharedWithDmUids: ['uid-dm-1'],
        lastModifiedByRole: 'GM',
      };
    },
    async pushUpsert(_col, _id, payload) {
      mergedPushed.push(payload as CharacterSheet);
    },
    async pushDelete() {},
  };

  const result = await replayOfflineQueue({
    scope,
    actor: { uid: 'uid-player-1', emailVerified: true },
    liveCampaigns: [makeCampaign()],
    adapter,
    isOnline: true,
  });

  assert.equal(result.autoMergedCount, 1);
  assert.equal(result.conflicts.length, 0);
  assert.equal(mergedPushed.length, 1);
  assert.equal(mergedPushed[0].hp.current, 24);
  assert.equal(mergedPushed[0].notes, 'Found secret silver key under the throne.');
  assert.equal((await listOfflineMutations(scope)).length, 0);
});

test('simultaneous DM + Player item additions trigger conflict defaulting to GM addition with GM / Keep Both / Local choices', async () => {
  resetMemoryOfflineStore();
  const scope = getOfflineScope('uid-player-1');
  const baseChar = makeBaseCharacter();

  const gmItem: CharacterInventoryItem = {
    id: 'item-sunblade',
    name: 'Sunblade',
    category: 'weapon',
    costGp: 5000,
    quantity: 1,
    source: 'loot',
  };
  const playerItem: CharacterInventoryItem = {
    id: 'item-potion',
    name: 'Potion of Healing',
    category: 'gear',
    costGp: 50,
    quantity: 2,
    source: 'shop',
  };

  // Device A (DM online) adds Sunblade to player sheet
  const dmRemoteChar = makeBaseCharacter({
    inventory: [...(baseChar.inventory ?? []), gmItem],
  });
  // Device B (Player offline) adds Potion of Healing to sheet
  const playerOfflineChar = makeBaseCharacter({
    inventory: [...(baseChar.inventory ?? []), playerItem],
  });

  await enqueueOfflineMutation({
    scope,
    collection: 'characters',
    entityId: baseChar.id,
    operation: 'upsert',
    payload: playerOfflineChar,
    baseSnapshot: baseChar,
    actorUid: 'uid-player-1',
    actorRole: 'Player',
  });

  let pushed = false;
  const adapter: OfflineSyncAdapter = {
    async fetchRemote() {
      return {
        exists: true,
        data: dmRemoteChar,
        ownerUid: 'uid-player-1',
        sharedWithDmUids: ['uid-dm-1'],
        lastModifiedByRole: 'GM',
      };
    },
    async pushUpsert() {
      pushed = true;
    },
    async pushDelete() {},
  };

  const replay = await replayOfflineQueue({
    scope,
    actor: { uid: 'uid-player-1', emailVerified: true },
    liveCampaigns: [makeCampaign()],
    adapter,
    isOnline: true,
  });

  // Must NOT auto-overwrite; must persist conflict defaulting to GM addition
  assert.equal(pushed, false);
  assert.equal(replay.conflicts.length, 1);
  const conflict = replay.conflicts[0];
  assert.equal(conflict.defaultStrategy, 'gm');
  assert.equal(conflict.canMerge, true);
  assert.equal(conflict.fieldConflicts.length, 1);
  assert.equal(conflict.fieldConflicts[0].field, 'inventory');
  assert.deepEqual(conflict.fieldConflicts[0].gmAddedItems, ['Sunblade']);
  assert.deepEqual(conflict.fieldConflicts[0].playerAddedItems, ['Potion of Healing ×2']);

  // Conflict is persisted in IndexedDB vault across restarts
  const persistedConflicts = await listOfflineConflicts(scope);
  assert.equal(persistedConflicts.length, 1);

  // Choice 1: Default ('gm') -> keeps GM's Sunblade addition without overwriting cloud
  const gmResolution = resolveConflictPayload(conflict);
  const gmInvNames = (gmResolution.payload as CharacterSheet).inventory!.map((i) => i.name);
  assert.deepEqual(gmInvNames, ['Longsword', 'Sunblade']);
  assert.equal(gmResolution.shouldPushToRemote, false);

  // Choice 2: 'merge' -> keeps BOTH GM's Sunblade and Player's Potion of Healing
  const mergeResolution = resolveConflictPayload(conflict, 'merge');
  const mergedInvNames = (mergeResolution.payload as CharacterSheet).inventory!.map((i) => i.name);
  assert.deepEqual(mergedInvNames, ['Longsword', 'Sunblade', 'Potion of Healing']);
  assert.equal(mergeResolution.shouldPushToRemote, true);

  // Choice 3: 'local' -> keeps Player's offline edit
  const localResolution = resolveConflictPayload(conflict, 'local');
  const localInvNames = (localResolution.payload as CharacterSheet).inventory!.map((i) => i.name);
  assert.deepEqual(localInvNames, ['Longsword', 'Potion of Healing']);
  assert.equal(localResolution.shouldPushToRemote, true);
});

test('unauthorized offline edits are strictly rejected upon reconnection across ownership, revoked DM, restricted fields, and scope mismatch', async () => {
  resetMemoryOfflineStore();
  const baseChar = makeBaseCharacter();
  const campaign = makeCampaign();

  // 1. Unverified email rejected
  const unverifiedCheck = authorizeOfflineMutation(
    {
      id: 'm1',
      scope: getOfflineScope('uid-player-1'),
      collection: 'characters',
      entityId: baseChar.id,
      operation: 'upsert',
      payload: baseChar,
      actorUid: 'uid-player-1',
      createdAt: 1,
      updatedAt: 1,
    },
    { uid: 'uid-player-1', emailVerified: false },
    { exists: true, data: baseChar, ownerUid: 'uid-player-1' },
    [campaign]
  );
  assert.equal(unverifiedCheck.allowed, false);
  assert.equal(unverifiedCheck.code, 'EMAIL_UNVERIFIED');

  // 2. Scope mismatch (shared device switched accounts) rejected
  const scopeMismatch = authorizeOfflineMutation(
    {
      id: 'm2',
      scope: getOfflineScope('uid-other-user'),
      collection: 'characters',
      entityId: baseChar.id,
      operation: 'upsert',
      payload: baseChar,
      actorUid: 'uid-other-user',
      createdAt: 1,
      updatedAt: 1,
    },
    { uid: 'uid-player-1', emailVerified: true },
    { exists: true, data: baseChar, ownerUid: 'uid-player-1' },
    [campaign]
  );
  assert.equal(scopeMismatch.allowed, false);
  assert.equal(scopeMismatch.code, 'SCOPE_MISMATCH');

  // 3. DM whose access was revoked while offline is rejected
  const dmScope = getOfflineScope('uid-dm-1');
  await enqueueOfflineMutation({
    scope: dmScope,
    collection: 'characters',
    entityId: baseChar.id,
    operation: 'upsert',
    payload: makeBaseCharacter({ hp: { current: 10, max: 42, temp: 0 } }),
    baseSnapshot: baseChar,
    actorUid: 'uid-dm-1',
    actorRole: 'GM',
  });

  let remotePushed = false;
  const revokedAdapter: OfflineSyncAdapter = {
    async fetchRemote() {
      return {
        exists: true,
        data: baseChar,
        ownerUid: 'uid-player-1',
        sharedWithDmUids: [], // Player left campaign / revoked DM share while DM was offline
      };
    },
    async pushUpsert() {
      remotePushed = true;
    },
    async pushDelete() {},
  };

  const revokedReplay = await replayOfflineQueue({
    scope: dmScope,
    actor: { uid: 'uid-dm-1', emailVerified: true },
    liveCampaigns: [], // DM no longer owns active campaign for this character
    adapter: revokedAdapter,
    isOnline: true,
  });
  assert.equal(remotePushed, false);
  assert.equal(revokedReplay.rejected.length, 1);
  assert.equal(revokedReplay.rejected[0].code, 'DM_ACCESS_REVOKED');
  // Rejected edit must be evicted from retry queue
  assert.equal((await listOfflineMutations(dmScope)).length, 0);

  // 4. DM modifying restricted character fields (level / name) offline is rejected
  const restrictedDmCheck = authorizeOfflineMutation(
    {
      id: 'm4',
      scope: dmScope,
      collection: 'characters',
      entityId: baseChar.id,
      operation: 'upsert',
      payload: makeBaseCharacter({ level: 20, name: 'Hijacked Name' }),
      baseSnapshot: baseChar,
      actorUid: 'uid-dm-1',
      actorRole: 'GM',
      createdAt: 1,
      updatedAt: 1,
    },
    { uid: 'uid-dm-1', emailVerified: true },
    {
      exists: true,
      data: baseChar,
      ownerUid: 'uid-player-1',
      sharedWithDmUids: ['uid-dm-1'],
    },
    [campaign]
  );
  assert.equal(restrictedDmCheck.allowed, false);
  assert.equal(restrictedDmCheck.code, 'UNAUTHORIZED_DM_FIELD');

  // 5. Player attempting to mutate DM's tactical map offline is rejected
  const playerMapEdit: OfflinePendingMutation = {
    id: 'm5',
    scope: getOfflineScope('uid-player-1'),
    collection: 'maps',
    entityId: 'map-1',
    operation: 'upsert',
    payload: { id: 'map-1', name: 'Hacked Map' } as TacticalMap,
    actorUid: 'uid-player-1',
    createdAt: 1,
    updatedAt: 1,
  };
  const mapCheck = authorizeOfflineMutation(
    playerMapEdit,
    { uid: 'uid-player-1', emailVerified: true },
    { exists: true, data: { id: 'map-1', ownerUid: 'uid-dm-1' }, ownerUid: 'uid-dm-1' },
    [campaign]
  );
  assert.equal(mapCheck.allowed, false);
  assert.equal(mapCheck.code, 'MAP_OWNERSHIP_REQUIRED');
});

test('transient network error mid-sync preserves remaining queued edits without data loss', async () => {
  resetMemoryOfflineStore();
  const scope = getOfflineScope('uid-player-1');
  const c1 = makeBaseCharacter({ id: 'char-1', notes: 'First' });
  const c2 = makeBaseCharacter({ id: 'char-2', notes: 'Second' });

  await enqueueOfflineMutation({
    scope,
    collection: 'characters',
    entityId: c1.id,
    operation: 'upsert',
    payload: c1,
    actorUid: 'uid-player-1',
  });
  await enqueueOfflineMutation({
    scope,
    collection: 'characters',
    entityId: c2.id,
    operation: 'upsert',
    payload: c2,
    actorUid: 'uid-player-1',
  });

  let callCount = 0;
  const flakyAdapter: OfflineSyncAdapter = {
    async fetchRemote() {
      callCount += 1;
      if (callCount === 2) {
        throw new Error('network unavailable: connection dropped');
      }
      return { exists: false };
    },
    async pushUpsert() {},
    async pushDelete() {},
  };

  const result = await replayOfflineQueue({
    scope,
    actor: { uid: 'uid-player-1', emailVerified: true },
    liveCampaigns: [],
    adapter: flakyAdapter,
    isOnline: true,
  });

  assert.equal(result.pushedCount, 1);
  assert.equal(result.deferredCount, 1);
  const remaining = await listOfflineMutations(scope);
  assert.equal(remaining.length, 1);
  assert.equal(remaining[0].entityId, 'char-2');
});

test('detectOfflineConflict treats identical local and remote updates as a clean noop', () => {
  const baseChar = makeBaseCharacter();
  const updated = makeBaseCharacter({ goldPieces: 99 });
  const res = detectOfflineConflict(
    {
      id: 'm-noop',
      scope: getOfflineScope('uid-player-1'),
      collection: 'characters',
      entityId: baseChar.id,
      operation: 'upsert',
      payload: updated,
      baseSnapshot: baseChar,
      createdAt: 1,
      updatedAt: 2,
    },
    { exists: true, data: updated, ownerUid: 'uid-player-1' },
    'Player',
    'uid-player-1'
  );
  assert.equal(res.kind, 'noop');
});

test('CampaignAutoSaveController runs 30-minute periodic saves and auto-saves immediately when GM closes campaign', async () => {
  resetMemoryOfflineStore();
  assert.equal(CAMPAIGN_AUTOSAVE_INTERVAL_MS, 30 * 60 * 1000);

  const scope = getOfflineScope('uid-dm-1');
  const savedReasons: string[] = [];
  const activeInstance = {
    scope,
    campaignId: 'camp-storm',
    campaignName: 'Stormwreck Keep',
    roomId: 'room-storm',
    isGm: true,
  };

  const controller = new CampaignAutoSaveController({
    intervalMs: 35, // Accelerated interval for deterministic unit test
    getActiveCampaign: () => activeInstance,
    getRoomSnapshot: () => null,
    persistToCloud: async (_inst, _room, reason) => {
      savedReasons.push(reason);
      return true;
    },
  });

  try {
    controller.openCampaignInstance('camp-storm');
    await new Promise((resolve) => setTimeout(resolve, 95));
    assert.ok(
      savedReasons.includes('interval-30m'),
      'Expected periodic interval auto-save to fire while campaign is open'
    );

    const closeRes = await controller.closeCampaignInstance(activeInstance);
    assert.ok(closeRes?.saved);
    assert.equal(closeRes?.reason, 'campaign-close');
    assert.equal(closeRes?.syncedToCloud, true);
    assert.equal(savedReasons[savedReasons.length - 1], 'campaign-close');

    const checkpoints = await listCampaignCheckpoints(scope);
    assert.equal(checkpoints.length, 1);
    assert.equal(checkpoints[0].campaignId, 'camp-storm');
    assert.equal(checkpoints[0].reason, 'campaign-close');
  } finally {
    controller.dispose();
  }
});
