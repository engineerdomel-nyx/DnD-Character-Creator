import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Brush,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Eraser,
  Eye,
  EyeOff,
  FileText,
  FolderOpen,
  Grid2x2,
  ImagePlus,
  Layers,
  Loader2,
  Maximize2,
  Minus,
  Move,
  PaintBucket,
  Plus,
  Redo2,
  Save,
  Square,
  SquareDashed,
  Swords,
  Trash2,
  Undo2,
  Upload,
  UserPlus,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { MonsterCodexSearchPanel } from './MonsterCodexSearchPanel';
import { NpcCodexSearchPanel } from './NpcCodexSearchPanel';
import {
  addMonsterToOnDeck,
  removeMonsterFromOnDeck,
  totalOnDeckCount,
  updateOnDeckQuantity,
} from '../engine/monsterCodex';
import { SYSTEM_SHORT_LABELS } from '../engine/rulesMath';
import type {
  Campaign,
  CustomMapGrid,
  MapBackgroundFit,
  StagedMonsterEntry,
  TacticalMap,
  TerrainType,
} from '../types/ttrpg';
import {
  drawTerrainTile,
  getColumnLabel,
  getFloodFillCells,
  getLineCells,
  getRectBorderCells,
  getRectFillCells,
  MAP_SIZE_PRESETS,
  TERRAIN_PALETTE,
  type GridCoord,
} from '../utils/mapDrawing';
import {
  MapBackgroundAlignModal,
  type MapBackgroundAlignResult,
} from './MapBackgroundAlignModal';
import {
  computePinchMetrics,
  computePinchZoomAndPan,
  getPointerHitRadius,
  type TouchPoint,
} from '../utils/touchGestures';
import {
  clampBackgroundScale,
  computeAutoGridForImage,
  computeBackgroundDrawRect,
  computeGridBoundsForCustomGrids,
  createCustomMapGrid,
  CUSTOM_GRID_COLORS,
  drawCustomMapGrids,
  hitTestCustomMapGrid,
  loadMapBackgroundFromFile,
  MAP_GRID_MAX_COLS,
  MAP_GRID_MAX_ROWS,
  sanitizeCustomMapGrids,
} from '../utils/mapBackgroundLoader';
import {
  applyFogToCellKeys,
  drawFogOfWarLayer,
  getFogStatsForKeys,
  getGridCellKeysForCustomGrid,
  getMainGridAllCellKeys,
  sanitizeFogRecord,
} from '../utils/fogOfWar';

import {
  getMapEditorToolHint,
  isFreeRoamMode,
  toggleMapEditorTool,
  type MapEditorTool,
} from '../utils/mapEditorTools';

type DrawTool = MapEditorTool;

interface MapEditorViewProps {
  savedMaps: TacticalMap[];
  campaigns: Campaign[];
  selectedCampaignId?: string;
  initialDraft?: {
    id?: string;
    name: string;
    description: string;
    gridCols: number;
    gridRows: number;
    terrain: Record<string, TerrainType>;
    fog?: Record<string, boolean>;
    campaignId?: string;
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
  } | null;
  onClearInitialDraft?: () => void;
  onCreateMap: (map: Omit<TacticalMap, 'id'>) => Promise<TacticalMap | null>;
  onUpdateMap: (id: string, map: Partial<TacticalMap>) => Promise<TacticalMap | null>;
  onDeleteMap: (id: string) => Promise<void>;
  onPushMapToCampaign: (
    map: Pick<
      TacticalMap,
      | 'name'
      | 'gridCols'
      | 'gridRows'
      | 'terrain'
      | 'fog'
      | 'backgroundImageUrl'
      | 'backgroundFileName'
      | 'backgroundFileType'
      | 'backgroundOpacity'
      | 'backgroundFit'
      | 'backgroundOffsetX'
      | 'backgroundOffsetY'
      | 'backgroundScale'
      | 'customGrids'
    > & {
      id?: string;
      visibleToPlayers?: boolean;
      stagedMonsters?: StagedMonsterEntry[];
    },
    campaign?: Campaign
  ) => Promise<void>;
  isDarkMode: boolean;
}

const MiniMapPreview: React.FC<{
  map: TacticalMap;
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
    const width = 220;
    const height = 132;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = isDarkMode ? '#111014' : '#F1E8D8';
    ctx.fillRect(0, 0, width, height);

    const cell = Math.min(
      (width - 12) / Math.max(1, map.gridCols),
      (height - 12) / Math.max(1, map.gridRows)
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

    drawCustomMapGrids(ctx, map.customGrids, cell, {
      showLabels: false,
      showHandles: false,
    });
    drawFogOfWarLayer(ctx, map.fog, map.gridCols, map.gridRows, cell, {
      viewerRole: 'GM',
      isDarkMode,
      compact: true,
    });

    ctx.strokeStyle = isDarkMode
      ? 'rgba(148, 163, 184, 0.22)'
      : 'rgba(15, 23, 42, 0.14)';
    ctx.lineWidth = 0.75;
    ctx.strokeRect(0, 0, boardW, boardH);
    ctx.restore();
  }, [map, isDarkMode, bgImg]);

  return (
    <div className="w-full h-32 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950">
      <canvas ref={ref} aria-hidden="true" className="block w-full h-full" />
    </div>
  );
};

