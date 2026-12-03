import type {
  Campaign,
  CharacterSheet,
  CombatRoomState,
  HomebrewEntry,
  TacticalMap,
} from '../types/ttrpg';
import type { CustomCharacterSheetTemplate } from '../utils/customSheetBlocks';

export const OFFLINE_DB_NAME = 'mythosforge-offline-v1';
export const OFFLINE_DB_VERSION = 2;

export const OFFLINE_STORES = {
  WORKSPACE_SNAPSHOTS: 'workspaceSnapshots',
  CUSTOM_SHEETS: 'customSheets',
  PENDING_MUTATIONS: 'pendingMutations',
  CONFLICTS: 'conflicts',
  SESSION_CHECKPOINTS: 'sessionCheckpoints',
} as const;

export type OfflineCollectionName =
  | 'characters'
  | 'campaigns'
  | 'maps'
  | 'homebrew'
  | 'customSheets';

export interface OfflineWorkspaceSnapshot {
  scope: string;
  updatedAt: number;
  characters: CharacterSheet[];
  campaigns: Campaign[];
  maps: TacticalMap[];
  homebrew: HomebrewEntry[];
  activeCombatRoom?: CombatRoomState | null;
}

export interface OfflineCustomSheetsRecord {
  scope: string;
  updatedAt: number;
  sheets: CustomCharacterSheetTemplate[];
}

export type OfflineMutationStatus =
  | 'queued'
  | 'syncing'
  | 'conflict'
  | 'rejected';

export interface OfflinePendingMutation {
  id: string;
  scope: string;
  collection: OfflineCollectionName;
  entityId: string;
  operation: 'upsert' | 'delete';
  payload?: unknown;
  /** Snapshot of the entity before offline edits began, used for 3-way conflict detection. */
  baseSnapshot?: unknown;
  actorUid?: string;
  actorRole?: 'GM' | 'Player';
  expectedOwnerUid?: string;
  campaignId?: string;
  retryCount?: number;
  lastError?: string;
  status?: OfflineMutationStatus;
  createdAt: number;
  updatedAt: number;
}

export interface FieldConflictSummary {
  field: string;
  label: string;
  localSummary: string;
  remoteSummary: string;
  gmAddedItems?: string[];
  playerAddedItems?: string[];
  canMergeAdditions?: boolean;
}

export type ConflictResolutionChoice = 'gm' | 'merge' | 'local';

export interface OfflineSyncConflict {
  id: string;
  scope: string;
  mutationId: string;
  collection: OfflineCollectionName;
  entityId: string;
  entityLabel: string;
  detectedAt: number;
  defaultStrategy: ConflictResolutionChoice;
  gmIsRemote: boolean;
  canMerge: boolean;
  fieldConflicts: FieldConflictSummary[];
  baseSnapshot?: unknown;
  localPayload: unknown;
  remotePayload: unknown;
  mergedPayload?: unknown;
  gmPayload: unknown;
  actorUid: string;
  actorRole: 'GM' | 'Player';
}

export interface OfflineCampaignCheckpoint {
  id: string;
  scope: string;
  campaignId: string;
  campaignName: string;
  roomId?: string;
  savedAt: number;
  reason: 'interval-30m' | 'campaign-close' | 'manual' | 'crash-guard';
  syncedToCloud: boolean;
  roomSnapshot?: CombatRoomState | null;
}

export interface OfflineVaultSummary {
  storageBackend: 'indexeddb' | 'memory-fallback';
  scope: string;
  charactersCount: number;
  campaignsCount: number;
  mapsCount: number;
  homebrewCount: number;
  customSheetsCount: number;
  pendingMutationsCount: number;
  unresolvedConflictsCount?: number;
  lastSavedAt: number | null;
  lastCampaignAutoSaveAt?: number | null;
}

// Memory fallback for SSR, restricted private-browsing windows, and Node unit tests.
const memoryWorkspaceSnapshots = new Map<string, OfflineWorkspaceSnapshot>();
const memoryCustomSheets = new Map<string, OfflineCustomSheetsRecord>();
const memoryPendingMutations = new Map<string, OfflinePendingMutation>();
const memoryConflicts = new Map<string, OfflineSyncConflict>();
const memoryCheckpoints = new Map<string, OfflineCampaignCheckpoint>();

