import { useCallback, useEffect, useRef, useState } from 'react';
import { doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import {
  addMonsterToOnDeck,
  buildTokenFromStagedMonster,
  mergeOnDeckLists,
  removeMonsterFromOnDeck,
  updateOnDeckQuantity,
} from '../engine/monsterCodex';
import { db } from '../firebase';
import {
  applyCombatRoomEventInFirestore,
  subscribeCombatRoomInFirestore,
  upsertCombatPresenceInFirestore,
  type CloudSyncMetadata,
} from '../services/firestoreStore';
import {
  buildCombatRoomFirestorePayload,
  sanitizeFirestoreId,
  stripUndefinedDeep,
} from '../services/firestorePayloads';
import { useAuth } from '../contexts/AuthContext';
import { resolveApiUrl } from '../utils/platformRuntime';
import {
  computeReconnectDelayMs,
  createClientEventId,
  PendingCombatEventQueue,
  resolveCombatWsUrl,
  shouldAcceptIncomingVersion,
} from './combatSyncClient';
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
  TacticalMap,
  TerrainType,
} from '../types/ttrpg';
import { applyFogToCellKeys, sanitizeFogRecord } from '../utils/fogOfWar';

interface CombatSocketCallbacks {
  onCharacterUpdated?: (character: CharacterSheet) => void;
  onCampaignUpdated?: (campaign: Campaign) => void;
  onMapsUpdated?: (maps: TacticalMap[]) => void;
  onRoomPresenceUpdated?: (roomPresence: Record<string, ConnectedRoomUser[]>) => void;
  onSyncMetaUpdated?: (meta: CloudSyncMetadata) => void;
  onSyncNotice?: (message: string) => void;
}

export type CombatTransportMode =
  | 'websocket'
  | 'firestore-fallback'
  | 'offline';

interface CombatRoomSyncContext {
  memberUids?: string[];
  characterOwners?: Array<{
    characterId: string;
    ownerUid: string;
    name?: string;
  }>;
}

/**
 * Hybrid Real-Time Combat Table hook:
 * - Primary live transport: Authenticated server-authoritative WebSocket (`/ws/combat`)
 *   obtained via single-use ticket (`POST /api/combat/ws-ticket`) for sub-second
 *   multi-player combat events, cryptographic server-side dice/initiative, fog-of-war
 *   redaction, live heartbeat presence, idempotent event deduplication, and `lastSeq`
 *   reconnection recovery.
 * - Durable persistence & offline fallback: Cloud Firestore (`onSnapshot` + IndexedDB)
 *   hydrates initial room state, persists throttled GM checkpoints without dual-write
 *   loops, and provides seamless offline fallback when the WebSocket server is unreachable.
 */
