import { useCallback, useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { doc, getDoc, getDocFromServer } from 'firebase/firestore';
import { db } from '../firebase';
import { hydrateCharacterSheet } from '../engine/editionSkills';
import {
  CAMPAIGN_AUTOSAVE_INTERVAL_MS,
  CampaignAutoSaveController,
  type ActiveCampaignInstance,
  type CampaignAutoSaveReason,
} from '../services/campaignAutosave';
import {
  deleteCampaignInFirestore,
  deleteCharacterInFirestore,
  deleteMapInFirestore,
  saveCharacterInFirestore,
  updateCampaignOnDeckInFirestore,
  updateMapInFirestore,
} from '../services/firestoreStore';
import {
  deleteUserCustomSheet,
  saveUserCustomSheet,
} from '../services/firestoreSync';
import {
  enqueueOfflineMutation,
  getOfflineScope,
  getOfflineVaultSummary,
  listOfflineConflicts,
  listOfflineMutations,
  removeOfflineConflict,
  removeOfflineMutation,
  writeCrashSafeEmergencyJournal,
  type ConflictResolutionChoice,
  type OfflineCollectionName,
  type OfflinePendingMutation,
  type OfflineSyncConflict,
  type OfflineVaultSummary,
} from '../services/offlineDb';
import {
  recoverCrashJournalIntoQueue,
  replayOfflineQueue,
  resolveConflictPayload,
  type OfflineRemoteRecord,
  type OfflineSyncAdapter,
} from '../services/offlineSyncEngine';
import type {
  Campaign,
  CharacterSheet,
  CombatRoomState,
  TacticalMap,
} from '../types/ttrpg';
import type { CustomCharacterSheetTemplate } from '../utils/customSheetBlocks';

interface UseOfflineSyncManagerParams {
  user: User | null;
  isSignedIn: boolean;
  emailVerified: boolean;
  isOnline: boolean;
  campaigns: Campaign[];
  selectedCampaign?: Campaign;
  activeCombatRoom: CombatRoomState | null;
  flushGmRoomCheckpoint: () => Promise<boolean>;
  onEntitySynced?: (
    collection: OfflineCollectionName,
    entityId: string,
    payload: unknown
  ) => void;
  onNotice?: (message: string) => void;
  onVaultSummaryChange?: (summary: OfflineVaultSummary) => void;
}

export function useOfflineSyncManager({
  user,
  isSignedIn,
  emailVerified,
  isOnline,
  campaigns,
  selectedCampaign,
  activeCombatRoom,
  flushGmRoomCheckpoint,
  onEntitySynced,
  onNotice,
  onVaultSummaryChange,
}: UseOfflineSyncManagerParams) {
  const scope = getOfflineScope(isSignedIn ? user?.uid : null);
  const [pendingMutations, setPendingMutations] = useState<
    OfflinePendingMutation[]
  >([]);
  const [conflicts, setConflicts] = useState<OfflineSyncConflict[]>([]);
  const [conflictModalOpen, setConflictModalOpen] = useState(false);
  const [resolvingConflictId, setResolvingConflictId] = useState<string | null>(
    null
  );
  const [isSyncing, setIsSyncing] = useState(false);
  const [rejectedNotices, setRejectedNotices] = useState<string[]>([]);
  const [lastCampaignAutoSaveAt, setLastCampaignAutoSaveAt] = useState<
    number | null
  >(null);

  const syncingRef = useRef(false);
  const prevOnlineRef = useRef(isOnline);
  const prevActiveCampaignRef = useRef<ActiveCampaignInstance | null>(null);
  const latestCampaignsRef = useRef(campaigns);
  const latestRoomRef = useRef(activeCombatRoom);
  const latestPendingRef = useRef(pendingMutations);
  const flushGmRef = useRef(flushGmRoomCheckpoint);
  const onNoticeRef = useRef(onNotice);
  const onEntitySyncedRef = useRef(onEntitySynced);
  const onVaultSummaryChangeRef = useRef(onVaultSummaryChange);

  useEffect(() => {
    latestCampaignsRef.current = campaigns;
  }, [campaigns]);
  useEffect(() => {
    latestRoomRef.current = activeCombatRoom;
  }, [activeCombatRoom]);
  useEffect(() => {
    latestPendingRef.current = pendingMutations;
  }, [pendingMutations]);
  useEffect(() => {
    flushGmRef.current = flushGmRoomCheckpoint;
  }, [flushGmRoomCheckpoint]);
  useEffect(() => {
    onNoticeRef.current = onNotice;
  }, [onNotice]);
  useEffect(() => {
    onEntitySyncedRef.current = onEntitySynced;
  }, [onEntitySynced]);
  useEffect(() => {
    onVaultSummaryChangeRef.current = onVaultSummaryChange;
  }, [onVaultSummaryChange]);

  const refreshVaultState = useCallback(async (targetScope: string) => {
    const [muts, confs, summary] = await Promise.all([
      listOfflineMutations(targetScope),
      listOfflineConflicts(targetScope),
      getOfflineVaultSummary(targetScope),
    ]);
    setPendingMutations(muts);
    setConflicts(confs);
    if (summary.lastCampaignAutoSaveAt) {
      setLastCampaignAutoSaveAt(summary.lastCampaignAutoSaveAt);
    }
    onVaultSummaryChangeRef.current?.(summary);
    return { muts, confs, summary };
  }, []);

  const buildFirestoreAdapter = useCallback(
    (currentUser: User): OfflineSyncAdapter => {
      const uid = currentUser.uid;
      return {
        async fetchRemote(
          collectionName: OfflineCollectionName,
          entityId: string
        ): Promise<OfflineRemoteRecord | null> {
          const ref =
            collectionName === 'customSheets'
              ? doc(db, 'users', uid, 'customSheets', entityId)
              : doc(db, collectionName, entityId);
          // Read directly from server when online so 3-way conflict detection uses
          // true remote state instead of stale Firestore offline cache.
          let snap;
          try {
            snap = await getDocFromServer(ref);
          } catch {
            snap = await getDoc(ref);
          }
          if (!snap.exists()) {
            return { exists: false };
          }
          const data = snap.data();
          return {
            exists: true,
            data:
              collectionName === 'characters'
                ? hydrateCharacterSheet(data as CharacterSheet)
                : data,
            ownerUid:
              typeof data.ownerUid === 'string' ? data.ownerUid : undefined,
            dmUid: typeof data.dmUid === 'string' ? data.dmUid : undefined,
            authorUid:
              typeof data.authorUid === 'string' ? data.authorUid : undefined,
            sharedWithDmUids: Array.isArray(data.sharedWithDmUids)
              ? (data.sharedWithDmUids as string[])
              : undefined,
            memberUids: Array.isArray(data.memberUids)
              ? (data.memberUids as string[])
              : undefined,
          };
        },
        async pushUpsert(collectionName, entityId, payload) {
          if (collectionName === 'characters') {
            const char = hydrateCharacterSheet(payload as CharacterSheet);
            const camp = char.campaignId
              ? latestCampaignsRef.current.find((c) => c.id === char.campaignId)
              : undefined;
            const sharedWithDmUids =
              camp?.dmUid && camp.dmUid !== uid ? [camp.dmUid] : undefined;
            await saveCharacterInFirestore(uid, char, sharedWithDmUids);
            onEntitySyncedRef.current?.('characters', entityId, char);
            return;
          }
          if (collectionName === 'maps') {
            const mp = payload as TacticalMap & { ownerUid?: string };
            const camp = mp.campaignId
              ? latestCampaignsRef.current.find((c) => c.id === mp.campaignId)
              : undefined;
            const members = camp
              ? camp.players
                  .map((p) => p.userId)
                  .filter((u): u is string => Boolean(u))
              : [];
            await updateMapInFirestore(uid, entityId, mp, mp, members);
            onEntitySyncedRef.current?.('maps', entityId, mp);
            return;
          }
          if (collectionName === 'campaigns') {
            const camp = payload as Campaign;
            if (Array.isArray(camp.onDeckMonsters)) {
              await updateCampaignOnDeckInFirestore(
                uid,
                camp,
                camp.onDeckMonsters
              );
            }
            onEntitySyncedRef.current?.('campaigns', entityId, camp);
            return;
          }
          if (collectionName === 'customSheets') {
            await saveUserCustomSheet(
              uid,
              payload as CustomCharacterSheetTemplate
            );
            onEntitySyncedRef.current?.('customSheets', entityId, payload);
          }
        },
        async pushDelete(collectionName, entityId, mutation) {
          if (collectionName === 'characters') {
            await deleteCharacterInFirestore(entityId);
            return;
          }
          if (collectionName === 'maps') {
            await deleteMapInFirestore(entityId);
            return;
          }
          if (collectionName === 'campaigns' && mutation.payload) {
            await deleteCampaignInFirestore(mutation.payload as Campaign);
            return;
          }
          if (collectionName === 'customSheets') {
            await deleteUserCustomSheet(uid, entityId);
          }
        },
      };
    },
    []
  );

  const runSyncNow = useCallback(async () => {
    if (!isOnline || !isSignedIn || !user || syncingRef.current) return;
    syncingRef.current = true;
    setIsSyncing(true);
    try {
      await recoverCrashJournalIntoQueue(scope);
      const adapter = buildFirestoreAdapter(user);
      const result = await replayOfflineQueue({
        scope,
        actor: {
          uid: user.uid,
          emailVerified,
          displayName: user.displayName ?? undefined,
        },
        liveCampaigns: latestCampaignsRef.current,
        adapter,
        isOnline,
      });

      await refreshVaultState(scope);

      if (result.rejected.length > 0) {
        setRejectedNotices((prev) => [
          ...result.rejected.map((r) => r.reason),
          ...prev,
        ].slice(0, 5));
      }

      if (result.conflicts.length > 0) {
        setConflictModalOpen(true);
        onNoticeRef.current?.(
          `${result.conflicts.length} conflicting offline ${
            result.conflicts.length === 1 ? 'update needs' : 'updates need'
          } your selection (GM update is selected by default).`
        );
      } else if (result.pushedCount + result.autoMergedCount > 0) {
        const total = result.pushedCount + result.autoMergedCount;
        onNoticeRef.current?.(
          `Synced ${total} queued offline ${total === 1 ? 'edit' : 'edits'} to Cloud Firestore.`
        );
      }
    } finally {
      syncingRef.current = false;
      setIsSyncing(false);
    }
  }, [
    isOnline,
    isSignedIn,
    user,
    emailVerified,
    scope,
    buildFirestoreAdapter,
    refreshVaultState,
  ]);

  const queueOfflineEdit = useCallback(
    async (params: {
      collection: OfflineCollectionName;
      entityId: string;
      operation: 'upsert' | 'delete';
      payload?: unknown;
      baseSnapshot?: unknown;
      actorRole?: 'GM' | 'Player';
      expectedOwnerUid?: string;
      campaignId?: string;
    }) => {
      if (!isSignedIn || !user) return;
      const queued = await enqueueOfflineMutation({
        scope,
        collection: params.collection,
        entityId: params.entityId,
        operation: params.operation,
        payload: params.payload,
        baseSnapshot: params.baseSnapshot,
        actorUid: user.uid,
        actorRole: params.actorRole ?? 'Player',
        expectedOwnerUid: params.expectedOwnerUid,
        campaignId: params.campaignId,
        status: 'queued',
      });
      const updatedQueue = [
        ...latestPendingRef.current.filter((m) => m.id !== queued.id),
        queued,
      ];
      writeCrashSafeEmergencyJournal({
        scope,
        savedAt: Date.now(),
        pendingMutations: updatedQueue,
      });
      await refreshVaultState(scope);
    },
    [isSignedIn, user, scope, refreshVaultState]
  );

  const resolveConflict = useCallback(
    async (
      conflict: OfflineSyncConflict,
      choice: ConflictResolutionChoice
    ) => {
      if (!isSignedIn || !user) return;
      setResolvingConflictId(conflict.id);
      try {
        const { payload, shouldPushToRemote } = resolveConflictPayload(
          conflict,
          choice
        );
        if (shouldPushToRemote) {
          const adapter = buildFirestoreAdapter(user);
          await adapter.pushUpsert(
            conflict.collection,
            conflict.entityId,
            payload,
            {
              id: conflict.mutationId,
              scope: conflict.scope,
              collection: conflict.collection,
              entityId: conflict.entityId,
              operation: 'upsert',
              payload,
              actorUid: user.uid,
              actorRole: conflict.actorRole,
              createdAt: conflict.detectedAt,
              updatedAt: Date.now(),
            }
          );
        } else {
          onEntitySyncedRef.current?.(
            conflict.collection,
            conflict.entityId,
            payload
          );
        }

        await removeOfflineConflict(conflict.id);
        await removeOfflineMutation(conflict.mutationId);
        const { confs } = await refreshVaultState(scope);
        if (confs.length === 0) {
          setConflictModalOpen(false);
        }
        const label =
          choice === 'gm'
            ? 'GM update'
            : choice === 'merge'
              ? 'combined GM + Player additions'
              : 'your offline edit';
        onNoticeRef.current?.(
          `Resolved sync conflict for ${conflict.entityLabel} using ${label}.`
        );
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Unable to apply conflict resolution right now.';
        setRejectedNotices((prev) => [msg, ...prev].slice(0, 5));
      } finally {
        setResolvingConflictId(null);
      }
    },
    [isSignedIn, user, scope, buildFirestoreAdapter, refreshVaultState]
  );

  // Hydrate persisted queue, conflicts & recover crash journal on scope/sign-in change
  useEffect(() => {
    let active = true;
    void (async () => {
      await recoverCrashJournalIntoQueue(scope);
      if (!active) return;
      const { muts, confs } = await refreshVaultState(scope);
      if (!active) return;
      if (confs.length > 0) {
        setConflictModalOpen(true);
      }
      if (isOnline && isSignedIn && user && emailVerified && muts.length > 0) {
        void runSyncNow();
      }
    })();
    return () => {
      active = false;
    };
  }, [scope, isSignedIn, emailVerified]);

  // Automatically replay queued offline edits when connectivity returns
  useEffect(() => {
    const wasOffline = !prevOnlineRef.current;
    prevOnlineRef.current = isOnline;
    if (wasOffline && isOnline && isSignedIn && user && emailVerified) {
      void runSyncNow();
    }
  }, [isOnline, isSignedIn, user, emailVerified, runSyncNow]);

  // 30-Minute Periodic Campaign Auto-Save + Immediate Auto-Save on Campaign Close
  const autoSaveControllerRef = useRef<CampaignAutoSaveController | null>(null);

  const getCurrentCampaignInstance = useCallback((): ActiveCampaignInstance | null => {
    if (!isSignedIn || !user || !emailVerified || !selectedCampaign) {
      return null;
    }
    return {
      scope,
      campaignId: selectedCampaign.id,
      campaignName: selectedCampaign.name,
      roomId: selectedCampaign.roomId,
      isGm: selectedCampaign.dmUid === user.uid,
    };
  }, [isSignedIn, user, emailVerified, selectedCampaign, scope]);

  useEffect(() => {
    const controller = new CampaignAutoSaveController({
      intervalMs: CAMPAIGN_AUTOSAVE_INTERVAL_MS,
      getActiveCampaign: () => prevActiveCampaignRef.current,
      getRoomSnapshot: () => latestRoomRef.current,
      getPendingMutations: () => latestPendingRef.current,
      persistToCloud: async () => {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          return false;
        }
        return flushGmRef.current();
      },
      onSaved: (res) => {
        setLastCampaignAutoSaveAt(res.savedAt);
        if (res.reason === 'interval-30m') {
          onNoticeRef.current?.(
            `Campaign auto-saved (30-minute checkpoint)${res.syncedToCloud ? ' to cloud & offline vault.' : ' to offline vault.'}`
          );
        } else if (res.reason === 'manual') {
          onNoticeRef.current?.(
            `Campaign progress saved${res.syncedToCloud ? ' to cloud & offline vault.' : ' locally (will sync online).'}`
          );
        }
      },
    });
    autoSaveControllerRef.current = controller;

    const handleBeforeUnload = () => {
      controller.flushEmergencyCrashJournal();
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        controller.flushEmergencyCrashJournal();
        if (prevActiveCampaignRef.current?.isGm) {
          void controller.saveNow('campaign-close');
        }
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('pagehide', handleBeforeUnload);
      window.addEventListener('beforeunload', handleBeforeUnload);
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('pagehide', handleBeforeUnload);
        window.removeEventListener('beforeunload', handleBeforeUnload);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
      if (prevActiveCampaignRef.current?.isGm) {
        void controller.closeCampaignInstance(prevActiveCampaignRef.current);
      }
      controller.dispose();
    };
  }, []);

  // Track campaign instance open / switch / close transitions
  useEffect(() => {
    const controller = autoSaveControllerRef.current;
    const prev = prevActiveCampaignRef.current;
    const next = getCurrentCampaignInstance();

    // If GM had an open campaign instance and switched away or closed/signed out -> auto-save immediately!
    if (
      controller &&
      prev &&
      prev.isGm &&
      (!next || next.campaignId !== prev.campaignId || !next.isGm)
    ) {
      void controller.closeCampaignInstance(prev);
    }

    prevActiveCampaignRef.current = next;

    if (controller && next && next.isGm) {
      controller.openCampaignInstance(next.campaignId);
    }
  }, [getCurrentCampaignInstance]);

  const saveCampaignNow = useCallback(
    async (reason: CampaignAutoSaveReason = 'manual') => {
      const controller = autoSaveControllerRef.current;
      if (!controller) return;
      const res = await controller.saveNow(reason, prevActiveCampaignRef.current);
      if (res) {
        await refreshVaultState(scope);
      }
    },
    [scope, refreshVaultState]
  );

  const dismissRejectedNotices = useCallback(() => {
    setRejectedNotices([]);
  }, []);

  return {
    pendingCount: pendingMutations.length,
    conflicts,
    conflictModalOpen,
    setConflictModalOpen,
    resolvingConflictId,
    isSyncing,
    rejectedNotices,
    lastCampaignAutoSaveAt,
    queueOfflineEdit,
    runSyncNow,
    resolveConflict,
    saveCampaignNow,
    dismissRejectedNotices,
  };
}
