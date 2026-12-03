import {
  createInitialRoomState,
  PRESET_MAPS,
  SEED_CAMPAIGNS,
  SEED_CHARACTERS,
  type PresetMapDefinition,
} from '../data/seedCharacters';
import { hydrateCharacterSheet } from '../engine/editionSkills';
import {
  addMonsterToOnDeck,
  buildTokenFromStagedMonster,
  mergeOnDeckLists,
  removeMonsterFromOnDeck,
  updateOnDeckQuantity,
} from '../engine/monsterCodex';
import type {
  AoETemplate,
  Campaign,
  CharacterSheet,
  CombatRollEvent,
  CombatRoomState,
  CustomMapGrid,
  GameSystem,
  HomebrewCategory,
  HomebrewEntry,
  MapBackgroundFit,
  MapToken,
  StagedMonsterEntry,
  TacticalMap,
  TerrainType,
} from '../types/ttrpg';
import { applyFogToCellKeys, sanitizeFogRecord } from '../utils/fogOfWar';
import { sanitizeCustomMapGrids } from '../utils/mapBackgroundLoader';

const SAFE_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;
const INVITE_CODE_RE = /^[A-Z0-9-]{4,40}$/;
const VALID_SYSTEMS: ReadonlySet<GameSystem> = new Set([
  '5e-2014',
  '5e-2024',
  'pf1e',
  'pf2e',
]);
const VALID_ABILITIES = new Set(['str', 'dex', 'con', 'int', 'wis', 'cha']);
const VALID_PROFS = new Set([
  'untrained',
  'trained',
  'expert',
  'master',
  'legendary',
]);
const VALID_HB_CATEGORIES: ReadonlySet<HomebrewCategory> = new Set([
  'Weapon',
  'Armor',
  'Magic Weapon',
  'Magic Armor',
  'Spell',
  'Feat',
  'Class',
  'Subclass',
]);
const MAX_BG_IMAGE_LEN = 450000;

export function sanitizeFirestoreId(raw: string, fallbackPrefix: string): string {
  const cleaned = String(raw || '')
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 120);
  if (SAFE_ID_RE.test(cleaned)) return cleaned;
  return `${fallbackPrefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function clampString(
  value: unknown,
  max: number,
  fallback = ''
): string {
  const str = typeof value === 'string' ? value.trim() : '';
  if (!str) return fallback;
  return str.slice(0, max);
}

export function clampNumber(
  value: unknown,
  min: number,
  max: number,
  fallback: number
): number {
  const n = typeof value === 'number' && Number.isFinite(value) ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

export function ensureValidSystem(
  val: unknown,
  fallback: GameSystem = '5e-2024'
): GameSystem {
  return typeof val === 'string' && VALID_SYSTEMS.has(val as GameSystem)
    ? (val as GameSystem)
    : fallback;
}

export function normalizeInviteCode(input: string): string {
  const trimmed = String(input || '').trim();
  if (!trimmed) return '';
  let candidate = trimmed;
  if (/^https?:\/\//i.test(trimmed) || trimmed.includes('?')) {
    try {
      const parsed = new URL(
        trimmed.startsWith('http') ? trimmed : `https://mythosforge.app/${trimmed}`
      );
      const fromQuery =
        parsed.searchParams.get('join') ||
        parsed.searchParams.get('code') ||
        parsed.searchParams.get('invite');
      if (fromQuery) {
        candidate = fromQuery.trim();
      }
    } catch {
      const m = trimmed.match(/[?&](?:join|code|invite)=([^&#]+)/i);
      if (m?.[1]) candidate = decodeURIComponent(m[1]).trim();
    }
  }
  const upper = candidate
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, '')
    .slice(0, 40);
  return INVITE_CODE_RE.test(upper) ? upper : '';
}

export function generateInviteCode(campaignName: string, seedSuffix?: string): string {
  const prefix =
    campaignName
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .slice(0, 6) || 'REALM';
  const suffix =
    seedSuffix?.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) ||
    String(Math.floor(1000 + Math.random() * 9000));
  return `${prefix}-${suffix}`.slice(0, 40);
}

export function sanitizeMapBackgroundUrl(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (trimmed.length > MAX_BG_IMAGE_LEN) return undefined;
  if (
    trimmed.startsWith('/images/') ||
    trimmed.startsWith('/assets/') ||
    /^https?:\/\//i.test(trimmed) ||
    /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)
  ) {
    return trimmed;
  }
  return undefined;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/**
 * Recursively strips `undefined` values from plain objects and arrays while
 * preserving Firestore sentinel values (e.g. `serverTimestamp()`) and `null`.
 */
export function stripUndefinedDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined)
      .map((item) => stripUndefinedDeep(item)) as unknown as T;
  }
  if (isPlainObject(value)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (v === undefined) continue;
      out[k] = stripUndefinedDeep(v);
    }
    return out as T;
  }
  return value;
}

export function dedupeBoundedUids(
  uids: Array<string | undefined | null>,
  maxLen: number
): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of uids) {
    if (!raw || typeof raw !== 'string') continue;
    const clean = raw.trim();
    if (!SAFE_ID_RE.test(clean) || seen.has(clean)) continue;
    seen.add(clean);
    out.push(clean);
    if (out.length >= maxLen) break;
  }
  return out;
}

