import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Brush,
  Compass,
  Crosshair,
  Download,
  Eye,
  EyeOff,
  Flame,
  Hand,
  Lock,
  Map as MapIcon,
  MapPin,
  Move,
  Plus,
  Ruler,
  Save,
  SkipForward,
  Swords,
  Trash2,
  UserPlus,
  Users,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { totalOnDeckCount } from '../engine/monsterCodex';
import {
  calculateGridDistanceFt,
  getTokensInAoE,
  SYSTEM_LABELS,
  SYSTEM_SHORT_LABELS,
} from '../engine/rulesMath';
import type { PresetMapDefinition } from '../data/seedCharacters';
import {
  drawTerrainTile,
  getColumnLabel,
  MAP_SIZE_PRESETS,
  TERRAIN_PALETTE,
} from '../utils/mapDrawing';
import {
  computeBackgroundDrawRect,
  drawCustomMapGrids,
} from '../utils/mapBackgroundLoader';
import {
  drawFogOfWarLayer,
  getFogStatsForKeys,
  getGridCellKeysForCustomGrid,
  getMainGridAllCellKeys,
} from '../utils/fogOfWar';
import {
  computePinchMetrics,
  computePinchZoomAndPan,
  type TouchPoint,
} from '../utils/touchGestures';
import type {
  AoETemplate,
  Campaign,
  CombatRoomState,
  CustomMapGrid,
  GameSystem,
  MapBackgroundFit,
  MapToken,
  StagedMonsterEntry,
  TerrainType,
} from '../types/ttrpg';

interface CombatTableViewProps {
  room: CombatRoomState | null;
  connected: boolean;
  roomId: string;
  onChangeRoomId: (roomId: string) => void;
  userName: string;
  userRole: 'GM' | 'Player';
  onChangeUserRole: (role: 'GM' | 'Player') => void;
  activeCharacterId?: string;
  activeCampaign?: Campaign;
  savedMaps: PresetMapDefinition[];
  onSaveMap: (map: Omit<PresetMapDefinition, 'id'>) => Promise<void>;
  onOpenInMapEditor?: () => void;
  onMoveToken: (tokenId: string, x: number, y: number) => void;
  onUpsertToken: (token: MapToken) => void;
  onDeleteToken: (tokenId: string) => void;
  onPaintTerrain: (key: string, terrain: TerrainType) => void;
  onToggleFog: (key: string, hidden: boolean) => void;
  onCoverAllFog: () => void;
  onClearFog: () => void;
  onSetFogRegion: (keys: string[], hidden: boolean) => void;
  onSetMapPlayerVisibility: (visible: boolean) => void;
  onAddAoE: (aoe: AoETemplate) => void;
  onClearAoEs: () => void;
  onLoadMapPreset: (payload: {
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
  }) => void;
  onUpsertOnDeckMonster: (monster: StagedMonsterEntry, delta?: number) => void;
  onRemoveOnDeckMonster: (monsterId: string) => void;
  onPlaceOnDeckMonster: (
    monster: StagedMonsterEntry,
    coords?: { x: number; y: number },
    consume?: boolean
  ) => void;
  onOpenMonsterCodex?: () => void;
  onOpenNpcCodex?: () => void;
  onResizeMap: (gridCols: number, gridRows: number) => void;
  onClearTerrain: () => void;
  onChangeSystem: (system: GameSystem) => void;
  onNextTurn: () => void;
  onRollInitiative: () => void;
  isDarkMode: boolean;
}

type EditorTool = 'select' | 'pan' | 'terrain' | 'fog' | 'aoe' | 'measure';

const AllowedMapPreviewCanvas: React.FC<{
  map: PresetMapDefinition;
  isDarkMode: boolean;
}> = ({ map, isDarkMode }) => {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const [bgImg, setBgImg] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!map.backgroundImageUrl) {
      setBgImg(null);
      return;
    }
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled) setBgImg(img);
    };
    img.onerror = () => {
      if (!cancelled) setBgImg(null);
    };
    img.src = map.backgroundImageUrl;
    return () => {
      cancelled = true;
    };
  }, [map.backgroundImageUrl]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const width = 640;
    const height = 420;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = '100%';
    canvas.style.height = 'auto';
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = isDarkMode ? '#111014' : '#F1E8D8';
    ctx.fillRect(0, 0, width, height);

    const cell = Math.min(
      (width - 40) / Math.max(1, map.gridCols),
      (height - 40) / Math.max(1, map.gridRows)
    );
    const boardW = map.gridCols * cell;
    const boardH = map.gridRows * cell;
    const ox = (width - boardW) / 2;
    const oy = (height - boardH) / 2;

    ctx.translate(ox, oy);
    ctx.fillStyle = isDarkMode ? '#1B1921' : '#ffffff';
    ctx.fillRect(0, 0, boardW, boardH);

    if (bgImg && bgImg.naturalWidth > 0 && bgImg.naturalHeight > 0) {
      const rect = computeBackgroundDrawRect(
        bgImg.naturalWidth,
        bgImg.naturalHeight,
        boardW,
        boardH,
        map.backgroundFit ?? 'stretch',
        {
          gridCols: map.gridCols,
          gridRows: map.gridRows,
          offsetX: map.backgroundOffsetX,
          offsetY: map.backgroundOffsetY,
          scale: map.backgroundScale,
        }
      );
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, boardW, boardH);
      ctx.clip();
      ctx.globalAlpha = map.backgroundOpacity ?? 0.85;
      ctx.drawImage(
        bgImg,
        rect.sx,
        rect.sy,
        rect.sw,
        rect.sh,
        rect.dx,
        rect.dy,
        rect.dw,
        rect.dh
      );
      ctx.restore();
    }

    for (const [key, terrain] of Object.entries(map.terrain)) {
      const [cx, cy] = key.split(',').map(Number);
      if (Number.isNaN(cx) || Number.isNaN(cy)) continue;
      if (cx < 0 || cy < 0 || cx >= map.gridCols || cy >= map.gridRows) continue;
      drawTerrainTile(ctx, cx * cell, cy * cell, cell, terrain, isDarkMode);
    }

    ctx.strokeStyle = isDarkMode
      ? 'rgba(148, 163, 184, 0.2)'
      : 'rgba(15, 23, 42, 0.12)';
    ctx.lineWidth = 0.75;
    for (let x = 0; x <= map.gridCols; x++) {
      ctx.beginPath();
      ctx.moveTo(x * cell, 0);
      ctx.lineTo(x * cell, boardH);
      ctx.stroke();
    }
    for (let y = 0; y <= map.gridRows; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * cell);
      ctx.lineTo(boardW, y * cell);
      ctx.stroke();
    }
    drawCustomMapGrids(ctx, map.customGrids, cell, {
      showLabels: true,
      showHandles: false,
    });
    drawFogOfWarLayer(ctx, map.fog, map.gridCols, map.gridRows, cell, {
      viewerRole: 'GM',
      isDarkMode,
      compact: true,
    });
    ctx.restore();
  }, [map, isDarkMode, bgImg]);

  return (
    <canvas
      ref={ref}
      className="block w-full rounded-lg border border-slate-200 dark:border-slate-800"
    />
  );
};

