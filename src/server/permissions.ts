import type {
  Campaign,
  CharacterSheet,
  CombatRoomState,
  HomebrewEntry,
  MapToken,
  TacticalMap,
} from '../types/ttrpg.ts';
import {
  canActorControlToken,
  canDeleteCharacter,
  canReadCharacter,
  canReadMap,
  canWriteCharacter,
  canWriteMap,
  DM_COMBAT_SYNC_CHARACTER_FIELDS,
  isCampaignDm,
  isCampaignMember,
  isCharacterCampaignDm,
  isCharacterOwner,
  isSafeUid,
  isVerifiedAuthenticatedUser,
  resolveRoomAccess,
  resolveUserPdfPaths,
  sanitizeCampaignForUser,
  type AuthenticatedUser,
  type WsTicketRecord,
  type WsTicketStore,
} from './auth.ts';

export type PrincipalRole =
  | 'guest'
  | 'unverified_user'
  | 'player'
  | 'campaign_dm'
  | 'resource_owner'
  | 'admin';

export type ResourceType =
  | 'compendium'
  | 'user_profile'
  | 'character'
  | 'campaign'
  | 'campaign_invite'
  | 'tactical_map'
  | 'combat_room'
  | 'combat_event'
  | 'ws_connection'
  | 'sourcebook_pdf'
  | 'homebrew';

export interface PermissionMatrixRow {
  resource: ResourceType;
  guest: string;
  unverified_user: string;
  player: string;
  campaign_dm: string;
  resource_owner: string;
  admin: string;
  enforcementBoundary: string;
}

/**
 * Authoritative MythosForge Role & Resource Permission Matrix.
 * Shared across server authorization checks, HTTP middleware, and security tests.
 */
