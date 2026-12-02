import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Download,
  Eraser,
  Eye,
  FilePlus2,
  GripVertical,
  LayoutGrid,
  Maximize2,
  PanelTopClose,
  PanelTopOpen,
  Pencil,
  Plus,
  Printer,
  Save,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  getClassesForEdition,
  getDefaultClassForEdition,
} from '../data/classSpellLists';
import { HOMEBREW_EDITION_ORDER } from '../data/homebrewEditionSchemas';
import type { CatalogSpellEntry } from '../data/spellsData';
import { SYSTEM_LABELS, SYSTEM_SHORT_LABELS } from '../engine/rulesMath';
import type { GameSystem } from '../types/ttrpg';
import {
  clearAllBlockValues,
  computeBlockSnapTargetCell,
  computeResizedGridSpan,
  createBlockByType,
  createBlocksForPreset,
  createCustomSheetFromPreset,
  formatWidgetSize,
  getNextSpellBlockLevel,
  MAX_SHEET_BLOCK_ROWS,
  normalizeCustomSheetTemplate,
  packBlockBubbles,
  packSheetBlocks,
  removeBlockFromSheet,
  reorderBlockBubbles,
  reorderSheetBlocks,
  reorderSpellBubbles,
  resolveSheetBlockGridLayout,
  setBlockGridSize,
  setBubbleGridSize,
  setSpellBubbleGridSize,
  SHEET_BLOCK_CATALOG,
  snapBlockBubblePosition,
  snapSheetBlockPosition,
  snapSheetBlockToCell,
  snapSpellBubblePosition,
  updateSpellBubble,
  WIDGET_SIZE_PRESETS,
  type BlockSnapBoardItem,
  type BubbleRowSpan,
  type CustomCharacterSheetTemplate,
  type CustomSheetBlock,
  type CustomSheetPreset,
  type CustomSheetSpellItem,
  type GridSpan,
  type ResolvedBlockSnapPlacement,
  type SheetBlockType,
} from '../utils/customSheetBlocks';
import { CustomSheetBlockBody } from './CustomSheetBlockBody';
import { CustomSheetSpellPickerModal } from './CustomSheetSpellPickerModal';

const STORAGE_KEY = 'tome_custom_character_sheets';
const GRID_ROW_UNIT_PX = 128;
const GRID_GAP_PX = 12;

const BLOCK_COL_START_CLASSES: Record<GridSpan, string> = {
  1: 'col-start-1',
  2: 'col-start-2',
  3: 'col-start-3',
  4: 'col-start-4',
};

const BLOCK_COL_SPAN_CLASSES: Record<GridSpan, string> = {
  1: 'col-span-1',
  2: 'col-span-2',
  3: 'col-span-3',
  4: 'col-span-4',
};

const BLOCK_ROW_START_CLASSES: Record<number, string> = {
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

const BLOCK_ROW_SPAN_CLASSES: Record<GridSpan, string> = {
  1: 'row-span-1',
  2: 'row-span-2',
  3: 'row-span-3',
  4: 'row-span-4',
};

interface CustomCharacterSheetBuilderProps {
  defaultSystem: GameSystem;
  defaultAuthor: string;
  onClose: () => void;
}

interface ResizeDragState {
  blockId: string;
  pointerId: number;
  startX: number;
  startY: number;
  startColSpan: GridSpan;
  startRowSpan: GridSpan;
  previewColSpan: GridSpan;
  previewRowSpan: GridSpan;
  colUnitPx: number;
}

interface BlockSnapDragState {
  blockId: string;
  pointerId: number;
  colSpan: GridSpan;
  rowSpan: GridSpan;
  origColStart: GridSpan;
  origRowStart: number;
  previewColStart: GridSpan;
  previewRowStart: number;
  grabOffsetX: number;
  grabOffsetY: number;
  rowUnitPx: number;
  maxRows: number;
}

function loadSavedSheets(
  defaultSystem: GameSystem,
  defaultAuthor: string
): CustomCharacterSheetTemplate[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return (parsed as CustomCharacterSheetTemplate[]).map(
          normalizeCustomSheetTemplate
        );
      }
    }
  } catch {
    // ignore storage errors
  }
  return [
    createCustomSheetFromPreset(
      'My Custom Character Sheet',
      defaultSystem,
      defaultAuthor || 'Adventurer',
      'full'
    ),
  ];
}

export const CustomCharacterSheetBuilder: React.FC<
  CustomCharacterSheetBuilderProps
