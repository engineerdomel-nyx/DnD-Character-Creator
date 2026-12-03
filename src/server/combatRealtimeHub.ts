import crypto from 'node:crypto';
import type http from 'node:http';
import type net from 'node:net';
import { WebSocket, WebSocketServer } from 'ws';
import { createInitialRoomState } from '../data/seedCharacters.ts';
import {
  addMonsterToOnDeck,
  buildTokenFromStagedMonster,
  mergeOnDeckLists,
  removeMonsterFromOnDeck,
  updateOnDeckQuantity,
} from '../engine/monsterCodex.ts';
import type {
  AoETemplate,
  Campaign,
  CharacterSheet,
  CombatRollEvent,
  CombatRoomState,
  ConnectedRoomUser,
  CustomMapGrid,
  GameSystem,
  MapBackgroundFit,
  MapToken,
  StagedMonsterEntry,
  TerrainType,
} from '../types/ttrpg.ts';
import { applyFogToCellKeys, sanitizeFogRecord } from '../utils/fogOfWar.ts';
import { sanitizeCustomMapGrids } from '../utils/mapBackgroundLoader.ts';
import {
  getPersonalRoomIdForUser,
  isSafeUid,
  isVerifiedAuthenticatedUser,
  resolveRoomAccess,
  sanitizeBackgroundImageUrl,
  sanitizePortraitUrl,
  WsTicketStore,
  type AuthenticatedUser,
  type RoomOwnershipVerifier,
} from './auth.ts';
import { rollServerD20, rollServerDiceFormula } from './combatDice.ts';
import {
  authorizeCombatRoomEvent,
  authorizeWsUpgrade,
  detectSpoofedIdentityClaims,
  sanitizeCombatRoomForActor,
  stripUntrustedIdentityFields,
  type AuthorizationDecision,
} from './permissions.ts';

const SAFE_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;
const CELL_KEY_RE = /^(\d{1,2}),(\d{1,2})$/;
const VALID_SYSTEMS = new Set<GameSystem>(['5e-2014', '5e-2024', 'pf1e', 'pf2e']);
const VALID_TERRAINS = new Set<TerrainType>([
  'none',
  'wall',
  'door',
  'locked-door',
  'pillar',
  'tree',
  'boulder',
  'pit',
  'difficult',
  'water',
  'hazard',
]);
const VALID_AOE_SHAPES = new Set<AoETemplate['shape']>([
  'sphere',
  'cone',
  'line',
  'cube',
]);

const DEFAULT_MAX_PAYLOAD_BYTES = 512 * 1024;
const DEFAULT_HISTORY_LIMIT = 200;
const DEFAULT_DEDUPE_LIMIT = 500;
const DEFAULT_DEDUPE_TTL_MS = 5 * 60_000;
const DEFAULT_HEARTBEAT_INTERVAL_MS = 15_000;
const DEFAULT_DISCONNECT_GRACE_MS = 4_000;
const DEFAULT_EVENT_RATE_LIMIT_WINDOW_MS = 5_000;
const DEFAULT_EVENT_RATE_LIMIT_MAX = 40;
const MAX_FOG_BATCH_KEYS = 1080;

export interface CombatRealtimeHubOptions {
  heartbeatIntervalMs?: number;
  disconnectGraceMs?: number;
  eventRateLimitWindowMs?: number;
  eventRateLimitMax?: number;
  historyLimit?: number;
  dedupeTtlMs?: number;
  maxPayloadBytes?: number;
  rollD20?: () => number;
  rollDie?: (sides: number) => number;
  verifyRoomOwnership?: RoomOwnershipVerifier;
  allowUnverifiedRoomBootstrap?: boolean;
}

export interface CombatHistoryEntry {
  seq: number;
  eventId: string;
  type: string;
  actorUid: string;
  ts: number;
}

interface InternalPresenceEntry {
  uid: string;
  name: string;
  role: 'GM' | 'Player';
  color: string;
  characterId?: string;
  status: 'online' | 'reconnecting';
  socketIds: Set<string>;
  disconnectTimer?: ReturnType<typeof setTimeout>;
  lastSeenAt: number;
}

interface ConnectedSocketClient {
  socketId: string;
  ws: WebSocket;
  user: AuthenticatedUser;
  roomId: string;
  role: 'GM' | 'Player';
  characterId: string;
  alive: boolean;
}

interface RoomSessionRecord {
  room: CombatRoomState;
  memberUids: Set<string>;
  stateVersion: number;
  eventHistory: CombatHistoryEntry[];
  processedEventIds: Map<string, { seq: number; expiresAt: number }>;
  presence: Map<string, InternalPresenceEntry>;
  clients: Map<string, ConnectedSocketClient>;
  lastActivityAt: number;
}

export interface CombatEventApplyResult {
  ok: boolean;
  status: 200 | 400 | 401 | 403 | 404 | 429;
  code:
    | 'APPLIED'
    | 'DUPLICATE'
    | 'INVALID_PAYLOAD'
    | 'RATE_LIMITED'
    | AuthorizationDecision['code'];
  message: string;
  eventId?: string;
  seq?: number;
  duplicate?: boolean;
  retryAfterMs?: number;
  room?: CombatRoomState;
}

export interface WsTicketIssueResult {
  ok: boolean;
  status: 200 | 400 | 401 | 403 | 404;
  error?: string;
  code?: string;
  ticket?: string;
  roomId?: string;
  role?: 'GM' | 'Player';
  stateVersion?: number;
  wsPath?: string;
}

function clampString(val: unknown, max: number, fallback = ''): string {
  if (typeof val !== 'string') return fallback;
  const trimmed = val.trim();
  return trimmed ? trimmed.slice(0, max) : fallback;
}

function clampInt(val: unknown, min: number, max: number, fallback: number): number {
  const num = typeof val === 'number' && Number.isFinite(val) ? val : Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.round(num)));
}

function clampFloat(val: unknown, min: number, max: number, fallback: number): number {
  const num = typeof val === 'number' && Number.isFinite(val) ? val : Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, num));
}

function isTokenCompletelyHiddenByFog(
  token: MapToken,
  fog: Record<string, boolean>
): boolean {
  const size = Math.max(1, Math.min(6, Math.round(token.sizeSquares || 1)));
  for (let dx = 0; dx < size; dx++) {
    for (let dy = 0; dy < size; dy++) {
      if (!fog[`${token.x + dx},${token.y + dy}`]) {
        return false;
      }
    }
  }
  return true;
}

function parseCellKey(
  rawKey: unknown,
  gridCols: number,
  gridRows: number
): string | null {
  if (typeof rawKey !== 'string') return null;
  const match = CELL_KEY_RE.exec(rawKey.trim());
  if (!match) return null;
  const x = Number.parseInt(match[1], 10);
  const y = Number.parseInt(match[2], 10);
  if (x < 0 || y < 0 || x >= gridCols || y >= gridRows) return null;
  return `${x},${y}`;
}

/**
 * Projects a canonical CombatRoomState for a specific verified actor & role:
 * - GM receives full authoritative state including `onDeckMonsters` and fogged NPCs.
 * - Players NEVER receive `onDeckMonsters`.
 * - When `playersCanViewMap === false`, terrain/fog/imagery/NPCs are obscured.
 * - When `playersCanViewMap !== false`, NPC/hazard tokens wholly under fog are
 *   redacted from the wire payload and `activeTurnIndex` is remapped cleanly so
 *   turn highlights remain synchronized across all clients.
 */
