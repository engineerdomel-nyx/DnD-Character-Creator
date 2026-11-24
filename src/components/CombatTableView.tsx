import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Brush,
  Compass,
  Download,
  Eye,
  EyeOff,
  Flame,
  Hand,
  Map as MapIcon,
  Plus,
  Ruler,
  Save,
  SkipForward,
  Swords,
  Trash2,
  Users,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  calculateGridDistanceFt,
  getTokensInAoE,
  SYSTEM_LABELS,
  SYSTEM_SHORT_LABELS,
} from '../engine/rulesMath';
import type { PresetMapDefinition } from '../data/seedCharacters';
import type {
  AoETemplate,
  CombatRoomState,
  GameSystem,
  MapToken,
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
  savedMaps: PresetMapDefinition[];
  onSaveMap: (map: Omit<PresetMapDefinition, 'id'>) => Promise<void>;
  onMoveToken: (tokenId: string, x: number, y: number) => void;
  onUpsertToken: (token: MapToken) => void;
  onDeleteToken: (tokenId: string) => void;
  onPaintTerrain: (key: string, terrain: TerrainType) => void;
  onToggleFog: (key: string, hidden: boolean) => void;
  onClearFog: () => void;
  onAddAoE: (aoe: AoETemplate) => void;
  onClearAoEs: () => void;
  onLoadMapPreset: (payload: {
    name: string;
    gridCols: number;
    gridRows: number;
    terrain: Record<string, TerrainType>;
  }) => void;
  onResizeMap: (gridCols: number, gridRows: number) => void;
  onClearTerrain: () => void;
  onChangeSystem: (system: GameSystem) => void;
  onNextTurn: () => void;
  onRollInitiative: () => void;
  isDarkMode: boolean;
}

type EditorTool = 'select' | 'terrain' | 'fog' | 'aoe' | 'measure';

const MAP_SIZE_PRESETS: { label: string; cols: number; rows: number }[] = [
  { label: 'Small (12×10)', cols: 12, rows: 10 },
  { label: 'Medium (16×12)', cols: 16, rows: 12 },
  { label: 'Large (20×16)', cols: 20, rows: 16 },
  { label: 'Huge (26×20)', cols: 26, rows: 20 },
  { label: 'Colossal (32×24)', cols: 32, rows: 24 },
];

const TERRAIN_PALETTE: {
  type: TerrainType;
  label: string;
  group: 'Structure' | 'Obstacle' | 'Terrain';
  swatch: string;
}[] = [
  { type: 'wall', label: 'Stone Wall', group: 'Structure', swatch: '#475569' },
  { type: 'door', label: 'Door', group: 'Structure', swatch: '#92400e' },
  { type: 'locked-door', label: 'Locked Door', group: 'Structure', swatch: '#78350f' },
  { type: 'pillar', label: 'Pillar', group: 'Obstacle', swatch: '#64748b' },
  { type: 'tree', label: 'Tree / Foliage', group: 'Obstacle', swatch: '#15803d' },
  { type: 'boulder', label: 'Boulder', group: 'Obstacle', swatch: '#57534e' },
  { type: 'pit', label: 'Pit / Chasm', group: 'Obstacle', swatch: '#0f172a' },
  { type: 'difficult', label: 'Difficult Terrain', group: 'Terrain', swatch: '#b45309' },
  { type: 'water', label: 'Deep Water', group: 'Terrain', swatch: '#0284c7' },
  { type: 'hazard', label: 'Fire / Hazard', group: 'Terrain', swatch: '#dc2626' },
  { type: 'none', label: 'Erase Tile', group: 'Terrain', swatch: '#e2e8f0' },
];