let openDbPromise: Promise<IDBDatabase> | null = null;

export function getOfflineScope(uid?: string | null): string {
  const clean = (uid ?? '').trim();
  return clean ? `user:${clean}` : 'guest';
}

export function isIndexedDbAvailable(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.indexedDB !== 'undefined' &&
    window.indexedDB !== null
  );
}

/**
 * Pure helper: collapses duplicate queued mutations targeting the same
 * `(scope, collection, entityId)` so offline edits replay cleanly in chronological order,
 * while preserving the earliest `baseSnapshot` captured prior to the first offline edit.
 */
export function deduplicatePendingMutations(
  mutations: OfflinePendingMutation[]
): OfflinePendingMutation[] {
  const byKey = new Map<string, OfflinePendingMutation>();
  for (const mutation of mutations) {
    const key = `${mutation.scope}::${mutation.collection}::${mutation.entityId}`;
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, { ...mutation });
    } else if (mutation.updatedAt >= existing.updatedAt) {
      byKey.set(key, {
        ...mutation,
        baseSnapshot:
          existing.baseSnapshot !== undefined
            ? existing.baseSnapshot
            : mutation.baseSnapshot,
        createdAt: Math.min(existing.createdAt, mutation.createdAt),
      });
    } else if (
      existing.baseSnapshot === undefined &&
      mutation.baseSnapshot !== undefined
    ) {
      byKey.set(key, {
        ...existing,
        baseSnapshot: mutation.baseSnapshot,
        createdAt: Math.min(existing.createdAt, mutation.createdAt),
      });
    }
  }
  return Array.from(byKey.values()).sort((a, b) => a.updatedAt - b.updatedAt);
}

/**
 * Pure helper: merges a cached offline snapshot with fresh remote data by entity id,
 * preferring newer/remote entries while preserving offline-only records not yet synced.
 */
export function mergeOfflineWorkspaceSnapshot(
  remote: OfflineWorkspaceSnapshot | null,
  local: OfflineWorkspaceSnapshot | null
): OfflineWorkspaceSnapshot | null {
  if (!remote && !local) return null;
  if (!remote) return local;
  if (!local) return remote;

  const mergeById = <T extends { id: string }>(
    remoteList: T[],
    localList: T[],
    preferLocal: boolean
  ): T[] => {
    const map = new Map<string, T>();
    const first = preferLocal ? remoteList : localList;
    const second = preferLocal ? localList : remoteList;
    for (const item of first) {
      if (item?.id) map.set(item.id, item);
    }
    for (const item of second) {
      if (item?.id) map.set(item.id, item);
    }
    return Array.from(map.values());
  };

  const preferLocal = local.updatedAt > remote.updatedAt;
  return {
    scope: remote.scope || local.scope,
    updatedAt: Math.max(remote.updatedAt, local.updatedAt),
    characters: mergeById(remote.characters, local.characters, preferLocal),
    campaigns: mergeById(remote.campaigns, local.campaigns, preferLocal),
    maps: mergeById(remote.maps, local.maps, preferLocal),
    homebrew: mergeById(remote.homebrew, local.homebrew, preferLocal),
    activeCombatRoom: preferLocal
      ? local.activeCombatRoom ?? remote.activeCombatRoom
      : remote.activeCombatRoom ?? local.activeCombatRoom,
  };
}

export function summarizeOfflineVault(
  snapshot: OfflineWorkspaceSnapshot | null,
  customSheetsRecord: OfflineCustomSheetsRecord | null,
  pendingMutationsCount: number,
  storageBackend: 'indexeddb' | 'memory-fallback',
  scope: string,
  unresolvedConflictsCount = 0,
  lastCampaignAutoSaveAt: number | null = null
): OfflineVaultSummary {
  const times = [
    snapshot?.updatedAt ?? 0,
    customSheetsRecord?.updatedAt ?? 0,
    lastCampaignAutoSaveAt ?? 0,
  ].filter((t) => t > 0);
  return {
    storageBackend,
    scope,
    charactersCount: snapshot?.characters.length ?? 0,
    campaignsCount: snapshot?.campaigns.length ?? 0,
    mapsCount: snapshot?.maps.length ?? 0,
    homebrewCount: snapshot?.homebrew.length ?? 0,
    customSheetsCount: customSheetsRecord?.sheets.length ?? 0,
    pendingMutationsCount: Math.max(0, pendingMutationsCount),
    unresolvedConflictsCount: Math.max(0, unresolvedConflictsCount),
    lastSavedAt: times.length > 0 ? Math.max(...times) : null,
    lastCampaignAutoSaveAt,
  };
}

