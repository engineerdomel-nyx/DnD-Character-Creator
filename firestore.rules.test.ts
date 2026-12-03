import fs from 'node:fs';
import path from 'node:path';
import test, { after, before, beforeEach } from 'node:test';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';

const PROJECT_ID = 'mythosforge-rules-test';
const RULES_PATH = path.resolve(process.cwd(), 'firestore.rules');

const DM_UID = 'uid_alice_dm';
const PLAYER_UID = 'uid_bob_player';
const OTHER_PLAYER_UID = 'uid_carol_player';
const OUTSIDER_UID = 'uid_mallory_outsider';

let testEnv: RulesTestEnvironment;

function makeCharacterDoc(overrides: Record<string, unknown> = {}) {
  return {
    id: 'char-bob-1',
    ownerUid: PLAYER_UID,
    sharedWithDmUids: [DM_UID],
    name: 'Bram Ironshield',
    system: '5e-2024',
    campaignId: 'camp-obsidian',
    ancestry: 'Dwarf',
    className: 'Fighter',
    level: 5,
    experiencePoints: 6500,
    portraitUrl: '/images/portraits/bram.webp',
    abilities: { str: 18, dex: 12, con: 16, int: 10, wis: 12, cha: 8 },
    hp: { current: 44, max: 44, temp: 0 },
    armor: { ac: 18 },
    speed: 30,
    castingAbility: 'wis',
    castingProficiency: 'untrained',
    spellSlots: [],
    heroPoints: 1,
    conditions: [],
    saves: [],
    skills: [],
    weapons: [],
    spells: [],
    features: [],
    notes: 'Ready for the dungeon.',
    goldPieces: 150,
    inventory: [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    ...overrides,
  };
}

function makeCampaignDoc(overrides: Record<string, unknown> = {}) {
  return {
    id: 'camp-obsidian',
    dmUid: DM_UID,
    dmName: 'Alice DM',
    name: 'Obsidian Sanctum',
    system: '5e-2024',
    description: 'High-stakes dungeon delve.',
    roomId: 'room-obsidian',
    status: 'Active',
    experienceProgression: 'standard',
    players: [],
    memberUids: [DM_UID],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    ...overrides,
  };
}

function makeCombatRoomDoc(overrides: Record<string, unknown> = {}) {
  return {
    roomId: 'room-obsidian',
    ownerUid: DM_UID,
    campaignId: 'camp-obsidian',
    memberUids: [DM_UID, PLAYER_UID],
    name: 'Obsidian Vault',
    playersCanViewMap: true,
    system: '5e-2024',
    gridCols: 20,
    gridRows: 15,
    round: 1,
    activeTurnIndex: 0,
    tokens: [],
    terrain: {},
    fog: { '1,1': true },
    aoeTemplates: [],
    rollLog: [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    ...overrides,
  };
}

before(async () => {
  const hostPort = (process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8080').split(':');
  const host = hostPort[0] || '127.0.0.1';
  const port = Number(hostPort[1] || 8080);

  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: {
      host,
      port,
      rules: fs.readFileSync(RULES_PATH, 'utf8'),
    },
  });
});

beforeEach(async () => {
  await testEnv.clearFirestore();
});

after(async () => {
  await testEnv?.cleanup();
});

test('Character ownership: verified owner can CRUD, unverified/outsiders blocked, portraitUrl XSS blocked', async () => {
  const bobDb = testEnv.authenticatedContext(PLAYER_UID, {
    email: 'bob@example.com',
    email_verified: true,
  }).firestore();
  const unverifiedDb = testEnv.authenticatedContext(PLAYER_UID, {
    email: 'bob@example.com',
    email_verified: false,
  }).firestore();
  const malloryDb = testEnv.authenticatedContext(OUTSIDER_UID, {
    email: 'mallory@example.com',
    email_verified: true,
  }).firestore();
  const unauthDb = testEnv.unauthenticatedContext().firestore();

  // Unverified user cannot create character
  await assertFails(setDoc(doc(unverifiedDb, 'characters', 'char-bob-1'), makeCharacterDoc()));

  // XSS portraitUrl rejected
  await assertFails(
    setDoc(
      doc(bobDb, 'characters', 'char-bob-xss'),
      makeCharacterDoc({ id: 'char-bob-xss', portraitUrl: 'javascript:alert(1)' })
    )
  );

  // Spoofed ownerUid rejected
  await assertFails(
    setDoc(
      doc(malloryDb, 'characters', 'char-spoof'),
      makeCharacterDoc({ id: 'char-spoof', ownerUid: PLAYER_UID })
    )
  );

  // Verified owner creates character cleanly
  await assertSucceeds(setDoc(doc(bobDb, 'characters', 'char-bob-1'), makeCharacterDoc()));

  // Unauthenticated & outsider reads/deletes denied
  await assertFails(getDoc(doc(unauthDb, 'characters', 'char-bob-1')));
  await assertFails(getDoc(doc(malloryDb, 'characters', 'char-bob-1')));
  await assertFails(deleteDoc(doc(malloryDb, 'characters', 'char-bob-1')));

  // Owner cannot reassign immutable ownerUid
  await assertFails(
    updateDoc(doc(bobDb, 'characters', 'char-bob-1'), {
      ownerUid: OUTSIDER_UID,
      updatedAt: serverTimestamp(),
    })
  );

  // Owner can update sheet fields including experiencePoints and delete own character
  await assertSucceeds(
    updateDoc(doc(bobDb, 'characters', 'char-bob-1'), {
      level: 6,
      experiencePoints: 14000,
      updatedAt: serverTimestamp(),
    })
  );
  await assertSucceeds(deleteDoc(doc(bobDb, 'characters', 'char-bob-1')));
});

test('DM permissions & XP updates: assigned DM can update experiencePoints/combat sync ONLY, not core build fields', async () => {
  const bobDb = testEnv.authenticatedContext(PLAYER_UID, {
    email: 'bob@example.com',
    email_verified: true,
  }).firestore();
  const dmDb = testEnv.authenticatedContext(DM_UID, {
    email: 'alice@example.com',
    email_verified: true,
  }).firestore();
  const carolDb = testEnv.authenticatedContext(OTHER_PLAYER_UID, {
    email: 'carol@example.com',
    email_verified: true,
  }).firestore();

  await assertSucceeds(setDoc(doc(bobDb, 'characters', 'char-bob-1'), makeCharacterDoc()));

  // Assigned DM can read and award XP + combat sync fields
  await assertSucceeds(getDoc(doc(dmDb, 'characters', 'char-bob-1')));
  await assertSucceeds(
    updateDoc(doc(dmDb, 'characters', 'char-bob-1'), {
      experiencePoints: 7250,
      goldPieces: 200,
      hp: { current: 35, max: 44, temp: 0 },
      updatedAt: serverTimestamp(),
    })
  );

  // Assigned DM CANNOT alter core build fields (className, level, abilities) or delete player's character
  await assertFails(
    updateDoc(doc(dmDb, 'characters', 'char-bob-1'), {
      className: 'Wizard',
      updatedAt: serverTimestamp(),
    })
  );
  await assertFails(
    updateDoc(doc(dmDb, 'characters', 'char-bob-1'), {
      level: 20,
      updatedAt: serverTimestamp(),
    })
  );
  await assertFails(deleteDoc(doc(dmDb, 'characters', 'char-bob-1')));

  // Another party member (Carol) CANNOT read or award XP to Bob's sheet
  await assertFails(getDoc(doc(carolDb, 'characters', 'char-bob-1')));
  await assertFails(
    updateDoc(doc(carolDb, 'characters', 'char-bob-1'), {
      experiencePoints: 99999,
      updatedAt: serverTimestamp(),
    })
  );
});

test('Campaign membership, experienceProgression, invite lookup, and DM-private isolation', async () => {
  const dmDb = testEnv.authenticatedContext(DM_UID, {
    email: 'alice@example.com',
    email_verified: true,
  }).firestore();
  const bobDb = testEnv.authenticatedContext(PLAYER_UID, {
    email: 'bob@example.com',
    email_verified: true,
  }).firestore();
  const malloryDb = testEnv.authenticatedContext(OUTSIDER_UID, {
    email: 'mallory@example.com',
    email_verified: true,
  }).firestore();

  // DM creates campaign + private/dm + exact invite code atomically
  const setupBatch = writeBatch(dmDb);
  setupBatch.set(doc(dmDb, 'campaigns', 'camp-obsidian'), makeCampaignDoc());
  setupBatch.set(doc(dmDb, 'campaigns', 'camp-obsidian', 'private', 'dm'), {
    campaignId: 'camp-obsidian',
    dmUid: DM_UID,
    inviteCode: 'OBSID-2026',
    onDeckMonsters: [{ name: 'Hidden Lich' }],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  setupBatch.set(doc(dmDb, 'campaignInvites', 'OBSID-2026'), {
    inviteCode: 'OBSID-2026',
    campaignId: 'camp-obsidian',
    dmUid: DM_UID,
    campaignName: 'Obsidian Sanctum',
    system: '5e-2024',
    roomId: 'room-obsidian',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  await assertSucceeds(setupBatch.commit());

  // DM can update experienceProgression
  await assertSucceeds(
    updateDoc(doc(dmDb, 'campaigns', 'camp-obsidian'), {
      experienceProgression: 'milestone',
      updatedAt: serverTimestamp(),
    })
  );

  // Listing all campaign invites is forbidden (anti-scraping), exact-key get is allowed
  await assertFails(getDocs(collection(bobDb, 'campaignInvites')));
  await assertSucceeds(getDoc(doc(bobDb, 'campaignInvites', 'OBSID-2026')));

  // Self-assigned DM role escalation during join is strictly rejected
  await assertFails(
    setDoc(doc(malloryDb, 'campaigns', 'camp-obsidian', 'members', OUTSIDER_UID), {
      uid: OUTSIDER_UID,
      campaignId: 'camp-obsidian',
      dmUid: DM_UID,
      role: 'dm',
      displayName: 'Mallory',
      inviteCode: 'OBSID-2026',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  );

  // Valid player atomic join using verified inviteCode succeeds
  const joinBatch = writeBatch(bobDb);
  joinBatch.set(doc(bobDb, 'campaigns', 'camp-obsidian', 'members', PLAYER_UID), {
    uid: PLAYER_UID,
    campaignId: 'camp-obsidian',
    dmUid: DM_UID,
    role: 'player',
    displayName: 'Bob Player',
    inviteCode: 'OBSID-2026',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  joinBatch.update(doc(bobDb, 'campaigns', 'camp-obsidian'), {
    players: [{ id: 'p-bob', userId: PLAYER_UID, playerName: 'Bob Player' }],
    memberUids: [DM_UID, PLAYER_UID],
    updatedAt: serverTimestamp(),
  });
  await assertSucceeds(joinBatch.commit());

  // Joined player can read campaign, CANNOT read DM-private secrets, CANNOT change experienceProgression
  await assertSucceeds(getDoc(doc(bobDb, 'campaigns', 'camp-obsidian')));
  await assertFails(getDoc(doc(bobDb, 'campaigns', 'camp-obsidian', 'private', 'dm')));
  await assertFails(
    updateDoc(doc(bobDb, 'campaigns', 'camp-obsidian'), {
      experienceProgression: 'fast',
      updatedAt: serverTimestamp(),
    })
  );

  // Outsider cannot read campaign
  await assertFails(getDoc(doc(malloryDb, 'campaigns', 'camp-obsidian')));
});

test('Combat room tiered permissions & PII/admin spoofing prevention', async () => {
  const dmDb = testEnv.authenticatedContext(DM_UID, {
    email: 'alice@example.com',
    email_verified: true,
  }).firestore();
  const bobDb = testEnv.authenticatedContext(PLAYER_UID, {
    email: 'bob@example.com',
    email_verified: true,
  }).firestore();
  const malloryDb = testEnv.authenticatedContext(OUTSIDER_UID, {
    email: 'mallory@example.com',
    email_verified: true,
  }).firestore();
  const spoofedAdminDb = testEnv.authenticatedContext(OUTSIDER_UID, {
    email: 'engineerdomel@gmail.com',
    email_verified: false,
  }).firestore();

  // Seed user profile & private PII doc for Alice
  await assertSucceeds(
    setDoc(doc(dmDb, 'users', DM_UID), {
      uid: DM_UID,
      displayName: 'Alice DM',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  );
  await assertSucceeds(
    setDoc(doc(dmDb, 'users', DM_UID, 'private', 'account'), {
      uid: DM_UID,
      email: 'alice@example.com',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  );

  // Cross-user PII read denied, unverified bootstrap-admin spoof denied, shadow field isAdmin denied
  await assertFails(getDoc(doc(malloryDb, 'users', DM_UID, 'private', 'account')));
  await assertFails(getDoc(doc(spoofedAdminDb, 'users', DM_UID, 'private', 'account')));
  await assertFails(
    setDoc(doc(malloryDb, 'users', OUTSIDER_UID), {
      uid: OUTSIDER_UID,
      displayName: 'Mallory',
      isAdmin: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  );

  // Seed combat room + DM hidden deck
  await assertSucceeds(setDoc(doc(dmDb, 'combatRooms', 'room-obsidian'), makeCombatRoomDoc()));
  await assertSucceeds(
    setDoc(doc(dmDb, 'combatRooms', 'room-obsidian', 'dmState', 'deck'), {
      roomId: 'room-obsidian',
      ownerUid: DM_UID,
      onDeckMonsters: [{ name: 'Trap Boss' }],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  );

  // Joined player can update tokens/rollLog, CANNOT tamper with fog/playersCanViewMap, CANNOT read DM deck
  await assertSucceeds(
    updateDoc(doc(bobDb, 'combatRooms', 'room-obsidian'), {
      rollLog: [{ id: 'roll-1', total: 18 }],
      updatedAt: serverTimestamp(),
    })
  );
  await assertFails(
    updateDoc(doc(bobDb, 'combatRooms', 'room-obsidian'), {
      fog: {},
      updatedAt: serverTimestamp(),
    })
  );
  await assertFails(getDoc(doc(bobDb, 'combatRooms', 'room-obsidian', 'dmState', 'deck')));

  // Blanket list scraping on /characters without owner filter is denied
  await assertFails(getDocs(collection(malloryDb, 'characters')));
  await assertSucceeds(
    getDocs(query(collection(bobDb, 'characters'), where('ownerUid', '==', PLAYER_UID)))
  );
});
