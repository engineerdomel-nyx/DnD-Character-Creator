import type {
  Campaign,
  CharacterInventoryItem,
  CharacterSheet,
  ConditionState,
  HomebrewEntry,
  SpellEntry,
  TacticalMap,
  WeaponEntry,
} from '../types/ttrpg';
import {
  clearCrashSafeEmergencyJournal,
  deduplicatePendingMutations,
  enqueueOfflineMutation,
  getOfflineScope,
  listOfflineConflicts,
  listOfflineMutations,
  readCrashSafeEmergencyJournal,
  removeOfflineConflict,
  removeOfflineMutation,
  saveOfflineConflict,
  type ConflictResolutionChoice,
  type FieldConflictSummary,
  type OfflineCollectionName,
  type OfflinePendingMutation,
  type OfflineSyncConflict,
} from './offlineDb';

// ============================================================================
// 1. Offline Data Availability Matrix
// ============================================================================

export type OfflineAccessTier =
  | 'offline-read-write'
  | 'offline-read-only'
  | 'online-only';

export interface OfflineDataCapability {
  id: string;
  label: string;
  tier: OfflineAccessTier;
  storage: string;
  notes: string;
}

export const OFFLINE_DATA_CAPABILITIES: readonly OfflineDataCapability[] = [
  {
    id: 'owned-characters',
    label: 'Owned Character Sheets & Progression',
    tier: 'offline-read-write',
    storage: 'IndexedDB Vault + Firestore Offline Cache',
    notes: 'Full offline editing with queued auto-push and 3-way conflict protection on reconnect.',
  },
  {
    id: 'custom-sheets',
    label: 'Custom Printable Character Sheets',
    tier: 'offline-read-write',
    storage: 'IndexedDB Vault + Firestore Sync',
    notes: 'Create, arrange, edit, and print custom layouts completely offline.',
  },
  {
    id: 'owned-campaigns-maps',
    label: 'Owned Campaigns, Maps & Encounter Prep',
    tier: 'offline-read-write',
    storage: 'IndexedDB Vault + 30-min / Close Auto-Save',
    notes: 'GM map editing, book progress, and staged monsters save locally and auto-sync online.',
  },
  {
    id: 'rules-compendium',
    label: 'Core Rules Archive (5e 2014/2024, PF1e, PF2e)',
    tier: 'offline-read-only',
    storage: 'Precached PWA App Shell',
    notes: 'Bundled spells, classes, species, feats, equipment, conditions, monsters, NPCs, and modules work in airplane mode.',
  },
  {
    id: 'shared-campaign-views',
    label: 'Joined Campaign Info & Shared Maps',
    tier: 'offline-read-only',
    storage: 'IndexedDB Snapshot',
    notes: 'Cached for table reference offline; players cannot push unauthorized GM changes.',
  },
  {
    id: 'live-multiplayer-combat',
    label: 'Live Multiplayer Dice, Fog & Presence',
    tier: 'online-only',
    storage: 'Authenticated WebSocket (/ws/combat)',
    notes: 'Server-authoritative cryptographic dice and fog-of-war redaction require connectivity.',
  },
  {
    id: 'sourcebook-pdfs-auth',
    label: 'Uploaded Sourcebook PDFs & Account Security',
    tier: 'online-only',
    storage: 'Authenticated API (/api/sourcebooks) & Firebase Auth',
    notes: 'Private PDFs and auth actions are excluded from shared Service Worker caches for account isolation.',
  },
] as const;

// ============================================================================
// 2. Authorization Verification for Reconnecting Offline Edits
// ============================================================================

export interface OfflineSyncActor {
  uid: string;
  emailVerified: boolean;
  displayName?: string;
}

export interface OfflineRemoteRecord {
  exists: boolean;
  data?: unknown;
  ownerUid?: string;
  dmUid?: string;
  authorUid?: string;
  sharedWithDmUids?: string[];
  memberUids?: string[];
  lastModifiedByRole?: 'GM' | 'Player';
}

export interface OfflineAuthorizationResult {
  allowed: boolean;
  effectiveRole: 'GM' | 'Player';
  code?:
    | 'UNAUTHENTICATED'
    | 'EMAIL_UNVERIFIED'
    | 'SCOPE_MISMATCH'
    | 'CHARACTER_OWNERSHIP_REQUIRED'
    | 'DM_ACCESS_REVOKED'
    | 'UNAUTHORIZED_DM_FIELD'
    | 'CAMPAIGN_DM_REQUIRED'
    | 'MAP_OWNERSHIP_REQUIRED'
    | 'HOMEBREW_AUTHOR_REQUIRED';
  reason?: string;
}

