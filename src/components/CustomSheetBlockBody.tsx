import React, { useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Flame,
  FolderPlus,
  GripVertical,
  LayoutGrid,
  Maximize2,
  PackagePlus,
  Pencil,
  Plus,
  Shield,
  Sparkles,
  Sword,
  Trash2,
} from 'lucide-react';
import {
  formatSpellDamageSummary,
  formatSpellLevelTitle,
} from '../data/classSpellLists';
import type { GameSystem } from '../types/ttrpg';
import {
  BUBBLE_SIZE_PRESETS,
  clampColStartForSpan,
  computeAbilityModifier,
  computeCustomSheetAutoAc,
  computeCustomSheetSkillBonus,
  computeResizedBubbleSpan,
  computeSnapTargetCell,
  CURRENCY_WRITEIN_BUBBLE_ID,
  editionUsesClassSkills,
  formatWidgetSize,
  isEditionEquipmentPickerBlock,
  isPreparedSpellcasterClass,
  resolveBubbleGridLayout,
  snapBubbleToCell,
  spanToQuarterTracks,
  startToQuarterTrack,
  type BubbleRowSpan,
  type CustomSheetBlock,
  type CustomSheetSpellItem,
  type GridColStart,
  type GridSpan,
  type ResolvedSnapPlacement,
  type SheetStatRow,
  type SnapBoardItem,
  type SnapResolution,
} from '../utils/customSheetBlocks';

const BUBBLE_ROW_UNIT_PX = 68;
const BUBBLE_GAP_PX = 6;

function getBubblePlacementStyle(placement: ResolvedSnapPlacement): React.CSSProperties {
  const cStart = startToQuarterTrack(placement.colStart);
  const cSpan = spanToQuarterTracks(placement.colSpan);
  const rStart = startToQuarterTrack(placement.rowStart);
  const rSpan = spanToQuarterTracks(placement.rowSpan);
  return {
    gridColumn: `${cStart} / span ${cSpan}`,
    gridRow: `${rStart} / span ${rSpan}`,
  };
}

interface BubbleResizeDragState {
  targetKind: 'row' | 'spell' | 'currency-notes';
  targetId: string;
  pointerId: number;
  startX: number;
  startY: number;
  startColSpan: GridSpan;
  startRowSpan: BubbleRowSpan;
  startColStart: GridColStart;
  startRowStart: number;
  previewColSpan: GridSpan;
  previewRowSpan: BubbleRowSpan;
  colUnitPx: number;
  siblingColEdges: number[];
  siblingRowEdges: number[];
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
  siblingColEdges: number[];
  siblingRowEdges: number[];
}