export const PERMISSION_MATRIX: readonly PermissionMatrixRow[] = [
  {
    resource: 'compendium',
    guest: 'Read bundled rules, monsters, NPCs, campaign modules, reference PDFs',
    unverified_user: 'Same as guest',
    player: 'Same as guest',
    campaign_dm: 'Same as guest',
    resource_owner: 'Same as guest',
    admin: 'Same as guest',
    enforcementBoundary: 'Express read-only public catalog routes',
  },
  {
    resource: 'user_profile',
    guest: 'None (401)',
    unverified_user: 'Read own /api/me identity; cannot write protected cloud docs',
    player: 'Read/write own profile only (never escalate isAdmin/role)',
    campaign_dm: 'Read/write own profile only',
    resource_owner: 'Read/write own profile only',
    admin: 'Read/write own profile; verified via server token/claims only',
    enforcementBoundary: 'Express /api/me + Firestore users/{uid}',
  },
  {
    resource: 'character',
    guest: 'Local browser storage only (no server/cloud access)',
    unverified_user: 'Denied cloud writes (403)',
    player: 'No access to other players’ private sheets',
    campaign_dm: 'Read party sheets; scoped combat-sync write only (hp, conditions, inventory, weapons, goldPieces, heroPoints); no delete',
    resource_owner: 'Full read, update, and delete of own characters',
    admin: 'No implicit override of private player sheets',
    enforcementBoundary: 'authorizeCharacterAction + Firestore characters/{id}',
  },
  {
    resource: 'campaign',
    guest: 'None (401)',
    unverified_user: 'Denied mutations (403)',
    player: 'Read joined campaign (inviteCode & onDeckMonsters stripped); leave self',
    campaign_dm: 'Full read/write/delete, roster management, inviteCode, onDeckMonsters',
    resource_owner: 'Same as campaign_dm (campaign.dmUid)',
    admin: 'No implicit campaign takeover',
    enforcementBoundary: 'authorizeCampaignAction + sanitizeCampaignForUser + Firestore campaigns/{id}',
  },
  {
    resource: 'campaign_invite',
    guest: 'None',
    unverified_user: 'Denied',
    player: 'Redeem exact invite code via lookup doc only (cannot list all codes)',
    campaign_dm: 'Create/rotate/read invite code for own campaign',
    resource_owner: 'Same as campaign_dm',
    admin: 'No implicit listing',
    enforcementBoundary: 'Firestore campaignInvites/{code} (get-only, list: false)',
  },
  {
    resource: 'tactical_map',
    guest: 'Local browser storage only',
    unverified_user: 'Denied cloud writes (403)',
    player: 'Read campaign maps ONLY when visibleToPlayers !== false; no write/delete',
    campaign_dm: 'Full read/write/delete & push-to-room for campaign maps',
    resource_owner: 'Full read/write/delete of own maps',
    admin: 'No implicit override',
    enforcementBoundary: 'authorizeMapAction + Firestore maps/{id}',
  },
  {
    resource: 'combat_room',
    guest: 'Local offline mode only',
    unverified_user: 'Denied room mutations (403)',
    player: 'Read joined room (onDeckMonsters stripped; hidden map obscured when playersCanViewMap === false)',
    campaign_dm: 'Full room read/write, fog/terrain/map/initiative/on-deck control',
    resource_owner: 'Full control of own personal room or owned room',
    admin: 'No implicit GM escalation',
    enforcementBoundary: 'resolveRoomAccess + sanitizeCombatRoomForActor + Firestore combatRooms/{id}',
  },
  {
    resource: 'combat_event',
    guest: 'None (401)',
    unverified_user: 'Denied (403)',
    player: 'Move/update own PC token + chat:roll only; all GM events denied (403)',
    campaign_dm: 'All tactical, fog, terrain, map, AoE, initiative, turn, on-deck, and token events',
    resource_owner: 'Same as campaign_dm for own room',
    admin: 'Must still satisfy room ownership for GM events',
    enforcementBoundary: 'authorizeCombatRoomEvent (client role/owner fields ignored)',
  },
  {
    resource: 'ws_connection',
    guest: 'Denied (401)',
    unverified_user: 'Denied (403)',
    player: 'Requires single-use ticket + verified room membership; ?role=GM ignored',
    campaign_dm: 'Requires single-use ticket + server-derived GM ownership',
    resource_owner: 'Same as campaign_dm for own room',
    admin: 'Same ticket & room checks',
    enforcementBoundary: 'authorizeWsUpgrade + HTTP upgrade guard (decommissioned legacy WS rejected)',
  },
  {
    resource: 'sourcebook_pdf',
    guest: 'Download generated reference PDF only; empty uploaded list; no upload/delete',
    unverified_user: 'Reference PDF read only; upload & delete denied (403)',
    player: 'List/read/upload/delete ONLY own UID-isolated PDFs',
    campaign_dm: 'List/read/upload/delete ONLY own UID-isolated PDFs',
    resource_owner: 'Strict per-UID directory & manifest ownership',
    admin: 'Strict per-UID isolation (cannot read other users’ retail PDFs)',
    enforcementBoundary: 'Express /api/sourcebooks/* + requireVerifiedAuth + resolveUserPdfPaths',
  },
  {
    resource: 'homebrew',
    guest: 'Local browser storage only',
    unverified_user: 'Denied cloud writes (403)',
    player: 'Read community homebrew; create own; upvote only on others’ entries',
    campaign_dm: 'Same as player',
    resource_owner: 'Edit & delete own homebrew entries only',
    admin: 'Verified admin moderation only when explicitly authorized',
    enforcementBoundary: 'authorizeHomebrewAction + Firestore homebrew/{id}',
  },
];

/**
 * Identity/privilege keys that MUST NEVER be accepted from client request
 * bodies, query parameters, or custom headers.
 */
export const UNTRUSTED_CLIENT_IDENTITY_FIELDS = new Set<string>([
  'role',
  'ownerUid',
  'ownerId',
  'dmUid',
  'userId',
  'uid',
  'isAdmin',
  'authorUid',
  'permissions',
  'emailVerified',
  'x-user-id',
  'x-owner-uid',
  'x-role',
  'x-is-admin',
]);

