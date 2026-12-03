import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  computeFileSha256,
  createVerifiedBackup,
  discoverLegacyJsonSources,
  loadCombinedLegacyBundleFromDisk,
  restoreJsonFilesFromBackup,
  verifyBackupManifest,
} from './backupAndLoad.ts';
import {
  buildMigrationPlan,
  computePayloadHash,
  executeMigrationPlan,
  executeMigrationRollback,
  formatMigrationReportMarkdown,
  InMemoryMigrationTarget,
  parseLegacyJsonBundle,
} from './migrationEngine.ts';
import type { LegacyJsonBundle } from './types.ts';
import type {
  Campaign,
  CharacterSheet,
  CombatRoomState,
  HomebrewEntry,
  MapToken,
  StagedMonsterEntry,
  TacticalMap,
} from '../types/ttrpg.ts';

const ALICE_UID = 'uid_alice_dm';
const BOB_UID = 'uid_bob_player';
const CAROL_UID = 'uid_carol_player';

const stagedGoblin: StagedMonsterEntry = {
  monsterId: 'mon-goblin',
  name: 'Goblin Raider',
  system: '5e-2024',
  sourceBook: 'Monster Manual',
  crOrLevel: 'CR 1/4',
  creatureType: 'Humanoid',
  size: 'Small',
  sizeSquares: 1,
  ac: 15,
  hpMax: 7,
  initMod: 2,
  speed: '30 ft.',
  color: '#15803d',
  summary: 'Skirmisher',
  actionsSummary: 'Scimitar',
  quantity: 3,
};

