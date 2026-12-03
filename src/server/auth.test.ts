import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import {
  canActorControlToken,
  canDeleteCharacter,
  canReadCharacter,
  canReadMap,
  canWriteMap,
  extractBearerToken,
  getPersonalRoomIdForUser,
  resolveRoomAccess,
  resolveUserPdfPaths,
  sanitizeBackgroundImageUrl,
  sanitizeCampaignForUser,
  WsTicketStore,
  type AuthenticatedUser,
} from './auth.ts';
import type { Campaign, CharacterSheet, CombatRoomState, MapToken, TacticalMap } from '../types/ttrpg.ts';

const alice: AuthenticatedUser = {
  uid: 'uid_alice_dm',
  email: 'alice@example.com',
  emailVerified: true,
  name: 'Alice',
  isAdmin: false,
};

const bob: AuthenticatedUser = {
  uid: 'uid_bob_player',
  email: 'bob@example.com',
  emailVerified: true,
  name: 'Bob',
  isAdmin: false,
};

const mallory: AuthenticatedUser = {
  uid: 'uid_mallory_outsider',
  email: 'mallory@example.com',
  emailVerified: true,
  name: 'Mallory',
  isAdmin: false,
};

const sampleCampaign: Campaign = {
  id: 'camp-1',
  name: 'Shattered Citadel',
  system: '5e-2024',
  dmUid: alice.uid,
  dmName: 'Alice',
  description: 'Test campaign',
  inviteCode: 'SECRET-9999',
  roomId: 'room-citadel',
  status: 'Active',
  players: [
    {
      id: 'cp-bob',
      userId: bob.uid,
      playerName: 'Bob',
      characterId: 'char-bob',
      characterName: 'Bram',
      joinedAt: '2026-12-01',
    },
  ],
  createdAt: '2026-12-01',
};

const bobChar = {
  id: 'char-bob',
  ownerUid: bob.uid,
  name: 'Bram',
  system: '5e-2024',
  campaignId: 'camp-1',
} as CharacterSheet;

const aliceChar = {
  id: 'char-alice',
  ownerUid: alice.uid,
  name: 'Seraphina',
  system: '5e-2024',
} as CharacterSheet;

test('extractBearerToken parses valid Authorization header and rejects malformed values', () => {
  assert.equal(extractBearerToken('Bearer abc.def.ghi'), 'abc.def.ghi');
  assert.equal(extractBearerToken('bearer token123'), 'token123');
  assert.equal(extractBearerToken('Basic dXNlcjpwYXNz'), null);
  assert.equal(extractBearerToken(undefined), null);
});

test('resolveRoomAccess derives GM vs Player role strictly from campaign ownership, never client claims', () => {
  const rooms: Record<string, CombatRoomState> = {};

  // Campaign DM gets GM role
  const aliceAccess = resolveRoomAccess(alice, 'room-citadel', [sampleCampaign], rooms);
  assert.equal(aliceAccess.allowed, true);
  assert.equal(aliceAccess.role, 'GM');

  // Joined Player always gets Player role (cannot escalate to GM)
  const bobAccess = resolveRoomAccess(bob, 'room-citadel', [sampleCampaign], rooms);
  assert.equal(bobAccess.allowed, true);
  assert.equal(bobAccess.role, 'Player');

  // Outsider is completely denied
  const malloryAccess = resolveRoomAccess(mallory, 'room-citadel', [sampleCampaign], rooms);
  assert.equal(malloryAccess.allowed, false);
  assert.equal(malloryAccess.role, null);

  // Personal room belongs only to its owner
  const alicePersonal = getPersonalRoomIdForUser(alice.uid);
  assert.equal(resolveRoomAccess(alice, alicePersonal, [sampleCampaign], rooms).role, 'GM');
  assert.equal(resolveRoomAccess(bob, alicePersonal, [sampleCampaign], rooms).allowed, false);
});

test('WsTicketStore enforces single-use, room binding, and expiration', () => {
  const store = new WsTicketStore();
  const ticket = store.issue(bob, 'room-citadel', 'Player', 'char-bob', 1000);

  // Wrong room fails and consumes/invalidates ticket
  const wrongRoomTicket = store.issue(bob, 'room-citadel', 'Player', 'char-bob', 1000);
  assert.equal(store.consume(wrongRoomTicket, 'other-room', 1001), null);
  assert.equal(store.consume(wrongRoomTicket, 'room-citadel', 1002), null);

  // Valid consume works once, replay is rejected
  const first = store.consume(ticket, 'room-citadel', 5000);
  assert.ok(first);
  assert.equal(first.user.uid, bob.uid);
  assert.equal(first.role, 'Player');
  assert.equal(store.consume(ticket, 'room-citadel', 5001), null);

  // Expired ticket fails after TTL passes
  const expiredTicket = store.issue(bob, 'room-citadel', 'Player', 'char-bob', 6000);
  assert.equal(store.consume(expiredTicket, 'room-citadel', 6000 + 61_000), null);
});