/**
 * Strictly matches `firestore.rules` Tier 2 DM combat sync fields on `characters/{id}`.
 */
export const DM_ALLOWED_CHARACTER_FIELDS = new Set<string>([
  'hp',
  'conditions',
  'weapons',
  'inventory',
  'goldPieces',
  'heroPoints',
  'experiencePoints',
]);

const IGNORED_DIFF_KEYS = new Set<string>([
  'updatedAt',
  'createdAt',
  'sharedWithDmUids',
  'memberUids',
]);

export function stableSerialize(value: unknown): string {
  if (value === null || value === undefined) return 'null';
  if (typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) {
    return `[${value.map((v) => stableSerialize(v)).join(',')}]`;
  }
  const obj = value as Record<string, unknown>;
  const keys = Object.keys(obj)
    .filter((k) => obj[k] !== undefined && !IGNORED_DIFF_KEYS.has(k))
    .sort();
  return `{${keys
    .map((k) => `${JSON.stringify(k)}:${stableSerialize(obj[k])}`)
    .join(',')}}`;
}

export function stableDeepEqual(a: unknown, b: unknown): boolean {
  return stableSerialize(a) === stableSerialize(b);
}

function getChangedKeys(
  before: Record<string, unknown> | null | undefined,
  after: Record<string, unknown> | null | undefined
): string[] {
  const prev = before ?? {};
  const next = after ?? {};
  const allKeys = new Set([...Object.keys(prev), ...Object.keys(next)]);
  const changed: string[] = [];
  for (const key of allKeys) {
    if (IGNORED_DIFF_KEYS.has(key)) continue;
    if (!stableDeepEqual(prev[key], next[key])) {
      changed.push(key);
    }
  }
  return changed;
}

/**
 * Verifies whether a queued offline mutation is still authorized against live
 * identity, campaign membership, and document ownership before replaying it.
 */
