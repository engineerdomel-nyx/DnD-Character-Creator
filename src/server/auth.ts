import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import type {
  Campaign,
  CharacterSheet,
  CombatRoomState,
  MapToken,
  TacticalMap,
} from '../types/ttrpg.ts';

export interface AuthenticatedUser {
  uid: string;
  email: string;
  emailVerified: boolean;
  name: string;
  isAdmin: boolean;
}

export interface RoomAccessResult {
  allowed: boolean;
  role: 'GM' | 'Player' | null;
  campaign?: Campaign;
  reason?: string;
}

export interface WsTicketRecord {
  user: AuthenticatedUser;
  roomId: string;
  characterId: string;
  role: 'GM' | 'Player';
  expiresAt: number;
}

const BOOTSTRAP_ADMIN_EMAIL = 'engineerdomel@gmail.com';
const SAFE_UID_RE = /^[a-zA-Z0-9_-]{1,128}$/;
const SAFE_BOOK_ID_RE = /^[a-z0-9-]+$/i;
const WS_TICKET_TTL_MS = 60_000;

/**
 * Character fields a Campaign DM is permitted to sync during active play
 * (matching firestore.rules scoped DM combat-sync permissions).
 * Core character identity, ownership, abilities, class, and deletion remain owner-only.
 */
export const DM_COMBAT_SYNC_CHARACTER_FIELDS = new Set<string>([
  'hp',
  'conditions',
  'inventory',
  'weapons',
  'goldPieces',
  'heroPoints',
  'experiencePoints',
]);

function getConfiguredAdminEmails(): Set<string> {
  const emails = new Set<string>([BOOTSTRAP_ADMIN_EMAIL]);
  const raw = process.env.MYTHOSFORGE_ADMIN_EMAILS;
  if (raw) {
    for (const part of raw.split(',')) {
      const normalized = part.trim().toLowerCase();
      if (normalized) emails.add(normalized);
    }
  }
  return emails;
}

let cachedProjectId: string | null = null;

function loadFirebaseProjectId(): string | null {
  if (cachedProjectId !== null) return cachedProjectId;
  if (process.env.FIREBASE_PROJECT_ID?.trim()) {
    cachedProjectId = process.env.FIREBASE_PROJECT_ID.trim();
    return cachedProjectId;
  }
  try {
    const configPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    if (fs.existsSync(configPath)) {
      const parsed = JSON.parse(fs.readFileSync(configPath, 'utf-8')) as {
        projectId?: string;
      };
      if (parsed.projectId && parsed.projectId !== 'remixed-project-id') {
        cachedProjectId = parsed.projectId;
        return cachedProjectId;
      }
    }
  } catch {
    // Ignore missing config in isolated unit tests
  }
  return null;
}

function loadFirebaseDatabaseId(): string | undefined {
  if (process.env.FIREBASE_FIRESTORE_DATABASE_ID?.trim()) {
    return process.env.FIREBASE_FIRESTORE_DATABASE_ID.trim();
  }
  try {
    const configPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    if (fs.existsSync(configPath)) {
      const parsed = JSON.parse(fs.readFileSync(configPath, 'utf-8')) as {
        firestoreDatabaseId?: string;
      };
      if (parsed.firestoreDatabaseId?.trim()) {
        return parsed.firestoreDatabaseId.trim();
      }
    }
  } catch {
    // Ignore missing config in isolated unit tests
  }
  return undefined;
}

export function loadFirebaseStorageBucket(): string | undefined {
  if (process.env.MYTHOSFORGE_PDF_BUCKET?.trim()) {
    return process.env.MYTHOSFORGE_PDF_BUCKET.trim();
  }
  if (process.env.FIREBASE_STORAGE_BUCKET?.trim()) {
    return process.env.FIREBASE_STORAGE_BUCKET.trim();
  }
  try {
    const configPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    if (fs.existsSync(configPath)) {
      const parsed = JSON.parse(fs.readFileSync(configPath, 'utf-8')) as {
        storageBucket?: string;
      };
      if (parsed.storageBucket?.trim()) {
        return parsed.storageBucket.trim();
      }
    }
  } catch {
    // Ignore missing config in isolated unit tests
  }
  return undefined;
}