> = ({ defaultSystem, defaultAuthor, onClose }) => {
  const [savedSheets, setSavedSheets] = useState<CustomCharacterSheetTemplate[]>(
    () => loadSavedSheets(defaultSystem, defaultAuthor)
  );
  const [activeSheetId, setActiveSheetId] = useState<string>(
    () => savedSheets[0]?.id ?? ''
  );
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');
  const [paletteOpen, setPaletteOpen] = useState(true);
  const [blockSnapDrag, setBlockSnapDrag] = useState<BlockSnapDragState | null>(
    null
  );
  const [resizeState, setResizeState] = useState<ResizeDragState | null>(null);
  const [bubbleResizeActive, setBubbleResizeActive] = useState(false);
  const [spellPickerBlockId, setSpellPickerBlockId] = useState<string | null>(
    null
  );
  const [notice, setNotice] = useState('');
  const gridRef = useRef<HTMLDivElement | null>(null);

  const activeSheet =
    savedSheets.find((s) => s.id === activeSheetId) ?? savedSheets[0];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSheets));
    } catch {
      // ignore storage errors
    }
  }, [savedSheets]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && !spellPickerBlockId) {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, spellPickerBlockId]);

  function flashNotice(msg: string) {
    setNotice(msg);
    window.setTimeout(() => setNotice(''), 3000);
  }

  function updateActiveSheet(
    updater: (sheet: CustomCharacterSheetTemplate) => CustomCharacterSheetTemplate
  ) {
    if (!activeSheet) return;
    setSavedSheets((prev) =>
      prev.map((s) =>
        s.id === activeSheet.id
          ? {
              ...updater(s),
              updatedAt: new Date().toISOString().slice(0, 10),
            }
          : s
      )
    );
  }

  function handleAddBlock(type: SheetBlockType) {
    if (!activeSheet) return;
    const nextSpellLevel =
      type === 'spell-level'
        ? getNextSpellBlockLevel(activeSheet.blocks, activeSheet.system)
        : undefined;
    const newBlock = createBlockByType(type, activeSheet.system, undefined, {
      spellLevel: nextSpellLevel,
    });
    updateActiveSheet((s) => ({
      ...s,
      blocks: [...s.blocks, newBlock],
    }));
    flashNotice(
      `Added "${newBlock.title}" (${formatWidgetSize(newBlock.colSpan, newBlock.rowSpan)}) to sheet.`
    );
  }

  function handleApplyPreset(preset: CustomSheetPreset) {
    if (!activeSheet) return;
    const nextBlocks = createBlocksForPreset(preset, activeSheet.system);
    updateActiveSheet((s) => ({
      ...s,
      blocks: nextBlocks,
    }));
    flashNotice(`Loaded ${preset} layout (${nextBlocks.length} blocks).`);
  }

  function handleClearAllForBlankPrint() {
    if (!activeSheet) return;
    updateActiveSheet((s) => ({
      ...s,
      blocks: clearAllBlockValues(s.blocks),
    }));
    flashNotice('Cleared all field values for a blank printable sheet with write-in lines.');
  }

  function handleChangeEdition(nextSystem: GameSystem) {
    if (!activeSheet) return;
    const nextClasses = getClassesForEdition(nextSystem);
    const currentClass = activeSheet.characterClass ?? '';
    const nextClass = nextClasses.includes(currentClass)
      ? currentClass
      : getDefaultClassForEdition(nextSystem);
    updateActiveSheet((s) => ({
      ...s,
      system: nextSystem,
      characterClass: nextClass,
    }));
  }

  function handleChangeClass(nextClass: string) {
    if (!activeSheet) return;
    updateActiveSheet((s) => ({
      ...s,
      characterClass: nextClass,
    }));
  }

  function handleMoveBlock(fromIdx: number, toIdx: number) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: reorderSheetBlocks(s.blocks, fromIdx, toIdx),
    }));
  }

  function handleSnapBlock(
    blockId: string,
    colStart: GridSpan,
    rowStart: number
  ) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: snapSheetBlockPosition(s.blocks, blockId, colStart, rowStart),
    }));
  }

  function handlePackSheetBlocks() {
    updateActiveSheet((s) => ({
      ...s,
      blocks: packSheetBlocks(s.blocks),
    }));
    flashNotice('Compacted sheet blocks to close empty grid gaps.');
  }

  function handleSetBlockSize(
    blockId: string,
    colSpan: GridSpan,
    rowSpan: GridSpan
  ) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: setBlockGridSize(s.blocks, blockId, colSpan, rowSpan),
    }));
  }

  function handleRemoveBlock(blockId: string) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: removeBlockFromSheet(s.blocks, blockId),
    }));
  }

  function handleUpdateBlock(
    blockId: string,
    patch: Partial<CustomSheetBlock>
  ) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: s.blocks.map((b) => (b.id === blockId ? { ...b, ...patch } : b)),
    }));
  }

  function handleUpdateRow(
    blockId: string,
    rowId: string,
    field: 'label' | 'value' | 'meta',
    nextVal: string
  ) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: s.blocks.map((b) =>
        b.id === blockId
          ? {
              ...b,
              rows: b.rows.map((r) =>
                r.id === rowId ? { ...r, [field]: nextVal } : r
              ),
            }
          : b
      ),
    }));
  }

  function handleAddRow(
    blockId: string,
    preset?: { label?: string; colSpan?: GridSpan }
  ) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: s.blocks.map((b) =>
        b.id === blockId
          ? {
              ...b,
              rows: [
                ...b.rows,
                {
                  id: `${blockId}-r-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
                  label: preset?.label ?? 'New Field',
                  value: '',
                  meta: '',
                  colSpan: preset?.colSpan ?? 2,
                  rowSpan: 1,
                },
              ],
            }
          : b
      ),
    }));
  }

  function handleDeleteRow(blockId: string, rowId: string) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: s.blocks.map((b) =>
        b.id === blockId
          ? { ...b, rows: b.rows.filter((r) => r.id !== rowId) }
          : b
      ),
    }));
  }

  function handleMoveBubble(blockId: string, fromIdx: number, toIdx: number) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: reorderBlockBubbles(s.blocks, blockId, fromIdx, toIdx),
    }));
  }

  function handleResizeBubble(
    blockId: string,
    bubbleId: string,
    colSpan: GridSpan,
    rowSpan: BubbleRowSpan
  ) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: setBubbleGridSize(s.blocks, blockId, bubbleId, colSpan, rowSpan),
    }));
  }

  function handleSnapBubble(
    blockId: string,
    bubbleId: string,
    colStart: GridSpan,
    rowStart: number
  ) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: snapBlockBubblePosition(s.blocks, blockId, bubbleId, colStart, rowStart),
    }));
  }

  function handleSnapSpellBubble(
    blockId: string,
    spellId: string,
    colStart: GridSpan,
    rowStart: number
  ) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: snapSpellBubblePosition(s.blocks, blockId, spellId, colStart, rowStart),
    }));
  }

  function handlePackBubbles(blockId: string) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: packBlockBubbles(s.blocks, blockId),
    }));
  }

  function handleAddSpellToBlock(blockId: string, spell: CatalogSpellEntry) {
    const newSpellItem: CustomSheetSpellItem = {
      id: `sp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: spell.name,
      baseLevel: spell.baseLevel,
      school: spell.school,
      castingTime: spell.castingTime,
      range: spell.range,
      areaType: spell.areaType,
      areaSizeFt: spell.areaSizeFt,
      saveType: spell.saveType,
      damageDice: spell.damageDice,
      damageType: spell.damageType,
      healingDice: spell.healingDice,
      scalingDicePerLevel: spell.scalingDicePerLevel,
      concentration: spell.concentration,
      sustained: spell.sustained,
      ritual: spell.ritual,
      sourceBook: spell.sourceBook,
      description: spell.description,
      colSpan: 4,
      rowSpan: 1,
    };
    updateActiveSheet((s) => ({
      ...s,
      blocks: s.blocks.map((b) =>
        b.id === blockId
          ? { ...b, spells: [...(b.spells ?? []), newSpellItem] }
          : b
      ),
    }));
    flashNotice(`Added "${spell.name}" to spell block.`);
  }

  function handleUpdateSpellBubble(
    blockId: string,
    spellId: string,
    patch: Partial<CustomSheetSpellItem>
  ) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: updateSpellBubble(s.blocks, blockId, spellId, patch),
    }));
  }

  function handleDeleteSpell(blockId: string, spellId: string) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: s.blocks.map((b) =>
        b.id === blockId
          ? { ...b, spells: (b.spells ?? []).filter((sp) => sp.id !== spellId) }
          : b
      ),
    }));
  }

  function handleMoveSpellBubble(
    blockId: string,
    fromIdx: number,
    toIdx: number
  ) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: reorderSpellBubbles(s.blocks, blockId, fromIdx, toIdx),
    }));
  }

  function handleResizeSpellBubble(
    blockId: string,
    spellId: string,
    colSpan: GridSpan,
    rowSpan: BubbleRowSpan
  ) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: setSpellBubbleGridSize(
        s.blocks,
        blockId,
        spellId,
        colSpan,
        rowSpan
      ),
    }));
  }

  function handleCreateNewSheet() {
    const created = createCustomSheetFromPreset(
      `Custom Sheet ${savedSheets.length + 1}`,
      activeSheet?.system ?? defaultSystem,
      defaultAuthor || 'Adventurer',
      'full',
      activeSheet?.characterClass
    );
    setSavedSheets((prev) => [created, ...prev]);
    setActiveSheetId(created.id);
    flashNotice(`Created "${created.name}".`);
  }

  function handleDuplicateSheet() {
    if (!activeSheet) return;
    const copy: CustomCharacterSheetTemplate = {
      ...activeSheet,
      id: `csheet-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: `${activeSheet.name} (Copy)`,
      updatedAt: new Date().toISOString().slice(0, 10),
      blocks: activeSheet.blocks.map((b) => ({
        ...b,
        id: `${b.id}-cp-${Math.random().toString(36).slice(2, 5)}`,
        rows: b.rows.map((r) => ({ ...r })),
        spells: b.spells ? b.spells.map((sp) => ({ ...sp })) : undefined,
      })),
    };
    setSavedSheets((prev) => [copy, ...prev]);
    setActiveSheetId(copy.id);
    flashNotice(`Duplicated "${activeSheet.name}".`);
  }

  function handleDeleteSheet(id: string) {
    if (savedSheets.length <= 1) {
      flashNotice('Keep at least one custom character sheet in the workspace.');
      return;
    }
    const next = savedSheets.filter((s) => s.id !== id);
    setSavedSheets(next);
    if (activeSheetId === id && next[0]) {
      setActiveSheetId(next[0].id);
    }
    flashNotice('Deleted custom character sheet.');
  }

  function handleExportJson() {
    if (!activeSheet) return;
    const blob = new Blob([JSON.stringify(activeSheet, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeSheet.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'custom-sheet'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flashNotice(`Exported "${activeSheet.name}" JSON.`);
  }

  function handleResizePointerDown(
    e: React.PointerEvent<HTMLButtonElement>,
    block: CustomSheetBlock
  ) {
    e.preventDefault();
    e.stopPropagation();
    const gridWidth = gridRef.current?.clientWidth ?? 800;
    const colUnitPx = Math.max(60, (gridWidth - GRID_GAP_PX * 3) / 4);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic events without active pointer capture
    }
    setResizeState({
      blockId: block.id,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startColSpan: block.colSpan,
      startRowSpan: block.rowSpan,
      previewColSpan: block.colSpan,
      previewRowSpan: block.rowSpan,
      colUnitPx,
    });
  }

  function handleResizePointerMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (!resizeState || e.pointerId !== resizeState.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    const next = computeResizedGridSpan({
      startColSpan: resizeState.startColSpan,
      startRowSpan: resizeState.startRowSpan,
      deltaX: e.clientX - resizeState.startX,
      deltaY: e.clientY - resizeState.startY,
      colUnitPx: resizeState.colUnitPx,
      rowUnitPx: GRID_ROW_UNIT_PX + GRID_GAP_PX,
    });
    if (
      next.colSpan !== resizeState.previewColSpan ||
      next.rowSpan !== resizeState.previewRowSpan
    ) {
      setResizeState((prev) =>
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

  function handleResizePointerUp(e: React.PointerEvent<HTMLButtonElement>) {
    if (!resizeState || e.pointerId !== resizeState.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore release failure
    }
    handleSetBlockSize(
      resizeState.blockId,
      resizeState.previewColSpan,
      resizeState.previewRowSpan
    );
    setResizeState(null);
  }

  function handleBlockSnapPointerDown(
    e: React.PointerEvent<HTMLButtonElement>,
    block: CustomSheetBlock,
    placement: ResolvedBlockSnapPlacement,
    currentTotalRows: number
  ) {
    if (viewMode !== 'edit' || resizeState || bubbleResizeActive) return;
    e.preventDefault();
    e.stopPropagation();
    const gridEl = gridRef.current;
    const gridRect = gridEl?.getBoundingClientRect();
    const blockEl = e.currentTarget.closest('section');
    const blockRect = blockEl?.getBoundingClientRect();
    const safeRows = Math.max(1, currentTotalRows);
    const estimatedRowUnit = gridRect
      ? Math.max(
          96,
          (gridRect.height - GRID_GAP_PX * (safeRows - 1)) / safeRows
        )
      : GRID_ROW_UNIT_PX;
    const grabOffsetX = blockRect ? Math.max(0, e.clientX - blockRect.left) : 20;
    const grabOffsetY = blockRect ? Math.max(0, e.clientY - blockRect.top) : 16;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic pointer events
    }

    setBlockSnapDrag({
      blockId: block.id,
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
      maxRows: currentTotalRows,
    });
  }

  function handleBlockSnapPointerMove(
    e: React.PointerEvent<HTMLButtonElement>
  ) {
    if (!blockSnapDrag || e.pointerId !== blockSnapDrag.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    const gridRect = gridRef.current?.getBoundingClientRect();
    if (!gridRect) return;

    const target = computeBlockSnapTargetCell({
      pointerX: e.clientX,
      pointerY: e.clientY,
      gridLeft: gridRect.left,
      gridTop: gridRect.top,
      gridWidth: gridRect.width,
      colSpan: blockSnapDrag.colSpan,
      rowSpan: blockSnapDrag.rowSpan,
      rowUnitPx: blockSnapDrag.rowUnitPx,
      gapPx: GRID_GAP_PX,
      maxRows: blockSnapDrag.maxRows,
      grabOffsetX: blockSnapDrag.grabOffsetX,
      grabOffsetY: blockSnapDrag.grabOffsetY,
    });

    if (
      target.colStart !== blockSnapDrag.previewColStart ||
      target.rowStart !== blockSnapDrag.previewRowStart
    ) {
      setBlockSnapDrag((prev) =>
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

  function handleBlockSnapPointerUp(e: React.PointerEvent<HTMLButtonElement>) {
    if (!blockSnapDrag || e.pointerId !== blockSnapDrag.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore release failure
    }
    const { blockId, origColStart, origRowStart, previewColStart, previewRowStart } =
      blockSnapDrag;
    setBlockSnapDrag(null);
    if (previewColStart !== origColStart || previewRowStart !== origRowStart) {
      handleSnapBlock(blockId, previewColStart, previewRowStart);
    }
  }

  if (!activeSheet) return null;

  const activeBlockTypes = new Set(activeSheet.blocks.map((b) => b.type));
  const activeClass =
    activeSheet.characterClass ?? getDefaultClassForEdition(activeSheet.system);
  const editionClasses = getClassesForEdition(activeSheet.system);
  const activeSpellPickerBlock = spellPickerBlockId
    ? activeSheet.blocks.find((b) => b.id === spellPickerBlockId) ?? null
    : null;
  const nextAutoSpellLevel = getNextSpellBlockLevel(
    activeSheet.blocks,
    activeSheet.system
  );

  const blockBoardItems: BlockSnapBoardItem[] = activeSheet.blocks.map((b) => ({
    id: b.id,
    colSpan: b.colSpan,
    rowSpan: b.rowSpan,
    colStart: b.colStart,
    rowStart: b.rowStart,
  }));
  const baseBlockLayout = resolveSheetBlockGridLayout(blockBoardItems);
  const liveBlockPlacements: Record<string, ResolvedBlockSnapPlacement> =
    blockSnapDrag
      ? snapSheetBlockToCell(
          blockBoardItems,
          blockSnapDrag.blockId,
          blockSnapDrag.previewColStart,
          blockSnapDrag.previewRowStart
        )
      : baseBlockLayout.placements;
  const liveTotalBlockRows = Object.values(liveBlockPlacements).reduce(
    (max, p) => Math.max(max, p.rowStart + p.rowSpan - 1),
    baseBlockLayout.totalRows
  );
  const blockGuideRows = blockSnapDrag
    ? Math.min(
        MAX_SHEET_BLOCK_ROWS,
        Math.max(liveTotalBlockRows, blockSnapDrag.maxRows + 1)
      )
    : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Custom Character Sheet Window"
      data-testid="custom-character-sheet-window"
      className="fixed inset-0 z-50 flex flex-col bg-[#111014]/95 backdrop-blur-xs overflow-hidden print:static print:inset-auto print:bg-white print:overflow-visible"
    >
      {/* Stationary Top Window Bar */}
      <header className="no-print shrink-0 px-3 sm:px-5 py-3 bg-[#1A1820] border-b border-[#363140] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-[#2F2A37] border border-[#D99A32]/50 flex items-center justify-center shrink-0">
            <LayoutGrid className="w-4 h-4 text-[#E8B95C]" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-base sm:text-lg font-bold text-[#F1E8D8] truncate">
              Custom Character Sheet
            </h1>
            <p className="text-[11px] text-[#A99E8D] truncate">
              Modular Blocks &amp; Bubbles · {activeClass} ·{' '}
              <span className="font-mono-tabular text-[#E8B95C]">
                {activeSheet.blocks.length}{' '}
                {activeSheet.blocks.length === 1 ? 'block' : 'blocks'}
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <div
            role="tablist"
            aria-label="Custom sheet preview mode"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#111014] border border-[#363140]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'edit'}
              onClick={() => setViewMode('edit')}
              className={`min-h-[36px] sm:min-h-[32px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                viewMode === 'edit'
                  ? 'bg-[#D99A32] text-[#111014]'
                  : 'text-[#A99E8D] hover:text-white'
              }`}
            >
              <Pencil className="w-3.5 h-3.5" />
              Edit &amp; Resize
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'preview'}
              onClick={() => setViewMode('preview')}
              className={`min-h-[36px] sm:min-h-[32px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                viewMode === 'preview'
                  ? 'bg-[#D99A32] text-[#111014] font-semibold'
                  : 'text-[#A99E8D] hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Print Preview
            </button>
          </div>

          {viewMode === 'edit' && (
            <button
              type="button"
              onClick={() => setPaletteOpen((v) => !v)}
              className="min-h-[38px] sm:min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:text-white text-xs font-medium whitespace-nowrap"
              title={paletteOpen ? 'Collapse block dock' : 'Expand block dock'}
            >
              {paletteOpen ? (
                <PanelTopClose className="w-3.5 h-3.5" />
              ) : (
                <PanelTopOpen className="w-3.5 h-3.5" />
              )}
              <span className="hidden md:inline">
                {paletteOpen ? 'Hide Dock' : 'Add Blocks'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSheets));
                flashNotice(`Saved "${activeSheet.name}" to your device.`);
              } catch {
                flashNotice('Unable to save to browser storage.');
              }
            }}
            className="min-h-[38px] sm:min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold whitespace-nowrap"
          >
            <Save className="w-3.5 h-3.5" />
            Save Sheet
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="min-h-[38px] sm:min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:text-white text-xs font-medium whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[38px] sm:min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[#D99A32]/60 bg-[#2F2A37] text-[#E8B95C] hover:bg-[#2F2A37] text-xs font-semibold whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            Print
          </button>

          <button
            type="button"
            aria-label="Close Custom Character Sheet window"
            data-testid="close-custom-sheet-window-btn"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:text-white hover:bg-[#2F2A37] shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Collapsible Sheet Controls & Widget Block Dock */}
      {viewMode === 'edit' && paletteOpen && (
        <div className="no-print shrink-0 bg-[#1A1820] border-b border-[#363140] px-3 sm:px-5 py-3 space-y-3 max-h-[44dvh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-end max-w-[1160px] mx-auto">
            <label className="md:col-span-3 block">
              <span className="text-[11px] font-medium text-[#A99E8D]">
                Custom Sheet Title
              </span>
              <input
                type="text"
                aria-label="Custom Sheet Title"
                value={activeSheet.name}
                onChange={(e) =>
                  updateActiveSheet((s) => ({ ...s, name: e.target.value }))
                }
                className="mt-1 w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-[#363140] bg-[#111014] text-sm font-semibold text-[#F1E8D8]"
              />
            </label>

            <label className="md:col-span-3 block">
              <span className="text-[11px] font-medium text-[#A99E8D]">
                Rules Edition
              </span>
              <select
                aria-label="Custom Sheet Rules Edition"
                value={activeSheet.system}
                onChange={(e) =>
                  handleChangeEdition(e.target.value as GameSystem)
                }
                className="mt-1 w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-[#363140] bg-[#111014] text-xs font-medium text-[#F1E8D8]"
              >
                {HOMEBREW_EDITION_ORDER.map((sys) => (
                  <option key={sys} value={sys}>
                    {SYSTEM_LABELS[sys]}
                  </option>
                ))}
              </select>
            </label>

            <label className="md:col-span-2 block">
              <span className="text-[11px] font-medium text-[#E8B95C]">
                Class (Spell Ruleset)
              </span>
              <select
                aria-label="Custom Sheet Character Class"
                data-testid="custom-sheet-class-select"
                value={activeClass}
                onChange={(e) => handleChangeClass(e.target.value)}
                className="mt-1 w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-[#D99A32]/60 bg-[#111014] text-xs font-semibold text-[#F1E8D8]"
              >
                {editionClasses.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </label>

            <label className="md:col-span-2 block">
              <span className="text-[11px] font-medium text-[#A99E8D]">
                Saved Sheets ({savedSheets.length})
              </span>
              <select
                aria-label="Select Saved Custom Sheet"
                value={activeSheet.id}
                onChange={(e) => setActiveSheetId(e.target.value)}
                className="mt-1 w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-[#363140] bg-[#111014] text-xs font-medium text-[#F1E8D8]"
              >
                {savedSheets.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({SYSTEM_SHORT_LABELS[s.system]})
                  </option>
                ))}
              </select>
            </label>

            <div className="md:col-span-2 flex items-center gap-1.5">
              <button
                type="button"
                title="New Custom Sheet"
                aria-label="New Custom Sheet"
                onClick={handleCreateNewSheet}
                className="flex-1 min-h-[38px] inline-flex items-center justify-center gap-1 px-2 py-1 rounded-lg border border-[#363140] bg-[#242129] text-xs font-medium text-[#E2E8F0] hover:bg-[#2F2A37]"
              >
                <FilePlus2 className="w-3.5 h-3.5" />
                New
              </button>
              <button
                type="button"
                title="Duplicate Sheet"
                aria-label="Duplicate Custom Sheet"
                onClick={handleDuplicateSheet}
                className="min-h-[38px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:bg-[#2F2A37]"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                title="Delete Sheet"
                aria-label="Delete Custom Sheet"
                onClick={() => handleDeleteSheet(activeSheet.id)}
                className="min-h-[38px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-[#363140] bg-[#242129] text-rose-400 hover:bg-rose-950/40"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="max-w-[1160px] mx-auto space-y-2 pt-2 border-t border-[#363140]/70">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#E2E8F0]">
                Add Modular Blocks to Printable Sheet
              </span>
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-[#A99E8D]">Presets:</span>
                {(
                  [
                    ['full', 'All 13 Areas'],
                    ['combat', 'Combat Compact'],
                    ['caster', 'Spellcaster'],
                    ['blank', 'Blank Start'],
                  ] as [CustomSheetPreset, string][]
                ).map(([presetId, label]) => (
                  <button
                    key={presetId}
                    type="button"
                    onClick={() => handleApplyPreset(presetId)}
                    className="min-h-[30px] px-2.5 py-0.5 rounded-md border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:border-[#D99A32] hover:text-[#E8B95C] transition-colors whitespace-nowrap"
                  >
                    {label}
                  </button>
                ))}
                <button
                  type="button"
                  data-testid="clear-all-values-btn"
                  onClick={handleClearAllForBlankPrint}
                  title="Clear all filled values so every blank field prints with a clean write-in line"
                  className="min-h-[30px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border border-amber-600/60 bg-amber-950/40 text-amber-200 hover:bg-amber-900/50 transition-colors whitespace-nowrap"
                >
                  <Eraser className="w-3 h-3" />
                  Clear for Blank Print
                </button>
              </div>
            </div>

            <div
              data-testid="sheet-block-palette"
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-1.5"
            >
              {SHEET_BLOCK_CATALOG.map((item) => {
                const onSheet = activeBlockTypes.has(item.type);
                const isSpellLevel = item.type === 'spell-level';
                return (
                  <button
                    key={item.type}
                    type="button"
                    data-testid={`add-sheet-block-${item.type}`}
                    onClick={() => handleAddBlock(item.type)}
                    className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-left transition-colors flex items-center justify-between gap-1.5 ${
                      isSpellLevel
                        ? 'border-indigo-400/70 bg-indigo-950/50 text-indigo-100 hover:border-[#D99A32]'
                        : item.type === 'custom'
                          ? 'border-[#D99A32]/80 bg-[#2F2A37] text-[#E8B95C] hover:bg-[#2F2A37]'
                          : onSheet
                            ? 'border-emerald-600/50 bg-emerald-950/30 text-[#F1E8D8] hover:border-[#D99A32]'
                            : 'border-[#363140] bg-[#111014] text-[#D4C8B4] hover:border-rose-500'
                    }`}
                    title={
                      isSpellLevel
                        ? `Add next Spell Level Block (Level ${nextAutoSpellLevel}) — ${item.description}`
                        : `${item.title} (${formatWidgetSize(item.defaultColSpan, item.defaultRowSpan)}) — ${item.description}`
                    }
                  >
                    <span className="text-[11px] font-medium truncate flex items-center gap-1">
                      {isSpellLevel && (
                        <Sparkles className="w-3 h-3 text-[#E8B95C] shrink-0" />
                      )}
                      {isSpellLevel
                        ? `Spell Block (Lvl ${nextAutoSpellLevel})`
                        : item.title}
                    </span>
                    {isSpellLevel || item.type === 'custom' ? (
                      <Plus className="w-3.5 h-3.5 shrink-0" />
                    ) : onSheet ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-[#A99E8D] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Scrollable Printable Sheet Preview Stage */}
      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-3 sm:px-6 py-4 sm:py-6 print:p-0 print:overflow-visible">
        {notice && (
          <div
            role="status"
            className="no-print max-w-[940px] mx-auto mb-3 px-4 py-2 rounded-lg bg-emerald-950/80 border border-emerald-700 text-xs sm:text-sm font-medium text-emerald-200"
          >
            {notice}
          </div>
        )}

        {/* Printable US-Letter Paper Sheet Frame */}
        <article
          data-testid="printable-sheet-canvas"
          className="max-w-[940px] mx-auto bg-[#FDFBF7] text-slate-900 border border-slate-300 rounded-lg shadow-2xl overflow-hidden print:max-w-none print:shadow-none print:border-0 print:rounded-none"
        >
          {/* Printable Sheet Masthead */}
          <div className="px-5 sm:px-7 py-4 bg-slate-900 text-white border-b-4 border-[#D99A32] flex flex-wrap items-center justify-between gap-2 print:bg-white print:text-slate-900 print:border-b-2 print:border-slate-900">
            <div className="min-w-0">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#E8B95C] print:text-slate-600">
                {SYSTEM_LABELS[activeSheet.system]} · {activeClass} · Printable Custom Character Sheet
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight truncate mt-0.5">
                {activeSheet.name}
              </h2>
            </div>
            <div className="text-right text-[11px] font-mono-tabular text-slate-300 print:text-slate-600">
              <div>4-Column Modular Blocks &amp; Bubbles</div>
              <div>Updated {activeSheet.updatedAt}</div>
            </div>
          </div>

          {/* 4-Column Home-Screen Widget Grid Inside Printable Sheet */}
          <div className="p-3 sm:p-5 print:p-4">
            {viewMode === 'edit' && (
              <div className="no-print mb-3 px-3 py-2 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2">
                <span>
                  2D Snap-and-Play Board: grab any block or inner bubble’s grip handle to snap it into any grid cell, drag corners to resize, or leave fields blank for write-in lines.
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {baseBlockLayout.hasGaps && (
                    <button
                      type="button"
                      data-testid="pack-sheet-blocks-btn"
                      onClick={handlePackSheetBlocks}
                      className="min-h-[28px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border border-[#D99A32] bg-[#D99A32] text-[#111014] text-[11px] font-semibold hover:bg-[#164b94] transition-colors whitespace-nowrap"
                    >
                      <LayoutGrid className="w-3 h-3" />
                      Auto-Pack Blocks
                    </button>
                  )}
                  <span className="font-mono-tabular text-[11px] text-amber-800">
                    Class Spell Ruleset: {activeClass}
                  </span>
                </div>
              </div>
            )}

            {activeSheet.blocks.length === 0 ? (
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-10 text-center space-y-3">
                <p className="text-sm font-medium text-slate-700">
                  Your printable sheet is empty. Add any block from the dock above or load a preset.
                </p>
                <button
                  type="button"
                  onClick={() => handleApplyPreset('full')}
                  className="no-print min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800"
                >
                  <Plus className="w-4 h-4" />
                  Load All 13 Character Sheet Blocks
                </button>
              </div>
            ) : (
              <div
                ref={gridRef}
                data-testid="custom-sheet-blocks-grid"
                className="relative grid grid-cols-4 auto-rows-[minmax(128px,auto)] gap-3"
              >
                {/* Live 4-column Snap-and-Play drop-slot guides when dragging a sheet block */}
                {viewMode === 'edit' &&
                  blockSnapDrag &&
                  Array.from({ length: blockGuideRows }, (_, rIdx) => {
                    const rowNum = rIdx + 1;
                    return ([1, 2, 3, 4] as GridSpan[]).map((colNum) => {
                      const isActiveTarget =
                        colNum >= blockSnapDrag.previewColStart &&
                        colNum <
                          blockSnapDrag.previewColStart + blockSnapDrag.colSpan &&
                        rowNum >= blockSnapDrag.previewRowStart &&
                        rowNum <
                          blockSnapDrag.previewRowStart + blockSnapDrag.rowSpan;
                      return (
                        <div
                          key={`blk-guide-${rowNum}-${colNum}`}
                          aria-hidden="true"
                          data-testid="block-snap-guide-cell"
                          data-guide-active={isActiveTarget ? 'true' : 'false'}
                          className={`no-print pointer-events-none rounded-lg border-2 border-dashed min-h-[128px] transition-colors z-0 ${
                            BLOCK_COL_START_CLASSES[colNum]
                          } col-span-1 ${
                            BLOCK_ROW_START_CLASSES[rowNum] ?? 'row-start-1'
                          } row-span-1 ${
                            isActiveTarget
                              ? 'border-[#D99A32] bg-[#D99A32]/15'
                              : 'border-slate-300/80 bg-slate-100/50'
                          }`}
                        />
                      );
                    });
                  })}

                {activeSheet.blocks.map((block, index) => {
                  const placement = liveBlockPlacements[block.id] ?? {
                    id: block.id,
                    colStart: 1 as GridSpan,
                    rowStart: index + 1,
                    colSpan: block.colSpan,
                    rowSpan: block.rowSpan,
                  };
                  const isResizingThis = resizeState?.blockId === block.id;
                  const isSnappingThis = blockSnapDrag?.blockId === block.id;
                  const liveColSpan = isResizingThis
                    ? resizeState.previewColSpan
                    : placement.colSpan;
                  const liveRowSpan = isResizingThis
                    ? resizeState.previewRowSpan
                    : placement.rowSpan;
                  const liveColStart = Math.max(
                    1,
                    Math.min(placement.colStart, 5 - liveColSpan)
                  ) as GridSpan;
                  const liveRowStart = Math.max(
                    1,
                    Math.min(MAX_SHEET_BLOCK_ROWS, placement.rowStart)
                  );
                  const sizeLabel = formatWidgetSize(liveColSpan, liveRowSpan);

                  return (
                    <section
                      key={block.id}
                      data-testid={`sheet-block-${block.type}`}
                      data-block-id={block.id}
                      data-spell-level={
                        block.type === 'spell-level'
                          ? String(block.spellLevel ?? 0)
                          : undefined
                      }
                      data-col-span={liveColSpan}
                      data-row-span={liveRowSpan}
                      data-block-slot={`${liveColStart},${liveRowStart}`}
                      data-widget-size={sizeLabel}
                      className={`relative flex flex-col min-w-0 min-h-0 bg-white border-2 rounded-lg overflow-hidden transition-shadow ${
                        BLOCK_COL_START_CLASSES[liveColStart]
                      } ${BLOCK_COL_SPAN_CLASSES[liveColSpan]} ${
                        BLOCK_ROW_START_CLASSES[liveRowStart] ?? 'row-start-1'
                      } ${BLOCK_ROW_SPAN_CLASSES[liveRowSpan]} ${
                        isSnappingThis
                          ? 'border-[#D99A32] ring-2 ring-[#D99A32]/40 shadow-2xl z-20'
                          : isResizingThis
                            ? 'border-[#D99A32] ring-2 ring-[#D99A32]/30 shadow-lg z-20'
                            : 'border-slate-800/80 print:border-slate-800 z-10'
                      }`}
                    >
                      {/* Live 2D Snap Slot Indicator */}
                      {viewMode === 'edit' && isSnappingThis && (
                        <div
                          data-testid="block-snap-live-badge"
                          className="no-print pointer-events-none absolute top-9 right-2 z-30 px-2 py-0.5 rounded bg-[#D99A32] text-[#111014] font-mono-tabular text-[11px] font-bold shadow-md"
                        >
                          Snap C{liveColStart}·R{liveRowStart}
                        </div>
                      )}

                      {/* Widget Block Header */}
                      <div className="shrink-0 px-2.5 py-1.5 bg-slate-900 text-white border-b border-slate-800 flex items-center justify-between gap-1.5 print:bg-slate-100 print:text-slate-900 print:border-slate-300">
                        <div className="flex items-center gap-1.5 min-w-0 flex-1">
                          {viewMode === 'edit' && (
                            <button
                              type="button"
                              data-testid={`block-drag-handle-${block.id}`}
                              aria-label={`Drag ${block.title} block to snap anywhere on sheet`}
                              title="Drag to snap this block into any 4-column slot on the sheet"
                              onPointerDown={(e) =>
                                handleBlockSnapPointerDown(
                                  e,
                                  block,
                                  placement,
                                  baseBlockLayout.totalRows
                                )
                              }
                              onPointerMove={handleBlockSnapPointerMove}
                              onPointerUp={handleBlockSnapPointerUp}
                              onPointerCancel={handleBlockSnapPointerUp}
                              className="no-print touch-none cursor-grab active:cursor-grabbing w-7 h-7 -ml-1 inline-flex items-center justify-center rounded text-slate-300 hover:text-[#E8B95C] hover:bg-slate-800 shrink-0 focus:outline-none focus:ring-1 focus:ring-[#D99A32]"
                            >
                              <GripVertical
                                aria-hidden="true"
                                className="w-4 h-4"
                              />
                            </button>
                          )}
                          {viewMode === 'edit' ? (
                            <input
                              type="text"
                              aria-label={`Block title for ${block.title}`}
                              value={block.title}
                              onChange={(e) =>
                                handleUpdateBlock(block.id, {
                                  title: e.target.value,
                                })
                              }
                              className="w-full min-w-0 bg-transparent font-display text-xs sm:text-sm font-semibold text-white focus:outline-none focus:ring-1 focus:ring-[#D99A32] rounded px-1 -ml-0.5"
                            />
                          ) : (
                            <h3 className="font-display text-xs sm:text-sm font-bold tracking-wide uppercase truncate">
                              {block.title}
                            </h3>
                          )}
                        </div>

                        {viewMode === 'edit' && (
                          <div className="no-print flex items-center gap-1 shrink-0">
                            <select
                              aria-label={`Widget size for ${block.title}`}
                              data-testid={`size-select-${block.type}`}
                              value={`${block.colSpan}x${block.rowSpan}`}
                              onChange={(e) => {
                                const [c, r] = e.target.value
                                  .split('x')
                                  .map((n) => Number.parseInt(n, 10));
                                handleSetBlockSize(
                                  block.id,
                                  (c || 2) as GridSpan,
                                  (r || 2) as GridSpan
                                );
                              }}
                              title="Pick phone home-screen widget size (Columns × Rows)"
                              className="h-7 px-1.5 rounded bg-[#2F2A37] border border-[#363140] text-[11px] font-mono-tabular font-semibold text-[#E8B95C] focus:outline-none focus:border-[#D99A32]"
                            >
                              {WIDGET_SIZE_PRESETS.map((preset) => (
                                <option
                                  key={preset.label}
                                  value={`${preset.colSpan}x${preset.rowSpan}`}
                                >
                                  {preset.label}
                                </option>
                              ))}
                              {!WIDGET_SIZE_PRESETS.some(
                                (p) =>
                                  p.colSpan === block.colSpan &&
                                  p.rowSpan === block.rowSpan
                              ) && (
                                <option value={`${block.colSpan}x${block.rowSpan}`}>
                                  {formatWidgetSize(block.colSpan, block.rowSpan)}
                                </option>
                              )}
                            </select>

                            <button
                              type="button"
                              aria-label={`Move ${block.title} up`}
                              disabled={index === 0}
                              onClick={() => handleMoveBlock(index, index - 1)}
                              className="w-7 h-7 inline-flex items-center justify-center rounded border border-slate-700 text-slate-200 hover:bg-slate-800 disabled:opacity-35"
                              title="Move block earlier"
                            >
                              <ArrowUp className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Move ${block.title} down`}
                              disabled={index === activeSheet.blocks.length - 1}
                              onClick={() => handleMoveBlock(index, index + 1)}
                              className="w-7 h-7 inline-flex items-center justify-center rounded border border-slate-700 text-slate-200 hover:bg-slate-800 disabled:opacity-35"
                              title="Move block later"
                            >
                              <ArrowDown className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${block.title} block`}
                              onClick={() => handleRemoveBlock(block.id)}
                              className="w-7 h-7 inline-flex items-center justify-center rounded border border-slate-700 text-rose-300 hover:bg-rose-950/60"
                              title="Remove block"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Widget Block Body (Modular Bubbles) */}
                      <div className="flex-1 min-h-0 overflow-y-auto p-2.5 print:overflow-visible">
                        <CustomSheetBlockBody
                          block={block}
                          system={activeSheet.system}
                          characterClass={activeClass}
                          viewMode={viewMode}
                          onUpdateBlock={handleUpdateBlock}
                          onUpdateRow={handleUpdateRow}
                          onAddRow={handleAddRow}
                          onDeleteRow={handleDeleteRow}
                          onMoveBubble={handleMoveBubble}
                          onResizeBubble={handleResizeBubble}
                          onSnapBubble={handleSnapBubble}
                          onPackBubbles={handlePackBubbles}
                          onOpenSpellPicker={(blkId) =>
                            setSpellPickerBlockId(blkId)
                          }
                          onUpdateSpellBubble={handleUpdateSpellBubble}
                          onDeleteSpell={handleDeleteSpell}
                          onMoveSpellBubble={handleMoveSpellBubble}
                          onResizeSpellBubble={handleResizeSpellBubble}
                          onSnapSpellBubble={handleSnapSpellBubble}
                          onBubbleResizeActiveChange={setBubbleResizeActive}
                        />
                      </div>

                      {/* Photo-Style Bottom-Right Corner Drag Resize Handle */}
                      {viewMode === 'edit' && (
                        <>
                          {isResizingThis && (
                            <div
                              data-testid="resize-live-badge"
                              className="no-print pointer-events-none absolute bottom-8 right-2 px-2 py-0.5 rounded bg-[#D99A32] text-[#111014] font-mono-tabular text-xs font-bold shadow"
                            >
                              {sizeLabel}
                            </div>
                          )}
                          <button
                            type="button"
                            data-testid={`resize-handle-${block.type}`}
                            aria-label={`Drag corner to resize ${block.title} (${sizeLabel})`}
                            title="Drag corner to resize block like a photo"
                            onPointerDown={(e) =>
                              handleResizePointerDown(e, block)
                            }
                            onPointerMove={handleResizePointerMove}
                            onPointerUp={handleResizePointerUp}
                            onPointerCancel={handleResizePointerUp}
                            className="no-print touch-none cursor-nwse-resize absolute bottom-0 right-0 w-9 h-9 flex items-end justify-end p-1.5 text-slate-500 hover:text-[#D99A32] focus:outline-none"
                          >
                            <span
                              aria-hidden="true"
                              className="w-4 h-4 border-r-[3px] border-b-[3px] border-current rounded-br-[3px] flex items-center justify-center"
                            >
                              <Maximize2 className="w-2.5 h-2.5 opacity-60 rotate-90" />
                            </span>
                          </button>
                        </>
                      )}
                    </section>
                  );
                })}
              </div>
            )}
          </div>
        </article>
      </div>

      {/* Dedicated Class-Filtered Spell Picker Modal */}
      {activeSpellPickerBlock && (
        <CustomSheetSpellPickerModal
          system={activeSheet.system}
          characterClass={activeClass}
          spellLevel={activeSpellPickerBlock.spellLevel ?? 0}
          existingSpellNames={(activeSpellPickerBlock.spells ?? []).map(
            (sp) => sp.name
          )}
          onChangeClass={handleChangeClass}
          onAddSpell={(spell) =>
            handleAddSpellToBlock(activeSpellPickerBlock.id, spell)
          }
          onClose={() => setSpellPickerBlockId(null)}
        />
      )}
    </div>
  );
};