export function sanitizeSafePortraitUrl(
  raw: unknown,
  fallback = '/images/paladin-portrait.jpg'
): string {
  if (typeof raw !== 'string') return fallback;
  const normalized = raw.trim().replace('/src/assets/images/', '/images/');
  if (!normalized) return '';
  if (normalized.length > 512) return fallback;
  if (
    /^\/images\/[a-zA-Z0-9_\-./]+$/.test(normalized) &&
    !normalized.includes('..')
  ) {
    return normalized;
  }
  if (/^https:\/\/.+/i.test(normalized)) {
    return normalized;
  }
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(normalized)) {
    return normalized;
  }
  return fallback;
}

export function buildCharacterFirestorePayload(
  ownerUid: string,
  rawChar: CharacterSheet,
  sharedWithDmUids: string[] = []
): Record<string, unknown> {
  const char = hydrateCharacterSheet(rawChar);
  const id = sanitizeFirestoreId(char.id, 'char');
  const portraitUrl = sanitizeSafePortraitUrl(char.portraitUrl);

  const payload: Record<string, unknown> = {
    id,
    ownerUid,
    sharedWithDmUids: dedupeBoundedUids(sharedWithDmUids, 10),
    name: clampString(char.name, 100, 'Unnamed Hero'),
    system: ensureValidSystem(char.system),
    ancestry: clampString(char.ancestry, 100, 'Human'),
    className: clampString(char.className, 100, 'Fighter'),
    level: Math.round(clampNumber(char.level, 1, 20, 1)),
    portraitUrl,
    abilities: {
      str: Math.round(clampNumber(char.abilities?.str, 1, 30, 10)),
      dex: Math.round(clampNumber(char.abilities?.dex, 1, 30, 10)),
      con: Math.round(clampNumber(char.abilities?.con, 1, 30, 10)),
      int: Math.round(clampNumber(char.abilities?.int, 1, 30, 10)),
      wis: Math.round(clampNumber(char.abilities?.wis, 1, 30, 10)),
      cha: Math.round(clampNumber(char.abilities?.cha, 1, 30, 10)),
    },
    hp: {
      current: Math.round(clampNumber(char.hp?.current, 0, 9999, 10)),
      max: Math.round(clampNumber(char.hp?.max, 1, 9999, 10)),
      temp: Math.round(clampNumber(char.hp?.temp, 0, 9999, 0)),
    },
    armor: stripUndefinedDeep(char.armor),
    speed: Math.round(clampNumber(char.speed, 0, 300, 30)),
    castingAbility: VALID_ABILITIES.has(char.castingAbility)
      ? char.castingAbility
      : 'int',
    castingProficiency: VALID_PROFS.has(char.castingProficiency)
      ? char.castingProficiency
      : 'untrained',
    spellSlots: stripUndefinedDeep((char.spellSlots ?? []).slice(0, 12)),
    heroPoints: Math.round(clampNumber(char.heroPoints, 0, 10, 1)),
    conditions: stripUndefinedDeep((char.conditions ?? []).slice(0, 30)),
    saves: stripUndefinedDeep((char.saves ?? []).slice(0, 10)),
    skills: stripUndefinedDeep((char.skills ?? []).slice(0, 60)),
    weapons: stripUndefinedDeep((char.weapons ?? []).slice(0, 40)),
    spells: stripUndefinedDeep((char.spells ?? []).slice(0, 120)),
    features: stripUndefinedDeep((char.features ?? []).slice(0, 100)),
    notes: clampString(char.notes, 8000, ''),
  };

  if (char.campaignId) {
    payload.campaignId = clampString(char.campaignId, 128);
  }
  if (char.subclassName) {
    payload.subclassName = clampString(char.subclassName, 100);
  }
  if (Array.isArray(char.classLevels)) {
    payload.classLevels = stripUndefinedDeep(char.classLevels.slice(0, 20));
  }
  if (Array.isArray(char.feats)) {
    payload.feats = char.feats
      .filter((f): f is string => typeof f === 'string' && f.trim().length > 0)
      .slice(0, 60);
  }
  if (typeof char.bab === 'number' && Number.isFinite(char.bab)) {
    payload.bab = Math.round(clampNumber(char.bab, 0, 40, 0));
  }
  if (char.focusPoints) {
    payload.focusPoints = stripUndefinedDeep(char.focusPoints);
  }
  if (Array.isArray(char.languages)) {
    payload.languages = char.languages
      .filter((l): l is string => typeof l === 'string' && l.trim().length > 0)
      .slice(0, 30);
  }
  if (
    typeof char.experiencePoints === 'number' &&
    Number.isFinite(char.experiencePoints)
  ) {
    payload.experiencePoints = Math.round(
      clampNumber(char.experiencePoints, 0, 100000000, 0)
    );
  }
  if (typeof char.goldPieces === 'number' && Number.isFinite(char.goldPieces)) {
    payload.goldPieces = clampNumber(char.goldPieces, 0, 100000000, 0);
  }
  if (Array.isArray(char.inventory)) {
    payload.inventory = stripUndefinedDeep(char.inventory.slice(0, 150));
  }
  if (char.builderConfig) {
    payload.builderConfig = stripUndefinedDeep(char.builderConfig);
  }
  if (char.biographical) {
    payload.biographical = stripUndefinedDeep(char.biographical);
  }

  return stripUndefinedDeep(payload);
}