export function getFirebaseAdminApp() {
  const projectId = loadFirebaseProjectId();
  if (!projectId) return null;
  const storageBucket = loadFirebaseStorageBucket();
  return getApps().length
    ? getApp()
    : initializeApp(storageBucket ? { projectId, storageBucket } : { projectId });
}

function getFirebaseAdminAuth() {
  const app = getFirebaseAdminApp();
  if (!app) return null;
  return getAuth(app);
}

export interface AuthoritativeRoomOwnership {
  exists: boolean;
  ownerUid?: string;
  memberUids?: string[];
  campaignId?: string;
  name?: string;
  system?: string;
}

export type RoomOwnershipVerifier = (
  roomId: string,
  actorUid: string
) => Promise<AuthoritativeRoomOwnership | null>;

/**
 * Creates a server-side Cloud Firestore verifier for combat room ownership
 * (used on Blaze / Cloud Run environments with IAM access so clients can never
 * pre-claim another DM's room on a cold server instance).
 */
export function createFirestoreRoomOwnershipVerifier(): RoomOwnershipVerifier | undefined {
  const explicitlyEnabled = process.env.MYTHOSFORGE_VERIFY_ROOM_FIRESTORE === 'true';
  const explicitlyDisabled = process.env.MYTHOSFORGE_VERIFY_ROOM_FIRESTORE === 'false';
  const hasServerCredentials = Boolean(
    process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim() ||
      process.env.K_SERVICE?.trim()
  );
  if (explicitlyDisabled || (!explicitlyEnabled && !hasServerCredentials)) {
    return undefined;
  }

  return async (roomId: string): Promise<AuthoritativeRoomOwnership | null> => {
    const app = getFirebaseAdminApp();
    if (!app) return null;
    try {
      const { getFirestore } = await import('firebase-admin/firestore');
      const databaseId = loadFirebaseDatabaseId();
      const db = databaseId ? getFirestore(app, databaseId) : getFirestore(app);
      const roomSnap = await db.collection('combatRooms').doc(roomId).get();
      if (!roomSnap.exists) {
        return { exists: false };
      }
      const data = roomSnap.data() as {
        ownerUid?: unknown;
        memberUids?: unknown;
        campaignId?: unknown;
        name?: unknown;
        system?: unknown;
      };
      const ownerUid =
        typeof data?.ownerUid === 'string' && isSafeUid(data.ownerUid)
          ? data.ownerUid
          : undefined;
      const memberUids = Array.isArray(data?.memberUids)
        ? data.memberUids.filter((u): u is string => typeof u === 'string' && isSafeUid(u))
        : [];
      const campaignId =
        typeof data?.campaignId === 'string' && isSafeUid(data.campaignId)
          ? data.campaignId
          : undefined;
      const name =
        typeof data?.name === 'string' && data.name.trim()
          ? data.name.trim().slice(0, 120)
          : undefined;
      const system =
        typeof data?.system === 'string' && data.system.trim()
          ? data.system.trim().slice(0, 24)
          : undefined;
      return {
        exists: true,
        ownerUid,
        memberUids,
        campaignId,
        name,
        system,
      };
    } catch (err) {
      console.error('Authoritative Firestore room ownership verification failed:', err);
      return null;
    }
  };
}

export function isSafeUid(uid: string | undefined): uid is string {
  return typeof uid === 'string' && SAFE_UID_RE.test(uid);
}

export function extractBearerToken(headerValue: string | undefined): string | null {
  if (!headerValue || typeof headerValue !== 'string') return null;
  const match = /^Bearer\s+([^\s]+)$/i.exec(headerValue.trim());
  return match ? match[1] : null;
}

/**
 * Cryptographically verifies a Firebase ID token using Google's public signing
 * keys (requires zero IAM roles and works on Starter Tier & Blaze projects).
 */