function makeFixtureBundle(): LegacyJsonBundle {
  const validCampaign: Campaign = {
    id: 'camp-citadel',
    name: 'Shattered Citadel',
    system: '5e-2024',
    dmUid: ALICE_UID,
    dmName: 'Alice DM',
    description: 'Campaign with DM + 1 verified player + 1 unverified guest slot',
    inviteCode: 'CITADEL-4242',
    roomId: 'room-citadel',
    status: 'Active',
    players: [
      {
        id: 'cp-bob',
        userId: BOB_UID,
        playerName: 'Bob',
        characterId: 'char-bob',
        characterName: 'Bram',
        joinedAt: '2026-11-15',
      },
      {
        id: 'cp-guest',
        playerName: 'Unregistered Table Guest',
        joinedAt: '2026-11-16',
      },
    ],
    onDeckMonsters: [stagedGoblin],
    createdAt: '2026-11-10',
  };

  const unownedCampaign: Campaign = {
    id: 'camp-legacy-orphan',
    name: 'Ancient Local Campaign',
    system: '5e-2014',
    dmName: 'Legacy DM Without UID',
    description: 'Has no dmUid',
    inviteCode: 'OLD-0001',
    roomId: 'room-orphan',
    status: 'Active',
    players: [],
    createdAt: '2026-01-01',
  };

  const bobCharacter = {
    id: 'char-bob',
    ownerUid: BOB_UID,
    campaignId: 'camp-citadel',
    name: 'Bram Ironshield',
    system: '5e-2024',
    ancestry: 'Dwarf',
    className: 'Paladin',
    level: 5,
    portraitUrl: '/images/paladin-portrait.jpg',
    abilities: { str: 16, dex: 10, con: 14, int: 10, wis: 12, cha: 14 },
    hp: { current: 44, max: 44, temp: 0 },
    armor: {
      baseAc: 16,
      maxDex: 0,
      shieldBonus: 2,
      itemBonus: 0,
      armorProficiency: 'trained',
      category: 'heavy',
    },
    speed: 25,
    castingAbility: 'cha',
    castingProficiency: 'trained',
    spellSlots: [],
    heroPoints: 1,
    conditions: [],
    saves: [],
    skills: [],
    weapons: [],
    spells: [],
    features: [],
    notes: 'Sworn to the citadel.',
  } as CharacterSheet;

  const unownedCharacter = {
    ...bobCharacter,
    id: 'char-unowned-local',
    ownerUid: undefined,
    campaignId: undefined,
    name: 'Mystery Wanderer',
  } as CharacterSheet;

  const inheritedMap: TacticalMap = {
    id: 'map-crypt',
    // No direct ownerUid, but linked to validCampaign -> inherits Alice DM cleanly
    campaignId: 'camp-citadel',
    name: 'Crypt Entrance',
    description: 'Stone vault',
    gridCols: 16,
    gridRows: 12,
    terrain: { '4,4': 'wall' },
    fog: { '8,8': true },
    visibleToPlayers: true,
  };

  const orphanMap: TacticalMap = {
    id: 'map-orphan',
    name: 'Unassigned Dungeon',
    description: 'No owner and no campaign',
    gridCols: 12,
    gridRows: 10,
    terrain: {},
  };

  const bobToken: MapToken = {
    id: 'tok-bob',
    characterId: 'char-bob',
    name: 'Bram',
    kind: 'pc',
    system: '5e-2024',
    x: 2,
    y: 2,
    sizeSquares: 1,
    color: '#2563eb',
    hpCurrent: 44,
    hpMax: 44,
    ac: 18,
    initiative: 15,
    initMod: 0,
    actionsRemaining: 1,
    maxActions: 1,
    conditions: [],
    // ownerUid omitted on legacy token -> should safely enrich from char-bob's verified ownerUid
  };

  const linkedRoom: CombatRoomState = {
    roomId: 'room-citadel',
    campaignId: 'camp-citadel',
    name: 'Citadel Table',
    playersCanViewMap: true,
    system: '5e-2024',
    gridCols: 16,
    gridRows: 12,
    round: 2,
    activeTurnIndex: 0,
    tokens: [bobToken],
    terrain: { '4,4': 'wall' },
    fog: { '8,8': true },
    aoeTemplates: [],
    rollLog: [],
    connectedUsers: [],
    onDeckMonsters: [stagedGoblin],
  };

  const orphanRoom: CombatRoomState = {
    ...linkedRoom,
    roomId: 'room-orphan-standalone',
    campaignId: undefined,
    ownerUid: undefined,
    name: 'Detached Table',
  };

  const validHomebrew: HomebrewEntry = {
    id: 'hb-sunblade',
    title: 'Dawnbreaker Edge',
    system: '5e-2024',
    category: 'Magic Weapon',
    author: 'Bob',
    authorUid: BOB_UID,
    levelOrCr: 'Rare',
    summary: 'Radiant longsword',
    mechanicsText: '+1 longsword dealing +1d6 radiant.',
    upvotes: 4,
    upvotedBy: [BOB_UID, ALICE_UID, CAROL_UID],
    createdAt: '2026-11-20',
  };

  const unownedHomebrew: HomebrewEntry = {
    ...validHomebrew,
    id: 'hb-seed-no-uid',
    title: 'Legacy Unattributed Spell',
    authorUid: undefined,
  };

  return {
    sourceLabel: 'fixture-legacy-db.json',
    characters: [bobCharacter, unownedCharacter],
    campaigns: [validCampaign, unownedCampaign],
    maps: [inheritedMap, orphanMap],
    combatRooms: [linkedRoom, orphanRoom],
    homebrew: [validHomebrew, unownedHomebrew],
    customSheets: [
      {
        id: 'sheet-alice-1',
        ownerUid: ALICE_UID,
        name: 'Alice Custom Paladin Sheet',
        system: '5e-2024',
        author: 'Alice',
        blocks: [],
        updatedAt: '2026-11-25',
      },
      {
        id: 'sheet-local-unowned',
        name: 'Browser Local Draft Sheet',
        system: '5e-2024',
        author: 'Guest',
        blocks: [],
        updatedAt: '2026-11-25',
      },
    ],
    sourcebookPdfs: [
      {
        bookId: 'rb-5e24-phb',
        fileName: 'alice-phb.pdf',
        sizeBytes: 1024,
        ownerUid: ALICE_UID,
      },
      {
        bookId: 'rb-5e14-phb',
        fileName: 'sample-test.pdf',
        sizeBytes: 218,
        // Missing ownerUid just like legacy data/pdfs/manifest.json
      },
    ],
  };
}