export const GM_ONLY_ROOM_EVENTS = new Set<string>([
  'terrain:paint',
  'terrain:clear',
  'fog:toggle',
  'fog:cover-all',
  'fog:clear-all',
  'fog:batch',
  'map:visibility',
  'map:load',
  'map:resize',
  'aoe:add',
  'aoe:clear',
  'ondeck:upsert',
  'ondeck:remove',
  'ondeck:place',
  'combat:system-change',
  'combat:next-turn',
  'combat:roll-initiative',
  'token:delete',
]);

export const PLAYER_PERMITTED_ROOM_EVENTS = new Set<string>([
  'token:move',
  'token:upsert',
  'chat:roll',
]);

export interface AuthorizationDecision {
  allowed: boolean;
  status: 200 | 401 | 403 | 404;
  code:
    | 'ALLOWED'
    | 'UNAUTHENTICATED'
    | 'EMAIL_UNVERIFIED'
    | 'FORBIDDEN'
    | 'GM_REQUIRED'
    | 'OWNER_REQUIRED'
    | 'NOT_FOUND'
    | 'INVALID_EVENT'
    | 'INVALID_TICKET';
  reason: string;
  derivedRole?: 'GM' | 'Player' | 'Owner' | 'Guest';
}

function allow(
  derivedRole?: AuthorizationDecision['derivedRole']
): AuthorizationDecision {
  return {
    allowed: true,
    status: 200,
    code: 'ALLOWED',
    reason: 'Authorized.',
    derivedRole,
  };
}

function deny(
  status: 401 | 403 | 404,
  code: Exclude<AuthorizationDecision['code'], 'ALLOWED'>,
  reason: string
): AuthorizationDecision {
  return { allowed: false, status, code, reason };
}

/**
 * Strips client-supplied privilege/identity fields so callers cannot inject
 * `role: 'GM'`, `ownerUid`, `userId`, or `isAdmin` into server handlers.
 */
export function stripUntrustedIdentityFields<T extends Record<string, unknown>>(
  payload: T | null | undefined
): Record<string, unknown> {
  if (!payload || typeof payload !== 'object') return {};
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(payload)) {
    if (!UNTRUSTED_CLIENT_IDENTITY_FIELDS.has(key)) {
      clean[key] = value;
    }
  }
  return clean;
}

/**
 * Detects whether an incoming request attempted to supply client-side
 * privilege/identity override fields in headers, query params, or body.
 */
export function detectSpoofedIdentityClaims(input: {
  headers?: Record<string, string | string[] | undefined>;
  query?: Record<string, unknown>;
  body?: Record<string, unknown>;
}): string[] {
  const flagged: string[] = [];
  if (input.headers) {
    for (const key of Object.keys(input.headers)) {
      const lower = key.toLowerCase();
      if (
        lower === 'x-user-id' ||
        lower === 'x-owner-uid' ||
        lower === 'x-role' ||
        lower === 'x-is-admin'
      ) {
        flagged.push(`header:${lower}`);
      }
    }
  }
  if (input.query) {
    for (const key of Object.keys(input.query)) {
      if (UNTRUSTED_CLIENT_IDENTITY_FIELDS.has(key)) {
        flagged.push(`query:${key}`);
      }
    }
  }
  if (input.body && typeof input.body === 'object') {
    for (const key of Object.keys(input.body)) {
      if (UNTRUSTED_CLIENT_IDENTITY_FIELDS.has(key)) {
        flagged.push(`body:${key}`);
      }
    }
  }
  return flagged;
}

export type CharacterAction =
  | 'read'
  | 'update_full'
  | 'update_combat_sync'
  | 'delete';

