import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  Grid2x2,
  Layers,
  Loader2,
  Maximize2,
  Minus,
  Move,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import type { CustomMapGrid, MapBackgroundFit } from '../types/ttrpg';
import { getColumnLabel } from '../utils/mapDrawing';
import {
  clampBackgroundScale,
  computeAutoGridForImage,
  computeBackgroundDrawRect,
  computeGridBoundsForCustomGrids,
  computeScaleFromCornerDrag,
  createCustomMapGrid,
  CUSTOM_GRID_COLORS,
  drawCustomMapGrids,
  expandGridToCoverAlignedImage,
  hitTestCustomMapGrid,
  MAP_BG_MAX_SCALE,
  MAP_BG_MIN_SCALE,
  MAP_GRID_MAX_COLS,
  MAP_GRID_MAX_ROWS,
  MAP_GRID_MIN_COLS,
  MAP_GRID_MIN_ROWS,
} from '../utils/mapBackgroundLoader';
import {
  computePinchMetrics,
  getPointerHitRadius,
  type TouchPoint,
} from '../utils/touchGestures';

export interface MapBackgroundAlignResult {
  gridCols: number;
  gridRows: number;
  backgroundFit: MapBackgroundFit;
  backgroundOpacity: number;
  backgroundOffsetX: number;
  backgroundOffsetY: number;
  backgroundScale: number;
  customGrids: CustomMapGrid[];
}

interface MapBackgroundAlignModalProps {
  imageUrl: string;
  fileName?: string;
  fileType?: 'image' | 'pdf';
  imageWidth: number;
  imageHeight: number;
  initialGridCols: number;
  initialGridRows: number;
  initialFit?: MapBackgroundFit;
  initialOpacity?: number;
  initialOffsetX?: number;
  initialOffsetY?: number;
  initialScale?: number;
  initialCustomGrids?: CustomMapGrid[];
  pdfPageCount?: number;
  pdfPageNumber?: number;
  pdfLoading?: boolean;
  onChangePdfPage?: (page: number) => void;
  onCancel: () => void;
  onApply: (result: MapBackgroundAlignResult) => void;
}

type GridLineTheme = 'gold' | 'light' | 'dark';
type AlignEditorTab = 'image' | 'grids';
type CornerHandle = 'nw' | 'ne' | 'sw' | 'se';

const GRID_LINE_STYLES: Record<
  GridLineTheme,
  { line: string; border: string; label: string }
> = {
  gold: {
    line: 'rgba(229, 184, 91, 0.58)',
    border: '#E5B85B',
    label: 'Gold',
  },
  light: {
    line: 'rgba(248, 250, 252, 0.58)',
    border: '#F8FAFC',
    label: 'White',
  },
  dark: {
    line: 'rgba(15, 23, 42, 0.62)',
    border: '#0F172A',
    label: 'Dark',
  },
};

const SCALE_PRESETS = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;

type CanvasDragState =
  | {
      kind: 'pan-image';
      pointerId: number;
      startClientX: number;
      startClientY: number;
      startOffsetX: number;
      startOffsetY: number;
      cellPx: number;
    }
  | {
      kind: 'resize-image';
      pointerId: number;
      corner: CornerHandle;
      centerX: number;
      centerY: number;
      startBoardX: number;
      startBoardY: number;
      startScale: number;
    }
  | {
      kind: 'move-grid';
      pointerId: number;
      gridId: string;
      startClientX: number;
      startClientY: number;
      startX: number;
      startY: number;
      cellPx: number;
    }
  | {
      kind: 'resize-grid';
      pointerId: number;
      gridId: string;
      originBoardX: number;
      originBoardY: number;
      cellPx: number;
      cellScale: number;
    };