test('buildMigrationPlan preserves ownership and relationships while quarantining unowned records without inventing UIDs', () => {
  const plan = buildMigrationPlan(makeFixtureBundle());

  // Accounting invariant: every source record is either resolved or unresolved
  assert.equal(plan.sourceCounts.character, 2);
  assert.equal(plan.resolvedCounts.character, 1);
  assert.equal(plan.unresolvedCounts.character, 1);

  assert.equal(plan.sourceCounts.campaign, 2);
  assert.equal(plan.resolvedCounts.campaign, 1);
  assert.equal(plan.unresolvedCounts.campaign, 1);

  assert.equal(plan.sourceCounts.map, 2);
  assert.equal(plan.resolvedCounts.map, 1);
  assert.equal(plan.unresolvedCounts.map, 1);

  assert.equal(plan.sourceCounts.combatRoom, 2);
  assert.equal(plan.resolvedCounts.combatRoom, 1);
  assert.equal(plan.unresolvedCounts.combatRoom, 1);

  assert.equal(plan.sourceCounts.homebrew, 2);
  assert.equal(plan.resolvedCounts.homebrew, 1);
  assert.equal(plan.unresolvedCounts.homebrew, 1);

  assert.equal(plan.sourceCounts.customSheet, 2);
  assert.equal(plan.resolvedCounts.customSheet, 1);
  assert.equal(plan.unresolvedCounts.customSheet, 1);

  assert.equal(plan.sourceCounts.sourcebookPdf, 2);
  assert.equal(plan.resolvedCounts.sourcebookPdf, 1);
  assert.equal(plan.unresolvedCounts.sourcebookPdf, 1);

  // Verify ALL 7 unowned records were explicitly quarantined (never invented, never dropped)
  const unresolvedIds = new Set(plan.unresolvedRecords.map((u) => u.recordId));
  assert.deepEqual(unresolvedIds, new Set([
    'char-unowned-local',
    'camp-legacy-orphan',
    'map-orphan',
    'room-orphan-standalone',
    'hb-seed-no-uid',
    'sheet-local-unowned',
    'rb-5e14-phb',
  ]));

  // Verify character relationship: Bob's character automatically shares with Campaign DM Alice
  const bobCharWrite = plan.plannedWrites.find((w) => w.docPath === 'characters/char-bob');
  assert.ok(bobCharWrite);
  assert.deepEqual(bobCharWrite.payload.sharedWithDmUids, [ALICE_UID]);

  // Verify campaign splits DM-private inviteCode & onDeckMonsters into private/dm
  const campWrite = plan.plannedWrites.find((w) => w.docPath === 'campaigns/camp-citadel');
  assert.ok(campWrite);
  assert.equal('inviteCode' in campWrite.payload, false);
  assert.equal('onDeckMonsters' in campWrite.payload, false);
  assert.deepEqual(campWrite.payload.memberUids, [ALICE_UID, BOB_UID]);

  const campPrivWrite = plan.plannedWrites.find(
    (w) => w.docPath === 'campaigns/camp-citadel/private/dm'
  );
  assert.ok(campPrivWrite);
  assert.equal(campPrivWrite.payload.inviteCode, 'CITADEL-4242');

  // Verify unverified guest roster slot emitted a warning instead of inventing a member UID
  assert.ok(plan.warnings.some((w) => w.code === 'UNVERIFIED_PLAYER_ROSTER_SLOT'));

  // Verify combat room enriched PC token ownerUid from verified character owner & isolated DM deck
  const roomWrite = plan.plannedWrites.find((w) => w.docPath === 'combatRooms/room-citadel');
  assert.ok(roomWrite);
  const tokens = roomWrite.payload.tokens as MapToken[];
  assert.equal(tokens[0].ownerUid, BOB_UID);
  assert.ok(
    plan.plannedWrites.some((w) => w.docPath === 'combatRooms/room-citadel/dmState/deck')
  );
});