export function buildCampaignFirestorePayload(
  dmUid: string,
  camp: Campaign,
  extraMemberUids: string[] = []
): Record<string, unknown> {
  const id = sanitizeFirestoreId(camp.id, 'camp');
  const roomId = sanitizeFirestoreId(camp.roomId, 'room');
  const playerUids = (camp.players ?? []).map((p) => p.userId);
  const memberUids = dedupeBoundedUids(
    [dmUid, ...playerUids, ...extraMemberUids],
    25
  );

  const payload: Record<string, unknown> = {
    id,
    dmUid,
    dmName: clampString(camp.dmName, 80, 'Dungeon Master'),
    name: clampString(camp.name, 120, 'Untitled Campaign'),
    system: ensureValidSystem(camp.system),
    description: clampString(camp.description, 2000, ''),
    roomId,
    status:
      camp.status === 'Preparing' || camp.status === 'Paused'
        ? camp.status
        : 'Active',
    players: stripUndefinedDeep((camp.players ?? []).slice(0, 25)),
    memberUids,
  };

  if (
    camp.experienceProgression === 'standard' ||
    camp.experienceProgression === 'slow' ||
    camp.experienceProgression === 'medium' ||
    camp.experienceProgression === 'fast' ||
    camp.experienceProgression === 'milestone'
  ) {
    payload.experienceProgression = camp.experienceProgression;
  }
  if (camp.campaignType === 'module' || camp.campaignType === 'homebrew') {
    payload.campaignType = camp.campaignType;
  }
  if (camp.moduleId) payload.moduleId = clampString(camp.moduleId, 128);
  if (camp.moduleTitle) payload.moduleTitle = clampString(camp.moduleTitle, 160);
  if (camp.modulePublisher) {
    payload.modulePublisher = clampString(camp.modulePublisher, 120);
  }
  if (camp.moduleLevelRange) {
    payload.moduleLevelRange = clampString(camp.moduleLevelRange, 40);
  }
  if (Array.isArray(camp.moduleSupportedSystems)) {
    payload.moduleSupportedSystems = camp.moduleSupportedSystems
      .filter((s) => VALID_SYSTEMS.has(s))
      .slice(0, 8);
  }
  if (Array.isArray(camp.moduleBooks)) {
    payload.moduleBooks = stripUndefinedDeep(camp.moduleBooks.slice(0, 20));
  }
  if (Array.isArray(camp.moduleMapFolios)) {
    payload.moduleMapFolios = stripUndefinedDeep(
      camp.moduleMapFolios.slice(0, 20)
    );
  }

  return stripUndefinedDeep(payload);
}

export function buildCampaignDmPrivatePayload(
  campaignId: string,
  dmUid: string,
  inviteCode: string,
  onDeckMonsters: StagedMonsterEntry[] = []
): Record<string, unknown> {
  const safeCode =
    normalizeInviteCode(inviteCode) || generateInviteCode(campaignId);
  return stripUndefinedDeep({
    campaignId: sanitizeFirestoreId(campaignId, 'camp'),
    dmUid,
    inviteCode: safeCode,
    onDeckMonsters: stripUndefinedDeep(onDeckMonsters.slice(0, 60)),
  });
}

export function buildTacticalMapFirestorePayload(
  ownerUid: string,
  map: TacticalMap,
  memberUids: string[] = []
): Record<string, unknown> {
  const id = sanitizeFirestoreId(map.id, 'map');
  const gridCols = Math.round(clampNumber(map.gridCols, 8, 36, 16));
  const gridRows = Math.round(clampNumber(map.gridRows, 8, 30, 12));
  const safeBg = sanitizeMapBackgroundUrl(map.backgroundImageUrl);

  const payload: Record<string, unknown> = {
    id,
    ownerUid,
    memberUids: dedupeBoundedUids([ownerUid, ...memberUids], 25),
    name: clampString(map.name, 120, 'Tactical Map'),
    description: clampString(map.description, 1000, ''),
    gridCols,
    gridRows,
    terrain: stripUndefinedDeep(map.terrain ?? {}),
    fog: sanitizeFogRecord(map.fog, gridCols, gridRows),
    visibleToPlayers: map.visibleToPlayers !== false,
  };

  if (map.campaignId) {
    payload.campaignId = clampString(map.campaignId, 128);
  }
  if (Array.isArray(map.stagedMonsters)) {
    payload.stagedMonsters = stripUndefinedDeep(map.stagedMonsters.slice(0, 60));
  }
  if (safeBg) {
    payload.backgroundImageUrl = safeBg;
  }
  if (map.backgroundFileName) {
    payload.backgroundFileName = clampString(map.backgroundFileName, 160);
  }
  if (map.backgroundFileType === 'image' || map.backgroundFileType === 'pdf') {
    payload.backgroundFileType = map.backgroundFileType;
  }
  if (typeof map.backgroundOpacity === 'number') {
    payload.backgroundOpacity = clampNumber(map.backgroundOpacity, 0, 1, 0.85);
  }
  if (
    map.backgroundFit === 'stretch' ||
    map.backgroundFit === 'contain' ||
    map.backgroundFit === 'cover'
  ) {
    payload.backgroundFit = map.backgroundFit;
  }
  if (typeof map.backgroundOffsetX === 'number') {
    payload.backgroundOffsetX = clampNumber(map.backgroundOffsetX, -500, 500, 0);
  }
  if (typeof map.backgroundOffsetY === 'number') {
    payload.backgroundOffsetY = clampNumber(map.backgroundOffsetY, -500, 500, 0);
  }
  if (typeof map.backgroundScale === 'number') {
    payload.backgroundScale = clampNumber(map.backgroundScale, 0.1, 5, 1);
  }
  if (Array.isArray(map.customGrids)) {
    payload.customGrids = stripUndefinedDeep(
      sanitizeCustomMapGrids(map.customGrids).slice(0, 12)
    );
  }

  return stripUndefinedDeep(payload);
}

