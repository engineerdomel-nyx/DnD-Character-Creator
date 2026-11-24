import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  AoETemplate,
  CombatRollEvent,
  CombatRoomState,
  GameSystem,
  MapToken,
  TerrainType,
} from '../types/ttrpg';

export function useCombatRoomSocket(
  roomId: string,
  userName: string,
  role: 'GM' | 'Player'
) {
  const [room, setRoom] = useState<CombatRoomState | null>(null);
  const [connected, setConnected] = useState(false);
  const [selfId, setSelfId] = useState<string | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    function connect() {
      if (cancelled) return;
      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const url = `${proto}//${window.location.host}/ws?room=${encodeURIComponent(
        roomId
      )}&user=${encodeURIComponent(userName)}&role=${encodeURIComponent(role)}`;

      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        if (cancelled) {
          ws.close();
          return;
        }
        setConnected(true);
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          switch (msg.type) {
            case 'room:init':
              setRoom(msg.room);
              setSelfId(msg.selfId ?? null);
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
          }
        } catch (err) {
          console.error('WebSocket message error:', err);
        }
      };

      ws.onclose = () => {
        setConnected(false);
        if (!cancelled) {
          reconnectTimerRef.current = window.setTimeout(connect, 1500);
        }
      };
    }

    connect();

    return () => {
      cancelled = true;
      if (reconnectTimerRef.current) {
        window.clearTimeout(reconnectTimerRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [roomId, userName, role]);

  const sendEvent = useCallback(
    (type: string, payload?: Record<string, unknown>) => {
      const ws = wsRef.current;
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type, payload }));
      }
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
      sendEvent('token:upsert', { token });
    },
    [sendEvent]
  );

  const deleteToken = useCallback(
    (tokenId: string) => {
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

  const clearAllFog = useCallback(() => {
    sendEvent('fog:clear-all');
  }, [sendEvent]);

  const addAoE = useCallback(
    (aoe: AoETemplate) => {
      sendEvent('aoe:add', { aoe });
    },
    [sendEvent]
  );

  const clearAoEs = useCallback(() => {
    sendEvent('aoe:clear');
  }, [sendEvent]);

  const loadMapPreset = useCallback(
    (payload: {
      name: string;
      gridCols: number;
      gridRows: number;
      terrain: Record<string, TerrainType>;
    }) => {
      sendEvent('map:load', payload);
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
    clearAllFog,
    addAoE,
    clearAoEs,
    loadMapPreset,
    resizeMap,
    clearTerrain,
    changeSystem,
    nextTurn,
    rollAllInitiative,
    broadcastRoll,
  };
}