export function authorizeCharacterAction(
  actor: AuthenticatedUser | null | undefined,
  action: CharacterAction,
  character: CharacterSheet,
  campaigns: Campaign[],
  patchKeys?: readonly string[]
): AuthorizationDecision {
  if (!actor || !isSafeUid(actor.uid)) {
    return deny(401, 'UNAUTHENTICATED', 'Authentication is required to access characters.');
  }
  if (action !== 'read' && !isVerifiedAuthenticatedUser(actor)) {
    return deny(
      403,
      'EMAIL_UNVERIFIED',
      'Please verify your email address before modifying characters.'
    );
  }

  if (action === 'read') {
    if (isCharacterOwner(actor, character)) return allow('Owner');
    if (canReadCharacter(actor, character, campaigns)) return allow('GM');
    return deny(403, 'FORBIDDEN', 'You do not have permission to view this character.');
  }

  if (action === 'delete') {
    if (canDeleteCharacter(actor, character)) return allow('Owner');
    return deny(
      403,
      'OWNER_REQUIRED',
      'Only the character owner may delete this character.'
    );
  }

  if (action === 'update_full') {
    if (isCharacterOwner(actor, character)) {
      if (patchKeys && patchKeys.includes('ownerUid')) {
        return deny(
          403,
          'FORBIDDEN',
          'Character ownership cannot be reassigned by client payload.'
        );
      }
      return allow('Owner');
    }
    return deny(
      403,
      'OWNER_REQUIRED',
      'Only the character owner may modify core character fields.'
    );
  }

  // update_combat_sync
  const keysToCheck =
    patchKeys && patchKeys.length > 0
      ? patchKeys
      : Array.from(DM_COMBAT_SYNC_CHARACTER_FIELDS);
  if (isCharacterOwner(actor, character)) {
    if (keysToCheck.includes('ownerUid')) {
      return deny(403, 'FORBIDDEN', 'Character ownership cannot be mutated.');
    }
    return allow('Owner');
  }
  if (
    isCharacterCampaignDm(actor, character, campaigns) &&
    canWriteCharacter(actor, character, campaigns, keysToCheck)
  ) {
    return allow('GM');
  }
  return deny(
    403,
    'FORBIDDEN',
    'Campaign DMs may only sync combat fields (HP, conditions, inventory, weapons, gold, hero points).'
  );
}

export type CampaignAction =
  | 'read'
  | 'update'
  | 'delete'
  | 'manage_roster'
  | 'view_invite_code'
  | 'manage_on_deck'
  | 'leave';

export function authorizeCampaignAction(
  actor: AuthenticatedUser | null | undefined,
  action: CampaignAction,
  campaign: Campaign
): AuthorizationDecision {
  if (!actor || !isSafeUid(actor.uid)) {
    return deny(401, 'UNAUTHENTICATED', 'Authentication is required to access campaigns.');
  }
  if (action !== 'read' && !isVerifiedAuthenticatedUser(actor)) {
    return deny(
      403,
      'EMAIL_UNVERIFIED',
      'Please verify your email address before modifying campaigns.'
    );
  }

  const isDm = isCampaignDm(actor, campaign);
  const isMember = isCampaignMember(actor, campaign);

  if (action === 'read') {
    if (isDm) return allow('GM');
    if (isMember) return allow('Player');
    return deny(403, 'FORBIDDEN', 'You are not a member of this campaign.');
  }

  if (action === 'leave') {
    if (isDm) {
      return deny(
        403,
        'FORBIDDEN',
        'The campaign DM cannot leave without transferring or deleting the campaign.'
      );
    }
    if (isMember) return allow('Player');
    return deny(403, 'FORBIDDEN', 'You are not a member of this campaign.');
  }

  if (isDm) return allow('GM');
  return deny(
    403,
    'GM_REQUIRED',
    'Only the verified Dungeon Master of this campaign may perform this action.'
  );
}

export function sanitizeCampaignForActor(
  actor: AuthenticatedUser,
  campaign: Campaign
): Campaign {
  return sanitizeCampaignForUser(actor, campaign);
}

export type MapAction = 'read' | 'update' | 'delete' | 'push_to_room';