test('buildMigrationPlan quarantines characters with conflicting player UIDs across campaigns', () => {
  const bundle = parseLegacyJsonBundle({
    campaigns: [
      {
        id: 'c1',
        name: 'Camp One',
        system: '5e-2024',
        dmUid: ALICE_UID,
        dmName: 'Alice',
        description: '',
        inviteCode: 'ONE-1111',
        roomId: 'r1',
        status: 'Active',
        players: [{ id: 'p1', userId: BOB_UID, playerName: 'Bob', characterId: 'char-conflict', joinedAt: '2026-11-01' }],
        createdAt: '2026-11-01',
      },
      {
        id: 'c2',
        name: 'Camp Two',
        system: '5e-2024',
        dmUid: ALICE_UID,
        dmName: 'Alice',
        description: '',
        inviteCode: 'TWO-2222',
        roomId: 'r2',
        status: 'Active',
        players: [{ id: 'p2', userId: CAROL_UID, playerName: 'Carol', characterId: 'char-conflict', joinedAt: '2026-11-02' }],
        createdAt: '2026-11-02',
      },
    ],
    characters: [
      { id: 'char-conflict', name: 'Ambiguous Hero', system: '5e-2024' },
    ],
  });

  const plan = buildMigrationPlan(bundle);
  assert.equal(plan.resolvedCounts.character, 0);
  assert.equal(plan.unresolvedCounts.character, 1);
  assert.equal(plan.unresolvedRecords[0].reasonCode, 'CONFLICTING_OWNER');
});

test('executeMigrationPlan is strictly idempotent across repeated runs and validates integrity', async () => {
  const plan = buildMigrationPlan(makeFixtureBundle());
  const target = new InMemoryMigrationTarget();

  // Pass 1: Creates all planned documents
  const pass1 = await executeMigrationPlan(plan, target, {
    runId: 'run-1',
    mode: 'apply',
    conflictPolicy: 'skip',
  });
  assert.equal(pass1.report.integrity.passed, true);
  assert.equal(pass1.report.totals.docsCreated, plan.plannedWrites.length);
  assert.equal(pass1.report.totals.docsFailed, 0);
  const countAfterPass1 = target.size();

  // Pass 2 & Pass 3: Re-running produces ZERO new creates, ZERO updates, ZERO duplicates!
  const pass2 = await executeMigrationPlan(plan, target, {
    runId: 'run-2',
    mode: 'apply',
    conflictPolicy: 'skip',
  });
  assert.equal(pass2.report.integrity.passed, true);
  assert.equal(pass2.report.totals.docsCreated, 0);
  assert.equal(pass2.report.totals.docsUpdated, 0);
  assert.equal(pass2.report.totals.docsUnchangedSkipped, plan.plannedWrites.length);
  assert.equal(target.size(), countAfterPass1);

  const pass3 = await executeMigrationPlan(plan, target, {
    runId: 'run-3',
    mode: 'apply',
    conflictPolicy: 'update',
  });
  assert.equal(pass3.report.totals.docsCreated, 0);
  assert.equal(pass3.report.totals.docsUpdated, 0);
  assert.equal(pass3.report.totals.docsUnchangedSkipped, plan.plannedWrites.length);
  assert.equal(target.size(), countAfterPass1);

  // Report markdown renders cleanly with entity counts and unresolved list
  const md = formatMigrationReportMarkdown(pass1.report);
  assert.match(md, /Integrity Verification\*\*: PASSED/);
  assert.match(md, /Unresolved \/ Quarantined Records \(7\)/);
  assert.match(md, /char-unowned-local/);
});