function openOfflineDb(): Promise<IDBDatabase> {
  if (!isIndexedDbAvailable()) {
    return Promise.reject(new Error('IndexedDB is unavailable in this runtime.'));
  }
  if (openDbPromise) return openDbPromise;

  openDbPromise = new Promise<IDBDatabase>((resolve, reject) => {
    try {
      const request = window.indexedDB.open(OFFLINE_DB_NAME, OFFLINE_DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(OFFLINE_STORES.WORKSPACE_SNAPSHOTS)) {
          db.createObjectStore(OFFLINE_STORES.WORKSPACE_SNAPSHOTS, {
            keyPath: 'scope',
          });
        }
        if (!db.objectStoreNames.contains(OFFLINE_STORES.CUSTOM_SHEETS)) {
          db.createObjectStore(OFFLINE_STORES.CUSTOM_SHEETS, {
            keyPath: 'scope',
          });
        }
        if (!db.objectStoreNames.contains(OFFLINE_STORES.PENDING_MUTATIONS)) {
          const store = db.createObjectStore(OFFLINE_STORES.PENDING_MUTATIONS, {
            keyPath: 'id',
          });
          store.createIndex('scope', 'scope', { unique: false });
        }
        if (!db.objectStoreNames.contains(OFFLINE_STORES.CONFLICTS)) {
          const conflictStore = db.createObjectStore(OFFLINE_STORES.CONFLICTS, {
            keyPath: 'id',
          });
          conflictStore.createIndex('scope', 'scope', { unique: false });
        }
        if (!db.objectStoreNames.contains(OFFLINE_STORES.SESSION_CHECKPOINTS)) {
          const cpStore = db.createObjectStore(OFFLINE_STORES.SESSION_CHECKPOINTS, {
            keyPath: 'id',
          });
          cpStore.createIndex('scope', 'scope', { unique: false });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => {
        openDbPromise = null;
        reject(request.error ?? new Error('Failed to open MythosForge IndexedDB.'));
      };
    } catch (err) {
      openDbPromise = null;
      reject(err);
    }
  });

  return openDbPromise;
}

function runIdbRequest<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('IndexedDB request failed.'));
  });
}

function waitForTransaction(tx: IDBTransaction): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () =>
      reject(tx.error ?? new Error('IndexedDB transaction failed.'));
    tx.onabort = () =>
      reject(tx.error ?? new Error('IndexedDB transaction aborted.'));
  });
}

export async function saveOfflineWorkspaceSnapshot(
  snapshot: OfflineWorkspaceSnapshot
): Promise<boolean> {
  memoryWorkspaceSnapshots.set(snapshot.scope, snapshot);
  if (!isIndexedDbAvailable()) return false;

  try {
    const db = await openOfflineDb();
    const tx = db.transaction(OFFLINE_STORES.WORKSPACE_SNAPSHOTS, 'readwrite');
    tx.objectStore(OFFLINE_STORES.WORKSPACE_SNAPSHOTS).put(snapshot);
    await waitForTransaction(tx);
    return true;
  } catch {
    return false;
  }
}

export async function loadOfflineWorkspaceSnapshot(
  scope: string
): Promise<OfflineWorkspaceSnapshot | null> {
  if (!isIndexedDbAvailable()) {
    return memoryWorkspaceSnapshots.get(scope) ?? null;
  }

  try {
    const db = await openOfflineDb();
    const tx = db.transaction(OFFLINE_STORES.WORKSPACE_SNAPSHOTS, 'readonly');
    const result = await runIdbRequest<OfflineWorkspaceSnapshot | undefined>(
      tx.objectStore(OFFLINE_STORES.WORKSPACE_SNAPSHOTS).get(scope)
    );
    return result ?? memoryWorkspaceSnapshots.get(scope) ?? null;
  } catch {
    return memoryWorkspaceSnapshots.get(scope) ?? null;
  }
}