export function authorizeOfflineMutation(
  mutation: OfflinePendingMutation,
  actor: OfflineSyncActor | null,
  remote: OfflineRemoteRecord | null,
  liveCampaigns: Campaign[] = []
): OfflineAuthorizationResult {
  if (!actor || !actor.uid.trim()) {
    return {
      allowed: false,
      effectiveRole: 'Player',
      code: 'UNAUTHENTICATED',
      reason: 'Sign in is required before queued offline edits can sync.',
    };
  }

  if (!actor.emailVerified) {
    return {
      allowed: false,
      effectiveRole: 'Player',
      code: 'EMAIL_UNVERIFIED',
      reason: 'Verify your email address before syncing queued offline edits.',
    };
  }

  const expectedScope = getOfflineScope(actor.uid);
  if (
    mutation.scope !== expectedScope ||
    (mutation.actorUid && mutation.actorUid !== actor.uid)
  ) {
    return {
      allowed: false,
      effectiveRole: 'Player',
      code: 'SCOPE_MISMATCH',
      reason:
        'Blocked offline edit queued under a different account to protect account isolation.',
    };
  }

  const payloadObj =
    mutation.payload && typeof mutation.payload === 'object'
      ? (mutation.payload as Record<string, unknown>)
      : {};
  const remoteObj =
    remote?.exists && remote.data && typeof remote.data === 'object'
      ? (remote.data as Record<string, unknown>)
      : null;

  if (mutation.collection === 'characters') {
    if (!remote?.exists || !remoteObj) {
      if (mutation.operation === 'delete') {
        return { allowed: true, effectiveRole: 'Player' };
      }
      const proposedOwner =
        typeof payloadObj.ownerUid === 'string' && payloadObj.ownerUid.trim()
          ? payloadObj.ownerUid.trim()
          : actor.uid;
      if (proposedOwner !== actor.uid) {
        return {
          allowed: false,
          effectiveRole: 'Player',
          code: 'CHARACTER_OWNERSHIP_REQUIRED',
          reason: 'Cannot create an offline character owned by another account.',
        };
      }
      return { allowed: true, effectiveRole: 'Player' };
    }

    const liveOwnerUid = String(remote.ownerUid ?? remoteObj.ownerUid ?? '');
    if (liveOwnerUid === actor.uid) {
      if (
        mutation.operation === 'upsert' &&
        typeof payloadObj.ownerUid === 'string' &&
        payloadObj.ownerUid &&
        payloadObj.ownerUid !== actor.uid
      ) {
        return {
          allowed: false,
          effectiveRole: 'Player',
          code: 'CHARACTER_OWNERSHIP_REQUIRED',
          reason: 'Offline edits cannot reassign character ownership.',
        };
      }
      return { allowed: true, effectiveRole: 'Player' };
    }

    // Non-owner can NEVER delete another user's character
    if (mutation.operation === 'delete') {
      return {
        allowed: false,
        effectiveRole: 'Player',
        code: 'CHARACTER_OWNERSHIP_REQUIRED',
        reason: 'Only the character owner can delete this character.',
      };
    }

    // Check Tier-2 DM authorization via live sharedWithDmUids AND active campaign membership
    const liveSharedDms = Array.isArray(remote.sharedWithDmUids)
      ? remote.sharedWithDmUids
      : Array.isArray(remoteObj.sharedWithDmUids)
        ? (remoteObj.sharedWithDmUids as string[])
        : [];
    const charCampaignId =
      typeof remoteObj.campaignId === 'string'
        ? remoteObj.campaignId
        : mutation.campaignId;
    const isActiveCampaignDm = Boolean(
      charCampaignId &&
        liveCampaigns.some(
          (c) => c.id === charCampaignId && c.dmUid === actor.uid
        )
    );
    const hasLiveDmShare = liveSharedDms.includes(actor.uid);

    if (!hasLiveDmShare && !isActiveCampaignDm) {
      return {
        allowed: false,
        effectiveRole: 'Player',
        code:
          mutation.actorRole === 'GM'
            ? 'DM_ACCESS_REVOKED'
            : 'CHARACTER_OWNERSHIP_REQUIRED',
        reason:
          mutation.actorRole === 'GM'
            ? 'DM access to this player character was revoked while offline.'
            : 'You do not have permission to edit this character sheet.',
      };
    }

    // Enforce DM allowed field boundary
    const baseline =
      mutation.baseSnapshot && typeof mutation.baseSnapshot === 'object'
        ? (mutation.baseSnapshot as Record<string, unknown>)
        : remoteObj;
    const changedFields = getChangedKeys(baseline, payloadObj);
    const disallowed = changedFields.filter(
      (f) => !DM_ALLOWED_CHARACTER_FIELDS.has(f)
    );
    if (disallowed.length > 0) {
      return {
        allowed: false,
        effectiveRole: 'GM',
        code: 'UNAUTHORIZED_DM_FIELD',
        reason: `Campaign DMs cannot modify restricted character fields offline (${disallowed.join(', ')}).`,
      };
    }

    return { allowed: true, effectiveRole: 'GM' };
  }

  if (mutation.collection === 'campaigns') {
    if (!remote?.exists || !remoteObj) {
      const proposedDm =
        typeof payloadObj.dmUid === 'string' && payloadObj.dmUid.trim()
          ? payloadObj.dmUid.trim()
          : actor.uid;
      if (proposedDm !== actor.uid) {
        return {
          allowed: false,
          effectiveRole: 'Player',
          code: 'CAMPAIGN_DM_REQUIRED',
          reason: 'Only the verified Dungeon Master can create or manage this campaign.',
        };
      }
      return { allowed: true, effectiveRole: 'GM' };
    }

    const liveDmUid = String(remote.dmUid ?? remoteObj.dmUid ?? '');
    if (liveDmUid !== actor.uid) {
      return {
        allowed: false,
        effectiveRole: 'Player',
        code: 'CAMPAIGN_DM_REQUIRED',
        reason: 'Only the campaign Dungeon Master can sync campaign edits.',
      };
    }
    return { allowed: true, effectiveRole: 'GM' };
  }

  if (mutation.collection === 'maps') {
    if (!remote?.exists || !remoteObj) {
      const proposedOwner =
        typeof payloadObj.ownerUid === 'string' && payloadObj.ownerUid.trim()
          ? payloadObj.ownerUid.trim()
          : actor.uid;
      if (proposedOwner !== actor.uid) {
        return {
          allowed: false,
          effectiveRole: 'Player',
          code: 'MAP_OWNERSHIP_REQUIRED',
          reason: 'Only the map owner can save this tactical map.',
        };
      }
      return { allowed: true, effectiveRole: 'GM' };
    }
    const liveOwner = String(remote.ownerUid ?? remoteObj.ownerUid ?? '');
    if (liveOwner !== actor.uid) {
      return {
        allowed: false,
        effectiveRole: 'Player',
        code: 'MAP_OWNERSHIP_REQUIRED',
        reason: 'Only the map owner can modify or delete this tactical map.',
      };
    }
    return { allowed: true, effectiveRole: 'GM' };
  }

  if (mutation.collection === 'homebrew') {
    if (!remote?.exists || !remoteObj) {
      return { allowed: true, effectiveRole: 'Player' };
    }
    const liveAuthor = String(remote.authorUid ?? remoteObj.authorUid ?? '');
    if (liveAuthor !== actor.uid) {
      return {
        allowed: false,
        effectiveRole: 'Player',
        code: 'HOMEBREW_AUTHOR_REQUIRED',
        reason: 'Only the homebrew creator can modify or delete this entry.',
      };
    }
    return { allowed: true, effectiveRole: 'Player' };
  }

  // customSheets are already strictly scoped to users/{actor.uid}/customSheets
  return { allowed: true, effectiveRole: 'Player' };
}