export function authorizeMapAction(
  actor: AuthenticatedUser | null | undefined,
  action: MapAction,
  map: TacticalMap,
  campaigns: Campaign[]
): AuthorizationDecision {
  if (!actor || !isSafeUid(actor.uid)) {
    return deny(401, 'UNAUTHENTICATED', 'Authentication is required to access tactical maps.');
  }
  if (action !== 'read' && !isVerifiedAuthenticatedUser(actor)) {
    return deny(
      403,
      'EMAIL_UNVERIFIED',
      'Please verify your email address before modifying tactical maps.'
    );
  }

  if (action === 'read') {
    if (canReadMap(actor, map, campaigns)) {
      return allow(canWriteMap(actor, map, campaigns) ? 'GM' : 'Player');
    }
    return deny(
      403,
      'FORBIDDEN',
      'This tactical map is private or restricted to campaign members.'
    );
  }

  if (action === 'delete') {
    if (map.ownerUid && map.ownerUid === actor.uid) {
      return allow('Owner');
    }
    return deny(403, 'OWNER_REQUIRED', 'Only the map owner may delete this map.');
  }

  if (canWriteMap(actor, map, campaigns)) {
    return allow('GM');
  }
  return deny(
    403,
    'GM_REQUIRED',
    'Only the map owner or assigned campaign DM may modify or push tactical maps.'
  );
}

export type HomebrewAction = 'read' | 'create' | 'update' | 'delete' | 'upvote';

export function authorizeHomebrewAction(
  actor: AuthenticatedUser | null | undefined,
  action: HomebrewAction,
  entry?: HomebrewEntry
): AuthorizationDecision {
  if (!actor || !isSafeUid(actor.uid)) {
    return deny(401, 'UNAUTHENTICATED', 'Authentication is required to access cloud homebrew.');
  }
  if (action === 'read') {
    return allow('Player');
  }
  if (!isVerifiedAuthenticatedUser(actor)) {
    return deny(
      403,
      'EMAIL_UNVERIFIED',
      'Please verify your email address before publishing or modifying homebrew.'
    );
  }
  if (action === 'create') {
    return allow('Owner');
  }
  if (!entry) {
    return deny(404, 'NOT_FOUND', 'Homebrew entry not found.');
  }
  if (action === 'upvote') {
    return allow('Player');
  }
  if (entry.authorUid && entry.authorUid === actor.uid) {
    return allow('Owner');
  }
  return deny(
    403,
    'OWNER_REQUIRED',
    'Only the original author may edit or delete this homebrew entry.'
  );
}

/**
 * Authorizes a real-time Combat Room event strictly from verified server identity,
 * server-derived room role, and character/token ownership.
 * Any client-supplied `payload.role`, `payload.ownerUid`, or `payload.userId` is ignored.
 */