export async function saveOfflineCustomSheets(
  scope: string,
  sheets: CustomCharacterSheetTemplate[]
): Promise<boolean> {
  const record: OfflineCustomSheetsRecord = {
    scope,
    updatedAt: Date.now(),
    sheets,
  };
  memoryCustomSheets.set(scope, record);
  if (!isIndexedDbAvailable()) return false;

  try {
    const db = await openOfflineDb();
    const tx = db.transaction(OFFLINE_STORES.CUSTOM_SHEETS, 'readwrite');
    tx.objectStore(OFFLINE_STORES.CUSTOM_SHEETS).put(record);
    await waitForTransaction(tx);
    return true;
  } catch {
    return false;
  }
}

export async function loadOfflineCustomSheets(
  scope: string
): Promise<OfflineCustomSheetsRecord | null> {
  if (!isIndexedDbAvailable()) {
    return memoryCustomSheets.get(scope) ?? null;
  }

  try {
    const db = await openOfflineDb();
    const tx = db.transaction(OFFLINE_STORES.CUSTOM_SHEETS, 'readonly');
    const result = await runIdbRequest<OfflineCustomSheetsRecord | undefined>(
      tx.objectStore(OFFLINE_STORES.CUSTOM_SHEETS).get(scope)
    );
    return result ?? memoryCustomSheets.get(scope) ?? null;
  } catch {
    return memoryCustomSheets.get(scope) ?? null;
  }
}

export async function enqueueOfflineMutation(
  mutation: Omit<OfflinePendingMutation, 'id' | 'createdAt' | 'updatedAt'>
): Promise<OfflinePendingMutation> {
  const now = Date.now();
  const id = `${mutation.scope}::${mutation.collection}::${mutation.entityId}`;

  // Preserve the earliest baseSnapshot if this entity already has an unsynced offline edit
  let prior: OfflinePendingMutation | undefined = memoryPendingMutations.get(id);
  if (!prior && isIndexedDbAvailable()) {
    try {
      const db = await openOfflineDb();
      const tx = db.transaction(OFFLINE_STORES.PENDING_MUTATIONS, 'readonly');
      prior = await runIdbRequest<OfflinePendingMutation | undefined>(
        tx.objectStore(OFFLINE_STORES.PENDING_MUTATIONS).get(id)
      );
    } catch {
      // Ignore read errors and fall back to current mutation baseSnapshot
    }
  }

  const record: OfflinePendingMutation = {
    ...mutation,
    id,
    baseSnapshot:
      prior?.baseSnapshot !== undefined ? prior.baseSnapshot : mutation.baseSnapshot,
    status: mutation.status ?? 'queued',
    retryCount: mutation.retryCount ?? prior?.retryCount ?? 0,
    createdAt: prior ? prior.createdAt : now,
    updatedAt: now,
  };
  memoryPendingMutations.set(id, record);

  if (isIndexedDbAvailable()) {
    try {
      const db = await openOfflineDb();
      const tx = db.transaction(OFFLINE_STORES.PENDING_MUTATIONS, 'readwrite');
      tx.objectStore(OFFLINE_STORES.PENDING_MUTATIONS).put(record);
      await waitForTransaction(tx);
    } catch {
      // Fallback already persisted in memoryPendingMutations
    }
  }
  return record;
}

export async function listOfflineMutations(
  scope: string
): Promise<OfflinePendingMutation[]> {
  if (!isIndexedDbAvailable()) {
    return deduplicatePendingMutations(
      Array.from(memoryPendingMutations.values()).filter((m) => m.scope === scope)
    );
  }

  try {
    const db = await openOfflineDb();
    const tx = db.transaction(OFFLINE_STORES.PENDING_MUTATIONS, 'readonly');
    const store = tx.objectStore(OFFLINE_STORES.PENDING_MUTATIONS);
    const all = await runIdbRequest<OfflinePendingMutation[]>(store.getAll());
    return deduplicatePendingMutations(all.filter((m) => m.scope === scope));
  } catch {
    return deduplicatePendingMutations(
      Array.from(memoryPendingMutations.values()).filter((m) => m.scope === scope)
    );
  }
}