interface CustomSheetBlockBodyProps {
  block: CustomSheetBlock;
  allBlocks?: CustomSheetBlock[];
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
  onPatchRow?: (
    blockId: string,
    rowId: string,
    patch: Partial<SheetStatRow>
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
  onOpenEquipmentPicker?: (
    blockId: string,
    blockType: 'inventory' | 'attacks' | 'armor'
  ) => void;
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
  onAddSubBlock?: (blockId: string, title?: string) => void;
  onUpdateSubBlockTitle?: (blockId: string, subBlockId: string, title: string) => void;
  onDeleteSubBlock?: (blockId: string, subBlockId: string) => void;
  onAddSubBlockRow?: (blockId: string, subBlockId: string) => void;
  onUpdateSubBlockRow?: (
    blockId: string,
    subBlockId: string,
    rowId: string,
    patch: Partial<SheetStatRow>
  ) => void;
  onDeleteSubBlockRow?: (blockId: string, subBlockId: string, rowId: string) => void;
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
  allBlocks,
  system,
  characterClass,
  viewMode,
  snapMode = 'free',
  onUpdateBlock,
  onUpdateRow,
  onPatchRow,
  onAddRow,
  onDeleteRow,
  onMoveBubble,
  onResizeBubble,
  onSnapBubble,
  onPackBubbles,
  onOpenSpellPicker,
  onOpenEquipmentPicker,
  onUpdateSpellBubble,
  onDeleteSpell,
  onMoveSpellBubble,
  onResizeSpellBubble,
  onSnapSpellBubble,
  onAddSubBlock,
  onUpdateSubBlockTitle,
  onDeleteSubBlock,
  onAddSubBlockRow,
  onUpdateSubBlockRow,
  onDeleteSubBlockRow,
  onBubbleResizeActiveChange,
}) => {
  const [expandedSpellIds, setExpandedSpellIds] = useState<Record<string, boolean>>({});
  const [editingSpellIds, setEditingSpellIds] = useState<Record<string, boolean>>({});
  const [bubbleResize, setBubbleResize] = useState<BubbleResizeDragState | null>(null);
  const [bubbleSnapDrag, setBubbleSnapDrag] = useState<BubbleSnapDragState | null>(null);
  const bubbleGridRef = useRef<HTMLDivElement | null>(null);

  const parentCols = Math.max(0.5, block.colSpan);
  const parentQuarterTracks = Math.max(2, spanToQuarterTracks(parentCols));
  const bubbleGridTemplateStyle: React.CSSProperties = {
    gridTemplateColumns: `repeat(${parentQuarterTracks}, minmax(0, 1fr))`,
  };
  const validBubblePresets = BUBBLE_SIZE_PRESETS.filter((p) => p.colSpan <= parentCols);
  const sheetBlocks = allBlocks ?? [block];
  const isPreparedCaster = isPreparedSpellcasterClass(characterClass, system);
  const usesClassSkills = editionUsesClassSkills(system);

  function toggleSpellDesc(spellId: string) {
    setExpandedSpellIds((prev) => ({ ...prev, [spellId]: !prev[spellId] }));
  }

  function toggleSpellEdit(spellId: string) {
    setEditingSpellIds((prev) => ({ ...prev, [spellId]: !prev[spellId] }));
  }

  function collectSiblingEdges(
    placements: Record<string, ResolvedSnapPlacement>,
    excludeId: string
  ): { colEdges: number[]; rowEdges: number[] } {
    const colEdges: number[] = [1, 1 + parentCols];
    const rowEdges: number[] = [1];
    for (const p of Object.values(placements)) {
      if (p.id === excludeId) continue;
      colEdges.push(p.colStart, p.colStart + p.colSpan);
      rowEdges.push(p.rowStart, p.rowStart + p.rowSpan);
    }
    return { colEdges, rowEdges };
  }

  /* ── Corner Resize Gesture (Free 0.25-unit movement + magnetic snap to adjacent bubbles, clamped to parent block width) ── */
  function startBubbleCornerResize(
    e: React.PointerEvent<HTMLButtonElement>,
    targetKind: 'row' | 'spell' | 'currency-notes',
    targetId: string,
    placement: ResolvedSnapPlacement,
    allPlacements: Record<string, ResolvedSnapPlacement>
  ) {
    e.preventDefault();
    e.stopPropagation();
    const gridWidth = bubbleGridRef.current?.clientWidth ?? 360;
    const colUnitPx = Math.max(40, (gridWidth + BUBBLE_GAP_PX) / parentCols);
    const { colEdges, rowEdges } = collectSiblingEdges(allPlacements, placement.id);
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
      startColSpan: placement.colSpan,
      startRowSpan: placement.rowSpan,
      startColStart: placement.colStart,
      startRowStart: placement.rowStart,
      previewColSpan: placement.colSpan,
      previewRowSpan: placement.rowSpan,
      colUnitPx,
      siblingColEdges: colEdges,
      siblingRowEdges: rowEdges,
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
      maxColSpan: parentCols,
      startColStart: bubbleResize.startColStart,
      startRowStart: bubbleResize.startRowStart,
      siblingColEdges: bubbleResize.siblingColEdges,
      siblingRowEdges: bubbleResize.siblingRowEdges,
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
          ? clampColStartForSpan(block.notesColStart, nextCol, parentCols, 'free')
          : Math.max(1, parentCols - nextCol + 1);
      onUpdateBlock(block.id, {
        notesColSpan: nextCol,
        notesRowSpan: bubbleResize.previewRowSpan,
        notesColStart: clampedStart,
      });
    }
    setBubbleResize(null);
    onBubbleResizeActiveChange?.(false);
  }

  /* ── Tactile 2D Snap-and-Play Pointer Drag Gesture (with magnetic snap to adjacent bubbles) ── */
  function startBubbleSnapDrag(
    e: React.PointerEvent<HTMLButtonElement>,
    boardKind: 'row' | 'spell' | 'currency',
    placement: ResolvedSnapPlacement,
    totalRows: number,
    allPlacements: Record<string, ResolvedSnapPlacement>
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
    const { colEdges, rowEdges } = collectSiblingEdges(allPlacements, placement.id);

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
      siblingColEdges: colEdges,
      siblingRowEdges: rowEdges,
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
      totalCols: parentCols,
      snapMode,
      siblingColEdges: bubbleSnapDrag.siblingColEdges,
      siblingRowEdges: bubbleSnapDrag.siblingRowEdges,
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
    allPlacements: Record<string, ResolvedSnapPlacement>,
    isDraggingThis: boolean,
    customTestId?: string
  ) {
    if (viewMode !== 'edit') return null;
    return (
      <button
        type="button"
        data-testid={customTestId ?? `bubble-drag-handle-${placement.id}`}
        aria-label={`Drag ${label} bubble to snap anywhere in box`}
        title="Drag to snap this bubble alongside adjacent bubbles"
        onPointerDown={(e) =>
          startBubbleSnapDrag(e, boardKind, placement, totalRows, allPlacements)
        }
        onPointerMove={moveBubbleSnapDrag}
        onPointerUp={endBubbleSnapDrag}
        onPointerCancel={endBubbleSnapDrag}
        className={`no-print touch-none w-5 h-5 inline-flex items-center justify-center rounded border transition-colors shrink-0 ${
          isDraggingThis
            ? 'cursor-grabbing border-[#6A32A8] bg-[#6A32A8] text-[#F1E8D8]'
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
        className="no-print pointer-events-none absolute -top-2.5 right-2 px-1.5 py-0.5 rounded bg-[#6A32A8] text-[#F1E8D8] font-mono-tabular text-[9px] font-bold shadow z-30 whitespace-nowrap"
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
    const targetCStart = startToQuarterTrack(bubbleSnapDrag.previewColStart);
    const targetCSpan = spanToQuarterTracks(bubbleSnapDrag.colSpan);
    const targetRStart = startToQuarterTrack(bubbleSnapDrag.previewRowStart);
    const targetRSpan = spanToQuarterTracks(bubbleSnapDrag.rowSpan);
    return (
      <div
        aria-hidden="true"
        data-testid="snap-grid-guide-cell"
        data-guide-active="true"
        style={{
          gridColumn: `${targetCStart} / span ${targetCSpan}`,
          gridRow: `${targetRStart} / span ${targetRSpan}`,
        }}
        className="no-print pointer-events-none rounded border-2 border-dashed border-[#6A32A8] bg-[#6A32A8]/12 min-h-[32px] z-0"
      />
    );
  }

  function renderBubbleCornerHandle(
    targetKind: 'row' | 'spell' | 'currency-notes',
    targetId: string,
    label: string,
    placement: ResolvedSnapPlacement,
    allPlacements: Record<string, ResolvedSnapPlacement>,
    isResizingThis: boolean
  ) {
    if (viewMode !== 'edit') return null;
    const sizeText = formatWidgetSize(placement.colSpan, placement.rowSpan);
    return (
      <>
        {isResizingThis && (
          <div
            data-testid="bubble-resize-live-badge"
            className="no-print pointer-events-none absolute bottom-6 right-1.5 px-1.5 py-0.5 rounded bg-[#6A32A8] text-[#F1E8D8] font-mono-tabular text-[10px] font-bold shadow z-20"
          >
            {sizeText}
          </div>
        )}
        <button
          type="button"
          data-testid={`bubble-resize-handle-${targetId}`}
          aria-label={`Drag corner to resize ${label} bubble (${sizeText})`}
          title="Drag corner to resize bubble freely (snaps to adjacent bubbles)"
          onPointerDown={(e) =>
            startBubbleCornerResize(e, targetKind, targetId, placement, allPlacements)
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
    const base = resolveBubbleGridLayout(items, parentCols);
    if (bubbleSnapDrag && bubbleSnapDrag.boardKind === boardKind) {
      const snappedPlacements = snapBubbleToCell(
        items,
        bubbleSnapDrag.bubbleId,
        bubbleSnapDrag.previewColStart,
        bubbleSnapDrag.previewRowStart,
        parentCols
      );
      const totalRows = Object.values(snappedPlacements).reduce(
        (max, p) => Math.max(max, Math.ceil(p.rowStart + p.rowSpan - 1)),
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

  function renderEquipmentPickerButton() {
    const pickerType = block.type;
    if (viewMode !== 'edit' || !onOpenEquipmentPicker || !isEditionEquipmentPickerBlock(pickerType)) {
      return null;
    }
    const label =
      pickerType === 'armor'
        ? 'Add Armor / Shield'
        : pickerType === 'attacks'
          ? 'Add Weapon'
          : 'Add Item';
    const Icon =
      pickerType === 'armor' ? Shield : pickerType === 'attacks' ? Sword : PackagePlus;
    return (
      <button
        type="button"
        data-testid={`add-catalog-item-${block.id}`}
        onClick={() => onOpenEquipmentPicker(block.id, pickerType)}
        className="min-h-[28px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-900 hover:bg-slate-800 text-[#E8B95C] text-[11px] font-semibold transition-colors"
      >
        <Icon className="w-3 h-3" />
        {label}
      </button>
    );
  }

  // Optional Sub-Blocks Section (e.g., "Class Features" with child bubbles grouped neatly inside this block)
  function renderSubBlocksSection() {
    const subBlocks = block.subBlocks ?? [];
    if (subBlocks.length === 0) return null;

    return (
      <div className="space-y-2 pt-1.5" data-testid={`sub-blocks-${block.id}`}>
        {subBlocks.map((sub) => (
          <div
            key={sub.id}
            data-testid={`sub-block-${sub.id}`}
            className="rounded-lg border border-slate-300/90 bg-slate-100/70 p-2 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-1.5 pb-1 border-b border-slate-300/70">
              {viewMode === 'edit' ? (
                <input
                  type="text"
                  aria-label="Sub-block title"
                  value={sub.title}
                  onChange={(e) =>
                    onUpdateSubBlockTitle?.(block.id, sub.id, e.target.value)
                  }
                  placeholder="Sub-block title (e.g. Class Features)"
                  className="flex-1 min-w-0 bg-white border border-slate-300 rounded px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-800"
                />
              ) : (
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-700">
                  {sub.title}
                </div>
              )}

              {viewMode === 'edit' && (
                <div className="no-print flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    data-testid={`add-sub-row-${sub.id}`}
                    onClick={() => onAddSubBlockRow?.(block.id, sub.id)}
                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-slate-300 bg-white text-[10px] font-semibold text-slate-700 hover:border-slate-900"
                  >
                    <Plus className="w-2.5 h-2.5" />
                    Bubble
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete sub-block ${sub.title}`}
                    data-testid={`delete-sub-block-${sub.id}`}
                    onClick={() => onDeleteSubBlock?.(block.id, sub.id)}
                    className="w-5 h-5 inline-flex items-center justify-center rounded text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>

            {sub.rows.length > 0 ? (
              <div
                className={`grid ${
                  viewMode === 'preview' ? 'gap-1' : 'gap-1.5'
                }`}
                style={{
                  gridTemplateColumns:
                    parentCols >= 2 ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)',
                }}
              >
                {sub.rows.map((row) => {
                  const isBlank = !row.value.trim();
                  return (
                    <div
                      key={row.id}
                      data-testid="sub-block-bubble"
                      className="rounded border border-slate-300 bg-white px-2 py-1 text-xs space-y-1"
                    >
                      {viewMode === 'edit' ? (
                        <>
                          <div className="flex items-center gap-1">
                            <input
                              type="text"
                              aria-label="Sub-block bubble label"
                              value={row.label}
                              onChange={(e) =>
                                onUpdateSubBlockRow?.(block.id, sub.id, row.id, {
                                  label: e.target.value,
                                })
                              }
                              placeholder="Feature / Label"
                              className="flex-1 min-w-0 px-1.5 py-0.5 rounded border border-slate-200 text-[11px] font-semibold text-slate-800"
                            />
                            <button
                              type="button"
                              aria-label={`Delete ${row.label}`}
                              onClick={() =>
                                onDeleteSubBlockRow?.(block.id, sub.id, row.id)
                              }
                              className="w-5 h-5 inline-flex items-center justify-center rounded text-slate-400 hover:text-rose-600 shrink-0"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                          <input
                            type="text"
                            aria-label="Sub-block bubble value"
                            value={row.value}
                            onChange={(e) =>
                              onUpdateSubBlockRow?.(block.id, sub.id, row.id, {
                                value: e.target.value,
                              })
                            }
                            placeholder="Details or leave blank for write-in line"
                            className="w-full px-1.5 py-0.5 rounded border border-slate-300 text-[11px] text-slate-900 placeholder:text-slate-400"
                          />
                        </>
                      ) : (
                        <div className="flex items-baseline gap-1.5 text-[10.5px] leading-tight">
                          <span className="font-semibold text-slate-700 shrink-0">
                            {row.label}:
                          </span>
                          {isBlank ? (
                            <WriteInLine label={row.label} className="min-w-[28px] h-3" />
                          ) : (
                            <span className="text-slate-900">{row.value}</span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              viewMode === 'preview' && (
                <WriteInLine label={sub.title} className="w-full" />
              )
            )}
          </div>
        ))}
      </div>
    );
  }

  // Shared helper to render modular generic bubbles on a non-shrinking physical-column snap board
  function renderModularRowBubbles(
    rows: CustomSheetBlock['rows'],
    options?: {
      addButtonLabel?: string;
      addPreset?: { label?: string; colSpan?: GridSpan };
      isSkillsBlock?: boolean;
      isArmorBlock?: boolean;
    }
  ) {
    const defaultCol = Math.min(parentCols, block.type === 'attacks' ? 4 : block.type === 'armor' || block.type === 'features' ? 2 : 1);
    const boardItems: SnapBoardItem[] = rows.map((row) => {
      const isResizingThis =
        bubbleResize?.targetKind === 'row' && bubbleResize.targetId === row.id;
      return {
        id: row.id,
        colSpan: isResizingThis
          ? bubbleResize.previewColSpan
          : Math.min(parentCols, row.colSpan ?? defaultCol),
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
            style={bubbleGridTemplateStyle}
            className={`grid rounded-lg transition-colors ${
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
                colStart: 1,
                rowStart: rIdx + 1,
                colSpan: Math.min(parentCols, row.colSpan ?? defaultCol),
                rowSpan: row.rowSpan ?? 1,
              };

              const computedSkill = options?.isSkillsBlock
                ? computeCustomSheetSkillBonus(row, sheetBlocks, system)
                : null;
              const displayValue = options?.isSkillsBlock
                ? row.value.trim() || computedSkill?.formattedTotal || ''
                : row.value;
              const isBlank = !displayValue.trim();

              return (
                <div
                  key={row.id}
                  data-testid="sheet-bubble"
                  data-bubble-id={row.id}
                  data-bubble-size={`${placement.colSpan}x${placement.rowSpan}`}
                  data-bubble-slot={`${placement.colStart},${placement.rowStart}`}
                  style={getBubblePlacementStyle(placement)}
                  className={`relative z-10 overflow-hidden rounded-md border bg-slate-50/95 flex flex-col justify-center gap-1 transition-all ${
                    viewMode === 'preview'
                      ? 'px-2 py-1 text-[10.5px]'
                      : 'px-2 py-1.5 pb-2.5 justify-between text-xs'
                  } ${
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
                          layout.placements,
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
                              c || defaultCol,
                              r || 1
                            );
                          }}
                          className="h-5 px-1 rounded border border-slate-300 bg-white font-mono-tabular text-[10px] font-semibold text-slate-700"
                        >
                          {validBubblePresets.map((p) => (
                            <option key={p.label} value={`${p.colSpan}x${p.rowSpan}`}>
                              {p.label}
                            </option>
                          ))}
                          {!validBubblePresets.some(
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

                  {/* Skills Row Specialized Layout: Proficiency Bubble + Optional PF1e Class Skill Toggle Bubble + Live Total */}
                  {options?.isSkillsBlock ? (
                    viewMode === 'edit' ? (
                      <div className="flex flex-col gap-1 pr-2">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            data-testid={`skill-prof-toggle-${row.id}`}
                            aria-pressed={Boolean(row.isProficient)}
                            title={
                              system === 'pf1e'
                                ? 'Toggle Trained / Ranks'
                                : 'Toggle Proficient / Trained'
                            }
                            onClick={() =>
                              onPatchRow?.(block.id, row.id, {
                                isProficient: !row.isProficient,
                                value: '',
                              })
                            }
                            className={`h-4 w-4 shrink-0 rounded-full border text-[9px] font-bold flex items-center justify-center transition-colors ${
                              row.isProficient
                                ? 'border-slate-900 bg-slate-900 text-[#E8B95C]'
                                : 'border-slate-400 bg-white text-transparent hover:border-slate-700'
                            }`}
                          >
                            ●
                          </button>

                          {usesClassSkills && (
                            <button
                              type="button"
                              data-testid={`skill-cs-toggle-${row.id}`}
                              aria-pressed={Boolean(row.isClassSkill)}
                              title="Class Skill (+3 bonus to total)"
                              onClick={() =>
                                onPatchRow?.(block.id, row.id, {
                                  isClassSkill: !row.isClassSkill,
                                  value: '',
                                })
                              }
                              className={`h-4 px-1 shrink-0 rounded-full border text-[8.5px] font-bold tracking-tight flex items-center justify-center transition-colors ${
                                row.isClassSkill
                                  ? 'border-amber-600 bg-amber-500 text-slate-950'
                                  : 'border-slate-300 bg-white text-slate-500 hover:border-amber-500'
                              }`}
                            >
                              CS
                            </button>
                          )}

                          <input
                            type="text"
                            aria-label={`Skill name for ${row.label}`}
                            value={row.label}
                            onChange={(e) =>
                              onUpdateRow(block.id, row.id, 'label', e.target.value)
                            }
                            className="flex-1 min-w-0 px-1 py-0.5 rounded border border-slate-200 bg-white text-[11px] font-semibold text-slate-800"
                          />

                          <input
                            type="text"
                            aria-label={`Total bonus for ${row.label}`}
                            data-testid={`skill-total-${row.id}`}
                            value={row.value}
                            onChange={(e) =>
                              onUpdateRow(block.id, row.id, 'value', e.target.value)
                            }
                            placeholder={computedSkill?.formattedTotal || '+0'}
                            className="w-10 shrink-0 px-0.5 py-0.5 rounded border border-slate-300 bg-white font-mono-tabular text-[11px] font-bold text-center text-slate-900 placeholder:text-slate-600"
                          />
                        </div>
                        {computedSkill?.breakdown && (
                          <div className="text-[9.5px] text-slate-500 truncate pl-0.5">
                            Auto: {computedSkill.formattedTotal} ({computedSkill.breakdown})
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-1.5 min-w-0 leading-tight">
                        <div className="flex items-center gap-1 min-w-0">
                          <span
                            aria-label={row.isProficient ? 'Proficient' : 'Not proficient'}
                            className={`inline-block w-2.5 h-2.5 rounded-full border shrink-0 ${
                              row.isProficient
                                ? 'border-slate-900 bg-slate-900'
                                : 'border-slate-500 bg-white'
                            }`}
                          />
                          {usesClassSkills && (
                            <span
                              title="Class Skill (+3)"
                              className={`inline-flex items-center justify-center px-1 rounded-full border text-[7.5px] font-bold shrink-0 ${
                                row.isClassSkill
                                  ? 'border-amber-700 bg-amber-100 text-amber-900'
                                  : 'border-slate-300 text-slate-400'
                              }`}
                            >
                              CS
                            </span>
                          )}
                          <span className="font-semibold text-[10px] text-slate-700 truncate">
                            {row.label}
                          </span>
                        </div>
                        {isBlank ? (
                          <WriteInLine label={row.label} className="max-w-[34px] min-w-[24px] h-3" />
                        ) : (
                          <span className="font-mono-tabular text-[11px] font-bold text-slate-900 shrink-0">
                            {displayValue}
                          </span>
                        )}
                      </div>
                    )
                  ) : options?.isArmorBlock ? (
                    viewMode === 'edit' ? (
                      <div className="flex flex-col gap-1 pr-3">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            data-testid={`armor-equip-toggle-${row.id}`}
                            aria-pressed={row.equipped !== false}
                            onClick={() =>
                              onPatchRow?.(block.id, row.id, {
                                equipped: row.equipped === false,
                              })
                            }
                            className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold border shrink-0 transition-colors ${
                              row.equipped !== false
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-slate-300 bg-white text-slate-500'
                            }`}
                          >
                            {row.equipped !== false ? 'Equipped' : 'Stowed'}
                          </button>
                          <input
                            type="text"
                            aria-label={`Armor name for ${row.label}`}
                            value={row.label}
                            onChange={(e) =>
                              onUpdateRow(block.id, row.id, 'label', e.target.value)
                            }
                            placeholder="Armor or Shield"
                            className="flex-1 min-w-0 px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[11px] font-semibold text-slate-800"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-1">
                          <input
                            type="text"
                            aria-label={`AC formula for ${row.label}`}
                            value={row.value}
                            onChange={(e) =>
                              onUpdateRow(block.id, row.id, 'value', e.target.value)
                            }
                            placeholder="AC (e.g. 14 + Dex)"
                            className="w-full min-w-0 px-1.5 py-0.5 rounded border border-slate-300 bg-white font-mono-tabular text-[11px] text-slate-900"
                          />
                          <input
                            type="text"
                            aria-label={`Properties for ${row.label}`}
                            value={row.meta ?? ''}
                            onChange={(e) =>
                              onUpdateRow(block.id, row.id, 'meta', e.target.value)
                            }
                            placeholder="Category / Weight"
                            className="w-full min-w-0 px-1.5 py-0.5 rounded border border-dashed border-slate-200 bg-white text-[10px] text-slate-600"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-baseline justify-between gap-x-1.5 gap-y-0.5 min-w-0 leading-tight">
                        <div className="flex items-baseline gap-1.5 min-w-0">
                          <span
                            className={`inline-block w-2 h-2 rounded-full shrink-0 ${
                              row.equipped !== false ? 'bg-slate-900' : 'border border-slate-400'
                            }`}
                          />
                          <span className="font-semibold text-[10px] text-slate-700 truncate">
                            {row.label}:
                          </span>
                          {isBlank ? (
                            <WriteInLine label={row.label} className="min-w-[28px] h-3" />
                          ) : (
                            <span className="font-mono-tabular text-[10.5px] font-bold text-slate-900 whitespace-nowrap">
                              {row.value}
                            </span>
                          )}
                        </div>
                        {row.meta && row.meta.trim() && (
                          <span className="text-[8.5px] text-slate-500 shrink-0 ml-auto truncate max-w-[120px]">
                            {row.meta}
                          </span>
                        )}
                      </div>
                    )
                  ) : viewMode === 'edit' ? (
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
                        <span className="text-[9px] text-slate-500 shrink-0 ml-auto truncate max-w-[110px]">
                          {row.meta}
                        </span>
                      )}
                    </div>
                  )}

                  {renderBubbleCornerHandle(
                    'row',
                    row.id,
                    row.label || 'field',
                    placement,
                    layout.placements,
                    isResizingThis
                  )}
                </div>
              );
            })}
          </div>
        )}

        {renderSubBlocksSection()}

        {viewMode === 'edit' && (
          <div className="no-print flex flex-wrap items-center gap-1.5">
            {renderEquipmentPickerButton()}

            <button
              type="button"
              data-testid={`add-bubble-${block.id}`}
              onClick={() => onAddRow(block.id, options?.addPreset)}
              className="min-h-[28px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border border-dashed border-slate-400 text-[11px] font-medium text-slate-600 hover:border-slate-900 hover:text-slate-900 transition-colors"
            >
              <Plus className="w-3 h-3" />
              {options?.addButtonLabel ?? 'Add Bubble'}
            </button>

            {onAddSubBlock && (
              <button
                type="button"
                data-testid={`add-sub-block-${block.id}`}
                onClick={() => onAddSubBlock(block.id)}
                title="Create an organizational sub-block inside this block (e.g. Class Features)"
                className="min-h-[28px] inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-slate-300 bg-white text-[11px] font-medium text-slate-700 hover:border-slate-900 hover:text-slate-900 transition-colors"
              >
                <FolderPlus className="w-3 h-3" />
                Sub-Block
              </button>
            )}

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

  // 1. Notes block — ruled write-in lines when blank + optional Snap-and-Play modular bubbles & sub-blocks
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
        ) : block.rows.length === 0 && (block.subBlocks?.length ?? 0) === 0 ? (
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

        {(block.rows.length > 0 || (block.subBlocks?.length ?? 0) > 0 || viewMode === 'edit') &&
          renderModularRowBubbles(block.rows, {
            addButtonLabel: 'Add Note Bubble',
            addPreset: { label: 'Note', colSpan: Math.min(parentCols, 2) },
          })}
      </div>
    );
  }

  // 2. Dedicated Single-Level Spell Block (Known + Slots live in block title bar; NO level dropdown; Prepared bubble for prepared casters; NO Details button when printing/previewing)
  if (block.type === 'spell-level') {
    const level = typeof block.spellLevel === 'number' ? block.spellLevel : 0;
    const spells = Array.isArray(block.spells) ? block.spells : [];
    const spellBoardItems: SnapBoardItem[] = spells.map((sp) => {
      const isResizingThis =
        bubbleResize?.targetKind === 'spell' && bubbleResize.targetId === sp.id;
      return {
        id: sp.id,
        colSpan: isResizingThis
          ? bubbleResize.previewColSpan
          : Math.min(parentCols, sp.colSpan ?? parentCols),
        rowSpan: isResizingThis ? bubbleResize.previewRowSpan : (sp.rowSpan ?? 1),
        colStart: sp.colStart,
        rowStart: sp.rowStart,
      };
    });
    const spellLayout = computeLiveBoardLayout('spell', spellBoardItems);
    const isSpellBoardDragging = bubbleSnapDrag?.boardKind === 'spell';

    return (
      <div className="space-y-2 h-full flex flex-col">
        {/* Edit-only Action Bar (Level dropdown removed; Known & Slots moved to right side of block title bar) */}
        {viewMode === 'edit' && (
          <div className="no-print shrink-0 flex flex-wrap items-center justify-between gap-1.5 pb-1.5 border-b border-slate-200">
            <span className="text-[10.5px] font-medium text-slate-500">
              {isPreparedCaster
                ? `${characterClass} (Prepared — toggle ○/● per spell)`
                : `${characterClass} spell list`}
            </span>

            <div className="flex items-center gap-1.5">
              {spellLayout.hasGaps && (
                <button
                  type="button"
                  data-testid={`pack-bubbles-${block.id}`}
                  onClick={() => onPackBubbles(block.id)}
                  title="Close empty snap slots"
                  className="min-h-[26px] inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-slate-300 bg-white text-[11px] font-medium text-slate-700 hover:border-[#6A32A8] hover:text-[#6A32A8]"
                >
                  <LayoutGrid className="w-3 h-3" />
                  Auto-Pack
                </button>
              )}
              <button
                type="button"
                data-testid={`open-spell-picker-${block.id}`}
                onClick={() => onOpenSpellPicker(block.id)}
                className="min-h-[26px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-900 hover:bg-slate-800 text-[#E8B95C] text-[11px] font-semibold transition-colors"
              >
                <Plus className="w-3 h-3" />
                Add Spell
              </button>
            </div>
          </div>
        )}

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
                  {isPreparedCaster && (
                    <span
                      aria-hidden="true"
                      className="inline-block w-2.5 h-2.5 rounded-full border border-slate-500 shrink-0 mb-0.5"
                    />
                  )}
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
            style={bubbleGridTemplateStyle}
            className={`grid auto-rows-[minmax(28px,auto)] gap-1.5 rounded-lg transition-colors ${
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
                colStart: 1,
                rowStart: spIdx + 1,
                colSpan: Math.min(parentCols, spell.colSpan ?? parentCols),
                rowSpan: spell.rowSpan ?? 1,
              };
              const dmgSummary = formatSpellDamageSummary(spell);
              const isExpanded = viewMode === 'edit' && !!expandedSpellIds[spell.id];
              const isEditingSpell = viewMode === 'edit' && !!editingSpellIds[spell.id];

              return (
                <div
                  key={spell.id}
                  data-testid="sheet-spell-bubble"
                  data-bubble-id={spell.id}
                  data-bubble-size={`${placement.colSpan}x${placement.rowSpan}`}
                  data-bubble-slot={`${placement.colStart},${placement.rowStart}`}
                  style={getBubblePlacementStyle(placement)}
                  className={`relative z-10 rounded-lg border bg-slate-50/95 px-2.5 py-1.5 pb-2.5 transition-all ${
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
                          spellLayout.placements,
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
                              c || parentCols,
                              r || 1
                            );
                          }}
                          className="h-5 px-1 rounded border border-slate-300 bg-white font-mono-tabular text-[10px] font-semibold text-slate-700"
                        >
                          {validBubblePresets.map((p) => (
                            <option key={p.label} value={`${p.colSpan}x${p.rowSpan}`}>
                              {p.label}
                            </option>
                          ))}
                          {!validBubblePresets.some(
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
                      {/* Main Compact Sheet View: Optional Prepared Bubble + Name + Damage + Edit-Only Details Toggle */}
                      <div className="flex items-center justify-between gap-2 pr-3">
                        <div className="flex items-center gap-1.5 min-w-0 flex-1">
                          {isPreparedCaster &&
                            (viewMode === 'edit' ? (
                              <button
                                type="button"
                                data-testid={`toggle-spell-prepared-${spell.id}`}
                                aria-pressed={Boolean(spell.prepared)}
                                aria-label={`Mark ${spell.name} as ${
                                  spell.prepared ? 'unprepared' : 'prepared'
                                }`}
                                title={spell.prepared ? 'Prepared' : 'Not Prepared'}
                                onClick={() =>
                                  onUpdateSpellBubble(block.id, spell.id, {
                                    prepared: !spell.prepared,
                                  })
                                }
                                className={`h-4 w-4 shrink-0 rounded-full border text-[9px] flex items-center justify-center transition-colors ${
                                  spell.prepared
                                    ? 'border-slate-900 bg-slate-900 text-[#E8B95C]'
                                    : 'border-slate-400 bg-white text-transparent hover:border-slate-800'
                                }`}
                              >
                                ●
                              </button>
                            ) : (
                              <span
                                data-testid={`print-spell-prepared-${spell.id}`}
                                aria-label={spell.prepared ? 'Prepared' : 'Unprepared'}
                                className={`inline-block h-3 w-3 shrink-0 rounded-full border ${
                                  spell.prepared
                                    ? 'border-slate-900 bg-slate-900'
                                    : 'border-slate-600 bg-white'
                                }`}
                              />
                            ))}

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
                        </div>

                        {/* Details dropdown is ONLY shown in Edit mode — NEVER in Print Preview or Print */}
                        {viewMode === 'edit' && (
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
                        )}
                      </div>

                      {viewMode === 'preview' && (
                        <div className="mt-0.5 text-[9px] text-slate-500 truncate">
                          {spell.school} · {spell.castingTime} · {spell.range}
                        </div>
                      )}

                      {/* Expandable Full Description & Stats Dropdown (Edit Mode only) */}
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
                    placement,
                    spellLayout.placements,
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

  // 3. Ability Scores Block — Non-Shrinking Snap-and-Play Board
  if (block.type === 'abilities') {
    const boardItems: SnapBoardItem[] = block.rows.map((row) => {
      const isResizingThis =
        bubbleResize?.targetKind === 'row' && bubbleResize.targetId === row.id;
      return {
        id: row.id,
        colSpan: isResizingThis
          ? bubbleResize.previewColSpan
          : Math.min(parentCols, row.colSpan ?? 1),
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
          style={bubbleGridTemplateStyle}
          className={`grid rounded-lg transition-colors ${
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
              colStart: 1,
              rowStart: rIdx + 1,
              colSpan: Math.min(parentCols, row.colSpan ?? 1),
              rowSpan: row.rowSpan ?? 1,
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
                style={getBubblePlacementStyle(placement)}
                className={`relative z-10 overflow-hidden rounded-md border bg-slate-50 flex flex-col justify-between gap-0.5 transition-all ${
                  viewMode === 'preview' ? 'p-1' : 'p-1.5 pb-2.5 gap-1'
                } ${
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
                        layout.placements,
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
                          onResizeBubble(block.id, row.id, c || 1, r || 1);
                        }}
                        className="h-5 px-1 rounded border border-slate-300 bg-white font-mono-tabular text-[10px] font-semibold text-slate-700"
                      >
                        {validBubblePresets.map((p) => (
                          <option key={p.label} value={`${p.colSpan}x${p.rowSpan}`}>
                            {p.label}
                          </option>
                        ))}
                        {!validBubblePresets.some(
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
                  placement,
                  layout.placements,
                  isResizingThis
                )}
              </div>
            );
          })}
        </div>

        {renderSubBlocksSection()}

        {viewMode === 'edit' && (
          <div className="no-print flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              data-testid={`add-bubble-${block.id}`}
              onClick={() =>
                onAddRow(block.id, { label: 'STAT', colSpan: Math.min(parentCols, 1) })
              }
              className="min-h-[28px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border border-dashed border-slate-400 text-[11px] font-medium text-slate-600 hover:border-slate-900 hover:text-slate-900 transition-colors"
            >
              <Plus className="w-3 h-3" />
              Add Ability Bubble
            </button>

            {onAddSubBlock && (
              <button
                type="button"
                data-testid={`add-sub-block-${block.id}`}
                onClick={() => onAddSubBlock(block.id)}
                className="min-h-[28px] inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-slate-300 bg-white text-[11px] font-medium text-slate-700 hover:border-slate-900"
              >
                <FolderPlus className="w-3 h-3" />
                Sub-Block
              </button>
            )}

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

  // 4. Currency & Coins Block — Unified Non-Shrinking Snap-and-Play Board
  if (block.type === 'currency') {
    const isResizingNotes =
      bubbleResize?.targetKind === 'currency-notes' &&
      bubbleResize.targetId === `${block.id}-notes`;
    const liveNotesColSpan = isResizingNotes
      ? bubbleResize.previewColSpan
      : Math.min(parentCols, block.notesColSpan ?? 1);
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
          colSpan: isResizingThis
            ? bubbleResize.previewColSpan
            : Math.min(parentCols, coin.colSpan ?? 1),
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
          block.notesColStart ??
          (parentCols >= 2 ? Math.max(1, parentCols - liveNotesColSpan + 1) : 1),
        rowStart: block.notesRowStart ?? (parentCols >= 2 ? 1 : undefined),
      },
    ];
    const layout = computeLiveBoardLayout('currency', currencyBoardItems);
    const isBoardDragging = bubbleSnapDrag?.boardKind === 'currency';
    const notesPlacement = layout.placements[CURRENCY_WRITEIN_BUBBLE_ID] ?? {
      id: CURRENCY_WRITEIN_BUBBLE_ID,
      colStart: parentCols >= 2 ? Math.max(1, parentCols - liveNotesColSpan + 1) : 1,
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
          style={bubbleGridTemplateStyle}
          className={`grid flex-1 content-start rounded-lg transition-colors ${
            viewMode === 'preview'
              ? 'auto-rows-[minmax(14px,auto)] gap-1'
              : 'auto-rows-[minmax(26px,auto)] gap-1.5'
          } ${
            isBoardDragging ? 'p-1 bg-purple-50/40 ring-1 ring-[#6A32A8]/30' : ''
          }`}
        >
          {renderSnapGridGuides('currency', layout.totalRows)}

          {block.rows.map((coin, cIdx) => {
            const isResizingThis =
              bubbleResize?.targetKind === 'row' && bubbleResize.targetId === coin.id;
            const isDraggingThis =
              bubbleSnapDrag?.boardKind === 'currency' &&
              bubbleSnapDrag.bubbleId === coin.id;
            const placement = layout.placements[coin.id] ?? {
              id: coin.id,
              colStart: 1,
              rowStart: cIdx + 1,
              colSpan: Math.min(parentCols, coin.colSpan ?? 1),
              rowSpan: coin.rowSpan ?? 1,
            };
            const isBlank = !coin.value.trim();

            return (
              <div
                key={coin.id}
                data-testid="sheet-bubble"
                data-bubble-id={coin.id}
                data-bubble-size={`${placement.colSpan}x${placement.rowSpan}`}
                data-bubble-slot={`${placement.colStart},${placement.rowStart}`}
                style={getBubblePlacementStyle(placement)}
                className={`relative z-10 overflow-hidden rounded-md border bg-slate-50 space-y-1 transition-all ${
                  viewMode === 'preview' ? 'px-1.5 py-0.5' : 'px-2 py-1 pb-2'
                } ${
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
                        layout.placements,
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
                          onResizeBubble(block.id, coin.id, c || 1, r || 1);
                        }}
                        className="h-5 px-1 rounded border border-slate-300 bg-white font-mono-tabular text-[10px] font-semibold text-slate-700"
                      >
                        {validBubblePresets.map((p) => (
                          <option key={p.label} value={`${p.colSpan}x${p.rowSpan}`}>
                            {p.label}
                          </option>
                        ))}
                        {!validBubblePresets.some(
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
                  placement,
                  layout.placements,
                  isResizingThis
                )}
              </div>
            );
          })}

          {/* Modular Open Write-In Bubble */}
          <div
            data-testid="currency-writein-space"
            data-bubble-id={CURRENCY_WRITEIN_BUBBLE_ID}
            data-bubble-size={`${notesPlacement.colSpan}x${notesPlacement.rowSpan}`}
            data-bubble-slot={`${notesPlacement.colStart},${notesPlacement.rowStart}`}
            style={getBubblePlacementStyle(notesPlacement)}
            className={`relative z-10 flex flex-col min-h-[120px] rounded-lg border bg-[#FAF7F0] p-2 pb-3 transition-all ${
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
                  layout.placements,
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
                    const nextCol = Math.min(parentCols, c || 1);
                    onUpdateBlock(block.id, {
                      notesColSpan: nextCol,
                      notesRowSpan: r || 2,
                      notesColStart: clampColStartForSpan(
                        notesPlacement.colStart,
                        nextCol,
                        parentCols,
                        'free'
                      ),
                    });
                  }}
                  className="no-print h-5 px-1 rounded border border-slate-300 bg-white font-mono-tabular text-[10px] font-semibold text-slate-700"
                >
                  {validBubblePresets.map((p) => (
                    <option key={p.label} value={`${p.colSpan}x${p.rowSpan}`}>
                      {p.label}
                    </option>
                  ))}
                  {!validBubblePresets.some(
                    (p) =>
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
              notesPlacement,
              layout.placements,
              isResizingNotes
            )}
          </div>
        </div>

        {viewMode === 'edit' && (
          <div className="no-print flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              data-testid={`add-bubble-${block.id}`}
              onClick={() =>
                onAddRow(block.id, { label: 'GEM', colSpan: Math.min(parentCols, 1) })
              }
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

  // 5. Armor & Shields Block — Auto-AC calculation banner + edition catalog picker
  if (block.type === 'armor') {
    const autoAc = computeCustomSheetAutoAc(sheetBlocks, system);
    return (
      <div className="space-y-2">
        <div
          data-testid="armor-auto-ac-banner"
          className="flex flex-wrap items-center justify-between gap-1.5 rounded-md border border-amber-300 bg-amber-50/90 px-2.5 py-1 text-[11px]"
        >
          <span className="inline-flex items-center gap-1 font-bold text-amber-950">
            <Shield className="w-3.5 h-3.5 text-amber-700" />
            Auto AC: <span className="font-mono-tabular text-xs">{autoAc.ac}</span>
          </span>
          <span className="text-[10px] text-amber-900/80 truncate">
            {autoAc.breakdown}
          </span>
        </div>

        {renderModularRowBubbles(block.rows, {
          addButtonLabel: 'Add Custom Armor',
          addPreset: { label: 'Armor', colSpan: Math.min(parentCols, 2) },
          isArmorBlock: true,
        })}
      </div>
    );
  }

  // 6. Skills Block — Auto-populated edition skills with Proficiency & optional PF1e Class Skill toggle
  if (block.type === 'skills') {
    return (
      <div className="space-y-1.5">
        {viewMode === 'edit' && usesClassSkills && (
          <div className="no-print text-[10px] text-amber-800 bg-amber-50 border border-amber-200 rounded px-2 py-0.5">
            Toggle <strong>●</strong> (Trained/Ranks) and <strong>CS</strong> (Class Skill, +3 bonus) to auto-total skills.
          </div>
        )}
        {renderModularRowBubbles(block.rows, {
          addButtonLabel: 'Add Custom Skill',
          addPreset: { label: 'Lore (INT)', colSpan: Math.min(parentCols, 1) },
          isSkillsBlock: true,
        })}
      </div>
    );
  }

  // 7. All Other Modular Blocks (Identity, Vitals, Saves, Attacks, Spell Stats, Features, Inventory, Conditions, Proficiencies, Custom)
  return (
    <div className="space-y-2">
      {renderModularRowBubbles(block.rows)}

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