export function projectCombatRoomForActor(
  actor: AuthenticatedUser,
  room: CombatRoomState,
  campaigns: Campaign[],
  presence: ConnectedRoomUser[],
  stateVersion: number
): CombatRoomState {
  const baseWithPresence: CombatRoomState = {
    ...room,
    stateVersion,
    connectedUsers: presence,
  };
  const sanitized = sanitizeCombatRoomForActor(actor, baseWithPresence, campaigns);
  const access = resolveRoomAccess(actor, room.roomId, campaigns, {
    [room.roomId]: room,
  });

  if (access.role === 'GM') {
    return {
      ...sanitized,
      stateVersion,
      connectedUsers: presence,
    };
  }

  if (room.playersCanViewMap === false) {
    return {
      ...sanitized,
      activeTurnIndex: sanitized.tokens.length > 0 ? 0 : -1,
      stateVersion,
      connectedUsers: presence,
    };
  }

  const activeCanonicalToken =
    room.tokens.length > 0 && room.activeTurnIndex >= 0
      ? room.tokens[room.activeTurnIndex % room.tokens.length]
      : undefined;

  const visibleTokens = sanitized.tokens.filter((token) => {
    if (token.kind === 'pc') return true;
    return !isTokenCompletelyHiddenByFog(token, room.fog);
  });

  let projectedTurnIndex = -1;
  if (activeCanonicalToken) {
    projectedTurnIndex = visibleTokens.findIndex(
      (t) => t.id === activeCanonicalToken.id
    );
  }

  return {
    ...sanitized,
    tokens: visibleTokens,
    activeTurnIndex: projectedTurnIndex,
    stateVersion,
    connectedUsers: presence,
  };
}

/**
 * Server-authoritative real-time Combat Room hub supporting authenticated
 * WebSocket connections (`/ws/combat`) and authenticated REST fallback routes.
 */
export class CombatRealtimeHub {
  private readonly ticketStore = new WsTicketStore();
  private readonly rooms = new Map<string, RoomSessionRecord>();
  private readonly campaigns = new Map<string, Campaign>();
  private readonly characters = new Map<string, CharacterSheet>();
  private readonly rateBuckets = new Map<string, { count: number; resetAt: number }>();
  private readonly wss: WebSocketServer;
  private readonly heartbeatIntervalMs: number;
  private readonly disconnectGraceMs: number;
  private readonly eventRateLimitWindowMs: number;
  private readonly eventRateLimitMax: number;
  private readonly historyLimit: number;
  private readonly dedupeTtlMs: number;
  private readonly rollD20Fn: () => number;
  private readonly rollDieFn?: (sides: number) => number;
  private readonly verifyRoomOwnership?: RoomOwnershipVerifier;
  private readonly allowUnverifiedRoomBootstrap: boolean;
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private closed = false;

  constructor(options: CombatRealtimeHubOptions = {}) {
    this.heartbeatIntervalMs =
      options.heartbeatIntervalMs ?? DEFAULT_HEARTBEAT_INTERVAL_MS;
    this.disconnectGraceMs =
      options.disconnectGraceMs ?? DEFAULT_DISCONNECT_GRACE_MS;
    this.eventRateLimitWindowMs =
      options.eventRateLimitWindowMs ?? DEFAULT_EVENT_RATE_LIMIT_WINDOW_MS;
    this.eventRateLimitMax =
      options.eventRateLimitMax ?? DEFAULT_EVENT_RATE_LIMIT_MAX;
    this.historyLimit = options.historyLimit ?? DEFAULT_HISTORY_LIMIT;
    this.dedupeTtlMs = options.dedupeTtlMs ?? DEFAULT_DEDUPE_TTL_MS;
    this.rollD20Fn = options.rollD20 ?? rollServerD20;
    this.rollDieFn = options.rollDie;
    this.verifyRoomOwnership = options.verifyRoomOwnership;
    this.allowUnverifiedRoomBootstrap =
      options.allowUnverifiedRoomBootstrap ??
      (process.env.NODE_ENV !== 'production' ||
        process.env.MYTHOSFORGE_ALLOW_UNVERIFIED_ROOM_BOOTSTRAP === 'true');

    this.wss = new WebSocketServer({
      noServer: true,
      maxPayload: options.maxPayloadBytes ?? DEFAULT_MAX_PAYLOAD_BYTES,
    });

    if (this.heartbeatIntervalMs > 0) {
      this.heartbeatTimer = setInterval(() => {
        this.sweepHeartbeats();
      }, this.heartbeatIntervalMs);
      this.heartbeatTimer.unref?.();
    }
  }

  /**
   * Registers or updates a campaign in server memory (used by server sync & tests).
   */
  registerCampaign(campaign: Campaign): void {
    this.campaigns.set(campaign.id, campaign);
    const roomRec = this.rooms.get(campaign.roomId);
    if (roomRec) {
      if (campaign.dmUid) roomRec.memberUids.add(campaign.dmUid);
      for (const pl of campaign.players) {
        if (pl.userId && isSafeUid(pl.userId)) {
          roomRec.memberUids.add(pl.userId);
        }
      }
      this.attachMembersField(roomRec);
    }
  }

  /**
   * Registers or updates a character sheet for server-side token ownership checks.
   */
  registerCharacter(character: CharacterSheet): void {
    this.characters.set(character.id, character);
  }

  /**
   * Registers an authoritative combat room in server memory.
   */
  registerRoom(room: CombatRoomState, memberUids: string[] = []): void {
    const existing = this.rooms.get(room.roomId);
    const members = new Set<string>(existing?.memberUids ?? []);
    if (room.ownerUid && isSafeUid(room.ownerUid)) members.add(room.ownerUid);
    for (const uid of memberUids) {
      if (isSafeUid(uid)) members.add(uid);
    }
    const campaign = Array.from(this.campaigns.values()).find(
      (c) => c.roomId === room.roomId
    );
    if (campaign) {
      if (campaign.dmUid) members.add(campaign.dmUid);
      for (const pl of campaign.players) {
        if (pl.userId && isSafeUid(pl.userId)) members.add(pl.userId);
      }
    }

    const stateVersion = Math.max(
      existing?.stateVersion ?? 1,
      typeof room.stateVersion === 'number' && room.stateVersion >= 1
        ? Math.floor(room.stateVersion)
        : 1
    );

    const record: RoomSessionRecord = existing ?? {
      room: { ...room, stateVersion },
      memberUids: members,
      stateVersion,
      eventHistory: [],
      processedEventIds: new Map(),
      presence: new Map(),
      clients: new Map(),
      lastActivityAt: Date.now(),
    };

    record.room = { ...room, stateVersion };
    record.memberUids = members;
    record.stateVersion = stateVersion;
    record.lastActivityAt = Date.now();
    this.attachMembersField(record);
    this.rooms.set(room.roomId, record);
  }

  private attachMembersField(record: RoomSessionRecord): void {
    (record.room as CombatRoomState & { memberUids?: string[] }).memberUids =
      Array.from(record.memberUids);
  }

  private getCampaignList(): Campaign[] {
    return Array.from(this.campaigns.values());
  }

  private getCharacterList(): CharacterSheet[] {
    return Array.from(this.characters.values());
  }

  private getRoomsRecord(): Record<string, CombatRoomState> {
    const out: Record<string, CombatRoomState> = {};
    for (const [id, rec] of this.rooms.entries()) {
      this.attachMembersField(rec);
      out[id] = rec.room;
    }
    return out;
  }

  getRoomPresence(roomId: string): ConnectedRoomUser[] {
    const rec = this.rooms.get(roomId);
    if (!rec) return [];
    return Array.from(rec.presence.values()).map((p) => ({
      id: p.uid,
      uid: p.uid,
      name: p.name,
      role: p.role,
      color: p.color,
      characterId: p.characterId,
      status: p.status,
    }));
  }

  getRoomSnapshotForActor(
    actor: AuthenticatedUser,
    roomId: string,
    sinceSeq?: number
  ): {
    ok: boolean;
    status: 200 | 401 | 403 | 404;
    error?: string;
    role?: 'GM' | 'Player';
    stateVersion?: number;
    room?: CombatRoomState;
    presence?: ConnectedRoomUser[];
    missedEvents?: CombatHistoryEntry[];
    requiresFullResync?: boolean;
  } {
    if (!isVerifiedAuthenticatedUser(actor)) {
      return {
        ok: false,
        status: 403,
        error: 'Verified authentication is required to inspect combat rooms.',
      };
    }

    const rec = this.rooms.get(roomId);
    if (!rec) {
      return { ok: false, status: 404, error: 'Combat room session is not active.' };
    }

    const campaigns = this.getCampaignList();
    const access = resolveRoomAccess(actor, roomId, campaigns, this.getRoomsRecord());
    if (!access.allowed || !access.role) {
      return {
        ok: false,
        status: 403,
        error: access.reason || 'Access denied for this combat room.',
      };
    }

    const presence = this.getRoomPresence(roomId);
    const projected = projectCombatRoomForActor(
      actor,
      rec.room,
      campaigns,
      presence,
      rec.stateVersion
    );

    let missedEvents: CombatHistoryEntry[] | undefined;
    let requiresFullResync = true;
    if (typeof sinceSeq === 'number' && Number.isFinite(sinceSeq) && sinceSeq >= 0) {
      const oldestBufferedSeq = rec.eventHistory[0]?.seq ?? rec.stateVersion;
      if (sinceSeq === rec.stateVersion) {
        missedEvents = [];
        requiresFullResync = false;
      } else if (sinceSeq < rec.stateVersion && sinceSeq >= oldestBufferedSeq - 1) {
        missedEvents = rec.eventHistory.filter((e) => e.seq > sinceSeq);
        requiresFullResync = false;
      }
    }

    return {
      ok: true,
      status: 200,
      role: access.role,
      stateVersion: rec.stateVersion,
      room: projected,
      presence,
      missedEvents,
      requiresFullResync,
    };
  }