export const MapBackgroundAlignModal: React.FC<MapBackgroundAlignModalProps> = ({
  imageUrl,
  fileName,
  fileType = 'image',
  imageWidth,
  imageHeight,
  initialGridCols,
  initialGridRows,
  initialFit = 'contain',
  initialOpacity = 0.85,
  initialOffsetX = 0,
  initialOffsetY = 0,
  initialScale = 1,
  initialCustomGrids = [],
  pdfPageCount = 0,
  pdfPageNumber = 1,
  pdfLoading = false,
  onChangePdfPage,
  onCancel,
  onApply,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const previewWrapRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<CanvasDragState | null>(null);
  const activePointersRef = useRef<Map<number, TouchPoint>>(new Map());
  const pinchAlignRef = useRef<{
    distance: number;
    centerX: number;
    centerY: number;
    startScale: number;
    startOffsetX: number;
    startOffsetY: number;
    cellPx: number;
  } | null>(null);

  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number }>({
    w: Math.max(1, imageWidth),
    h: Math.max(1, imageHeight),
  });
  const [previewWidth, setPreviewWidth] = useState<number>(640);

  const [gridCols, setGridCols] = useState<number>(
    Math.max(MAP_GRID_MIN_COLS, Math.min(MAP_GRID_MAX_COLS, Math.round(initialGridCols)))
  );
  const [gridRows, setGridRows] = useState<number>(
    Math.max(MAP_GRID_MIN_ROWS, Math.min(MAP_GRID_MAX_ROWS, Math.round(initialGridRows)))
  );
  const [fit, setFit] = useState<MapBackgroundFit>(initialFit);
  const [opacity, setOpacity] = useState<number>(initialOpacity);
  const [offsetX, setOffsetX] = useState<number>(initialOffsetX);
  const [offsetY, setOffsetY] = useState<number>(initialOffsetY);
  const [scale, setScale] = useState<number>(clampBackgroundScale(initialScale));
  const [scaleInput, setScaleInput] = useState<string>(
    String(Math.round(clampBackgroundScale(initialScale) * 100))
  );
  const [autoCoverGrid, setAutoCoverGrid] = useState<boolean>(true);
  const [nudgeStep, setNudgeStep] = useState<number>(0.1);
  const [gridTheme, setGridTheme] = useState<GridLineTheme>('gold');
  const [activeTab, setActiveTab] = useState<AlignEditorTab>('image');
  const [customGrids, setCustomGrids] = useState<CustomMapGrid[]>(() =>
    initialCustomGrids.map((g) => ({ ...g }))
  );
  const [selectedGridId, setSelectedGridId] = useState<string | null>(
    initialCustomGrids[0]?.id ?? null
  );
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hoverCursor, setHoverCursor] = useState<string>('cursor-grab');
  const [autoAdjustNotice, setAutoAdjustNotice] = useState<string>('');

  // Keep numeric scale text input synced when scale updates via slider/handles/presets
  useEffect(() => {
    setScaleInput(String(Math.round(scale * 100)));
  }, [scale]);

  // Load image element whenever imageUrl changes (including PDF page turns)
  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      setImgEl(img);
      const w = img.naturalWidth || imageWidth || 1024;
      const h = img.naturalHeight || imageHeight || 768;
      setNaturalSize({ w, h });
    };
    img.src = imageUrl;
    return () => {
      cancelled = true;
    };
  }, [imageUrl, imageWidth, imageHeight]);

  // Observe responsive preview container width
  useEffect(() => {
    const el = previewWrapRef.current;
    if (!el) return;
    const update = () => {
      if (el.clientWidth > 0) setPreviewWidth(el.clientWidth);
    };
    update();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Compute preview layout metrics shared by renderer and pointer handlers
  function getPreviewMetrics() {
    const padX = 34;
    const padY = 30;
    const width = Math.max(280, previewWidth);
    const height = width < 480 ? 300 : 440;
    const availW = Math.max(120, width - padX * 2);
    const availH = Math.max(120, height - padY * 2);
    const cellPx = Math.min(availW / Math.max(1, gridCols), availH / Math.max(1, gridRows));
    const boardW = gridCols * cellPx;
    const boardH = gridRows * cellPx;
    const originX = (width - boardW) / 2;
    const originY = (height - boardH) / 2;
    return { width, height, cellPx, boardW, boardH, originX, originY };
  }

  function getImageDrawRectPx(boardW: number, boardH: number) {
    return computeBackgroundDrawRect(
      naturalSize.w,
      naturalSize.h,
      boardW,
      boardH,
      fit,
      { gridCols, gridRows, offsetX, offsetY, scale }
    );
  }

  function hitTestImageCorner(
    boardX: number,
    boardY: number,
    boardW: number,
    boardH: number,
    radius = 14
  ): { corner: CornerHandle; rect: ReturnType<typeof computeBackgroundDrawRect> } | null {
    const rect = getImageDrawRectPx(boardW, boardH);
    const corners: { id: CornerHandle; x: number; y: number }[] = [
      { id: 'nw', x: rect.dx, y: rect.dy },
      { id: 'ne', x: rect.dx + rect.dw, y: rect.dy },
      { id: 'sw', x: rect.dx, y: rect.dy + rect.dh },
      { id: 'se', x: rect.dx + rect.dw, y: rect.dy + rect.dh },
    ];
    for (const c of corners) {
      if (Math.hypot(boardX - c.x, boardY - c.y) <= radius) {
        return { corner: c.id, rect };
      }
    }
    return null;
  }

  function applyAutoExpandIfNeeded(
    nextCols: number,
    nextRows: number,
    nextFit: MapBackgroundFit,
    nextOffsetX: number,
    nextOffsetY: number,
    nextScale: number
  ) {
    if (!autoCoverGrid) return;
    const res = expandGridToCoverAlignedImage({
      imgW: naturalSize.w,
      imgH: naturalSize.h,
      gridCols: nextCols,
      gridRows: nextRows,
      fit: nextFit,
      offsetX: nextOffsetX,
      offsetY: nextOffsetY,
      scale: nextScale,
    });
    if (res.adjusted) {
      setGridCols(res.gridCols);
      setGridRows(res.gridRows);
      setOffsetX(res.offsetX);
      setOffsetY(res.offsetY);
      setScale(clampBackgroundScale(res.scale));
      setFit(res.fit);
      setAutoAdjustNotice(
        `Grid self-adjusted to ${res.gridCols}×${res.gridRows} to cover the full image.`
      );
    }
  }

  function handleAutoFitWholeImage() {
    const auto = computeAutoGridForImage(naturalSize.w, naturalSize.h);
    setGridCols(auto.gridCols);
    setGridRows(auto.gridRows);
    setFit('contain');
    setOffsetX(0);
    setOffsetY(0);
    setScale(1);
    setAutoAdjustNotice(
      `Grid fitted to ${auto.gridCols}×${auto.gridRows} matching image aspect ratio.`
    );
  }

  function handleNudge(dxSquares: number, dySquares: number) {
    const nextX = +(offsetX + dxSquares).toFixed(3);
    const nextY = +(offsetY + dySquares).toFixed(3);
    setOffsetX(nextX);
    setOffsetY(nextY);
    applyAutoExpandIfNeeded(gridCols, gridRows, fit, nextX, nextY, scale);
  }

  function handleScaleStep(nextScale: number, commitAutoExpand = false) {
    const clamped = clampBackgroundScale(nextScale);
    setScale(clamped);
    if (commitAutoExpand) {
      applyAutoExpandIfNeeded(gridCols, gridRows, fit, offsetX, offsetY, clamped);
    }
  }

  function handleCommitScaleInput() {
    const parsed = Number(scaleInput);
    if (!Number.isFinite(parsed)) {
      setScaleInput(String(Math.round(scale * 100)));
      return;
    }
    const clamped = clampBackgroundScale(parsed / 100);
    setScale(clamped);
    setScaleInput(String(Math.round(clamped * 100)));
    applyAutoExpandIfNeeded(gridCols, gridRows, fit, offsetX, offsetY, clamped);
  }

  function handleInsertCustomGrid() {
    const created = createCustomMapGrid(customGrids, gridCols, gridRows);
    setCustomGrids((prev) => [...prev, created]);
    setSelectedGridId(created.id);
    setActiveTab('grids');
    setAutoAdjustNotice(
      `Inserted "${created.label}" (${created.cols}×${created.rows}). Drag it on the preview to position over any area.`
    );
  }

  function handleUpdateCustomGrid(id: string, patch: Partial<CustomMapGrid>) {
    setCustomGrids((prev) =>
      prev.map((g) => (g.id === id ? { ...g, ...patch } : g))
    );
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
    setSelectedGridId(dup.id);
  }

  function handleDeleteCustomGrid(id: string) {
    setCustomGrids((prev) => {
      const next = prev.filter((g) => g.id !== id);
      if (selectedGridId === id) {
        setSelectedGridId(next[0]?.id ?? null);
      }
      return next;
    });
  }

  function handleExpandMapForCustomGrids() {
    const bounds = computeGridBoundsForCustomGrids(gridCols, gridRows, customGrids);
    if (bounds.expanded) {
      setGridCols(bounds.gridCols);
      setGridRows(bounds.gridRows);
      setAutoAdjustNotice(
        `Expanded main map bounds to ${bounds.gridCols}×${bounds.gridRows} to enclose all custom grids.`
      );
    }
  }

  function clientToBoardPx(clientX: number, clientY: number) {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const metrics = getPreviewMetrics();
    return {
      boardX: clientX - rect.left - metrics.originX,
      boardY: clientY - rect.top - metrics.originY,
      metrics,
    };
  }

  function handleCanvasWheel(e: React.WheelEvent<HTMLCanvasElement>) {
    if (activeTab !== 'image') return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.05 : -0.05;
    handleScaleStep(scale + delta, false);
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {
      // ignore if pointer is not actively capturable (e.g. canceled touch or synthetic event)
    }
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const pt = clientToBoardPx(e.clientX, e.clientY);
    if (!pt) return;
    const { boardX, boardY, metrics } = pt;
    setAutoAdjustNotice('');

    // Two-finger tablet pinch to shrink/grow + drag uploaded background image
    if (activePointersRef.current.size >= 2 && activeTab === 'image') {
      const pts = Array.from(activePointersRef.current.values());
      const pinch = computePinchMetrics(pts[0], pts[1]);
      pinchAlignRef.current = {
        distance: Math.max(8, pinch.distance),
        centerX: pinch.centerX,
        centerY: pinch.centerY,
        startScale: scale,
        startOffsetX: offsetX,
        startOffsetY: offsetY,
        cellPx: Math.max(4, metrics.cellPx),
      };
      dragRef.current = null;
      setIsDragging(true);
      return;
    }

    if (activeTab === 'grids') {
      const hit = hitTestCustomMapGrid(
        boardX,
        boardY,
        customGrids,
        metrics.cellPx,
        getPointerHitRadius(e.pointerType, 13)
      );
      if (hit) {
        setSelectedGridId(hit.grid.id);
        if (hit.handle === 'se') {
          dragRef.current = {
            kind: 'resize-grid',
            pointerId: e.pointerId,
            gridId: hit.grid.id,
            originBoardX: hit.grid.x * metrics.cellPx,
            originBoardY: hit.grid.y * metrics.cellPx,
            cellPx: Math.max(4, metrics.cellPx),
            cellScale: hit.grid.cellScale,
          };
        } else {
          dragRef.current = {
            kind: 'move-grid',
            pointerId: e.pointerId,
            gridId: hit.grid.id,
            startClientX: e.clientX,
            startClientY: e.clientY,
            startX: hit.grid.x,
            startY: hit.grid.y,
            cellPx: Math.max(4, metrics.cellPx),
          };
        }
        setIsDragging(true);
        return;
      }
    }

    if (activeTab === 'image') {
      const cornerHit = hitTestImageCorner(
        boardX,
        boardY,
        metrics.boardW,
        metrics.boardH,
        getPointerHitRadius(e.pointerType, 14)
      );
      if (cornerHit) {
        dragRef.current = {
          kind: 'resize-image',
          pointerId: e.pointerId,
          corner: cornerHit.corner,
          centerX: cornerHit.rect.dx + cornerHit.rect.dw / 2,
          centerY: cornerHit.rect.dy + cornerHit.rect.dh / 2,
          startBoardX: boardX,
          startBoardY: boardY,
          startScale: scale,
        };
        setIsDragging(true);
        return;
      }
    }

    // Default: pan the background image
    dragRef.current = {
      kind: 'pan-image',
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startOffsetX: offsetX,
      startOffsetY: offsetY,
      cellPx: Math.max(4, metrics.cellPx),
    };
    setIsDragging(true);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    // Active two-finger pinch to scale + drag image
    if (activePointersRef.current.size >= 2 && pinchAlignRef.current) {
      const pts = Array.from(activePointersRef.current.values());
      const pinch = computePinchMetrics(pts[0], pts[1]);
      const p = pinchAlignRef.current;
      const ratio = Math.max(1, pinch.distance) / p.distance;
      const nextScale = clampBackgroundScale(p.startScale * ratio);
      const dxSq = (pinch.centerX - p.centerX) / p.cellPx;
      const dySq = (pinch.centerY - p.centerY) / p.cellPx;
      setScale(nextScale);
      setOffsetX(+(p.startOffsetX + dxSq).toFixed(3));
      setOffsetY(+(p.startOffsetY + dySq).toFixed(3));
      return;
    }

    const drag = dragRef.current;
    if (!drag) {
      // Update hover cursor hint for corner resize handles / custom grids
      const pt = clientToBoardPx(e.clientX, e.clientY);
      if (!pt) return;
      if (activeTab === 'grids') {
        const hit = hitTestCustomMapGrid(pt.boardX, pt.boardY, customGrids, pt.metrics.cellPx, 13);
        if (hit?.handle === 'se') {
          setHoverCursor('cursor-nwse-resize');
        } else if (hit?.handle === 'body') {
          setHoverCursor('cursor-move');
        } else {
          setHoverCursor('cursor-grab');
        }
      } else {
        const cornerHit = hitTestImageCorner(
          pt.boardX,
          pt.boardY,
          pt.metrics.boardW,
          pt.metrics.boardH,
          14
        );
        if (cornerHit) {
          setHoverCursor(
            cornerHit.corner === 'nw' || cornerHit.corner === 'se'
              ? 'cursor-nwse-resize'
              : 'cursor-nesw-resize'
          );
        } else {
          setHoverCursor('cursor-grab');
        }
      }
      return;
    }

    if (drag.pointerId !== e.pointerId) return;

    if (drag.kind === 'pan-image') {
      const dxSq = (e.clientX - drag.startClientX) / drag.cellPx;
      const dySq = (e.clientY - drag.startClientY) / drag.cellPx;
      setOffsetX(+(drag.startOffsetX + dxSq).toFixed(3));
      setOffsetY(+(drag.startOffsetY + dySq).toFixed(3));
      return;
    }

    if (drag.kind === 'resize-image') {
      const pt = clientToBoardPx(e.clientX, e.clientY);
      if (!pt) return;
      const nextScale = computeScaleFromCornerDrag({
        centerX: drag.centerX,
        centerY: drag.centerY,
        startX: drag.startBoardX,
        startY: drag.startBoardY,
        currentX: pt.boardX,
        currentY: pt.boardY,
        startScale: drag.startScale,
      });
      setScale(nextScale);
      return;
    }

    if (drag.kind === 'move-grid') {
      const dxSq = (e.clientX - drag.startClientX) / drag.cellPx;
      const dySq = (e.clientY - drag.startClientY) / drag.cellPx;
      // Snap to 0.25 square steps for crisp alignment with map artwork
      const snappedX = Math.round((drag.startX + dxSq) * 4) / 4;
      const snappedY = Math.round((drag.startY + dySq) * 4) / 4;
      handleUpdateCustomGrid(drag.gridId, {
        x: +Math.max(-4, Math.min(MAP_GRID_MAX_COLS - 2, snappedX)).toFixed(2),
        y: +Math.max(-4, Math.min(MAP_GRID_MAX_ROWS - 2, snappedY)).toFixed(2),
      });
      return;
    }

    if (drag.kind === 'resize-grid') {
      const pt = clientToBoardPx(e.clientX, e.clientY);
      if (!pt) return;
      const sqPx = Math.max(4, drag.cellPx * drag.cellScale);
      const nextCols = Math.max(
        2,
        Math.min(MAP_GRID_MAX_COLS, Math.round((pt.boardX - drag.originBoardX) / sqPx))
      );
      const nextRows = Math.max(
        2,
        Math.min(MAP_GRID_MAX_ROWS, Math.round((pt.boardY - drag.originBoardY) / sqPx))
      );
      handleUpdateCustomGrid(drag.gridId, { cols: nextCols, rows: nextRows });
    }
  }

  function handlePointerUp(e: React.PointerEvent<HTMLCanvasElement>) {
    activePointersRef.current.delete(e.pointerId);
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    } catch {
      // ignore if already released
    }

    if (pinchAlignRef.current) {
      if (activePointersRef.current.size < 2) {
        pinchAlignRef.current = null;
        setIsDragging(false);
        applyAutoExpandIfNeeded(gridCols, gridRows, fit, offsetX, offsetY, scale);
      }
      return;
    }

    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragRef.current = null;
    setIsDragging(false);

    if (drag.kind === 'pan-image') {
      const dxSq = (e.clientX - drag.startClientX) / drag.cellPx;
      const dySq = (e.clientY - drag.startClientY) / drag.cellPx;
      const finalX = +(drag.startOffsetX + dxSq).toFixed(3);
      const finalY = +(drag.startOffsetY + dySq).toFixed(3);
      setOffsetX(finalX);
      setOffsetY(finalY);
      applyAutoExpandIfNeeded(gridCols, gridRows, fit, finalX, finalY, scale);
    } else if (drag.kind === 'resize-image') {
      const pt = clientToBoardPx(e.clientX, e.clientY);
      const finalScale = pt
        ? computeScaleFromCornerDrag({
            centerX: drag.centerX,
            centerY: drag.centerY,
            startX: drag.startBoardX,
            startY: drag.startBoardY,
            currentX: pt.boardX,
            currentY: pt.boardY,
            startScale: drag.startScale,
          })
        : scale;
      setScale(finalScale);
      applyAutoExpandIfNeeded(gridCols, gridRows, fit, offsetX, offsetY, finalScale);
    }
  }

  // Compute live coverage & custom grid bounds check
  const currentRectCells = computeBackgroundDrawRect(
    naturalSize.w,
    naturalSize.h,
    gridCols,
    gridRows,
    fit,
    { gridCols, gridRows, offsetX, offsetY, scale }
  );
  const fullyCovered =
    currentRectCells.dx >= -0.04 &&
    currentRectCells.dy >= -0.04 &&
    currentRectCells.dx + currentRectCells.dw <= gridCols + 0.04 &&
    currentRectCells.dy + currentRectCells.dh <= gridRows + 0.04;

  const customBoundsCheck = computeGridBoundsForCustomGrids(
    gridCols,
    gridRows,
    customGrids
  );

  const selectedCustomGrid =
    customGrids.find((g) => g.id === selectedGridId) ?? null;

  // Render Interactive Preview Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { width, height, cellPx, boardW, boardH, originX, originY } =
      getPreviewMetrics();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);

    // Outer dark slate backdrop
    ctx.fillStyle = '#080D17';
    ctx.fillRect(0, 0, width, height);

    ctx.translate(originX, originY);

    // Board floor
    ctx.fillStyle = '#111A2E';
    ctx.fillRect(0, 0, boardW, boardH);

    let drawnImgRect: ReturnType<typeof computeBackgroundDrawRect> | null = null;
    if (imgEl && imgEl.naturalWidth > 0 && imgEl.naturalHeight > 0) {
      drawnImgRect = computeBackgroundDrawRect(
        imgEl.naturalWidth,
        imgEl.naturalHeight,
        boardW,
        boardH,
        fit,
        { gridCols, gridRows, offsetX, offsetY, scale }
      );

      // Draw faint ghost of overhanging portion outside the active grid so the DM sees full image bounds while resizing/dragging
      ctx.save();
      ctx.globalAlpha = Math.max(0.2, opacity * 0.36);
      ctx.drawImage(
        imgEl,
        drawnImgRect.sx,
        drawnImgRect.sy,
        drawnImgRect.sw,
        drawnImgRect.sh,
        drawnImgRect.dx,
        drawnImgRect.dy,
        drawnImgRect.dw,
        drawnImgRect.dh
      );
      ctx.restore();

      // Draw full-opacity image clipped inside the active grid board
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, boardW, boardH);
      ctx.clip();
      ctx.globalAlpha = opacity;
      ctx.drawImage(
        imgEl,
        drawnImgRect.sx,
        drawnImgRect.sy,
        drawnImgRect.sw,
        drawnImgRect.sh,
        drawnImgRect.dx,
        drawnImgRect.dy,
        drawnImgRect.dw,
        drawnImgRect.dh
      );
      ctx.restore();
    }

    // Primary Grid lines overlaid over the image
    const palette = GRID_LINE_STYLES[gridTheme];
    ctx.strokeStyle = palette.line;
    ctx.lineWidth = 1;
    for (let x = 0; x <= gridCols; x++) {
      ctx.beginPath();
      ctx.moveTo(x * cellPx, 0);
      ctx.lineTo(x * cellPx, boardH);
      ctx.stroke();
    }
    for (let y = 0; y <= gridRows; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * cellPx);
      ctx.lineTo(boardW, y * cellPx);
      ctx.stroke();
    }

    // Crisp outer grid border
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, boardW, boardH);

    // Draw inserted Custom Grids spanning additional areas
    drawCustomMapGrids(ctx, customGrids, cellPx, {
      selectedId: activeTab === 'grids' ? selectedGridId : null,
      showLabels: true,
      showHandles: activeTab === 'grids',
    });

    // Interactive Image Bounding Box + 4 Gold Corner Shrink/Grow Handles in Image Mode
    if (activeTab === 'image' && drawnImgRect) {
      ctx.save();
      ctx.strokeStyle = 'rgba(229, 184, 91, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      ctx.strokeRect(
        drawnImgRect.dx,
        drawnImgRect.dy,
        drawnImgRect.dw,
        drawnImgRect.dh
      );
      ctx.setLineDash([]);

      const handleSize = 11;
      const corners = [
        { x: drawnImgRect.dx, y: drawnImgRect.dy },
        { x: drawnImgRect.dx + drawnImgRect.dw, y: drawnImgRect.dy },
        { x: drawnImgRect.dx, y: drawnImgRect.dy + drawnImgRect.dh },
        { x: drawnImgRect.dx + drawnImgRect.dw, y: drawnImgRect.dy + drawnImgRect.dh },
      ];
      for (const c of corners) {
        ctx.fillStyle = '#E5B85B';
        ctx.fillRect(
          c.x - handleSize / 2,
          c.y - handleSize / 2,
          handleSize,
          handleSize
        );
        ctx.strokeStyle = '#0B111E';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(
          c.x - handleSize / 2,
          c.y - handleSize / 2,
          handleSize,
          handleSize
        );
      }
      ctx.restore();
    }

    // Column & Row Labels (skip dense labels on tiny mobile cells)
    const step = cellPx < 18 ? 2 : 1;
    ctx.fillStyle = '#94A8C4';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    for (let x = 0; x < gridCols; x += step) {
      ctx.fillText(getColumnLabel(x), x * cellPx + cellPx / 2, -6);
    }
    ctx.textAlign = 'right';
    for (let y = 0; y < gridRows; y += step) {
      ctx.fillText(String(y + 1), -6, y * cellPx + cellPx / 2 + 3);
    }

    ctx.restore();
  }, [
    imgEl,
    previewWidth,
    gridCols,
    gridRows,
    fit,
    opacity,
    offsetX,
    offsetY,
    scale,
    gridTheme,
    customGrids,
    selectedGridId,
    activeTab,
  ]);

  function handleConfirmApply() {
    let finalCols = gridCols;
    let finalRows = gridRows;
    let finalFit = fit;
    let finalOffsetX = offsetX;
    let finalOffsetY = offsetY;
    let finalScale = scale;

    if (autoCoverGrid && !fullyCovered) {
      const res = expandGridToCoverAlignedImage({
        imgW: naturalSize.w,
        imgH: naturalSize.h,
        gridCols: finalCols,
        gridRows: finalRows,
        fit: finalFit,
        offsetX: finalOffsetX,
        offsetY: finalOffsetY,
        scale: finalScale,
      });
      finalCols = res.gridCols;
      finalRows = res.gridRows;
      finalFit = res.fit;
      finalOffsetX = res.offsetX;
      finalOffsetY = res.offsetY;
      finalScale = clampBackgroundScale(res.scale);
    }

    // Also ensure main map bounds cover any visible custom grids placed past edges
    const gridBounds = computeGridBoundsForCustomGrids(
      finalCols,
      finalRows,
      customGrids
    );
    finalCols = gridBounds.gridCols;
    finalRows = gridBounds.gridRows;

    onApply({
      gridCols: finalCols,
      gridRows: finalRows,
      backgroundFit: finalFit,
      backgroundOpacity: opacity,
      backgroundOffsetX: finalOffsetX,
      backgroundOffsetY: finalOffsetY,
      backgroundScale: finalScale,
      customGrids,
    });
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Align Map Background to Grid"
      data-testid="map-bg-align-modal"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-4"
    >
      <div className="w-full max-w-5xl max-h-[92dvh] flex flex-col rounded-t-2xl sm:rounded-xl bg-[#152238] border border-[#263B5E] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-[#0F1A2C] border-b border-[#263B5E] px-4 sm:px-5 py-3.5 flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Grid2x2 className="w-4 h-4 text-[#E5B85B] shrink-0" />
              <h2 className="font-display text-base sm:text-lg font-bold text-[#F1F5F9] truncate">
                Align Map Background &amp; Grids
              </h2>
            </div>
            <p className="text-xs text-[#94A8C4] mt-0.5 truncate">
              {fileName || 'Uploaded Background'} · Drag the image to align, drag gold corners to shrink or grow, or insert custom grids for multi-area maps.
            </p>
          </div>
          <button
            type="button"
            aria-label="Cancel background alignment"
            onClick={onCancel}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#94A8C4] hover:text-[#F1F5F9] hover:bg-[#1C2D4A] shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left: Interactive Grid Alignment Canvas */}
          <div className="lg:col-span-8 space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#E5B85B]">
                <Move className="w-3.5 h-3.5 shrink-0" />
                {activeTab === 'grids'
                  ? 'Drag a custom grid to move it · Drag its corner square to resize'
                  : 'Drag to align · Pinch, drag gold corners, or scroll to shrink/grow'}
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  data-testid="align-quick-insert-grid-btn"
                  onClick={handleInsertCustomGrid}
                  className="min-h-[30px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#1C2D4A] border border-[#D4A243]/70 text-[11px] font-semibold text-[#E5B85B] hover:bg-[#263B5E]"
                >
                  <Plus className="w-3 h-3" />
                  Insert Grid
                </button>
                <span className="text-[#94A8C4] text-[11px] ml-1">Lines:</span>
                {(['gold', 'light', 'dark'] as GridLineTheme[]).map((themeKey) => (
                  <button
                    key={themeKey}
                    type="button"
                    onClick={() => setGridTheme(themeKey)}
                    className={`min-h-[30px] px-2 py-0.5 rounded text-[11px] font-semibold border transition-colors ${
                      gridTheme === themeKey
                        ? 'bg-[#D4A243] border-[#D4A243] text-[#0B111E]'
                        : 'bg-[#0F1A2C] border-[#263B5E] text-[#C2D0E3] hover:border-[#D4A243]'
                    }`}
                  >
                    {GRID_LINE_STYLES[themeKey].label}
                  </button>
                ))}
              </div>
            </div>

            <div
              ref={previewWrapRef}
              className="relative rounded-xl border border-[#263B5E] bg-[#080D17] overflow-hidden"
            >
              {pdfLoading && (
                <div className="absolute inset-0 z-10 bg-[#080D17]/80 flex items-center justify-center gap-2 text-xs font-semibold text-[#E5B85B]">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Rendering PDF page...
                </div>
              )}
              <canvas
                ref={canvasRef}
                data-testid="map-bg-align-canvas"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onWheel={handleCanvasWheel}
                className={`block w-full touch-none select-none ${
                  isDragging ? 'cursor-grabbing' : hoverCursor
                }`}
              />
              <div className="px-3.5 py-2 bg-[#0F1A2C] border-t border-[#263B5E] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#C2D0E3]">
                <span
                  data-testid="align-grid-summary"
                  className="font-mono-tabular font-semibold text-[#E5B85B]"
                >
                  Grid: {gridCols}×{gridRows} ({gridCols * 5}×{gridRows * 5} ft)
                  {customGrids.length > 0
                    ? ` · +${customGrids.length} custom ${customGrids.length === 1 ? 'grid' : 'grids'}`
                    : ''}
                </span>
                <span
                  data-testid="align-offset-readout"
                  className="font-mono-tabular text-[#94A8C4]"
                >
                  Offset X: {offsetX >= 0 ? `+${offsetX.toFixed(2)}` : offsetX.toFixed(2)} sq · Y:{' '}
                  {offsetY >= 0 ? `+${offsetY.toFixed(2)}` : offsetY.toFixed(2)} sq · Scale:{' '}
                  {Math.round(scale * 100)}%
                </span>
              </div>
            </div>

            {autoAdjustNotice && (
              <p
                role="status"
                className="text-xs font-medium text-emerald-300 bg-[#102E24] border border-emerald-700/70 rounded-lg px-3 py-2"
              >
                {autoAdjustNotice}
              </p>
            )}
          </div>

          {/* Right: Mode Switcher + Image/Grid or Custom Grids Controls */}
          <div className="lg:col-span-4 space-y-3 min-w-0">
            {/* Tab Switcher */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#0F1A2C] border border-[#263B5E]">
              <button
                type="button"
                data-testid="align-tab-image"
                onClick={() => setActiveTab('image')}
                className={`min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  activeTab === 'image'
                    ? 'bg-[#D4A243] text-[#0B111E]'
                    : 'text-[#C2D0E3] hover:bg-[#152238]'
                }`}
              >
                <Move className="w-3.5 h-3.5" />
                Image &amp; Scale
              </button>
              <button
                type="button"
                data-testid="align-tab-grids"
                onClick={() => setActiveTab('grids')}
                className={`min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  activeTab === 'grids'
                    ? 'bg-[#D4A243] text-[#0B111E]'
                    : 'text-[#C2D0E3] hover:bg-[#152238]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Custom Grids ({customGrids.length})
              </button>
            </div>

            {/* PDF Page Switcher if multi-page PDF */}
            {fileType === 'pdf' && pdfPageCount > 1 && onChangePdfPage && (
              <div className="rounded-xl bg-[#0F1A2C] border border-[#263B5E] p-3 space-y-2">
                <div className="text-xs font-semibold text-[#E5B85B]">
                  PDF Page Selection
                </div>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={pdfLoading || pdfPageNumber <= 1}
                    onClick={() => onChangePdfPage(pdfPageNumber - 1)}
                    className="min-h-[36px] px-2.5 rounded-lg border border-[#263B5E] bg-[#152238] text-xs font-semibold text-[#F1F5F9] hover:bg-[#1C2D4A] disabled:opacity-40 inline-flex items-center gap-1"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Prev
                  </button>
                  <span className="font-mono-tabular text-xs font-semibold text-[#F1F5F9]">
                    Page {pdfPageNumber} / {pdfPageCount}
                  </span>
                  <button
                    type="button"
                    disabled={pdfLoading || pdfPageNumber >= pdfPageCount}
                    onClick={() => onChangePdfPage(pdfPageNumber + 1)}
                    className="min-h-[36px] px-2.5 rounded-lg border border-[#263B5E] bg-[#152238] text-xs font-semibold text-[#F1F5F9] hover:bg-[#1C2D4A] disabled:opacity-40 inline-flex items-center gap-1"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'image' ? (
              <>
                {/* Enhanced Shrink / Grow Background Image Panel */}
                <div className="rounded-xl bg-[#0F1A2C] border border-[#263B5E] p-3 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#E5B85B]">
                      Shrink / Grow Image
                    </span>
                    <button
                      type="button"
                      onClick={() => handleScaleStep(1, true)}
                      className="text-[11px] font-semibold text-[#94A8C4] hover:text-[#E5B85B]"
                    >
                      Reset 100%
                    </button>
                  </div>

                  {/* Step Buttons + Direct Percentage Input */}
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      data-testid="align-scale-minus-10"
                      aria-label="Shrink image 10 percent"
                      onClick={() => handleScaleStep(scale - 0.1, true)}
                      className="min-h-[36px] px-2 rounded-lg bg-[#152238] border border-[#263B5E] hover:border-[#D4A243] text-[11px] font-mono-tabular font-semibold text-[#F1F5F9] shrink-0"
                    >
                      -10%
                    </button>
                    <button
                      type="button"
                      data-testid="align-scale-minus-1"
                      aria-label="Shrink image 1 percent"
                      onClick={() => handleScaleStep(scale - 0.01, true)}
                      className="min-h-[36px] px-2 rounded-lg bg-[#152238] border border-[#263B5E] hover:border-[#D4A243] text-[11px] font-mono-tabular font-semibold text-[#F1F5F9] shrink-0"
                    >
                      -1%
                    </button>
                    <div className="relative flex-1 min-w-[66px] flex items-center">
                      <input
                        type="number"
                        aria-label="Background image scale percent"
                        data-testid="align-scale-input"
                        min={Math.round(MAP_BG_MIN_SCALE * 100)}
                        max={Math.round(MAP_BG_MAX_SCALE * 100)}
                        value={scaleInput}
                        onChange={(e) => setScaleInput(e.target.value)}
                        onBlur={handleCommitScaleInput}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleCommitScaleInput();
                          }
                        }}
                        className="w-full min-h-[36px] pl-2 pr-5 rounded-lg border border-[#D4A243]/60 bg-[#152238] text-center font-mono-tabular text-xs font-bold text-[#E5B85B] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      />
                      <span className="pointer-events-none absolute right-2 text-[11px] font-mono-tabular text-[#94A8C4]">
                        %
                      </span>
                    </div>
                    <button
                      type="button"
                      data-testid="align-scale-plus-1"
                      aria-label="Grow image 1 percent"
                      onClick={() => handleScaleStep(scale + 0.01, true)}
                      className="min-h-[36px] px-2 rounded-lg bg-[#152238] border border-[#263B5E] hover:border-[#D4A243] text-[11px] font-mono-tabular font-semibold text-[#F1F5F9] shrink-0"
                    >
                      +1%
                    </button>
                    <button
                      type="button"
                      data-testid="align-scale-plus-10"
                      aria-label="Grow image 10 percent"
                      onClick={() => handleScaleStep(scale + 0.1, true)}
                      className="min-h-[36px] px-2 rounded-lg bg-[#152238] border border-[#263B5E] hover:border-[#D4A243] text-[11px] font-mono-tabular font-semibold text-[#F1F5F9] shrink-0"
                    >
                      +10%
                    </button>
                  </div>

                  {/* Smooth 1% Precision Slider (25% - 300%) */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono-tabular text-[#94A8C4]">
                      <span>25% (Shrink)</span>
                      <span>100%</span>
                      <span>300% (Grow)</span>
                    </div>
                    <input
                      type="range"
                      aria-label="Background image scale"
                      data-testid="align-scale-slider"
                      min={25}
                      max={300}
                      step={1}
                      value={Math.round(scale * 100)}
                      onChange={(e) => handleScaleStep(Number(e.target.value) / 100, false)}
                      onPointerUp={() =>
                        applyAutoExpandIfNeeded(gridCols, gridRows, fit, offsetX, offsetY, scale)
                      }
                      onKeyUp={() =>
                        applyAutoExpandIfNeeded(gridCols, gridRows, fit, offsetX, offsetY, scale)
                      }
                      className="w-full accent-[#D4A243] cursor-pointer"
                    />
                  </div>

                  {/* Preset Scale Chips */}
                  <div className="grid grid-cols-6 gap-1">
                    {SCALE_PRESETS.map((preset) => {
                      const active = Math.abs(scale - preset) < 0.015;
                      return (
                        <button
                          key={preset}
                          type="button"
                          data-testid={`align-scale-preset-${Math.round(preset * 100)}`}
                          onClick={() => handleScaleStep(preset, true)}
                          className={`min-h-[30px] rounded font-mono-tabular text-[10px] font-semibold border transition-colors ${
                            active
                              ? 'bg-[#D4A243] border-[#D4A243] text-[#0B111E]'
                              : 'bg-[#152238] border-[#263B5E] text-[#C2D0E3] hover:border-[#D4A243]'
                          }`}
                        >
                          {Math.round(preset * 100)}%
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Fine-Tune Position Nudge Pad */}
                <div className="rounded-xl bg-[#0F1A2C] border border-[#263B5E] p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#E5B85B]">
                      Position Alignment
                    </span>
                    <div className="flex items-center gap-1">
                      {([0.05, 0.1, 0.25] as const).map((stepVal) => (
                        <button
                          key={stepVal}
                          type="button"
                          onClick={() => setNudgeStep(stepVal)}
                          className={`px-1.5 py-0.5 rounded font-mono-tabular text-[10px] font-semibold border ${
                            nudgeStep === stepVal
                              ? 'bg-[#D4A243] border-[#D4A243] text-[#0B111E]'
                              : 'bg-[#152238] border-[#263B5E] text-[#94A8C4]'
                          }`}
                        >
                          {stepVal}sq
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 max-w-[168px] mx-auto">
                    <div />
                    <button
                      type="button"
                      aria-label="Nudge image up"
                      data-testid="align-nudge-up"
                      onClick={() => handleNudge(0, -nudgeStep)}
                      className="min-h-[34px] rounded-lg bg-[#152238] border border-[#263B5E] hover:border-[#D4A243] text-[#F1F5F9] inline-flex items-center justify-center"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <div />
                    <button
                      type="button"
                      aria-label="Nudge image left"
                      data-testid="align-nudge-left"
                      onClick={() => handleNudge(-nudgeStep, 0)}
                      className="min-h-[34px] rounded-lg bg-[#152238] border border-[#263B5E] hover:border-[#D4A243] text-[#F1F5F9] inline-flex items-center justify-center"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Reset image position and scale"
                      data-testid="align-reset-btn"
                      onClick={handleAutoFitWholeImage}
                      className="min-h-[34px] rounded-lg bg-[#1C2D4A] border border-[#263B5E] hover:border-[#D4A243] text-[#E5B85B] inline-flex items-center justify-center"
                      title="Re-center & auto-fit grid"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Nudge image right"
                      data-testid="align-nudge-right"
                      onClick={() => handleNudge(nudgeStep, 0)}
                      className="min-h-[34px] rounded-lg bg-[#152238] border border-[#263B5E] hover:border-[#D4A243] text-[#F1F5F9] inline-flex items-center justify-center"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <div />
                    <button
                      type="button"
                      aria-label="Nudge image down"
                      data-testid="align-nudge-down"
                      onClick={() => handleNudge(0, nudgeStep)}
                      className="min-h-[34px] rounded-lg bg-[#152238] border border-[#263B5E] hover:border-[#D4A243] text-[#F1F5F9] inline-flex items-center justify-center"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <div />
                  </div>
                </div>

                {/* Primary Grid Coverage & Opacity/Fit */}
                <div className="rounded-xl bg-[#0F1A2C] border border-[#263B5E] p-3 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#E5B85B]">
                      Primary Grid Coverage
                    </span>
                    <button
                      type="button"
                      data-testid="align-autofit-grid-btn"
                      onClick={handleAutoFitWholeImage}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#1C2D4A] border border-[#D4A243]/60 text-[11px] font-semibold text-[#E5B85B] hover:bg-[#263B5E]"
                    >
                      <Maximize2 className="w-3 h-3" />
                      Auto-Fit Grid
                    </button>
                  </div>

                  <label className="flex items-start gap-2 text-xs text-[#C2D0E3] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoCoverGrid}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setAutoCoverGrid(checked);
                        if (checked) {
                          applyAutoExpandIfNeeded(
                            gridCols,
                            gridRows,
                            fit,
                            offsetX,
                            offsetY,
                            scale
                          );
                        }
                      }}
                      className="mt-0.5 accent-[#D4A243]"
                    />
                    <span>Auto-adjust grid to cover the full image on release</span>
                  </label>

                  <div className="grid grid-cols-2 gap-2">
                    <label className="block">
                      <span className="text-[11px] text-[#94A8C4]">
                        Columns ({MAP_GRID_MIN_COLS}–{MAP_GRID_MAX_COLS})
                      </span>
                      <input
                        type="number"
                        aria-label="Preview Grid Columns"
                        min={MAP_GRID_MIN_COLS}
                        max={MAP_GRID_MAX_COLS}
                        value={gridCols}
                        onChange={(e) =>
                          setGridCols(
                            Math.max(
                              MAP_GRID_MIN_COLS,
                              Math.min(
                                MAP_GRID_MAX_COLS,
                                Math.round(Number(e.target.value) || gridCols)
                              )
                            )
                          )
                        }
                        className="mt-1 w-full min-h-[36px] px-2.5 py-1 rounded-lg border border-[#263B5E] bg-[#152238] font-mono-tabular text-xs text-[#F1F5F9]"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[11px] text-[#94A8C4]">
                        Rows ({MAP_GRID_MIN_ROWS}–{MAP_GRID_MAX_ROWS})
                      </span>
                      <input
                        type="number"
                        aria-label="Preview Grid Rows"
                        min={MAP_GRID_MIN_ROWS}
                        max={MAP_GRID_MAX_ROWS}
                        value={gridRows}
                        onChange={(e) =>
                          setGridRows(
                            Math.max(
                              MAP_GRID_MIN_ROWS,
                              Math.min(
                                MAP_GRID_MAX_ROWS,
                                Math.round(Number(e.target.value) || gridRows)
                              )
                            )
                          )
                        }
                        className="mt-1 w-full min-h-[36px] px-2.5 py-1 rounded-lg border border-[#263B5E] bg-[#152238] font-mono-tabular text-xs text-[#F1F5F9]"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <div className="flex items-center justify-between text-xs text-[#C2D0E3]">
                      <span className="font-medium">Background Opacity</span>
                      <span className="font-mono-tabular text-[#E5B85B]">
                        {Math.round(opacity * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      aria-label="Preview background opacity"
                      min={15}
                      max={100}
                      step={5}
                      value={Math.round(opacity * 100)}
                      onChange={(e) => setOpacity(Number(e.target.value) / 100)}
                      className="mt-1 w-full accent-[#D4A243] cursor-pointer"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[11px] text-[#94A8C4]">Fit Mode</span>
                    <select
                      aria-label="Preview fit mode"
                      value={fit}
                      onChange={(e) => setFit(e.target.value as MapBackgroundFit)}
                      className="mt-1 w-full min-h-[36px] px-2.5 py-1 rounded-lg border border-[#263B5E] bg-[#152238] text-xs text-[#F1F5F9]"
                    >
                      <option value="contain">Contain (Full Image Visible)</option>
                      <option value="stretch">Stretch to Grid</option>
                      <option value="cover">Cover (Fill Grid)</option>
                    </select>
                  </label>
                </div>
              </>
            ) : (
              /* Custom Grids Manager Tab */
              <div className="rounded-xl bg-[#0F1A2C] border border-[#263B5E] p-3 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xs font-semibold text-[#E5B85B]">
                      Multi-Area Custom Grids
                    </h3>
                    <p className="text-[11px] text-[#94A8C4]">
                      Insert independent grids for separate rooms, floors, or encounter zones.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  data-testid="align-insert-custom-grid-btn"
                  onClick={handleInsertCustomGrid}
                  className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#D4A243] hover:bg-[#E5B85B] text-[#0B111E] text-xs font-bold transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Insert Custom Grid
                </button>

                {customBoundsCheck.expanded && (
                  <button
                    type="button"
                    onClick={handleExpandMapForCustomGrids}
                    className="w-full min-h-[34px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1C2D4A] border border-[#D4A243]/60 text-[#E5B85B] text-[11px] font-semibold hover:bg-[#263B5E]"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Expand Map to {customBoundsCheck.gridCols}×{customBoundsCheck.gridRows} to Fit Grids
                  </button>
                )}

                {customGrids.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-[#263B5E] p-4 text-center text-xs text-[#94A8C4]">
                    No custom grids added yet. Click &ldquo;Insert Custom Grid&rdquo; to overlay additional tactical grids across different areas of your map.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {/* List of Custom Grids */}
                    <div className="space-y-1 max-h-36 overflow-y-auto pr-0.5">
                      {customGrids.map((g) => {
                        const isSelected = g.id === selectedGridId;
                        return (
                          <div
                            key={g.id}
                            className={`flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs transition-colors ${
                              isSelected
                                ? 'bg-[#1C2D4A] border-[#D4A243] text-[#F1F5F9]'
                                : 'bg-[#152238] border-[#263B5E] text-[#C2D0E3] hover:border-[#3A527A]'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => setSelectedGridId(g.id)}
                              className="flex items-center gap-2 min-w-0 flex-1 text-left"
                            >
                              <span
                                className="w-3 h-3 rounded-xs shrink-0 border border-black/40"
                                style={{ backgroundColor: g.color }}
                              />
                              <span className="truncate font-semibold">{g.label}</span>
                              <span className="font-mono-tabular text-[10px] text-[#94A8C4] shrink-0">
                                {g.cols}×{g.rows}
                              </span>
                            </button>
                            <div className="flex items-center gap-0.5 shrink-0">
                              <button
                                type="button"
                                aria-label={`Toggle ${g.label} visibility`}
                                onClick={() =>
                                  handleUpdateCustomGrid(g.id, {
                                    visible: g.visible === false,
                                  })
                                }
                                className="w-7 h-7 inline-flex items-center justify-center rounded hover:bg-[#0F1A2C] text-[#94A8C4] hover:text-[#F1F5F9]"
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
                                className="w-7 h-7 inline-flex items-center justify-center rounded hover:bg-[#0F1A2C] text-[#94A8C4] hover:text-[#F1F5F9]"
                              >
                                <Copy className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                aria-label={`Delete ${g.label}`}
                                onClick={() => handleDeleteCustomGrid(g.id)}
                                className="w-7 h-7 inline-flex items-center justify-center rounded hover:bg-[#0F1A2C] text-rose-400 hover:text-rose-300"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Selected Custom Grid Inspector */}
                    {selectedCustomGrid && (
                      <div
                        data-testid="align-custom-grid-inspector"
                        className="rounded-lg bg-[#152238] border border-[#263B5E] p-2.5 space-y-2.5"
                      >
                        <label className="block">
                          <span className="text-[11px] text-[#94A8C4]">Area Label</span>
                          <input
                            type="text"
                            aria-label="Custom Grid Label"
                            value={selectedCustomGrid.label}
                            onChange={(e) =>
                              handleUpdateCustomGrid(selectedCustomGrid.id, {
                                label: e.target.value,
                              })
                            }
                            className="mt-1 w-full min-h-[34px] px-2.5 py-1 rounded-lg border border-[#263B5E] bg-[#0F1A2C] text-xs text-[#F1F5F9]"
                          />
                        </label>

                        <div className="grid grid-cols-2 gap-2">
                          <label className="block">
                            <span className="text-[11px] text-[#94A8C4]">Columns</span>
                            <input
                              type="number"
                              aria-label="Custom Grid Columns"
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
                              className="mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#263B5E] bg-[#0F1A2C] font-mono-tabular text-xs text-[#F1F5F9]"
                            />
                          </label>
                          <label className="block">
                            <span className="text-[11px] text-[#94A8C4]">Rows</span>
                            <input
                              type="number"
                              aria-label="Custom Grid Rows"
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
                              className="mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#263B5E] bg-[#0F1A2C] font-mono-tabular text-xs text-[#F1F5F9]"
                            />
                          </label>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <label className="block">
                            <span className="text-[11px] text-[#94A8C4]">X Position (sq)</span>
                            <input
                              type="number"
                              step={0.25}
                              aria-label="Custom Grid X"
                              value={selectedCustomGrid.x}
                              onChange={(e) =>
                                handleUpdateCustomGrid(selectedCustomGrid.id, {
                                  x: +(Number(e.target.value) || 0).toFixed(2),
                                })
                              }
                              className="mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#263B5E] bg-[#0F1A2C] font-mono-tabular text-xs text-[#F1F5F9]"
                            />
                          </label>
                          <label className="block">
                            <span className="text-[11px] text-[#94A8C4]">Y Position (sq)</span>
                            <input
                              type="number"
                              step={0.25}
                              aria-label="Custom Grid Y"
                              value={selectedCustomGrid.y}
                              onChange={(e) =>
                                handleUpdateCustomGrid(selectedCustomGrid.id, {
                                  y: +(Number(e.target.value) || 0).toFixed(2),
                                })
                              }
                              className="mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#263B5E] bg-[#0F1A2C] font-mono-tabular text-xs text-[#F1F5F9]"
                            />
                          </label>
                        </div>

                        <label className="block">
                          <div className="flex items-center justify-between text-[11px] text-[#C2D0E3]">
                            <span>Cell Size Multiplier</span>
                            <span className="font-mono-tabular text-[#E5B85B]">
                              {selectedCustomGrid.cellScale.toFixed(2)}×
                            </span>
                          </div>
                          <div className="mt-1 flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label="Decrease custom grid cell size"
                              onClick={() =>
                                handleUpdateCustomGrid(selectedCustomGrid.id, {
                                  cellScale: Math.max(
                                    0.5,
                                    +(selectedCustomGrid.cellScale - 0.1).toFixed(2)
                                  ),
                                })
                              }
                              className="w-7 h-7 inline-flex items-center justify-center rounded bg-[#0F1A2C] border border-[#263B5E] text-[#F1F5F9] hover:border-[#D4A243]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <input
                              type="range"
                              aria-label="Custom Grid Cell Scale"
                              min={50}
                              max={250}
                              step={5}
                              value={Math.round(selectedCustomGrid.cellScale * 100)}
                              onChange={(e) =>
                                handleUpdateCustomGrid(selectedCustomGrid.id, {
                                  cellScale: +(Number(e.target.value) / 100).toFixed(2),
                                })
                              }
                              className="flex-1 accent-[#D4A243] cursor-pointer"
                            />
                            <button
                              type="button"
                              aria-label="Increase custom grid cell size"
                              onClick={() =>
                                handleUpdateCustomGrid(selectedCustomGrid.id, {
                                  cellScale: Math.min(
                                    2.5,
                                    +(selectedCustomGrid.cellScale + 0.1).toFixed(2)
                                  ),
                                })
                              }
                              className="w-7 h-7 inline-flex items-center justify-center rounded bg-[#0F1A2C] border border-[#263B5E] text-[#F1F5F9] hover:border-[#D4A243]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </label>

                        <div className="space-y-1">
                          <span className="text-[11px] text-[#94A8C4]">Grid Color</span>
                          <div className="flex items-center gap-1.5">
                            {CUSTOM_GRID_COLORS.map((hex) => (
                              <button
                                key={hex}
                                type="button"
                                aria-label={`Set custom grid color ${hex}`}
                                onClick={() =>
                                  handleUpdateCustomGrid(selectedCustomGrid.id, {
                                    color: hex,
                                  })
                                }
                                className={`w-8 h-8 rounded-md border-2 transition-transform cursor-pointer ${
                                  selectedCustomGrid.color === hex
                                    ? 'border-white scale-110'
                                    : 'border-[#0B111E]'
                                }`}
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-[#0F1A2C] border-t border-[#263B5E] px-4 sm:px-5 py-3 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2.5 shrink-0 pb-safe">
          <span className="text-xs text-[#94A8C4]">
            {fullyCovered
              ? `Full image covered within ${gridCols}×${gridRows} grid${
                  customGrids.length > 0
                    ? ` + ${customGrids.length} custom ${customGrids.length === 1 ? 'grid' : 'grids'}.`
                    : '.'
                }`
              : `Image extends past edges — grid will auto-expand on apply.`}
          </span>
          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2">
            <button
              type="button"
              onClick={onCancel}
              className="min-h-[42px] sm:min-h-[38px] px-4 py-1.5 rounded-lg border border-[#263B5E] bg-[#152238] hover:bg-[#1C2D4A] text-xs font-semibold text-[#C2D0E3]"
            >
              Cancel
            </button>
            <button
              type="button"
              data-testid="apply-bg-align-btn"
              disabled={pdfLoading}
              onClick={handleConfirmApply}
              className="min-h-[42px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-5 py-1.5 rounded-lg bg-[#D4A243] hover:bg-[#E5B85B] text-[#0B111E] text-xs font-bold disabled:opacity-50"
            >
              <Check className="w-4 h-4" />
              Apply Background &amp; Grids
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