// ============================================================================
// 3. 3-Way Conflict Detection & GM-Default Merge Policy
// ============================================================================

const FIELD_LABELS: Record<string, string> = {
  name: 'Name',
  level: 'Level',
  hp: 'Hit Points',
  armor: 'Armor Class',
  conditions: 'Conditions',
  goldPieces: 'Gold Pieces',
  heroPoints: 'Hero / Inspiration Points',
  inventory: 'Inventory & Equipment',
  weapons: 'Weapons',
  spells: 'Spells',
  spellSlots: 'Spell Slots',
  skills: 'Skills',
  saves: 'Saving Throws',
  abilities: 'Ability Scores',
  features: 'Features & Traits',
  notes: 'Notes & Backstory',
  biographical: 'Biography',
  terrain: 'Map Terrain',
  fog: 'Fog of War',
  stagedMonsters: 'Staged Monsters',
  visibleToPlayers: 'Player Visibility',
  moduleBooks: 'Adventure Volumes',
  onDeckMonsters: 'On-Deck Monsters',
  status: 'Campaign Status',
  description: 'Description',
  blocks: 'Sheet Layout Blocks',
};

const ADDITIVE_LIST_FIELDS = new Set<string>([
  'inventory',
  'weapons',
  'spells',
  'conditions',
  'stagedMonsters',
  'onDeckMonsters',
]);

function getItemKey(item: unknown): string {
  if (!item || typeof item !== 'object') return stableSerialize(item);
  const rec = item as Record<string, unknown>;
  if (typeof rec.id === 'string' && rec.id.trim()) return `id:${rec.id}`;
  if (typeof rec.monsterId === 'string' && rec.monsterId.trim()) {
    return `mon:${rec.monsterId}`;
  }
  if (typeof rec.name === 'string' && rec.name.trim()) {
    return `name:${rec.name.trim().toLowerCase()}`;
  }
  return stableSerialize(item);
}

function getItemDisplayName(item: unknown): string {
  if (!item || typeof item !== 'object') return String(item ?? 'Item');
  const rec = item as Record<string, unknown>;
  if (typeof rec.name === 'string' && rec.name.trim()) {
    const qty = typeof rec.quantity === 'number' && rec.quantity > 1 ? ` ×${rec.quantity}` : '';
    const val = typeof rec.value === 'number' ? ` ${rec.value}` : '';
    return `${rec.name.trim()}${qty}${val}`;
  }
  return 'Updated Entry';
}

function summarizeFieldValue(field: string, value: unknown): string {
  if (value === undefined || value === null) return 'Empty';
  if (field === 'hp' && typeof value === 'object') {
    const hp = value as CharacterSheet['hp'];
    return `${hp.current}/${hp.max}${hp.temp ? ` (+${hp.temp} temp)` : ''} HP`;
  }
  if (field === 'goldPieces' && typeof value === 'number') {
    return `${value} gp`;
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return 'None (0 items)';
    const names = value.slice(0, 3).map(getItemDisplayName);
    return value.length > 3
      ? `${names.join(', ')} (+${value.length - 3} more)`
      : names.join(', ');
  }
  if (typeof value === 'string') {
    return value.length > 60 ? `${value.slice(0, 57)}…` : value || '(blank)';
  }
  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }
  if (field === 'terrain' || field === 'fog') {
    return `${Object.keys(value as Record<string, unknown>).length} tiles`;
  }
  return 'Modified';
}