test('character and campaign ownership separates users and hides invite codes from players', () => {
  assert.equal(canReadCharacter(bob, bobChar, [sampleCampaign]), true);
  assert.equal(canReadCharacter(alice, bobChar, [sampleCampaign]), true); // DM can inspect party char
  assert.equal(canReadCharacter(mallory, bobChar, [sampleCampaign]), false);
  assert.equal(canReadCharacter(bob, aliceChar, [sampleCampaign]), false);

  assert.equal(canDeleteCharacter(bob, bobChar), true);
  assert.equal(canDeleteCharacter(alice, bobChar), false); // DM cannot delete player's character

  assert.equal(sanitizeCampaignForUser(alice, sampleCampaign).inviteCode, 'SECRET-9999');
  assert.equal(sanitizeCampaignForUser(bob, sampleCampaign).inviteCode, '');
});

test('map access hides DM-private maps from players and blocks unauthorized writes', () => {
  const hiddenMap = {
    id: 'map-secret',
    ownerUid: alice.uid,
    campaignId: 'camp-1',
    visibleToPlayers: false,
  } as TacticalMap;

  const visibleMap = {
    id: 'map-public',
    ownerUid: alice.uid,
    campaignId: 'camp-1',
    visibleToPlayers: true,
  } as TacticalMap;

  assert.equal(canReadMap(alice, hiddenMap, [sampleCampaign]), true);
  assert.equal(canReadMap(bob, hiddenMap, [sampleCampaign]), false);
  assert.equal(canReadMap(bob, visibleMap, [sampleCampaign]), true);
  assert.equal(canReadMap(mallory, visibleMap, [sampleCampaign]), false);

  assert.equal(canWriteMap(alice, visibleMap, [sampleCampaign]), true);
  assert.equal(canWriteMap(bob, visibleMap, [sampleCampaign]), false);
});

test('canActorControlToken enforces UID ownership and blocks display-name spoofing', () => {
  const bobToken = {
    id: 'tok-char-bob',
    characterId: 'char-bob',
    kind: 'pc',
    ownerName: 'Bob',
    ownerUid: bob.uid,
  } as MapToken;

  const npcToken = {
    id: 'tok-goblin',
    kind: 'npc',
  } as MapToken;

  assert.equal(canActorControlToken({ uid: bob.uid, role: 'Player' }, bobToken, [bobChar]), true);
  assert.equal(canActorControlToken({ uid: mallory.uid, role: 'Player' }, bobToken, [bobChar]), false);
  assert.equal(canActorControlToken({ uid: bob.uid, role: 'Player' }, npcToken, [bobChar]), false);
  assert.equal(canActorControlToken({ uid: alice.uid, role: 'GM' }, npcToken, [bobChar]), true);
});

test('resolveUserPdfPaths isolates PDFs per user UID and blocks path traversal', () => {
  const base = '/tmp/mythosforge-pdfs';
  const validBooks = new Set(['rb-5e14-phb']);

  const alicePaths = resolveUserPdfPaths(base, alice.uid, 'rb-5e14-phb', validBooks);
  const bobPaths = resolveUserPdfPaths(base, bob.uid, 'rb-5e14-phb', validBooks);
  assert.ok(alicePaths && bobPaths);
  assert.notEqual(alicePaths.pdfPath, bobPaths.pdfPath);
  assert.ok(alicePaths.pdfPath.startsWith(path.resolve(base, alice.uid) + path.sep));

  assert.equal(resolveUserPdfPaths(base, '../etc', 'rb-5e14-phb', validBooks), null);
  assert.equal(resolveUserPdfPaths(base, alice.uid, '../../passwd', validBooks), null);
});

test('sanitizeBackgroundImageUrl blocks XSS and internal SSRF URLs', () => {
  assert.equal(sanitizeBackgroundImageUrl('javascript:alert(1)'), undefined);
  assert.equal(sanitizeBackgroundImageUrl('data:text/html,<script>alert(1)</script>'), undefined);
  assert.equal(sanitizeBackgroundImageUrl('data:image/svg+xml;base64,PHN2Zz4='), undefined);
  assert.equal(sanitizeBackgroundImageUrl('http://169.254.169.254/latest/meta-data/'), undefined);
  assert.equal(sanitizeBackgroundImageUrl('https://localhost:3000/secret'), undefined);
  assert.equal(sanitizeBackgroundImageUrl('/images/mf_hero_citadel.jpg'), '/images/mf_hero_citadel.jpg');
  assert.equal(sanitizeBackgroundImageUrl('https://cdn.example.com/map.png'), 'https://cdn.example.com/map.png');
  assert.ok(sanitizeBackgroundImageUrl('data:image/png;base64,iVBORw0KGgo='));
});