export async function removeOfflineMutation(id: string): Promise<void> {
  memoryPendingMutations.delete(id);
  if (!isIndexedDbAvailable()) return;

  try {
    const db = await openOfflineDb();
    const tx = db.transaction(OFFLINE_STORES.PENDING_MUTATIONS, 'readwrite');
    tx.objectStore(OFFLINE_STORES.PENDING_MUTATIONS).delete(id);
    await waitForTransaction(tx);
  } catch {
    // Ignore cleanup errors when IndexedDB is unavailable
  }
}

export async function clearOfflineMutations(scope: string): Promise<void> {
  for (const [key, value] of memoryPendingMutations.entries()) {
    if (value.scope === scope) {
      memoryPendingMutations.delete(key);
    }
  }
  if (!isIndexedDbAvailable()) return;

  try {
    const existing = await listOfflineMutations(scope);
    if (existing.length === 0) return;
    const db = await openOfflineDb();
    const tx = db.transaction(OFFLINE_STORES.PENDING_MUTATIONS, 'readwrite');
    const store = tx.objectStore(OFFLINE_STORES.PENDING_MUTATIONS);
    for (const item of existing) {
      store.delete(item.id);
    }
    await waitForTransaction(tx);
  } catch {
    // Ignore cleanup errors when IndexedDB is unavailable
  }
}

export async function saveOfflineConflict(
  conflict: OfflineSyncConflict
): Promise<void> {
  memoryConflicts.set(conflict.id, conflict);
  if (!isIndexedDbAvailable()) return;
  try {
    const db = await openOfflineDb();
    const tx = db.transaction(OFFLINE_STORES.CONFLICTS, 'readwrite');
    tx.objectStore(OFFLINE_STORES.CONFLICTS).put(conflict);
    await waitForTransaction(tx);
  } catch {
    // Fallback persisted in memoryConflicts
  }
}

export async function listOfflineConflicts(
  scope: string
): Promise<OfflineSyncConflict[]> {
  if (!isIndexedDbAvailable()) {
    return Array.from(memoryConflicts.values())
      .filter((c) => c.scope === scope)
      .sort((a, b) => a.detectedAt - b.detectedAt);
  }
  try {
    const db = await openOfflineDb();
    const tx = db.transaction(OFFLINE_STORES.CONFLICTS, 'readonly');
    const all = await runIdbRequest<OfflineSyncConflict[]>(
      tx.objectStore(OFFLINE_STORES.CONFLICTS).getAll()
    );
    return all
      .filter((c) => c.scope === scope)
      .sort((a, b) => a.detectedAt - b.detectedAt);
  } catch {
    return Array.from(memoryConflicts.values())
      .filter((c) => c.scope === scope)
      .sort((a, b) => a.detectedAt - b.detectedAt);
  }
}

export async function removeOfflineConflict(id: string): Promise<void> {
  memoryConflicts.delete(id);
  if (!isIndexedDbAvailable()) return;
  try {
    const db = await openOfflineDb();
    const tx = db.transaction(OFFLINE_STORES.CONFLICTS, 'readwrite');
    tx.objectStore(OFFLINE_STORES.CONFLICTS).delete(id);
    await waitForTransaction(tx);
  } catch {
    // Ignore cleanup errors
  }
}

export async function clearOfflineConflicts(scope: string): Promise<void> {
  for (const [key, value] of memoryConflicts.entries()) {
    if (value.scope === scope) memoryConflicts.delete(key);
  }
  if (!isIndexedDbAvailable()) return;
  try {
    const existing = await listOfflineConflicts(scope);
    if (existing.length === 0) return;
    const db = await openOfflineDb();
    const tx = db.transaction(OFFLINE_STORES.CONFLICTS, 'readwrite');
    const store = tx.objectStore(OFFLINE_STORES.CONFLICTS);
    for (const item of existing) store.delete(item.id);
    await waitForTransaction(tx);
  } catch {
    // Ignore cleanup errors
  }
}