function mergeAdditiveList(
  baseList: unknown[],
  remoteList: unknown[],
  localList: unknown[],
  gmIsRemote: boolean
): {
  merged: unknown[];
  gmAdded: string[];
  playerAdded: string[];
  canMerge: boolean;
} {
  const baseKeys = new Set(baseList.map(getItemKey));
  const remoteMap = new Map<string, unknown>();
  const localMap = new Map<string, unknown>();
  for (const item of remoteList) remoteMap.set(getItemKey(item), item);
  for (const item of localList) localMap.set(getItemKey(item), item);

  const remoteAddedItems = remoteList.filter((i) => !baseKeys.has(getItemKey(i)));
  const localAddedItems = localList.filter((i) => !baseKeys.has(getItemKey(i)));

  const gmAdded = (gmIsRemote ? remoteAddedItems : localAddedItems).map(
    getItemDisplayName
  );
  const playerAdded = (gmIsRemote ? localAddedItems : remoteAddedItems).map(
    getItemDisplayName
  );

  // Build union preserving remote/GM ordering first, then appending distinct local additions
  const mergedMap = new Map<string, unknown>();
  const primaryList = gmIsRemote ? remoteList : localList;
  const secondaryList = gmIsRemote ? localList : remoteList;

  for (const item of primaryList) {
    mergedMap.set(getItemKey(item), item);
  }
  for (const item of secondaryList) {
    const key = getItemKey(item);
    if (!mergedMap.has(key)) {
      // Only re-add if it was newly added (not deleted intentionally by primary)
      if (!baseKeys.has(key)) {
        mergedMap.set(key, item);
      }
    }
  }

  return {
    merged: Array.from(mergedMap.values()),
    gmAdded,
    playerAdded,
    canMerge: remoteAddedItems.length > 0 || localAddedItems.length > 0,
  };
}

export type ConflictDetectionResult =
  | { kind: 'noop' }
  | { kind: 'auto-push'; payload: unknown; reason: 'no-remote-change' | 'new-record' }
  | { kind: 'auto-merge'; payload: unknown; mergedFields: string[] }
  | { kind: 'conflict'; conflict: OfflineSyncConflict };

function getEntityLabel(
  collection: OfflineCollectionName,
  entityId: string,
  localObj: Record<string, unknown>,
  remoteObj: Record<string, unknown> | null
): string {
  const name =
    (typeof remoteObj?.name === 'string' && remoteObj.name) ||
    (typeof localObj.name === 'string' && localObj.name) ||
    (typeof remoteObj?.title === 'string' && remoteObj.title) ||
    (typeof localObj.title === 'string' && localObj.title) ||
    entityId;
  const prefix: Record<OfflineCollectionName, string> = {
    characters: 'Character',
    campaigns: 'Campaign',
    maps: 'Tactical Map',
    homebrew: 'Homebrew',
    customSheets: 'Custom Sheet',
  };
  return `${prefix[collection]}: ${name}`;
}

/**
 * Pure 3-way conflict detector implementing MythosForge's conflict policy:
 * - No remote changes -> auto-push immediately (no prompt).
 * - Disjoint field edits -> 3-way auto-merge & auto-push (no prompt).
 * - Overlapping field edits (e.g., DM and Player both add an item to a character sheet)
 *   -> surface conflict defaulting to the GM update while offering selection between
 *      GM update (default), Keep Both/Merge, or Local offline edit.
 */