export const MapEditorView: React.FC<MapEditorViewProps> = ({
  savedMaps,
  campaigns,
  selectedCampaignId,
  initialDraft,
  onClearInitialDraft,
  onCreateMap,
  onUpdateMap,
  onDeleteMap,
  onPushMapToCampaign,
  isDarkMode,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const bgFileInputRef = useRef<HTMLInputElement | null>(null);
  const bgPdfFileRef = useRef<File | null>(null);

  const isDrawingRef = useRef(false);
  const preStrokeFogRef = useRef<Record<string, boolean> | null>(null);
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
    originX: number;
    originY: number;
  } | null>(null);
  const customGridDragRef = useRef<{
    kind: 'move' | 'resize';
    gridId: string;
    startClientX: number;
    startClientY: number;
    startX: number;
    startY: number;
    originBoardX: number;
    originBoardY: number;
    cellScale: number;
  } | null>(null);
  const strokeModifiedRef = useRef(false);
  const preStrokeTerrainRef = useRef<Record<string, TerrainType> | null>(null);
  const hasAutoFittedRef = useRef<string | null>(null);

  const defaultCampaignId = selectedCampaignId || campaigns[0]?.id || '';

  // Mobile-friendly sub-view (Canvas Editor vs On Deck Creatures & NPCs vs Saved Maps Library)
  const [mobilePanel, setMobilePanel] = useState<'canvas' | 'monsters' | 'library'>('canvas');
  const [codexTab, setCodexTab] = useState<'creatures' | 'npcs'>('creatures');
  const [libraryFilterCampaignId, setLibraryFilterCampaignId] = useState<string>(
    defaultCampaignId || 'all'
  );

  // Map blueprint state
  const [editingMapId, setEditingMapId] = useState<string | null>(null);
  const [mapName, setMapName] = useState<string>('Untitled Battlemap');
  const [mapDescription, setMapDescription] = useState<string>('');
  const [assignedCampaignId, setAssignedCampaignId] =
    useState<string>(defaultCampaignId);
  const [visibleToPlayers, setVisibleToPlayers] = useState<boolean>(true);
  const [gridCols, setGridCols] = useState<number>(16);
  const [gridRows, setGridRows] = useState<number>(12);
  const [customColsInput, setCustomColsInput] = useState<number>(16);
  const [customRowsInput, setCustomRowsInput] = useState<number>(12);
  const [terrain, setTerrain] = useState<Record<string, TerrainType>>({});
  const [fog, setFog] = useState<Record<string, boolean>>({});
  const [fogPaintMode, setFogPaintMode] = useState<'hide' | 'reveal'>('hide');
  const [stagedMonsters, setStagedMonsters] = useState<StagedMonsterEntry[]>([]);
  const [customGrids, setCustomGrids] = useState<CustomMapGrid[]>([]);
  const [selectedCustomGridId, setSelectedCustomGridId] = useState<string | null>(null);

  // Map background layer state (Image or PDF)
  const [backgroundImageUrl, setBackgroundImageUrl] = useState<string | undefined>(undefined);
  const [backgroundFileName, setBackgroundFileName] = useState<string | undefined>(undefined);
  const [backgroundFileType, setBackgroundFileType] = useState<'image' | 'pdf' | undefined>(undefined);
  const [backgroundOpacity, setBackgroundOpacity] = useState<number>(0.85);
  const [backgroundFit, setBackgroundFit] = useState<MapBackgroundFit>('stretch');
  const [backgroundOffsetX, setBackgroundOffsetX] = useState<number>(0);
  const [backgroundOffsetY, setBackgroundOffsetY] = useState<number>(0);
  const [backgroundScale, setBackgroundScale] = useState<number>(1);
  const [pdfPageCount, setPdfPageCount] = useState<number>(0);
  const [pdfPageNumber, setPdfPageNumber] = useState<number>(1);
  const [bgLoading, setBgLoading] = useState<boolean>(false);
  const [bgError, setBgError] = useState<string>('');
  const [bgImageEl, setBgImageEl] = useState<HTMLImageElement | null>(null);
  const [pendingBgAlign, setPendingBgAlign] = useState<{
    dataUrl: string;
    fileName?: string;
    fileType: 'image' | 'pdf';
    width: number;
    height: number;
    pageCount: number;
    pageNumber: number;
    pdfFile: File | null;
    initialGridCols: number;
    initialGridRows: number;
    initialFit: MapBackgroundFit;
    initialOpacity: number;
    initialOffsetX: number;
    initialOffsetY: number;
    initialScale: number;
  } | null>(null);

  // Undo / Redo history
  const [undoStack, setUndoStack] = useState<Record<string, TerrainType>[]>([]);
  const [redoStack, setRedoStack] = useState<Record<string, TerrainType>[]>([]);

  // Drawing tool state
  const [tool, setTool] = useState<DrawTool | null>(null);
  const [brushTerrain, setBrushTerrain] = useState<TerrainType>('wall');
  const [dragStartCell, setDragStartCell] = useState<GridCoord | null>(null);
  const [dragEndCell, setDragEndCell] = useState<GridCoord | null>(null);
  const [hoverCell, setHoverCell] = useState<GridCoord | null>(null);

  // Viewport transform
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [containerWidth, setContainerWidth] = useState<number>(0);

  // Feedback
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [saving, setSaving] = useState(false);

  const cellSize = 42;

  function showStatus(msg: string) {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? '' : prev));
    }, 3800);
  }

  // Load cached HTMLImageElement whenever backgroundImageUrl changes
  useEffect(() => {
    if (!backgroundImageUrl) {
      setBgImageEl(null);
      return;
    }
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled) setBgImageEl(img);
    };
    img.onerror = () => {
      if (!cancelled) setBgImageEl(null);
    };
    img.src = backgroundImageUrl;
    return () => {
      cancelled = true;
    };
  }, [backgroundImageUrl]);

  // Keep Map Editor scoped to the selected campaign when switching campaigns
  useEffect(() => {
    const nextCampId = selectedCampaignId || campaigns[0]?.id || '';
    if (!nextCampId) return;
    setLibraryFilterCampaignId(nextCampId);
    if (!editingMapId || !assignedCampaignId) {
      setAssignedCampaignId(nextCampId);
    }
  }, [selectedCampaignId, campaigns]);

  // Hydrate when launched with an initial draft (e.g. from Campaigns card or Combat Table)
  useEffect(() => {
    if (!initialDraft) return;
    setEditingMapId(initialDraft.id ?? null);
    setMapName(initialDraft.name);
    setMapDescription(initialDraft.description);
    setGridCols(initialDraft.gridCols);
    setGridRows(initialDraft.gridRows);
    setCustomColsInput(initialDraft.gridCols);
    setCustomRowsInput(initialDraft.gridRows);
    setTerrain({ ...initialDraft.terrain });
    setFog(
      sanitizeFogRecord(
        initialDraft.fog,
        initialDraft.gridCols,
        initialDraft.gridRows
      )
    );
    setAssignedCampaignId(
      initialDraft.campaignId || selectedCampaignId || campaigns[0]?.id || ''
    );
    setVisibleToPlayers(initialDraft.visibleToPlayers !== false);
    setStagedMonsters(
      Array.isArray(initialDraft.stagedMonsters)
        ? initialDraft.stagedMonsters.map((m) => ({ ...m }))
        : []
    );
    setBackgroundImageUrl(initialDraft.backgroundImageUrl);
    setBackgroundFileName(initialDraft.backgroundFileName);
    setBackgroundFileType(initialDraft.backgroundFileType);
    setBackgroundOpacity(initialDraft.backgroundOpacity ?? 0.85);
    setBackgroundFit(initialDraft.backgroundFit ?? 'stretch');
    setBackgroundOffsetX(initialDraft.backgroundOffsetX ?? 0);
    setBackgroundOffsetY(initialDraft.backgroundOffsetY ?? 0);
    setBackgroundScale(initialDraft.backgroundScale ?? 1);
    const draftGrids = sanitizeCustomMapGrids(initialDraft.customGrids);
    setCustomGrids(draftGrids);
    setSelectedCustomGridId(draftGrids[0]?.id ?? null);
    setPendingBgAlign(null);
    bgPdfFileRef.current = null;
    setPdfPageCount(0);
    setPdfPageNumber(1);
    setBgError('');
    setUndoStack([]);
    setRedoStack([]);
    setMobilePanel('canvas');
    hasAutoFittedRef.current = null;
    onClearInitialDraft?.();
  }, [initialDraft, onClearInitialDraft, selectedCampaignId, campaigns]);

  // Responsive container observer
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
  }, [mobilePanel]);

  function getCanvasHeight(width: number, rows: number) {
    if (width < 640) {
      return Math.max(320, Math.min(440, Math.round(rows * cellSize * zoom) + 44));
    }
    return Math.max(460, Math.min(600, rows * cellSize + 40));
  }

  function fitCanvasToView(cols = gridCols) {
    const width = containerRef.current?.clientWidth || containerWidth || 800;
    const gridPixelW = cols * cellSize;
    const fitted =
      width < gridPixelW + 32
        ? Math.max(0.4, Math.min(1, +((width - 28) / gridPixelW).toFixed(2)))
        : 1;
    setZoom(fitted);
    setPan({ x: 0, y: 0 });
  }

  // Auto-fit on map size change or initial mobile load
  useEffect(() => {
    if (containerWidth <= 0) return;
    const key = `${gridCols}x${gridRows}-${editingMapId ?? 'new'}`;
    if (hasAutoFittedRef.current === key) return;
    hasAutoFittedRef.current = key;
    fitCanvasToView(gridCols);
  }, [containerWidth, gridCols, gridRows, editingMapId]);

  function pushUndoSnapshot(snapshot: Record<string, TerrainType>) {
    setUndoStack((prev) => [...prev.slice(-29), snapshot]);
    setRedoStack([]);
  }

  function handleUndo() {
    setUndoStack((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setRedoStack((r) => [...r.slice(-29), { ...terrain }]);
      setTerrain(last);
      return prev.slice(0, -1);
    });
  }

  function handleRedo() {
    setRedoStack((prev) => {
      if (prev.length === 0) return prev;
      const next = prev[prev.length - 1];
      setUndoStack((u) => [...u.slice(-29), { ...terrain }]);
      setTerrain(next);
      return prev.slice(0, -1);
    });
  }

  function applyGridSize(nextCols: number, nextRows: number) {
    const clampedCols = Math.max(8, Math.min(36, Math.round(nextCols || 16)));
    const clampedRows = Math.max(8, Math.min(30, Math.round(nextRows || 12)));
    pushUndoSnapshot({ ...terrain });
    setGridCols(clampedCols);
    setGridRows(clampedRows);
    setCustomColsInput(clampedCols);
    setCustomRowsInput(clampedRows);
    setTerrain((prev) => {
      const pruned: Record<string, TerrainType> = {};
      for (const [key, val] of Object.entries(prev)) {
        const [cx, cy] = key.split(',').map(Number);
        if (cx >= 0 && cx < clampedCols && cy >= 0 && cy < clampedRows) {
          pruned[key] = val;
        }
      }
      return pruned;
    });
    setFog((prev) => sanitizeFogRecord(prev, clampedCols, clampedRows));
    hasAutoFittedRef.current = null;
  }

  function handleAddPerimeterWalls() {
    pushUndoSnapshot({ ...terrain });
    setTerrain((prev) => {
      const next = { ...prev };
      for (let x = 0; x < gridCols; x++) {
        next[`${x},0`] = 'wall';
        next[`${x},${gridRows - 1}`] = 'wall';
      }
      for (let y = 0; y < gridRows; y++) {
        next[`0,${y}`] = 'wall';
        next[`${gridCols - 1},${y}`] = 'wall';
      }
      // Leave convenient doorway on south wall center
      const midX = Math.floor(gridCols / 2);
      next[`${midX},${gridRows - 1}`] = 'door';
      return next;
    });
    showStatus('Added outer stone walls with a southern entrance door.');
  }

  function handleClearCanvas() {
    if (Object.keys(terrain).length === 0) return;
    pushUndoSnapshot({ ...terrain });
    setTerrain({});
    showStatus('Cleared all tiles on the map.');
  }

  function handleStartBlankMap() {
    setEditingMapId(null);
    setMapName('New Battlemap');
    setMapDescription('');
    setAssignedCampaignId(selectedCampaignId || campaigns[0]?.id || '');
    setVisibleToPlayers(true);
    setGridCols(16);
    setGridRows(12);
    setCustomColsInput(16);
    setCustomRowsInput(12);
    setTerrain({});
    setFog({});
    setStagedMonsters([]);
    setBackgroundImageUrl(undefined);
    setBackgroundFileName(undefined);
    setBackgroundFileType(undefined);
    setBackgroundOpacity(0.85);
    setBackgroundFit('stretch');
    setBackgroundOffsetX(0);
    setBackgroundOffsetY(0);
    setBackgroundScale(1);
    setCustomGrids([]);
    setSelectedCustomGridId(null);
    setPendingBgAlign(null);
    bgPdfFileRef.current = null;
    setPdfPageCount(0);
    setPdfPageNumber(1);
    setBgError('');
    setUndoStack([]);
    setRedoStack([]);
    hasAutoFittedRef.current = null;
    setMobilePanel('canvas');
    showStatus('Started a fresh 16×12 blank canvas.');
  }

  function handleLoadMapForEditing(map: TacticalMap) {
    setEditingMapId(map.id);
    setMapName(map.name);
    setMapDescription(map.description);
    setGridCols(map.gridCols);
    setGridRows(map.gridRows);
    setCustomColsInput(map.gridCols);
    setCustomRowsInput(map.gridRows);
    setTerrain({ ...map.terrain });
    setFog(sanitizeFogRecord(map.fog, map.gridCols, map.gridRows));
    setStagedMonsters(
      Array.isArray(map.stagedMonsters)
        ? map.stagedMonsters.map((m) => ({ ...m }))
        : []
    );
    setAssignedCampaignId(
      map.campaignId || selectedCampaignId || campaigns[0]?.id || ''
    );
    setVisibleToPlayers(map.visibleToPlayers !== false);
    setBackgroundImageUrl(map.backgroundImageUrl);
    setBackgroundFileName(map.backgroundFileName);
    setBackgroundFileType(map.backgroundFileType);
    setBackgroundOpacity(map.backgroundOpacity ?? 0.85);
    setBackgroundFit(map.backgroundFit ?? 'stretch');
    setBackgroundOffsetX(map.backgroundOffsetX ?? 0);
    setBackgroundOffsetY(map.backgroundOffsetY ?? 0);
    setBackgroundScale(map.backgroundScale ?? 1);
    const loadedGrids = sanitizeCustomMapGrids(map.customGrids);
    setCustomGrids(loadedGrids);
    setSelectedCustomGridId(loadedGrids[0]?.id ?? null);
    setPendingBgAlign(null);
    bgPdfFileRef.current = null;
    setPdfPageCount(0);
    setPdfPageNumber(1);
    setBgError('');
    setUndoStack([]);
    setRedoStack([]);
    hasAutoFittedRef.current = null;
    setMobilePanel('canvas');
    showStatus(`Loaded "${map.name}" into the Map Editor.`);
  }

  async function handleSelectBackgroundFile(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBgLoading(true);
    setBgError('');
    try {
      const result = await loadMapBackgroundFromFile(file, 1);
      const autoGrid = computeAutoGridForImage(result.width, result.height);
      setPendingBgAlign({
        dataUrl: result.dataUrl,
        fileName: result.fileName,
        fileType: result.fileType,
        width: result.width,
        height: result.height,
        pageCount: result.pageCount ?? 1,
        pageNumber: result.pageNumber ?? 1,
        pdfFile: result.fileType === 'pdf' ? file : null,
        initialGridCols: autoGrid.gridCols,
        initialGridRows: autoGrid.gridRows,
        initialFit: 'contain',
        initialOpacity: backgroundOpacity,
        initialOffsetX: 0,
        initialOffsetY: 0,
        initialScale: 1,
      });
      setMobilePanel('canvas');
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Failed to load map background.';
      setBgError(msg);
      showStatus(msg);
    } finally {
      setBgLoading(false);
    }
  }

  async function handleChangePendingPdfPage(nextPage: number) {
    if (!pendingBgAlign?.pdfFile || pendingBgAlign.pageCount <= 1) return;
    const clamped = Math.max(1, Math.min(pendingBgAlign.pageCount, nextPage));
    if (clamped === pendingBgAlign.pageNumber) return;
    setBgLoading(true);
    setBgError('');
    try {
      const result = await loadMapBackgroundFromFile(
        pendingBgAlign.pdfFile,
        clamped
      );
      const autoGrid = computeAutoGridForImage(result.width, result.height);
      setPendingBgAlign((prev) =>
        prev
          ? {
              ...prev,
              dataUrl: result.dataUrl,
              width: result.width,
              height: result.height,
              pageCount: result.pageCount ?? prev.pageCount,
              pageNumber: result.pageNumber ?? clamped,
              initialGridCols: autoGrid.gridCols,
              initialGridRows: autoGrid.gridRows,
            }
          : null
      );
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Failed to render PDF page.';
      setBgError(msg);
    } finally {
      setBgLoading(false);
    }
  }

  function handleApplyPendingBackground(aligned: MapBackgroundAlignResult) {
    if (!pendingBgAlign) return;
    setBackgroundImageUrl(pendingBgAlign.dataUrl);
    setBackgroundFileName(pendingBgAlign.fileName);
    setBackgroundFileType(pendingBgAlign.fileType);
    setBackgroundFit(aligned.backgroundFit);
    setBackgroundOpacity(aligned.backgroundOpacity);
    setBackgroundOffsetX(aligned.backgroundOffsetX);
    setBackgroundOffsetY(aligned.backgroundOffsetY);
    setBackgroundScale(aligned.backgroundScale);
    const nextGrids = sanitizeCustomMapGrids(aligned.customGrids);
    setCustomGrids(nextGrids);
    setSelectedCustomGridId(nextGrids[0]?.id ?? null);
    if (pendingBgAlign.fileType === 'pdf') {
      bgPdfFileRef.current = pendingBgAlign.pdfFile ?? bgPdfFileRef.current;
      setPdfPageCount(pendingBgAlign.pageCount);
      setPdfPageNumber(pendingBgAlign.pageNumber);
    } else {
      bgPdfFileRef.current = null;
      setPdfPageCount(0);
      setPdfPageNumber(1);
    }
    if (aligned.gridCols !== gridCols || aligned.gridRows !== gridRows) {
      applyGridSize(aligned.gridCols, aligned.gridRows);
    }
    const labelName = pendingBgAlign.fileName || 'Map Background';
    setPendingBgAlign(null);
    setMobilePanel('canvas');
    showStatus(
      `Applied "${labelName}" aligned to ${aligned.gridCols}×${aligned.gridRows} grid${
        nextGrids.length > 0 ? ` with ${nextGrids.length} custom grid${nextGrids.length === 1 ? '' : 's'}` : ''
      }.`
    );
  }

  function handleInsertCustomGrid() {
    const created = createCustomMapGrid(customGrids, gridCols, gridRows);
    setCustomGrids((prev) => [...prev, created]);
    setSelectedCustomGridId(created.id);
    setTool('grids');
    showStatus(`Inserted "${created.label}" (${created.cols}×${created.rows}). Drag it on the map to position.`);
  }

  function handleUpdateCustomGrid(id: string, patch: Partial<CustomMapGrid>) {
    setCustomGrids((prev) => prev.map((g) => (g.id === id ? { ...g, ...patch } : g)));
  }

  function handleDuplicateCustomGrid(source: CustomMapGrid) {
    const dup = createCustomMapGrid(customGrids, gridCols, gridRows, {
      label: `${source.label} Copy`,
      cols: source.cols,
      rows: source.rows,
      cellScale: source.cellScale,
      color: source.color,
      opacity: source.opacity,
      x: Math.min(Math.max(0, gridCols - 2), +(source.x + 1.5).toFixed(2)),
      y: Math.min(Math.max(0, gridRows - 2), +(source.y + 1.5).toFixed(2)),
    });
    setCustomGrids((prev) => [...prev, dup]);
    setSelectedCustomGridId(dup.id);
    setTool('grids');
  }

  function handleDeleteCustomGrid(id: string) {
    setCustomGrids((prev) => {
      const next = prev.filter((g) => g.id !== id);
      if (selectedCustomGridId === id) {
        setSelectedCustomGridId(next[0]?.id ?? null);
      }
      return next;
    });
  }

  function handleExpandMapForCustomGrids() {
    const bounds = computeGridBoundsForCustomGrids(gridCols, gridRows, customGrids);
    if (bounds.expanded) {
      applyGridSize(bounds.gridCols, bounds.gridRows);
      showStatus(`Expanded main map to ${bounds.gridCols}×${bounds.gridRows} to enclose all custom grids.`);
    }
  }

  function handleAdjustBackgroundScale(nextScale: number) {
    setBackgroundScale(clampBackgroundScale(nextScale));
  }

  function handleOpenAlignExistingBackground() {
    if (!backgroundImageUrl) return;
    const natW = bgImageEl?.naturalWidth || gridCols * 64;
    const natH = bgImageEl?.naturalHeight || gridRows * 64;
    setPendingBgAlign({
      dataUrl: backgroundImageUrl,
      fileName: backgroundFileName,
      fileType: backgroundFileType ?? 'image',
      width: natW,
      height: natH,
      pageCount: pdfPageCount,
      pageNumber: pdfPageNumber,
      pdfFile: bgPdfFileRef.current,
      initialGridCols: gridCols,
      initialGridRows: gridRows,
      initialFit: backgroundFit,
      initialOpacity: backgroundOpacity,
      initialOffsetX: backgroundOffsetX,
      initialOffsetY: backgroundOffsetY,
      initialScale: backgroundScale,
    });
  }

  async function handleChangePdfPage(nextPage: number) {
    const pdfFile = bgPdfFileRef.current;
    if (!pdfFile || pdfPageCount <= 1) return;
    const clamped = Math.max(1, Math.min(pdfPageCount, nextPage));
    if (clamped === pdfPageNumber) return;
    setBgLoading(true);
    setBgError('');
    try {
      const result = await loadMapBackgroundFromFile(pdfFile, clamped);
      setBackgroundImageUrl(result.dataUrl);
      setPdfPageNumber(result.pageNumber ?? clamped);
      setPdfPageCount(result.pageCount ?? pdfPageCount);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Failed to render PDF page.';
      setBgError(msg);
    } finally {
      setBgLoading(false);
    }
  }

  function handleRemoveBackground() {
    setBackgroundImageUrl(undefined);
    setBackgroundFileName(undefined);
    setBackgroundFileType(undefined);
    setBackgroundOffsetX(0);
    setBackgroundOffsetY(0);
    setBackgroundScale(1);
    setPendingBgAlign(null);
    bgPdfFileRef.current = null;
    setPdfPageCount(0);
    setPdfPageNumber(1);
    setBgError('');
    showStatus('Removed map background layer.');
  }

  const previewCells = useMemo<GridCoord[]>(() => {
    if (!dragStartCell || !dragEndCell) return [];
    if (tool === 'line') return getLineCells(dragStartCell, dragEndCell);
    if (tool === 'room') return getRectBorderCells(dragStartCell, dragEndCell);
    if (tool === 'rect') return getRectFillCells(dragStartCell, dragEndCell);
    return [];
  }, [tool, dragStartCell, dragEndCell]);

  // Draw Interactive Editor Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const width = container.clientWidth || containerWidth;
    if (width <= 0) return;
    const height = getCanvasHeight(width, gridRows);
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

    const gridPixelW = gridCols * cellSize;
    const gridPixelH = gridRows * cellSize;
    const offsetX = Math.max(18, (width - gridPixelW * zoom) / 2) + pan.x;
    const offsetY = Math.max(22, (height - gridPixelH * zoom) / 2) + pan.y;

    ctx.translate(offsetX, offsetY);
    ctx.scale(zoom, zoom);

    // Floor board
    ctx.fillStyle = isDarkMode ? '#1B1921' : '#ffffff';
    ctx.fillRect(0, 0, gridPixelW, gridPixelH);

    // Optional Map Background Layer (Image or PDF page)
    if (bgImageEl && bgImageEl.naturalWidth > 0 && bgImageEl.naturalHeight > 0) {
      const drawRect = computeBackgroundDrawRect(
        bgImageEl.naturalWidth,
        bgImageEl.naturalHeight,
        gridPixelW,
        gridPixelH,
        backgroundFit,
        {
          gridCols,
          gridRows,
          offsetX: backgroundOffsetX,
          offsetY: backgroundOffsetY,
          scale: backgroundScale,
        }
      );
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, gridPixelW, gridPixelH);
      ctx.clip();
      ctx.globalAlpha = backgroundOpacity;
      ctx.drawImage(
        bgImageEl,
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

    // Terrain tiles
    for (const [key, t] of Object.entries(terrain)) {
      const [cx, cy] = key.split(',').map(Number);
      if (Number.isNaN(cx) || Number.isNaN(cy)) continue;
      if (cx < 0 || cy < 0 || cx >= gridCols || cy >= gridRows) continue;
      drawTerrainTile(ctx, cx * cellSize, cy * cellSize, cellSize, t, isDarkMode);
    }

    // Live shape drag preview (Room Box / Filled Rect / Line)
    if (previewCells.length > 0) {
      const previewType: TerrainType =
        tool === 'erase' ? 'none' : brushTerrain;
      ctx.save();
      ctx.globalAlpha = 0.65;
      for (const c of previewCells) {
        if (previewType === 'none') {
          ctx.fillStyle = 'rgba(232, 91, 36, 0.25)';
          ctx.fillRect(c.x * cellSize, c.y * cellSize, cellSize, cellSize);
        } else {
          drawTerrainTile(
            ctx,
            c.x * cellSize,
            c.y * cellSize,
            cellSize,
            previewType,
            isDarkMode
          );
        }
        ctx.strokeStyle = previewType === 'none' ? '#E85B24' : '#D99A32';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(
          c.x * cellSize + 1,
          c.y * cellSize + 1,
          cellSize - 2,
          cellSize - 2
        );
      }
      ctx.restore();
    }

    // Grid lines (slightly stronger contrast when a background image/PDF is present)
    ctx.strokeStyle = bgImageEl
      ? isDarkMode
        ? 'rgba(241, 232, 216, 0.32)'
        : 'rgba(17, 16, 20, 0.28)'
      : isDarkMode
        ? 'rgba(212, 200, 180, 0.14)'
        : 'rgba(17, 16, 20, 0.1)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= gridCols; x++) {
      ctx.beginPath();
      ctx.moveTo(x * cellSize, 0);
      ctx.lineTo(x * cellSize, gridPixelH);
      ctx.stroke();
    }
    for (let y = 0; y <= gridRows; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * cellSize);
      ctx.lineTo(gridPixelW, y * cellSize);
      ctx.stroke();
    }

    // Multi-area Custom Grids overlay
    drawCustomMapGrids(ctx, customGrids, cellSize, {
      selectedId: tool === 'grids' ? selectedCustomGridId : null,
      showLabels: true,
      showHandles: tool === 'grids',
    });

    // Fog of War overlay (DM translucent hatched mist so underlying map stays visible)
    drawFogOfWarLayer(ctx, fog, gridCols, gridRows, cellSize, {
      viewerRole: 'GM',
      isDarkMode,
    });

    // Hover indicator
    if (hoverCell && tool !== null && tool !== 'grids') {
      ctx.strokeStyle = tool === 'fog' ? '#8D54CF' : '#D99A32';
      ctx.lineWidth = 2;
      ctx.strokeRect(
        hoverCell.x * cellSize + 1,
        hoverCell.y * cellSize + 1,
        cellSize - 2,
        cellSize - 2
      );
    }

    // Coordinates
    ctx.fillStyle = isDarkMode ? '#A99E8D' : '#64748b';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    for (let x = 0; x < gridCols; x++) {
      ctx.fillText(getColumnLabel(x), x * cellSize + cellSize / 2, -6);
    }
    ctx.textAlign = 'right';
    for (let y = 0; y < gridRows; y++) {
      ctx.fillText(String(y + 1), -6, y * cellSize + cellSize / 2 + 3);
    }

    ctx.restore();
  }, [
    gridCols,
    gridRows,
    terrain,
    fog,
    zoom,
    pan,
    containerWidth,
    isDarkMode,
    previewCells,
    hoverCell,
    tool,
    brushTerrain,
    bgImageEl,
    backgroundOpacity,
    backgroundFit,
    backgroundOffsetX,
    backgroundOffsetY,
    backgroundScale,
    customGrids,
    selectedCustomGridId,
  ]);

  function clientToBoardPx(clientX: number, clientY: number): { x: number; y: number } | null {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return null;
    const rect = canvas.getBoundingClientRect();
    const width = container.clientWidth || containerWidth;
    const height = getCanvasHeight(width, gridRows);
    const gridPixelW = gridCols * cellSize;
    const gridPixelH = gridRows * cellSize;
    const offsetX = Math.max(18, (width - gridPixelW * zoom) / 2) + pan.x;
    const offsetY = Math.max(22, (height - gridPixelH * zoom) / 2) + pan.y;

    return {
      x: (clientX - rect.left - offsetX) / zoom,
      y: (clientY - rect.top - offsetY) / zoom,
    };
  }

  function clientToGridCell(clientX: number, clientY: number): GridCoord | null {
    const boardPt = clientToBoardPx(clientX, clientY);
    if (!boardPt) return null;
    const gx = Math.floor(boardPt.x / cellSize);
    const gy = Math.floor(boardPt.y / cellSize);
    if (gx < 0 || gy < 0 || gx >= gridCols || gy >= gridRows) return null;
    return { x: gx, y: gy };
  }

  function paintSingleCell(cell: GridCoord, paintType: TerrainType) {
    const key = `${cell.x},${cell.y}`;
    setTerrain((prev) => {
      const current = prev[key] ?? 'none';
      if (current === paintType) return prev;
      strokeModifiedRef.current = true;
      const next = { ...prev };
      if (paintType === 'none') {
        delete next[key];
      } else {
        next[key] = paintType;
      }
      return next;
    });
  }

  function paintSingleFogCell(cell: GridCoord, hidden: boolean) {
    const key = `${cell.x},${cell.y}`;
    setFog((prev) => {
      const currentlyHidden = Boolean(prev[key]);
      if (currentlyHidden === hidden) return prev;
      const next = { ...prev };
      if (hidden) {
        next[key] = true;
      } else {
        delete next[key];
      }
      return next;
    });
  }

  function handleCoverAllFog() {
    const allKeys = getMainGridAllCellKeys(gridCols, gridRows);
    setFog(applyFogToCellKeys({}, allKeys, true));
    showStatus('Covered the entire map in Fog of War.');
  }

  function handleClearAllFog() {
    setFog({});
    showStatus('Removed Fog of War from the entire map.');
  }

  function handleSetGridFog(keys: string[], hidden: boolean, label: string) {
    if (keys.length === 0) return;
    setFog((prev) => applyFogToCellKeys(prev, keys, hidden));
    showStatus(
      hidden
        ? `Covered "${label}" with Fog of War.`
        : `Removed Fog of War from "${label}".`
    );
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {
      // ignore if pointer is not actively capturable (e.g. canceled touch or synthetic event)
    }
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // Two-finger tablet/mobile pinch-zoom & pan: safely cancel active single-finger drawing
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
      if (isDrawingRef.current) {
        if (preStrokeTerrainRef.current) {
          setTerrain(preStrokeTerrainRef.current);
          preStrokeTerrainRef.current = null;
          strokeModifiedRef.current = false;
        }
        if (preStrokeFogRef.current) {
          setFog(preStrokeFogRef.current);
          preStrokeFogRef.current = null;
        }
      }
      isDrawingRef.current = false;
      primaryPointerIdRef.current = null;
      panStartRef.current = null;
      customGridDragRef.current = null;
      setDragStartCell(null);
      setDragEndCell(null);
      return;
    }

    primaryPointerIdRef.current = e.pointerId;

    if (isFreeRoamMode(tool)) {
      panStartRef.current = {
        clientX: e.clientX,
        clientY: e.clientY,
        originX: pan.x,
        originY: pan.y,
      };
      return;
    }

    if (tool === 'grids') {
      const boardPt = clientToBoardPx(e.clientX, e.clientY);
      if (boardPt) {
        const hit = hitTestCustomMapGrid(
          boardPt.x,
          boardPt.y,
          customGrids,
          cellSize,
          getPointerHitRadius(e.pointerType, 13) / Math.max(0.4, zoom)
        );
        if (hit) {
          setSelectedCustomGridId(hit.grid.id);
          customGridDragRef.current = {
            kind: hit.handle === 'se' ? 'resize' : 'move',
            gridId: hit.grid.id,
            startClientX: e.clientX,
            startClientY: e.clientY,
            startX: hit.grid.x,
            startY: hit.grid.y,
            originBoardX: hit.grid.x * cellSize,
            originBoardY: hit.grid.y * cellSize,
            cellScale: hit.grid.cellScale,
          };
          return;
        }
      }
      return;
    }

    const cell = clientToGridCell(e.clientX, e.clientY);
    if (!cell) return;
    setHoverCell(cell);

    if (tool === 'fog') {
      isDrawingRef.current = true;
      preStrokeFogRef.current = { ...fog };
      paintSingleFogCell(cell, fogPaintMode === 'hide');
      return;
    }

    if (tool === 'fill') {
      const targetTerrain: TerrainType = brushTerrain;
      const cells = getFloodFillCells(cell, gridCols, gridRows, terrain, targetTerrain);
      if (cells.length > 0) {
        pushUndoSnapshot({ ...terrain });
        setTerrain((prev) => {
          const next = { ...prev };
          for (const c of cells) {
            const key = `${c.x},${c.y}`;
            if (targetTerrain === 'none') delete next[key];
            else next[key] = targetTerrain;
          }
          return next;
        });
      }
      return;
    }

    if (tool === 'brush' || tool === 'erase') {
      isDrawingRef.current = true;
      strokeModifiedRef.current = false;
      preStrokeTerrainRef.current = { ...terrain };
      paintSingleCell(cell, tool === 'erase' ? 'none' : brushTerrain);
      return;
    }

    if (tool === 'room' || tool === 'rect' || tool === 'line') {
      isDrawingRef.current = true;
      setDragStartCell(cell);
      setDragEndCell(cell);
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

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
        minZoom: 0.45,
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

    if (isFreeRoamMode(tool) && panStartRef.current) {
      const dx = e.clientX - panStartRef.current.clientX;
      const dy = e.clientY - panStartRef.current.clientY;
      setPan({
        x: panStartRef.current.originX + dx,
        y: panStartRef.current.originY + dy,
      });
      return;
    }

    if (tool === 'grids' && customGridDragRef.current) {
      const drag = customGridDragRef.current;
      if (drag.kind === 'move') {
        const dxSq = (e.clientX - drag.startClientX) / (cellSize * zoom);
        const dySq = (e.clientY - drag.startClientY) / (cellSize * zoom);
        const snappedX = Math.round((drag.startX + dxSq) * 4) / 4;
        const snappedY = Math.round((drag.startY + dySq) * 4) / 4;
        handleUpdateCustomGrid(drag.gridId, {
          x: +Math.max(-4, Math.min(MAP_GRID_MAX_COLS - 2, snappedX)).toFixed(2),
          y: +Math.max(-4, Math.min(MAP_GRID_MAX_ROWS - 2, snappedY)).toFixed(2),
        });
      } else {
        const boardPt = clientToBoardPx(e.clientX, e.clientY);
        if (boardPt) {
          const sqPx = Math.max(4, cellSize * drag.cellScale);
          const nextCols = Math.max(
            2,
            Math.min(MAP_GRID_MAX_COLS, Math.round((boardPt.x - drag.originBoardX) / sqPx))
          );
          const nextRows = Math.max(
            2,
            Math.min(MAP_GRID_MAX_ROWS, Math.round((boardPt.y - drag.originBoardY) / sqPx))
          );
          handleUpdateCustomGrid(drag.gridId, { cols: nextCols, rows: nextRows });
        }
      }
      return;
    }

    const cell = clientToGridCell(e.clientX, e.clientY);
    setHoverCell(cell);
    if (!cell || !isDrawingRef.current) return;

    if (tool === 'fog') {
      paintSingleFogCell(cell, fogPaintMode === 'hide');
    } else if (tool === 'brush' || tool === 'erase') {
      paintSingleCell(cell, tool === 'erase' ? 'none' : brushTerrain);
    } else if (tool === 'room' || tool === 'rect' || tool === 'line') {
      setDragEndCell(cell);
    }
  }

  function finalizeStroke(e?: React.PointerEvent<HTMLCanvasElement>) {
    if (e) {
      activePointersRef.current.delete(e.pointerId);
      try {
        e.currentTarget.releasePointerCapture?.(e.pointerId);
      } catch {
        // ignore if already released
      }
    } else {
      activePointersRef.current.clear();
    }

    if (pinchStartRef.current) {
      if (activePointersRef.current.size < 2) {
        pinchStartRef.current = null;
      }
      primaryPointerIdRef.current = null;
      return;
    }

    primaryPointerIdRef.current = null;

    if (customGridDragRef.current) {
      customGridDragRef.current = null;
      return;
    }
    if (panStartRef.current) {
      panStartRef.current = null;
      return;
    }
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;

    if (tool === 'fog') {
      preStrokeFogRef.current = null;
      return;
    }

    if (tool === 'brush' || tool === 'erase') {
      if (strokeModifiedRef.current && preStrokeTerrainRef.current) {
        pushUndoSnapshot(preStrokeTerrainRef.current);
      }
      preStrokeTerrainRef.current = null;
      strokeModifiedRef.current = false;
      return;
    }

    if (
      (tool === 'room' || tool === 'rect' || tool === 'line') &&
      dragStartCell &&
      dragEndCell
    ) {
      const cells =
        tool === 'line'
          ? getLineCells(dragStartCell, dragEndCell)
          : tool === 'room'
            ? getRectBorderCells(dragStartCell, dragEndCell)
            : getRectFillCells(dragStartCell, dragEndCell);

      if (cells.length > 0) {
        pushUndoSnapshot({ ...terrain });
        setTerrain((prev) => {
          const next = { ...prev };
          for (const c of cells) {
            const key = `${c.x},${c.y}`;
            if (brushTerrain === 'none') delete next[key];
            else next[key] = brushTerrain;
          }
          return next;
        });
      }
      setDragStartCell(null);
      setDragEndCell(null);
    }
  }

  async function handleSaveMap(saveAsNew = false) {
    const cleanName = mapName.trim() || 'Untitled Battlemap';
    const targetCampaignId =
      assignedCampaignId || selectedCampaignId || campaigns[0]?.id || undefined;
    const bgFields = {
      backgroundImageUrl: backgroundImageUrl ?? '',
      backgroundFileName: backgroundFileName ?? '',
      backgroundFileType: backgroundImageUrl ? backgroundFileType : undefined,
      backgroundOpacity: backgroundImageUrl ? backgroundOpacity : undefined,
      backgroundFit: backgroundImageUrl ? backgroundFit : undefined,
      backgroundOffsetX: backgroundImageUrl ? backgroundOffsetX : undefined,
      backgroundOffsetY: backgroundImageUrl ? backgroundOffsetY : undefined,
      backgroundScale: backgroundImageUrl ? backgroundScale : undefined,
    };
    setSaving(true);
    try {
      if (editingMapId && !saveAsNew) {
        const updated = await onUpdateMap(editingMapId, {
          name: cleanName,
          description: mapDescription.trim() || 'Custom campaign battlemap',
          gridCols,
          gridRows,
          terrain,
          fog,
          campaignId: targetCampaignId,
          visibleToPlayers,
          stagedMonsters,
          customGrids,
          ...bgFields,
        });
        if (updated) {
          const campLabel = campaigns.find((c) => c.id === updated.campaignId)?.name;
          showStatus(
            campLabel
              ? `Updated "${updated.name}" in campaign "${campLabel}" (${totalOnDeckCount(stagedMonsters)} monsters on deck).`
              : `Updated "${updated.name}" in your Map Library.`
          );
        }
      } else {
        const created = await onCreateMap({
          name: cleanName,
          description: mapDescription.trim() || 'Custom campaign battlemap',
          gridCols,
          gridRows,
          terrain,
          fog,
          campaignId: targetCampaignId,
          visibleToPlayers,
          stagedMonsters,
          customGrids,
          backgroundImageUrl: backgroundImageUrl || undefined,
          backgroundFileName: backgroundFileName || undefined,
          backgroundFileType: backgroundImageUrl ? backgroundFileType : undefined,
          backgroundOpacity: backgroundImageUrl ? backgroundOpacity : undefined,
          backgroundFit: backgroundImageUrl ? backgroundFit : undefined,
          backgroundOffsetX: backgroundImageUrl ? backgroundOffsetX : undefined,
          backgroundOffsetY: backgroundImageUrl ? backgroundOffsetY : undefined,
          backgroundScale: backgroundImageUrl ? backgroundScale : undefined,
        });
        if (created) {
          setEditingMapId(created.id);
          const campLabel = campaigns.find((c) => c.id === created.campaignId)?.name;
          showStatus(
            campLabel
              ? `Saved "${created.name}" and placed it in "${campLabel}" (${totalOnDeckCount(stagedMonsters)} monsters on deck).`
              : `Saved "${created.name}" to your Map Library.`
          );
        }
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveAndPushToTable() {
    const cleanName = mapName.trim() || 'Untitled Battlemap';
    const targetCampaignId =
      assignedCampaignId || selectedCampaignId || campaigns[0]?.id || undefined;
    const targetCampaign = campaigns.find((c) => c.id === targetCampaignId);
    const bgFields = {
      backgroundImageUrl: backgroundImageUrl || undefined,
      backgroundFileName: backgroundFileName || undefined,
      backgroundFileType: backgroundImageUrl ? backgroundFileType : undefined,
      backgroundOpacity: backgroundImageUrl ? backgroundOpacity : undefined,
      backgroundFit: backgroundImageUrl ? backgroundFit : undefined,
      backgroundOffsetX: backgroundImageUrl ? backgroundOffsetX : undefined,
      backgroundOffsetY: backgroundImageUrl ? backgroundOffsetY : undefined,
      backgroundScale: backgroundImageUrl ? backgroundScale : undefined,
    };
    setSaving(true);
    try {
      let resolvedId = editingMapId ?? undefined;
      if (editingMapId) {
        await onUpdateMap(editingMapId, {
          name: cleanName,
          description: mapDescription.trim() || 'Custom campaign battlemap',
          gridCols,
          gridRows,
          terrain,
          fog,
          campaignId: targetCampaignId,
          visibleToPlayers,
          stagedMonsters,
          customGrids,
          backgroundImageUrl: backgroundImageUrl ?? '',
          backgroundFileName: backgroundFileName ?? '',
          backgroundFileType: backgroundImageUrl ? backgroundFileType : undefined,
          backgroundOpacity: backgroundImageUrl ? backgroundOpacity : undefined,
          backgroundFit: backgroundImageUrl ? backgroundFit : undefined,
          backgroundOffsetX: backgroundImageUrl ? backgroundOffsetX : undefined,
          backgroundOffsetY: backgroundImageUrl ? backgroundOffsetY : undefined,
          backgroundScale: backgroundImageUrl ? backgroundScale : undefined,
        });
      } else {
        const created = await onCreateMap({
          name: cleanName,
          description: mapDescription.trim() || 'Custom campaign battlemap',
          gridCols,
          gridRows,
          terrain,
          fog,
          campaignId: targetCampaignId,
          visibleToPlayers,
          stagedMonsters,
          customGrids,
          ...bgFields,
        });
        if (created) {
          setEditingMapId(created.id);
          resolvedId = created.id;
        }
      }
      await onPushMapToCampaign(
        {
          id: resolvedId,
          name: cleanName,
          gridCols,
          gridRows,
          terrain,
          fog,
          visibleToPlayers,
          stagedMonsters,
          customGrids,
          ...bgFields,
        },
        targetCampaign
      );
    } finally {
      setSaving(false);
    }
  }

  function handleExportJson() {
    const cleanName = mapName.trim() || 'battlemap';
    const blob = new Blob(
      [
        JSON.stringify(
          {
            name: cleanName,
            description: mapDescription,
            gridCols,
            gridRows,
            terrain,
            fog,
            customGrids,
            backgroundImageUrl,
            backgroundFileName,
            backgroundFileType,
            backgroundOpacity,
            backgroundFit,
            backgroundOffsetX,
            backgroundOffsetY,
            backgroundScale,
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
    a.download = `${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImportJsonFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!parsed || typeof parsed.terrain !== 'object') {
          showStatus('Invalid map JSON: missing terrain object.');
          return;
        }
        pushUndoSnapshot({ ...terrain });
        setEditingMapId(null);
        setMapName(String(parsed.name || file.name.replace(/\.json$/i, '')));
        setMapDescription(String(parsed.description || 'Imported map blueprint'));
        const nextCols = Math.max(8, Math.min(36, Number(parsed.gridCols) || 16));
        const nextRows = Math.max(8, Math.min(30, Number(parsed.gridRows) || 12));
        setGridCols(nextCols);
        setGridRows(nextRows);
        setCustomColsInput(nextCols);
        setCustomRowsInput(nextRows);
        setTerrain(parsed.terrain as Record<string, TerrainType>);
        setFog(sanitizeFogRecord(parsed.fog, nextCols, nextRows));
        const importedGrids = sanitizeCustomMapGrids(parsed.customGrids);
        setCustomGrids(importedGrids);
        setSelectedCustomGridId(importedGrids[0]?.id ?? null);
        setBackgroundImageUrl(
          typeof parsed.backgroundImageUrl === 'string'
            ? parsed.backgroundImageUrl
            : undefined
        );
        setBackgroundFileName(
          typeof parsed.backgroundFileName === 'string'
            ? parsed.backgroundFileName
            : undefined
        );
        setBackgroundFileType(
          parsed.backgroundFileType === 'image' || parsed.backgroundFileType === 'pdf'
            ? parsed.backgroundFileType
            : undefined
        );
        setBackgroundOpacity(
          typeof parsed.backgroundOpacity === 'number'
            ? Math.max(0.1, Math.min(1, parsed.backgroundOpacity))
            : 0.85
        );
        setBackgroundFit(
          parsed.backgroundFit === 'contain' ||
            parsed.backgroundFit === 'cover' ||
            parsed.backgroundFit === 'stretch'
            ? parsed.backgroundFit
            : 'stretch'
        );
        setBackgroundOffsetX(
          typeof parsed.backgroundOffsetX === 'number' && Number.isFinite(parsed.backgroundOffsetX)
            ? parsed.backgroundOffsetX
            : 0
        );
        setBackgroundOffsetY(
          typeof parsed.backgroundOffsetY === 'number' && Number.isFinite(parsed.backgroundOffsetY)
            ? parsed.backgroundOffsetY
            : 0
        );
        setBackgroundScale(
          typeof parsed.backgroundScale === 'number' && Number.isFinite(parsed.backgroundScale)
            ? clampBackgroundScale(parsed.backgroundScale)
            : 1
        );
        bgPdfFileRef.current = null;
        setPdfPageCount(0);
        setPdfPageNumber(1);
        hasAutoFittedRef.current = null;
        showStatus(`Imported "${parsed.name || file.name}" into the Map Editor.`);
      } catch {
        showStatus('Could not parse map JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  const filteredSavedMaps = useMemo(() => {
    if (libraryFilterCampaignId === 'all') return savedMaps;
    if (libraryFilterCampaignId === 'unassigned') {
      return savedMaps.filter((m) => !m.campaignId);
    }
    return savedMaps.filter((m) => m.campaignId === libraryFilterCampaignId);
  }, [savedMaps, libraryFilterCampaignId]);

  const obstacleCount = Object.keys(terrain).length;
  const foggedTileCount = Object.values(fog).filter(Boolean).length;
  const mainGridAllKeys = useMemo(
    () => getMainGridAllCellKeys(gridCols, gridRows),
    [gridCols, gridRows]
  );
  const mainGridFogStats = useMemo(
    () => getFogStatsForKeys(fog, mainGridAllKeys),
    [fog, mainGridAllKeys]
  );
  const assignedCampaign =
    campaigns.find((c) => c.id === assignedCampaignId) ?? campaigns[0];
  const stagedTotal = totalOnDeckCount(stagedMonsters);

  const toolButtons: {
    id: DrawTool;
    label: string;
    shortLabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'brush', label: 'Brush', shortLabel: 'Brush', icon: Brush },
    { id: 'room', label: 'Room Box', shortLabel: 'Room', icon: SquareDashed },
    { id: 'rect', label: 'Fill Box', shortLabel: 'Fill Box', icon: Square },
    { id: 'line', label: 'Line', shortLabel: 'Line', icon: Minus },
    { id: 'fill', label: 'Bucket Fill', shortLabel: 'Bucket', icon: PaintBucket },
    { id: 'erase', label: 'Eraser', shortLabel: 'Erase', icon: Eraser },
    { id: 'fog', label: 'Fog of War', shortLabel: 'Fog', icon: EyeOff },
    { id: 'grids', label: 'Custom Grids', shortLabel: 'Grids', icon: Grid2x2 },
  ];

  const selectedCustomGrid =
    customGrids.find((g) => g.id === selectedCustomGridId) ?? null;
  const customBoundsCheck = computeGridBoundsForCustomGrids(
    gridCols,
    gridRows,
    customGrids
  );

  const paletteGroups = ['Structure', 'Obstacle', 'Terrain'] as const;

  return (
    <div className="space-y-4">
      {/* Top Studio Header & Mobile/Tablet Panel Switcher */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            <span>{editingMapId ? 'Editing Saved Map' : 'New Blueprint'}</span>
            <span aria-hidden="true"> · </span>
            <span className="font-mono-tabular">
              {gridCols}×{gridRows} ({gridCols * 5}×{gridRows * 5} ft)
            </span>
            <span aria-hidden="true"> · </span>
            <span className="font-mono-tabular">{obstacleCount} tiles</span>
            <span aria-hidden="true"> · </span>
            <span className="font-mono-tabular">{stagedTotal} on deck</span>
          </div>
          <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 truncate mt-0.5">
            {mapName || 'Untitled Battlemap'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Mobile View Toggle (Canvas vs On Deck Monsters vs Saved Maps Library) */}
          <div className="lg:hidden w-full sm:w-auto grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMobilePanel('canvas')}
              className={`min-h-[40px] inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
                mobilePanel === 'canvas'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Grid2x2 className="w-3.5 h-3.5 shrink-0" />
              Canvas
            </button>
            <button
              type="button"
              onClick={() => setMobilePanel('monsters')}
              className={`min-h-[40px] inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
                mobilePanel === 'monsters'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              On Deck ({stagedTotal})
            </button>
            <button
              type="button"
              onClick={() => setMobilePanel('library')}
              className={`min-h-[40px] inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
                mobilePanel === 'library'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <FolderOpen className="w-3.5 h-3.5 shrink-0" />
              Maps ({savedMaps.length})
            </button>
          </div>

          <input
            ref={bgFileInputRef}
            type="file"
            data-testid="map-background-file-input"
            accept="image/*,.pdf,application/pdf"
            onChange={handleSelectBackgroundFile}
            className="hidden"
          />
          <button
            type="button"
            data-testid="add-map-background-btn"
            disabled={bgLoading}
            onClick={() => bgFileInputRef.current?.click()}
            className="min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold transition-colors whitespace-nowrap disabled:opacity-50"
          >
            {bgLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <ImagePlus className="w-3.5 h-3.5" />
            )}
            {backgroundImageUrl ? 'Replace Background' : 'Add Background'}
          </button>

          <button
            type="button"
            onClick={handleStartBlankMap}
            className="min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            New Blank Map
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportJsonFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" />
            Import JSON
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Export
          </button>
        </div>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="px-4 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-sm font-medium text-emerald-900 dark:text-emerald-200"
        >
          {statusMessage}
        </div>
      )}

      {/* Main Editor Workspace (Always visible on lg:, active when mobilePanel === 'canvas') */}
      <div
        className={`${
          mobilePanel === 'canvas' ? 'grid' : 'hidden lg:grid'
        } grid-cols-1 lg:grid-cols-12 gap-4 items-start`}
      >
        {/* Left/Main 8 Columns: Canvas + Toolbars */}
        <div className="lg:col-span-8 space-y-3">
          {/* Drawing Tool Dock & Undo / Zoom Bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 sm:p-3 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2">
            <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
              {toolButtons.map((tb) => {
                const Icon = tb.icon;
                const active = tool === tb.id;
                return (
                  <button
                    key={tb.id}
                    type="button"
                    data-testid={`map-tool-${tb.id}`}
                    aria-pressed={active}
                    title={
                      active
                        ? `${tb.label} selected — tap again to deselect and free-roam`
                        : `Select ${tb.label}`
                    }
                    onClick={() => setTool((prev) => toggleMapEditorTool(prev, tb.id))}
                    className={`min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
                      active
                        ? 'bg-rose-700 text-white border-rose-500 ring-1 ring-[#D99A32]/60'
                        : 'bg-slate-100 text-slate-700 border-transparent hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="hidden sm:inline">{tb.label}</span>
                    <span className="sm:hidden">{tb.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-1.5 shrink-0">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Undo map edit"
                  disabled={undoStack.length === 0}
                  onClick={handleUndo}
                  className="min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
                >
                  <Undo2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Redo map edit"
                  disabled={redoStack.length === 0}
                  onClick={handleRedo}
                  className="min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
                >
                  <Redo2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Zoom out canvas"
                  onClick={() => setZoom((z) => Math.max(0.4, +(z - 0.15).toFixed(2)))}
                  className="min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="font-mono-tabular text-xs w-11 text-center">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  aria-label="Zoom in canvas"
                  onClick={() => setZoom((z) => Math.min(1.8, +(z + 0.15).toFixed(2)))}
                  className="min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => fitCanvasToView(gridCols)}
                  className="min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  Fit
                </button>
              </div>
            </div>
          </div>

          {/* Fog of War Contextual Controls & Per-Grid Reveal */}
          {tool === 'fog' && (
            <div
              aria-label="Map Editor Fog of War Controls"
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setFogPaintMode('hide')}
                    className={`min-h-[38px] sm:min-h-[32px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                      fogPaintMode === 'hide'
                        ? 'bg-rose-700 text-white'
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
                    {foggedTileCount}/{mainGridFogStats.totalCount} fogged · Saved with map
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCoverAllFog}
                    className="min-h-[36px] sm:min-h-[30px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    Cover Entire Map
                  </button>
                  <button
                    type="button"
                    onClick={handleClearAllFog}
                    className="min-h-[36px] sm:min-h-[30px] px-2.5 py-1 rounded-lg border border-emerald-300 dark:border-emerald-800 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 whitespace-nowrap"
                  >
                    Reveal Entire Map
                  </button>
                </div>
              </div>

              <div className="pt-2.5 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    Fog of War by Grid ({1 + customGrids.length}{' '}
                    {customGrids.length === 0 ? 'grid' : 'grids'})
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Remove or cover Fog of War on each individual grid independently.
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
                  <div className="flex flex-col justify-between gap-2 px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1A1820]">
                    <div className="flex items-start justify-between gap-2 min-w-0">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="w-2.5 h-2.5 rounded-xs bg-slate-400 shrink-0" />
                        <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                          Main Grid
                        </span>
                        <span className="text-[10px] font-mono-tabular text-slate-500 dark:text-slate-400 shrink-0">
                          {gridCols}×{gridRows}
                        </span>
                      </div>
                      <span
                        className={`text-[11px] font-mono-tabular font-semibold shrink-0 ${
                          mainGridFogStats.anyFogged
                            ? 'text-amber-400'
                            : 'text-emerald-400'
                        }`}
                      >
                        {mainGridFogStats.anyFogged
                          ? `${mainGridFogStats.foggedCount}/${mainGridFogStats.totalCount}`
                          : 'Clear'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        aria-label="Remove Fog from Main Grid"
                        disabled={!mainGridFogStats.anyFogged}
                        onClick={handleClearAllFog}
                        className="min-h-[32px] sm:min-h-[28px] px-2 py-1 rounded border border-emerald-400/60 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 disabled:opacity-40 whitespace-nowrap"
                      >
                        Remove Fog
                      </button>
                      <button
                        type="button"
                        aria-label="Cover Fog on Main Grid"
                        disabled={mainGridFogStats.allFogged}
                        onClick={handleCoverAllFog}
                        className="min-h-[32px] sm:min-h-[28px] px-2 py-1 rounded border border-slate-300 dark:border-slate-600 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap"
                      >
                        Cover Fog
                      </button>
                    </div>
                  </div>

                  {customGrids.map((g) => {
                    const gKeys = getGridCellKeysForCustomGrid(g, gridCols, gridRows);
                    const gStats = getFogStatsForKeys(fog, gKeys);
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
                            onClick={() => handleSetGridFog(gKeys, false, g.label)}
                            className="min-h-[32px] sm:min-h-[28px] px-2 py-1 rounded border border-emerald-400/60 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 disabled:opacity-40 whitespace-nowrap"
                          >
                            Remove Fog
                          </button>
                          <button
                            type="button"
                            aria-label={`Cover Fog on ${g.label}`}
                            disabled={gStats.allFogged || gKeys.length === 0}
                            onClick={() => handleSetGridFog(gKeys, true, g.label)}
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
          )}

          {/* Background Layer Controls (Image or PDF) */}
          {(backgroundImageUrl || bgLoading || bgError) && (
            <div
              data-testid="map-background-controls"
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                {backgroundFileType === 'pdf' ? (
                  <FileText className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" />
                ) : (
                  <ImagePlus className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" />
                )}
                <span className="font-semibold text-slate-900 dark:text-slate-100 truncate max-w-[200px]">
                  {bgLoading
                    ? 'Rendering background...'
                    : backgroundFileName || 'Map Background'}
                </span>
                {backgroundFileType && !bgLoading && (
                  <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono-tabular text-[10px] font-bold uppercase text-slate-600 dark:text-slate-300 shrink-0">
                    {backgroundFileType}
                  </span>
                )}
                {bgError && (
                  <span className="text-rose-600 dark:text-rose-400 font-medium">
                    {bgError}
                  </span>
                )}
              </div>

              {backgroundImageUrl && !bgLoading && (
                <div className="flex flex-wrap items-center gap-2.5">
                  {backgroundFileType === 'pdf' && pdfPageCount > 1 && (
                    <div
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-1.5 py-0.5"
                      data-testid="pdf-page-controls"
                    >
                      <button
                        type="button"
                        aria-label="Previous PDF page"
                        disabled={pdfPageNumber <= 1}
                        onClick={() => handleChangePdfPage(pdfPageNumber - 1)}
                        className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono-tabular text-[11px] font-semibold px-1 text-slate-700 dark:text-slate-200">
                        Page {pdfPageNumber} / {pdfPageCount}
                      </span>
                      <button
                        type="button"
                        aria-label="Next PDF page"
                        disabled={pdfPageNumber >= pdfPageCount}
                        onClick={() => handleChangePdfPage(pdfPageNumber + 1)}
                        className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <label className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                    <span className="font-medium">Opacity</span>
                    <input
                      type="range"
                      aria-label="Background opacity"
                      min={15}
                      max={100}
                      step={5}
                      value={Math.round(backgroundOpacity * 100)}
                      onChange={(e) =>
                        setBackgroundOpacity(Number(e.target.value) / 100)
                      }
                      className="w-20 accent-rose-700 cursor-pointer"
                    />
                    <span className="font-mono-tabular w-8 text-right">
                      {Math.round(backgroundOpacity * 100)}%
                    </span>
                  </label>

                  <label className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                    <span className="font-medium">Fit</span>
                    <select
                      aria-label="Background fit mode"
                      value={backgroundFit}
                      onChange={(e) =>
                        setBackgroundFit(e.target.value as MapBackgroundFit)
                      }
                      className="px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer"
                    >
                      <option value="stretch">Stretch to Grid</option>
                      <option value="contain">Contain</option>
                      <option value="cover">Cover</option>
                    </select>
                  </label>

                  <div
                    data-testid="map-bg-quick-scale"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#363140] bg-[#1A1820] px-1.5 py-0.5"
                  >
                    <span className="text-[11px] font-medium text-[#A99E8D] pl-1">
                      Size
                    </span>
                    <button
                      type="button"
                      aria-label="Shrink map background"
                      data-testid="map-bg-shrink-btn"
                      onClick={() => handleAdjustBackgroundScale(backgroundScale - 0.05)}
                      className="min-h-[26px] min-w-[28px] px-1.5 rounded bg-[#242129] border border-[#363140] hover:border-[#D99A32] font-mono-tabular text-[11px] font-semibold text-[#F1E8D8]"
                    >
                      −5%
                    </button>
                    <button
                      type="button"
                      aria-label="Reset map background scale to 100%"
                      data-testid="map-bg-scale-readout"
                      onClick={() => handleAdjustBackgroundScale(1)}
                      className="font-mono-tabular text-[11px] font-bold text-[#E8B95C] px-1.5 min-w-[42px] text-center hover:underline"
                      title="Click to reset background scale to 100%"
                    >
                      {Math.round(backgroundScale * 100)}%
                    </button>
                    <button
                      type="button"
                      aria-label="Grow map background"
                      data-testid="map-bg-grow-btn"
                      onClick={() => handleAdjustBackgroundScale(backgroundScale + 0.05)}
                      className="min-h-[26px] min-w-[28px] px-1.5 rounded bg-[#242129] border border-[#363140] hover:border-[#D99A32] font-mono-tabular text-[11px] font-semibold text-[#F1E8D8]"
                    >
                      +5%
                    </button>
                  </div>

                  <button
                    type="button"
                    data-testid="align-map-background-btn"
                    onClick={handleOpenAlignExistingBackground}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#D99A32]/70 bg-[#2F2A37] text-[#E8B95C] hover:bg-[#363140] font-semibold whitespace-nowrap"
                  >
                    <Move className="w-3.5 h-3.5" />
                    Align &amp; Resize
                  </button>

                  <button
                    type="button"
                    data-testid="remove-map-background-btn"
                    onClick={handleRemoveBackground}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 font-medium whitespace-nowrap"
                  >
                    <X className="w-3.5 h-3.5" />
                    Remove
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Interactive Tactical Map Canvas */}
          <div
            ref={containerRef}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
          >
            <canvas
              ref={canvasRef}
              data-testid="map-editor-canvas"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finalizeStroke}
              onPointerCancel={finalizeStroke}
              onPointerLeave={() => setHoverCell(null)}
              className={`block w-full touch-none ${
                isFreeRoamMode(tool)
                  ? 'cursor-grab active:cursor-grabbing'
                  : tool === 'grids'
                    ? 'cursor-move'
                    : 'cursor-crosshair'
              }`}
            />
            <div className="px-3.5 py-2 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1A1820] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span data-testid="map-editor-mode-hint">
                {getMapEditorToolHint(tool, fogPaintMode)}
              </span>
              <span className="font-mono-tabular">
                {hoverCell
                  ? `Cell ${getColumnLabel(hoverCell.x)}${hoverCell.y + 1}`
                  : `${gridCols}×${gridRows} grid${
                      customGrids.length > 0 ? ` · +${customGrids.length} custom` : ''
                    }${foggedTileCount > 0 ? ` · ${foggedTileCount} fog` : ''}`}
              </span>
            </div>
          </div>

          {/* Mobile Thumb-Zone Brush Strip (Fast one-handed tile picking right under canvas) */}
          <div className="lg:hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Terrain &amp; Obstacle Brush
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {TERRAIN_PALETTE.find((t) => t.type === brushTerrain)?.label}
              </span>
            </div>
            <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {TERRAIN_PALETTE.map((item) => {
                const selected = brushTerrain === item.type && tool !== 'erase';
                return (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => {
                      setBrushTerrain(item.type);
                      if (tool === 'erase' || tool === null) setTool('brush');
                    }}
                    className={`min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 transition-colors ${
                      selected
                        ? 'border-rose-700 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-xs border border-slate-400 shrink-0"
                      style={{ backgroundColor: item.swatch }}
                    />
                    {item.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Map Dimensions & Quick Layout Helpers */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                <span>Map Size</span>
                <select
                  aria-label="Map Editor Size Preset"
                  value={
                    MAP_SIZE_PRESETS.some(
                      (p) => p.cols === gridCols && p.rows === gridRows
                    )
                      ? `${gridCols}x${gridRows}`
                      : 'custom'
                  }
                  onChange={(e) => {
                    if (e.target.value === 'custom') return;
                    const [c, r] = e.target.value.split('x').map(Number);
                    if (c && r) applyGridSize(c, r);
                  }}
                  className="min-h-[40px] sm:min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium"
                >
                  {MAP_SIZE_PRESETS.map((p) => (
                    <option key={p.label} value={`${p.cols}x${p.rows}`}>
                      {p.label} ({p.cols * 5}×{p.rows * 5} ft)
                    </option>
                  ))}
                  <option value="custom">
                    Custom ({gridCols}×{gridRows})
                  </option>
                </select>
              </label>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  applyGridSize(customColsInput, customRowsInput);
                }}
                className="flex items-center gap-1.5 text-xs"
              >
                <input
                  type="number"
                  min={8}
                  max={36}
                  aria-label="Custom Columns"
                  value={customColsInput}
                  onChange={(e) => setCustomColsInput(Number(e.target.value) || 16)}
                  className="w-14 min-h-[40px] sm:min-h-[34px] px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono-tabular"
                />
                <span className="text-slate-400">×</span>
                <input
                  type="number"
                  min={8}
                  max={30}
                  aria-label="Custom Rows"
                  value={customRowsInput}
                  onChange={(e) => setCustomRowsInput(Number(e.target.value) || 12)}
                  className="w-14 min-h-[40px] sm:min-h-[34px] px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono-tabular"
                />
                <button
                  type="submit"
                  className="min-h-[40px] sm:min-h-[34px] px-3 py-1 rounded-lg bg-slate-900 text-white dark:bg-slate-800 hover:bg-rose-700 text-xs font-medium whitespace-nowrap"
                >
                  Apply
                </button>
              </form>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleAddPerimeterWalls}
                className="min-h-[40px] sm:min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                Outer Walls + Door
              </button>
              <button
                type="button"
                onClick={handleClearCanvas}
                className="min-h-[40px] sm:min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 whitespace-nowrap"
              >
                Clear Canvas
              </button>
            </div>
          </div>
        </div>

        {/* Right 4 Columns: Desktop Brush Palette + Map & Campaign Assignment Controls */}
        <div className="lg:col-span-4 space-y-4">
          {/* Desktop Structured Brush Palette */}
          <div className="hidden lg:block bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                Obstacles &amp; Terrain Palette
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {TERRAIN_PALETTE.find((t) => t.type === brushTerrain)?.shortLabel}
              </span>
            </div>

            <div className="space-y-3">
              {paletteGroups.map((group) => (
                <div key={group} className="space-y-1.5">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {group}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {TERRAIN_PALETTE.filter((item) => item.group === group).map(
                      (item) => {
                        const selected = brushTerrain === item.type && tool !== 'erase';
                        return (
                          <button
                            key={item.type}
                            type="button"
                            onClick={() => {
                              setBrushTerrain(item.type);
                              if (tool === 'erase' || tool === null) setTool('brush');
                            }}
                            className={`min-h-[36px] inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium border text-left transition-colors ${
                              selected
                                ? 'border-rose-700 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <span
                              className="w-3.5 h-3.5 rounded-xs border border-slate-400 shrink-0"
                              style={{ backgroundColor: item.swatch }}
                            />
                            <span className="truncate">{item.label}</span>
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Multi-Area Custom Grids Card (Desktop + Mobile) */}
          <div
            data-testid="editor-custom-grids-card"
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <Grid2x2 className="w-4 h-4 text-[#E8B95C]" />
                  Custom Area Grids ({customGrids.length})
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Add multiple grids to span separate rooms, floors, or zones.
                </p>
              </div>
              <button
                type="button"
                data-testid="editor-insert-custom-grid-btn"
                onClick={handleInsertCustomGrid}
                className="min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#D99A32] hover:bg-[#E8B95C] text-[#111014] text-xs font-bold whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Insert Grid
              </button>
            </div>

            {customBoundsCheck.expanded && (
              <button
                type="button"
                onClick={handleExpandMapForCustomGrids}
                className="w-full min-h-[34px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#2F2A37] border border-[#D99A32]/60 text-[#E8B95C] text-xs font-semibold hover:bg-[#363140]"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Expand Map to {customBoundsCheck.gridCols}×{customBoundsCheck.gridRows}
              </button>
            )}

            {customGrids.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-200 dark:border-slate-700 p-3 text-xs text-slate-500 dark:text-slate-400 text-center">
                No custom area grids yet. Click &ldquo;Insert Grid&rdquo; to overlay extra grids across multi-area maps.
              </div>
            ) : (
              <div className="space-y-2">
                <div className="space-y-1 max-h-36 overflow-y-auto pr-0.5">
                  {customGrids.map((g) => {
                    const isSelected = g.id === selectedCustomGridId;
                    const gKeys = getGridCellKeysForCustomGrid(g, gridCols, gridRows);
                    const gStats = getFogStatsForKeys(fog, gKeys);
                    return (
                      <div
                        key={g.id}
                        className={`flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs transition-colors ${
                          isSelected
                            ? 'border-[#D99A32] bg-[#2F2A37] text-[#F1E8D8]'
                            : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1A1820] text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCustomGridId(g.id);
                            setTool('grids');
                          }}
                          className="flex items-center gap-2 min-w-0 flex-1 text-left"
                        >
                          <span
                            className="w-3 h-3 rounded-xs shrink-0 border border-black/40"
                            style={{ backgroundColor: g.color }}
                          />
                          <span className="truncate font-semibold">{g.label}</span>
                          <span className="font-mono-tabular text-[10px] opacity-75 shrink-0">
                            {g.cols}×{g.rows}
                          </span>
                        </button>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            aria-label={
                              gStats.anyFogged
                                ? `Sidebar Remove Fog from ${g.label}`
                                : `Sidebar Cover Fog on ${g.label}`
                            }
                            onClick={() =>
                              handleSetGridFog(gKeys, !gStats.anyFogged, g.label)
                            }
                            className={`h-7 px-1.5 inline-flex items-center justify-center rounded border text-[10px] font-semibold whitespace-nowrap ${
                              gStats.anyFogged
                                ? 'border-emerald-500/60 bg-emerald-950/50 text-emerald-300 hover:bg-emerald-900/60'
                                : 'border-[#363140] bg-[#242129] text-[#D4C8B4] hover:bg-[#363140]'
                            }`}
                          >
                            {gStats.anyFogged ? 'Unfog' : 'Fog'}
                          </button>
                          <button
                            type="button"
                            aria-label={`Toggle ${g.label} visibility`}
                            onClick={() =>
                              handleUpdateCustomGrid(g.id, { visible: g.visible === false })
                            }
                            className="w-7 h-7 inline-flex items-center justify-center rounded hover:bg-slate-200/50 dark:hover:bg-[#242129]"
                          >
                            {g.visible === false ? (
                              <EyeOff className="w-3.5 h-3.5" />
                            ) : (
                              <Eye className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            aria-label={`Duplicate ${g.label}`}
                            onClick={() => handleDuplicateCustomGrid(g)}
                            className="w-7 h-7 inline-flex items-center justify-center rounded hover:bg-slate-200/50 dark:hover:bg-[#242129]"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Delete ${g.label}`}
                            onClick={() => handleDeleteCustomGrid(g.id)}
                            className="w-7 h-7 inline-flex items-center justify-center rounded text-rose-500 hover:bg-rose-950/40"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {selectedCustomGrid && (
                  <div className="rounded-lg border border-[#363140] bg-[#1A1820] p-2.5 space-y-2">
                    <label className="block">
                      <span className="text-[11px] text-[#A99E8D]">Area Label</span>
                      <input
                        type="text"
                        aria-label="Editor Custom Grid Label"
                        value={selectedCustomGrid.label}
                        onChange={(e) =>
                          handleUpdateCustomGrid(selectedCustomGrid.id, {
                            label: e.target.value,
                          })
                        }
                        className="mt-1 w-full min-h-[34px] px-2.5 py-1 rounded-lg border border-[#363140] bg-[#242129] text-xs text-[#F1E8D8]"
                      />
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <label className="block">
                        <span className="text-[11px] text-[#A99E8D]">Cols</span>
                        <input
                          type="number"
                          min={2}
                          max={MAP_GRID_MAX_COLS}
                          value={selectedCustomGrid.cols}
                          onChange={(e) =>
                            handleUpdateCustomGrid(selectedCustomGrid.id, {
                              cols: Math.max(
                                2,
                                Math.min(
                                  MAP_GRID_MAX_COLS,
                                  Math.round(Number(e.target.value) || selectedCustomGrid.cols)
                                )
                              ),
                            })
                          }
                          className="mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#363140] bg-[#242129] font-mono-tabular text-xs text-[#F1E8D8]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-[11px] text-[#A99E8D]">Rows</span>
                        <input
                          type="number"
                          min={2}
                          max={MAP_GRID_MAX_ROWS}
                          value={selectedCustomGrid.rows}
                          onChange={(e) =>
                            handleUpdateCustomGrid(selectedCustomGrid.id, {
                              rows: Math.max(
                                2,
                                Math.min(
                                  MAP_GRID_MAX_ROWS,
                                  Math.round(Number(e.target.value) || selectedCustomGrid.rows)
                                )
                              ),
                            })
                          }
                          className="mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#363140] bg-[#242129] font-mono-tabular text-xs text-[#F1E8D8]"
                        />
                      </label>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <label className="block">
                        <span className="text-[11px] text-[#A99E8D]">X (sq)</span>
                        <input
                          type="number"
                          step={0.25}
                          value={selectedCustomGrid.x}
                          onChange={(e) =>
                            handleUpdateCustomGrid(selectedCustomGrid.id, {
                              x: +(Number(e.target.value) || 0).toFixed(2),
                            })
                          }
                          className="mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#363140] bg-[#242129] font-mono-tabular text-xs text-[#F1E8D8]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-[11px] text-[#A99E8D]">Y (sq)</span>
                        <input
                          type="number"
                          step={0.25}
                          value={selectedCustomGrid.y}
                          onChange={(e) =>
                            handleUpdateCustomGrid(selectedCustomGrid.id, {
                              y: +(Number(e.target.value) || 0).toFixed(2),
                            })
                          }
                          className="mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#363140] bg-[#242129] font-mono-tabular text-xs text-[#F1E8D8]"
                        />
                      </label>
                    </div>
                    <label className="block">
                      <div className="flex items-center justify-between text-[11px] text-[#D4C8B4]">
                        <span>Cell Scale</span>
                        <span className="font-mono-tabular text-[#E8B95C]">
                          {selectedCustomGrid.cellScale.toFixed(2)}×
                        </span>
                      </div>
                      <input
                        type="range"
                        min={50}
                        max={250}
                        step={5}
                        value={Math.round(selectedCustomGrid.cellScale * 100)}
                        onChange={(e) =>
                          handleUpdateCustomGrid(selectedCustomGrid.id, {
                            cellScale: +(Number(e.target.value) / 100).toFixed(2),
                          })
                        }
                        className="mt-1 w-full accent-[#D99A32] cursor-pointer"
                      />
                    </label>
                    <div className="flex items-center gap-1.5">
                      {CUSTOM_GRID_COLORS.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          aria-label={`Set area grid color ${hex}`}
                          onClick={() =>
                            handleUpdateCustomGrid(selectedCustomGrid.id, { color: hex })
                          }
                          className={`w-5 h-5 rounded border-2 ${
                            selectedCustomGrid.color === hex
                              ? 'border-white scale-110'
                              : 'border-[#111014]'
                          }`}
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Map Details & Campaign Assignment Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3.5">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Save &amp; Add to Campaign
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Attach this map to a campaign so you can launch it directly onto that party&apos;s battlemap.
              </p>
            </div>

            <label className="block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Map Name
              </span>
              <input
                type="text"
                value={mapName}
                onChange={(e) => setMapName(e.target.value)}
                placeholder="e.g. Goblin Ambush Gorge"
                className="mt-1 w-full min-h-[42px] sm:min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Campaign Placement
              </span>
              <select
                value={assignedCampaignId || campaigns[0]?.id || ''}
                onChange={(e) => setAssignedCampaignId(e.target.value)}
                className="mt-1 w-full min-h-[42px] sm:min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
              >
                {campaigns.length === 0 && (
                  <option value="">Create a campaign first</option>
                )}
                {campaigns.map((camp) => (
                  <option key={camp.id} value={camp.id}>
                    {camp.name} ({SYSTEM_SHORT_LABELS[camp.system]})
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                DM Notes / Encounter Description
              </span>
              <textarea
                rows={2}
                value={mapDescription}
                onChange={(e) => setMapDescription(e.target.value)}
                placeholder="Lighting, ambush triggers, locked door DCs, or hazards..."
                className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
              />
            </label>

            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Player Map Access
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {visibleToPlayers
                    ? 'Joined players can view this map (Fog of War still hides tiles).'
                    : 'Hidden from players until you allow it.'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setVisibleToPlayers((v) => !v)}
                className={`min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  visibleToPlayers
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
                }`}
              >
                {visibleToPlayers ? (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    Allowed
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    DM Only
                  </>
                )}
              </button>
            </div>

            <div className="space-y-2 pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveMap(false)}
                  className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold transition-colors disabled:opacity-50 whitespace-nowrap"
                >
                  <Save className="w-3.5 h-3.5" />
                  {editingMapId ? 'Save Changes' : 'Save Map'}
                </button>
                {editingMapId ? (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleSaveMap(true)}
                    className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Save Copy
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={handleSaveAndPushToTable}
                    className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold transition-colors disabled:opacity-50 whitespace-nowrap"
                  >
                    <Swords className="w-3.5 h-3.5" />
                    Save &amp; Launch
                  </button>
                )}
              </div>

              {editingMapId && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSaveAndPushToTable}
                  className="w-full min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold transition-colors disabled:opacity-50"
                >
                  <Swords className="w-3.5 h-3.5" />
                  Save &amp; Load on{' '}
                  {campaigns.find((c) => c.id === assignedCampaignId)?.name
                    ? `${campaigns.find((c) => c.id === assignedCampaignId)!.name} Table`
                    : 'Active Combat Table'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Encounter Staging: On Deck Monsters & Multi-Edition Monster Codex Search */}
      <section
        aria-label="Map On Deck Monsters & Codex Search"
        className={`${
          mobilePanel === 'monsters' ? 'grid' : 'hidden lg:grid'
        } grid-cols-1 lg:grid-cols-12 gap-4 items-start`}
      >
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                On Deck for This Map
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Monsters staged here save with this map and load ready to place on the Combat Table.
              </p>
            </div>
            <span className="font-mono-tabular text-xs font-semibold text-rose-700 dark:text-rose-400 whitespace-nowrap shrink-0">
              {stagedTotal} staged
            </span>
          </div>

          {stagedMonsters.length === 0 ? (
            <div className="py-6 px-3 text-center rounded-lg border border-dashed border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
              No creatures staged yet. Search the Monster Codex to add enemies &ldquo;on deck&rdquo; for this encounter map.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {stagedMonsters.map((m) => (
                <li
                  key={m.monsterId}
                  className="py-2.5 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: m.color }}
                      />
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {m.name}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular mt-0.5">
                      {m.entryKind === 'npc' ? 'NPC · ' : ''}
                      {m.crOrLevel} · AC {m.ac} · HP {m.hpMax} · {m.size} ·{' '}
                      {SYSTEM_SHORT_LABELS[m.system]}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      aria-label={`Decrease ${m.name} quantity`}
                      onClick={() =>
                        setStagedMonsters((prev) =>
                          updateOnDeckQuantity(prev, m.monsterId, -1)
                        )
                      }
                      className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      −
                    </button>
                    <span className="w-7 text-center font-mono-tabular text-xs font-semibold text-slate-900 dark:text-slate-100">
                      ×{m.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${m.name} quantity`}
                      onClick={() =>
                        setStagedMonsters((prev) =>
                          updateOnDeckQuantity(prev, m.monsterId, 1)
                        )
                      }
                      className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${m.name} from On Deck`}
                      onClick={() =>
                        setStagedMonsters((prev) =>
                          removeMonsterFromOnDeck(prev, m.monsterId)
                        )
                      }
                      className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded text-slate-400 hover:text-rose-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-7 space-y-2.5">
          <div
            role="tablist"
            aria-label="Map Codex Selector"
            className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-[#2F2A37] border border-slate-200 dark:border-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={codexTab === 'creatures'}
              onClick={() => setCodexTab('creatures')}
              className={`min-h-[40px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                codexTab === 'creatures'
                  ? 'bg-rose-700 text-white shadow-xs'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-900/50'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>Add Creature</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={codexTab === 'npcs'}
              onClick={() => setCodexTab('npcs')}
              className={`min-h-[40px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                codexTab === 'npcs'
                  ? 'bg-slate-900 dark:bg-sky-700 text-white shadow-xs'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-900/50'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5 shrink-0" />
              <span>Add NPC</span>
            </button>
          </div>

          {codexTab === 'creatures' ? (
            <MonsterCodexSearchPanel
              defaultSystem={assignedCampaign?.system ?? '5e-2024'}
              campaignName={assignedCampaign?.name}
              onDeckMonsters={stagedMonsters}
              onStageMonster={(staged) =>
                setStagedMonsters((prev) => addMonsterToOnDeck(prev, staged, 1))
              }
              mode="embedded"
            />
          ) : (
            <NpcCodexSearchPanel
              defaultSystem={assignedCampaign?.system ?? '5e-2024'}
              campaignName={assignedCampaign?.name}
              onDeckMonsters={stagedMonsters}
              onStageNpc={(staged) =>
                setStagedMonsters((prev) => addMonsterToOnDeck(prev, staged, 1))
              }
              mode="embedded"
            />
          )}
        </div>
      </section>

      {/* Saved Maps & Campaign Library (Always visible on desktop below canvas, or via Saved Maps tab on mobile) */}
      <section
        className={`${
          mobilePanel === 'library' ? 'block' : 'hidden lg:block'
        } bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
              Saved Maps &amp; Campaign Library
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tap any map to edit on mobile or desktop, reassign it to a campaign, or load it directly onto a Combat Table.
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto lg:flex-wrap lg:overflow-visible no-scrollbar pb-0.5 lg:pb-0">
            {campaigns.map((camp) => {
              const count = savedMaps.filter((m) => m.campaignId === camp.id).length;
              return (
                <button
                  key={camp.id}
                  type="button"
                  onClick={() => setLibraryFilterCampaignId(camp.id)}
                  className={`min-h-[38px] sm:min-h-[32px] px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    libraryFilterCampaignId === camp.id
                      ? 'bg-rose-700 text-white'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {camp.name} ({count})
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setLibraryFilterCampaignId('all')}
              className={`min-h-[38px] sm:min-h-[32px] px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                libraryFilterCampaignId === 'all'
                  ? 'bg-rose-700 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              All Campaigns ({savedMaps.length})
            </button>
          </div>
        </div>

        {filteredSavedMaps.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
            No maps assigned here yet. Create a map above and choose a campaign to add it.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredSavedMaps.map((m) => {
              const linkedCamp = campaigns.find((c) => c.id === m.campaignId);
              const isCurrent = editingMapId === m.id;
              return (
                <article
                  key={m.id}
                  className={`rounded-xl border p-3.5 flex flex-col justify-between gap-3 transition-colors ${
                    isCurrent
                      ? 'border-rose-600 dark:border-rose-500 bg-rose-50/30 dark:bg-rose-950/20'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#1A1820]'
                  }`}
                >
                  <div className="space-y-2.5">
                    <MiniMapPreview map={m} isDarkMode={isDarkMode} />

                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          <span className="font-mono-tabular">
                            {m.gridCols}×{m.gridRows}
                          </span>
                          <span aria-hidden="true"> · </span>
                          <span>
                            {linkedCamp ? linkedCamp.name : 'Shared Library'}
                          </span>
                          {m.backgroundImageUrl && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span className="font-mono-tabular text-sky-700 dark:text-sky-400">
                                {m.backgroundFileType === 'pdf' ? 'PDF BG' : 'Image BG'}
                              </span>
                            </>
                          )}
                          {m.stagedMonsters && totalOnDeckCount(m.stagedMonsters) > 0 && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span className="font-mono-tabular text-rose-700 dark:text-rose-400">
                                {totalOnDeckCount(m.stagedMonsters)} on deck
                              </span>
                            </>
                          )}
                        </div>
                        <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate mt-0.5">
                          {m.name}
                        </h4>
                      </div>
                      <button
                        type="button"
                        aria-label={`Delete map ${m.name}`}
                        onClick={async () => {
                          await onDeleteMap(m.id);
                          if (editingMapId === m.id) setEditingMapId(null);
                        }}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-700 hover:bg-slate-200/70 dark:hover:bg-slate-800 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                      {m.description}
                    </p>

                    <div className="flex items-center gap-2">
                      <label className="block flex-1 min-w-0">
                        <span className="sr-only">Assign campaign for {m.name}</span>
                        <select
                          value={m.campaignId ?? campaigns[0]?.id ?? ''}
                          onChange={(e) =>
                            onUpdateMap(m.id, {
                              campaignId: e.target.value || campaigns[0]?.id,
                            })
                          }
                          className="w-full min-h-[38px] sm:min-h-[32px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                        >
                          {campaigns.map((camp) => (
                            <option key={camp.id} value={camp.id}>
                              Campaign: {camp.name}
                            </option>
                          ))}
                        </select>
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateMap(m.id, {
                            visibleToPlayers: !(m.visibleToPlayers !== false),
                          })
                        }
                        className={`min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                          m.visibleToPlayers !== false
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                            : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
                        }`}
                      >
                        {m.visibleToPlayers !== false ? (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            Players
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            DM Only
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => handleLoadMapForEditing(m)}
                      className="min-h-[40px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      <Brush className="w-3.5 h-3.5" />
                      Edit Map
                    </button>
                    <button
                      type="button"
                      onClick={() => onPushMapToCampaign(m, linkedCamp)}
                      className="min-h-[40px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold whitespace-nowrap"
                    >
                      <Swords className="w-3.5 h-3.5" />
                      Load Table
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {pendingBgAlign && (
        <MapBackgroundAlignModal
          key={`${pendingBgAlign.fileName ?? 'bg'}-${pendingBgAlign.pageNumber}`}
          imageUrl={pendingBgAlign.dataUrl}
          fileName={pendingBgAlign.fileName}
          fileType={pendingBgAlign.fileType}
          imageWidth={pendingBgAlign.width}
          imageHeight={pendingBgAlign.height}
          initialGridCols={pendingBgAlign.initialGridCols}
          initialGridRows={pendingBgAlign.initialGridRows}
          initialFit={pendingBgAlign.initialFit}
          initialOpacity={pendingBgAlign.initialOpacity}
          initialOffsetX={pendingBgAlign.initialOffsetX}
          initialOffsetY={pendingBgAlign.initialOffsetY}
          initialScale={pendingBgAlign.initialScale}
          initialCustomGrids={customGrids}
          pdfPageCount={pendingBgAlign.pageCount}
          pdfPageNumber={pendingBgAlign.pageNumber}
          pdfLoading={bgLoading}
          onChangePdfPage={handleChangePendingPdfPage}
          onCancel={() => setPendingBgAlign(null)}
          onApply={handleApplyPendingBackground}
        />
      )}
    </div>
  );
};
