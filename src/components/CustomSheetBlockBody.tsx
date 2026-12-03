import React, { useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Flame,
  GripVertical,
  LayoutGrid,
  Maximize2,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  formatSpellDamageSummary,
  formatSpellLevelTitle,
  getMaxSpellLevelForEdition,
} from '../data/classSpellLists';
import type { GameSystem } from '../types/ttrpg';
import {
  BUBBLE_SIZE_PRESETS,
  clampColStartForSpan,
  computeAbilityModifier,
  computeResizedBubbleSpan,
  computeSnapTargetCell,
  CURRENCY_WRITEIN_BUBBLE_ID,
  formatWidgetSize,
  resolveBubbleGridLayout,
  snapBubbleToCell,
  spanToHalfTracks,
  startToHalfTrack,
  type BubbleRowSpan,
  type CustomSheetBlock,
  type CustomSheetSpellItem,
  type GridColStart,
  type GridSpan,
  type ResolvedSnapPlacement,
  type SnapBoardItem,
  type SnapResolution,
} from '../utils/customSheetBlocks';

const BUBBLE_TRACK_COL_START_CLASSES: Record<number, string> = {
  1: 'col-start-1',
  2: 'col-start-2',
  3: 'col-start-3',
  4: 'col-start-4',
  5: 'col-start-5',
  6: 'col-start-6',
  7: 'col-start-7',
  8: 'col-start-8',
};

const BUBBLE_TRACK_COL_SPAN_CLASSES: Record<number, string> = {
  1: 'col-span-1',
  2: 'col-span-2',
  3: 'col-span-3',
  4: 'col-span-4',
  5: 'col-span-5',
  6: 'col-span-6',
  7: 'col-span-7',
  8: 'col-span-8',
};

const BUBBLE_TRACK_ROW_START_CLASSES: Record<number, string> = {
  1: 'row-start-1',
  2: 'row-start-2',
  3: 'row-start-3',
  4: 'row-start-4',
  5: 'row-start-5',
  6: 'row-start-6',
  7: 'row-start-7',
  8: 'row-start-8',
  9: 'row-start-9',
  10: 'row-start-10',
  11: 'row-start-11',
  12: 'row-start-12',
  13: 'row-start-[13]',
  14: 'row-start-[14]',
  15: 'row-start-[15]',
  16: 'row-start-[16]',
  17: 'row-start-[17]',
  18: 'row-start-[18]',
  19: 'row-start-[19]',
  20: 'row-start-[20]',
  21: 'row-start-[21]',
  22: 'row-start-[22]',
  23: 'row-start-[23]',
  24: 'row-start-[24]',
  25: 'row-start-[25]',
  26: 'row-start-[26]',
  27: 'row-start-[27]',
  28: 'row-start-[28]',
  29: 'row-start-[29]',
  30: 'row-start-[30]',
  31: 'row-start-[31]',
  32: 'row-start-[32]',
  33: 'row-start-[33]',
  34: 'row-start-[34]',
  35: 'row-start-[35]',
  36: 'row-start-[36]',
  37: 'row-start-[37]',
  38: 'row-start-[38]',
  39: 'row-start-[39]',
  40: 'row-start-[40]',
  41: 'row-start-[41]',
  42: 'row-start-[42]',
  43: 'row-start-[43]',
  44: 'row-start-[44]',
  45: 'row-start-[45]',
  46: 'row-start-[46]',
  47: 'row-start-[47]',
  48: 'row-start-[48]',
};

const BUBBLE_TRACK_ROW_SPAN_CLASSES: Record<number, string> = {
  1: 'row-span-1',
  2: 'row-span-2',
  3: 'row-span-3',
  4: 'row-span-4',
};

const BUBBLE_ROW_UNIT_PX = 68;
const BUBBLE_GAP_PX = 6;

function getBubblePlacementClasses(placement: ResolvedSnapPlacement): string {
  const cStart = startToHalfTrack(placement.colStart);
  const cSpan = spanToHalfTracks(placement.colSpan);
  const rStart = startToHalfTrack(placement.rowStart);
  const rSpan = spanToHalfTracks(placement.rowSpan);
  const colStartCls = BUBBLE_TRACK_COL_START_CLASSES[cStart] ?? 'col-start-1';
  const colSpanCls = BUBBLE_TRACK_COL_SPAN_CLASSES[cSpan] ?? 'col-span-4';
  const rowStartCls = BUBBLE_TRACK_ROW_START_CLASSES[rStart] ?? 'row-start-auto';
  const rowSpanCls = BUBBLE_TRACK_ROW_SPAN_CLASSES[rSpan] ?? 'row-span-2';
  return `${colStartCls} ${colSpanCls} ${rowStartCls} ${rowSpanCls}`;
}

interface BubbleResizeDragState {
  targetKind: 'row' | 'spell' | 'currency-notes';
  targetId: string;
  pointerId: number;
  startX: number;
  startY: number;
  startColSpan: GridSpan;
  startRowSpan: BubbleRowSpan;
  previewColSpan: GridSpan;
  previewRowSpan: BubbleRowSpan;
  colUnitPx: number;
}

interface BubbleSnapDragState {
  boardKind: 'row' | 'spell' | 'currency';
  bubbleId: string;
  pointerId: number;
  colSpan: GridSpan;
  rowSpan: BubbleRowSpan;
  origColStart: GridColStart;
  origRowStart: number;
  previewColStart: GridColStart;
  previewRowStart: number;
  grabOffsetX: number;
  grabOffsetY: number;
  rowUnitPx: number;
  maxRows: number;
}

interface CustomSheetBlockBodyProps {
  block: CustomSheetBlock;
  system: GameSystem;
  characterClass: string;
  viewMode: 'edit' | 'preview';
  snapMode?: SnapResolution;
  onUpdateBlock: (blockId: string, patch: Partial<CustomSheetBlock>) => void;
  onUpdateRow: (
    blockId: string,
    rowId: string,
    field: 'label' | 'value' | 'meta',
    nextVal: string
  ) => void;
  onAddRow: (blockId: string, preset?: { label?: string; colSpan?: GridSpan }) => void;
  onDeleteRow: (blockId: string, rowId: string) => void;
  onMoveBubble: (blockId: string, fromIdx: number, toIdx: number) => void;
  onResizeBubble: (
    blockId: string,
    bubbleId: string,
    colSpan: GridSpan,
    rowSpan: BubbleRowSpan
  ) => void;
  onSnapBubble: (
    blockId: string,
    bubbleId: string,
    colStart: GridColStart,
    rowStart: number
  ) => void;
  onPackBubbles: (blockId: string) => void;
  onOpenSpellPicker: (blockId: string) => void;
  onUpdateSpellBubble: (
    blockId: string,
    spellId: string,
    patch: Partial<CustomSheetSpellItem>
  ) => void;
  onDeleteSpell: (blockId: string, spellId: string) => void;
  onMoveSpellBubble: (blockId: string, fromIdx: number, toIdx: number) => void;
  onResizeSpellBubble: (
    blockId: string,
    spellId: string,
    colSpan: GridSpan,
    rowSpan: BubbleRowSpan
  ) => void;
  onSnapSpellBubble: (
    blockId: string,
    spellId: string,
    colStart: GridColStart,
    rowStart: number
  ) => void;
  onBubbleResizeActiveChange?: (active: boolean) => void;
}

const WriteInLine: React.FC<{ label: string; className?: string }> = ({
  label,
  className = '',
}) => (
  <span
    data-testid="writein-line"
    aria-label={`Blank write-in line for ${label}`}
    className={`inline-block flex-1 min-w-[44px] h-4 border-b border-slate-500/80 ${className}`}
  />
);