export function detectOfflineConflict(
  mutation: OfflinePendingMutation,
  remote: OfflineRemoteRecord | null,
  effectiveRole: 'GM' | 'Player',
  actorUid: string
): ConflictDetectionResult {
  if (mutation.operation === 'delete') {
    if (!remote?.exists) return { kind: 'noop' };
    return { kind: 'auto-push', payload: mutation.payload, reason: 'no-remote-change' };
  }

  const localObj =
    mutation.payload && typeof mutation.payload === 'object'
      ? (mutation.payload as Record<string, unknown>)
      : {};

  if (!remote?.exists || !remote.data || typeof remote.data !== 'object') {
    return { kind: 'auto-push', payload: mutation.payload, reason: 'new-record' };
  }

  const remoteObj = remote.data as Record<string, unknown>;
  if (stableDeepEqual(localObj, remoteObj)) {
    return { kind: 'noop' };
  }

  const baseObj =
    mutation.baseSnapshot && typeof mutation.baseSnapshot === 'object'
      ? (mutation.baseSnapshot as Record<string, unknown>)
      : null;

  // Fast path: remote hasn't moved since offline edits started -> auto-push!
  if (baseObj && stableDeepEqual(baseObj, remoteObj)) {
    return { kind: 'auto-push', payload: localObj, reason: 'no-remote-change' };
  }

  // Local didn't actually change relative to base -> nothing to push
  if (baseObj && stableDeepEqual(baseObj, localObj)) {
    return { kind: 'noop' };
  }

  // Determine which side represents GM authority when a conflict involves a DM and Player
  const isCharacterDmConflict =
    mutation.collection === 'characters' &&
    ((effectiveRole === 'Player' &&
      (remote.lastModifiedByRole === 'GM' ||
        (Array.isArray(remote.sharedWithDmUids) &&
          remote.sharedWithDmUids.length > 0))) ||
      effectiveRole === 'GM');

  // If the offline editor is a Player and remote changed, GM is treated as remote (default).
  // If the offline editor IS the GM and remote changed (by Player), GM is local (default).
  const gmIsRemote = effectiveRole === 'Player';

  const allKeys = new Set([
    ...Object.keys(baseObj ?? {}),
    ...Object.keys(remoteObj),
    ...Object.keys(localObj),
  ]);

  const mergedObj: Record<string, unknown> = { ...remoteObj };
  const gmBaseObj: Record<string, unknown> = gmIsRemote
    ? { ...remoteObj }
    : { ...localObj };
  const fieldConflicts: FieldConflictSummary[] = [];
  const autoMergedFields: string[] = [];
  let anyMergeableConflict = false;

  for (const key of allKeys) {
    if (IGNORED_DIFF_KEYS.has(key)) continue;

    const baseVal = baseObj ? baseObj[key] : undefined;
    const remoteVal = remoteObj[key];
    const localVal = localObj[key];

    const localChanged = baseObj ? !stableDeepEqual(baseVal, localVal) : !stableDeepEqual(remoteVal, localVal);
    const remoteChanged = baseObj ? !stableDeepEqual(baseVal, remoteVal) : true;

    if (!localChanged && !remoteChanged) continue;

    if (localChanged && !remoteChanged) {
      mergedObj[key] = localVal;
      gmBaseObj[key] = localVal;
      autoMergedFields.push(key);
      continue;
    }

    if (!localChanged && remoteChanged) {
      mergedObj[key] = remoteVal;
      gmBaseObj[key] = remoteVal;
      continue;
    }

    // Both changed — check if both converged to the same value
    if (stableDeepEqual(localVal, remoteVal)) {
      mergedObj[key] = remoteVal;
      gmBaseObj[key] = remoteVal;
      continue;
    }

    // True field-level conflict!
    const label = FIELD_LABELS[key] ?? key;

    if (
      ADDITIVE_LIST_FIELDS.has(key) &&
      Array.isArray(remoteVal) &&
      Array.isArray(localVal)
    ) {
      const baseList = Array.isArray(baseVal) ? baseVal : [];
      const listMerge = mergeAdditiveList(
        baseList,
        remoteVal,
        localVal,
        gmIsRemote
      );
      mergedObj[key] = listMerge.merged;
      gmBaseObj[key] = gmIsRemote ? remoteVal : localVal;
      if (listMerge.canMerge) anyMergeableConflict = true;

      const remoteAddedDesc =
        gmIsRemote && listMerge.gmAdded.length > 0
          ? `Added: ${listMerge.gmAdded.join(', ')}`
          : !gmIsRemote && listMerge.playerAdded.length > 0
            ? `Added: ${listMerge.playerAdded.join(', ')}`
            : summarizeFieldValue(key, remoteVal);

      const localAddedDesc =
        gmIsRemote && listMerge.playerAdded.length > 0
          ? `Added: ${listMerge.playerAdded.join(', ')}`
          : !gmIsRemote && listMerge.gmAdded.length > 0
            ? `Added: ${listMerge.gmAdded.join(', ')}`
            : summarizeFieldValue(key, localVal);

      fieldConflicts.push({
        field: key,
        label,
        localSummary: localAddedDesc,
        remoteSummary: remoteAddedDesc,
        gmAddedItems: listMerge.gmAdded.length > 0 ? listMerge.gmAdded : undefined,
        playerAddedItems:
          listMerge.playerAdded.length > 0 ? listMerge.playerAdded : undefined,
        canMergeAdditions: listMerge.canMerge,
      });
    } else {
      // Non-list scalar/object conflict: GM side wins in gmBaseObj & mergedObj fallback
      gmBaseObj[key] = gmIsRemote ? remoteVal : localVal;
      mergedObj[key] = gmIsRemote ? remoteVal : localVal;
      fieldConflicts.push({
        field: key,
        label,
        localSummary: summarizeFieldValue(key, localVal),
        remoteSummary: summarizeFieldValue(key, remoteVal),
        canMergeAdditions: false,
      });
    }
  }

  if (fieldConflicts.length === 0) {
    return {
      kind: 'auto-merge',
      payload: mergedObj,
      mergedFields: autoMergedFields,
    };
  }

  // Only allow `'merge'` button when at least one list conflict has additive items
  // OR when there are non-conflicting fields that merged cleanly alongside additive lists
  const allConflictsAreMergeableLists = fieldConflicts.every(
    (fc) => fc.canMergeAdditions
  );

  const conflict: OfflineSyncConflict = {
    id: `conflict::${mutation.id}`,
    scope: mutation.scope,
    mutationId: mutation.id,
    collection: mutation.collection,
    entityId: mutation.entityId,
    entityLabel: getEntityLabel(
      mutation.collection,
      mutation.entityId,
      localObj,
      remoteObj
    ),
    detectedAt: Date.now(),
    defaultStrategy: 'gm',
    gmIsRemote: isCharacterDmConflict ? gmIsRemote : true,
    canMerge: anyMergeableConflict && allConflictsAreMergeableLists,
    fieldConflicts,
    baseSnapshot: baseObj ?? undefined,
    localPayload: localObj,
    remotePayload: remoteObj,
    mergedPayload:
      anyMergeableConflict && allConflictsAreMergeableLists
        ? mergedObj
        : undefined,
    gmPayload: gmBaseObj,
    actorUid,
    actorRole: effectiveRole,
  };

  return { kind: 'conflict', conflict };
}