  /**
   * Allows ONLY the verified room owner / campaign DM to synchronize updated
   * campaign membership UIDs into the active combat room session.
   */
  syncRoomMembers(
    actor: AuthenticatedUser,
    roomId: string,
    memberUids: string[],
    characterOwners?: Array<{ characterId: string; ownerUid: string; name?: string }>
  ): { ok: boolean; status: 200 | 400 | 403 | 404; error?: string; memberCount?: number } {
    if (!isVerifiedAuthenticatedUser(actor)) {
      return { ok: false, status: 403, error: 'Verified email required.' };
    }
    if (!SAFE_ID_RE.test(roomId)) {
      return { ok: false, status: 400, error: 'Invalid room ID.' };
    }
    const rec = this.rooms.get(roomId);
    if (!rec) {
      return { ok: false, status: 404, error: 'Combat room session not found.' };
    }
    const access = resolveRoomAccess(
      actor,
      roomId,
      this.getCampaignList(),
      this.getRoomsRecord()
    );
    if (!access.allowed || access.role !== 'GM') {
      return {
        ok: false,
        status: 403,
        error: 'Only the verified Dungeon Master may update room membership.',
      };
    }

    const nextMembers = new Set<string>();
    if (rec.room.ownerUid) nextMembers.add(rec.room.ownerUid);
    nextMembers.add(actor.uid);
    for (const rawUid of memberUids.slice(0, 25)) {
      if (isSafeUid(rawUid)) nextMembers.add(rawUid);
    }
    rec.memberUids = nextMembers;
    this.attachMembersField(rec);

    if (Array.isArray(characterOwners)) {
      for (const entry of characterOwners.slice(0, 30)) {
        if (
          entry &&
          SAFE_ID_RE.test(entry.characterId) &&
          isSafeUid(entry.ownerUid) &&
          nextMembers.has(entry.ownerUid)
        ) {
          if (!this.characters.has(entry.characterId)) {
            this.characters.set(entry.characterId, {
              id: entry.characterId,
              ownerUid: entry.ownerUid,
              campaignId: rec.room.campaignId,
              name: clampString(entry.name, 80, 'Adventurer'),
              system: rec.room.system,
            } as CharacterSheet);
          }
        }
      }
    }

    // Evict any connected non-GM socket whose membership was revoked
    for (const [socketId, client] of rec.clients.entries()) {
      if (client.role !== 'GM' && !rec.memberUids.has(client.user.uid)) {
        try {
          client.ws.close(4003, 'Campaign membership revoked.');
        } catch {
          // ignore close errors
        }
        rec.clients.delete(socketId);
      }
    }

    return { ok: true, status: 200, memberCount: rec.memberUids.size };
  }

  /**
   * Issues a single-use 60-second authenticated WebSocket ticket after verifying
   * user identity, verified email, and server-derived room membership/role.
   * Client-supplied roles and unverified room ownership claims are NEVER trusted
   * in production.
   */
  async issueWsTicket(
    actor: AuthenticatedUser,
    input: {
      roomId: string;
      characterId?: string;
      bootstrapRoom?: Partial<CombatRoomState> & { memberUids?: string[] };
      bootstrapMembers?: string[];
    }
  ): Promise<WsTicketIssueResult> {
    if (!isVerifiedAuthenticatedUser(actor)) {
      return {
        ok: false,
        status: 403,
        code: 'EMAIL_UNVERIFIED',
        error: 'Verified email address is required for live combat rooms.',
      };
    }

    const roomId = clampString(input.roomId, 128);
    if (!SAFE_ID_RE.test(roomId)) {
      return {
        ok: false,
        status: 400,
        code: 'INVALID_ROOM',
        error: 'A valid combat room ID is required.',
      };
    }

    // Bootstrap inactive room ONLY from authoritative server/Firestore state or
    // the caller's own cryptographically derived personal sandbox room.
    if (!this.rooms.has(roomId)) {
      const personalRoomId = getPersonalRoomIdForUser(actor.uid);
      const campaign = Array.from(this.campaigns.values()).find(
        (c) => c.roomId === roomId
      );

      if (campaign) {
        const base = createInitialRoomState(roomId);
        const seeded: CombatRoomState = {
          ...base,
          roomId,
          ownerUid: campaign.dmUid,
          campaignId: campaign.id,
          name: campaign.name,
          system: campaign.system,
          onDeckMonsters: campaign.onDeckMonsters ?? [],
        };
        this.registerRoom(seeded, [
          ...(campaign.dmUid ? [campaign.dmUid] : []),
          ...campaign.players.map((p) => p.userId).filter((u): u is string => Boolean(u)),
        ]);
      } else if (roomId === personalRoomId) {
        const sanitizedBootstrap = this.buildBootstrapRoom(
          roomId,
          actor.uid,
          input.bootstrapRoom
        );
        this.registerRoom(sanitizedBootstrap, [actor.uid]);
      } else if (this.verifyRoomOwnership) {
        const verified = await this.verifyRoomOwnership(roomId, actor.uid);
        if (verified && verified.exists && verified.ownerUid && isSafeUid(verified.ownerUid)) {
          const isAuthoritativeOwner = verified.ownerUid === actor.uid;
          const sanitizedBootstrap = this.buildBootstrapRoom(
            roomId,
            verified.ownerUid,
            isAuthoritativeOwner
              ? {
                  ...input.bootstrapRoom,
                  campaignId: verified.campaignId ?? input.bootstrapRoom?.campaignId,
                }
              : {
                  campaignId: verified.campaignId,
                  name: verified.name,
                  system:
                    verified.system && VALID_SYSTEMS.has(verified.system as GameSystem)
                      ? (verified.system as GameSystem)
                      : undefined,
                }
          );
          const authoritativeMembers = [
            verified.ownerUid,
            ...(Array.isArray(verified.memberUids) ? verified.memberUids : []),
          ];
          this.registerRoom(sanitizedBootstrap, authoritativeMembers);
        }
      } else if (
        this.allowUnverifiedRoomBootstrap &&
        input.bootstrapRoom &&
        input.bootstrapRoom.ownerUid === actor.uid
      ) {
        const sanitizedBootstrap = this.buildBootstrapRoom(
          roomId,
          actor.uid,
          input.bootstrapRoom
        );
        const members = [
          actor.uid,
          ...(Array.isArray(input.bootstrapMembers) ? input.bootstrapMembers : []),
          ...(Array.isArray(input.bootstrapRoom?.memberUids)
            ? input.bootstrapRoom.memberUids
            : []),
        ];
        this.registerRoom(sanitizedBootstrap, members);
      }
    }

    const access = resolveRoomAccess(
      actor,
      roomId,
      this.getCampaignList(),
      this.getRoomsRecord()
    );
    if (!access.allowed || !access.role) {
      return {
        ok: false,
        status: 403,
        code: 'FORBIDDEN',
        error:
          access.reason ||
          'You must be a verified campaign member or Dungeon Master to connect to this combat room.',
      };
    }

    const characterId =
      typeof input.characterId === 'string' && SAFE_ID_RE.test(input.characterId)
        ? input.characterId
        : '';

    const ticket = this.ticketStore.issue(actor, roomId, access.role, characterId);
    const rec = this.rooms.get(roomId);

    return {
      ok: true,
      status: 200,
      ticket,
      roomId,
      role: access.role,
      stateVersion: rec?.stateVersion ?? 1,
      wsPath: `/ws/combat?room=${encodeURIComponent(roomId)}&ticket=${encodeURIComponent(ticket)}`,
    };
  }