export async function verifyFirebaseBearerToken(
  token: string
): Promise<AuthenticatedUser | null> {
  if (!token || token.length > 8192) return null;
  const adminAuth = getFirebaseAdminAuth();
  if (!adminAuth) return null;
  try {
    const decoded = await adminAuth.verifyIdToken(token);
    if (!isSafeUid(decoded.uid)) return null;
    const email = typeof decoded.email === 'string' ? decoded.email.trim().toLowerCase() : '';
    const emailVerified = Boolean(decoded.email_verified);
    const displayName =
      typeof decoded.name === 'string' && decoded.name.trim()
        ? decoded.name.trim().slice(0, 80)
        : email
          ? email.split('@')[0].slice(0, 80)
          : 'Adventurer';
    const adminEmails = getConfiguredAdminEmails();
    const hasAdminClaim = decoded.admin === true || decoded.role === 'admin';
    const isAdmin =
      emailVerified && (hasAdminClaim || (Boolean(email) && adminEmails.has(email)));
    return {
      uid: decoded.uid,
      email,
      emailVerified,
      name: displayName,
      isAdmin,
    };
  } catch {
    return null;
  }
}

export function isVerifiedAuthenticatedUser(
  user: AuthenticatedUser | null | undefined
): user is AuthenticatedUser {
  return Boolean(user && isSafeUid(user.uid) && user.emailVerified);
}

/**
 * Single-use WebSocket ticket manager: replaces untrusted URL params and prevents
 * leaking Firebase JWTs into access logs or browser history.
 */
export class WsTicketStore {
  private tickets = new Map<string, WsTicketRecord>();

  issue(
    user: AuthenticatedUser,
    roomId: string,
    role: 'GM' | 'Player',
    characterId = '',
    nowMs = Date.now()
  ): string {
    this.prune(nowMs);
    const token = crypto.randomBytes(32).toString('base64url');
    this.tickets.set(token, {
      user,
      roomId,
      role,
      characterId: characterId.slice(0, 128),
      expiresAt: nowMs + WS_TICKET_TTL_MS,
    });
    return token;
  }

  consume(
    ticket: string | null | undefined,
    expectedRoomId: string,
    nowMs = Date.now()
  ): WsTicketRecord | null {
    this.prune(nowMs);
    if (!ticket) return null;
    const record = this.tickets.get(ticket);
    if (!record) return null;
    this.tickets.delete(ticket); // Strict single-use
    if (record.expiresAt < nowMs) return null;
    if (record.roomId !== expectedRoomId) return null;
    return record;
  }

  private prune(nowMs: number) {
    for (const [key, rec] of this.tickets.entries()) {
      if (rec.expiresAt < nowMs) {
        this.tickets.delete(key);
      }
    }
  }
}

export function getPersonalRoomIdForUser(uid: string): string {
  const shortHash = crypto.createHash('sha256').update(uid).digest('hex').slice(0, 10);
  return `table-${shortHash}`;
}

export function isCampaignDm(user: AuthenticatedUser, campaign: Campaign): boolean {
  return Boolean(campaign.dmUid && campaign.dmUid === user.uid);
}

export function isCampaignMember(user: AuthenticatedUser, campaign: Campaign): boolean {
  if (isCampaignDm(user, campaign)) return true;
  return campaign.players.some((p) => Boolean(p.userId && p.userId === user.uid));
}

export function canAccessCampaign(user: AuthenticatedUser, campaign: Campaign): boolean {
  return isCampaignMember(user, campaign);
}

/**
 * Strips DM-private fields (invite code and staged on-deck monsters) when
 * returning a campaign to a non-DM player.
 */
export function sanitizeCampaignForUser(
  user: AuthenticatedUser,
  campaign: Campaign
): Campaign {
  if (isCampaignDm(user, campaign)) {
    return campaign;
  }
  const { onDeckMonsters: _hiddenDeck, ...playerSafeCampaign } = campaign;
  return {
    ...playerSafeCampaign,
    inviteCode: '',
  };
}

/**
 * Derives a user's authoritative role in a combat room strictly from server-side
 * campaign / room ownership. Client-supplied `?role=GM` or `{ role: 'GM' }` is
 * NEVER consulted.
 */