export async function saveCampaignCheckpoint(
  checkpoint: OfflineCampaignCheckpoint
): Promise<boolean> {
  memoryCheckpoints.set(checkpoint.id, checkpoint);
  if (!isIndexedDbAvailable()) return false;
  try {
    const db = await openOfflineDb();
    const tx = db.transaction(OFFLINE_STORES.SESSION_CHECKPOINTS, 'readwrite');
    tx.objectStore(OFFLINE_STORES.SESSION_CHECKPOINTS).put(checkpoint);
    await waitForTransaction(tx);
    return true;
  } catch {
    return false;
  }
}

export async function listCampaignCheckpoints(
  scope: string
): Promise<OfflineCampaignCheckpoint[]> {
  if (!isIndexedDbAvailable()) {
    return Array.from(memoryCheckpoints.values())
      .filter((c) => c.scope === scope)
      .sort((a, b) => b.savedAt - a.savedAt);
  }
  try {
    const db = await openOfflineDb();
    const tx = db.transaction(OFFLINE_STORES.SESSION_CHECKPOINTS, 'readonly');
    const all = await runIdbRequest<OfflineCampaignCheckpoint[]>(
      tx.objectStore(OFFLINE_STORES.SESSION_CHECKPOINTS).getAll()
    );
    return all
      .filter((c) => c.scope === scope)
      .sort((a, b) => b.savedAt - a.savedAt);
  } catch {
    return Array.from(memoryCheckpoints.values())
      .filter((c) => c.scope === scope)
      .sort((a, b) => b.savedAt - a.savedAt);
  }
}

const CRASH_JOURNAL_PREFIX = 'mythosforge_crash_journal_v1:';

export interface CrashRecoveryJournal {
  scope: string;
  savedAt: number;
  pendingMutations: OfflinePendingMutation[];
  campaignCheckpoint?: OfflineCampaignCheckpoint | null;
}

/**
 * Synchronous crash/tab-close emergency backup so unsynchronized offline edits and
 * campaign-close checkpoints survive abrupt browser termination when async IndexedDB
 * transactions may be cut short. Never stores auth tokens or credentials.
 */
export function writeCrashSafeEmergencyJournal(
  journal: CrashRecoveryJournal
): boolean {
  if (typeof window === 'undefined' || !window.localStorage) return false;
  try {
    const serialized = JSON.stringify(journal);
    // Guard against exceeding localStorage quota (~2MB safety cap)
    if (serialized.length > 2 * 1024 * 1024) return false;
    window.localStorage.setItem(
      `${CRASH_JOURNAL_PREFIX}${journal.scope}`,
      serialized
    );
    return true;
  } catch {
    return false;
  }
}

export function readCrashSafeEmergencyJournal(
  scope: string
): CrashRecoveryJournal | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const raw = window.localStorage.getItem(`${CRASH_JOURNAL_PREFIX}${scope}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CrashRecoveryJournal;
    if (!parsed || parsed.scope !== scope) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearCrashSafeEmergencyJournal(scope: string): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.removeItem(`${CRASH_JOURNAL_PREFIX}${scope}`);
  } catch {
    // ignore storage errors
  }
}

export async function getOfflineVaultSummary(
  scope: string
): Promise<OfflineVaultSummary> {
  const [snapshot, customSheetsRecord, pending, conflicts, checkpoints] =
    await Promise.all([
      loadOfflineWorkspaceSnapshot(scope),
      loadOfflineCustomSheets(scope),
      listOfflineMutations(scope),
      listOfflineConflicts(scope),
      listCampaignCheckpoints(scope),
    ]);
  const lastCampaignAutoSaveAt =
    checkpoints.length > 0 ? checkpoints[0].savedAt : null;
  return summarizeOfflineVault(
    snapshot,
    customSheetsRecord,
    pending.length,
    isIndexedDbAvailable() ? 'indexeddb' : 'memory-fallback',
    scope,
    conflicts.length,
    lastCampaignAutoSaveAt
  );
}

/**
 * Clears in-memory fallback stores (used by deterministic unit tests).
 */
export function resetMemoryOfflineStore(): void {
  memoryWorkspaceSnapshots.clear();
  memoryCustomSheets.clear();
  memoryPendingMutations.clear();
  memoryConflicts.clear();
  memoryCheckpoints.clear();
}