function getColumnLabel(index: number): string {
  let n = index;
  let label = '';
  do {
    label = String.fromCharCode(65 + (n % 26)) + label;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return label;
}

export const CombatTableView: React.FC<CombatTableViewProps> = ({
  room,
  connected,
  roomId,
  onChangeRoomId,
  userRole,
  onChangeUserRole,
  savedMaps,
  onSaveMap,
  onMoveToken,
  onUpsertToken,
  onDeleteToken,
  onPaintTerrain,
  onToggleFog,
  onClearFog,
  onAddAoE,
  onClearAoEs,
  onLoadMapPreset,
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

  const cellSize = 44;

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
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateWidth);
      return () => window.removeEventListener('resize', updateWidth);
    }
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, [room?.roomId]);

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
    ctx.fillStyle = isDarkMode ? '#0b1120' : '#f1f5f9';
    ctx.fillRect(0, 0, width, height);

    const gridPixelW = room.gridCols * cellSize;
    const gridPixelH = room.gridRows * cellSize;
    const offsetX = Math.max(14, (width - gridPixelW * zoom) / 2) + pan.x;
    const offsetY = Math.max(20, (height - gridPixelH * zoom) / 2) + pan.y;

    ctx.translate(offsetX, offsetY);
    ctx.scale(zoom, zoom);

    // Map board floor
    ctx.fillStyle = isDarkMode ? '#111827' : '#ffffff';
    ctx.fillRect(0, 0, gridPixelW, gridPixelH);

    // Draw Terrain & Obstacles
    for (const [key, terrain] of Object.entries(room.terrain)) {
      const [cx, cy] = key.split(',').map(Number);
      if (Number.isNaN(cx) || Number.isNaN(cy)) continue;
      if (cx < 0 || cy < 0 || cx >= room.gridCols || cy >= room.gridRows) continue;
      const px = cx * cellSize;
      const py = cy * cellSize;

      if (terrain === 'wall') {
        ctx.fillStyle = isDarkMode ? '#334155' : '#475569';
        ctx.fillRect(px + 1, py + 1, cellSize - 2, cellSize - 2);
        ctx.strokeStyle = isDarkMode ? '#1e293b' : '#334155';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(px + 3, py + 3, cellSize - 6, cellSize - 6);
        // Stone brick seam
        ctx.beginPath();
        ctx.moveTo(px + 3, py + cellSize / 2);
        ctx.lineTo(px + cellSize - 3, py + cellSize / 2);
        ctx.stroke();
      } else if (terrain === 'door' || terrain === 'locked-door') {
        // Doorframe jambs
        ctx.fillStyle = isDarkMode ? '#334155' : '#475569';
        ctx.fillRect(px + 1, py + cellSize / 2 - 6, 7, 12);
        ctx.fillRect(px + cellSize - 8, py + cellSize / 2 - 6, 7, 12);
        // Wooden or iron-banded door leaf
        ctx.fillStyle = terrain === 'locked-door' ? '#78350f' : '#b45309';
        ctx.fillRect(px + 7, py + cellSize / 2 - 4, cellSize - 14, 8);
        ctx.strokeStyle = terrain === 'locked-door' ? '#cbd5e1' : '#fef3c7';
        ctx.lineWidth = 1.25;
        ctx.strokeRect(px + 7, py + cellSize / 2 - 4, cellSize - 14, 8);
        if (terrain === 'door') {
          // Subtle swing arc
          ctx.strokeStyle = isDarkMode ? 'rgba(251, 191, 36, 0.45)' : 'rgba(180, 83, 9, 0.4)';
          ctx.beginPath();
          ctx.arc(px + 8, py + cellSize / 2, cellSize * 0.42, -Math.PI / 2, 0);
          ctx.stroke();
        } else {
          // Iron lock indicator
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath();
          ctx.arc(px + cellSize / 2, py + cellSize / 2, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (terrain === 'pillar') {
        ctx.fillStyle = isDarkMode ? '#475569' : '#64748b';
        ctx.beginPath();
        ctx.arc(px + cellSize / 2, py + cellSize / 2, cellSize * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = isDarkMode ? '#94a3b8' : '#334155';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(px + cellSize / 2, py + cellSize / 2, cellSize * 0.16, 0, Math.PI * 2);
        ctx.stroke();
      } else if (terrain === 'tree') {
        ctx.fillStyle = isDarkMode ? 'rgba(21, 128, 61, 0.72)' : 'rgba(22, 163, 74, 0.58)';
        ctx.beginPath();
        ctx.arc(px + cellSize / 2, py + cellSize / 2, cellSize * 0.38, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = isDarkMode ? '#4ade80' : '#166534';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#78350f';
        ctx.beginPath();
        ctx.arc(px + cellSize / 2, py + cellSize / 2, 4, 0, Math.PI * 2);
        ctx.fill();
      } else if (terrain === 'boulder') {
        ctx.fillStyle = isDarkMode ? '#57534e' : '#78716c';
        ctx.beginPath();
        ctx.moveTo(px + 10, py + 12);
        ctx.lineTo(px + cellSize - 9, py + 8);
        ctx.lineTo(px + cellSize - 6, py + cellSize - 11);
        ctx.lineTo(px + 13, py + cellSize - 7);
        ctx.lineTo(px + 6, py + cellSize - 17);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = isDarkMode ? '#a8a29e' : '#44403c';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else if (terrain === 'pit') {
        ctx.fillStyle = isDarkMode ? '#020617' : '#0f172a';
        ctx.fillRect(px + 3, py + 3, cellSize - 6, cellSize - 6);
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(px + 7, py + 7, cellSize - 14, cellSize - 14);
        ctx.strokeRect(px + 12, py + 12, cellSize - 24, cellSize - 24);
      } else if (terrain === 'difficult') {
        ctx.fillStyle = isDarkMode
          ? 'rgba(180, 83, 9, 0.38)'
          : 'rgba(217, 119, 6, 0.22)';
        ctx.fillRect(px, py, cellSize, cellSize);
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(px + 8, py + 8);
        ctx.lineTo(px + cellSize - 8, py + cellSize - 8);
        ctx.moveTo(px + cellSize - 8, py + 8);
        ctx.lineTo(px + 8, py + cellSize - 8);
        ctx.stroke();
      } else if (terrain === 'water') {
        ctx.fillStyle = isDarkMode
          ? 'rgba(2, 132, 199, 0.35)'
          : 'rgba(14, 165, 233, 0.24)';
        ctx.fillRect(px, py, cellSize, cellSize);
        ctx.strokeStyle = isDarkMode ? '#38bdf8' : '#0284c7';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(px + 7, py + cellSize * 0.4);
        ctx.quadraticCurveTo(px + cellSize * 0.5, py + cellSize * 0.28, px + cellSize - 7, py + cellSize * 0.4);
        ctx.moveTo(px + 7, py + cellSize * 0.68);
        ctx.quadraticCurveTo(px + cellSize * 0.5, py + cellSize * 0.56, px + cellSize - 7, py + cellSize * 0.68);
        ctx.stroke();
      } else if (terrain === 'hazard') {
        ctx.fillStyle = isDarkMode
          ? 'rgba(220, 38, 38, 0.42)'
          : 'rgba(239, 68, 68, 0.24)';
        ctx.fillRect(px, py, cellSize, cellSize);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(px + cellSize / 2, py + 9);
        ctx.lineTo(px + cellSize - 10, py + cellSize / 2);
        ctx.lineTo(px + cellSize / 2, py + cellSize - 9);
        ctx.lineTo(px + 10, py + cellSize / 2);
        ctx.closePath();
        ctx.stroke();
      }
    }

    // Grid Lines & Coordinates
    ctx.strokeStyle = isDarkMode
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

    // Column & Row Labels
    ctx.fillStyle = isDarkMode ? '#64748b' : '#64748b';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    for (let x = 0; x < room.gridCols; x++) {
      ctx.fillText(getColumnLabel(x), x * cellSize + cellSize / 2, -6);
    }
    ctx.textAlign = 'right';
    for (let y = 0; y < room.gridRows; y++) {
      ctx.fillText(String(y + 1), -6, y * cellSize + cellSize / 2 + 3);
    }

    // Draw AoE Templates
    for (const aoe of room.aoeTemplates) {
      ctx.save();
      ctx.fillStyle = 'rgba(225, 29, 72, 0.18)';
      ctx.strokeStyle = '#e11d48';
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
        ctx.strokeStyle = '#e11d48';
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
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(px, py - 20, 48, 18);
        ctx.fillStyle = '#ffffff';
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

      // Active Turn Halo
      if (isActiveTurn) {
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, radius + 4, 0, Math.PI * 2);
        ctx.stroke();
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

    // Draw Fog of War
    for (const [key, isHidden] of Object.entries(room.fog)) {
      if (!isHidden) continue;
      const [fx, fy] = key.split(',').map(Number);
      if (Number.isNaN(fx) || Number.isNaN(fy)) continue;
      ctx.fillStyle =
        userRole === 'GM'
          ? 'rgba(15, 23, 42, 0.45)'
          : isDarkMode
            ? '#020617'
            : '#1e293b';
      ctx.fillRect(fx * cellSize, fy * cellSize, cellSize, cellSize);
    }

    // Draw Measure Ruler
    if (rulerStart && rulerEnd) {
      const sx = rulerStart.x * cellSize + cellSize / 2;
      const sy = rulerStart.y * cellSize + cellSize / 2;
      const ex = rulerEnd.x * cellSize + cellSize / 2;
      const ey = rulerEnd.y * cellSize + cellSize / 2;
      ctx.strokeStyle = '#be123c';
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
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(midX - 28, midY - 12, 56, 22);
      ctx.fillStyle = '#ffffff';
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
    isPointerDownRef.current = true;
    const cell = clientToGridCell(e.clientX, e.clientY);
    if (!cell) return;

    if (tool === 'select') {
      const hit = room.tokens.find(
        (t) =>
          cell.x >= t.x &&
          cell.x < t.x + t.sizeSquares &&
          cell.y >= t.y &&
          cell.y < t.y + t.sizeSquares
      );
      if (hit) {
        setSelectedTokenId(hit.id);
        setDraggingTokenId(hit.id);
        setDragHoverCell(cell);
      } else if (selectedTokenId) {
        // Tap-to-move friendly for phone & tablet
        onMoveToken(selectedTokenId, cell.x, cell.y);
      }
    } else if (tool === 'terrain') {
      onPaintTerrain(`${cell.x},${cell.y}`, brushTerrain);
    } else if (tool === 'fog') {
      onToggleFog(`${cell.x},${cell.y}`, fogPaintMode === 'hide');
    } else if (tool === 'aoe') {
      setRulerStart(cell);
      setRulerEnd(cell);
    } else if (tool === 'measure') {
      setRulerStart(cell);
      setRulerEnd(cell);
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!room) return;
    const pointerActive = isPointerDownRef.current || e.buttons === 1;
    const cell = clientToGridCell(e.clientX, e.clientY);
    if (!cell) return;

    if (draggingTokenId) {
      setDragHoverCell(cell);
    } else if ((tool === 'measure' || tool === 'aoe') && rulerStart && pointerActive) {
      setRulerEnd(cell);
    } else if (tool === 'terrain' && pointerActive) {
      onPaintTerrain(`${cell.x},${cell.y}`, brushTerrain);
    } else if (tool === 'fog' && pointerActive) {
      onToggleFog(`${cell.x},${cell.y}`, fogPaintMode === 'hide');
    }
  }

  function handlePointerUp(e: React.PointerEvent<HTMLCanvasElement>) {
    isPointerDownRef.current = false;
    if (!room) return;
    const cell = clientToGridCell(e.clientX, e.clientY);

    if (draggingTokenId && cell) {
      onMoveToken(draggingTokenId, cell.x, cell.y);
    }
    setDraggingTokenId(null);
    setDragHoverCell(null);

    if (tool === 'aoe' && rulerStart) {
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

  function handlePointerCancel() {
    isPointerDownRef.current = false;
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

  return (
    <div className="space-y-4">
      {/* Top Room & Multiplayer Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <h1 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
              {room.name}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Room <span className="font-mono-tabular">{room.roomId}</span> ·{' '}
              {connected ? 'Live Sync Active' : 'Reconnecting...'} ·{' '}
              {room.connectedUsers.length} connected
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
          <select
            aria-label="Combat Ruleset"
            value={room.system}
            onChange={(e) => onChangeSystem(e.target.value as GameSystem)}
            className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium"
          >
            {(['5e-2024', '5e-2014', 'pf2e', 'pf1e'] as GameSystem[]).map((sys) => (
              <option key={sys} value={sys}>
                {SYSTEM_LABELS[sys]}
              </option>
            ))}
          </select>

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

      {/* Main VTT Grid + Right Combat Sidebar */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Map Editor + Canvas */}
        <div className="xl:col-span-8 space-y-3">
          {/* Map Editor Toolbar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 sm:p-3 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2">
            <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
              {(
                [
                  ['select', 'Move / Select', 'Move', Hand],
                  ['terrain', 'Obstacles & Terrain', 'Obstacles', Brush],
                  ['fog', 'Fog of War', 'Fog', EyeOff],
                  ['aoe', 'AoE Template', 'AoE', Flame],
                  ['measure', 'Measure Ruler', 'Ruler', Ruler],
                ] as const
              ).map(([id, label, shortLabel, Icon]) => (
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
                onClick={() => setZoom((z) => Math.max(0.45, +(z - 0.15).toFixed(2)))}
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
                onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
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

          {/* Map Size Selector Bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap">
                Map Size:
              </span>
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
                className="min-h-[38px] sm:min-h-[32px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium"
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

          {/* Contextual Sub-Toolbar for Active Tool */}
          {tool === 'terrain' && (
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

          {tool === 'fog' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFogPaintMode('hide')}
                  className={`px-3 py-1 rounded text-xs font-medium ${
                    fogPaintMode === 'hide'
                      ? 'bg-slate-900 text-white dark:bg-rose-700'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  Conceal Tile
                </button>
                <button
                  type="button"
                  onClick={() => setFogPaintMode('reveal')}
                  className={`px-3 py-1 rounded text-xs font-medium ${
                    fogPaintMode === 'reveal'
                      ? 'bg-slate-900 text-white dark:bg-rose-700'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  Reveal Tile
                </button>
              </div>
              <button
                type="button"
                onClick={onClearFog}
                className="text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline"
              >
                Reveal Entire Map
              </button>
            </div>
          )}

          {tool === 'aoe' && (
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
                    Affected tokens: {lastAoEHits.map((t) => t.name).join(', ') || 'None'}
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

          {/* Tactical Grid Canvas Container */}
          <div
            ref={containerRef}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
          >
            <canvas
              ref={canvasRef}
              data-testid="tactical-map-canvas"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
              className="block w-full touch-none cursor-crosshair"
            />
          </div>

          {/* Preset Maps & Cloud Save Bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <MapIcon className="w-4 h-4 text-slate-500" />
              <span className="text-xs font-medium text-slate-500">Maps:</span>
              {savedMaps.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() =>
                    onLoadMapPreset({
                      name: m.name,
                      gridCols: m.gridCols,
                      gridRows: m.gridRows,
                      terrain: m.terrain,
                    })
                  }
                  className="px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  {m.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Save map as..."
                value={newMapName}
                onChange={(e) => setNewMapName(e.target.value)}
                className="w-36 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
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
                  });
                  setNewMapName('');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Save className="w-3.5 h-3.5" />
                Save
              </button>
              <button
                type="button"
                onClick={handleExportMap}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Download className="w-3.5 h-3.5" />
                Export JSON
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel: Initiative Tracker, Selected Token Controls, Shared Combat Log */}
        <div className="xl:col-span-4 space-y-4">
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
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {sortedTokens.map((tok) => {
                const isActive = activeToken?.id === tok.id;
                const isSelected = selectedTokenId === tok.id;
                return (
                  <div
                    key={tok.id}
                    className={`py-2.5 px-2 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-amber-50/80 dark:bg-amber-950/30'
                        : isSelected
                          ? 'bg-slate-50 dark:bg-slate-800/50'
                          : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedTokenId(tok.id)}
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
                            {isActive && (
                              <span className="ml-1.5 text-xs font-normal text-amber-700 dark:text-amber-400">
                                · Active
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                            HP {tok.hpCurrent}/{tok.hpMax} · AC {tok.ac}
                          </div>
                        </div>
                      </button>

                      {/* Action Pips / Quick HP */}
                      <div className="flex items-center gap-1 shrink-0">
                        {room.system === 'pf2e' && (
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
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {selectedToken && (
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 flex items-center justify-between">
                <span>
                  Selected: <strong>{selectedToken.name}</strong> (
                  {String.fromCharCode(65 + selectedToken.x)}
                  {selectedToken.y + 1})
                </span>
                <span>Tap any grid square to move</span>
              </div>
            )}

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
          </div>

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
    </div>
  );
};