export const CombatTableView: React.FC<CombatTableViewProps> = ({
  room,
  connected,
  roomId,
  onChangeRoomId,
  userName,
  userRole,
  onChangeUserRole,
  activeCharacterId,
  activeCampaign,
  savedMaps,
  onSaveMap,
  onOpenInMapEditor,
  onMoveToken,
  onUpsertToken,
  onDeleteToken,
  onPaintTerrain,
  onToggleFog,
  onCoverAllFog,
  onClearFog,
  onSetFogRegion,
  onSetMapPlayerVisibility,
  onAddAoE,
  onClearAoEs,
  onLoadMapPreset,
  onUpsertOnDeckMonster,
  onRemoveOnDeckMonster,
  onPlaceOnDeckMonster,
  onOpenMonsterCodex,
  onOpenNpcCodex,
  onResizeMap,
  onClearTerrain,
  onChangeSystem,
  onNextTurn,
  onRollInitiative,
  isDarkMode,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isPointerDownRef = useRef<boolean>(false);
  const firstFingerEditRef = useRef<
    | { kind: 'terrain'; key: string; prev: TerrainType }
    | { kind: 'fog'; key: string; prevHidden: boolean }
    | null
  >(null);
  const primaryPointerIdRef = useRef<number | null>(null);
  const activePointersRef = useRef<Map<number, TouchPoint>>(new Map());
  const pinchStartRef = useRef<{
    distance: number;
    centerX: number;
    centerY: number;
    zoom: number;
    panX: number;
    panY: number;
  } | null>(null);
  const panStartRef = useRef<{
    clientX: number;
    clientY: number;
    panX: number;
    panY: number;
  } | null>(null);
  const hasAutoFittedRef = useRef<string | null>(null);

  const [tool, setTool] = useState<EditorTool>('select');
  const [brushTerrain, setBrushTerrain] = useState<TerrainType>('wall');
  const [fogPaintMode, setFogPaintMode] = useState<'hide' | 'reveal'>('hide');
  const [aoeShape, setAoeShape] = useState<AoETemplate['shape']>('sphere');
  const [aoeSizeFt, setAoeSizeFt] = useState<number>(20);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const [selectedTokenId, setSelectedTokenId] = useState<string | null>(null);
  const [draggingTokenId, setDraggingTokenId] = useState<string | null>(null);
  const [dragHoverCell, setDragHoverCell] = useState<{ x: number; y: number } | null>(null);
  const [rulerStart, setRulerStart] = useState<{ x: number; y: number } | null>(null);
  const [rulerEnd, setRulerEnd] = useState<{ x: number; y: number } | null>(null);
  const [roomInput, setRoomInput] = useState(roomId);
  const [customCols, setCustomCols] = useState<number>(16);
  const [customRows, setCustomRows] = useState<number>(12);
  const [newMapName, setNewMapName] = useState('');
  const [showAddToken, setShowAddToken] = useState(false);
  const [newTokenName, setNewTokenName] = useState('');
  const [newTokenAc, setNewTokenAc] = useState(14);
  const [newTokenHp, setNewTokenHp] = useState(25);
  const [newTokenKind, setNewTokenKind] = useState<'pc' | 'npc'>('npc');
  const [interactionNotice, setInteractionNotice] = useState<string>('');
  const [armedMonsterId, setArmedMonsterId] = useState<string | null>(null);
  const [previewAllowedMap, setPreviewAllowedMap] =
    useState<PresetMapDefinition | null>(null);
  const [roomBgImageEl, setRoomBgImageEl] = useState<HTMLImageElement | null>(
    null
  );

  useEffect(() => {
    const url = room?.backgroundImageUrl;
    if (!url) {
      setRoomBgImageEl(null);
      return;
    }
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled) setRoomBgImageEl(img);
    };
    img.onerror = () => {
      if (!cancelled) setRoomBgImageEl(null);
    };
    img.src = url;
    return () => {
      cancelled = true;
    };
  }, [room?.backgroundImageUrl]);

  const cellSize = 44;

  function showNotice(msg: string) {
    setInteractionNotice(msg);
    window.setTimeout(() => {
      setInteractionNotice((curr) => (curr === msg ? '' : curr));
    }, 3200);
  }

  function isOwnedByCurrentPlayer(tok: MapToken): boolean {
    if (userRole === 'GM') return true;
    if (tok.kind !== 'pc') return false;
    if (
      activeCharacterId &&
      (tok.characterId === activeCharacterId || tok.id === `tok-${activeCharacterId}`)
    ) {
      return true;
    }
    if (
      userName &&
      tok.ownerName &&
      tok.ownerName.toLowerCase() === userName.toLowerCase()
    ) {
      return true;
    }
    return false;
  }

  // Ensure Players never stay on DM-only tools, armed placement, or non-owned tokens
  useEffect(() => {
    if (userRole === 'Player') {
      if (armedMonsterId) setArmedMonsterId(null);
      if (tool === 'terrain' || tool === 'fog' || tool === 'aoe') {
        setTool('select');
      }
      if (selectedTokenId && room) {
        const tok = room.tokens.find((t) => t.id === selectedTokenId);
        if (tok && !isOwnedByCurrentPlayer(tok)) {
          setSelectedTokenId(null);
        }
      }
    }
  }, [userRole, tool, selectedTokenId, armedMonsterId, room, activeCharacterId, userName]);

  // Clear armed placement if the creature is no longer on deck
  useEffect(() => {
    if (!armedMonsterId) return;
    const stillThere = (room?.onDeckMonsters ?? []).some(
      (m) => m.monsterId === armedMonsterId && m.quantity > 0
    );
    if (!stillThere) {
      setArmedMonsterId(null);
    }
  }, [armedMonsterId, room?.onDeckMonsters]);

  useEffect(() => {
    setRoomInput(roomId);
  }, [roomId]);

  useEffect(() => {
    if (room) {
      setCustomCols(room.gridCols);
      setCustomRows(room.gridRows);
    }
  }, [room?.gridCols, room?.gridRows]);

  // Track responsive container width for mobile / tablet / desktop redraws
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateWidth = () => {
      if (el.clientWidth > 0) setContainerWidth(el.clientWidth);
    };
    updateWidth();
    const rafId = window.requestAnimationFrame(updateWidth);
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateWidth);
      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', updateWidth);
      };
    }
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [room?.roomId, room?.playersCanViewMap]);

  // Auto-fit grid zoom on narrow mobile screens when entering a map
  useEffect(() => {
    if (!room || containerWidth <= 0) return;
    const mapKey = `${room.roomId}-${room.name}-${room.gridCols}`;
    if (hasAutoFittedRef.current === mapKey) return;
    hasAutoFittedRef.current = mapKey;
    const gridPixelW = room.gridCols * cellSize;
    if (containerWidth < gridPixelW + 32) {
      const fitted = Math.max(0.45, Math.min(1, +((containerWidth - 28) / gridPixelW).toFixed(2)));
      setZoom(fitted);
      setPan({ x: 0, y: 0 });
    }
  }, [room, containerWidth]);

  function getCanvasHeight(width: number, gridRows: number) {
    if (width < 640) {
      return Math.max(320, Math.min(440, Math.round(gridRows * cellSize * zoom) + 40));
    }
    return Math.max(460, Math.min(620, gridRows * cellSize + 36));
  }

  function handleFitMap() {
    if (!room) return;
    const width = containerRef.current?.clientWidth || containerWidth || 800;
    const gridPixelW = room.gridCols * cellSize;
    const fitted =
      width < gridPixelW + 32
        ? Math.max(0.45, Math.min(1, +((width - 28) / gridPixelW).toFixed(2)))
        : 1;
    setZoom(fitted);
    setPan({ x: 0, y: 0 });
  }

  const activeToken =
    room && room.tokens.length > 0
      ? room.tokens[room.activeTurnIndex % room.tokens.length]
      : null;

  const selectedToken =
    room?.tokens.find((t) => t.id === selectedTokenId) ?? null;

  const lastAoEHits = useMemo(() => {
    if (!room || room.aoeTemplates.length === 0) return [];
    const latest = room.aoeTemplates[room.aoeTemplates.length - 1];
    return getTokensInAoE(latest, room.tokens, room.system);
  }, [room]);

  // Draw Tactical Grid Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || !room) return;

    const width = container.clientWidth || containerWidth;
    if (width <= 0) return;
    const height = getCanvasHeight(width, room.gridRows);
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);

    // Canvas backdrop
    ctx.fillStyle = isDarkMode ? '#111014' : '#F1E8D8';
    ctx.fillRect(0, 0, width, height);

    const gridPixelW = room.gridCols * cellSize;
    const gridPixelH = room.gridRows * cellSize;
    const offsetX = Math.max(14, (width - gridPixelW * zoom) / 2) + pan.x;
    const offsetY = Math.max(20, (height - gridPixelH * zoom) / 2) + pan.y;

    ctx.translate(offsetX, offsetY);
    ctx.scale(zoom, zoom);

    // Map board floor
    ctx.fillStyle = isDarkMode ? '#1B1921' : '#ffffff';
    ctx.fillRect(0, 0, gridPixelW, gridPixelH);

    // Draw Optional Map Background Layer (Image or PDF page)
    if (
      roomBgImageEl &&
      roomBgImageEl.naturalWidth > 0 &&
      roomBgImageEl.naturalHeight > 0
    ) {
      const drawRect = computeBackgroundDrawRect(
        roomBgImageEl.naturalWidth,
        roomBgImageEl.naturalHeight,
        gridPixelW,
        gridPixelH,
        room.backgroundFit ?? 'stretch',
        {
          gridCols: room.gridCols,
          gridRows: room.gridRows,
          offsetX: room.backgroundOffsetX,
          offsetY: room.backgroundOffsetY,
          scale: room.backgroundScale,
        }
      );
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, gridPixelW, gridPixelH);
      ctx.clip();
      ctx.globalAlpha = room.backgroundOpacity ?? 0.85;
      ctx.drawImage(
        roomBgImageEl,
        drawRect.sx,
        drawRect.sy,
        drawRect.sw,
        drawRect.sh,
        drawRect.dx,
        drawRect.dy,
        drawRect.dw,
        drawRect.dh
      );
      ctx.restore();
    }

    // Draw Terrain & Obstacles
    for (const [key, terrain] of Object.entries(room.terrain)) {
      const [cx, cy] = key.split(',').map(Number);
      if (Number.isNaN(cx) || Number.isNaN(cy)) continue;
      if (cx < 0 || cy < 0 || cx >= room.gridCols || cy >= room.gridRows) continue;
      drawTerrainTile(ctx, cx * cellSize, cy * cellSize, cellSize, terrain, isDarkMode);
    }

    // Grid Lines & Coordinates
    ctx.strokeStyle = roomBgImageEl
      ? isDarkMode
        ? 'rgba(226, 232, 240, 0.34)'
        : 'rgba(15, 23, 42, 0.28)'
      : isDarkMode
        ? 'rgba(148, 163, 184, 0.16)'
        : 'rgba(15, 23, 42, 0.1)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= room.gridCols; x++) {
      ctx.beginPath();
      ctx.moveTo(x * cellSize, 0);
      ctx.lineTo(x * cellSize, gridPixelH);
      ctx.stroke();
    }
    for (let y = 0; y <= room.gridRows; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * cellSize);
      ctx.lineTo(gridPixelW, y * cellSize);
      ctx.stroke();
    }

    // Multi-area Custom Grids overlay
    drawCustomMapGrids(ctx, room.customGrids, cellSize, {
      showLabels: true,
      showHandles: false,
    });

    // Column & Row Labels
    ctx.fillStyle = isDarkMode ? '#A99E8D' : '#64748b';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    for (let x = 0; x < room.gridCols; x++) {
      ctx.fillText(getColumnLabel(x), x * cellSize + cellSize / 2, -6);
    }
    ctx.textAlign = 'right';
    for (let y = 0; y < room.gridRows; y++) {
      ctx.fillText(String(y + 1), -6, y * cellSize + cellSize / 2 + 3);
    }

    // Draw AoE Templates (Arcane Violet magic overlays)
    for (const aoe of room.aoeTemplates) {
      ctx.save();
      ctx.fillStyle = 'rgba(106, 50, 168, 0.24)';
      ctx.strokeStyle = '#9E6BE0';
      ctx.lineWidth = 2;

      const ox = aoe.originX * cellSize + cellSize / 2;
      const oy = aoe.originY * cellSize + cellSize / 2;
      const radiusPx = (aoe.sizeFt / 5) * cellSize;

      if (aoe.shape === 'sphere') {
        ctx.beginPath();
        ctx.arc(ox, oy, radiusPx, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (aoe.shape === 'cube') {
        ctx.fillRect(ox - radiusPx / 2, oy - radiusPx / 2, radiusPx, radiusPx);
        ctx.strokeRect(ox - radiusPx / 2, oy - radiusPx / 2, radiusPx, radiusPx);
      } else if (aoe.shape === 'cone') {
        const angle = Math.atan2(
          aoe.targetY - aoe.originY,
          aoe.targetX - aoe.originX
        );
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.arc(ox, oy, radiusPx, angle - 0.55, angle + 0.55);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (aoe.shape === 'line') {
        const angle = Math.atan2(
          aoe.targetY - aoe.originY,
          aoe.targetX - aoe.originX
        );
        ctx.translate(ox, oy);
        ctx.rotate(angle);
        ctx.fillRect(0, -cellSize * 0.4, radiusPx, cellSize * 0.8);
        ctx.strokeRect(0, -cellSize * 0.4, radiusPx, cellSize * 0.8);
      }
      ctx.restore();
    }

    // Draw Drag Preview & Movement Distance
    if (draggingTokenId && dragHoverCell) {
      const tok = room.tokens.find((t) => t.id === draggingTokenId);
      if (tok) {
        const px = dragHoverCell.x * cellSize;
        const py = dragHoverCell.y * cellSize;
        ctx.strokeStyle = '#D99A32';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(
          px + 2,
          py + 2,
          tok.sizeSquares * cellSize - 4,
          tok.sizeSquares * cellSize - 4
        );
        ctx.setLineDash([]);

        const distFt = calculateGridDistanceFt(
          tok.x,
          tok.y,
          dragHoverCell.x,
          dragHoverCell.y,
          room.system
        );
        ctx.fillStyle = '#111014';
        ctx.fillRect(px, py - 20, 48, 18);
        ctx.fillStyle = '#F1E8D8';
        ctx.font = '11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${distFt} ft`, px + 24, py - 7);
      }
    }

    // Draw Tokens
    for (const token of room.tokens) {
      const hiddenByFog =
        userRole === 'Player' && room.fog[`${token.x},${token.y}`];
      if (hiddenByFog) continue;

      const sizePx = token.sizeSquares * cellSize;
      const px = token.x * cellSize;
      const py = token.y * cellSize;
      const cx = px + sizePx / 2;
      const cy = py + sizePx / 2;
      const radius = sizePx * 0.38;

      const isActiveTurn = activeToken?.id === token.id;
      const isSelected = selectedTokenId === token.id;
      const isMyCharacter = userRole === 'Player' && isOwnedByCurrentPlayer(token);

      // Active Turn Halo (Forge Gold)
      if (isActiveTurn) {
        ctx.strokeStyle = '#D99A32';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, radius + 4, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Player's Own Controllable Token Ring
      if (isMyCharacter) {
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(cx, cy, radius + 7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Token Circle
      ctx.fillStyle = token.color;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isSelected ? '#ffffff' : 'rgba(15, 23, 42, 0.7)';
      ctx.lineWidth = isSelected ? 3 : 1.5;
      ctx.stroke();

      // Initials
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${token.sizeSquares > 1 ? 15 : 12}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const initials = token.name
        .split(' ')
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();
      ctx.fillText(initials, cx, cy);

      // HP Bar under token
      const hpRatio = Math.max(0, Math.min(1, token.hpCurrent / token.hpMax));
      const barW = sizePx - 10;
      const barX = px + 5;
      const barY = py + sizePx - 8;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
      ctx.fillRect(barX, barY, barW, 4);
      ctx.fillStyle =
        hpRatio > 0.5 ? '#16a34a' : hpRatio > 0.25 ? '#d97706' : '#dc2626';
      ctx.fillRect(barX, barY, barW * hpRatio, 4);
    }

    // Draw Fog of War (high-contrast hatched shroud for GM; solid opaque shroud for Players)
    drawFogOfWarLayer(ctx, room.fog, room.gridCols, room.gridRows, cellSize, {
      viewerRole: userRole,
      isDarkMode,
    });

    // Draw Measure Ruler
    if (rulerStart && rulerEnd) {
      const sx = rulerStart.x * cellSize + cellSize / 2;
      const sy = rulerStart.y * cellSize + cellSize / 2;
      const ex = rulerEnd.x * cellSize + cellSize / 2;
      const ey = rulerEnd.y * cellSize + cellSize / 2;
      ctx.strokeStyle = '#E85B24';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      const distFt = calculateGridDistanceFt(
        rulerStart.x,
        rulerStart.y,
        rulerEnd.x,
        rulerEnd.y,
        room.system
      );
      const midX = (sx + ex) / 2;
      const midY = (sy + ey) / 2;
      ctx.fillStyle = '#111014';
      ctx.fillRect(midX - 28, midY - 12, 56, 22);
      ctx.fillStyle = '#F1E8D8';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${distFt} ft`, midX, midY - 1);
    }

    ctx.restore();
  }, [
    room,
    zoom,
    pan,
    containerWidth,
    isDarkMode,
    selectedTokenId,
    activeToken?.id,
    draggingTokenId,
    dragHoverCell,
    rulerStart,
    rulerEnd,
    userRole,
    activeCharacterId,
    userName,
    roomBgImageEl,
  ]);

  function clientToGridCell(clientX: number, clientY: number) {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || !room) return null;
    const rect = canvas.getBoundingClientRect();
    const width = container.clientWidth || containerWidth;
    const height = getCanvasHeight(width, room.gridRows);
    const gridPixelW = room.gridCols * cellSize;
    const gridPixelH = room.gridRows * cellSize;
    const offsetX = Math.max(14, (width - gridPixelW * zoom) / 2) + pan.x;
    const offsetY = Math.max(20, (height - gridPixelH * zoom) / 2) + pan.y;

    const gx = Math.floor((clientX - rect.left - offsetX) / (cellSize * zoom));
    const gy = Math.floor((clientY - rect.top - offsetY) / (cellSize * zoom));
    if (gx < 0 || gy < 0 || gx >= room.gridCols || gy >= room.gridRows) {
      return null;
    }
    return { x: gx, y: gy };
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!room) return;
    if (userRole === 'Player' && room.playersCanViewMap === false) return;

    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {
      // ignore if pointer is not actively capturable (e.g. canceled touch or synthetic event)
    }
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // Two-finger tablet/mobile pinch-to-zoom & pan: cancel any active single-finger tool action
    if (activePointersRef.current.size >= 2) {
      const pts = Array.from(activePointersRef.current.values());
      const metrics = computePinchMetrics(pts[0], pts[1]);
      pinchStartRef.current = {
        distance: metrics.distance,
        centerX: metrics.centerX,
        centerY: metrics.centerY,
        zoom,
        panX: pan.x,
        panY: pan.y,
      };
      if (firstFingerEditRef.current) {
        const edit = firstFingerEditRef.current;
        firstFingerEditRef.current = null;
        if (edit.kind === 'terrain') {
          onPaintTerrain(edit.key, edit.prev);
        } else {
          onToggleFog(edit.key, edit.prevHidden);
        }
      }
      isPointerDownRef.current = false;
      primaryPointerIdRef.current = null;
      panStartRef.current = null;
      setDraggingTokenId(null);
      setDragHoverCell(null);
      setRulerStart(null);
      setRulerEnd(null);
      return;
    }

    isPointerDownRef.current = true;
    primaryPointerIdRef.current = e.pointerId;

    if (tool === 'pan') {
      panStartRef.current = {
        clientX: e.clientX,
        clientY: e.clientY,
        panX: pan.x,
        panY: pan.y,
      };
      return;
    }

    const cell = clientToGridCell(e.clientX, e.clientY);
    if (!cell) return;

    // DM Armed "On Deck" Monster Placement Mode: click/tap any grid square to drop creature
    if (userRole === 'GM' && armedMonsterId) {
      const armed = (room.onDeckMonsters ?? []).find(
        (m) => m.monsterId === armedMonsterId
      );
      if (armed) {
        onPlaceOnDeckMonster(armed, cell, true);
        if (armed.quantity <= 1) {
          setArmedMonsterId(null);
        }
        return;
      }
    }

    if (tool === 'select') {
      const hit = room.tokens.find((t) => {
        if (userRole === 'Player' && room.fog[`${t.x},${t.y}`]) return false;
        return (
          cell.x >= t.x &&
          cell.x < t.x + t.sizeSquares &&
          cell.y >= t.y &&
          cell.y < t.y + t.sizeSquares
        );
      });
      if (hit) {
        if (!isOwnedByCurrentPlayer(hit)) {
          showNotice(
            'You can only interact with your own character token placed on the map.'
          );
          return;
        }
        setSelectedTokenId(hit.id);
        setDraggingTokenId(hit.id);
        setDragHoverCell(cell);
      } else if (selectedTokenId) {
        const selected = room.tokens.find((t) => t.id === selectedTokenId);
        if (selected && isOwnedByCurrentPlayer(selected)) {
          // Tap-to-move friendly for phone & tablet
          onMoveToken(selectedTokenId, cell.x, cell.y);
        }
      }
    } else if (tool === 'terrain' && userRole === 'GM') {
      const key = `${cell.x},${cell.y}`;
      firstFingerEditRef.current = {
        kind: 'terrain',
        key,
        prev: room.terrain[key] ?? 'none',
      };
      onPaintTerrain(key, brushTerrain);
    } else if (tool === 'fog' && userRole === 'GM') {
      const key = `${cell.x},${cell.y}`;
      firstFingerEditRef.current = {
        kind: 'fog',
        key,
        prevHidden: Boolean(room.fog[key]),
      };
      onToggleFog(key, fogPaintMode === 'hide');
    } else if (tool === 'aoe' && userRole === 'GM') {
      setRulerStart(cell);
      setRulerEnd(cell);
    } else if (tool === 'measure') {
      setRulerStart(cell);
      setRulerEnd(cell);
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!room) return;
    if (userRole === 'Player' && room.playersCanViewMap === false) return;

    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    // Active two-finger pinch-zoom + two-finger pan
    if (activePointersRef.current.size >= 2 && pinchStartRef.current) {
      const pts = Array.from(activePointersRef.current.values());
      const metrics = computePinchMetrics(pts[0], pts[1]);
      const next = computePinchZoomAndPan({
        startDistance: pinchStartRef.current.distance,
        currentDistance: metrics.distance,
        startCenterX: pinchStartRef.current.centerX,
        startCenterY: pinchStartRef.current.centerY,
        currentCenterX: metrics.centerX,
        currentCenterY: metrics.centerY,
        startZoom: pinchStartRef.current.zoom,
        startPanX: pinchStartRef.current.panX,
        startPanY: pinchStartRef.current.panY,
        minZoom: 0.5,
        maxZoom: 2.2,
      });
      setZoom(next.zoom);
      setPan({ x: next.panX, y: next.panY });
      return;
    }

    if (
      primaryPointerIdRef.current !== null &&
      e.pointerId !== primaryPointerIdRef.current
    ) {
      return;
    }

    const pointerActive = isPointerDownRef.current || e.buttons === 1;

    if (tool === 'pan' && panStartRef.current && pointerActive) {
      const dx = e.clientX - panStartRef.current.clientX;
      const dy = e.clientY - panStartRef.current.clientY;
      setPan({
        x: panStartRef.current.panX + dx,
        y: panStartRef.current.panY + dy,
      });
      return;
    }

    const cell = clientToGridCell(e.clientX, e.clientY);
    if (!cell) return;

    if (draggingTokenId) {
      setDragHoverCell(cell);
    } else if (
      (tool === 'measure' || (tool === 'aoe' && userRole === 'GM')) &&
      rulerStart &&
      pointerActive
    ) {
      setRulerEnd(cell);
    } else if (tool === 'terrain' && userRole === 'GM' && pointerActive) {
      onPaintTerrain(`${cell.x},${cell.y}`, brushTerrain);
    } else if (tool === 'fog' && userRole === 'GM' && pointerActive) {
      onToggleFog(`${cell.x},${cell.y}`, fogPaintMode === 'hide');
    }
  }

  function handlePointerUp(e: React.PointerEvent<HTMLCanvasElement>) {
    activePointersRef.current.delete(e.pointerId);
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    } catch {
      // ignore if capture was already released
    }

    if (pinchStartRef.current) {
      if (activePointersRef.current.size < 2) {
        pinchStartRef.current = null;
      }
      isPointerDownRef.current = false;
      primaryPointerIdRef.current = null;
      panStartRef.current = null;
      return;
    }

    isPointerDownRef.current = false;
    firstFingerEditRef.current = null;
    primaryPointerIdRef.current = null;
    panStartRef.current = null;
    if (!room) return;
    const cell = clientToGridCell(e.clientX, e.clientY);

    if (draggingTokenId && cell) {
      const tok = room.tokens.find((t) => t.id === draggingTokenId);
      if (tok && isOwnedByCurrentPlayer(tok)) {
        onMoveToken(draggingTokenId, cell.x, cell.y);
      }
    }
    setDraggingTokenId(null);
    setDragHoverCell(null);

    if (tool === 'aoe' && userRole === 'GM' && rulerStart) {
      const target = cell ?? rulerStart;
      onAddAoE({
        id: `aoe-${Date.now()}`,
        shape: aoeShape,
        originX: rulerStart.x,
        originY: rulerStart.y,
        targetX: target.x,
        targetY: target.y,
        sizeFt: aoeSizeFt,
        label: `${aoeSizeFt}-ft ${aoeShape}`,
        color: '#be123c',
      });
      setRulerStart(null);
      setRulerEnd(null);
    }
  }

  function handlePointerCancel(e?: React.PointerEvent<HTMLCanvasElement>) {
    if (e) {
      activePointersRef.current.delete(e.pointerId);
    } else {
      activePointersRef.current.clear();
    }
    pinchStartRef.current = null;
    isPointerDownRef.current = false;
    firstFingerEditRef.current = null;
    primaryPointerIdRef.current = null;
    panStartRef.current = null;
    setDraggingTokenId(null);
    setDragHoverCell(null);
  }

  function handleExportMap() {
    if (!room) return;
    const blob = new Blob(
      [
        JSON.stringify(
          {
            name: room.name,
            gridCols: room.gridCols,
            gridRows: room.gridRows,
            terrain: room.terrain,
            fog: room.fog,
            customGrids: room.customGrids,
          },
          null,
          2
        ),
      ],
      { type: 'application/json' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${room.name.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleCreateToken(e: React.FormEvent) {
    e.preventDefault();
    if (!room || !newTokenName.trim()) return;
    onUpsertToken({
      id: `tok-${Date.now()}`,
      name: newTokenName.trim(),
      kind: newTokenKind,
      system: room.system,
      x: 4,
      y: 5,
      sizeSquares: 1,
      color: newTokenKind === 'pc' ? '#1d4ed8' : '#9f1239',
      hpCurrent: Math.max(1, newTokenHp),
      hpMax: Math.max(1, newTokenHp),
      ac: Math.max(5, newTokenAc),
      initiative: 10,
      initMod: 2,
      actionsRemaining: room.system === 'pf2e' ? 3 : 1,
      maxActions: room.system === 'pf2e' ? 3 : 1,
      conditions: [],
    });
    setNewTokenName('');
    setShowAddToken(false);
  }

  const campaignMaps = useMemo(() => {
    if (!activeCampaign) return savedMaps;
    return savedMaps.filter((m) => m.campaignId === activeCampaign.id);
  }, [savedMaps, activeCampaign]);

  const allowedPlayerMaps = useMemo(() => {
    return campaignMaps.filter((m) => m.visibleToPlayers === true);
  }, [campaignMaps]);

  const connectedPlayersCount = useMemo(
    () => (room?.connectedUsers ?? []).filter((u) => u.role === 'Player').length,
    [room?.connectedUsers]
  );

  const myPlacedToken = useMemo(
    () => (room?.tokens ?? []).find((t) => isOwnedByCurrentPlayer(t)) ?? null,
    [room?.tokens, activeCharacterId, userName, userRole]
  );

  if (!room) {
    return (
      <div className="p-8 text-center text-slate-600 dark:text-slate-400">
        Connecting to real-time combat table...
      </div>
    );
  }

  const sortedTokens = [...room.tokens].sort(
    (a, b) => b.initiative - a.initiative
  );

  const visibleTokensForList =
    userRole === 'GM'
      ? sortedTokens
      : sortedTokens.filter((t) => !room.fog[`${t.x},${t.y}`]);

  const mapVisibleToPlayers = room.playersCanViewMap !== false;
  const foggedTileCount = Object.values(room.fog).filter(Boolean).length;

  const toolbarItems = (
    [
      ['select', 'Move / Select', 'Move', Hand, false],
      ['pan', 'Pan Map', 'Pan', Move, false],
      ['terrain', 'Obstacles & Terrain', 'Obstacles', Brush, true],
      ['fog', 'Fog of War', 'Fog', EyeOff, true],
      ['aoe', 'AoE Template', 'AoE', Flame, true],
      ['measure', 'Measure Ruler', 'Ruler', Ruler, false],
    ] as const
  ).filter((item) => userRole === 'GM' || !item[4]);

  const activeMapMatch = campaignMaps.find(
    (m) => (room.activeMapId && m.id === room.activeMapId) || m.name === room.name
  );

  const onDeckMonsters = room.onDeckMonsters ?? [];
  const onDeckTotal = totalOnDeckCount(onDeckMonsters);
  const armedMonster =
    userRole === 'GM' && armedMonsterId
      ? onDeckMonsters.find((m) => m.monsterId === armedMonsterId) ?? null
      : null;

  return (
    <div className="space-y-4">
      {/* Top Room & Multiplayer Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <h1 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
              {userRole === 'Player' && !mapVisibleToPlayers
                ? 'Campaign Battlemap (DM Preparing)'
                : room.name}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Room <span className="font-mono-tabular">{room.roomId}</span> ·{' '}
              {connected ? 'Live Sync Active' : 'Reconnecting...'} ·{' '}
              {room.connectedUsers.length} connected
              {activeCampaign ? ` · ${activeCampaign.name}` : ''}
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (roomInput.trim()) onChangeRoomId(roomInput.trim());
            }}
            className="flex items-center gap-1.5"
          >
            <input
              type="text"
              aria-label="Combat Room Code"
              value={roomInput}
              onChange={(e) => setRoomInput(e.target.value)}
              className="w-32 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono-tabular text-xs"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              Join Room
            </button>
          </form>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {userRole === 'GM' && (
            <>
              {onOpenMonsterCodex && (
                <button
                  type="button"
                  onClick={onOpenMonsterCodex}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Add Creature
                </button>
              )}

              {onOpenNpcCodex && (
                <button
                  type="button"
                  onClick={onOpenNpcCodex}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-sky-700 dark:hover:bg-sky-600 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  Add NPC
                </button>
              )}

              <button
                type="button"
                onClick={() => onSetMapPlayerVisibility(!mapVisibleToPlayers)}
                className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap ${
                  mapVisibleToPlayers
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
                }`}
              >
                {mapVisibleToPlayers ? (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    Players Can View Map
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    Map Hidden from Players
                  </>
                )}
              </button>

              <select
                aria-label="Combat Ruleset"
                value={room.system}
                onChange={(e) => onChangeSystem(e.target.value as GameSystem)}
                className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium"
              >
                {(['5e-2024', '5e-2014', 'pf2e', 'pf1e'] as GameSystem[]).map(
                  (sys) => (
                    <option key={sys} value={sys}>
                      {SYSTEM_LABELS[sys]}
                    </option>
                  )
                )}
              </select>
            </>
          )}

          <button
            type="button"
            onClick={() =>
              onChangeUserRole(userRole === 'GM' ? 'Player' : 'GM')
            }
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            {userRole === 'GM' ? (
              <Eye className="w-3.5 h-3.5" />
            ) : (
              <EyeOff className="w-3.5 h-3.5" />
            )}
            View: {userRole}
          </button>

          <div className="flex items-center gap-1.5 pl-2 border-l border-slate-200 dark:border-slate-800">
            <Users className="w-4 h-4 text-slate-500" />
            <span className="text-xs text-slate-600 dark:text-slate-300">
              {room.connectedUsers.map((u) => u.name).join(', ') || 'Solo'}
            </span>
          </div>
        </div>
      </div>

      {/* Player Guidance / Restriction Notice */}
      {userRole === 'Player' && (
        <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Lock className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>
              <strong>Player Mode:</strong>{' '}
              {myPlacedToken
                ? `You control ${myPlacedToken.name} (highlighted with a dashed emerald ring). Drag or tap squares to move only your character.`
                : 'Waiting for the Dungeon Master to place your character token on this map. Fog of War updates live.'}
            </span>
          </div>
          {interactionNotice && (
            <span
              role="status"
              className="font-medium text-rose-700 dark:text-rose-400"
            >
              {interactionNotice}
            </span>
          )}
        </div>
      )}

      {/* Main VTT Grid + Right Combat Sidebar */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Map Editor + Canvas */}
        <div className="xl:col-span-8 space-y-3">
          {/* Map Editor Toolbar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 sm:p-3 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2">
            <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
              {toolbarItems.map(([id, label, shortLabel, Icon]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setTool(id);
                    setRulerStart(null);
                    setRulerEnd(null);
                  }}
                  className={`min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    tool === id
                      ? 'bg-rose-700 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">{label}</span>
                  <span className="sm:hidden">{shortLabel}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-end gap-1.5 shrink-0">
              <button
                type="button"
                aria-label="Zoom out map"
                onClick={() =>
                  setZoom((z) => Math.max(0.45, +(z - 0.15).toFixed(2)))
                }
                className="min-h-[40px] min-w-[40px] sm:min-h-0 sm:min-w-0 inline-flex items-center justify-center p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="font-mono-tabular text-xs w-12 text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                aria-label="Zoom in map"
                onClick={() =>
                  setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))
                }
                className="min-h-[40px] min-w-[40px] sm:min-h-0 sm:min-w-0 inline-flex items-center justify-center p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleFitMap}
                className="min-h-[40px] sm:min-h-0 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                Fit
              </button>
            </div>
          </div>

          {/* Active Map & Size Selector Bar (DM Only) */}
          {userRole === 'GM' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                {campaignMaps.length > 0 && (
                  <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                    <MapIcon className="w-3.5 h-3.5 text-rose-700 dark:text-rose-400 shrink-0" />
                    <span className="whitespace-nowrap">Map:</span>
                    <select
                      aria-label="Active Campaign Map"
                      value={activeMapMatch ? activeMapMatch.id : '__current__'}
                      onChange={(e) => {
                        const chosen = campaignMaps.find(
                          (m) => m.id === e.target.value
                        );
                        if (!chosen) return;
                        hasAutoFittedRef.current = null;
                        onLoadMapPreset({
                          id: chosen.id,
                          name: chosen.name,
                          gridCols: chosen.gridCols,
                          gridRows: chosen.gridRows,
                          terrain: chosen.terrain,
                          fog: chosen.fog,
                          visibleToPlayers: chosen.visibleToPlayers !== false,
                          stagedMonsters: chosen.stagedMonsters,
                          backgroundImageUrl: chosen.backgroundImageUrl,
                          backgroundFileName: chosen.backgroundFileName,
                          backgroundFileType: chosen.backgroundFileType,
                          backgroundOpacity: chosen.backgroundOpacity,
                          backgroundFit: chosen.backgroundFit,
                          backgroundOffsetX: chosen.backgroundOffsetX,
                          backgroundOffsetY: chosen.backgroundOffsetY,
                          backgroundScale: chosen.backgroundScale,
                          customGrids: chosen.customGrids,
                        });
                      }}
                      className="min-h-[38px] sm:min-h-[32px] max-w-[200px] sm:max-w-[240px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-900 dark:text-slate-100"
                    >
                      {!activeMapMatch && (
                        <option value="__current__">{room.name}</option>
                      )}
                      {campaignMaps.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} ({m.gridCols}×{m.gridRows})
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <span className="whitespace-nowrap">Size:</span>
                  <select
                    aria-label="Map Size Preset"
                    value={
                      MAP_SIZE_PRESETS.some(
                        (p) => p.cols === room.gridCols && p.rows === room.gridRows
                      )
                        ? `${room.gridCols}x${room.gridRows}`
                        : 'custom'
                    }
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === 'custom') return;
                      const [c, r] = val.split('x').map(Number);
                      if (c && r) {
                        setCustomCols(c);
                        setCustomRows(r);
                        onResizeMap(c, r);
                        hasAutoFittedRef.current = null;
                      }
                    }}
                    className="min-h-[38px] sm:min-h-[32px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-900 dark:text-slate-100"
                  >
                    {MAP_SIZE_PRESETS.map((preset) => (
                      <option
                        key={preset.label}
                        value={`${preset.cols}x${preset.rows}`}
                      >
                        {preset.label} ({preset.cols * 5}×{preset.rows * 5} ft)
                      </option>
                    ))}
                    <option value="custom">
                      Custom ({room.gridCols}×{room.gridRows})
                    </option>
                  </select>
                </label>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onResizeMap(customCols, customRows);
                  hasAutoFittedRef.current = null;
                }}
                className="flex flex-wrap items-center gap-1.5 text-xs"
              >
                <label className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <span>Cols</span>
                  <input
                    type="number"
                    min={8}
                    max={36}
                    aria-label="Grid Columns"
                    value={customCols}
                    onChange={(e) => setCustomCols(Number(e.target.value) || 16)}
                    className="w-14 min-h-[36px] sm:min-h-[30px] px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono-tabular text-slate-900 dark:text-slate-100"
                  />
                </label>
                <span className="text-slate-400">×</span>
                <label className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <span>Rows</span>
                  <input
                    type="number"
                    min={8}
                    max={30}
                    aria-label="Grid Rows"
                    value={customRows}
                    onChange={(e) => setCustomRows(Number(e.target.value) || 12)}
                    className="w-14 min-h-[36px] sm:min-h-[30px] px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono-tabular text-slate-900 dark:text-slate-100"
                  />
                </label>
                <button
                  type="submit"
                  className="min-h-[36px] sm:min-h-[30px] px-3 py-1 rounded-lg bg-slate-900 text-white dark:bg-slate-800 hover:bg-rose-700 dark:hover:bg-rose-700 text-xs font-medium transition-colors whitespace-nowrap"
                >
                  Apply Size
                </button>
                <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 hidden md:inline pl-1">
                  {room.gridCols * 5}×{room.gridRows * 5} ft
                </span>
              </form>
            </div>
          )}

          {/* Contextual Sub-Toolbar for Active Tool (DM Only) */}
          {userRole === 'GM' && tool === 'terrain' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Paint Obstacles, Doors &amp; Terrain (tap or drag on grid):
                </span>
                <button
                  type="button"
                  onClick={onClearTerrain}
                  className="text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline whitespace-nowrap shrink-0"
                >
                  Clear All Obstacles
                </button>
              </div>
              <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
                {TERRAIN_PALETTE.map((item) => (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => setBrushTerrain(item.type)}
                    className={`min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border whitespace-nowrap shrink-0 ${
                      brushTerrain === item.type
                        ? 'border-rose-700 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-xs border border-slate-400 shrink-0"
                      style={{ backgroundColor: item.swatch }}
                    />
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {userRole === 'GM' && tool === 'fog' && (() => {
            const mainKeys = getMainGridAllCellKeys(room.gridCols, room.gridRows);
            const mainStats = getFogStatsForKeys(room.fog, mainKeys);
            const roomGrids = room.customGrids ?? [];
            return (
              <div
                aria-label="Fog of War Controls"
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFogPaintMode('hide')}
                      className={`min-h-[38px] sm:min-h-[32px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                        fogPaintMode === 'hide'
                          ? 'bg-slate-900 text-white dark:bg-rose-700'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      + Add Fog (Conceal)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFogPaintMode('reveal')}
                      className={`min-h-[38px] sm:min-h-[32px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                        fogPaintMode === 'reveal'
                          ? 'bg-emerald-700 text-white'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      − Subtract Fog (Reveal)
                    </button>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                      {foggedTileCount}/{mainStats.totalCount} fogged · Real-time player sync
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={onCoverAllFog}
                      className="min-h-[36px] sm:min-h-[30px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      Cover Entire Map
                    </button>
                    <button
                      type="button"
                      onClick={onClearFog}
                      className="min-h-[36px] sm:min-h-[30px] px-2.5 py-1 rounded-lg border border-emerald-300 dark:border-emerald-800 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 whitespace-nowrap"
                    >
                      Reveal Entire Map
                    </button>
                  </div>
                </div>

                {/* Per-Individual-Grid Fog Controls */}
                <div className="pt-2.5 border-t border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      Fog of War by Grid ({1 + roomGrids.length}{' '}
                      {roomGrids.length === 0 ? 'grid' : 'grids'})
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      Remove or cover Fog of War on each individual grid independently.
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
                    {/* Main Grid card */}
                    <div className="flex flex-col justify-between gap-2 px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1A1820]">
                      <div className="flex items-start justify-between gap-2 min-w-0">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="w-2.5 h-2.5 rounded-xs bg-slate-400 shrink-0" />
                          <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                            Main Grid
                          </span>
                          <span className="text-[10px] font-mono-tabular text-slate-500 dark:text-slate-400 shrink-0">
                            {room.gridCols}×{room.gridRows}
                          </span>
                        </div>
                        <span
                          className={`text-[11px] font-mono-tabular font-semibold shrink-0 ${
                            mainStats.anyFogged
                              ? 'text-amber-400'
                              : 'text-emerald-400'
                          }`}
                        >
                          {mainStats.anyFogged
                            ? `${mainStats.foggedCount}/${mainStats.totalCount}`
                            : 'Clear'}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          aria-label="Remove Fog from Main Grid"
                          disabled={!mainStats.anyFogged}
                          onClick={onClearFog}
                          className="min-h-[32px] sm:min-h-[28px] px-2 py-1 rounded border border-emerald-400/60 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 disabled:opacity-40 whitespace-nowrap"
                        >
                          Remove Fog
                        </button>
                        <button
                          type="button"
                          aria-label="Cover Fog on Main Grid"
                          disabled={mainStats.allFogged}
                          onClick={onCoverAllFog}
                          className="min-h-[32px] sm:min-h-[28px] px-2 py-1 rounded border border-slate-300 dark:border-slate-600 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap"
                        >
                          Cover Fog
                        </button>
                      </div>
                    </div>

                    {/* Each Custom Area Grid card */}
                    {roomGrids.map((g) => {
                      const gKeys = getGridCellKeysForCustomGrid(
                        g,
                        room.gridCols,
                        room.gridRows
                      );
                      const gStats = getFogStatsForKeys(room.fog, gKeys);
                      return (
                        <div
                          key={g.id}
                          className="flex flex-col justify-between gap-2 px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1A1820]"
                        >
                          <div className="flex items-start justify-between gap-2 min-w-0">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span
                                className="w-2.5 h-2.5 rounded-xs shrink-0"
                                style={{ backgroundColor: g.color }}
                              />
                              <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                                {g.label}
                              </span>
                              <span className="text-[10px] font-mono-tabular text-slate-500 dark:text-slate-400 shrink-0">
                                {g.cols}×{g.rows}
                              </span>
                            </div>
                            <span
                              className={`text-[11px] font-mono-tabular font-semibold shrink-0 ${
                                gStats.anyFogged
                                  ? 'text-amber-400'
                                  : 'text-emerald-400'
                              }`}
                            >
                              {gStats.anyFogged
                                ? `${gStats.foggedCount}/${gStats.totalCount}`
                                : 'Clear'}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            <button
                              type="button"
                              aria-label={`Remove Fog from ${g.label}`}
                              disabled={!gStats.anyFogged}
                              onClick={() => onSetFogRegion(gKeys, false)}
                              className="min-h-[32px] sm:min-h-[28px] px-2 py-1 rounded border border-emerald-400/60 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 disabled:opacity-40 whitespace-nowrap"
                            >
                              Remove Fog
                            </button>
                            <button
                              type="button"
                              aria-label={`Cover Fog on ${g.label}`}
                              disabled={gStats.allFogged || gKeys.length === 0}
                              onClick={() => onSetFogRegion(gKeys, true)}
                              className="min-h-[32px] sm:min-h-[28px] px-2 py-1 rounded border border-slate-300 dark:border-slate-600 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap"
                            >
                              Cover Fog
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })()}

          {userRole === 'GM' &&
            tool !== 'fog' &&
            foggedTileCount > 0 &&
            (room.customGrids?.length ?? 0) > 0 && (
              <div
                aria-label="Quick Grid Fog Reveal"
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                    <EyeOff className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    Fog Active ({foggedTileCount} sq):
                  </span>
                  {(room.customGrids ?? []).map((g) => {
                    const gKeys = getGridCellKeysForCustomGrid(
                      g,
                      room.gridCols,
                      room.gridRows
                    );
                    const gStats = getFogStatsForKeys(room.fog, gKeys);
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => onSetFogRegion(gKeys, !gStats.anyFogged)}
                        className={`min-h-[32px] sm:min-h-[28px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap transition-colors ${
                          gStats.anyFogged
                            ? 'border-emerald-500/60 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-900/50'
                            : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span
                          className="w-2 h-2 rounded-xs shrink-0"
                          style={{ backgroundColor: g.color }}
                        />
                        <span>
                          {gStats.anyFogged
                            ? `Remove Fog: ${g.label}`
                            : `Cover: ${g.label}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => setTool('fog')}
                  className="text-xs font-semibold text-amber-400 hover:underline whitespace-nowrap"
                >
                  Open Fog Tools
                </button>
              </div>
            )}

          {userRole === 'GM' && tool === 'aoe' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-500">Shape:</span>
                {(['sphere', 'cone', 'line', 'cube'] as const).map((shape) => (
                  <button
                    key={shape}
                    type="button"
                    onClick={() => setAoeShape(shape)}
                    className={`px-2.5 py-1 rounded text-xs font-medium capitalize border ${
                      aoeShape === shape
                        ? 'bg-rose-700 text-white border-rose-700'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {shape}
                  </button>
                ))}
                <select
                  aria-label="AoE Radius or Length"
                  value={aoeSizeFt}
                  onChange={(e) => setAoeSizeFt(Number(e.target.value))}
                  className="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono-tabular"
                >
                  {[10, 15, 20, 30, 40, 60].map((ft) => (
                    <option key={ft} value={ft}>
                      {ft} ft
                    </option>
                  ))}
                </select>
                <span className="text-xs text-slate-500">
                  Drag or click on grid to place
                </span>
              </div>
              <div className="flex items-center gap-3">
                {room.aoeTemplates.length > 0 && (
                  <span className="text-xs font-medium text-rose-700 dark:text-rose-400">
                    Affected tokens:{' '}
                    {lastAoEHits.map((t) => t.name).join(', ') || 'None'}
                  </span>
                )}
                <button
                  type="button"
                  onClick={onClearAoEs}
                  className="text-xs font-medium text-slate-600 dark:text-slate-300 hover:underline"
                >
                  Clear AoEs
                </button>
              </div>
            </div>
          )}

          {/* Armed On-Deck Monster Placement Banner (DM Only) */}
          {armedMonster && (
            <div
              role="status"
              className="bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-rose-950 dark:text-rose-100"
            >
              <div className="flex items-center gap-2">
                <Crosshair className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" />
                <span>
                  <strong>Placing {armedMonster.name}</strong> ({armedMonster.size} ·{' '}
                  {armedMonster.crOrLevel} · ×{armedMonster.quantity} on deck) — click or tap
                  any square on the map to drop it there.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setArmedMonsterId(null)}
                className="min-h-[32px] px-2.5 py-1 rounded-lg border border-rose-300 dark:border-rose-700 bg-white dark:bg-slate-900 text-rose-900 dark:text-rose-200 font-medium whitespace-nowrap"
              >
                Cancel Placement
              </button>
            </div>
          )}

          {/* Tactical Grid Canvas Container */}
          <div
            ref={containerRef}
            className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
          >
            {userRole === 'Player' && !mapVisibleToPlayers ? (
              <div className="min-h-[360px] sm:min-h-[480px] flex flex-col items-center justify-center p-8 text-center bg-slate-950 text-slate-200 space-y-3">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                  <EyeOff className="w-6 h-6 text-amber-400" />
                </div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Map Hidden by Dungeon Master
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 max-w-md">
                  The campaign creator hasn&apos;t enabled player visibility for the
                  active battlemap yet. As soon as the DM allows this map, it will
                  appear here automatically in real time.
                </p>
              </div>
            ) : (
              <canvas
                ref={canvasRef}
                data-testid="tactical-map-canvas"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
                className={`block w-full touch-none ${
                  armedMonster
                    ? 'cursor-crosshair'
                    : tool === 'pan'
                      ? 'cursor-grab active:cursor-grabbing'
                      : tool === 'select'
                        ? 'cursor-pointer'
                        : 'cursor-crosshair'
                }`}
              />
            )}
          </div>

          {/* Preset Maps & Cloud Save Bar (DM) OR Allowed Campaign Maps Strip (Player) */}
          {userRole === 'GM' ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <MapIcon className="w-4 h-4 text-slate-500" />
                <span className="text-xs font-medium text-slate-500">
                  {activeCampaign ? `${activeCampaign.name} Maps:` : 'Maps:'}
                </span>
                {campaignMaps.length === 0 ? (
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    No maps in this campaign yet.
                  </span>
                ) : (
                  campaignMaps.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        hasAutoFittedRef.current = null;
                        onLoadMapPreset({
                          id: m.id,
                          name: m.name,
                          gridCols: m.gridCols,
                          gridRows: m.gridRows,
                          terrain: m.terrain,
                          fog: m.fog,
                          visibleToPlayers: m.visibleToPlayers !== false,
                          stagedMonsters: m.stagedMonsters,
                          backgroundImageUrl: m.backgroundImageUrl,
                          backgroundFileName: m.backgroundFileName,
                          backgroundFileType: m.backgroundFileType,
                          backgroundOpacity: m.backgroundOpacity,
                          backgroundFit: m.backgroundFit,
                          backgroundOffsetX: m.backgroundOffsetX,
                          backgroundOffsetY: m.backgroundOffsetY,
                          backgroundScale: m.backgroundScale,
                          customGrids: m.customGrids,
                        });
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-medium whitespace-nowrap transition-colors ${
                        room.activeMapId === m.id || room.name === m.name
                          ? 'border-rose-600 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200'
                          : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {m.visibleToPlayers === false ? (
                        <EyeOff className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                      ) : (
                        <Eye className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {m.name}
                    </button>
                  ))
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {onOpenInMapEditor && (
                  <button
                    type="button"
                    onClick={onOpenInMapEditor}
                    className="min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-medium whitespace-nowrap"
                  >
                    <Brush className="w-3.5 h-3.5" />
                    Open Map Editor
                  </button>
                )}
                <input
                  type="text"
                  placeholder="Save map as..."
                  value={newMapName}
                  onChange={(e) => setNewMapName(e.target.value)}
                  className="w-36 min-h-[38px] sm:min-h-[30px] px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                />
                <button
                  type="button"
                  onClick={async () => {
                    if (!newMapName.trim()) return;
                    await onSaveMap({
                      name: newMapName.trim(),
                      description: 'Saved from Combat Table',
                      gridCols: room.gridCols,
                      gridRows: room.gridRows,
                      terrain: room.terrain,
                      fog: room.fog,
                      campaignId: activeCampaign?.id,
                      visibleToPlayers: mapVisibleToPlayers,
                      backgroundImageUrl: room.backgroundImageUrl,
                      backgroundFileName: room.backgroundFileName,
                      backgroundFileType: room.backgroundFileType,
                      backgroundOpacity: room.backgroundOpacity,
                      backgroundFit: room.backgroundFit,
                      backgroundOffsetX: room.backgroundOffsetX,
                      backgroundOffsetY: room.backgroundOffsetY,
                      backgroundScale: room.backgroundScale,
                      customGrids: room.customGrids,
                    });
                    setNewMapName('');
                  }}
                  className="min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save
                </button>
                <button
                  type="button"
                  onClick={handleExportMap}
                  className="min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export JSON
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <MapIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  DM-Allowed Campaign Maps ({allowedPlayerMaps.length})
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Only maps approved by the DM are visible to players
                </span>
              </div>
              {allowedPlayerMaps.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  No additional campaign maps have been shared by the DM yet.
                </p>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  {allowedPlayerMaps.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPreviewAllowedMap(m)}
                      className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      {m.name}
                      <span className="font-mono-tabular text-[11px] text-slate-400">
                        {m.gridCols}×{m.gridRows}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Panel: DM On Deck Monsters, Initiative Tracker, Connected Players, Shared Combat Log */}
        <div className="xl:col-span-4 space-y-4">
          {/* DM-Only On Deck Monster Staging & Placement Tray */}
          {userRole === 'GM' && (
            <section
              aria-label="On Deck Monsters"
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                    On Deck Creatures &amp; NPCs{' '}
                    <span className="font-mono-tabular text-xs font-semibold text-rose-700 dark:text-rose-400">
                      ({onDeckTotal})
                    </span>
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    DM-only encounter staging · click map or drop immediately
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {onOpenMonsterCodex && (
                    <button
                      type="button"
                      onClick={onOpenMonsterCodex}
                      className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold whitespace-nowrap"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Add Creature
                    </button>
                  )}
                  {onOpenNpcCodex && (
                    <button
                      type="button"
                      onClick={onOpenNpcCodex}
                      className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-sky-700 dark:hover:bg-sky-600 text-white text-xs font-semibold whitespace-nowrap"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      Add NPC
                    </button>
                  )}
                </div>
              </div>

              {onDeckMonsters.length === 0 ? (
                <div className="py-4 px-3 rounded-lg border border-dashed border-slate-200 dark:border-slate-800 text-center space-y-2">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    No creatures or NPCs staged on deck yet. Search any edition&apos;s Monster or NPC Codex to prep encounters.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {onOpenMonsterCodex && (
                      <button
                        type="button"
                        onClick={onOpenMonsterCodex}
                        className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Add Creature
                      </button>
                    )}
                    {onOpenNpcCodex && (
                      <button
                        type="button"
                        onClick={onOpenNpcCodex}
                        className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        Add NPC
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                  {onDeckMonsters.map((mon) => {
                    const isArmed = armedMonsterId === mon.monsterId;
                    return (
                      <li key={mon.monsterId} className="py-2.5 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                aria-hidden="true"
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: mon.color }}
                              />
                              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                                {mon.name}
                              </span>
                              <span className="font-mono-tabular text-xs font-semibold text-rose-700 dark:text-rose-400 shrink-0">
                                ×{mon.quantity}
                              </span>
                            </div>
                            <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400 mt-0.5">
                              {mon.entryKind === 'npc' ? 'NPC · ' : ''}
                              {mon.crOrLevel} · AC {mon.ac} · HP {mon.hpMax} ·{' '}
                              {mon.size}
                            </div>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              aria-label={`Decrease ${mon.name} on deck`}
                              onClick={() => onUpsertOnDeckMonster(mon, -1)}
                              className="w-7 h-7 inline-flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800"
                            >
                              −
                            </button>
                            <button
                              type="button"
                              aria-label={`Increase ${mon.name} on deck`}
                              onClick={() => onUpsertOnDeckMonster(mon, 1)}
                              className="w-7 h-7 inline-flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800"
                            >
                              +
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${mon.name} from on deck`}
                              onClick={() => onRemoveOnDeckMonster(mon.monsterId)}
                              className="w-7 h-7 inline-flex items-center justify-center rounded text-slate-400 hover:text-rose-700"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setArmedMonsterId((curr) =>
                                curr === mon.monsterId ? null : mon.monsterId
                              )
                            }
                            aria-pressed={isArmed}
                            className={`flex-1 min-h-[34px] inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${
                              isArmed
                                ? 'border-rose-700 bg-rose-700 text-white'
                                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <Crosshair className="w-3.5 h-3.5" />
                            {isArmed ? 'Click Map Square...' : 'Place on Grid'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onPlaceOnDeckMonster(mon, undefined, true)}
                            aria-label={`Drop ${mon.name} onto map`}
                            className="min-h-[34px] inline-flex items-center justify-center gap-1 px-3 py-1 rounded-lg bg-slate-900 dark:bg-slate-800 hover:bg-rose-700 text-white text-xs font-medium whitespace-nowrap transition-colors"
                          >
                            <MapPin className="w-3.5 h-3.5" />
                            Drop
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          )}

          {/* Initiative Tracker */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                  Initiative · Round{' '}
                  <span className="font-mono-tabular" data-testid="combat-round">
                    {room.round}
                  </span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {SYSTEM_SHORT_LABELS[room.system]} Turn Order
                </p>
              </div>
              {userRole === 'GM' && (
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={onRollInitiative}
                    className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    Roll All
                  </button>
                  <button
                    type="button"
                    onClick={onNextTurn}
                    className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-700 text-white text-xs font-medium hover:bg-rose-800 whitespace-nowrap"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                    Next Turn
                  </button>
                </div>
              )}
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {visibleTokensForList.map((tok) => {
                const isActive = activeToken?.id === tok.id;
                const isSelected = selectedTokenId === tok.id;
                const canControl = isOwnedByCurrentPlayer(tok);
                return (
                  <div
                    key={tok.id}
                    className={`py-2.5 px-2 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-amber-50/80 dark:bg-amber-950/30'
                        : isSelected
                          ? 'bg-slate-50 dark:bg-[#2F2A37]'
                          : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (!canControl) {
                            showNotice(
                              'You can only select and move your own character token.'
                            );
                            return;
                          }
                          setSelectedTokenId(tok.id);
                        }}
                        className="flex items-center gap-2.5 text-left min-w-0 flex-1"
                      >
                        <span className="font-mono-tabular text-xs font-semibold w-6 text-slate-500 dark:text-slate-400">
                          {tok.initiative}
                        </span>
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: tok.color }}
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                            {tok.name}
                            {userRole === 'Player' && canControl && (
                              <span className="ml-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                                · Your Character
                              </span>
                            )}
                            {isActive && (
                              <span className="ml-1.5 text-xs font-normal text-amber-700 dark:text-amber-400">
                                · Active
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                            HP {tok.hpCurrent}/{tok.hpMax} · AC {tok.ac}
                            {tok.conditions.length > 0
                              ? ` · ${tok.conditions
                                  .map((c) =>
                                    c.value ? `${c.name} ${c.value}` : c.name
                                  )
                                  .join(', ')}`
                              : ''}
                          </div>
                        </div>
                      </button>

                      {/* Action Pips / Quick HP (DM Only, or Player's own PF2e actions) */}
                      <div className="flex items-center gap-1 shrink-0">
                        {room.system === 'pf2e' && canControl && (
                          <div className="flex items-center gap-0.5 mr-1">
                            {[1, 2, 3].map((pip) => (
                              <button
                                key={pip}
                                type="button"
                                aria-label={`Toggle action ${pip} for ${tok.name}`}
                                onClick={() =>
                                  onUpsertToken({
                                    ...tok,
                                    actionsRemaining:
                                      tok.actionsRemaining >= pip
                                        ? pip - 1
                                        : pip,
                                  })
                                }
                                className={`w-4 h-4 text-[10px] rounded-xs border ${
                                  tok.actionsRemaining >= pip
                                    ? 'bg-rose-700 border-rose-800 text-white'
                                    : 'border-slate-300 dark:border-slate-700 text-slate-400'
                                }`}
                              >
                                ◆
                              </button>
                            ))}
                          </div>
                        )}
                        {userRole === 'GM' && (
                          <>
                            <button
                              type="button"
                              aria-label={`Damage ${tok.name} by 5`}
                              onClick={() =>
                                onUpsertToken({
                                  ...tok,
                                  hpCurrent: Math.max(0, tok.hpCurrent - 5),
                                })
                              }
                              className="px-1.5 py-0.5 text-xs font-mono-tabular rounded border border-slate-200 dark:border-slate-700 hover:bg-rose-100 dark:hover:bg-rose-950"
                            >
                              -5
                            </button>
                            <button
                              type="button"
                              aria-label={`Heal ${tok.name} by 5`}
                              onClick={() =>
                                onUpsertToken({
                                  ...tok,
                                  hpCurrent: Math.min(tok.hpMax, tok.hpCurrent + 5),
                                })
                              }
                              className="px-1.5 py-0.5 text-xs font-mono-tabular rounded border border-slate-200 dark:border-slate-700 hover:bg-emerald-100 dark:hover:bg-emerald-950"
                            >
                              +5
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${tok.name}`}
                              onClick={() => onDeleteToken(tok.id)}
                              className="p-1 text-slate-400 hover:text-rose-700"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {selectedToken && isOwnedByCurrentPlayer(selectedToken) && (
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 flex items-center justify-between">
                <span>
                  Selected: <strong>{selectedToken.name}</strong> (
                  {getColumnLabel(selectedToken.x)}
                  {selectedToken.y + 1})
                </span>
                <span>Tap any grid square to move</span>
              </div>
            )}

            {userRole === 'GM' && (
              <div className="pt-2">
                {showAddToken ? (
                  <form
                    onSubmit={handleCreateToken}
                    className="space-y-2 p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                  >
                    <input
                      type="text"
                      placeholder="Token Name"
                      required
                      value={newTokenName}
                      onChange={(e) => setNewTokenName(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                    />
                    <div className="grid grid-cols-3 gap-2">
                      <select
                        value={newTokenKind}
                        onChange={(e) =>
                          setNewTokenKind(e.target.value as 'pc' | 'npc')
                        }
                        className="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                      >
                        <option value="npc">Monster/NPC</option>
                        <option value="pc">PC</option>
                      </select>
                      <input
                        type="number"
                        aria-label="Token AC"
                        value={newTokenAc}
                        onChange={(e) => setNewTokenAc(Number(e.target.value))}
                        placeholder="AC"
                        className="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono-tabular"
                      />
                      <input
                        type="number"
                        aria-label="Token HP"
                        value={newTokenHp}
                        onChange={(e) => setNewTokenHp(Number(e.target.value))}
                        placeholder="HP"
                        className="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono-tabular"
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowAddToken(false)}
                        className="px-2.5 py-1 text-xs text-slate-500"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-3 py-1 rounded bg-rose-700 text-white text-xs font-medium"
                      >
                        Spawn
                      </button>
                    </div>
                  </form>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowAddToken(true)}
                    className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Token to Encounter
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Connected Players in Campaign (DM Live Presence) */}
          {userRole === 'GM' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    Connected Players
                  </h3>
                  {activeCampaign && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {activeCampaign.name} · Room {room.roomId}
                    </p>
                  )}
                </div>
                <span className="text-xs font-mono-tabular font-medium text-emerald-700 dark:text-emerald-400 shrink-0">
                  {connectedPlayersCount}{' '}
                  {connectedPlayersCount === 1 ? 'player' : 'players'} ·{' '}
                  {room.connectedUsers.length} online
                </span>
              </div>

              {room.connectedUsers.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Connecting to campaign room...
                </p>
              ) : (
                <ul className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {room.connectedUsers.map((u) => {
                    const matchedRosterPlayer = activeCampaign?.players.find(
                      (pl) =>
                        (u.characterId && pl.characterId === u.characterId) ||
                        pl.playerName.toLowerCase() === u.name.toLowerCase()
                    );
                    const matchedToken = room.tokens.find(
                      (t) =>
                        (u.characterId &&
                          (t.characterId === u.characterId ||
                            t.id === `tok-${u.characterId}`)) ||
                        (t.ownerName &&
                          t.ownerName.toLowerCase() === u.name.toLowerCase())
                    );
                    const charLabel =
                      u.role === 'Player'
                        ? matchedRosterPlayer?.characterName || matchedToken?.name
                        : undefined;

                    return (
                      <li
                        key={u.id}
                        className="py-2 flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: u.color || '#10b981' }}
                          />
                          <div className="min-w-0">
                            <div className="font-medium text-slate-900 dark:text-slate-100 truncate">
                              {u.name}
                              {charLabel ? (
                                <span className="font-normal text-slate-500 dark:text-slate-400">
                                  {' '}
                                  · {charLabel}
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </div>
                        <span
                          className={`text-[11px] font-medium shrink-0 ${
                            u.role === 'GM'
                              ? 'text-rose-700 dark:text-rose-400'
                              : 'text-emerald-700 dark:text-emerald-400'
                          }`}
                        >
                          {u.role === 'GM' ? 'DM' : 'Player'} · Online
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}

              {connectedPlayersCount === 0 && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800">
                  No players connected to this campaign room yet. Players who open
                  the shareable join link appear here automatically.
                </p>
              )}
            </div>
          )}

          {/* Live Shared Combat Roll Log */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Swords className="w-4 h-4 text-slate-500" />
                Live Table Log
              </h3>
              <span className="text-xs text-slate-500">WebSocket Sync</span>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-64 overflow-y-auto">
              {room.rollLog.map((evt) => (
                <div
                  key={evt.id}
                  className="py-2 flex items-start justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-slate-900 dark:text-slate-100">
                      {evt.actorName} · {evt.label}
                    </div>
                    <div className="text-slate-500 dark:text-slate-400">
                      <span className="font-mono-tabular">{evt.formula}</span>
                      {evt.rolls.length > 0 && (
                        <span className="font-mono-tabular text-slate-400 dark:text-slate-500">
                          {' '}
                          [{evt.rolls.join(', ')}]
                        </span>
                      )}
                      {evt.outcome ? ` · ${evt.outcome}` : ''}
                    </div>
                  </div>
                  <span className="font-mono-tabular text-sm font-semibold text-rose-700 dark:text-rose-400 shrink-0">
                    {evt.total}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Read-Only Allowed Campaign Map Preview Modal for Players */}
      {previewAllowedMap && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Campaign Map Preview: ${previewAllowedMap.name}`}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1A1820] p-0 sm:p-4"
        >
          <div className="w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Shared Campaign Map ·{' '}
                  <span className="font-mono-tabular">
                    {previewAllowedMap.gridCols}×{previewAllowedMap.gridRows} (
                    {previewAllowedMap.gridCols * 5}×
                    {previewAllowedMap.gridRows * 5} ft)
                  </span>
                </p>
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {previewAllowedMap.name}
                </h2>
                {previewAllowedMap.description && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {previewAllowedMap.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                aria-label="Close map preview"
                onClick={() => setPreviewAllowedMap(null)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <AllowedMapPreviewCanvas
              map={previewAllowedMap}
              isDarkMode={isDarkMode}
            />
          </div>
        </div>
      )}
    </div>
  );
};