export function authorizeCombatRoomEvent(
  actor: AuthenticatedUser | null | undefined,
  eventType: string,
  payload: Record<string, unknown> | null | undefined,
  room: CombatRoomState,
  campaigns: Campaign[],
  characters: CharacterSheet[]
): AuthorizationDecision {
  if (!actor || !isSafeUid(actor.uid)) {
    return deny(401, 'UNAUTHENTICATED', 'Authentication is required for combat room events.');
  }
  if (!isVerifiedAuthenticatedUser(actor)) {
    return deny(
      403,
      'EMAIL_UNVERIFIED',
      'Please verify your email address to participate in live combat rooms.'
    );
  }

  const access = resolveRoomAccess(actor, room.roomId, campaigns, {
    [room.roomId]: room,
  });
  if (!access.allowed || !access.role) {
    return deny(
      403,
      'FORBIDDEN',
      access.reason || 'You do not have permission to access this combat room.'
    );
  }

  const serverRole = access.role;

  if (GM_ONLY_ROOM_EVENTS.has(eventType)) {
    if (serverRole !== 'GM') {
      return deny(
        403,
        'GM_REQUIRED',
        `Event "${eventType}" is restricted to the room Dungeon Master.`
      );
    }
    return allow('GM');
  }

  if (!PLAYER_PERMITTED_ROOM_EVENTS.has(eventType)) {
    return deny(
      403,
      'INVALID_EVENT',
      `Unknown or unauthorized combat event "${eventType}".`
    );
  }

  if (serverRole === 'GM') {
    return allow('GM');
  }

  // Player-scoped event checks
  const safePayload = stripUntrustedIdentityFields(payload);

  if (eventType === 'chat:roll') {
    return allow('Player');
  }

  if (eventType === 'token:move') {
    const tokenId = typeof safePayload.tokenId === 'string' ? safePayload.tokenId : '';
    const existing = room.tokens.find((t) => t.id === tokenId);
    if (!existing) {
      return deny(404, 'NOT_FOUND', 'Target token was not found in this room.');
    }
    if (!canActorControlToken({ uid: actor.uid, role: 'Player' }, existing, characters)) {
      return deny(
        403,
        'FORBIDDEN',
        'Players may only move their own player-character token.'
      );
    }
    return allow('Player');
  }

  if (eventType === 'token:upsert') {
    const candidate = safePayload.token as Partial<MapToken> | undefined;
    if (!candidate || typeof candidate !== 'object' || typeof candidate.id !== 'string') {
      return deny(403, 'INVALID_EVENT', 'Invalid token payload.');
    }
    if (candidate.kind !== 'pc') {
      return deny(
        403,
        'GM_REQUIRED',
        'Only the Dungeon Master may create or edit NPC or hazard tokens.'
      );
    }
    const existing = room.tokens.find((t) => t.id === candidate.id);
    if (existing) {
      if (!canActorControlToken({ uid: actor.uid, role: 'Player' }, existing, characters)) {
        return deny(
          403,
          'FORBIDDEN',
          'Players may only update their own player-character token.'
        );
      }
      return allow('Player');
    }
    // New PC token creation must link to a character owned by the verified actor
    const linkedChar =
      typeof candidate.characterId === 'string'
        ? characters.find((c) => c.id === candidate.characterId)
        : undefined;
    if (!linkedChar || !isCharacterOwner(actor, linkedChar)) {
      return deny(
        403,
        'FORBIDDEN',
        'Players may only place tokens linked to their own characters.'
      );
    }
    return allow('Player');
  }

  return deny(403, 'FORBIDDEN', 'Event not permitted.');
}

/**
 * Strips DM-private state from a combat room before sending it to a Player.
 * - Always removes `onDeckMonsters`.
 * - When `playersCanViewMap === false`, obscures terrain, map imagery, custom grids,
 *   AoE templates, and NPC/hazard tokens so hidden DM maps never leak.
 */
export function sanitizeCombatRoomForActor(
  actor: AuthenticatedUser,
  room: CombatRoomState,
  campaigns: Campaign[]
): CombatRoomState {
  const access = resolveRoomAccess(actor, room.roomId, campaigns, {
    [room.roomId]: room,
  });
  if (access.role === 'GM') {
    return room;
  }

  const { onDeckMonsters: _hiddenDeck, ...playerRoom } = room;
  if (room.playersCanViewMap === false) {
    return {
      ...playerRoom,
      terrain: {},
      fog: {},
      aoeTemplates: [],
      backgroundImageUrl: undefined,
      backgroundFileName: undefined,
      backgroundFileType: undefined,
      customGrids: [],
      tokens: room.tokens.filter(
        (t) =>
          t.kind === 'pc' &&
          (t.ownerUid === actor.uid || !t.ownerUid)
      ),
    };
  }

  return playerRoom;
}

export interface WsUpgradeAuthResult {
  allowed: boolean;
  status: 200 | 401 | 403;
  reason: string;
  session?: {
    user: AuthenticatedUser;
    roomId: string;
    role: 'GM' | 'Player';
    characterId: string;
  };
  spoofedParamsDetected: string[];
}