/**
 * Applies the user's selected conflict resolution strategy (`'gm'`, `'merge'`, or `'local'`).
 * Defaults to `'gm'` (GM update wins) if no explicit choice is provided.
 */
export function resolveConflictPayload(
  conflict: OfflineSyncConflict,
  choice: ConflictResolutionChoice = conflict.defaultStrategy
): { payload: unknown; shouldPushToRemote: boolean } {
  if (choice === 'merge' && conflict.canMerge && conflict.mergedPayload) {
    return { payload: conflict.mergedPayload, shouldPushToRemote: true };
  }
  if (choice === 'local') {
    return { payload: conflict.localPayload, shouldPushToRemote: true };
  }
  // Default: 'gm'
  const gmPayload = conflict.gmPayload;
  const shouldPush = !stableDeepEqual(gmPayload, conflict.remotePayload);
  return { payload: gmPayload, shouldPushToRemote: shouldPush };
}

// ============================================================================
// 4. Offline Queue Replay & Crash Recovery Orchestrator
// ============================================================================

export interface OfflineSyncAdapter {
  fetchRemote: (
    collection: OfflineCollectionName,
    entityId: string
  ) => Promise<OfflineRemoteRecord | null>;
  pushUpsert: (
    collection: OfflineCollectionName,
    entityId: string,
    payload: unknown,
    mutation: OfflinePendingMutation
  ) => Promise<void>;
  pushDelete: (
    collection: OfflineCollectionName,
    entityId: string,
    mutation: OfflinePendingMutation
  ) => Promise<void>;
}

export interface RejectedOfflineEdit {
  mutationId: string;
  collection: OfflineCollectionName;
  entityId: string;
  code: string;
  reason: string;
}

export interface OfflineReplaySummary {
  pushedCount: number;
  autoMergedCount: number;
  noopCount: number;
  conflicts: OfflineSyncConflict[];
  rejected: RejectedOfflineEdit[];
  deferredCount: number;
}

function isPermissionDeniedError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
  return (
    msg.includes('permission-denied') ||
    msg.includes('missing or insufficient permissions') ||
    msg.includes('unauthorized') ||
    msg.includes('forbidden')
  );
}

function isTransientNetworkError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
  return (
    msg.includes('unavailable') ||
    msg.includes('network') ||
    msg.includes('offline') ||
    msg.includes('failed to fetch') ||
    msg.includes('timeout')
  );
}

/**
 * Restores any unsynchronized offline mutations saved into the synchronous crash-recovery
 * journal before an abrupt tab close/crash back into the IndexedDB pending queue.
 */
export async function recoverCrashJournalIntoQueue(
  scope: string
): Promise<number> {
  const journal = readCrashSafeEmergencyJournal(scope);
  if (!journal || !Array.isArray(journal.pendingMutations) || journal.pendingMutations.length === 0) {
    return 0;
  }
  let recovered = 0;
  for (const m of journal.pendingMutations) {
    if (m.scope !== scope) continue;
    await enqueueOfflineMutation({
      scope: m.scope,
      collection: m.collection,
      entityId: m.entityId,
      operation: m.operation,
      payload: m.payload,
      baseSnapshot: m.baseSnapshot,
      actorUid: m.actorUid,
      actorRole: m.actorRole,
      expectedOwnerUid: m.expectedOwnerUid,
      campaignId: m.campaignId,
      retryCount: m.retryCount,
      status: 'queued',
    });
    recovered += 1;
  }
  clearCrashSafeEmergencyJournal(scope);
  return recovered;
}