export function buildCombatRoomFirestorePayload(
  ownerUid: string,
  room: CombatRoomState,
  memberUids: string[] = []
): Record<string, unknown> {
  const roomId = sanitizeFirestoreId(room.roomId, 'room');
  const gridCols = Math.round(clampNumber(room.gridCols, 8, 36, 16));
  const gridRows = Math.round(clampNumber(room.gridRows, 8, 30, 12));
  const safeBg = sanitizeMapBackgroundUrl(room.backgroundImageUrl);

  const payload: Record<string, unknown> = {
    roomId,
    ownerUid,
    memberUids: dedupeBoundedUids([ownerUid, ...memberUids], 25),
    name: clampString(room.name, 120, 'Combat Table'),
    playersCanViewMap: room.playersCanViewMap !== false,
    system: ensureValidSystem(room.system),
    gridCols,
    gridRows,
    round: Math.round(clampNumber(room.round, 1, 10000, 1)),
    activeTurnIndex: Math.round(clampNumber(room.activeTurnIndex, 0, 100, 0)),
    tokens: stripUndefinedDeep((room.tokens ?? []).slice(0, 80)),
    terrain: stripUndefinedDeep(room.terrain ?? {}),
    fog: sanitizeFogRecord(room.fog, gridCols, gridRows),
    aoeTemplates: stripUndefinedDeep((room.aoeTemplates ?? []).slice(0, 30)),
    rollLog: stripUndefinedDeep((room.rollLog ?? []).slice(0, 50)),
  };

  if (room.campaignId) payload.campaignId = clampString(room.campaignId, 128);
  if (room.activeMapId) payload.activeMapId = clampString(room.activeMapId, 128);
  if (safeBg) payload.backgroundImageUrl = safeBg;
  if (room.backgroundFileName) {
    payload.backgroundFileName = clampString(room.backgroundFileName, 160);
  }
  if (room.backgroundFileType === 'image' || room.backgroundFileType === 'pdf') {
    payload.backgroundFileType = room.backgroundFileType;
  }
  if (typeof room.backgroundOpacity === 'number') {
    payload.backgroundOpacity = clampNumber(room.backgroundOpacity, 0, 1, 0.85);
  }
  if (
    room.backgroundFit === 'stretch' ||
    room.backgroundFit === 'contain' ||
    room.backgroundFit === 'cover'
  ) {
    payload.backgroundFit = room.backgroundFit;
  }
  if (typeof room.backgroundOffsetX === 'number') {
    payload.backgroundOffsetX = clampNumber(room.backgroundOffsetX, -500, 500, 0);
  }
  if (typeof room.backgroundOffsetY === 'number') {
    payload.backgroundOffsetY = clampNumber(room.backgroundOffsetY, -500, 500, 0);
  }
  if (typeof room.backgroundScale === 'number') {
    payload.backgroundScale = clampNumber(room.backgroundScale, 0.1, 5, 1);
  }
  if (Array.isArray(room.customGrids)) {
    payload.customGrids = stripUndefinedDeep(
      sanitizeCustomMapGrids(room.customGrids).slice(0, 12)
    );
  }

  return stripUndefinedDeep(payload);
}

export function buildHomebrewFirestorePayload(
  authorUid: string,
  input: {
    id: string;
    title: string;
    system: GameSystem;
    category: HomebrewCategory;
    author: string;
    levelOrCr?: string;
    summary: string;
    mechanicsText?: string;
    damageDice?: string;
    saveOrAc?: string;
    itemProperties?: Record<string, string>;
  }
): Record<string, unknown> {
  const id = sanitizeFirestoreId(input.id, 'hb');
  const category: HomebrewCategory = VALID_HB_CATEGORIES.has(input.category)
    ? input.category
    : 'Weapon';

  const payload: Record<string, unknown> = {
    id,
    authorUid,
    isPublic: true,
    title: clampString(input.title, 120, 'Untitled Homebrew'),
    system: ensureValidSystem(input.system),
    category,
    author: clampString(input.author, 80, 'Community Creator'),
    levelOrCr: clampString(input.levelOrCr, 60, ''),
    summary: clampString(input.summary, 1000, 'Custom community entry.'),
    mechanicsText: clampString(
      input.mechanicsText || input.summary,
      4000,
      'Custom rules.'
    ),
    upvotes: 1,
    upvotedBy: [authorUid],
  };

  if (input.damageDice) {
    payload.damageDice = clampString(input.damageDice, 80);
  }
  if (input.saveOrAc) {
    payload.saveOrAc = clampString(input.saveOrAc, 80);
  }
  if (input.itemProperties && Object.keys(input.itemProperties).length > 0) {
    const cleanedProps: Record<string, string> = {};
    for (const [k, v] of Object.entries(input.itemProperties).slice(0, 24)) {
      const ck = clampString(k, 60);
      const cv = clampString(v, 240);
      if (ck && cv) cleanedProps[ck] = cv;
    }
    if (Object.keys(cleanedProps).length > 0) {
      payload.itemProperties = cleanedProps;
    }
  }

  return stripUndefinedDeep(payload);
}