export function resolveRoomAccess(
  user: AuthenticatedUser,
  roomId: string,
  campaigns: Campaign[],
  rooms: Record<string, CombatRoomState>
): RoomAccessResult {
  const safeRoomId = roomId.trim();
  if (!safeRoomId) {
    return { allowed: false, role: null, reason: 'Room ID is required.' };
  }

  const campaign = campaigns.find((c) => c.roomId === safeRoomId);
  if (campaign) {
    if (isCampaignDm(user, campaign)) {
      return { allowed: true, role: 'GM', campaign };
    }
    if (isCampaignMember(user, campaign)) {
      return { allowed: true, role: 'Player', campaign };
    }
    return {
      allowed: false,
      role: null,
      reason: 'You must join this campaign with a valid invite code to access its table.',
    };
  }

  const existingRoom = rooms[safeRoomId];
  if (existingRoom) {
    if (existingRoom.ownerUid && existingRoom.ownerUid === user.uid) {
      return { allowed: true, role: 'GM' };
    }
    const roomWithMembers = existingRoom as CombatRoomState & {
      memberUids?: string[];
    };
    if (
      Array.isArray(roomWithMembers.memberUids) &&
      roomWithMembers.memberUids.includes(user.uid)
    ) {
      return { allowed: true, role: 'Player' };
    }
    return {
      allowed: false,
      role: null,
      reason: 'You do not have permission to access this combat room.',
    };
  }

  if (safeRoomId === getPersonalRoomIdForUser(user.uid)) {
    return { allowed: true, role: 'GM' };
  }

  return {
    allowed: false,
    role: null,
    reason: 'Combat room not found or access denied.',
  };
}

export function canReadCharacter(
  user: AuthenticatedUser,
  character: CharacterSheet,
  campaigns: Campaign[]
): boolean {
  if (character.ownerUid && character.ownerUid === user.uid) return true;
  if (character.campaignId) {
    const camp = campaigns.find((c) => c.id === character.campaignId);
    if (camp && isCampaignDm(user, camp)) return true;
  }
  // Also allow a DM to inspect any character explicitly assigned to their campaign roster
  return campaigns.some(
    (c) =>
      isCampaignDm(user, c) &&
      c.players.some((p) => p.characterId === character.id)
  );
}

export function isCharacterOwner(
  user: AuthenticatedUser,
  character: CharacterSheet
): boolean {
  return Boolean(character.ownerUid && character.ownerUid === user.uid);
}

export function isCharacterCampaignDm(
  user: AuthenticatedUser,
  character: CharacterSheet,
  campaigns: Campaign[]
): boolean {
  if (character.campaignId) {
    const camp = campaigns.find((c) => c.id === character.campaignId);
    if (camp && isCampaignDm(user, camp)) return true;
  }
  return campaigns.some(
    (c) =>
      isCampaignDm(user, c) &&
      c.players.some((p) => p.characterId === character.id)
  );
}

/**
 * Enforces owner-full vs. DM-scoped combat-sync write permissions on characters.
 * When `patchKeys` is provided:
 * - Owner may edit any non-ownership sheet field.
 * - Assigned Campaign DM may ONLY edit fields in DM_COMBAT_SYNC_CHARACTER_FIELDS.
 * When `patchKeys` is omitted (full document replacement), ONLY the owner is allowed.
 */
export function canWriteCharacter(
  user: AuthenticatedUser,
  character: CharacterSheet,
  campaigns: Campaign[],
  patchKeys?: readonly string[]
): boolean {
  if (isCharacterOwner(user, character)) {
    if (!patchKeys) return true;
    return !patchKeys.includes('ownerUid');
  }
  if (!patchKeys || patchKeys.length === 0) {
    return false;
  }
  if (!isCharacterCampaignDm(user, character, campaigns)) {
    return false;
  }
  return patchKeys.every((key) => DM_COMBAT_SYNC_CHARACTER_FIELDS.has(key));
}

export function canDeleteCharacter(
  user: AuthenticatedUser,
  character: CharacterSheet
): boolean {
  return Boolean(character.ownerUid && character.ownerUid === user.uid);
}