test('executeMigrationRollback cleanly deletes created docs and restores updated pre-images without touching unrelated docs', async () => {
  const plan = buildMigrationPlan(makeFixtureBundle());
  const preExistingUnrelated = { id: 'keep-me', ownerUid: CAROL_UID, name: 'Untouched' };
  const preExistingBobChar = {
    id: 'char-bob',
    ownerUid: BOB_UID,
    name: 'Old Pre-Migration Bram',
    level: 3,
  };

  const target = new InMemoryMigrationTarget({
    'characters/char-unrelated': preExistingUnrelated,
    'characters/char-bob': preExistingBobChar,
  });

  // Execute migration with conflictPolicy: 'update' so char-bob is updated with pre-image captured
  const { report, rollbackManifest } = await executeMigrationPlan(plan, target, {
    runId: 'run-rollback-test',
    mode: 'apply',
    conflictPolicy: 'update',
  });
  assert.equal(report.totals.docsUpdated, 1);
  assert.equal(report.totals.docsCreated, plan.plannedWrites.length - 1);

  const updatedBob = await target.getDocument('characters/char-bob');
  assert.equal(updatedBob?.name, 'Bram Ironshield');

  // Execute rollback
  const rollbackRes = await executeMigrationRollback(target, rollbackManifest);
  assert.equal(rollbackRes.verified, true);
  assert.equal(rollbackRes.failed.length, 0);
  assert.equal(rollbackRes.deletedCount, plan.plannedWrites.length - 1);
  assert.equal(rollbackRes.restoredCount, 1);

  // Verify exact restoration to pre-migration state
  assert.equal(target.size(), 2);
  const restoredBob = await target.getDocument('characters/char-bob');
  assert.ok(restoredBob);
  assert.equal(
    computePayloadHash(restoredBob),
    computePayloadHash(preExistingBobChar)
  );
  const untouched = await target.getDocument('characters/char-unrelated');
  assert.equal(untouched?.name, 'Untouched');
});

test('pre-migration backup creates SHA-256 verified copies, preserves originals untouched, and restores cleanly', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'mythosforge-mig-backup-'));
  try {
    const srcDir = path.join(tmpRoot, 'data', 'pdfs');
    fs.mkdirSync(srcDir, { recursive: true });
    const manifestFile = path.join(srcDir, 'manifest.json');
    const originalJson = JSON.stringify(
      { 'rb-5e14-phb': { fileName: 'sample-test.pdf', sizeBytes: 218 } },
      null,
      2
    );
    fs.writeFileSync(manifestFile, originalJson, 'utf-8');
    const originalSha = computeFileSha256(manifestFile);

    const sources = discoverLegacyJsonSources({ projectRoot: tmpRoot });
    assert.equal(sources.pdfManifestPaths.length, 1);

    const backup = createVerifiedBackup({
      runId: 'backup-unit-1',
      backupRootDir: path.join(tmpRoot, 'backups'),
      sourceFiles: [manifestFile],
    });
    assert.equal(backup.verified, true);
    assert.equal(backup.files.length, 1);
    assert.equal(backup.files[0].sha256, originalSha);
    assert.equal(verifyBackupManifest(backup).valid, true);

    // Original file still intact and identical
    assert.equal(fs.existsSync(manifestFile), true);
    assert.equal(computeFileSha256(manifestFile), originalSha);

    // Simulate accidental modification and verify restore recovers exact original bytes
    fs.writeFileSync(manifestFile, '{"corrupted":true}', 'utf-8');
    const restored = restoreJsonFilesFromBackup(backup);
    assert.equal(restored.errors.length, 0);
    assert.equal(computeFileSha256(manifestFile), originalSha);

    // Load combined bundle flags unowned manifest record cleanly
    const loaded = loadCombinedLegacyBundleFromDisk(sources);
    const plan = buildMigrationPlan(loaded);
    assert.equal(plan.unresolvedCounts.sourcebookPdf, 1);
    assert.equal(plan.unresolvedRecords[0].reasonCode, 'MISSING_OWNER');
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});