export function useCombatRoomSocket(
  roomId: string,
  userName: string,
  _role: 'GM' | 'Player',
  characterId?: string,
  callbacks?: CombatSocketCallbacks,
  enabled = true,
  roomContext?: CombatRoomSyncContext
) {
  const { user } = useAuth();
  const [room, setRoom] = useState<CombatRoomState | null>(null);
  const [connected, setConnected] = useState(false);
  const [selfId, setSelfId] = useState<string | null>(null);
  const [serverRole, setServerRole] = useState<'GM' | 'Player' | null>(null);
  const [accessError, setAccessError] = useState<string | null>(null);
  const [transportMode, setTransportMode] =
    useState<CombatTransportMode>('firestore-fallback');
  const [reconnecting, setReconnecting] = useState(false);
  const [stateVersion, setStateVersion] = useState(0);
  const [lastSyncError, setLastSyncError] = useState<string | null>(null);

  const roomRef = useRef<CombatRoomState | null>(null);
  const lastAuthoritativeRoomRef = useRef<CombatRoomState | null>(null);
  const serverRoleRef = useRef<'GM' | 'Player' | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const wsConnectedRef = useRef(false);
  const stateVersionRef = useRef(0);
  const pendingQueueRef = useRef(new PendingCombatEventQueue());
  const reconnectAttemptRef = useRef(0);
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const heartbeatTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const checkpointTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastCheckpointedVersionRef = useRef(0);
  const wsBootstrapAttemptedRoomRef = useRef<string>('');
  const presenceWrittenKeyRef = useRef<string>('');

  const callbacksRef = useRef<CombatSocketCallbacks | undefined>(callbacks);
  const roomContextRef = useRef<CombatRoomSyncContext | undefined>(roomContext);
  const latestParamsRef = useRef({
    roomId,
    userName,
    characterId,
    enabled,
    uid: user?.uid ?? '',
    emailVerified: Boolean(user?.emailVerified),
  });

  useEffect(() => {
    callbacksRef.current = callbacks;
  }, [callbacks]);

  useEffect(() => {
    roomContextRef.current = roomContext;
  }, [roomContext]);

  useEffect(() => {
    latestParamsRef.current = {
      roomId,
      userName,
      characterId,
      enabled,
      uid: user?.uid ?? '',
      emailVerified: Boolean(user?.emailVerified),
    };
  }, [roomId, userName, characterId, enabled, user?.uid, user?.emailVerified]);

  const scheduleGmFirestoreCheckpoint = useCallback(
    (authoritativeRoom: CombatRoomState, version: number) => {
      const uid = latestParamsRef.current.uid;
      if (
        !uid ||
        !latestParamsRef.current.emailVerified ||
        serverRoleRef.current !== 'GM' ||
        authoritativeRoom.ownerUid !== uid ||
        version <= lastCheckpointedVersionRef.current
      ) {
        return;
      }

      if (checkpointTimerRef.current) {
        clearTimeout(checkpointTimerRef.current);
      }

      checkpointTimerRef.current = setTimeout(() => {
        const latest = lastAuthoritativeRoomRef.current;
        if (!latest || latest.roomId !== authoritativeRoom.roomId) return;
        const latestVer = stateVersionRef.current;
        if (latestVer <= lastCheckpointedVersionRef.current) return;
        lastCheckpointedVersionRef.current = latestVer;

        const safeRoomId = sanitizeFirestoreId(latest.roomId, 'room');
        const members = Array.from(
          new Set([
            uid,
            ...(roomContextRef.current?.memberUids ?? []),
            ...latest.connectedUsers.map((u) => u.uid || u.id).filter(Boolean),
          ])
        );
        const fullPayload = buildCombatRoomFirestorePayload(uid, latest, members);
        const { roomId: _rid, ownerUid: _owner, ...updatable } = fullPayload;
        void updateDoc(doc(db, 'combatRooms', safeRoomId), {
          ...updatable,
          updatedAt: serverTimestamp(),
        }).catch(() => {
          // Best-effort durable checkpoint; offline persistence retries automatically
        });

        if (Array.isArray(latest.onDeckMonsters)) {
          void updateDoc(doc(db, 'combatRooms', safeRoomId, 'dmState', 'deck'), {
            onDeckMonsters: stripUndefinedDeep(latest.onDeckMonsters.slice(0, 60)),
            updatedAt: serverTimestamp(),
          }).catch(() => {});
        }
      }, 1400);
    },
    []
  );

  const flushGmCheckpointNow = useCallback(async (): Promise<boolean> => {
    const uid = latestParamsRef.current.uid;
    const latest = lastAuthoritativeRoomRef.current ?? roomRef.current;
    if (
      !uid ||
      !latestParamsRef.current.emailVerified ||
      !latest ||
      (serverRoleRef.current !== 'GM' && latest.ownerUid !== uid)
    ) {
      return false;
    }
    if (checkpointTimerRef.current) {
      clearTimeout(checkpointTimerRef.current);
      checkpointTimerRef.current = null;
    }
    try {
      const safeRoomId = sanitizeFirestoreId(latest.roomId, 'room');
      const members = Array.from(
        new Set([
          uid,
          ...(roomContextRef.current?.memberUids ?? []),
          ...latest.connectedUsers.map((u) => u.uid || u.id).filter(Boolean),
        ])
      );
      const fullPayload = buildCombatRoomFirestorePayload(uid, latest, members);
      const { roomId: _rid, ownerUid: _owner, ...updatable } = fullPayload;
      await updateDoc(doc(db, 'combatRooms', safeRoomId), {
        ...updatable,
        updatedAt: serverTimestamp(),
      });
      if (Array.isArray(latest.onDeckMonsters)) {
        await updateDoc(doc(db, 'combatRooms', safeRoomId, 'dmState', 'deck'), {
          onDeckMonsters: stripUndefinedDeep(latest.onDeckMonsters.slice(0, 60)),
          updatedAt: serverTimestamp(),
        }).catch(() => {});
      }
      lastCheckpointedVersionRef.current = Math.max(
        lastCheckpointedVersionRef.current,
        stateVersionRef.current
      );
      return true;
    } catch {
      return false;
    }
  }, []);

  // Clean up timers & sockets on room switch or unmount
  const teardownWebSocket = useCallback(() => {
    if (reconnectTimerRef.current) {
      clearTimeout(reconnectTimerRef.current);
      reconnectTimerRef.current = null;
    }
    if (heartbeatTimerRef.current) {
      clearInterval(heartbeatTimerRef.current);
      heartbeatTimerRef.current = null;
    }
    if (wsRef.current) {
      try {
        wsRef.current.onopen = null;
        wsRef.current.onmessage = null;
        wsRef.current.onclose = null;
        wsRef.current.onerror = null;
        wsRef.current.close();
      } catch {
        // ignore close errors
      }
      wsRef.current = null;
    }
    wsConnectedRef.current = false;
  }, []);

  // Connect (or reconnect) to authenticated server-authoritative WebSocket `/ws/combat`
  const connectCombatWebSocket = useCallback(
    async (targetRoomId: string, hydratedRoom?: CombatRoomState | null) => {
      const currentUser = user;
      if (
        !currentUser ||
        !currentUser.emailVerified ||
        !latestParamsRef.current.enabled ||
        latestParamsRef.current.roomId !== targetRoomId
      ) {
        return;
      }

      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        setTransportMode('offline');
        setReconnecting(false);
        return;
      }

      teardownWebSocket();

      try {
        const idToken = await currentUser.getIdToken();
        const isOwner = hydratedRoom?.ownerUid === currentUser.uid;
        const memberUids = Array.from(
          new Set([
            ...(isOwner ? [currentUser.uid] : []),
            ...(roomContextRef.current?.memberUids ?? []),
            ...(hydratedRoom?.connectedUsers
              ?.map((u) => u.uid || u.id)
              .filter(Boolean) ?? []),
          ])
        );

        const ticketRes = await fetch(resolveApiUrl('/api/combat/ws-ticket'), {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${idToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            roomId: targetRoomId,
            characterId: latestParamsRef.current.characterId,
            bootstrapRoom: isOwner && hydratedRoom ? hydratedRoom : undefined,
            bootstrapMembers: isOwner ? memberUids : undefined,
          }),
        });

        if (!ticketRes.ok) {
          // Gracefully continue on Firestore real-time fallback (e.g., GM hasn't opened WS room yet)
          setTransportMode('firestore-fallback');
          setReconnecting(false);
          return;
        }

        const ticketData = (await ticketRes.json()) as {
          ticket: string;
          wsPath: string;
          role: 'GM' | 'Player';
        };

        // Guard against room switch while ticket was in flight
        if (latestParamsRef.current.roomId !== targetRoomId) return;

        // If verified DM has campaign member / character ownership context, sync it to server hub
        if (
          ticketData.role === 'GM' &&
          (memberUids.length > 0 ||
            (roomContextRef.current?.characterOwners?.length ?? 0) > 0)
        ) {
          void fetch(
            resolveApiUrl(
              `/api/combat/rooms/${encodeURIComponent(targetRoomId)}/members`
            ),
            {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${idToken}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                memberUids,
                characterOwners: roomContextRef.current?.characterOwners ?? [],
              }),
            }
          ).catch(() => {});
        }

        const wsUrl = resolveCombatWsUrl(ticketData.wsPath, {
          lastSeq: stateVersionRef.current > 0 ? stateVersionRef.current : undefined,
        });

        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onopen = () => {
          if (wsRef.current !== ws) return;
          wsConnectedRef.current = true;
          reconnectAttemptRef.current = 0;
          setConnected(true);
          setReconnecting(false);
          setTransportMode('websocket');
          setLastSyncError(null);

          // Flush any pending events queued while disconnected with their original eventIds
          const queued = pendingQueueRef.current.peekAll();
          for (const item of queued) {
            try {
              ws.send(
                JSON.stringify({
                  kind: 'event',
                  eventId: item.eventId,
                  type: item.type,
                  payload: item.payload,
                })
              );
            } catch {
              break;
            }
          }

          // Keep-alive application ping
          heartbeatTimerRef.current = setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) {
              try {
                ws.send(JSON.stringify({ kind: 'ping', ts: Date.now() }));
              } catch {
                // ignore
              }
            }
          }, 15_000);
        };

        ws.onmessage = (evt) => {
          if (wsRef.current !== ws) return;
          let msg: Record<string, unknown>;
          try {
            msg = JSON.parse(String(evt.data)) as Record<string, unknown>;
          } catch {
            return;
          }

          const kind = msg.kind;
          if (kind === 'snapshot' || kind === 'event') {
            const incomingSeq =
              typeof msg.stateVersion === 'number'
                ? msg.stateVersion
                : typeof msg.seq === 'number'
                  ? msg.seq
                  : undefined;

            if (!shouldAcceptIncomingVersion(stateVersionRef.current, incomingSeq)) {
              return;
            }

            const incomingRoom = msg.room as CombatRoomState | undefined;
            if (incomingRoom) {
              if (typeof incomingSeq === 'number') {
                stateVersionRef.current = incomingSeq;
                setStateVersion(incomingSeq);
              }
              if (msg.serverRole === 'GM' || msg.serverRole === 'Player') {
                serverRoleRef.current = msg.serverRole;
                setServerRole(msg.serverRole);
              }
              roomRef.current = incomingRoom;
              lastAuthoritativeRoomRef.current = incomingRoom;
              setRoom(incomingRoom);
              setConnected(true);
              setAccessError(null);
              callbacksRef.current?.onRoomPresenceUpdated?.({
                [incomingRoom.roomId]: incomingRoom.connectedUsers,
              });
              if (typeof incomingSeq === 'number') {
                scheduleGmFirestoreCheckpoint(incomingRoom, incomingSeq);
              }
            }
            if (typeof msg.eventId === 'string') {
              pendingQueueRef.current.acknowledge(msg.eventId);
            }
            return;
          }

          if (kind === 'presence') {
            const nextPresence = Array.isArray(msg.presence)
              ? (msg.presence as ConnectedRoomUser[])
              : [];
            setRoom((prev) => {
              if (!prev) return prev;
              const updated = { ...prev, connectedUsers: nextPresence };
              roomRef.current = updated;
              lastAuthoritativeRoomRef.current = updated;
              return updated;
            });
            callbacksRef.current?.onRoomPresenceUpdated?.({
              [targetRoomId]: nextPresence,
            });
            return;
          }

          if (kind === 'ack') {
            if (typeof msg.eventId === 'string') {
              pendingQueueRef.current.acknowledge(msg.eventId);
            }
            return;
          }

          if (kind === 'error') {
            const errMsg =
              typeof msg.message === 'string'
                ? msg.message
                : 'Combat action rejected by server.';
            if (typeof msg.eventId === 'string') {
              pendingQueueRef.current.acknowledge(msg.eventId);
            }
            setLastSyncError(errMsg);
            callbacksRef.current?.onSyncNotice?.(errMsg);
            // Roll back any optimistic client mutation back to server-confirmed state
            if (lastAuthoritativeRoomRef.current) {
              roomRef.current = lastAuthoritativeRoomRef.current;
              setRoom(lastAuthoritativeRoomRef.current);
            }
          }
        };

        ws.onclose = () => {
          if (wsRef.current !== ws) return;
          wsRef.current = null;
          wsConnectedRef.current = false;
          if (heartbeatTimerRef.current) {
            clearInterval(heartbeatTimerRef.current);
            heartbeatTimerRef.current = null;
          }

          if (
            !latestParamsRef.current.enabled ||
            latestParamsRef.current.roomId !== targetRoomId
          ) {
            return;
          }

          if (typeof navigator !== 'undefined' && navigator.onLine === false) {
            setTransportMode('offline');
            setReconnecting(false);
            return;
          }

          // Reconnect with exponential backoff & state recovery via `lastSeq`
          const attempt = reconnectAttemptRef.current;
          reconnectAttemptRef.current = Math.min(attempt + 1, 6);
          if (attempt >= 5) {
            setTransportMode('firestore-fallback');
            setReconnecting(false);
            return;
          }

          setReconnecting(true);
          const delay = computeReconnectDelayMs(attempt);
          reconnectTimerRef.current = setTimeout(() => {
            void connectCombatWebSocket(targetRoomId, roomRef.current);
          }, delay);
        };

        ws.onerror = () => {
          // Handled cleanly by onclose backoff / fallback
        };
      } catch {
        setTransportMode('firestore-fallback');
        setReconnecting(false);
      }
    },
    [user, teardownWebSocket, scheduleGmFirestoreCheckpoint]
  );

  // Sync DM campaign membership changes into active WS room session
  useEffect(() => {
    if (
      !wsConnectedRef.current ||
      serverRoleRef.current !== 'GM' ||
      !user ||
      !roomId ||
      !roomContext
    ) {
      return;
    }
    let cancelled = false;
    void user
      .getIdToken()
      .then((idToken) => {
        if (cancelled) return;
        return fetch(
          resolveApiUrl(`/api/combat/rooms/${encodeURIComponent(roomId)}/members`),
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${idToken}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              memberUids: roomContext.memberUids ?? [],
              characterOwners: roomContext.characterOwners ?? [],
            }),
          }
        );
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [roomId, user, roomContext?.memberUids?.join(','), roomContext?.characterOwners?.length]);

  // Primary Firestore durable subscription + automatic WebSocket upgrade
  useEffect(() => {
    const uid = user?.uid;
    if (!enabled || !roomId || !uid) {
      teardownWebSocket();
      pendingQueueRef.current.clear();
      stateVersionRef.current = 0;
      lastCheckpointedVersionRef.current = 0;
      wsBootstrapAttemptedRoomRef.current = '';
      setRoom(null);
      roomRef.current = null;
      lastAuthoritativeRoomRef.current = null;
      setConnected(false);
      setSelfId(null);
      setServerRole(null);
      serverRoleRef.current = null;
      setAccessError(null);
      setReconnecting(false);
      setStateVersion(0);
      setLastSyncError(null);
      presenceWrittenKeyRef.current = '';
      return;
    }

    setSelfId(uid);
    presenceWrittenKeyRef.current = '';
    wsBootstrapAttemptedRoomRef.current = '';
    stateVersionRef.current = 0;
    lastCheckpointedVersionRef.current = 0;
    pendingQueueRef.current.clear();

    const unsubscribe = subscribeCombatRoomInFirestore(
      roomId,
      uid,
      (nextRoom, resolvedRole, meta) => {
        callbacksRef.current?.onSyncMetaUpdated?.(meta);

        // Avoid duplicate sync overwriting active authoritative WebSocket state
        if (!wsConnectedRef.current) {
          roomRef.current = nextRoom;
          lastAuthoritativeRoomRef.current = nextRoom;
          serverRoleRef.current = resolvedRole;
          setRoom(nextRoom);
          setServerRole(resolvedRole);
          setConnected(true);
          setAccessError(null);
          callbacksRef.current?.onRoomPresenceUpdated?.({
            [nextRoom.roomId]: nextRoom.connectedUsers,
          });

          // Write Firestore fallback presence only when WS is not managing presence
          const ownerUid = nextRoom.ownerUid || uid;
          const memberUids = Array.from(
            new Set([
              ownerUid,
              uid,
              ...(roomContextRef.current?.memberUids ?? []),
              ...nextRoom.connectedUsers
                .map((u) => u.uid || u.id)
                .filter(Boolean),
            ])
          );
          const presenceKey = `${nextRoom.roomId}|${uid}|${latestParamsRef.current.userName}|${latestParamsRef.current.characterId ?? ''}`;
          if (presenceWrittenKeyRef.current !== presenceKey) {
            presenceWrittenKeyRef.current = presenceKey;
            void upsertCombatPresenceInFirestore(
              nextRoom.roomId,
              uid,
              ownerUid,
              memberUids,
              latestParamsRef.current.userName || 'Adventurer',
              latestParamsRef.current.characterId
            ).catch(() => {});
          }
        }

        // Upgrade to server-authoritative WebSocket once initial Firestore doc hydrates
        if (
          wsBootstrapAttemptedRoomRef.current !== nextRoom.roomId &&
          latestParamsRef.current.emailVerified
        ) {
          wsBootstrapAttemptedRoomRef.current = nextRoom.roomId;
          void connectCombatWebSocket(nextRoom.roomId, nextRoom);
        }
      },
      (message) => {
        if (!wsConnectedRef.current) {
          setAccessError(message);
          setConnected(false);
        }
      }
    );

    const handleOnline = () => {
      if (!wsConnectedRef.current && latestParamsRef.current.roomId === roomId) {
        reconnectAttemptRef.current = 0;
        void connectCombatWebSocket(roomId, roomRef.current);
      }
    };
    const handleOffline = () => {
      setTransportMode('offline');
      setReconnecting(false);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);
    }

    return () => {
      unsubscribe();
      teardownWebSocket();
      if (checkpointTimerRef.current) {
        clearTimeout(checkpointTimerRef.current);
        checkpointTimerRef.current = null;
      }
      if (typeof window !== 'undefined') {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
      }
    };
  }, [roomId, enabled, user?.uid, connectCombatWebSocket, teardownWebSocket]);

  // Update Firestore fallback presence when display name or active character changes
  useEffect(() => {
    const uid = user?.uid;
    const currentRoom = roomRef.current;
    if (
      !enabled ||
      !uid ||
      !currentRoom ||
      currentRoom.roomId !== roomId ||
      wsConnectedRef.current
    ) {
      return;
    }
    const presenceKey = `${currentRoom.roomId}|${uid}|${userName}|${characterId ?? ''}`;
    if (presenceWrittenKeyRef.current === presenceKey) return;
    presenceWrittenKeyRef.current = presenceKey;
    const ownerUid = currentRoom.ownerUid || uid;
    const memberUids = Array.from(
      new Set([
        ownerUid,
        uid,
        ...(roomContextRef.current?.memberUids ?? []),
        ...currentRoom.connectedUsers.map((u) => u.uid || u.id).filter(Boolean),
      ])
    );
    void upsertCombatPresenceInFirestore(
      currentRoom.roomId,
      uid,
      ownerUid,
      memberUids,
      userName || 'Adventurer',
      characterId
    ).catch(() => {});
  }, [roomId, userName, characterId, enabled, user?.uid]);

  const sendEvent = useCallback(
    (type: string, payload?: Record<string, unknown>) => {
      const { enabled: isEnabled, uid, characterId: charId } =
        latestParamsRef.current;
      const currentRoom = roomRef.current;
      if (!isEnabled || !uid || !currentRoom) return;

      const eventId = createClientEventId('mf');
      const safePayload = payload ?? {};

      // Primary path: Authenticated Server-Authoritative WebSocket
      const ws = wsRef.current;
      if (wsConnectedRef.current && ws && ws.readyState === WebSocket.OPEN) {
        pendingQueueRef.current.enqueue(type, safePayload, eventId);
        try {
          ws.send(
            JSON.stringify({
              kind: 'event',
              eventId,
              type,
              payload: safePayload,
            })
          );
          return;
        } catch {
          // Fall through to reconnect buffer or Firestore fallback
        }
      }

      // If actively reconnecting WS, buffer with original eventId so it flushes idempotently
      if (reconnecting && transportMode === 'websocket') {
        pendingQueueRef.current.enqueue(type, safePayload, eventId);
        return;
      }

      // Fallback path: Offline-capable Firestore sync
      const isDm =
        serverRoleRef.current === 'GM' || currentRoom.ownerUid === uid;
      void applyCombatRoomEventInFirestore(
        currentRoom,
        type,
        safePayload,
        uid,
        isDm,
        charId
      ).catch((err) => {
        console.error('Combat room Firestore sync error:', err);
      });
    },
    [reconnecting, transportMode]
  );

  const moveToken = useCallback(
    (tokenId: string, x: number, y: number) => {
      setRoom((prev) =>
        prev
          ? {
              ...prev,
              tokens: prev.tokens.map((t) =>
                t.id === tokenId ? { ...t, x, y } : t
              ),
            }
          : prev
      );
      sendEvent('token:move', { tokenId, x, y });
    },
    [sendEvent]
  );

  const upsertToken = useCallback(
    (token: MapToken) => {
      setRoom((prev) => {
        if (!prev) return prev;
        const exists = prev.tokens.some((t) => t.id === token.id);
        return {
          ...prev,
          tokens: exists
            ? prev.tokens.map((t) => (t.id === token.id ? token : t))
            : [...prev.tokens, token],
        };
      });
      sendEvent('token:upsert', { token });
    },
    [sendEvent]
  );

  const deleteToken = useCallback(
    (tokenId: string) => {
      setRoom((prev) =>
        prev
          ? {
              ...prev,
              tokens: prev.tokens.filter((t) => t.id !== tokenId),
            }
          : prev
      );
      sendEvent('token:delete', { tokenId });
    },
    [sendEvent]
  );

  const paintTerrain = useCallback(
    (key: string, terrain: TerrainType) => {
      setRoom((prev) => {
        if (!prev) return prev;
        const nextTerrain = { ...prev.terrain };
        if (terrain === 'none') delete nextTerrain[key];
        else nextTerrain[key] = terrain;
        return { ...prev, terrain: nextTerrain };
      });
      sendEvent('terrain:paint', { key, terrain });
    },
    [sendEvent]
  );

  const toggleFog = useCallback(
    (key: string, hidden: boolean) => {
      setRoom((prev) => {
        if (!prev) return prev;
        const nextFog = { ...prev.fog };
        if (!hidden) delete nextFog[key];
        else nextFog[key] = true;
        return { ...prev, fog: nextFog };
      });
      sendEvent('fog:toggle', { key, hidden });
    },
    [sendEvent]
  );

  const coverAllFog = useCallback(() => {
    setRoom((prev) => {
      if (!prev) return prev;
      const fullFog: Record<string, boolean> = {};
      for (let x = 0; x < prev.gridCols; x++) {
        for (let y = 0; y < prev.gridRows; y++) {
          fullFog[`${x},${y}`] = true;
        }
      }
      return { ...prev, fog: fullFog };
    });
    sendEvent('fog:cover-all');
  }, [sendEvent]);

  const clearAllFog = useCallback(() => {
    setRoom((prev) => (prev ? { ...prev, fog: {} } : prev));
    sendEvent('fog:clear-all');
  }, [sendEvent]);

  const setFogRegion = useCallback(
    (keys: string[], hidden: boolean) => {
      if (!Array.isArray(keys) || keys.length === 0) return;
      setRoom((prev) =>
        prev ? { ...prev, fog: applyFogToCellKeys(prev.fog, keys, hidden) } : prev
      );
      sendEvent('fog:batch', { keys, hidden });
    },
    [sendEvent]
  );

  const setMapPlayerVisibility = useCallback(
    (visible: boolean) => {
      setRoom((prev) =>
        prev ? { ...prev, playersCanViewMap: visible } : prev
      );
      sendEvent('map:visibility', { visible });
    },
    [sendEvent]
  );

  const addAoE = useCallback(
    (aoe: AoETemplate) => {
      setRoom((prev) =>
        prev
          ? {
              ...prev,
              aoeTemplates: prev.aoeTemplates.some((a) => a.id === aoe.id)
                ? prev.aoeTemplates
                : [...prev.aoeTemplates, aoe],
            }
          : prev
      );
      sendEvent('aoe:add', { aoe });
    },
    [sendEvent]
  );

  const clearAoEs = useCallback(() => {
    setRoom((prev) => (prev ? { ...prev, aoeTemplates: [] } : prev));
    sendEvent('aoe:clear');
  }, [sendEvent]);

  const loadMapPreset = useCallback(
    (payload: {
      id?: string;
      name: string;
      gridCols: number;
      gridRows: number;
      terrain: Record<string, TerrainType>;
      fog?: Record<string, boolean>;
      visibleToPlayers?: boolean;
      stagedMonsters?: StagedMonsterEntry[];
      backgroundImageUrl?: string;
      backgroundFileName?: string;
      backgroundFileType?: 'image' | 'pdf';
      backgroundOpacity?: number;
      backgroundFit?: MapBackgroundFit;
      backgroundOffsetX?: number;
      backgroundOffsetY?: number;
      backgroundScale?: number;
      customGrids?: CustomMapGrid[];
    }) => {
      const clampedCols = Math.max(8, Math.min(36, Math.round(payload.gridCols || 16)));
      const clampedRows = Math.max(8, Math.min(30, Math.round(payload.gridRows || 12)));
      setRoom((prev) =>
        prev
          ? {
              ...prev,
              name: payload.name,
              activeMapId: payload.id,
              playersCanViewMap: payload.visibleToPlayers !== false,
              gridCols: clampedCols,
              gridRows: clampedRows,
              terrain: { ...payload.terrain },
              backgroundImageUrl: payload.backgroundImageUrl,
              backgroundFileName: payload.backgroundFileName,
              backgroundFileType: payload.backgroundFileType,
              backgroundOpacity: payload.backgroundOpacity,
              backgroundFit: payload.backgroundFit,
              backgroundOffsetX: payload.backgroundOffsetX,
              backgroundOffsetY: payload.backgroundOffsetY,
              backgroundScale: payload.backgroundScale,
              customGrids: payload.customGrids
                ? payload.customGrids.map((g) => ({ ...g }))
                : [],
              fog: sanitizeFogRecord(payload.fog, clampedCols, clampedRows),
              aoeTemplates: [],
              onDeckMonsters:
                payload.stagedMonsters && payload.stagedMonsters.length > 0
                  ? mergeOnDeckLists(prev.onDeckMonsters ?? [], payload.stagedMonsters)
                  : prev.onDeckMonsters,
              tokens: prev.tokens.map((t) => ({
                ...t,
                x: Math.max(0, Math.min(clampedCols - t.sizeSquares, t.x)),
                y: Math.max(0, Math.min(clampedRows - t.sizeSquares, t.y)),
              })),
            }
          : prev
      );
      sendEvent('map:load', payload as unknown as Record<string, unknown>);
    },
    [sendEvent]
  );

  const upsertOnDeckMonster = useCallback(
    (monster: StagedMonsterEntry, delta = 1) => {
      setRoom((prev) => {
        if (!prev) return prev;
        const curr = prev.onDeckMonsters ?? [];
        const next =
          delta < 0
            ? updateOnDeckQuantity(curr, monster.monsterId, delta)
            : addMonsterToOnDeck(curr, monster, delta);
        return { ...prev, onDeckMonsters: next };
      });
      sendEvent('ondeck:upsert', { monster, delta });
    },
    [sendEvent]
  );

  const removeOnDeckMonster = useCallback(
    (monsterId: string) => {
      setRoom((prev) =>
        prev
          ? {
              ...prev,
              onDeckMonsters: removeMonsterFromOnDeck(
                prev.onDeckMonsters ?? [],
                monsterId
              ),
            }
          : prev
      );
      sendEvent('ondeck:remove', { monsterId });
    },
    [sendEvent]
  );

  const placeOnDeckMonster = useCallback(
    (
      monster: StagedMonsterEntry,
      coords?: { x: number; y: number },
      consume = true
    ) => {
      setRoom((prev) => {
        if (!prev) return prev;
        const spawned = buildTokenFromStagedMonster(
          monster,
          prev.tokens,
          prev.terrain,
          prev.gridCols,
          prev.gridRows,
          coords,
          prev.system
        );
        const currDeck = prev.onDeckMonsters ?? [];
        const nextDeck =
          consume && currDeck.some((m) => m.monsterId === monster.monsterId)
            ? updateOnDeckQuantity(currDeck, monster.monsterId, -1)
            : currDeck;
        return {
          ...prev,
          tokens: [...prev.tokens, spawned],
          onDeckMonsters: nextDeck,
        };
      });
      sendEvent('ondeck:place', {
        monsterId: monster.monsterId,
        monster,
        x: coords?.x,
        y: coords?.y,
        consume,
      });
    },
    [sendEvent]
  );

  const resizeMap = useCallback(
    (gridCols: number, gridRows: number) => {
      const clampedCols = Math.max(8, Math.min(36, Math.round(gridCols)));
      const clampedRows = Math.max(8, Math.min(30, Math.round(gridRows)));
      setRoom((prev) => {
        if (!prev) return prev;
        const nextTerrain: Record<string, TerrainType> = {};
        for (const [key, val] of Object.entries(prev.terrain)) {
          const [cx, cy] = key.split(',').map(Number);
          if (cx >= 0 && cx < clampedCols && cy >= 0 && cy < clampedRows) {
            nextTerrain[key] = val;
          }
        }
        return {
          ...prev,
          gridCols: clampedCols,
          gridRows: clampedRows,
          terrain: nextTerrain,
          tokens: prev.tokens.map((t) => ({
            ...t,
            x: Math.max(0, Math.min(clampedCols - t.sizeSquares, t.x)),
            y: Math.max(0, Math.min(clampedRows - t.sizeSquares, t.y)),
          })),
        };
      });
      sendEvent('map:resize', { gridCols: clampedCols, gridRows: clampedRows });
    },
    [sendEvent]
  );

  const clearTerrain = useCallback(() => {
    setRoom((prev) => (prev ? { ...prev, terrain: {} } : prev));
    sendEvent('terrain:clear');
  }, [sendEvent]);

  const changeSystem = useCallback(
    (system: GameSystem) => {
      setRoom((prev) => (prev ? { ...prev, system } : prev));
      sendEvent('combat:system-change', { system });
    },
    [sendEvent]
  );

  const nextTurn = useCallback(() => {
    sendEvent('combat:next-turn');
  }, [sendEvent]);

  const rollAllInitiative = useCallback(() => {
    sendEvent('combat:roll-initiative');
  }, [sendEvent]);

  const broadcastRoll = useCallback(
    (event: CombatRollEvent) => {
      // When WebSocket is connected, wait for server-authoritative cryptographic roll
      // so all clients receive the exact same server-verified total.
      if (!wsConnectedRef.current) {
        setRoom((prev) =>
          prev
            ? {
                ...prev,
                rollLog: [event, ...prev.rollLog].slice(0, 40),
              }
            : prev
        );
      }
      sendEvent('chat:roll', { event });
    },
    [sendEvent]
  );

  return {
    room,
    connected,
    selfId,
    serverRole,
    accessError,
    transportMode,
    reconnecting,
    stateVersion,
    lastSyncError,
    moveToken,
    upsertToken,
    deleteToken,
    paintTerrain,
    toggleFog,
    coverAllFog,
    clearAllFog,
    setFogRegion,
    setMapPlayerVisibility,
    addAoE,
    clearAoEs,
    loadMapPreset,
    upsertOnDeckMonster,
    removeOnDeckMonster,
    placeOnDeckMonster,
    resizeMap,
    clearTerrain,
    changeSystem,
    nextTurn,
    rollAllInitiative,
    broadcastRoll,
    flushGmCheckpointNow,
  };
}