export function canReadMap(
  user: AuthenticatedUser,
  map: TacticalMap,
  campaigns: Campaign[]
): boolean {
  if (map.ownerUid && map.ownerUid === user.uid) return true;
  if (map.campaignId) {
    const camp = campaigns.find((c) => c.id === map.campaignId);
    if (!camp) return false;
    if (isCampaignDm(user, camp)) return true;
    if (isCampaignMember(user, camp) && map.visibleToPlayers !== false) {
      return true;
    }
  }
  return false;
}

export function canWriteMap(
  user: AuthenticatedUser,
  map: TacticalMap,
  campaigns: Campaign[]
): boolean {
  if (map.ownerUid && map.ownerUid === user.uid) return true;
  if (map.campaignId) {
    const camp = campaigns.find((c) => c.id === map.campaignId);
    if (camp && isCampaignDm(user, camp)) return true;
  }
  return false;
}

/**
 * Verifies whether an authenticated room actor may move or update a token.
 * Uses server-derived role and character ownership UID — never trusts display names.
 */
export function canActorControlToken(
  actor: { uid: string; role: 'GM' | 'Player'; characterId?: string },
  token: MapToken,
  characters: CharacterSheet[]
): boolean {
  if (actor.role === 'GM') return true;
  if (token.kind !== 'pc') return false;
  if (token.ownerUid && token.ownerUid === actor.uid) return true;
  if (token.characterId) {
    const linkedChar = characters.find((c) => c.id === token.characterId);
    if (linkedChar && linkedChar.ownerUid === actor.uid) {
      return true;
    }
  }
  return false;
}

/**
 * Confines user-uploaded sourcebook PDFs to a per-user directory so users can
 * only access, overwrite, or delete their own uploaded retail PDFs.
 */
export function resolveUserPdfPaths(
  basePdfsDir: string,
  uid: string,
  bookId: string,
  validBookIds: ReadonlySet<string>
): { userDir: string; manifestPath: string; pdfPath: string } | null {
  if (!isSafeUid(uid) || !validBookIds.has(bookId) || !SAFE_BOOK_ID_RE.test(bookId)) {
    return null;
  }
  const resolvedBase = path.resolve(basePdfsDir);
  const userDir = path.resolve(resolvedBase, uid);
  if (!userDir.startsWith(resolvedBase + path.sep)) {
    return null;
  }
  const manifestPath = path.resolve(userDir, 'manifest.json');
  const pdfPath = path.resolve(userDir, `${bookId}.pdf`);
  if (
    !manifestPath.startsWith(userDir + path.sep) ||
    !pdfPath.startsWith(userDir + path.sep)
  ) {
    return null;
  }
  return { userDir, manifestPath, pdfPath };
}

const SAFE_DATA_IMAGE_RE = /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=\s]+$/i;
const PRIVATE_HOST_RE =
  /^(localhost|127\.|10\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[::1\]|0\.0\.0\.0)/i;

/**
 * Validates map background image URLs to prevent XSS (`javascript:`, `data:text/html`,
 * SVG scripts) and SSRF against internal/loopback hosts.
 */
export function sanitizeBackgroundImageUrl(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 14_000_000) return undefined;
  if (trimmed.startsWith('/images/') && !trimmed.includes('..')) {
    return trimmed;
  }
  if (SAFE_DATA_IMAGE_RE.test(trimmed)) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return undefined;
    if (PRIVATE_HOST_RE.test(parsed.hostname)) return undefined;
    return parsed.toString();
  } catch {
    return undefined;
  }
}

/**
 * Validates portrait/avatar URLs (max 512 chars) to prevent javascript: or
 * non-image data: URI injection while preserving relative /images/ paths and HTTPS URLs.
 */
export function sanitizePortraitUrl(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 512) return undefined;
  if (
    trimmed.startsWith('/images/') &&
    !trimmed.includes('..') &&
    /^\/images\/[a-zA-Z0-9_\-./]+$/.test(trimmed)
  ) {
    return trimmed;
  }
  if (SAFE_DATA_IMAGE_RE.test(trimmed)) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return undefined;
    if (PRIVATE_HOST_RE.test(parsed.hostname)) return undefined;
    return parsed.toString();
  } catch {
    return undefined;
  }
}