export const CustomSheetBlockBody: React.FC<CustomSheetBlockBodyProps> = ({
  block,
  system,
  characterClass,
  viewMode,
  snapMode = 'half',
  onUpdateBlock,
  onUpdateRow,
  onAddRow,
  onDeleteRow,
  onMoveBubble,
  onResizeBubble,
  onSnapBubble,
  onPackBubbles,
  onOpenSpellPicker,
  onUpdateSpellBubble,
  onDeleteSpell,
  onMoveSpellBubble,
  onResizeSpellBubble,
  onSnapSpellBubble,
  onBubbleResizeActiveChange,
}) => {
  const [expandedSpellIds, setExpandedSpellIds] = useState<Record<string, boolean>>({});
  const [editingSpellIds, setEditingSpellIds] = useState<Record<string, boolean>>({});
  const [bubbleResize, setBubbleResize] = useState<BubbleResizeDragState | null>(null);
  const [bubbleSnapDrag, setBubbleSnapDrag] = useState<BubbleSnapDragState | null>(null);
  const bubbleGridRef = useRef<HTMLDivElement | null>(null);

  function toggleSpellDesc(spellId: string) {
    setExpandedSpellIds((prev) => ({ ...prev, [spellId]: !prev[spellId] }));
  }

  function toggleSpellEdit(spellId: string) {
    setEditingSpellIds((prev) => ({ ...prev, [spellId]: !prev[spellId] }));
  }

  /* ── Photo-Style Bottom-Right Corner Resize Gesture ── */
  function startBubbleCornerResize(
    e: React.PointerEvent<HTMLButtonElement>,
    targetKind: 'row' | 'spell' | 'currency-notes',
    targetId: string,
    startColSpan: GridSpan,
    startRowSpan: BubbleRowSpan
  ) {
    e.preventDefault();
    e.stopPropagation();
    const gridWidth = bubbleGridRef.current?.clientWidth ?? 400;
    const colUnitPx = Math.max(40, (gridWidth + BUBBLE_GAP_PX) / 4);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic events
    }
    onBubbleResizeActiveChange?.(true);
    setBubbleResize({
      targetKind,
      targetId,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startColSpan,
      startRowSpan,
      previewColSpan: startColSpan,
      previewRowSpan: startRowSpan,
      colUnitPx,
    });
  }

  function moveBubbleCornerResize(e: React.PointerEvent<HTMLButtonElement>) {
    if (!bubbleResize || e.pointerId !== bubbleResize.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    const next = computeResizedBubbleSpan({
      startColSpan: bubbleResize.startColSpan,
      startRowSpan: bubbleResize.startRowSpan,
      deltaX: e.clientX - bubbleResize.startX,
      deltaY: e.clientY - bubbleResize.startY,
      colUnitPx: bubbleResize.colUnitPx,
      rowUnitPx: BUBBLE_ROW_UNIT_PX + BUBBLE_GAP_PX,
      snapMode,
    });
    if (
      next.colSpan !== bubbleResize.previewColSpan ||
      next.rowSpan !== bubbleResize.previewRowSpan
    ) {
      setBubbleResize((prev) =>
        prev
          ? {
              ...prev,
              previewColSpan: next.colSpan,
              previewRowSpan: next.rowSpan,
            }
          : null
      );
    }
  }

  function endBubbleCornerResize(e: React.PointerEvent<HTMLButtonElement>) {
    if (!bubbleResize || e.pointerId !== bubbleResize.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore release failure
    }
    if (bubbleResize.targetKind === 'row') {
      onResizeBubble(
        block.id,
        bubbleResize.targetId,
        bubbleResize.previewColSpan,
        bubbleResize.previewRowSpan
      );
    } else if (bubbleResize.targetKind === 'spell') {
      onResizeSpellBubble(
        block.id,
        bubbleResize.targetId,
        bubbleResize.previewColSpan,
        bubbleResize.previewRowSpan
      );
    } else {
      const nextCol = bubbleResize.previewColSpan;
      const clampedStart =
        typeof block.notesColStart === 'number'
          ? clampColStartForSpan(block.notesColStart, nextCol)
          : nextCol <= 2
            ? 3
            : 1;
      onUpdateBlock(block.id, {
        notesColSpan: nextCol,
        notesRowSpan: bubbleResize.previewRowSpan,
        notesColStart: clampedStart,
      });
    }
    setBubbleResize(null);
    onBubbleResizeActiveChange?.(false);
  }

  /* ── Tactile 2D Snap-and-Play Pointer Drag Gesture ── */
  function startBubbleSnapDrag(
    e: React.PointerEvent<HTMLButtonElement>,
    boardKind: 'row' | 'spell' | 'currency',
    placement: ResolvedSnapPlacement,
    totalRows: number
  ) {
    if (viewMode !== 'edit' || bubbleResize) return;
    e.preventDefault();
    e.stopPropagation();

    const gridEl = bubbleGridRef.current;
    const gridRect = gridEl?.getBoundingClientRect();
    const bubbleEl = e.currentTarget.closest('[data-bubble-id]') as HTMLElement | null;
    const bubbleRect = bubbleEl?.getBoundingClientRect();

    const grabOffsetX = bubbleRect ? Math.max(0, e.clientX - bubbleRect.left) : 16;
    const grabOffsetY = bubbleRect ? Math.max(0, e.clientY - bubbleRect.top) : 12;
    const safeRows = Math.max(1, totalRows);
    const estimatedRowUnit = gridRect
      ? Math.max(52, (gridRect.height - BUBBLE_GAP_PX * (safeRows - 1)) / safeRows)
      : BUBBLE_ROW_UNIT_PX;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic capture failure
    }
    onBubbleResizeActiveChange?.(true);
    setBubbleSnapDrag({
      boardKind,
      bubbleId: placement.id,
      pointerId: e.pointerId,
      colSpan: placement.colSpan,
      rowSpan: placement.rowSpan,
      origColStart: placement.colStart,
      origRowStart: placement.rowStart,
      previewColStart: placement.colStart,
      previewRowStart: placement.rowStart,
      grabOffsetX,
      grabOffsetY,
      rowUnitPx: estimatedRowUnit,
      maxRows: safeRows,
    });
  }

  function moveBubbleSnapDrag(e: React.PointerEvent<HTMLButtonElement>) {
    if (!bubbleSnapDrag || e.pointerId !== bubbleSnapDrag.pointerId) return;
    e.preventDefault();
    e.stopPropagation();

    const gridRect = bubbleGridRef.current?.getBoundingClientRect();
    if (!gridRect) return;

    const target = computeSnapTargetCell({
      pointerX: e.clientX,
      pointerY: e.clientY,
      gridLeft: gridRect.left,
      gridTop: gridRect.top,
      gridWidth: gridRect.width,
      colSpan: bubbleSnapDrag.colSpan,
      rowSpan: bubbleSnapDrag.rowSpan,
      rowUnitPx: bubbleSnapDrag.rowUnitPx,
      gapPx: BUBBLE_GAP_PX,
      maxRows: bubbleSnapDrag.maxRows,
      grabOffsetX: bubbleSnapDrag.grabOffsetX,
      grabOffsetY: bubbleSnapDrag.grabOffsetY,
      snapMode,
    });

    if (
      target.colStart !== bubbleSnapDrag.previewColStart ||
      target.rowStart !== bubbleSnapDrag.previewRowStart
    ) {
      setBubbleSnapDrag((prev) =>
        prev
          ? {
              ...prev,
              previewColStart: target.colStart,
              previewRowStart: target.rowStart,
            }
          : null
      );
    }
  }

  function endBubbleSnapDrag(e: React.PointerEvent<HTMLButtonElement>) {
    if (!bubbleSnapDrag || e.pointerId !== bubbleSnapDrag.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore release failure
    }

    const { boardKind, bubbleId, previewColStart, previewRowStart, origColStart, origRowStart } =
      bubbleSnapDrag;
    if (previewColStart !== origColStart || previewRowStart !== origRowStart) {
      if (boardKind === 'spell') {
        onSnapSpellBubble(block.id, bubbleId, previewColStart, previewRowStart);
      } else {
        onSnapBubble(block.id, bubbleId, previewColStart, previewRowStart);
      }
    }
    setBubbleSnapDrag(null);
    onBubbleResizeActiveChange?.(false);
  }

  function renderBubbleDragHandle(
    boardKind: 'row' | 'spell' | 'currency',
    label: string,
    placement: ResolvedSnapPlacement,
    totalRows: number,
    isDraggingThis: boolean,
    customTestId?: string
  ) {
    if (viewMode !== 'edit') return null;
    return (
      <button
        type="button"
        data-testid={customTestId ?? `bubble-drag-handle-${placement.id}`}
        aria-label={`Drag ${label} bubble to snap anywhere in box`}
        title="Drag to snap this bubble into any grid slot"
        onPointerDown={(e) => startBubbleSnapDrag(e, boardKind, placement, totalRows)}
        onPointerMove={moveBubbleSnapDrag}
        onPointerUp={endBubbleSnapDrag}
        onPointerCancel={endBubbleSnapDrag}
        className={`no-print touch-none w-5 h-5 inline-flex items-center justify-center rounded border transition-colors shrink-0 ${
          isDraggingThis
            ? 'cursor-grabbing border-[#6A32A8] bg-[#6A32A8] hover:bg-[#7D42BF] text-[#F1E8D8]'
            : 'cursor-grab border-slate-200 bg-white text-slate-500 hover:border-[#6A32A8] hover:text-[#6A32A8]'
        }`}
      >
        <GripVertical className="w-3 h-3" />
      </button>
    );
  }

  function renderSnapLiveBadge(placement: ResolvedSnapPlacement, isDraggingThis: boolean) {
    if (!isDraggingThis || viewMode !== 'edit') return null;
    return (
      <div
        data-testid="bubble-snap-live-badge"
        className="no-print pointer-events-none absolute -top-2.5 right-2 px-1.5 py-0.5 rounded bg-[#6A32A8] hover:bg-[#7D42BF] text-[#F1E8D8] font-mono-tabular text-[9px] font-bold shadow z-30 whitespace-nowrap"
      >
        Snap C{placement.colStart}·R{placement.rowStart}
      </div>
    );
  }

  function renderSnapGridGuides(
    boardKind: 'row' | 'spell' | 'currency',
    totalRows: number
  ) {
    if (viewMode !== 'edit' || !bubbleSnapDrag || bubbleSnapDrag.boardKind !== boardKind) {
      return null;
    }
    const maxGuideRow = Math.min(
      24,
      Math.max(totalRows + 1, Math.ceil(bubbleSnapDrag.previewRowStart + bubbleSnapDrag.rowSpan - 1))
    );
    const targetCStart = startToHalfTrack(bubbleSnapDrag.previewColStart);
    const targetCSpan = spanToHalfTracks(bubbleSnapDrag.colSpan);
    const targetRStart = startToHalfTrack(bubbleSnapDrag.previewRowStart);
    const targetRSpan = spanToHalfTracks(bubbleSnapDrag.rowSpan);
    const cells: React.ReactNode[] = [];
    const trackStep = snapMode === 'half' ? 1 : 2;
    const maxRowTracks = Math.min(48, maxGuideRow * 2);
    for (let rt = 1; rt <= maxRowTracks; rt += trackStep) {
      for (let ct = 1; ct <= 8; ct += trackStep) {
        const isTargetCell =
          ct >= targetCStart &&
          ct < targetCStart + targetCSpan &&
          rt >= targetRStart &&
          rt < targetRStart + targetRSpan;
        const isFullBoundary = ct % 2 === 1 && rt % 2 === 1;
        cells.push(
          <div
            key={`guide-${ct}-${rt}`}
            aria-hidden="true"
            data-testid="snap-grid-guide-cell"
            data-guide-slot={`${1 + (ct - 1) / 2},${1 + (rt - 1) / 2}`}
            data-guide-active={isTargetCell ? 'true' : 'false'}
            className={`no-print pointer-events-none rounded border transition-colors ${
              BUBBLE_TRACK_COL_START_CLASSES[ct] ?? 'col-start-1'
            } ${trackStep === 1 ? 'col-span-1' : 'col-span-2'} ${
              BUBBLE_TRACK_ROW_START_CLASSES[rt] ?? 'row-start-auto'
            } ${trackStep === 1 ? 'row-span-1 min-h-[26px]' : 'row-span-2 min-h-[56px]'} ${
              isTargetCell
                ? 'border-2 border-dashed border-[#6A32A8] bg-[#6A32A8]/15 z-0'
                : isFullBoundary
                  ? 'border-dashed border-slate-300/80 bg-slate-100/45 z-0'
                  : 'border-dotted border-slate-300/55 bg-slate-50/35 z-0'
            }`}
          />
        );
      }
    }
    return cells;
  }

  function renderBubbleCornerHandle(
    targetKind: 'row' | 'spell' | 'currency-notes',
    targetId: string,
    label: string,
    liveCol: GridSpan,
    liveRow: BubbleRowSpan,
    isResizingThis: boolean
  ) {
    if (viewMode !== 'edit') return null;
    const sizeText = formatWidgetSize(liveCol, liveRow);
    return (
      <>
        {isResizingThis && (
          <div
            data-testid="bubble-resize-live-badge"
            className="no-print pointer-events-none absolute bottom-6 right-1.5 px-1.5 py-0.5 rounded bg-[#6A32A8] hover:bg-[#7D42BF] text-[#F1E8D8] font-mono-tabular text-[10px] font-bold shadow z-20"
          >
            {sizeText}
          </div>
        )}
        <button
          type="button"
          data-testid={`bubble-resize-handle-${targetId}`}
          aria-label={`Drag corner to resize ${label} bubble (${sizeText})`}
          title="Drag corner to resize bubble"
          onPointerDown={(e) =>
            startBubbleCornerResize(e, targetKind, targetId, liveCol, liveRow)
          }
          onPointerMove={moveBubbleCornerResize}
          onPointerUp={endBubbleCornerResize}
          onPointerCancel={endBubbleCornerResize}
          className="no-print touch-none cursor-nwse-resize absolute bottom-0 right-0 w-6 h-6 flex items-end justify-end p-1 text-slate-400 hover:text-[#6A32A8] focus:outline-none"
        >
          <span
            aria-hidden="true"
            className="w-3 h-3 border-r-2 border-b-2 border-current rounded-br-[2px] flex items-center justify-center"
          >
            <Maximize2 className="w-2 h-2 opacity-60 rotate-90" />
          </span>
        </button>
      </>
    );
  }

  function computeLiveBoardLayout(
    boardKind: 'row' | 'spell' | 'currency',
    items: SnapBoardItem[]
  ) {
    const base = resolveBubbleGridLayout(items);
    if (bubbleSnapDrag && bubbleSnapDrag.boardKind === boardKind) {
      const snappedPlacements = snapBubbleToCell(
        items,
        bubbleSnapDrag.bubbleId,
        bubbleSnapDrag.previewColStart,
        bubbleSnapDrag.previewRowStart
      );
      const totalRows = Object.values(snappedPlacements).reduce(
        (max, p) => Math.max(max, p.rowStart + p.rowSpan - 1),
        base.totalRows
      );
      return {
        placements: snappedPlacements,
        totalRows,
        hasGaps: base.hasGaps,
      };
    }
    return {
      placements: base.placements,
      totalRows: base.totalRows,
      hasGaps: base.hasGaps,
    };
  }

  // Shared helper to render modular generic bubbles on a 2D Snap-and-Play 4-column board
  function renderModularRowBubbles(
    rows: CustomSheetBlock['rows'],
    options?: {
      addButtonLabel?: string;
      addPreset?: { label?: string; colSpan?: GridSpan };
    }
  ) {
    const boardItems: SnapBoardItem[] = rows.map((row) => {
      const isResizingThis =
        bubbleResize?.targetKind === 'row' && bubbleResize.targetId === row.id;
      return {
        id: row.id,
        colSpan: isResizingThis ? bubbleResize.previewColSpan : (row.colSpan ?? 2),
        rowSpan: isResizingThis ? bubbleResize.previewRowSpan : (row.rowSpan ?? 1),
        colStart: row.colStart,
        rowStart: row.rowStart,
      };
    });
    const layout = computeLiveBoardLayout('row', boardItems);
    const isBoardDragging = bubbleSnapDrag?.boardKind === 'row';

    return (
      <div className="space-y-2">
        {rows.length > 0 && (
          <div
            ref={bubbleGridRef}
            data-testid={`bubbles-grid-${block.id}`}
            data-snap-board="true"
            data-snap-dragging={isBoardDragging ? 'true' : 'false'}
            className={`grid grid-cols-8 rounded-lg transition-colors ${
              viewMode === 'preview'
                ? 'auto-rows-[minmax(14px,auto)] gap-1'
                : 'auto-rows-[minmax(28px,auto)] gap-1.5'
            } ${
              isBoardDragging ? 'p-1 bg-purple-50/40 ring-1 ring-[#6A32A8]/30' : ''
            }`}
          >
            {renderSnapGridGuides('row', layout.totalRows)}

            {rows.map((row, rIdx) => {
              const isResizingThis =
                bubbleResize?.targetKind === 'row' && bubbleResize.targetId === row.id;
              const isDraggingThis =
                bubbleSnapDrag?.boardKind === 'row' && bubbleSnapDrag.bubbleId === row.id;
              const placement = layout.placements[row.id] ?? {
                id: row.id,
                colStart: 1 as GridColStart,
                rowStart: rIdx + 1,
                colSpan: (row.colSpan ?? 2) as GridSpan,
                rowSpan: (row.rowSpan ?? 1) as BubbleRowSpan,
              };
              const isBlank = !row.value.trim();

              return (
                <div
                  key={row.id}
                  data-testid="sheet-bubble"
                  data-bubble-id={row.id}
                  data-bubble-size={`${placement.colSpan}x${placement.rowSpan}`}
                  data-bubble-slot={`${placement.colStart},${placement.rowStart}`}
                  className={`relative z-10 overflow-hidden rounded-md border bg-slate-50/95 flex flex-col justify-center gap-1 transition-all ${
                    viewMode === 'preview'
                      ? 'px-2 py-1 text-[10.5px]'
                      : 'px-2 py-1.5 pb-2.5 justify-between text-xs'
                  } ${getBubblePlacementClasses(
                    placement
                  )} ${
                    isDraggingThis
                      ? 'border-[#6A32A8] ring-2 ring-[#6A32A8]/40 shadow-lg bg-white z-20'
                      : isResizingThis
                        ? 'border-[#6A32A8] ring-2 ring-[#6A32A8]/25 z-20'
                        : 'border-slate-300'
                  }`}
                >
                  {renderSnapLiveBadge(placement, isDraggingThis)}

                  {/* Modular Bubble Mini Header in Edit Mode */}
                  {viewMode === 'edit' && (
                    <div className="no-print flex flex-wrap items-center justify-between gap-1 pb-1 border-b border-slate-200/80">
                      <div className="flex items-center gap-1 min-w-0">
                        {renderBubbleDragHandle(
                          'row',
                          row.label || 'field',
                          placement,
                          layout.totalRows,
                          isDraggingThis
                        )}
                        <select
                          aria-label={`Bubble size for ${row.label}`}
                          data-testid={`bubble-size-${row.id}`}
                          value={`${placement.colSpan}x${placement.rowSpan}`}
                          title={`Resize bubble (${formatWidgetSize(placement.colSpan, placement.rowSpan)})`}
                          onChange={(e) => {
                            const [c, r] = e.target.value
                              .split('x')
                              .map((n) => Number.parseFloat(n));
                            onResizeBubble(
                              block.id,
                              row.id,
                              (c || 2) as GridSpan,
                              (r || 1) as BubbleRowSpan
                            );
                          }}
                          className="h-5 px-1 rounded border border-slate-300 bg-white font-mono-tabular text-[10px] font-semibold text-slate-700"
                        >
                          {BUBBLE_SIZE_PRESETS.map((p) => (
                            <option key={p.label} value={`${p.colSpan}x${p.rowSpan}`}>
                              {p.label}
                            </option>
                          ))}
                          {!BUBBLE_SIZE_PRESETS.some(
                            (p) =>
                              p.colSpan === placement.colSpan &&
                              p.rowSpan === placement.rowSpan
                          ) && (
                            <option value={`${placement.colSpan}x${placement.rowSpan}`}>
                              {formatWidgetSize(placement.colSpan, placement.rowSpan)}
                            </option>
                          )}
                        </select>
                      </div>

                      <div className="flex items-center gap-0.5 shrink-0">
                        <button
                          type="button"
                          aria-label={`Move ${row.label} bubble earlier`}
                          disabled={rIdx === 0}
                          onClick={() => onMoveBubble(block.id, rIdx, rIdx - 1)}
                          className="w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-35"
                        >
                          <ChevronLeft className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Move ${row.label} bubble later`}
                          disabled={rIdx === rows.length - 1}
                          onClick={() => onMoveBubble(block.id, rIdx, rIdx + 1)}
                          className="w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-35"
                        >
                          <ChevronRight className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete bubble ${row.label}`}
                          onClick={() => onDeleteRow(block.id, row.id)}
                          className="w-5 h-5 inline-flex items-center justify-center rounded text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Bubble Label, Value & Optional Meta / Write-In Line */}
                  {viewMode === 'edit' ? (
                    <div className="flex flex-col gap-1 pr-3">
                      <input
                        type="text"
                        aria-label={`Bubble label for ${row.label}`}
                        value={row.label}
                        onChange={(e) =>
                          onUpdateRow(block.id, row.id, 'label', e.target.value)
                        }
                        placeholder="Label"
                        className="w-full min-w-0 px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[11px] font-semibold text-slate-700"
                      />
                      <input
                        type="text"
                        aria-label={row.label || 'Bubble value'}
                        value={row.value}
                        onChange={(e) =>
                          onUpdateRow(block.id, row.id, 'value', e.target.value)
                        }
                        placeholder="Blank = write-in line"
                        className="w-full min-w-0 px-1.5 py-0.5 rounded border border-slate-300 bg-white text-xs font-mono-tabular text-slate-900 placeholder:text-slate-400 placeholder:text-[10px]"
                      />
                      <input
                        type="text"
                        aria-label={`Subtext for ${row.label}`}
                        value={row.meta ?? ''}
                        onChange={(e) =>
                          onUpdateRow(block.id, row.id, 'meta', e.target.value)
                        }
                        placeholder="Optional tag / note..."
                        className="w-full min-w-0 px-1.5 py-0.5 rounded border border-dashed border-slate-200 bg-white/80 text-[10px] text-slate-600 placeholder:text-slate-400"
                      />
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-baseline justify-between gap-x-1.5 gap-y-0.5 min-w-0 leading-tight">
                      <div
                        className={
                          isBlank
                            ? 'flex items-baseline gap-1.5 min-w-0 flex-1'
                            : 'flex items-baseline gap-1.5 shrink-0 max-w-full'
                        }
                      >
                        <span className="font-semibold text-[10px] text-slate-600 shrink-0">
                          {row.label}:
                        </span>
                        {isBlank ? (
                          <WriteInLine label={row.label} className="min-w-[28px] h-3" />
                        ) : (
                          <span className="font-mono-tabular text-[11px] font-bold text-slate-900 whitespace-nowrap">
                            {row.value}
                          </span>
                        )}
                      </div>
                      {row.meta && row.meta.trim() && (
                        <span className="text-[9px] text-slate-500 shrink-0 ml-auto truncate max-w-[90px]">
                          {row.meta}
                        </span>
                      )}
                    </div>
                  )}

                  {renderBubbleCornerHandle(
                    'row',
                    row.id,
                    row.label || 'field',
                    placement.colSpan,
                    placement.rowSpan,
                    isResizingThis
                  )}
                </div>
              );
            })}
          </div>
        )}

        {viewMode === 'edit' && (
          <div className="no-print flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              data-testid={`add-bubble-${block.id}`}
              onClick={() => onAddRow(block.id, options?.addPreset)}
              className="min-h-[28px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border border-dashed border-slate-400 text-[11px] font-medium text-slate-600 hover:border-slate-900 hover:text-slate-900 transition-colors"
            >
              <Plus className="w-3 h-3" />
              {options?.addButtonLabel ?? 'Add Bubble'}
            </button>

            {layout.hasGaps && (
              <button
                type="button"
                data-testid={`pack-bubbles-${block.id}`}
                onClick={() => onPackBubbles(block.id)}
                title="Close empty snap slots and pack bubbles neatly"
                className="min-h-[28px] inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-slate-300 bg-white text-[11px] font-medium text-slate-700 hover:border-[#6A32A8] hover:text-[#6A32A8] transition-colors"
              >
                <LayoutGrid className="w-3 h-3" />
                Auto-Pack
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  // 1. Notes block — ruled write-in lines when blank + optional Snap-and-Play modular bubbles
  if (block.type === 'notes') {
    return (
      <div className="space-y-2.5 h-full flex flex-col">
        {viewMode === 'edit' ? (
          <textarea
            aria-label={`${block.title} content`}
            value={block.notesText ?? ''}
            onChange={(e) =>
              onUpdateBlock(block.id, { notesText: e.target.value })
            }
            placeholder="Leave blank for ruled printable write-in lines, or type notes here..."
            className="w-full flex-1 min-h-[76px] px-2.5 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs text-slate-900 leading-relaxed resize-none"
          />
        ) : block.notesText && block.notesText.trim() ? (
          <p className="text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
            {block.notesText}
          </p>
        ) : block.rows.length === 0 ? (
          <div
            data-testid="blank-notes-writein-lines"
            aria-label={`Blank printable write-in lines for ${block.title}`}
            className="flex-1 min-h-[84px] flex flex-col justify-between py-2 gap-3"
          >
            {[0, 1, 2, 3, 4].map((lineIdx) => (
              <div
                key={lineIdx}
                data-testid="writein-line"
                className="border-b border-slate-400/80 h-3"
              />
            ))}
          </div>
        ) : null}

        {(block.rows.length > 0 || viewMode === 'edit') &&
          renderModularRowBubbles(block.rows, {
            addButtonLabel: 'Add Note Bubble',
            addPreset: { label: 'Note', colSpan: 2 },
          })}
      </div>
    );
  }

  // 2. Dedicated Single-Level Spell Block (0-Level/Cantrips, 1st-Level, 2nd-Level, ...)
  if (block.type === 'spell-level') {
    const level = typeof block.spellLevel === 'number' ? block.spellLevel : 0;
    const maxLevel = getMaxSpellLevelForEdition(system);
    const spells = Array.isArray(block.spells) ? block.spells : [];
    const spellBoardItems: SnapBoardItem[] = spells.map((sp) => {
      const isResizingThis =
        bubbleResize?.targetKind === 'spell' && bubbleResize.targetId === sp.id;
      return {
        id: sp.id,
        colSpan: isResizingThis ? bubbleResize.previewColSpan : (sp.colSpan ?? 4),
        rowSpan: isResizingThis ? bubbleResize.previewRowSpan : (sp.rowSpan ?? 1),
        colStart: sp.colStart,
        rowStart: sp.rowStart,
      };
    });
    const spellLayout = computeLiveBoardLayout('spell', spellBoardItems);
    const isSpellBoardDragging = bubbleSnapDrag?.boardKind === 'spell';

    return (
      <div className="space-y-2 h-full flex flex-col">
        {/* Sub-bar: Level Selector (Edit) + Slots + Auto-Pack + Add Spell */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-1.5 pb-1.5 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-1.5">
            {viewMode === 'edit' ? (
              <label className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700">
                <span>Level:</span>
                <select
                  aria-label={`Spell level for ${block.title}`}
                  data-testid={`spell-level-select-${block.id}`}
                  value={level}
                  onChange={(e) => {
                    const nextLvl = Number.parseInt(e.target.value, 10) || 0;
                    const prevDefault = formatSpellLevelTitle(level, system);
                    const nextDefault = formatSpellLevelTitle(nextLvl, system);
                    onUpdateBlock(block.id, {
                      spellLevel: nextLvl,
                      title:
                        block.title === prevDefault ? nextDefault : block.title,
                    });
                  }}
                  className="h-6 px-1.5 rounded border border-slate-300 bg-white text-[11px] font-semibold text-slate-900"
                >
                  {Array.from({ length: maxLevel + 1 }, (_, i) => (
                    <option key={i} value={i}>
                      {formatSpellLevelTitle(i, system)}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <span className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                {formatSpellLevelTitle(level, system)}
              </span>
            )}

            {level > 0 && (
              <div className="inline-flex items-center gap-1 text-[11px] text-slate-700">
                <span className="font-semibold text-slate-600">Slots:</span>
                {viewMode === 'edit' ? (
                  <input
                    type="text"
                    aria-label={`Spell slots for ${block.title}`}
                    value={block.spellSlotsTotal ?? ''}
                    onChange={(e) =>
                      onUpdateBlock(block.id, {
                        spellSlotsTotal: e.target.value,
                      })
                    }
                    placeholder="Blank"
                    className="w-14 h-6 px-1.5 rounded border border-slate-300 bg-white font-mono-tabular text-[11px] text-center text-slate-900"
                  />
                ) : block.spellSlotsTotal?.trim() ? (
                  <span className="font-mono-tabular font-bold text-slate-900">
                    {block.spellSlotsTotal}
                  </span>
                ) : (
                  <WriteInLine label="Spell Slots" className="w-12 min-w-[40px]" />
                )}
              </div>
            )}
          </div>

          {viewMode === 'edit' && (
            <div className="no-print flex items-center gap-1.5">
              {spellLayout.hasGaps && (
                <button
                  type="button"
                  data-testid={`pack-bubbles-${block.id}`}
                  onClick={() => onPackBubbles(block.id)}
                  title="Close empty snap slots"
                  className="min-h-[28px] inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-slate-300 bg-white text-[11px] font-medium text-slate-700 hover:border-[#6A32A8] hover:text-[#6A32A8]"
                >
                  <LayoutGrid className="w-3 h-3" />
                  Auto-Pack
                </button>
              )}
              <button
                type="button"
                data-testid={`open-spell-picker-${block.id}`}
                onClick={() => onOpenSpellPicker(block.id)}
                className="min-h-[28px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-900 hover:bg-slate-800 text-[#E8B95C] text-[11px] font-semibold transition-colors"
              >
                <Plus className="w-3 h-3" />
                Add Spell
              </button>
            </div>
          )}
        </div>

        {/* Spells Snap-and-Play Grid or Blank Printable Spell Lines */}
        {spells.length === 0 ? (
          viewMode === 'edit' ? (
            <div className="flex-1 min-h-[110px] rounded-lg border border-dashed border-slate-300 bg-slate-50/80 p-3 flex flex-col items-center justify-center text-center gap-2">
              <Sparkles className="w-4 h-4 text-slate-400" />
              <div className="text-xs text-slate-700 font-medium">
                Blank {formatSpellLevelTitle(level, system)} Block
              </div>
              <p className="text-[11px] text-slate-500 max-w-[260px]">
                Leave blank for clean handwritten print lines, or add spells filtered strictly to{' '}
                <strong>{characterClass}</strong>.
              </p>
              <button
                type="button"
                onClick={() => onOpenSpellPicker(block.id)}
                className="no-print min-h-[30px] inline-flex items-center gap-1 px-3 py-1 rounded-md border border-slate-400 bg-white text-slate-800 hover:border-slate-900 text-[11px] font-semibold"
              >
                <Plus className="w-3 h-3" />
                Browse {characterClass} Spells
              </button>
            </div>
          ) : (
            <div
              data-testid="blank-spell-writein-lines"
              aria-label={`Blank printable spell lines for ${block.title}`}
              className="flex-1 flex flex-col justify-between gap-2.5 py-1"
            >
              {[0, 1, 2, 3, 4].map((idx) => (
                <div
                  key={idx}
                  className="flex items-end gap-2 text-[10px] text-slate-500"
                >
                  <span className="shrink-0 font-mono-tabular">{idx + 1}.</span>
                  <WriteInLine label={`Spell ${idx + 1} Name`} className="flex-[2]" />
                  <WriteInLine
                    label={`Spell ${idx + 1} Damage and Type`}
                    className="flex-1 max-w-[110px]"
                  />
                </div>
              ))}
            </div>
          )
        ) : (
          <div
            ref={bubbleGridRef}
            data-testid={`spell-bubbles-grid-${block.id}`}
            data-snap-board="true"
            data-snap-dragging={isSpellBoardDragging ? 'true' : 'false'}
            className={`grid grid-cols-8 auto-rows-[minmax(28px,auto)] gap-1.5 rounded-lg transition-colors ${
              isSpellBoardDragging ? 'p-1 bg-purple-50/40 ring-1 ring-[#6A32A8]/30' : ''
            }`}
          >
            {renderSnapGridGuides('spell', spellLayout.totalRows)}

            {spells.map((spell, spIdx) => {
              const isResizingThis =
                bubbleResize?.targetKind === 'spell' && bubbleResize.targetId === spell.id;
              const isDraggingThis =
                bubbleSnapDrag?.boardKind === 'spell' && bubbleSnapDrag.bubbleId === spell.id;
              const placement = spellLayout.placements[spell.id] ?? {
                id: spell.id,
                colStart: 1 as GridColStart,
                rowStart: spIdx + 1,
                colSpan: (spell.colSpan ?? 4) as GridSpan,
                rowSpan: (spell.rowSpan ?? 1) as BubbleRowSpan,
              };
              const dmgSummary = formatSpellDamageSummary(spell);
              const isExpanded = !!expandedSpellIds[spell.id];
              const isEditingSpell = viewMode === 'edit' && !!editingSpellIds[spell.id];

              return (
                <div
                  key={spell.id}
                  data-testid="sheet-spell-bubble"
                  data-bubble-id={spell.id}
                  data-bubble-size={`${placement.colSpan}x${placement.rowSpan}`}
                  data-bubble-slot={`${placement.colStart},${placement.rowStart}`}
                  className={`relative z-10 rounded-lg border bg-slate-50/95 px-2.5 py-1.5 pb-2.5 transition-all ${getBubblePlacementClasses(
                    placement
                  )} ${
                    isDraggingThis
                      ? 'border-[#6A32A8] ring-2 ring-[#6A32A8]/40 shadow-lg bg-white z-20'
                      : isResizingThis
                        ? 'border-[#6A32A8] ring-2 ring-[#6A32A8]/25 z-20'
                        : 'border-slate-300'
                  }`}
                >
                  {renderSnapLiveBadge(placement, isDraggingThis)}

                  {/* Edit-mode Mini Modular Bubble Controls */}
                  {viewMode === 'edit' && (
                    <div className="no-print flex items-center justify-between gap-1 mb-1 pb-1 border-b border-slate-200/80">
                      <div className="flex items-center gap-1 text-[10px] text-slate-500">
                        {renderBubbleDragHandle(
                          'spell',
                          spell.name,
                          placement,
                          spellLayout.totalRows,
                          isDraggingThis
                        )}
                        <select
                          aria-label={`Bubble size for ${spell.name}`}
                          data-testid={`bubble-size-${spell.id}`}
                          value={`${placement.colSpan}x${placement.rowSpan}`}
                          onChange={(e) => {
                            const [c, r] = e.target.value
                              .split('x')
                              .map((n) => Number.parseFloat(n));
                            onResizeSpellBubble(
                              block.id,
                              spell.id,
                              (c || 4) as GridSpan,
                              (r || 1) as BubbleRowSpan
                            );
                          }}
                          className="h-5 px-1 rounded border border-slate-300 bg-white font-mono-tabular text-[10px] font-semibold text-slate-700"
                        >
                          {BUBBLE_SIZE_PRESETS.map((p) => (
                            <option key={p.label} value={`${p.colSpan}x${p.rowSpan}`}>
                              {p.label}
                            </option>
                          ))}
                          {!BUBBLE_SIZE_PRESETS.some(
                            (p) =>
                              p.colSpan === placement.colSpan &&
                              p.rowSpan === placement.rowSpan
                          ) && (
                            <option value={`${placement.colSpan}x${placement.rowSpan}`}>
                              {formatWidgetSize(placement.colSpan, placement.rowSpan)}
                            </option>
                          )}
                        </select>
                      </div>

                      <div className="flex items-center gap-0.5">
                        <button
                          type="button"
                          aria-label={`Edit ${spell.name} bubble`}
                          data-testid={`edit-spell-bubble-${spell.id}`}
                          onClick={() => toggleSpellEdit(spell.id)}
                          className={`w-5 h-5 inline-flex items-center justify-center rounded border text-slate-600 ${
                            isEditingSpell
                              ? 'border-[#6A32A8] bg-blue-50 text-[#6A32A8]'
                              : 'border-slate-200 bg-white hover:text-slate-900'
                          }`}
                          title="Edit spell name, damage, or notes"
                        >
                          <Pencil className="w-2.5 h-2.5" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Move ${spell.name} bubble earlier`}
                          disabled={spIdx === 0}
                          onClick={() =>
                            onMoveSpellBubble(block.id, spIdx, spIdx - 1)
                          }
                          className="w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-35"
                        >
                          <ChevronLeft className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Move ${spell.name} bubble later`}
                          disabled={spIdx === spells.length - 1}
                          onClick={() =>
                            onMoveSpellBubble(block.id, spIdx, spIdx + 1)
                          }
                          className="w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-35"
                        >
                          <ChevronRight className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Remove ${spell.name}`}
                          onClick={() => onDeleteSpell(block.id, spell.id)}
                          className="w-5 h-5 inline-flex items-center justify-center rounded text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Inline Edit Form for Spell Bubble when Pencil is Toggled */}
                  {isEditingSpell ? (
                    <div className="space-y-1.5 pr-3">
                      <input
                        type="text"
                        aria-label="Spell bubble name"
                        value={spell.name}
                        onChange={(e) =>
                          onUpdateSpellBubble(block.id, spell.id, {
                            name: e.target.value,
                          })
                        }
                        placeholder="Spell Name"
                        className="w-full px-1.5 py-0.5 rounded border border-slate-300 bg-white text-xs font-semibold text-slate-900"
                      />
                      <div className="grid grid-cols-2 gap-1">
                        <input
                          type="text"
                          aria-label="Spell damage dice"
                          value={spell.damageDice ?? ''}
                          onChange={(e) =>
                            onUpdateSpellBubble(block.id, spell.id, {
                              damageDice: e.target.value,
                            })
                          }
                          placeholder="Damage (e.g. 1d10)"
                          className="w-full px-1.5 py-0.5 rounded border border-slate-300 bg-white font-mono-tabular text-[11px] text-slate-900"
                        />
                        <input
                          type="text"
                          aria-label="Spell damage type"
                          value={spell.damageType ?? ''}
                          onChange={(e) =>
                            onUpdateSpellBubble(block.id, spell.id, {
                              damageType: e.target.value,
                            })
                          }
                          placeholder="Type (e.g. fire)"
                          className="w-full px-1.5 py-0.5 rounded border border-slate-300 bg-white text-[11px] text-slate-900"
                        />
                      </div>
                      <textarea
                        rows={2}
                        aria-label="Spell description"
                        value={spell.description}
                        onChange={(e) =>
                          onUpdateSpellBubble(block.id, spell.id, {
                            description: e.target.value,
                          })
                        }
                        placeholder="Spell description & notes..."
                        className="w-full px-1.5 py-1 rounded border border-slate-300 bg-white text-[11px] text-slate-800 resize-none"
                      />
                    </div>
                  ) : (
                    <>
                      {/* Main Compact Sheet View: Name + Damage & Damage Type + Dropdown Toggle */}
                      <div className="flex items-center justify-between gap-2 pr-3">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0 flex-1">
                          <span className="font-semibold text-xs text-slate-900 truncate">
                            {spell.name}
                          </span>
                          {dmgSummary && (
                            <span className="inline-flex items-center gap-1 font-mono-tabular text-[11px] font-bold text-rose-700 shrink-0">
                              <Flame className="w-3 h-3 shrink-0" />
                              {dmgSummary}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-label={`Toggle description for ${spell.name}`}
                          data-testid={`toggle-spell-desc-${spell.id}`}
                          onClick={() => toggleSpellDesc(spell.id)}
                          className="no-print shrink-0 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-slate-300 bg-white text-[10px] font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-900"
                        >
                          <span>{isExpanded ? 'Hide' : 'Details'}</span>
                          {isExpanded ? (
                            <ChevronUp className="w-3 h-3" />
                          ) : (
                            <ChevronDown className="w-3 h-3" />
                          )}
                        </button>
                      </div>

                      {/* Expandable Full Description & Stats Dropdown */}
                      {isExpanded && (
                        <div
                          data-testid={`spell-desc-panel-${spell.id}`}
                          className="mt-2 pt-2 border-t border-slate-200 space-y-1.5 text-[11px] text-slate-700"
                        >
                          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-600">
                            <span>
                              <strong>School:</strong> {spell.school}
                            </span>
                            <span>
                              <strong>Cast:</strong> {spell.castingTime}
                            </span>
                            <span>
                              <strong>Range:</strong> {spell.range}
                            </span>
                            {spell.saveType && (
                              <span>
                                <strong>Save/Atk:</strong> {spell.saveType}
                              </span>
                            )}
                            {spell.scalingDicePerLevel && (
                              <span>
                                <strong>Upcast:</strong> +{spell.scalingDicePerLevel}
                              </span>
                            )}
                            {spell.concentration && (
                              <span className="font-semibold text-amber-800">
                                Concentration
                              </span>
                            )}
                            {spell.sustained && (
                              <span className="font-semibold text-amber-800">
                                Sustained
                              </span>
                            )}
                            {spell.ritual && (
                              <span className="font-semibold text-indigo-800">
                                Ritual
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-800 leading-relaxed">
                            {spell.description}
                          </p>
                          {spell.sourceBook && (
                            <div className="text-[10px] text-slate-500">
                              Source: {spell.sourceBook}
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}

                  {renderBubbleCornerHandle(
                    'spell',
                    spell.id,
                    spell.name,
                    placement.colSpan,
                    placement.rowSpan,
                    isResizingThis
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // 3. Ability Scores Block — 2D Snap-and-Play Board for All Ability Bubbles
  if (block.type === 'abilities') {
    const boardItems: SnapBoardItem[] = block.rows.map((row) => {
      const isResizingThis =
        bubbleResize?.targetKind === 'row' && bubbleResize.targetId === row.id;
      return {
        id: row.id,
        colSpan: isResizingThis ? bubbleResize.previewColSpan : (row.colSpan ?? 2),
        rowSpan: isResizingThis ? bubbleResize.previewRowSpan : (row.rowSpan ?? 1),
        colStart: row.colStart,
        rowStart: row.rowStart,
      };
    });
    const layout = computeLiveBoardLayout('row', boardItems);
    const isBoardDragging = bubbleSnapDrag?.boardKind === 'row';

    return (
      <div className="space-y-2">
        <div
          ref={bubbleGridRef}
          data-testid={`bubbles-grid-${block.id}`}
          data-snap-board="true"
          data-snap-dragging={isBoardDragging ? 'true' : 'false'}
          className={`grid grid-cols-8 rounded-lg transition-colors ${
            viewMode === 'preview'
              ? 'auto-rows-[minmax(19px,auto)] gap-1'
              : 'auto-rows-[minmax(34px,auto)] gap-1.5'
          } ${
            isBoardDragging ? 'p-1 bg-purple-50/40 ring-1 ring-[#6A32A8]/30' : ''
          }`}
        >
          {renderSnapGridGuides('row', layout.totalRows)}

          {block.rows.map((row, rIdx) => {
            const isResizingThis =
              bubbleResize?.targetKind === 'row' && bubbleResize.targetId === row.id;
            const isDraggingThis =
              bubbleSnapDrag?.boardKind === 'row' && bubbleSnapDrag.bubbleId === row.id;
            const placement = layout.placements[row.id] ?? {
              id: row.id,
              colStart: 1 as GridColStart,
              rowStart: rIdx + 1,
              colSpan: (row.colSpan ?? 2) as GridSpan,
              rowSpan: (row.rowSpan ?? 1) as BubbleRowSpan,
            };
            const modifier = computeAbilityModifier(row.value);
            const isBlank = !row.value.trim();

            return (
              <div
                key={row.id}
                data-testid="sheet-bubble"
                data-bubble-id={row.id}
                data-bubble-size={`${placement.colSpan}x${placement.rowSpan}`}
                data-bubble-slot={`${placement.colStart},${placement.rowStart}`}
                className={`relative z-10 overflow-hidden rounded-md border bg-slate-50 flex flex-col justify-between gap-0.5 transition-all ${
                  viewMode === 'preview' ? 'p-1' : 'p-1.5 pb-2.5 gap-1'
                } ${getBubblePlacementClasses(
                  placement
                )} ${
                  isDraggingThis
                    ? 'border-[#6A32A8] ring-2 ring-[#6A32A8]/40 shadow-lg bg-white z-20'
                    : isResizingThis
                      ? 'border-[#6A32A8] ring-2 ring-[#6A32A8]/25 z-20'
                      : 'border-slate-300'
                }`}
              >
                {renderSnapLiveBadge(placement, isDraggingThis)}

                {viewMode === 'edit' && (
                  <div className="no-print flex flex-wrap items-center justify-between gap-0.5 pb-0.5 border-b border-slate-200/80">
                    <div className="flex items-center gap-0.5">
                      {renderBubbleDragHandle(
                        'row',
                        row.label || 'ability',
                        placement,
                        layout.totalRows,
                        isDraggingThis
                      )}
                      <select
                        aria-label={`Bubble size for ${row.label}`}
                        data-testid={`bubble-size-${row.id}`}
                        value={`${placement.colSpan}x${placement.rowSpan}`}
                        onChange={(e) => {
                          const [c, r] = e.target.value
                            .split('x')
                            .map((n) => Number.parseFloat(n));
                          onResizeBubble(
                            block.id,
                            row.id,
                            (c || 2) as GridSpan,
                            (r || 1) as BubbleRowSpan
                          );
                        }}
                        className="h-5 px-1 rounded border border-slate-300 bg-white font-mono-tabular text-[10px] font-semibold text-slate-700"
                      >
                        {BUBBLE_SIZE_PRESETS.map((p) => (
                          <option key={p.label} value={`${p.colSpan}x${p.rowSpan}`}>
                            {p.label}
                          </option>
                        ))}
                        {!BUBBLE_SIZE_PRESETS.some(
                          (p) =>
                            p.colSpan === placement.colSpan &&
                            p.rowSpan === placement.rowSpan
                        ) && (
                          <option value={`${placement.colSpan}x${placement.rowSpan}`}>
                            {formatWidgetSize(placement.colSpan, placement.rowSpan)}
                          </option>
                        )}
                      </select>
                    </div>
                    <div className="flex items-center gap-0.5">
                      <button
                        type="button"
                        aria-label={`Move ${row.label} bubble earlier`}
                        disabled={rIdx === 0}
                        onClick={() => onMoveBubble(block.id, rIdx, rIdx - 1)}
                        className="w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 disabled:opacity-35"
                      >
                        <ChevronLeft className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Move ${row.label} bubble later`}
                        disabled={rIdx === block.rows.length - 1}
                        onClick={() => onMoveBubble(block.id, rIdx, rIdx + 1)}
                        className="w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 disabled:opacity-35"
                      >
                        <ChevronRight className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete bubble ${row.label}`}
                        onClick={() => onDeleteRow(block.id, row.id)}
                        className="w-5 h-5 inline-flex items-center justify-center rounded text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                )}

                <div className="text-center space-y-1">
                  {viewMode === 'edit' ? (
                    <input
                      type="text"
                      aria-label={`Ability label for ${row.label}`}
                      value={row.label}
                      onChange={(e) =>
                        onUpdateRow(block.id, row.id, 'label', e.target.value)
                      }
                      className="w-full text-center text-[10px] font-bold tracking-wider uppercase text-slate-700 bg-white border border-slate-200 rounded py-0.5"
                    />
                  ) : (
                    <div className="text-[10px] font-bold tracking-wider uppercase text-slate-600">
                      {row.label}
                    </div>
                  )}

                  {viewMode === 'edit' ? (
                    <input
                      type="text"
                      aria-label={`${row.label} score`}
                      value={row.value}
                      onChange={(e) =>
                        onUpdateRow(block.id, row.id, 'value', e.target.value)
                      }
                      placeholder="Blank"
                      className="w-full text-center font-mono-tabular text-sm font-bold bg-white border border-slate-300 rounded py-0.5 text-slate-900 placeholder:text-slate-300 placeholder:text-[10px]"
                    />
                  ) : isBlank ? (
                    <div className="px-2 py-0.5 flex items-center justify-center">
                      <WriteInLine
                        label={`${row.label} score`}
                        className="max-w-[56px]"
                      />
                    </div>
                  ) : (
                    <div className="font-mono-tabular text-base font-bold text-slate-900">
                      {row.value}
                    </div>
                  )}

                  {modifier ? (
                    <div className="font-mono-tabular text-xs font-bold text-rose-700">
                      {modifier}
                    </div>
                  ) : viewMode === 'preview' ? (
                    <div className="px-4 flex items-center justify-center">
                      <WriteInLine
                        label={`${row.label} modifier`}
                        className="max-w-[36px] border-dashed border-slate-400"
                      />
                    </div>
                  ) : (
                    <div className="h-4" />
                  )}
                </div>

                {renderBubbleCornerHandle(
                  'row',
                  row.id,
                  row.label || 'ability',
                  placement.colSpan,
                  placement.rowSpan,
                  isResizingThis
                )}
              </div>
            );
          })}
        </div>

        {viewMode === 'edit' && (
          <div className="no-print flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              data-testid={`add-bubble-${block.id}`}
              onClick={() =>
                onAddRow(block.id, { label: 'STAT', colSpan: 2 })
              }
              className="min-h-[28px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border border-dashed border-slate-400 text-[11px] font-medium text-slate-600 hover:border-slate-900 hover:text-slate-900 transition-colors"
            >
              <Plus className="w-3 h-3" />
              Add Ability Bubble
            </button>

            {layout.hasGaps && (
              <button
                type="button"
                data-testid={`pack-bubbles-${block.id}`}
                onClick={() => onPackBubbles(block.id)}
                title="Close empty snap slots and pack bubbles neatly"
                className="min-h-[28px] inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-slate-300 bg-white text-[11px] font-medium text-slate-700 hover:border-[#6A32A8] hover:text-[#6A32A8] transition-colors"
              >
                <LayoutGrid className="w-3 h-3" />
                Auto-Pack
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  // 4. Currency & Coins Block — Unified 2D Snap-and-Play Board (Coins + Open Write-In Bubble)
  if (block.type === 'currency') {
    const isResizingNotes =
      bubbleResize?.targetKind === 'currency-notes' &&
      bubbleResize.targetId === `${block.id}-notes`;
    const liveNotesColSpan = isResizingNotes
      ? bubbleResize.previewColSpan
      : (block.notesColSpan ?? 2);
    const liveNotesRowSpan = isResizingNotes
      ? bubbleResize.previewRowSpan
      : (block.notesRowSpan ?? 2);
    const notesTitle = block.notesTitle ?? 'Gems, Trade Bars & Write-In Space';

    const currencyBoardItems: SnapBoardItem[] = [
      ...block.rows.map((coin) => {
        const isResizingThis =
          bubbleResize?.targetKind === 'row' && bubbleResize.targetId === coin.id;
        return {
          id: coin.id,
          colSpan: isResizingThis ? bubbleResize.previewColSpan : (coin.colSpan ?? 2),
          rowSpan: isResizingThis ? bubbleResize.previewRowSpan : (coin.rowSpan ?? 1),
          colStart: coin.colStart,
          rowStart: coin.rowStart,
        };
      }),
      {
        id: CURRENCY_WRITEIN_BUBBLE_ID,
        colSpan: liveNotesColSpan,
        rowSpan: liveNotesRowSpan,
        colStart:
          block.notesColStart ?? (liveNotesColSpan <= 2 ? 3 : 1),
        rowStart:
          block.notesRowStart ?? (liveNotesColSpan <= 2 ? 1 : undefined),
      },
    ];
    const layout = computeLiveBoardLayout('currency', currencyBoardItems);
    const isBoardDragging = bubbleSnapDrag?.boardKind === 'currency';
    const notesPlacement = layout.placements[CURRENCY_WRITEIN_BUBBLE_ID] ?? {
      id: CURRENCY_WRITEIN_BUBBLE_ID,
      colStart: (liveNotesColSpan <= 2 ? 3 : 1) as GridSpan,
      rowStart: 1,
      colSpan: liveNotesColSpan,
      rowSpan: liveNotesRowSpan,
    };
    const isDraggingNotes =
      bubbleSnapDrag?.boardKind === 'currency' &&
      bubbleSnapDrag.bubbleId === CURRENCY_WRITEIN_BUBBLE_ID;

    return (
      <div className="space-y-2 h-full flex flex-col">
        <div
          ref={bubbleGridRef}
          data-testid={`bubbles-grid-${block.id}`}
          data-snap-board="true"
          data-snap-dragging={isBoardDragging ? 'true' : 'false'}
          className={`grid grid-cols-8 flex-1 content-start rounded-lg transition-colors ${
            viewMode === 'preview'
              ? 'auto-rows-[minmax(14px,auto)] gap-1'
              : 'auto-rows-[minmax(26px,auto)] gap-1.5'
          } ${
            isBoardDragging ? 'p-1 bg-purple-50/40 ring-1 ring-[#6A32A8]/30' : ''
          }`}
        >
          {renderSnapGridGuides('currency', layout.totalRows)}

          {/* Coin Bubbles */}
          {block.rows.map((coin, cIdx) => {
            const isResizingThis =
              bubbleResize?.targetKind === 'row' && bubbleResize.targetId === coin.id;
            const isDraggingThis =
              bubbleSnapDrag?.boardKind === 'currency' &&
              bubbleSnapDrag.bubbleId === coin.id;
            const placement = layout.placements[coin.id] ?? {
              id: coin.id,
              colStart: 1 as GridColStart,
              rowStart: cIdx + 1,
              colSpan: (coin.colSpan ?? 2) as GridSpan,
              rowSpan: (coin.rowSpan ?? 1) as BubbleRowSpan,
            };
            const isBlank = !coin.value.trim();

            return (
              <div
                key={coin.id}
                data-testid="sheet-bubble"
                data-bubble-id={coin.id}
                data-bubble-size={`${placement.colSpan}x${placement.rowSpan}`}
                data-bubble-slot={`${placement.colStart},${placement.rowStart}`}
                className={`relative z-10 overflow-hidden rounded-md border bg-slate-50 space-y-1 transition-all ${
                  viewMode === 'preview' ? 'px-1.5 py-0.5' : 'px-2 py-1 pb-2'
                } ${getBubblePlacementClasses(
                  placement
                )} ${
                  isDraggingThis
                    ? 'border-[#6A32A8] ring-2 ring-[#6A32A8]/40 shadow-lg bg-white z-20'
                    : isResizingThis
                      ? 'border-[#6A32A8] ring-2 ring-[#6A32A8]/25 z-20'
                      : 'border-slate-300'
                }`}
              >
                {renderSnapLiveBadge(placement, isDraggingThis)}

                {viewMode === 'edit' && (
                  <div className="no-print flex flex-wrap items-center justify-between gap-0.5 pb-0.5 border-b border-slate-200/80">
                    <div className="flex items-center gap-0.5">
                      {renderBubbleDragHandle(
                        'currency',
                        coin.meta || coin.label,
                        placement,
                        layout.totalRows,
                        isDraggingThis
                      )}
                      <select
                        aria-label={`Bubble size for ${coin.label}`}
                        data-testid={`bubble-size-${coin.id}`}
                        value={`${placement.colSpan}x${placement.rowSpan}`}
                        onChange={(e) => {
                          const [c, r] = e.target.value
                            .split('x')
                            .map((n) => Number.parseFloat(n));
                          onResizeBubble(
                            block.id,
                            coin.id,
                            (c || 2) as GridSpan,
                            (r || 1) as BubbleRowSpan
                          );
                        }}
                        className="h-5 px-1 rounded border border-slate-300 bg-white font-mono-tabular text-[10px] font-semibold text-slate-700"
                      >
                        {BUBBLE_SIZE_PRESETS.map((p) => (
                          <option key={p.label} value={`${p.colSpan}x${p.rowSpan}`}>
                            {p.label}
                          </option>
                        ))}
                        {!BUBBLE_SIZE_PRESETS.some(
                          (p) =>
                            p.colSpan === placement.colSpan &&
                            p.rowSpan === placement.rowSpan
                        ) && (
                          <option value={`${placement.colSpan}x${placement.rowSpan}`}>
                            {formatWidgetSize(placement.colSpan, placement.rowSpan)}
                          </option>
                        )}
                      </select>
                    </div>
                    <div className="flex items-center gap-0.5">
                      <button
                        type="button"
                        aria-label={`Move ${coin.label} bubble earlier`}
                        disabled={cIdx === 0}
                        onClick={() => onMoveBubble(block.id, cIdx, cIdx - 1)}
                        className="w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 disabled:opacity-35"
                      >
                        <ChevronLeft className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Move ${coin.label} bubble later`}
                        disabled={cIdx === block.rows.length - 1}
                        onClick={() => onMoveBubble(block.id, cIdx, cIdx + 1)}
                        className="w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 disabled:opacity-35"
                      >
                        <ChevronRight className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete bubble ${coin.label}`}
                        onClick={() => onDeleteRow(block.id, coin.id)}
                        className="w-5 h-5 inline-flex items-center justify-center rounded text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-1.5 pr-3">
                  {viewMode === 'edit' ? (
                    <input
                      type="text"
                      aria-label={`Coin label for ${coin.meta || coin.label}`}
                      value={coin.label}
                      onChange={(e) =>
                        onUpdateRow(block.id, coin.id, 'label', e.target.value)
                      }
                      className="w-10 text-center py-0.5 rounded bg-slate-900 text-[#E8B95C] font-mono-tabular text-[11px] font-bold tracking-wider uppercase shrink-0"
                    />
                  ) : (
                    <span
                      title={coin.meta || coin.label}
                      className="w-8 text-center py-0.5 rounded bg-slate-900 text-[#E8B95C] font-mono-tabular text-[11px] font-bold tracking-wider shrink-0 print:bg-slate-200 print:text-slate-900"
                    >
                      {coin.label}
                    </span>
                  )}

                  {viewMode === 'edit' ? (
                    <input
                      type="text"
                      aria-label={`${coin.meta || coin.label} coins`}
                      value={coin.value}
                      onChange={(e) =>
                        onUpdateRow(block.id, coin.id, 'value', e.target.value)
                      }
                      placeholder=""
                      className="flex-1 min-w-0 px-1.5 py-0.5 rounded border border-slate-300 bg-white font-mono-tabular text-xs font-bold text-right text-slate-900"
                    />
                  ) : isBlank ? (
                    <WriteInLine label={`${coin.meta || coin.label} coins`} />
                  ) : (
                    <span className="flex-1 min-w-0 font-mono-tabular text-xs font-bold text-right text-slate-900">
                      {coin.value}
                    </span>
                  )}
                </div>

                {renderBubbleCornerHandle(
                  'row',
                  coin.id,
                  coin.label || 'coin',
                  placement.colSpan,
                  placement.rowSpan,
                  isResizingThis
                )}
              </div>
            );
          })}

          {/* Modular Open Write-In Bubble (Snap-and-Play Enabled Alongside Coins) */}
          <div
            data-testid="currency-writein-space"
            data-bubble-id={CURRENCY_WRITEIN_BUBBLE_ID}
            data-bubble-size={`${notesPlacement.colSpan}x${notesPlacement.rowSpan}`}
            data-bubble-slot={`${notesPlacement.colStart},${notesPlacement.rowStart}`}
            className={`relative z-10 flex flex-col min-h-[120px] rounded-lg border bg-[#FAF7F0] p-2 pb-3 transition-all ${getBubblePlacementClasses(
              notesPlacement
            )} ${
              isDraggingNotes
                ? 'border-[#6A32A8] ring-2 ring-[#6A32A8]/40 shadow-lg bg-white z-20'
                : isResizingNotes
                  ? 'border-[#6A32A8] ring-2 ring-[#6A32A8]/25 z-20'
                  : 'border-slate-300'
            }`}
          >
            {renderSnapLiveBadge(notesPlacement, isDraggingNotes)}

            <div className="flex items-center justify-between gap-1 mb-1 shrink-0">
              {viewMode === 'edit' &&
                renderBubbleDragHandle(
                  'currency',
                  'Write-In Space',
                  notesPlacement,
                  layout.totalRows,
                  isDraggingNotes,
                  `bubble-drag-handle-${block.id}-notes`
                )}

              {viewMode === 'edit' ? (
                <input
                  type="text"
                  aria-label="Currency write-in bubble title"
                  value={notesTitle}
                  onChange={(e) =>
                    onUpdateBlock(block.id, { notesTitle: e.target.value })
                  }
                  className="flex-1 min-w-0 bg-white/80 border border-slate-200 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-700"
                />
              ) : (
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {notesTitle}
                </span>
              )}

              {viewMode === 'edit' && (
                <select
                  aria-label="Write-in space bubble size"
                  data-testid={`bubble-size-${block.id}-notes`}
                  value={`${notesPlacement.colSpan}x${notesPlacement.rowSpan}`}
                  onChange={(e) => {
                    const [c, r] = e.target.value
                      .split('x')
                      .map((n) => Number.parseFloat(n));
                    const nextCol = (c || 2) as GridSpan;
                    onUpdateBlock(block.id, {
                      notesColSpan: nextCol,
                      notesRowSpan: (r || 2) as BubbleRowSpan,
                      notesColStart: clampColStartForSpan(
                        notesPlacement.colStart,
                        nextCol
                      ),
                    });
                  }}
                  className="no-print h-5 px-1 rounded border border-slate-300 bg-white font-mono-tabular text-[10px] font-semibold text-slate-700"
                >
                  {BUBBLE_SIZE_PRESETS.filter((p) => p.colSpan >= 1.5).map((p) => (
                    <option key={p.label} value={`${p.colSpan}x${p.rowSpan}`}>
                      {p.label}
                    </option>
                  ))}
                  {!BUBBLE_SIZE_PRESETS.some(
                    (p) =>
                      p.colSpan >= 1.5 &&
                      p.colSpan === notesPlacement.colSpan &&
                      p.rowSpan === notesPlacement.rowSpan
                  ) && (
                    <option value={`${notesPlacement.colSpan}x${notesPlacement.rowSpan}`}>
                      {formatWidgetSize(notesPlacement.colSpan, notesPlacement.rowSpan)}
                    </option>
                  )}
                </select>
              )}
            </div>

            {viewMode === 'edit' ? (
              <textarea
                aria-label="Currency write-in notes"
                value={block.notesText ?? ''}
                onChange={(e) =>
                  onUpdateBlock(block.id, { notesText: e.target.value })
                }
                placeholder="Open space for gems, art objects, bank notes, or handwritten entries..."
                className="flex-1 w-full min-h-[88px] bg-white px-2 py-1.5 rounded border border-slate-200 text-xs text-slate-900 leading-relaxed resize-none"
              />
            ) : block.notesText?.trim() ? (
              <p className="flex-1 text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
                {block.notesText}
              </p>
            ) : (
              <div
                aria-label="Blank printable write-in space"
                className="flex-1 flex flex-col justify-between pt-2 pb-1 gap-3"
              >
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    data-testid="writein-line"
                    className="border-b border-dashed border-slate-400"
                  />
                ))}
              </div>
            )}

            {renderBubbleCornerHandle(
              'currency-notes',
              `${block.id}-notes`,
              'Write-In Space',
              notesPlacement.colSpan,
              notesPlacement.rowSpan,
              isResizingNotes
            )}
          </div>
        </div>

        {viewMode === 'edit' && (
          <div className="no-print flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              data-testid={`add-bubble-${block.id}`}
              onClick={() => onAddRow(block.id, { label: 'GEM', colSpan: 2 })}
              className="min-h-[28px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border border-dashed border-slate-400 text-[11px] font-medium text-slate-600 hover:border-slate-900 hover:text-slate-900 transition-colors"
            >
              <Plus className="w-3 h-3" />
              Add Currency Bubble
            </button>

            {layout.hasGaps && (
              <button
                type="button"
                data-testid={`pack-bubbles-${block.id}`}
                onClick={() => onPackBubbles(block.id)}
                title="Close empty snap slots and pack bubbles neatly"
                className="min-h-[28px] inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-slate-300 bg-white text-[11px] font-medium text-slate-700 hover:border-[#6A32A8] hover:text-[#6A32A8] transition-colors"
              >
                <LayoutGrid className="w-3 h-3" />
                Auto-Pack
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  // 5. All Other Modular Blocks (Identity, Vitals, Saves, Skills, Attacks, Spell Stats, Features, Inventory, Conditions, Proficiencies, Custom)
  return (
    <div className="space-y-2">
      {renderModularRowBubbles(block.rows)}

      {/* Custom block optional notes bubble */}
      {block.type === 'custom' &&
        (viewMode === 'edit' ? (
          <textarea
            rows={2}
            aria-label={`${block.title} notes`}
            value={block.notesText ?? ''}
            onChange={(e) =>
              onUpdateBlock(block.id, { notesText: e.target.value })
            }
            placeholder="Optional rules text or leave blank..."
            className="w-full px-2 py-1 rounded-lg border border-slate-300 bg-slate-50 text-xs text-slate-800"
          />
        ) : block.notesText?.trim() ? (
          <p className="text-xs text-slate-700 whitespace-pre-wrap pt-1">
            {block.notesText}
          </p>
        ) : null)}
    </div>
  );
};