export interface CombatRoomMutationResult {
  roomPatch?: Record<string, unknown>;
  dmDeckMonsters?: StagedMonsterEntry[];
  deniedReason?: string;
}

export interface MapLoadPayload {
  id?: string;
  name: string;
  gridCols: number;
  gridRows: number;
  terrain: Record<string, TerrainType>;
  fog?: Record<string, boolean>;
  visibleToPlayers?: boolean;
  stagedMonsters?: StagedMonsterEntry[];
  system?: GameSystem;
  backgroundImageUrl?: string;
  backgroundFileName?: string;
  backgroundFileType?: 'image' | 'pdf';
  backgroundOpacity?: number;
  backgroundFit?: MapBackgroundFit;
  backgroundOffsetX?: number;
  backgroundOffsetY?: number;
  backgroundScale?: number;
  customGrids?: CustomMapGrid[];
}

/**
 * Pure reducer that enforces DM-vs-Player authorization boundaries and computes
 * the exact minimal Firestore `updateDoc` patch for a combat table event.
 */
export function computeCombatRoomMutation(
  room: CombatRoomState,
  eventType: string,
  payload: Record<string, unknown>,
  actorUid: string,
  isDm: boolean,
  actorCharacterId?: string
): CombatRoomMutationResult {
  const canControlToken = (tok: MapToken): boolean => {
    if (isDm) return true;
    if (tok.kind !== 'pc') return false;
    if (tok.ownerUid && tok.ownerUid === actorUid) return true;
    if (actorCharacterId && tok.characterId === actorCharacterId) return true;
    return !tok.ownerUid;
  };

  switch (eventType) {
    case 'token:move': {
      const tokenId = String(payload.tokenId || '');
      const target = room.tokens.find((t) => t.id === tokenId);
      if (!target) return { deniedReason: 'Token not found.' };
      if (!canControlToken(target)) {
        return { deniedReason: 'You can only move your own character token.' };
      }
      const x = Math.round(
        clampNumber(payload.x, 0, Math.max(0, room.gridCols - target.sizeSquares), target.x)
      );
      const y = Math.round(
        clampNumber(payload.y, 0, Math.max(0, room.gridRows - target.sizeSquares), target.y)
      );
      return {
        roomPatch: {
          tokens: stripUndefinedDeep(
            room.tokens.map((t) => (t.id === tokenId ? { ...t, x, y } : t))
          ),
        },
      };
    }

    case 'token:upsert': {
      const incomingTok = payload.token as MapToken | undefined;
      if (!incomingTok || !incomingTok.id) {
        return { deniedReason: 'Invalid token payload.' };
      }
      if (!isDm && incomingTok.kind !== 'pc') {
        return { deniedReason: 'Only the DM can spawn or edit NPC/hazard tokens.' };
      }
      const existingTok = room.tokens.find((t) => t.id === incomingTok.id);
      if (existingTok && !canControlToken(existingTok)) {
        return { deniedReason: 'You cannot modify another player token.' };
      }
      const safeTok: MapToken = {
        ...incomingTok,
        ownerUid: existingTok?.ownerUid ?? (incomingTok.kind === 'pc' ? actorUid : incomingTok.ownerUid),
        x: Math.round(
          clampNumber(incomingTok.x, 0, Math.max(0, room.gridCols - (incomingTok.sizeSquares || 1)), 0)
        ),
        y: Math.round(
          clampNumber(incomingTok.y, 0, Math.max(0, room.gridRows - (incomingTok.sizeSquares || 1)), 0)
        ),
      };
      const nextTokens = existingTok
        ? room.tokens.map((t) => (t.id === safeTok.id ? safeTok : t))
        : [...room.tokens, safeTok].slice(0, 80);
      return { roomPatch: { tokens: stripUndefinedDeep(nextTokens) } };
    }

    case 'token:delete': {
      const tokenId = String(payload.tokenId || '');
      const existingTok = room.tokens.find((t) => t.id === tokenId);
      if (!existingTok) return {};
      if (!canControlToken(existingTok)) {
        return { deniedReason: 'Only the DM or token owner can remove this token.' };
      }
      return {
        roomPatch: {
          tokens: stripUndefinedDeep(room.tokens.filter((t) => t.id !== tokenId)),
        },
      };
    }

    case 'chat:roll': {
      const evt = payload.event as CombatRollEvent | undefined;
      if (!evt || !evt.id) return { deniedReason: 'Invalid roll event.' };
      const deduped = room.rollLog.some((r) => r.id === evt.id)
        ? room.rollLog
        : [evt, ...room.rollLog].slice(0, 40);
      return { roomPatch: { rollLog: stripUndefinedDeep(deduped) } };
    }

    case 'terrain:paint': {
      if (!isDm) return { deniedReason: 'Only the DM can edit map terrain.' };
      const key = String(payload.key || '');
      const terrain = payload.terrain as TerrainType;
      const nextTerrain = { ...room.terrain };
      if (terrain === 'none') delete nextTerrain[key];
      else nextTerrain[key] = terrain;
      return { roomPatch: { terrain: nextTerrain } };
    }

    case 'terrain:clear': {
      if (!isDm) return { deniedReason: 'Only the DM can clear map terrain.' };
      return { roomPatch: { terrain: {} } };
    }

    case 'fog:toggle': {
      if (!isDm) return { deniedReason: 'Only the DM can edit Fog of War.' };
      const key = String(payload.key || '');
      const hidden = Boolean(payload.hidden);
      const nextFog = { ...room.fog };
      if (!hidden) delete nextFog[key];
      else nextFog[key] = true;
      return { roomPatch: { fog: nextFog } };
    }

    case 'fog:batch': {
      if (!isDm) return { deniedReason: 'Only the DM can edit Fog of War.' };
      const keys = Array.isArray(payload.keys) ? (payload.keys as string[]) : [];
      const hidden = Boolean(payload.hidden);
      return {
        roomPatch: {
          fog: applyFogToCellKeys(room.fog, keys, hidden),
        },
      };
    }

    case 'fog:cover-all': {
      if (!isDm) return { deniedReason: 'Only the DM can edit Fog of War.' };
      const fullFog: Record<string, boolean> = {};
      for (let x = 0; x < room.gridCols; x++) {
        for (let y = 0; y < room.gridRows; y++) {
          fullFog[`${x},${y}`] = true;
        }
      }
      return { roomPatch: { fog: fullFog } };
    }

    case 'fog:clear-all': {
      if (!isDm) return { deniedReason: 'Only the DM can edit Fog of War.' };
      return { roomPatch: { fog: {} } };
    }

    case 'map:visibility': {
      if (!isDm) return { deniedReason: 'Only the DM can toggle map visibility.' };
      return { roomPatch: { playersCanViewMap: Boolean(payload.visible) } };
    }

    case 'aoe:add': {
      if (!isDm) return { deniedReason: 'Only the DM can place AoE templates.' };
      const aoe = payload.aoe as AoETemplate | undefined;
      if (!aoe?.id) return {};
      const next = room.aoeTemplates.some((a) => a.id === aoe.id)
        ? room.aoeTemplates
        : [...room.aoeTemplates, aoe].slice(0, 30);
      return { roomPatch: { aoeTemplates: stripUndefinedDeep(next) } };
    }

    case 'aoe:clear': {
      if (!isDm) return { deniedReason: 'Only the DM can clear AoE templates.' };
      return { roomPatch: { aoeTemplates: [] } };
    }

    case 'map:load': {
      if (!isDm) return { deniedReason: 'Only the DM can load maps onto the table.' };
      const mp = payload as unknown as MapLoadPayload;
      const gridCols = Math.round(clampNumber(mp.gridCols, 8, 36, 16));
      const gridRows = Math.round(clampNumber(mp.gridRows, 8, 30, 12));
      const patch: Record<string, unknown> = {
        name: clampString(mp.name, 120, room.name),
        playersCanViewMap: mp.visibleToPlayers !== false,
        gridCols,
        gridRows,
        terrain: stripUndefinedDeep(mp.terrain ?? {}),
        fog: sanitizeFogRecord(mp.fog, gridCols, gridRows),
        aoeTemplates: [],
        tokens: stripUndefinedDeep(
          room.tokens.map((t) => ({
            ...t,
            x: Math.max(0, Math.min(gridCols - t.sizeSquares, t.x)),
            y: Math.max(0, Math.min(gridRows - t.sizeSquares, t.y)),
          }))
        ),
        customGrids: stripUndefinedDeep(
          sanitizeCustomMapGrids(mp.customGrids ?? []).slice(0, 12)
        ),
      };
      if (mp.id) patch.activeMapId = clampString(mp.id, 128);
      if (mp.system) patch.system = ensureValidSystem(mp.system, room.system);
      const safeBg = sanitizeMapBackgroundUrl(mp.backgroundImageUrl);
      patch.backgroundImageUrl = safeBg ?? '';
      patch.backgroundFileName = clampString(mp.backgroundFileName, 160, '');
      if (mp.backgroundFileType === 'image' || mp.backgroundFileType === 'pdf') {
        patch.backgroundFileType = mp.backgroundFileType;
      }
      if (typeof mp.backgroundOpacity === 'number') {
        patch.backgroundOpacity = clampNumber(mp.backgroundOpacity, 0, 1, 0.85);
      }
      if (
        mp.backgroundFit === 'stretch' ||
        mp.backgroundFit === 'contain' ||
        mp.backgroundFit === 'cover'
      ) {
        patch.backgroundFit = mp.backgroundFit;
      }
      if (typeof mp.backgroundOffsetX === 'number') {
        patch.backgroundOffsetX = clampNumber(mp.backgroundOffsetX, -500, 500, 0);
      }
      if (typeof mp.backgroundOffsetY === 'number') {
        patch.backgroundOffsetY = clampNumber(mp.backgroundOffsetY, -500, 500, 0);
      }
      if (typeof mp.backgroundScale === 'number') {
        patch.backgroundScale = clampNumber(mp.backgroundScale, 0.1, 5, 1);
      }

      const nextDeck =
        Array.isArray(mp.stagedMonsters) && mp.stagedMonsters.length > 0
          ? mergeOnDeckLists(room.onDeckMonsters ?? [], mp.stagedMonsters)
          : undefined;
      return { roomPatch: patch, dmDeckMonsters: nextDeck };
    }

    case 'map:resize': {
      if (!isDm) return { deniedReason: 'Only the DM can resize the map.' };
      const gridCols = Math.round(clampNumber(payload.gridCols, 8, 36, room.gridCols));
      const gridRows = Math.round(clampNumber(payload.gridRows, 8, 30, room.gridRows));
      const nextTerrain: Record<string, TerrainType> = {};
      for (const [key, val] of Object.entries(room.terrain)) {
        const [cx, cy] = key.split(',').map(Number);
        if (cx >= 0 && cx < gridCols && cy >= 0 && cy < gridRows) {
          nextTerrain[key] = val;
        }
      }
      return {
        roomPatch: {
          gridCols,
          gridRows,
          terrain: nextTerrain,
          fog: sanitizeFogRecord(room.fog, gridCols, gridRows),
          tokens: stripUndefinedDeep(
            room.tokens.map((t) => ({
              ...t,
              x: Math.max(0, Math.min(gridCols - t.sizeSquares, t.x)),
              y: Math.max(0, Math.min(gridRows - t.sizeSquares, t.y)),
            }))
          ),
        },
      };
    }

    case 'combat:system-change': {
      if (!isDm) return { deniedReason: 'Only the DM can switch the room ruleset.' };
      const nextSys = ensureValidSystem(payload.system, room.system);
      return {
        roomPatch: {
          system: nextSys,
          tokens: stripUndefinedDeep(
            room.tokens.map((t) => ({
              ...t,
              system: nextSys,
              maxActions: nextSys === 'pf2e' ? 3 : 1,
              actionsRemaining: nextSys === 'pf2e' ? 3 : 1,
            }))
          ),
        },
      };
    }

    case 'combat:next-turn': {
      if (!isDm) return { deniedReason: 'Only the DM can advance initiative turns.' };
      const count = room.tokens.length;
      if (count === 0) return {};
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
        roomPatch: {
          round: nextRound,
          activeTurnIndex: nextIndex,
          tokens: stripUndefinedDeep(nextTokens),
        },
      };
    }

    case 'combat:roll-initiative': {
      if (!isDm) return { deniedReason: 'Only the DM can roll initiative for the encounter.' };
      const rolled = room.tokens
        .map((t) => {
          const d20 = Math.floor(Math.random() * 20) + 1;
          return {
            ...t,
            initiative: d20 + (t.initMod || 0),
            actionsRemaining: t.maxActions,
            bonusActionUsed: false,
            reactionUsed: false,
          };
        })
        .sort((a, b) => b.initiative - a.initiative || (b.initMod || 0) - (a.initMod || 0));
      const logEvt: CombatRollEvent = {
        id: `init-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actorName: 'Initiative Tracker',
        system: room.system,
        label: 'Encounter Initiative Rolled',
        formula: '1d20 + Init',
        rolls: rolled.map((t) => t.initiative),
        total: rolled[0]?.initiative ?? 0,
        details: rolled.map((t) => `${t.name}: ${t.initiative}`).join(' • '),
      };
      return {
        roomPatch: {
          round: 1,
          activeTurnIndex: 0,
          tokens: stripUndefinedDeep(rolled),
          rollLog: stripUndefinedDeep([logEvt, ...room.rollLog].slice(0, 40)),
        },
      };
    }

    case 'ondeck:upsert': {
      if (!isDm) return { deniedReason: 'Only the DM can manage staged monsters.' };
      const monster = payload.monster as StagedMonsterEntry | undefined;
      const delta = typeof payload.delta === 'number' ? payload.delta : 1;
      if (!monster?.monsterId) return {};
      const curr = room.onDeckMonsters ?? [];
      const next =
        delta < 0
          ? updateOnDeckQuantity(curr, monster.monsterId, delta)
          : addMonsterToOnDeck(curr, monster, delta);
      return { dmDeckMonsters: next };
    }

    case 'ondeck:remove': {
      if (!isDm) return { deniedReason: 'Only the DM can manage staged monsters.' };
      const monsterId = String(payload.monsterId || '');
      return {
        dmDeckMonsters: removeMonsterFromOnDeck(room.onDeckMonsters ?? [], monsterId),
      };
    }

    case 'ondeck:place': {
      if (!isDm) return { deniedReason: 'Only the DM can place staged monsters.' };
      const monster = payload.monster as StagedMonsterEntry | undefined;
      if (!monster?.monsterId) return {};
      const coords =
        typeof payload.x === 'number' && typeof payload.y === 'number'
          ? { x: payload.x, y: payload.y }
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
        roomPatch: {
          tokens: stripUndefinedDeep([...room.tokens, spawned].slice(0, 80)),
        },
        dmDeckMonsters: nextDeck,
      };
    }

    default:
      return { deniedReason: `Unknown combat event: ${eventType}` };
  }
}

export interface StarterWorkspaceBundle {
  characters: CharacterSheet[];
  campaigns: Campaign[];
  maps: PresetMapDefinition[];
  rooms: CombatRoomState[];
}

/**
 * Deterministic, UID-scoped starter workspace cloned from MythosForge's curated
 * seed data so every new user gets a private, conflict-free Cloud Firestore realm.
 */
export function buildStarterWorkspaceForUser(
  uid: string,
  displayName: string
): StarterWorkspaceBundle {
  const safePrefix = sanitizeFirestoreId(uid.slice(0, 10), 'u');
  const codeHash = uid
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 4)
    .padEnd(4, 'X');
  const safeDmName = clampString(displayName, 80, 'Dungeon Master');

  const campIdMap = new Map<string, string>();
  const roomIdMap = new Map<string, string>();
  const charIdMap = new Map<string, string>();

  const campaigns: Campaign[] = SEED_CAMPAIGNS.map((seed, idx) => {
    const newId = sanitizeFirestoreId(`camp-${safePrefix}-${idx + 1}`, 'camp');
    const newRoomId = sanitizeFirestoreId(`room-${safePrefix}-${idx + 1}`, 'room');
    campIdMap.set(seed.id, newId);
    roomIdMap.set(seed.roomId, newRoomId);
    return {
      ...seed,
      id: newId,
      dmUid: uid,
      dmName: safeDmName,
      roomId: newRoomId,
      inviteCode: generateInviteCode(seed.name, `${codeHash}${idx + 1}`),
      players: [],
      onDeckMonsters: seed.onDeckMonsters ? seed.onDeckMonsters.map((m) => ({ ...m })) : [],
    };
  });

  const characters: CharacterSheet[] = SEED_CHARACTERS.map((seed, idx) => {
    const newCharId = sanitizeFirestoreId(`char-${safePrefix}-${idx + 1}`, 'char');
    charIdMap.set(seed.id, newCharId);
    const matchingCamp =
      (seed.campaignId && campaigns.find((c) => c.id === campIdMap.get(seed.campaignId!))) ||
      campaigns.find((c) => c.system === seed.system) ||
      campaigns[0];

    const hydrated = hydrateCharacterSheet({
      ...seed,
      id: newCharId,
      ownerUid: uid,
      campaignId: matchingCamp?.id,
    });

    if (matchingCamp) {
      matchingCamp.players.push({
        id: `cp-${newCharId}`,
        userId: uid,
        playerName: safeDmName,
        characterId: newCharId,
        characterName: hydrated.name,
        joinedAt: new Date().toISOString().slice(0, 10),
      });
    }
    return hydrated;
  });

  const maps: PresetMapDefinition[] = PRESET_MAPS.map((seed, idx) => {
    const mappedCampId =
      (seed.campaignId && campIdMap.get(seed.campaignId)) || campaigns[0]?.id;
    return {
      ...seed,
      id: sanitizeFirestoreId(`map-${safePrefix}-${idx + 1}`, 'map'),
      ownerUid: uid,
      campaignId: mappedCampId,
      visibleToPlayers: seed.id !== 'map-crossroads-tavern',
      terrain: { ...seed.terrain },
      fog: seed.fog ? { ...seed.fog } : {},
    };
  });

  const rooms: CombatRoomState[] = campaigns.map((camp, idx) => {
    const base = createInitialRoomState(camp.roomId);
    const campMap = maps.find((m) => m.campaignId === camp.id) ?? maps[idx % maps.length];
    const mappedTokens = base.tokens.map((t) => {
      const remappedCharId = t.characterId ? charIdMap.get(t.characterId) : undefined;
      return {
        ...t,
        characterId: remappedCharId ?? t.characterId,
        ownerUid: t.kind === 'pc' ? uid : undefined,
        ownerName: t.kind === 'pc' ? safeDmName : t.ownerName,
        system: camp.system,
        maxActions: camp.system === 'pf2e' ? 3 : 1,
        actionsRemaining: camp.system === 'pf2e' ? 3 : 1,
      };
    });

    return {
      ...base,
      roomId: camp.roomId,
      ownerUid: uid,
      campaignId: camp.id,
      name: campMap?.name || camp.name,
      activeMapId: campMap?.id,
      playersCanViewMap: true,
      system: camp.system,
      gridCols: campMap?.gridCols ?? base.gridCols,
      gridRows: campMap?.gridRows ?? base.gridRows,
      terrain: campMap ? { ...campMap.terrain } : { ...base.terrain },
      fog: campMap?.fog ? { ...campMap.fog } : {},
      tokens: mappedTokens,
      connectedUsers: [],
      onDeckMonsters: camp.onDeckMonsters ?? [],
    };
  });

  return { characters, campaigns, maps, rooms };
}