  private buildBootstrapRoom(
    roomId: string,
    ownerUid: string,
    incoming?: Partial<CombatRoomState>
  ): CombatRoomState {
    const base = createInitialRoomState(roomId);
    const gridCols = clampInt(incoming?.gridCols, 8, 36, base.gridCols);
    const gridRows = clampInt(incoming?.gridRows, 8, 30, base.gridRows);
    const system: GameSystem =
      incoming?.system && VALID_SYSTEMS.has(incoming.system)
        ? incoming.system
        : base.system;

    const cleanTerrain: Record<string, TerrainType> = {};
    if (incoming?.terrain && typeof incoming.terrain === 'object') {
      for (const [k, v] of Object.entries(incoming.terrain)) {
        const validKey = parseCellKey(k, gridCols, gridRows);
        if (validKey && VALID_TERRAINS.has(v as TerrainType) && v !== 'none') {
          cleanTerrain[validKey] = v as TerrainType;
        }
      }
    }

    return {
      ...base,
      roomId,
      ownerUid,
      campaignId:
        typeof incoming?.campaignId === 'string' && SAFE_ID_RE.test(incoming.campaignId)
          ? incoming.campaignId
          : undefined,
      name: clampString(incoming?.name, 120, base.name),
      activeMapId:
        typeof incoming?.activeMapId === 'string' && SAFE_ID_RE.test(incoming.activeMapId)
          ? incoming.activeMapId
          : undefined,
      playersCanViewMap: incoming?.playersCanViewMap !== false,
      system,
      gridCols,
      gridRows,
      round: clampInt(incoming?.round, 1, 10000, 1),
      activeTurnIndex: clampInt(incoming?.activeTurnIndex, 0, 100, 0),
      tokens: Array.isArray(incoming?.tokens)
        ? incoming.tokens.slice(0, 80).map((t) => this.sanitizeToken(t, gridCols, gridRows, system))
        : base.tokens,
      terrain:
        incoming?.terrain && typeof incoming.terrain === 'object'
          ? cleanTerrain
          : base.terrain,
      fog: sanitizeFogRecord(incoming?.fog, gridCols, gridRows),
      aoeTemplates: Array.isArray(incoming?.aoeTemplates)
        ? incoming.aoeTemplates.slice(0, 30)
        : [],
      backgroundImageUrl: sanitizeBackgroundImageUrl(incoming?.backgroundImageUrl),
      backgroundFileName: clampString(incoming?.backgroundFileName, 160) || undefined,
      backgroundFileType:
        incoming?.backgroundFileType === 'image' || incoming?.backgroundFileType === 'pdf'
          ? incoming.backgroundFileType
          : undefined,
      backgroundOpacity:
        typeof incoming?.backgroundOpacity === 'number'
          ? clampFloat(incoming.backgroundOpacity, 0, 1, 0.85)
          : undefined,
      backgroundFit:
        incoming?.backgroundFit === 'stretch' ||
        incoming?.backgroundFit === 'contain' ||
        incoming?.backgroundFit === 'cover'
          ? incoming.backgroundFit
          : undefined,
      backgroundOffsetX:
        typeof incoming?.backgroundOffsetX === 'number'
          ? clampFloat(incoming.backgroundOffsetX, -500, 500, 0)
          : undefined,
      backgroundOffsetY:
        typeof incoming?.backgroundOffsetY === 'number'
          ? clampFloat(incoming.backgroundOffsetY, -500, 500, 0)
          : undefined,
      backgroundScale:
        typeof incoming?.backgroundScale === 'number'
          ? clampFloat(incoming.backgroundScale, 0.1, 5, 1)
          : undefined,
      customGrids: Array.isArray(incoming?.customGrids)
        ? sanitizeCustomMapGrids(incoming.customGrids).slice(0, 12)
        : undefined,
      rollLog: Array.isArray(incoming?.rollLog) ? incoming.rollLog.slice(0, 40) : [],
      connectedUsers: [],
      onDeckMonsters: Array.isArray(incoming?.onDeckMonsters)
        ? incoming.onDeckMonsters.slice(0, 60)
        : [],
    };
  }

  private sanitizeToken(
    raw: Partial<MapToken>,
    gridCols: number,
    gridRows: number,
    fallbackSystem: GameSystem,
    forcedOwnerUid?: string
  ): MapToken {
    const sizeSquares = clampInt(raw.sizeSquares, 1, 6, 1);
    const kind: MapToken['kind'] =
      raw.kind === 'pc' || raw.kind === 'npc' || raw.kind === 'hazard'
        ? raw.kind
        : 'npc';
    const system: GameSystem =
      raw.system && VALID_SYSTEMS.has(raw.system) ? raw.system : fallbackSystem;
    const maxActions = clampInt(raw.maxActions, 1, 6, system === 'pf2e' ? 3 : 1);

    return {
      id: clampString(raw.id, 128, `tok-${crypto.randomBytes(4).toString('hex')}`),
      characterId:
        typeof raw.characterId === 'string' && SAFE_ID_RE.test(raw.characterId)
          ? raw.characterId
          : undefined,
      name: clampString(raw.name, 80, 'Combatant'),
      kind,
      system,
      x: clampInt(raw.x, 0, Math.max(0, gridCols - sizeSquares), 0),
      y: clampInt(raw.y, 0, Math.max(0, gridRows - sizeSquares), 0),
      sizeSquares,
      color: clampString(raw.color, 24, kind === 'pc' ? '#2563eb' : '#b91c1c'),
      hpCurrent: clampInt(raw.hpCurrent, 0, 9999, 10),
      hpMax: clampInt(raw.hpMax, 1, 9999, 10),
      ac: clampInt(raw.ac, 1, 99, 10),
      initiative: clampInt(raw.initiative, -20, 99, 10),
      initMod: clampInt(raw.initMod, -20, 40, 0),
      actionsRemaining: clampInt(raw.actionsRemaining, 0, maxActions, maxActions),
      maxActions,
      bonusActionUsed: Boolean(raw.bonusActionUsed),
      reactionUsed: Boolean(raw.reactionUsed),
      conditions: Array.isArray(raw.conditions)
        ? raw.conditions.slice(0, 20).map((c) => ({
            name: clampString(c?.name, 40, 'Condition'),
            ...(typeof c?.value === 'number' && Number.isFinite(c.value)
              ? { value: clampInt(c.value, 0, 20, 1) }
              : {}),
          }))
        : [],
      portraitUrl: sanitizePortraitUrl(raw.portraitUrl),
      ownerName: clampString(raw.ownerName, 80) || undefined,
      ownerUid: forcedOwnerUid ?? (isSafeUid(raw.ownerUid) ? raw.ownerUid : undefined),
    };
  }

  /**
   * Handles HTTP -> WebSocket upgrades exclusively for `/ws/combat`.
   * Returns `true` if this hub handled (accepted or rejected) the upgrade,
   * or `false` if the pathname belongs to another handler (e.g. Vite HMR).
   */
  handleUpgrade(
    req: http.IncomingMessage,
    socket: net.Socket,
    head: Buffer
  ): boolean {
    const rawUrl = req.url || '/';
    let parsed: URL;
    try {
      parsed = new URL(rawUrl, 'http://localhost');
    } catch {
      socket.write('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n');
      socket.destroy();
      return true;
    }

    if (parsed.pathname !== '/ws/combat') {
      return false;
    }

    const queryObj: Record<string, string> = {};
    parsed.searchParams.forEach((v, k) => {
      queryObj[k] = v;
    });
    const spoofed = detectSpoofedIdentityClaims({ query: queryObj });
    if (spoofed.length > 0) {
      socket.write(
        'HTTP/1.1 403 Forbidden\r\nContent-Type: text/plain\r\nConnection: close\r\n\r\nUntrusted client identity or role parameters are forbidden.'
      );
      socket.destroy();
      return true;
    }

    const authResult = authorizeWsUpgrade({
      rawUrl,
      ticketStore: this.ticketStore,
      campaigns: this.getCampaignList(),
      rooms: this.getRoomsRecord(),
    });

    if (!authResult.allowed || !authResult.session) {
      const statusLine =
        authResult.status === 403
          ? 'HTTP/1.1 403 Forbidden'
          : 'HTTP/1.1 401 Unauthorized';
      socket.write(
        `${statusLine}\r\nContent-Type: text/plain\r\nConnection: close\r\n\r\n${authResult.reason}`
      );
      socket.destroy();
      return true;
    }

    const lastSeqRaw = parsed.searchParams.get('lastSeq');
    const lastSeq =
      lastSeqRaw !== null && /^\d+$/.test(lastSeqRaw)
        ? Number.parseInt(lastSeqRaw, 10)
        : undefined;

    const session = authResult.session;
    this.wss.handleUpgrade(req, socket, head, (ws) => {
      this.attachAuthenticatedClient(ws, session, lastSeq);
    });
    return true;
  }