/**
 * Replays queued offline edits in chronological order upon reconnection:
 * 1. Verifies live authentication, scope, ownership, and DM permissions.
 * 2. Auto-pushes non-conflicting and cleanly auto-merged 3-way edits.
 * 3. Persists true conflicts in IndexedDB with GM-default selection for user review.
 * 4. Rejects unauthorized offline edits cleanly without corrupting server data.
 * 5. Preserves remaining edits safely in IndexedDB if connectivity drops mid-sync.
 */
export async function replayOfflineQueue(params: {
  scope: string;
  actor: OfflineSyncActor | null;
  liveCampaigns: Campaign[];
  adapter: OfflineSyncAdapter;
  isOnline?: boolean;
}): Promise<OfflineReplaySummary> {
  const { scope, actor, liveCampaigns, adapter, isOnline = true } = params;
  const summary: OfflineReplaySummary = {
    pushedCount: 0,
    autoMergedCount: 0,
    noopCount: 0,
    conflicts: await listOfflineConflicts(scope),
    rejected: [],
    deferredCount: 0,
  };

  if (!isOnline) {
    const queued = await listOfflineMutations(scope);
    summary.deferredCount = queued.length;
    return summary;
  }

  const rawQueue = await listOfflineMutations(scope);
  const queue = deduplicatePendingMutations(rawQueue);
  const existingConflictIds = new Set(summary.conflicts.map((c) => c.mutationId));

  for (let i = 0; i < queue.length; i++) {
    const mutation = queue[i];
    if (existingConflictIds.has(mutation.id)) {
      continue;
    }

    let remote: OfflineRemoteRecord | null = null;
    try {
      remote = await adapter.fetchRemote(mutation.collection, mutation.entityId);
    } catch (err) {
      if (isPermissionDeniedError(err)) {
        summary.rejected.push({
          mutationId: mutation.id,
          collection: mutation.collection,
          entityId: mutation.entityId,
          code: 'PERMISSION_DENIED',
          reason:
            'Server denied access to this record upon reconnect. Unauthorized offline edit was discarded.',
        });
        await removeOfflineMutation(mutation.id);
        continue;
      }
      if (isTransientNetworkError(err)) {
        summary.deferredCount += queue.length - i;
        break;
      }
      summary.deferredCount += 1;
      continue;
    }

    const authCheck = authorizeOfflineMutation(
      mutation,
      actor,
      remote,
      liveCampaigns
    );
    if (!authCheck.allowed) {
      summary.rejected.push({
        mutationId: mutation.id,
        collection: mutation.collection,
        entityId: mutation.entityId,
        code: authCheck.code ?? 'UNAUTHORIZED',
        reason:
          authCheck.reason ??
          'Offline edit was rejected because you no longer have permission to modify this record.',
      });
      await removeOfflineMutation(mutation.id);
      continue;
    }

    const detection = detectOfflineConflict(
      mutation,
      remote,
      authCheck.effectiveRole,
      actor!.uid
    );

    if (detection.kind === 'noop') {
      summary.noopCount += 1;
      await removeOfflineMutation(mutation.id);
      continue;
    }

    if (detection.kind === 'conflict') {
      await saveOfflineConflict(detection.conflict);
      summary.conflicts.push(detection.conflict);
      existingConflictIds.add(mutation.id);
      continue;
    }

    // Auto-push or clean 3-way auto-merge
    try {
      if (mutation.operation === 'delete') {
        await adapter.pushDelete(mutation.collection, mutation.entityId, mutation);
      } else {
        await adapter.pushUpsert(
          mutation.collection,
          mutation.entityId,
          detection.payload,
          mutation
        );
      }
      if (detection.kind === 'auto-merge') {
        summary.autoMergedCount += 1;
      } else {
        summary.pushedCount += 1;
      }
      await removeOfflineMutation(mutation.id);
      await removeOfflineConflict(`conflict::${mutation.id}`);
    } catch (err) {
      if (isPermissionDeniedError(err)) {
        summary.rejected.push({
          mutationId: mutation.id,
          collection: mutation.collection,
          entityId: mutation.entityId,
          code: 'SERVER_PERMISSION_DENIED',
          reason:
            'Cloud security rules rejected this offline edit because permissions changed.',
        });
        await removeOfflineMutation(mutation.id);
        continue;
      }
      if (isTransientNetworkError(err)) {
        summary.deferredCount += queue.length - i;
        break;
      }
      summary.deferredCount += 1;
    }
  }

  return summary;
}

// Re-export type helpers for ergonomic consumer imports
export type {
  CharacterInventoryItem,
  ConditionState,
  HomebrewEntry,
  SpellEntry,
  TacticalMap,
  WeaponEntry,
};
