import { useCallback, useEffect, useRef, useState } from 'react';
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
}

export function useCombatRoomSocket(
  roomId: string,
  userName: string,
  role: 'GM' | 'Player',
  characterId?: string,
  callbacks?: CombatSocketCallbacks
) {
  const [room, setRoom] = useState<CombatRoomState | null>(null);
  const [connected, setConnected] = useState(false);
  const [selfId, setSelfId] = useState<string | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const wsOpenRef = useRef<boolean>(false);
  const reconnectTimerRef = useRef<number | null>(null);
  const pollTimerRef = useRef<number | null>(null);
  const callbacksRef = useRef<CombatSocketCallbacks | undefined>(callbacks);
  const latestParamsRef = useRef({ roomId, userName, role, characterId });
  const clientIdRef = useRef<string>(
    `cli-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
  );

  useEffect(() => {
    callbacksRef.current = callbacks;
  }, [callbacks]);

  useEffect(() => {
    latestParamsRef.current = { roomId, userName, role, characterId };
  }, [roomId, userName, role, characterId]);

  const syncViaHttp = useCallback(async (targetRoomId: string) => {
    const { userName: uName, role: uRole, characterId: charId } =
      latestParamsRef.current;
    try {
      const res = await fetch(
        `/api/rooms/${encodeURIComponent(targetRoomId)}/presence`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            clientId: clientIdRef.current,
            userName: uName,
            role: uRole,
            characterId: charId || '',
          }),
        }
      );
      if (!res.ok) {
        // Fallback to plain GET if POST presence fails
        const getRes = await fetch(
          `/api/rooms/${encodeURIComponent(targetRoomId)}`
        );
        if (getRes.ok) {
          const getData = await getRes.json();
          if (getData.room) {
            setRoom(getData.room);
            setConnected(true);
          }
          if (getData.roomPresence) {
            callbacksRef.current?.onRoomPresenceUpdated?.(getData.roomPresence);
          }
        }
        return;
      }
      const data = await res.json();
      if (latestParamsRef.current.roomId !== targetRoomId) return;
      if (data.room) {
        setRoom(data.room);
        setConnected(true);
      }
      if (data.selfId) {
        setSelfId((prev) => prev ?? data.selfId);
      }
      if (data.roomPresence && typeof data.roomPresence === 'object') {
        callbacksRef.current?.onRoomPresenceUpdated?.(
          data.roomPresence as Record<string, ConnectedRoomUser[]>
        );
      }
      if (Array.isArray(data.maps)) {
        callbacksRef.current?.onMapsUpdated?.(data.maps as TacticalMap[]);
      }
      if (Array.isArray(data.campaigns)) {
        for (const camp of data.campaigns as Campaign[]) {
          callbacksRef.current?.onCampaignUpdated?.(camp);
        }
      }
      if (Array.isArray(data.characters)) {
        for (const ch of data.characters as CharacterSheet[]) {
          callbacksRef.current?.onCharacterUpdated?.(ch);
        }
      }
    } catch {
      if (!wsOpenRef.current) {
        setConnected(false);
      }
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    let reconnectAttempt = 0;

    // 1. Immediately hydrate Combat Table & map over HTTP so it NEVER stalls on "Connecting..."
    syncViaHttp(roomId);

    function startHttpFallbackPoll() {
      if (cancelled || pollTimerRef.current) return;
      pollTimerRef.current = window.setInterval(() => {
        if (!cancelled && !wsOpenRef.current) {
          syncViaHttp(roomId);
        }
      }, 2500);
    }

    function stopHttpFallbackPoll() {
      if (pollTimerRef.current) {
        window.clearInterval(pollTimerRef.current);
        pollTimerRef.current = null;
      }
    }

    function connect() {
      if (cancelled) return;
      try {
        const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const url = `${proto}//${window.location.host}/ws?room=${encodeURIComponent(
          roomId
        )}&user=${encodeURIComponent(userName)}&role=${encodeURIComponent(
          role
        )}&charId=${encodeURIComponent(characterId || '')}`;

        const ws = new WebSocket(url);
        wsRef.current = ws;

        ws.onopen = () => {
          if (cancelled) {
            ws.close();
            return;
          }
          reconnectAttempt = 0;
          wsOpenRef.current = true;
          stopHttpFallbackPoll();
          setConnected(true);
        };

        ws.onmessage = (event) => {
          try {
            const msg = JSON.parse(event.data);
            switch (msg.type) {
              case 'room:init':
                setRoom(msg.room);
                setSelfId(msg.selfId ?? null);
                setConnected(true);
                break;
              case 'room:sync':
                setRoom(msg.room);
                break;
              case 'presence:update':
                setRoom((prev) =>
                  prev ? { ...prev, connectedUsers: msg.connectedUsers } : prev
                );
                break;
              case 'token:moved':
                setRoom((prev) =>
                  prev
                    ? {
                        ...prev,
                        tokens: prev.tokens.map((t) =>
                          t.id === msg.tokenId ? { ...t, x: msg.x, y: msg.y } : t
                        ),
                      }
                    : prev
                );
                break;
              case 'token:upserted':
                setRoom((prev) => {
                  if (!prev) return prev;
                  const incoming = msg.token as MapToken;
                  const exists = prev.tokens.some((t) => t.id === incoming.id);
                  return {
                    ...prev,
                    tokens: exists
                      ? prev.tokens.map((t) =>
                          t.id === incoming.id ? incoming : t
                        )
                      : [...prev.tokens, incoming],
                  };
                });
                break;
              case 'terrain:updated':
                setRoom((prev) => {
                  if (!prev) return prev;
                  const nextTerrain = { ...prev.terrain };
                  if (msg.terrain === 'none') {
                    delete nextTerrain[msg.key];
                  } else {
                    nextTerrain[msg.key] = msg.terrain;
                  }
                  return { ...prev, terrain: nextTerrain };
                });
                break;
              case 'fog:updated':
                setRoom((prev) => {
                  if (!prev) return prev;
                  const nextFog = { ...prev.fog };
                  if (!msg.hidden) {
                    delete nextFog[msg.key];
                  } else {
                    nextFog[msg.key] = true;
                  }
                  return { ...prev, fog: nextFog };
                });
                break;
              case 'chat:rolled':
                setRoom((prev) => {
                  if (!prev) return prev;
                  const incoming = msg.event as CombatRollEvent;
                  if (prev.rollLog.some((r) => r.id === incoming.id)) return prev;
                  return {
                    ...prev,
                    rollLog: [incoming, ...prev.rollLog].slice(0, 40),
                  };
                });
                break;
              case 'character:updated':
                if (msg.character) {
                  callbacksRef.current?.onCharacterUpdated?.(
                    msg.character as CharacterSheet
                  );
                }
                break;
              case 'campaign:updated':
                if (msg.campaign) {
                  callbacksRef.current?.onCampaignUpdated?.(
                    msg.campaign as Campaign
                  );
                }
                break;
              case 'maps:updated':
                if (Array.isArray(msg.maps)) {
                  callbacksRef.current?.onMapsUpdated?.(
                    msg.maps as TacticalMap[]
                  );
                }
                break;
              case 'presence:rooms':
                if (msg.roomPresence && typeof msg.roomPresence === 'object') {
                  callbacksRef.current?.onRoomPresenceUpdated?.(
                    msg.roomPresence as Record<string, ConnectedRoomUser[]>
                  );
                }
                break;
            }
          } catch (err) {
            console.error('WebSocket message error:', err);
          }
        };

        ws.onerror = () => {
          wsOpenRef.current = false;
          startHttpFallbackPoll();
        };

        ws.onclose = () => {
          wsOpenRef.current = false;
          if (!cancelled) {
            startHttpFallbackPoll();
            reconnectAttempt = Math.min(reconnectAttempt + 1, 5);
            const delay = Math.min(10000, 1500 * reconnectAttempt);
            reconnectTimerRef.current = window.setTimeout(connect, delay);
          }
        };
      } catch {
        wsOpenRef.current = false;
        startHttpFallbackPoll();
      }
    }

    connect();

    const wsFallbackGuard = window.setTimeout(() => {
      if (!cancelled && !wsOpenRef.current) {
        startHttpFallbackPoll();
      }
    }, 2000);

    return () => {
      cancelled = true;
      wsOpenRef.current = false;
      window.clearTimeout(wsFallbackGuard);
      stopHttpFallbackPoll();
      if (reconnectTimerRef.current) {
        window.clearTimeout(reconnectTimerRef.current);
        reconnectTimerRef.current = null;
      }
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [roomId, userName, role, characterId, syncViaHttp]);

  const sendEvent = useCallback(
    (type: string, payload?: Record<string, unknown>) => {
      const ws = wsRef.current;
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type, payload }));
        return;
      }
      // Resilient HTTP fallback when WebSocket is unavailable/blocked/reconnecting
      const { roomId: rId, userName: uName, role: uRole, characterId: charId } =
        latestParamsRef.current;
      fetch(`/api/rooms/${encodeURIComponent(rId)}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientId: clientIdRef.current,
          userName: uName,
          role: uRole,
          characterId: charId || '',
          type,
          payload: payload ?? {},
        }),
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data?.room && latestParamsRef.current.roomId === rId) {
            setRoom(data.room);
            setConnected(true);
          }
        })
        .catch(() => {
          // ignore transient network error; next sync will reconcile
        });
    },
    []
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
      sendEvent('map:load', payload);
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
      setRoom((prev) =>
        prev
          ? {
              ...prev,
              rollLog: [event, ...prev.rollLog].slice(0, 40),
            }
          : prev
      );
      sendEvent('chat:roll', { event });
    },
    [sendEvent]
  );

  return {
    room,
    connected,
    selfId,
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
  };
}