  private attachAuthenticatedClient(
    ws: WebSocket,
    session: {
      user: AuthenticatedUser;
      roomId: string;
      role: 'GM' | 'Player';
      characterId: string;
    },
    lastSeq?: number
  ): void {
    const rec = this.rooms.get(session.roomId);
    if (!rec) {
      ws.close(4004, 'Combat room not found.');
      return;
    }

    const socketId = crypto.randomBytes(12).toString('hex');
    const client: ConnectedSocketClient = {
      socketId,
      ws,
      user: session.user,
      roomId: session.roomId,
      role: session.role,
      characterId: session.characterId,
      alive: true,
    };
    rec.clients.set(socketId, client);
    rec.lastActivityAt = Date.now();

    // Register / restore live presence
    const existingPresence = rec.presence.get(session.user.uid);
    if (existingPresence) {
      if (existingPresence.disconnectTimer) {
        clearTimeout(existingPresence.disconnectTimer);
        existingPresence.disconnectTimer = undefined;
      }
      existingPresence.status = 'online';
      existingPresence.role = session.role;
      existingPresence.name = session.user.name;
      existingPresence.characterId =
        session.characterId || existingPresence.characterId;
      existingPresence.socketIds.add(socketId);
      existingPresence.lastSeenAt = Date.now();
    } else {
      rec.presence.set(session.user.uid, {
        uid: session.user.uid,
        name: session.user.name,
        role: session.role,
        color: session.role === 'GM' ? '#D99A32' : '#8B5CF6',
        characterId: session.characterId || undefined,
        status: 'online',
        socketIds: new Set([socketId]),
        lastSeenAt: Date.now(),
      });
    }

    // Send initial authoritative state snapshot (with recovery metadata)
    this.sendSnapshotToClient(rec, client, lastSeq);
    // Notify all room participants of updated live presence
    this.broadcastPresence(rec);

    ws.on('pong', () => {
      client.alive = true;
      const p = rec.presence.get(client.user.uid);
      if (p) p.lastSeenAt = Date.now();
    });

    ws.on('message', (rawData) => {
      client.alive = true;
      this.handleSocketMessage(rec, client, rawData);
    });

    ws.on('close', () => {
      this.handleSocketDisconnect(rec, client);
    });

    ws.on('error', () => {
      this.handleSocketDisconnect(rec, client);
    });
  }

  private sendJson(ws: WebSocket, payload: Record<string, unknown>): void {
    if (ws.readyState !== WebSocket.OPEN) return;
    try {
      ws.send(JSON.stringify(payload));
    } catch {
      // ignore closed socket race
    }
  }

  private sendSnapshotToClient(
    rec: RoomSessionRecord,
    client: ConnectedSocketClient,
    lastSeq?: number
  ): void {
    const presence = this.getRoomPresence(rec.room.roomId);
    const projected = projectCombatRoomForActor(
      client.user,
      rec.room,
      this.getCampaignList(),
      presence,
      rec.stateVersion
    );
    const missedEvents =
      typeof lastSeq === 'number' && lastSeq >= 0 && lastSeq < rec.stateVersion
        ? rec.eventHistory.filter((e) => e.seq > lastSeq)
        : [];

    this.sendJson(client.ws, {
      kind: 'snapshot',
      roomId: rec.room.roomId,
      stateVersion: rec.stateVersion,
      serverRole: client.role,
      room: projected,
      presence,
      recoveredFromSeq: lastSeq,
      missedEventsCount: missedEvents.length,
    });
  }

  private broadcastPresence(rec: RoomSessionRecord): void {
    const presence = this.getRoomPresence(rec.room.roomId);
    const payload = {
      kind: 'presence',
      roomId: rec.room.roomId,
      stateVersion: rec.stateVersion,
      presence,
    };
    for (const client of rec.clients.values()) {
      this.sendJson(client.ws, payload);
    }
  }

  private handleSocketDisconnect(
    rec: RoomSessionRecord,
    client: ConnectedSocketClient
  ): void {
    if (!rec.clients.has(client.socketId)) return;
    rec.clients.delete(client.socketId);

    const presence = rec.presence.get(client.user.uid);
    if (!presence) return;
    presence.socketIds.delete(client.socketId);
    if (presence.socketIds.size > 0) {
      // User still has another active tab/device connected
      return;
    }

    if (this.disconnectGraceMs <= 0 || this.closed) {
      rec.presence.delete(client.user.uid);
      this.broadcastPresence(rec);
      return;
    }

    presence.status = 'reconnecting';
    this.broadcastPresence(rec);

    presence.disconnectTimer = setTimeout(() => {
      const current = rec.presence.get(client.user.uid);
      if (current && current.socketIds.size === 0) {
        rec.presence.delete(client.user.uid);
        this.broadcastPresence(rec);
      }
    }, this.disconnectGraceMs);
    presence.disconnectTimer.unref?.();
  }

  private handleSocketMessage(
    rec: RoomSessionRecord,
    client: ConnectedSocketClient,
    rawData: WebSocket.RawData
  ): void {
    let parsed: Record<string, unknown>;
    try {
      const text =
        typeof rawData === 'string' ? rawData : rawData.toString('utf-8');
      const obj = JSON.parse(text);
      if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
        throw new Error('Not an object');
      }
      parsed = obj as Record<string, unknown>;
    } catch {
      this.sendJson(client.ws, {
        kind: 'error',
        code: 'INVALID_PAYLOAD',
        status: 400,
        message: 'Malformed JSON WebSocket frame.',
      });
      return;
    }

    const kind = typeof parsed.kind === 'string' ? parsed.kind : '';
    if (kind === 'ping') {
      this.sendJson(client.ws, {
        kind: 'pong',
        ts: typeof parsed.ts === 'number' ? parsed.ts : Date.now(),
      });
      return;
    }

    if (kind === 'sync') {
      const lastSeq =
        typeof parsed.lastSeq === 'number' && Number.isFinite(parsed.lastSeq)
          ? Math.floor(parsed.lastSeq)
          : undefined;
      this.sendSnapshotToClient(rec, client, lastSeq);
      return;
    }

    if (kind === 'event') {
      const eventId = clampString(parsed.eventId, 128);
      const eventType = clampString(parsed.type, 64);
      const payload =
        parsed.payload && typeof parsed.payload === 'object' && !Array.isArray(parsed.payload)
          ? (parsed.payload as Record<string, unknown>)
          : {};

      const result = this.applyCombatEvent({
        actor: client.user,
        roomId: rec.room.roomId,
        eventId,
        eventType,
        payload,
      });

      if (!result.ok) {
        this.sendJson(client.ws, {
          kind: 'error',
          eventId: eventId || undefined,
          code: result.code,
          status: result.status,
          message: result.message,
          retryAfterMs: result.retryAfterMs,
        });
        return;
      }

      this.sendJson(client.ws, {
        kind: 'ack',
        eventId: result.eventId,
        seq: result.seq,
        duplicate: Boolean(result.duplicate),
        type: eventType,
      });
      return;
    }