/**
 * Authenticates a WebSocket upgrade request using a single-use server-issued ticket
 * and re-verifies live room membership at upgrade time.
 * Client query params like `?role=GM` or `?uid=...` are ALWAYS ignored.
 */
export function authorizeWsUpgrade(params: {
  rawUrl: string;
  ticketStore: WsTicketStore;
  campaigns: Campaign[];
  rooms: Record<string, CombatRoomState>;
  nowMs?: number;
}): WsUpgradeAuthResult {
  let parsed: URL;
  try {
    parsed = new URL(params.rawUrl, 'http://localhost');
  } catch {
    return {
      allowed: false,
      status: 401,
      reason: 'Malformed WebSocket upgrade URL.',
      spoofedParamsDetected: [],
    };
  }

  const queryObj: Record<string, string> = {};
  parsed.searchParams.forEach((v, k) => {
    queryObj[k] = v;
  });
  const spoofedParamsDetected = detectSpoofedIdentityClaims({ query: queryObj });

  const roomId = (parsed.searchParams.get('room') || parsed.searchParams.get('roomId') || '').trim();
  const ticket = parsed.searchParams.get('ticket');

  if (!roomId || !ticket) {
    return {
      allowed: false,
      status: 401,
      reason: 'Authenticated single-use WebSocket ticket and room ID are required.',
      spoofedParamsDetected,
    };
  }

  const record: WsTicketRecord | null = params.ticketStore.consume(
    ticket,
    roomId,
    params.nowMs ?? Date.now()
  );
  if (!record) {
    return {
      allowed: false,
      status: 401,
      reason: 'Invalid, expired, or already-used WebSocket ticket.',
      spoofedParamsDetected,
    };
  }

  if (!isVerifiedAuthenticatedUser(record.user)) {
    return {
      allowed: false,
      status: 403,
      reason: 'Email verification is required for live combat room connections.',
      spoofedParamsDetected,
    };
  }

  // Re-verify live room membership & derive role strictly from server state
  const liveAccess = resolveRoomAccess(
    record.user,
    roomId,
    params.campaigns,
    params.rooms
  );
  if (!liveAccess.allowed || !liveAccess.role) {
    return {
      allowed: false,
      status: 403,
      reason: liveAccess.reason || 'Room membership revoked or access denied.',
      spoofedParamsDetected,
    };
  }

  return {
    allowed: true,
    status: 200,
    reason: 'WebSocket connection authorized.',
    session: {
      user: record.user,
      roomId,
      role: liveAccess.role,
      characterId: record.characterId,
    },
    spoofedParamsDetected,
  };
}

export type SourcebookFileAction = 'list' | 'read_uploaded' | 'upload' | 'delete';

export function authorizeSourcebookFileAction(
  actor: AuthenticatedUser | null | undefined,
  action: SourcebookFileAction,
  targetOwnerUid: string,
  bookId: string | null,
  validBookIds: ReadonlySet<string>,
  basePdfsDir = '/tmp/mythosforge-pdfs'
): AuthorizationDecision {
  if (!actor || !isSafeUid(actor.uid)) {
    return deny(401, 'UNAUTHENTICATED', 'Authentication is required for personal sourcebook files.');
  }
  if (!isSafeUid(targetOwnerUid) || actor.uid !== targetOwnerUid) {
    return deny(
      403,
      'OWNER_REQUIRED',
      'Sourcebook PDF files are strictly isolated to their uploading user.'
    );
  }
  if ((action === 'upload' || action === 'delete') && !isVerifiedAuthenticatedUser(actor)) {
    return deny(
      403,
      'EMAIL_UNVERIFIED',
      'Please verify your email address before uploading or deleting sourcebook PDFs.'
    );
  }
  if (action !== 'list') {
    if (!bookId || !resolveUserPdfPaths(basePdfsDir, actor.uid, bookId, validBookIds)) {
      return deny(404, 'NOT_FOUND', 'Invalid or unknown sourcebook identifier.');
    }
  }
  return allow('Owner');
}