    this.sendJson(client.ws, {
      kind: 'error',
      code: 'INVALID_EVENT',
      status: 400,
      message: 'Unsupported WebSocket frame kind.',
    });
  }

  private checkEventRateLimit(
    uid: string,
    nowMs = Date.now()
  ): { allowed: boolean; retryAfterMs?: number } {
    if (this.rateBuckets.size > 4000) {
      for (const [k, v] of this.rateBuckets.entries()) {
        if (v.resetAt <= nowMs) this.rateBuckets.delete(k);
      }
    }
    const existing = this.rateBuckets.get(uid);
    if (!existing || existing.resetAt <= nowMs) {
      this.rateBuckets.set(uid, {
        count: 1,
        resetAt: nowMs + this.eventRateLimitWindowMs,
      });
      return { allowed: true };
    }
    if (existing.count >= this.eventRateLimitMax) {
      return {
        allowed: false,
        retryAfterMs: Math.max(50, existing.resetAt - nowMs),
      };
    }
    existing.count += 1;
    return { allowed: true };
  }

  private pruneProcessedEvents(rec: RoomSessionRecord, nowMs: number): void {
    for (const [id, meta] of rec.processedEventIds.entries()) {
      if (meta.expiresAt <= nowMs) {
        rec.processedEventIds.delete(id);
      }
    }
    while (rec.processedEventIds.size > DEFAULT_DEDUPE_LIMIT) {
      const oldestKey = rec.processedEventIds.keys().next().value;
      if (!oldestKey) break;
      rec.processedEventIds.delete(oldestKey);
    }
  }

  /**
   * Authoritatively validates, deduplicates, rate-limits, authorizes, applies,
   * and broadcasts a combat room mutation. Shared by WebSocket & REST endpoints.
   */
  applyCombatEvent(params: {
    actor: AuthenticatedUser;
    roomId: string;
    eventId?: string;
    eventType: string;
    payload?: Record<string, unknown>;
    nowMs?: number;
  }): CombatEventApplyResult {
    const nowMs = params.nowMs ?? Date.now();
    const { actor, roomId, eventType } = params;

    if (!isVerifiedAuthenticatedUser(actor)) {
      return {
        ok: false,
        status: 403,
        code: 'EMAIL_UNVERIFIED',
        message: 'Email verification is required for combat room actions.',
      };
    }

    const rate = this.checkEventRateLimit(actor.uid, nowMs);
    if (!rate.allowed) {
      return {
        ok: false,
        status: 429,
        code: 'RATE_LIMITED',
        message: 'Too many combat events sent in a short window. Please slow down.',
        retryAfterMs: rate.retryAfterMs,
      };
    }

    const rec = this.rooms.get(roomId);
    if (!rec) {
      return {
        ok: false,
        status: 404,
        code: 'NOT_FOUND',
        message: 'Combat room session is not active.',
      };
    }

    const eventId =
      clampString(params.eventId, 128) ||
      `srv-${crypto.randomBytes(8).toString('hex')}`;

    this.pruneProcessedEvents(rec, nowMs);
    const seen = rec.processedEventIds.get(eventId);
    if (seen) {
      return {
        ok: true,
        status: 200,
        code: 'DUPLICATE',
        message: 'Event already applied (idempotent duplicate).',
        eventId,
        seq: seen.seq,
        duplicate: true,
        room: projectCombatRoomForActor(
          actor,
          rec.room,
          this.getCampaignList(),
          this.getRoomPresence(roomId),
          rec.stateVersion
        ),
      };
    }

    const cleanPayload = stripUntrustedIdentityFields(params.payload);
    const campaigns = this.getCampaignList();
    const characters = this.getCharacterList();
    this.attachMembersField(rec);

    const authDecision = authorizeCombatRoomEvent(
      actor,
      eventType,
      cleanPayload,
      rec.room,
      campaigns,
      characters
    );
    if (!authDecision.allowed) {
      return {
        ok: false,
        status: authDecision.status === 200 ? 403 : authDecision.status,
        code: authDecision.code,
        message: authDecision.reason,
        eventId,
      };
    }

    const mutation = this.executeAuthoritativeMutation(
      rec.room,
      eventType,
      cleanPayload,
      actor,
      authDecision.derivedRole === 'GM'
    );
    if (!mutation.ok) {
      return {
        ok: false,
        status: 400,
        code: 'INVALID_PAYLOAD',
        message: mutation.error,
        eventId,
      };
    }

    rec.room = mutation.nextRoom;
    rec.stateVersion += 1;
    rec.room.stateVersion = rec.stateVersion;
    rec.lastActivityAt = nowMs;
    this.attachMembersField(rec);

    rec.processedEventIds.set(eventId, {
      seq: rec.stateVersion,
      expiresAt: nowMs + this.dedupeTtlMs,
    });
    rec.eventHistory.push({
      seq: rec.stateVersion,
      eventId,
      type: eventType,
      actorUid: actor.uid,
      ts: nowMs,
    });
    if (rec.eventHistory.length > this.historyLimit) {
      rec.eventHistory.splice(0, rec.eventHistory.length - this.historyLimit);
    }

    // Broadcast role-projected authoritative update to every connected client
    const presence = this.getRoomPresence(roomId);
    for (const client of rec.clients.values()) {
      const projectedRoom = projectCombatRoomForActor(
        client.user,
        rec.room,
        campaigns,
        presence,
        rec.stateVersion
      );
      this.sendJson(client.ws, {
        kind: 'event',
        roomId,
        seq: rec.stateVersion,
        eventId,
        type: eventType,
        actorUid: actor.uid,
        room: projectedRoom,
        presence,
      });
    }

    return {
      ok: true,
      status: 200,
      code: 'APPLIED',
      message: 'Combat event applied.',
      eventId,
      seq: rec.stateVersion,
      duplicate: false,
      room: projectCombatRoomForActor(
        actor,
        rec.room,
        campaigns,
        presence,
        rec.stateVersion
      ),
    };
  }

  private executeAuthoritativeMutation(
    room: CombatRoomState,
    eventType: string,
    payload: Record<string, unknown>,
    actor: AuthenticatedUser,
    isGm: boolean
  ): { ok: true; nextRoom: CombatRoomState } | { ok: false; error: string } {
    switch (eventType) {
      case 'token:move': {
        const tokenId = clampString(payload.tokenId, 128);
        const target = room.tokens.find((t) => t.id === tokenId);
        if (!target) return { ok: false, error: 'Target token not found.' };
        if (typeof payload.x !== 'number' || typeof payload.y !== 'number' || !Number.isFinite(payload.x) || !Number.isFinite(payload.y)) {
          return { ok: false, error: 'Numeric x and y coordinates are required.' };
        }
        const x = clampInt(payload.x, 0, Math.max(0, room.gridCols - target.sizeSquares), target.x);
        const y = clampInt(payload.y, 0, Math.max(0, room.gridRows - target.sizeSquares), target.y);
        return {
          ok: true,
          nextRoom: {
            ...room,
            tokens: room.tokens.map((t) => (t.id === tokenId ? { ...t, x, y } : t)),
          },
        };
      }

      case 'token:upsert': {
        const rawTok = payload.token as Partial<MapToken> | undefined;
        if (!rawTok || typeof rawTok !== 'object' || typeof rawTok.id !== 'string') {
          return { ok: false, error: 'Valid token object is required.' };
        }
        const existing = room.tokens.find((t) => t.id === rawTok.id);
        const forcedOwnerUid = existing?.ownerUid ?? (!isGm ? actor.uid : undefined);
        const cleanTok = this.sanitizeToken(
          rawTok,
          room.gridCols,
          room.gridRows,
          room.system,
          forcedOwnerUid
        );
        const nextTokens = existing
          ? room.tokens.map((t) => (t.id === cleanTok.id ? cleanTok : t))
          : [...room.tokens, cleanTok].slice(0, 80);
        return { ok: true, nextRoom: { ...room, tokens: nextTokens } };
      }

      case 'token:delete': {
        const tokenId = clampString(payload.tokenId, 128);
        if (!tokenId) return { ok: false, error: 'tokenId is required.' };
        const nextTokens = room.tokens.filter((t) => t.id !== tokenId);
        const nextTurnIndex =
          nextTokens.length === 0
            ? 0
            : Math.min(room.activeTurnIndex, nextTokens.length - 1);
        return {
          ok: true,
          nextRoom: {
            ...room,
            tokens: nextTokens,
            activeTurnIndex: nextTurnIndex,
          },
        };
      }

      case 'terrain:paint': {
        const key = parseCellKey(payload.key, room.gridCols, room.gridRows);
        const terrain = payload.terrain as TerrainType;
        if (!key || !VALID_TERRAINS.has(terrain)) {
          return { ok: false, error: 'Valid grid cell key and terrain type are required.' };
        }
        const nextTerrain = { ...room.terrain };
        if (terrain === 'none') delete nextTerrain[key];
        else nextTerrain[key] = terrain;
        return { ok: true, nextRoom: { ...room, terrain: nextTerrain } };
      }

      case 'terrain:clear': {
        return { ok: true, nextRoom: { ...room, terrain: {} } };
      }

      case 'fog:toggle': {
        const key = parseCellKey(payload.key, room.gridCols, room.gridRows);
        if (!key) return { ok: false, error: 'Valid fog cell key is required.' };
        const hidden = Boolean(payload.hidden);
        const nextFog = { ...room.fog };
        if (!hidden) delete nextFog[key];
        else nextFog[key] = true;
        return { ok: true, nextRoom: { ...room, fog: nextFog } };
      }

      case 'fog:batch': {
        if (!Array.isArray(payload.keys) || payload.keys.length === 0 || payload.keys.length > MAX_FOG_BATCH_KEYS) {
          return {
            ok: false,
            error: `fog:batch requires 1..${MAX_FOG_BATCH_KEYS} cell keys.`,
          };
        }
        const validKeys: string[] = [];
        for (const rawKey of payload.keys) {
          const parsed = parseCellKey(rawKey, room.gridCols, room.gridRows);
          if (parsed) validKeys.push(parsed);
        }
        if (validKeys.length === 0) {
          return { ok: false, error: 'No valid grid coordinates in fog:batch.' };
        }
        const hidden = Boolean(payload.hidden);
        return {
          ok: true,
          nextRoom: {
            ...room,
            fog: applyFogToCellKeys(room.fog, validKeys, hidden),
          },
        };
      }

      case 'fog:cover-all': {
        const fullFog: Record<string, boolean> = {};
        for (let x = 0; x < room.gridCols; x++) {
          for (let y = 0; y < room.gridRows; y++) {
            fullFog[`${x},${y}`] = true;
          }
        }
        return { ok: true, nextRoom: { ...room, fog: fullFog } };
      }

      case 'fog:clear-all': {
        return { ok: true, nextRoom: { ...room, fog: {} } };
      }

      case 'map:visibility': {
        return {
          ok: true,
          nextRoom: { ...room, playersCanViewMap: Boolean(payload.visible) },
        };
      }

      case 'aoe:add': {
        const rawAoe = payload.aoe as Partial<AoETemplate> | undefined;
        if (!rawAoe || typeof rawAoe !== 'object' || !VALID_AOE_SHAPES.has(rawAoe.shape as AoETemplate['shape'])) {
          return { ok: false, error: 'Valid AoE template payload is required.' };
        }
        const aoe: AoETemplate = {
          id: clampString(rawAoe.id, 128, `aoe-${crypto.randomBytes(4).toString('hex')}`),
          shape: rawAoe.shape as AoETemplate['shape'],
          originX: clampInt(rawAoe.originX, 0, room.gridCols - 1, 0),
          originY: clampInt(rawAoe.originY, 0, room.gridRows - 1, 0),
          targetX: clampInt(rawAoe.targetX, 0, room.gridCols - 1, 0),
          targetY: clampInt(rawAoe.targetY, 0, room.gridRows - 1, 0),
          sizeFt: clampInt(rawAoe.sizeFt, 5, 300, 20),
          label: clampString(rawAoe.label, 80, 'AoE'),
          color: clampString(rawAoe.color, 24, '#f97316'),
        };
        const nextAoes = room.aoeTemplates.some((a) => a.id === aoe.id)
          ? room.aoeTemplates
          : [...room.aoeTemplates, aoe].slice(0, 30);
        return { ok: true, nextRoom: { ...room, aoeTemplates: nextAoes } };
      }

      case 'aoe:clear': {
        return { ok: true, nextRoom: { ...room, aoeTemplates: [] } };
      }

      case 'map:load': {
        const gridCols = clampInt(payload.gridCols, 8, 36, room.gridCols);
        const gridRows = clampInt(payload.gridRows, 8, 30, room.gridRows);
        const rawTerrain =
          payload.terrain && typeof payload.terrain === 'object'
            ? (payload.terrain as Record<string, unknown>)
            : {};
        const cleanTerrain: Record<string, TerrainType> = {};
        for (const [k, v] of Object.entries(rawTerrain)) {
          const validKey = parseCellKey(k, gridCols, gridRows);
          if (validKey && VALID_TERRAINS.has(v as TerrainType) && v !== 'none') {
            cleanTerrain[validKey] = v as TerrainType;
          }
        }
        const safeBg = sanitizeBackgroundImageUrl(payload.backgroundImageUrl);
        const staged = Array.isArray(payload.stagedMonsters)
          ? (payload.stagedMonsters as StagedMonsterEntry[]).slice(0, 60)
          : [];
        const nextDeck =
          staged.length > 0
            ? mergeOnDeckLists(room.onDeckMonsters ?? [], staged)
            : room.onDeckMonsters;
        const nextSystem: GameSystem =
          typeof payload.system === 'string' && VALID_SYSTEMS.has(payload.system as GameSystem)
            ? (payload.system as GameSystem)
            : room.system;

        return {
          ok: true,
          nextRoom: {
            ...room,
            activeMapId:
              typeof payload.id === 'string' && SAFE_ID_RE.test(payload.id)
                ? payload.id
                : room.activeMapId,
            name: clampString(payload.name, 120, room.name),
            playersCanViewMap: payload.visibleToPlayers !== false,
            system: nextSystem,
            gridCols,
            gridRows,
            terrain: cleanTerrain,
            fog: sanitizeFogRecord(
              payload.fog as Record<string, boolean> | undefined,
              gridCols,
              gridRows
            ),
            aoeTemplates: [],
            backgroundImageUrl: safeBg,
            backgroundFileName: clampString(payload.backgroundFileName, 160) || undefined,
            backgroundFileType:
              payload.backgroundFileType === 'image' || payload.backgroundFileType === 'pdf'
                ? payload.backgroundFileType
                : undefined,
            backgroundOpacity:
              typeof payload.backgroundOpacity === 'number'
                ? clampFloat(payload.backgroundOpacity, 0, 1, 0.85)
                : undefined,
            backgroundFit:
              payload.backgroundFit === 'stretch' ||
              payload.backgroundFit === 'contain' ||
              payload.backgroundFit === 'cover'
                ? (payload.backgroundFit as MapBackgroundFit)
                : undefined,
            backgroundOffsetX:
              typeof payload.backgroundOffsetX === 'number'
                ? clampFloat(payload.backgroundOffsetX, -500, 500, 0)
                : undefined,
            backgroundOffsetY:
              typeof payload.backgroundOffsetY === 'number'
                ? clampFloat(payload.backgroundOffsetY, -500, 500, 0)
                : undefined,
            backgroundScale:
              typeof payload.backgroundScale === 'number'
                ? clampFloat(payload.backgroundScale, 0.1, 5, 1)
                : undefined,
            customGrids: Array.isArray(payload.customGrids)
              ? sanitizeCustomMapGrids(payload.customGrids as CustomMapGrid[]).slice(0, 12)
              : [],
            onDeckMonsters: nextDeck,
            tokens: room.tokens.map((t) => ({
              ...t,
              x: Math.max(0, Math.min(gridCols - t.sizeSquares, t.x)),
              y: Math.max(0, Math.min(gridRows - t.sizeSquares, t.y)),
            })),
          },
        };
      }

      case 'map:resize': {
        const gridCols = clampInt(payload.gridCols, 8, 36, room.gridCols);
        const gridRows = clampInt(payload.gridRows, 8, 30, room.gridRows);
        const nextTerrain: Record<string, TerrainType> = {};
        for (const [key, val] of Object.entries(room.terrain)) {
          const validKey = parseCellKey(key, gridCols, gridRows);
          if (validKey) nextTerrain[validKey] = val;
        }
        return {
          ok: true,
          nextRoom: {
            ...room,
            gridCols,
            gridRows,
            terrain: nextTerrain,
            fog: sanitizeFogRecord(room.fog, gridCols, gridRows),
            tokens: room.tokens.map((t) => ({
              ...t,
              x: Math.max(0, Math.min(gridCols - t.sizeSquares, t.x)),
              y: Math.max(0, Math.min(gridRows - t.sizeSquares, t.y)),
            })),
          },
        };
      }

      case 'combat:system-change': {
        const nextSys = payload.system as GameSystem;
        if (!VALID_SYSTEMS.has(nextSys)) {
          return { ok: false, error: 'Unsupported RPG ruleset.' };
        }
        return {
          ok: true,
          nextRoom: {
            ...room,
            system: nextSys,
            tokens: room.tokens.map((t) => ({
              ...t,
              system: nextSys,
              maxActions: nextSys === 'pf2e' ? 3 : 1,
              actionsRemaining: nextSys === 'pf2e' ? 3 : 1,
            })),
          },
        };
      }

      case 'combat:next-turn': {
        const count = room.tokens.length;
        if (count === 0) return { ok: true, nextRoom: room };
        const nextIndex = (room.activeTurnIndex + 1) % count;
        const nextRound = nextIndex === 0 ? room.round + 1 : room.round;
        const nextTokens = room.tokens.map((t, idx) =>
          idx === nextIndex
            ? {
                ...t,
                actionsRemaining: t.maxActions,
                bonusActionUsed: false,
                reactionUsed: false,
              }
            : t
        );
        return {
          ok: true,
          nextRoom: {
            ...room,
            round: nextRound,
            activeTurnIndex: nextIndex,
            tokens: nextTokens,
          },
        };
      }

      case 'combat:roll-initiative': {
        // Server-authoritative cryptographic initiative roll (never trusts client values)
        const rolled = room.tokens
          .map((t) => {
            const d20 = this.rollD20Fn();
            return {
              ...t,
              initiative: d20 + (t.initMod || 0),
              actionsRemaining: t.maxActions,
              bonusActionUsed: false,
              reactionUsed: false,
            };
          })
          .sort(
            (a, b) =>
              b.initiative - a.initiative ||
              (b.initMod || 0) - (a.initMod || 0) ||
              a.id.localeCompare(b.id)
          );

        const logEvt: CombatRollEvent = {
          id: `init-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
          timestamp: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          actorName: 'Initiative Tracker',
          actorUid: actor.uid,
          serverVerified: true,
          system: room.system,
          label: 'Encounter Initiative Rolled',
          formula: '1d20 + Init',
          rolls: rolled.map((t) => t.initiative),
          total: rolled[0]?.initiative ?? 0,
          details: rolled.map((t) => `${t.name}: ${t.initiative}`).join(' • '),
        };

        return {
          ok: true,
          nextRoom: {
            ...room,
            round: 1,
            activeTurnIndex: 0,
            tokens: rolled,
            rollLog: [logEvt, ...room.rollLog].slice(0, 40),
          },
        };
      }

      case 'chat:roll': {
        const rawEvt = (payload.event ?? payload) as Partial<CombatRollEvent> | undefined;
        if (!rawEvt || typeof rawEvt !== 'object') {
          return { ok: false, error: 'Roll event payload is required.' };
        }
        const formula = clampString(rawEvt.formula, 64, '1d20');
        const label = clampString(rawEvt.label, 120, 'Dice Roll');
        const rollId = clampString(
          rawEvt.id,
          128,
          `roll-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`
        );

        // If the formula is a parseable dice expression, ALWAYS evaluate it
        // cryptographically on the server — NEVER trust client-submitted totals/rolls.
        const serverRoll = rollServerDiceFormula(formula, this.rollDieFn);
        const system: GameSystem =
          rawEvt.system && VALID_SYSTEMS.has(rawEvt.system)
            ? rawEvt.system
            : room.system;

        const cleanEvt: CombatRollEvent = serverRoll
          ? {
              id: rollId,
              timestamp: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              }),
              actorName: clampString(rawEvt.actorName, 80, actor.name),
              actorUid: actor.uid,
              serverVerified: true,
              system,
              label,
              formula: serverRoll.formula,
              rolls: serverRoll.rolls,
              total: serverRoll.total,
              outcome: serverRoll.isCritSuccess
                ? 'Natural 20!'
                : serverRoll.isCritFailure
                  ? 'Natural 1!'
                  : undefined,
              details: clampString(rawEvt.details, 240) || undefined,
            }
          : {
              id: rollId,
              timestamp: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              }),
              actorName: clampString(rawEvt.actorName, 80, actor.name),
              actorUid: actor.uid,
              serverVerified: false,
              system,
              label,
              formula,
              rolls: Array.isArray(rawEvt.rolls)
                ? rawEvt.rolls
                    .filter((n): n is number => typeof n === 'number' && Number.isFinite(n))
                    .slice(0, 50)
                : [],
              total: clampInt(rawEvt.total, -1000, 10000, 0),
              outcome: clampString(rawEvt.outcome, 80) || undefined,
              details: clampString(rawEvt.details, 240) || undefined,
            };

        const deduped = room.rollLog.some((r) => r.id === cleanEvt.id)
          ? room.rollLog
          : [cleanEvt, ...room.rollLog].slice(0, 40);
        return { ok: true, nextRoom: { ...room, rollLog: deduped } };
      }

      case 'ondeck:upsert': {
        const monster = payload.monster as StagedMonsterEntry | undefined;
        const delta = typeof payload.delta === 'number' && Number.isFinite(payload.delta)
          ? Math.trunc(payload.delta)
          : 1;
        if (!monster?.monsterId) {
          return { ok: false, error: 'Valid staged monster payload is required.' };
        }
        const curr = room.onDeckMonsters ?? [];
        const next =
          delta < 0
            ? updateOnDeckQuantity(curr, monster.monsterId, delta)
            : addMonsterToOnDeck(curr, monster, Math.min(20, Math.max(1, delta)));
        return { ok: true, nextRoom: { ...room, onDeckMonsters: next.slice(0, 60) } };
      }

      case 'ondeck:remove': {
        const monsterId = clampString(payload.monsterId, 128);
        if (!monsterId) return { ok: false, error: 'monsterId is required.' };
        return {
          ok: true,
          nextRoom: {
            ...room,
            onDeckMonsters: removeMonsterFromOnDeck(room.onDeckMonsters ?? [], monsterId),
          },
        };
      }

      case 'ondeck:place': {
        const monster = payload.monster as StagedMonsterEntry | undefined;
        if (!monster?.monsterId) {
          return { ok: false, error: 'Valid staged monster payload is required.' };
        }
        const coords =
          typeof payload.x === 'number' && typeof payload.y === 'number'
            ? {
                x: clampInt(payload.x, 0, room.gridCols - 1, 0),
                y: clampInt(payload.y, 0, room.gridRows - 1, 0),
              }
            : undefined;
        const consume = payload.consume !== false;
        const spawned = buildTokenFromStagedMonster(
          monster,
          room.tokens,
          room.terrain,
          room.gridCols,
          room.gridRows,
          coords,
          room.system
        );
        const currDeck = room.onDeckMonsters ?? [];
        const nextDeck =
          consume && currDeck.some((m) => m.monsterId === monster.monsterId)
            ? updateOnDeckQuantity(currDeck, monster.monsterId, -1)
            : currDeck;
        return {
          ok: true,
          nextRoom: {
            ...room,
            tokens: [...room.tokens, spawned].slice(0, 80),
            onDeckMonsters: nextDeck,
          },
        };
      }

      default:
        return { ok: false, error: `Unsupported combat event: ${eventType}` };
    }
  }

  private sweepHeartbeats(): void {
    for (const rec of this.rooms.values()) {
      for (const client of rec.clients.values()) {
        if (!client.alive) {
          try {
            client.ws.terminate();
          } catch {
            // ignore
          }
          this.handleSocketDisconnect(rec, client);
          continue;
        }
        client.alive = false;
        try {
          client.ws.ping();
        } catch {
          // ignore
        }
      }
    }
  }

  close(): void {
    this.closed = true;
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
    for (const rec of this.rooms.values()) {
      for (const p of rec.presence.values()) {
        if (p.disconnectTimer) {
          clearTimeout(p.disconnectTimer);
          p.disconnectTimer = undefined;
        }
      }
      for (const client of rec.clients.values()) {
        try {
          client.ws.close(1001, 'Server shutting down.');
        } catch {
          // ignore
        }
      }
      rec.clients.clear();
    }
    try {
      this.wss.close();
    } catch {
      // ignore
    }
  }
}
