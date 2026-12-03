import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Download,
  Eraser,
  Eye,
  FileDown,
  FilePlus2,
  Grid2x2,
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
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  getClassesForEdition,
  getDefaultClassForEdition,
} from '../data/classSpellLists';
import { HOMEBREW_EDITION_ORDER } from '../data/homebrewEditionSchemas';
import type { CatalogSpellEntry } from '../data/spellsData';
import { SYSTEM_LABELS, SYSTEM_SHORT_LABELS } from '../engine/rulesMath';
import {
  deleteUserCustomSheet,
  loadUserCustomSheets,
  saveUserCustomSheet,
} from '../services/firestoreSync';
import {
  getOfflineScope,
  loadOfflineCustomSheets,
  saveOfflineCustomSheets,
} from '../services/offlineDb';
import type { GameSystem } from '../types/ttrpg';
import {
  clampColStartForSpan,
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
  spanToHalfTracks,
  startToHalfTrack,
  updateSpellBubble,
  WIDGET_SIZE_PRESETS,
  type BlockSnapBoardItem,
  type BubbleRowSpan,
  type CustomCharacterSheetTemplate,
  type CustomSheetBlock,
  type CustomSheetPreset,
  type CustomSheetSpellItem,
  type GridColStart,
  type GridSpan,
  type ResolvedBlockSnapPlacement,
  type SheetBlockType,
  type SnapResolution,
} from '../utils/customSheetBlocks';
import {
  downloadPrintableSheetHtml,
  LETTER_FULL_ROW_STEP_PX,
  LETTER_GRID_GAP_PX,
  LETTER_HALF_ROW_STEP_PX,
  LETTER_HALF_ROWS_PER_PAGE,
  LETTER_PAGE_HEIGHT_PX,
  LETTER_PAGE_WIDTH_PX,
  LETTER_ROWS_PER_PAGE,
  paginateSheetBlocksForLetter,
  triggerCustomSheetPrint,
} from '../utils/customSheetPrint';
import { CustomSheetBlockBody } from './CustomSheetBlockBody';
import { CustomSheetSpellPickerModal } from './CustomSheetSpellPickerModal';

const STORAGE_KEY = 'tome_custom_character_sheets';
const GRID_GAP_PX = LETTER_GRID_GAP_PX;
const GRID_FULL_ROW_UNIT_PX = LETTER_FULL_ROW_STEP_PX - LETTER_GRID_GAP_PX;

const TRACK_COL_START_CLASSES: Record<number, string> = {
  1: 'col-start-1',
  2: 'col-start-2',
  3: 'col-start-3',
  4: 'col-start-4',
  5: 'col-start-5',
  6: 'col-start-6',
  7: 'col-start-7',
  8: 'col-start-8',
};

const TRACK_COL_SPAN_CLASSES: Record<number, string> = {
  1: 'col-span-1',
  2: 'col-span-2',
  3: 'col-span-3',
  4: 'col-span-4',
  5: 'col-span-5',
  6: 'col-span-6',
  7: 'col-span-7',
  8: 'col-span-8',
};

const TRACK_ROW_SPAN_CLASSES: Record<number, string> = {
  1: 'row-span-1',
  2: 'row-span-2',
  3: 'row-span-3',
  4: 'row-span-4',
  5: 'row-span-5',
  6: 'row-span-6',
  7: 'row-span-7',
  8: 'row-span-8',
};

const TRACK_ROW_START_CLASSES: Record<number, string> = {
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
  49: 'row-start-[49]',
  50: 'row-start-[50]',
  51: 'row-start-[51]',
  52: 'row-start-[52]',
  53: 'row-start-[53]',
  54: 'row-start-[54]',
  55: 'row-start-[55]',
  56: 'row-start-[56]',
  57: 'row-start-[57]',
  58: 'row-start-[58]',
  59: 'row-start-[59]',
  60: 'row-start-[60]',
  61: 'row-start-[61]',
  62: 'row-start-[62]',
  63: 'row-start-[63]',
  64: 'row-start-[64]',
  65: 'row-start-[65]',
  66: 'row-start-[66]',
  67: 'row-start-[67]',
  68: 'row-start-[68]',
  69: 'row-start-[69]',
  70: 'row-start-[70]',
  71: 'row-start-[71]',
  72: 'row-start-[72]',
  73: 'row-start-[73]',
  74: 'row-start-[74]',
  75: 'row-start-[75]',
  76: 'row-start-[76]',
  77: 'row-start-[77]',
  78: 'row-start-[78]',
  79: 'row-start-[79]',
  80: 'row-start-[80]',
  81: 'row-start-[81]',
  82: 'row-start-[82]',
  83: 'row-start-[83]',
  84: 'row-start-[84]',
  85: 'row-start-[85]',
  86: 'row-start-[86]',
  87: 'row-start-[87]',
  88: 'row-start-[88]',
  89: 'row-start-[89]',
  90: 'row-start-[90]',
  91: 'row-start-[91]',
  92: 'row-start-[92]',
  93: 'row-start-[93]',
  94: 'row-start-[94]',
  95: 'row-start-[95]',
  96: 'row-start-[96]',
};

function getBlockTrackClasses(
  colStart: number,
  colSpan: number,
  rowStart: number,
  rowSpan: number
): string {
  const cStart = startToHalfTrack(colStart);
  const cSpan = spanToHalfTracks(colSpan);
  const rStart = startToHalfTrack(rowStart);
  const rSpan = spanToHalfTracks(rowSpan);
  return `${TRACK_COL_START_CLASSES[cStart] ?? 'col-start-1'} ${
    TRACK_COL_SPAN_CLASSES[cSpan] ?? 'col-span-4'
  } ${TRACK_ROW_START_CLASSES[rStart] ?? 'row-start-1'} ${
    TRACK_ROW_SPAN_CLASSES[rSpan] ?? 'row-span-4'
  }`;
}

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
  origColStart: GridColStart;
  origRowStart: number;
  previewColStart: GridColStart;
  previewRowStart: number;
  grabOffsetX: number;
  grabOffsetY: number;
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
  const { user, isSignedIn } = useAuth();
  const [savedSheets, setSavedSheets] = useState<CustomCharacterSheetTemplate[]>(
    () => loadSavedSheets(defaultSystem, defaultAuthor)
  );
  const [activeSheetId, setActiveSheetId] = useState<string>(
    () => savedSheets[0]?.id ?? ''
  );
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');
  const [snapMode, setSnapMode] = useState<SnapResolution>('half');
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
  const [zoomMode, setZoomMode] = useState<'fit' | 'custom'>('fit');
  const [customZoom, setCustomZoom] = useState(1);
  const [fitScale, setFitScale] = useState(1);
  const [previewContentHeight, setPreviewContentHeight] = useState(
    LETTER_PAGE_HEIGHT_PX
  );
  const gridRef = useRef<HTMLDivElement | null>(null);
  const scrollStageRef = useRef<HTMLDivElement | null>(null);
  const previewInnerRef = useRef<HTMLDivElement | null>(null);
  const firestoreHydratedRef = useRef(false);

  const activeSheet =
    savedSheets.find((s) => s.id === activeSheetId) ?? savedSheets[0];

  // Hydrate custom sheets from IndexedDB offline vault on scope change
  useEffect(() => {
    const scope = getOfflineScope(isSignedIn ? user?.uid : null);
    let active = true;
    loadOfflineCustomSheets(scope)
      .then((record) => {
        if (!active || !record || record.sheets.length === 0) return;
        const normalized = record.sheets.map(normalizeCustomSheetTemplate);
        setSavedSheets((prev) =>
          firestoreHydratedRef.current && prev.length > 0 ? prev : normalized
        );
        setActiveSheetId((prev) =>
          normalized.some((s) => s.id === prev) ? prev : normalized[0].id
        );
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isSignedIn, user?.uid]);

  // Hydrate user-owned custom sheets from Cloud Firestore when signed in
  useEffect(() => {
    if (!isSignedIn || !user) {
      firestoreHydratedRef.current = false;
      return;
    }
    let active = true;
    loadUserCustomSheets(user.uid)
      .then((remoteSheets) => {
        if (!active) return;
        firestoreHydratedRef.current = true;
        if (remoteSheets.length > 0) {
          const normalized = remoteSheets.map(normalizeCustomSheetTemplate);
          setSavedSheets(normalized);
          setActiveSheetId((prev) =>
            normalized.some((s) => s.id === prev) ? prev : normalized[0].id
          );
        }
      })
      .catch(() => {
        firestoreHydratedRef.current = true;
      });
    return () => {
      active = false;
    };
  }, [isSignedIn, user?.uid]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSheets));
    } catch {
      // ignore storage errors
    }
    const scope = getOfflineScope(isSignedIn ? user?.uid : null);
    void saveOfflineCustomSheets(scope, savedSheets);
  }, [savedSheets, isSignedIn, user?.uid]);

  // Debounce-sync active custom sheet to Cloud Firestore for authenticated users
  useEffect(() => {
    if (!isSignedIn || !user || !activeSheet || !firestoreHydratedRef.current) {
      return;
    }
    const timer = window.setTimeout(() => {
      void saveUserCustomSheet(user.uid, activeSheet).catch(() => {});
    }, 900);
    return () => window.clearTimeout(timer);
  }, [isSignedIn, user?.uid, activeSheet]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && !spellPickerBlockId) {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, spellPickerBlockId]);

  // Measure preview viewport width so 8.5" x 11" US-Letter sheets auto-fit cleanly on PC, tablet, and mobile
  useEffect(() => {
    if (viewMode !== 'preview') return;
    const stage = scrollStageRef.current;
    const inner = previewInnerRef.current;
    const updateMetrics = () => {
      if (stage) {
        const available = Math.max(300, stage.clientWidth - 40);
        const nextFit = Math.min(1, Math.max(0.36, available / LETTER_PAGE_WIDTH_PX));
        setFitScale(nextFit);
      }
      if (inner) {
        setPreviewContentHeight(Math.max(LETTER_PAGE_HEIGHT_PX, inner.scrollHeight));
      }
    };
    updateMetrics();
    const ro = new ResizeObserver(updateMetrics);
    if (stage) ro.observe(stage);
    if (inner) ro.observe(inner);
    return () => ro.disconnect();
  }, [viewMode, activeSheet?.blocks.length]);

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
    colStart: GridColStart,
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
    colStart: GridColStart,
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
    colStart: GridColStart,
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
    if (isSignedIn && user) {
      void deleteUserCustomSheet(user.uid, id).catch(() => {});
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
    const gridWidth = gridRef.current?.clientWidth ?? LETTER_PAGE_WIDTH_PX - 40;
    const colUnitPx = Math.max(60, (gridWidth + GRID_GAP_PX) / 4);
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
      rowUnitPx: LETTER_FULL_ROW_STEP_PX,
      snapMode,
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
    const blockEl = e.currentTarget.closest('section');
    const blockRect = blockEl?.getBoundingClientRect();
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
      rowUnitPx: GRID_FULL_ROW_UNIT_PX,
      gapPx: GRID_GAP_PX,
      maxRows: blockSnapDrag.maxRows,
      grabOffsetX: blockSnapDrag.grabOffsetX,
      grabOffsetY: blockSnapDrag.grabOffsetY,
      snapMode,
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

  const activeClass = activeSheet
    ? activeSheet.characterClass ?? getDefaultClassForEdition(activeSheet.system)
    : '';

  const blockBoardItems: BlockSnapBoardItem[] = useMemo(
    () =>
      (activeSheet?.blocks ?? []).map((b) => ({
        id: b.id,
        colSpan: b.colSpan,
        rowSpan: b.rowSpan,
        colStart: b.colStart,
        rowStart: b.rowStart,
      })),
    [activeSheet?.blocks]
  );

  const baseBlockLayout = useMemo(
    () => resolveSheetBlockGridLayout(blockBoardItems),
    [blockBoardItems]
  );

  const letterPages = useMemo(
    () =>
      activeSheet
        ? paginateSheetBlocksForLetter(
            activeSheet.blocks,
            baseBlockLayout.placements,
            LETTER_ROWS_PER_PAGE
          )
        : [],
    [activeSheet, baseBlockLayout.placements]
  );

  if (!activeSheet) return null;

  const activeBlockTypes = new Set(activeSheet.blocks.map((b) => b.type));
  const editionClasses = getClassesForEdition(activeSheet.system);
  const activeSpellPickerBlock = spellPickerBlockId
    ? activeSheet.blocks.find((b) => b.id === spellPickerBlockId) ?? null
    : null;
  const nextAutoSpellLevel = getNextSpellBlockLevel(
    activeSheet.blocks,
    activeSheet.system
  );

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
    (max, p) => Math.max(max, Math.ceil(p.rowStart + p.rowSpan - 1)),
    baseBlockLayout.totalRows
  );
  const blockGuideRows = blockSnapDrag
    ? Math.min(
        MAX_SHEET_BLOCK_ROWS,
        Math.max(liveTotalBlockRows, blockSnapDrag.maxRows + 1)
      )
    : 0;

  const activePreviewScale = zoomMode === 'fit' ? fitScale : customZoom;
  const zoomPercent = Math.round(activePreviewScale * 100);

  function adjustPreviewZoom(delta: number) {
    const base = zoomMode === 'fit' ? fitScale : customZoom;
    const next = Math.min(1.35, Math.max(0.4, Math.round((base + delta) * 20) / 20));
    setZoomMode('custom');
    setCustomZoom(next);
  }

  function scrollToLetterPage(pageIndex: number) {
    const inner = previewInnerRef.current;
    const stage = scrollStageRef.current;
    if (!inner || !stage) return;
    const pageEls = inner.querySelectorAll('[data-testid="letterhead-sheet-page"]');
    const target = pageEls[pageIndex] as HTMLElement | undefined;
    if (!target) return;
    stage.scrollTo({
      top: Math.max(0, target.offsetTop * activePreviewScale),
      behavior: 'smooth',
    });
  }

  async function handlePrintSheet() {
    if (!activeSheet) return;
    const pagesToPrint =
      letterPages.length > 0
        ? letterPages
        : paginateSheetBlocksForLetter(activeSheet.blocks, baseBlockLayout.placements);
    await triggerCustomSheetPrint(activeSheet, activeClass, pagesToPrint, () => {
      setViewMode('preview');
      window.setTimeout(() => window.print(), 120);
    });
    flashNotice(
      `Prepared ${pagesToPrint.length} US-Letter (8.5" × 11") ${
        pagesToPrint.length === 1 ? 'page' : 'pages'
      } for printing.`
    );
  }

  function handleDownloadPrintableHtml() {
    if (!activeSheet) return;
    const pagesToSave =
      letterPages.length > 0
        ? letterPages
        : paginateSheetBlocksForLetter(activeSheet.blocks, baseBlockLayout.placements);
    downloadPrintableSheetHtml(activeSheet, activeClass, pagesToSave);
    flashNotice(`Downloaded printable 8.5" × 11" HTML sheet for "${activeSheet.name}".`);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Custom Character Sheet Window"
      data-testid="custom-character-sheet-window"
      className="print-reset-container fixed inset-0 z-50 flex flex-col bg-[#111014]/95 backdrop-blur-xs overflow-hidden print:static print:inset-auto print:bg-white print:overflow-visible"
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
            data-testid="print-custom-sheet-btn"
            onClick={() => {
              void handlePrintSheet();
            }}
            className="min-h-[38px] sm:min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[#D99A32]/70 bg-[#D99A32] text-[#111014] hover:bg-[#E8B95C] text-xs font-bold whitespace-nowrap transition-colors"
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

      {/* Print Preview US-Letter 8.5" x 11" Zoom & Page Controls Bar */}
      {viewMode === 'preview' && (
        <div className="no-print shrink-0 bg-[#1A1820] border-b border-[#363140] px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4C8B4]">
            <span className="font-semibold text-[#E8B95C]">
              8.5&quot; × 11&quot; US Letter Preview
            </span>
            <span className="text-[#A99E8D]">·</span>
            <span className="font-mono-tabular text-[11px] text-[#A99E8D]">
              {letterPages.length}{' '}
              {letterPages.length === 1 ? 'Sheet' : 'Sheets'}
            </span>
            {letterPages.length > 1 && (
              <div className="inline-flex items-center gap-1 ml-1">
                {letterPages.map((pg, idx) => (
                  <button
                    key={pg.pageNumber}
                    type="button"
                    onClick={() => scrollToLetterPage(idx)}
                    className="min-h-[28px] px-2 rounded border border-[#363140] bg-[#242129] text-[11px] font-mono-tabular text-[#E8B95C] hover:border-[#D99A32]"
                  >
                    P{pg.pageNumber}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div className="inline-flex items-center rounded-lg border border-[#363140] bg-[#111014] p-0.5">
              <button
                type="button"
                aria-label="Zoom out print preview"
                onClick={() => adjustPreviewZoom(-0.1)}
                className="w-7 h-7 inline-flex items-center justify-center rounded text-[#D4C8B4] hover:text-white hover:bg-[#242129]"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Toggle fit-to-width or 100 percent zoom"
                onClick={() => {
                  if (zoomMode === 'fit') {
                    setZoomMode('custom');
                    setCustomZoom(1);
                  } else {
                    setZoomMode('fit');
                  }
                }}
                className="min-w-[78px] h-7 px-2 rounded text-[11px] font-mono-tabular font-semibold text-[#E8B95C] hover:bg-[#242129]"
              >
                {zoomMode === 'fit' ? `Fit (${zoomPercent}%)` : `${zoomPercent}%`}
              </button>
              <button
                type="button"
                aria-label="Zoom in print preview"
                onClick={() => adjustPreviewZoom(0.1)}
                className="w-7 h-7 inline-flex items-center justify-center rounded text-[#D4C8B4] hover:text-white hover:bg-[#242129]"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              data-testid="download-letter-html-btn"
              onClick={handleDownloadPrintableHtml}
              className="min-h-[30px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:border-[#D99A32] hover:text-[#E8B95C] text-[11px] font-medium whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" />
              Save Printable HTML
            </button>
          </div>
        </div>
      )}

      {/* Scrollable Sheet Stage (Edit 2D Fixed-Track Board OR 8.5" x 11" US-Letter Letterhead Preview) */}
      <div
        ref={scrollStageRef}
        className="print-reset-container flex-1 min-h-0 overflow-auto overscroll-contain px-3 sm:px-6 py-4 sm:py-6 bg-[#131118] print:p-0 print:bg-white print:overflow-visible"
      >
        {notice && (
          <div
            role="status"
            className="no-print max-w-[816px] mx-auto mb-3 px-4 py-2 rounded-lg bg-emerald-950/80 border border-emerald-700 text-xs sm:text-sm font-medium text-emerald-200"
          >
            {notice}
          </div>
        )}

        {viewMode === 'preview' ? (
          /* ── TRUE 8.5" × 11" US-LETTER LETTERHEAD PRINT PREVIEW ── */
          <div
            data-testid="letterhead-print-preview-stage"
            className="print-unscale-outer mx-auto"
            style={{
              width: `${Math.round(LETTER_PAGE_WIDTH_PX * activePreviewScale)}px`,
              height: `${Math.round(previewContentHeight * activePreviewScale)}px`,
            }}
          >
            <div
              ref={previewInnerRef}
              className="print-unscale-inner origin-top-left flex flex-col gap-7 print:gap-0"
              style={{
                width: `${LETTER_PAGE_WIDTH_PX}px`,
                transform: `scale(${activePreviewScale})`,
              }}
            >
              {letterPages.map((page) => (
                <article
                  key={page.pageNumber}
                  data-testid="letterhead-sheet-page"
                  data-page-number={page.pageNumber}
                  className={`print-sheet-page ${
                    page.pageNumber > 1 ? 'print-page-break' : ''
                  } w-[816px] h-[1056px] bg-white text-slate-900 border border-slate-300 shadow-[0_18px_50px_rgba(0,0,0,0.6)] rounded-[2px] px-5 pt-4 pb-3.5 flex flex-col overflow-hidden print:shadow-none print:border-0 print:rounded-none`}
                >
                  {/* Formal US-Letter Letterhead Masthead (Page 1) or Continuation Header (Pages 2+) */}
                  {page.pageNumber === 1 ? (
                    <header className="shrink-0 mb-2.5 px-3.5 py-2.5 bg-[#FAF8F4] border border-slate-900 border-b-[3px] border-b-[#B47A1E] rounded-md flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-slate-600">
                          {SYSTEM_LABELS[activeSheet.system]} · {activeClass} · Custom Character Sheet
                        </div>
                        <h2 className="font-display text-[20px] leading-tight font-bold text-slate-950 truncate mt-0.5">
                          {activeSheet.name}
                        </h2>
                      </div>
                      <div className="shrink-0 text-right font-mono-tabular text-[9.5px] text-slate-600 leading-snug">
                        <div className="font-semibold text-slate-800">
                          US Letter · 8.5&quot; × 11&quot;
                        </div>
                        <div>Updated {activeSheet.updatedAt}</div>
                      </div>
                    </header>
                  ) : (
                    <header className="shrink-0 mb-2.5 pb-1.5 border-b-2 border-slate-800 flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-slate-900 truncate">
                        {activeSheet.name}
                      </span>
                      <span className="font-mono-tabular text-[10px] text-slate-600 shrink-0">
                        {SYSTEM_LABELS[activeSheet.system]} · {activeClass} · Page{' '}
                        {page.pageNumber} of {page.totalPages}
                      </span>
                    </header>
                  )}

                  {/* Fixed 8-Sub-Column × 16-Half-Row US-Letter Sheet Grid */}
                  <div
                    data-testid={`letterhead-page-grid-${page.pageNumber}`}
                    className="flex-1 min-h-0 grid grid-cols-8 grid-rows-[repeat(16,48px)] gap-2 overflow-hidden"
                  >
                    {page.blocks.length === 0 ? (
                      <div className="col-span-8 row-span-4 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center text-xs text-slate-500">
                        Empty sheet page — switch to Edit &amp; Resize to add blocks.
                      </div>
                    ) : (
                      page.blocks.map(({ block, placement, pageRowStart }) => (
                        <section
                          key={block.id}
                          data-testid={`preview-sheet-block-${block.type}`}
                          data-block-id={block.id}
                          data-col-span={placement.colSpan}
                          data-row-span={placement.rowSpan}
                          data-block-slot={`${placement.colStart},${pageRowStart}`}
                          className={`flex flex-col min-w-0 min-h-0 bg-white border-[1.5px] border-slate-800 rounded-md overflow-hidden ${getBlockTrackClasses(
                            placement.colStart,
                            placement.colSpan,
                            pageRowStart,
                            placement.rowSpan
                          )}`}
                        >
                          <div className="shrink-0 px-2.5 py-1 bg-slate-100 border-b border-slate-300 flex items-center justify-between gap-1">
                            <h3 className="font-display text-[11px] font-bold tracking-wide uppercase text-slate-900 truncate">
                              {block.title}
                            </h3>
                          </div>
                          <div className="flex-1 min-h-0 overflow-hidden p-1.5">
                            <CustomSheetBlockBody
                              block={block}
                              system={activeSheet.system}
                              characterClass={activeClass}
                              viewMode="preview"
                              snapMode={snapMode}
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
                        </section>
                      ))
                    )}
                  </div>

                  {/* Formal US-Letter Footer */}
                  <footer className="shrink-0 mt-2 pt-1.5 border-t border-slate-300 flex items-center justify-between text-[9.5px] font-mono-tabular text-slate-500">
                    <span>MythosForge · {activeSheet.name}</span>
                    <span>
                      Page {page.pageNumber} of {page.totalPages}
                    </span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        ) : (
          /* ── EDIT & RESIZE MODE: 1:1 US-LETTER WIDTH (816px) FIXED-TRACK HALF-SNAP BOARD ── */
          <div className="w-full overflow-x-auto pb-4">
            <article
              data-testid="printable-sheet-canvas"
              className="w-[816px] mx-auto bg-[#FDFBF7] text-slate-900 border border-slate-300 rounded-lg shadow-2xl overflow-hidden"
            >
              {/* Printable Sheet Masthead */}
              <div className="px-5 py-3.5 bg-slate-900 text-white border-b-4 border-[#D99A32] flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[10.5px] font-semibold uppercase tracking-widest text-[#E8B95C]">
                    {SYSTEM_LABELS[activeSheet.system]} · {activeClass} · US Letter (8.5&quot; × 11&quot;) Sheet Builder
                  </div>
                  <h2 className="font-display text-xl font-bold tracking-tight truncate mt-0.5">
                    {activeSheet.name}
                  </h2>
                </div>
                <div className="text-right text-[10.5px] font-mono-tabular text-slate-300">
                  <div>
                    4-Col Grid ({snapMode === 'half' ? '½ Half-Snap' : '1× Full-Snap'}) ·{' '}
                    {letterPages.length}{' '}
                    {letterPages.length === 1 ? 'Page' : 'Pages'}
                  </div>
                  <div>Updated {activeSheet.updatedAt}</div>
                </div>
              </div>

              {/* 2D Snap-and-Play Fixed-Track Board */}
              <div className="p-4">
                <div className="no-print mb-3 px-3 py-2 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2">
                  <span className="leading-snug">
                    2D Snap-and-Play Board: drag grip handles to place anywhere (sizes stay locked), drag corners to resize in{' '}
                    <strong>{snapMode === 'half' ? '½-cell' : 'full-cell'}</strong> steps.
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {/* Half-Snap / Full-Snap Resolution Toggle */}
                    <div
                      role="group"
                      aria-label="Grid snap precision"
                      data-testid="snap-mode-toggle"
                      className="inline-flex items-center rounded-md border border-amber-300 bg-white p-0.5"
                    >
                      <button
                        type="button"
                        data-testid="snap-mode-half-btn"
                        aria-pressed={snapMode === 'half'}
                        onClick={() => setSnapMode('half')}
                        className={`min-h-[26px] inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                          snapMode === 'half'
                            ? 'bg-slate-900 text-[#E8B95C]'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <Grid2x2 className="w-3 h-3" />
                        ½ Half-Snap
                      </button>
                      <button
                        type="button"
                        data-testid="snap-mode-full-btn"
                        aria-pressed={snapMode === 'full'}
                        onClick={() => setSnapMode('full')}
                        className={`min-h-[26px] inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                          snapMode === 'full'
                            ? 'bg-slate-900 text-[#E8B95C]'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        1× Full-Snap
                      </button>
                    </div>

                    {baseBlockLayout.hasGaps && (
                      <button
                        type="button"
                        data-testid="pack-sheet-blocks-btn"
                        onClick={handlePackSheetBlocks}
                        className="min-h-[28px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border border-[#D99A32] bg-[#D99A32] text-[#111014] text-[11px] font-semibold hover:bg-[#E8B95C] transition-colors whitespace-nowrap"
                      >
                        <LayoutGrid className="w-3 h-3" />
                        Auto-Pack Blocks
                      </button>
                    )}
                  </div>
                </div>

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
                    data-snap-mode={snapMode}
                    className="relative grid grid-cols-8 auto-rows-[48px] gap-2"
                  >
                    {/* Subtle US-Letter Page Break Guides every 8 full rows (16 half-rows) */}
                    {Array.from(
                      {
                        length: Math.max(
                          0,
                          Math.ceil(liveTotalBlockRows / LETTER_ROWS_PER_PAGE) - 1
                        ),
                      },
                      (_, idx) => {
                        const breakTopPx =
                          (idx + 1) * LETTER_HALF_ROWS_PER_PAGE * LETTER_HALF_ROW_STEP_PX -
                          GRID_GAP_PX / 2;
                        return (
                          <div
                            key={`page-break-${idx + 1}`}
                            aria-hidden="true"
                            data-testid="letter-page-break-guide"
                            style={{ top: `${breakTopPx}px` }}
                            className="no-print pointer-events-none absolute left-0 right-0 z-30 flex items-center gap-2 -translate-y-1/2"
                          >
                            <div className="flex-1 border-t-2 border-dashed border-amber-500/60" />
                            <span className="px-2 py-0.5 rounded bg-amber-100 border border-amber-400/70 text-[9.5px] font-mono-tabular font-bold text-amber-900 shadow-xs">
                              Page {idx + 1} / Page {idx + 2} (8.5&quot; × 11&quot;)
                            </span>
                            <div className="flex-1 border-t-2 border-dashed border-amber-500/60" />
                          </div>
                        );
                      }
                    )}

                    {/* Live 8-sub-column Half-Snap / Full-Snap drop-slot guides when dragging a sheet block */}
                    {blockSnapDrag &&
                      (() => {
                        const trackStep = snapMode === 'half' ? 1 : 2;
                        const maxRowTracks = Math.min(
                          MAX_SHEET_BLOCK_ROWS * 2,
                          Math.max(blockGuideRows * 2, LETTER_HALF_ROWS_PER_PAGE)
                        );
                        const targetCStart = startToHalfTrack(
                          blockSnapDrag.previewColStart
                        );
                        const targetCSpan = spanToHalfTracks(blockSnapDrag.colSpan);
                        const targetRStart = startToHalfTrack(
                          blockSnapDrag.previewRowStart
                        );
                        const targetRSpan = spanToHalfTracks(blockSnapDrag.rowSpan);
                        const guideCells: React.ReactNode[] = [];
                        for (let rt = 1; rt <= maxRowTracks; rt += trackStep) {
                          for (let ct = 1; ct <= 8; ct += trackStep) {
                            const isActiveTarget =
                              ct >= targetCStart &&
                              ct < targetCStart + targetCSpan &&
                              rt >= targetRStart &&
                              rt < targetRStart + targetRSpan;
                            const isFullCellBoundary = ct % 2 === 1 && rt % 2 === 1;
                            guideCells.push(
                              <div
                                key={`blk-guide-${rt}-${ct}`}
                                aria-hidden="true"
                                data-testid="block-snap-guide-cell"
                                data-guide-active={isActiveTarget ? 'true' : 'false'}
                                className={`no-print pointer-events-none rounded transition-colors z-0 ${
                                  TRACK_COL_START_CLASSES[ct] ?? 'col-start-1'
                                } ${trackStep === 1 ? 'col-span-1' : 'col-span-2'} ${
                                  TRACK_ROW_START_CLASSES[rt] ?? 'row-start-1'
                                } ${trackStep === 1 ? 'row-span-1' : 'row-span-2'} ${
                                  isActiveTarget
                                    ? 'border-2 border-dashed border-[#D99A32] bg-[#D99A32]/20'
                                    : isFullCellBoundary
                                      ? 'border border-dashed border-slate-400/70 bg-slate-100/55'
                                      : 'border border-dotted border-slate-300/65 bg-slate-50/40'
                                }`}
                              />
                            );
                          }
                        }
                        return guideCells;
                      })()}

                    {activeSheet.blocks.map((block, index) => {
                      const placement = liveBlockPlacements[block.id] ?? {
                        id: block.id,
                        colStart: 1 as GridColStart,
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
                      const liveColStart = clampColStartForSpan(
                        placement.colStart,
                        liveColSpan,
                        4,
                        'half'
                      );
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
                          className={`relative flex flex-col min-w-0 min-h-0 h-full bg-white border-2 rounded-lg overflow-hidden transition-shadow ${getBlockTrackClasses(
                            liveColStart,
                            liveColSpan,
                            liveRowStart,
                            liveRowSpan
                          )} ${
                            isSnappingThis
                              ? 'border-[#D99A32] ring-2 ring-[#D99A32]/50 shadow-2xl z-20'
                              : isResizingThis
                                ? 'border-[#D99A32] ring-2 ring-[#D99A32]/35 shadow-lg z-20'
                                : 'border-slate-800/80 z-10'
                          }`}
                        >
                          {/* Live 2D Snap Slot Indicator */}
                          {isSnappingThis && (
                            <div
                              data-testid="block-snap-live-badge"
                              className="no-print pointer-events-none absolute top-9 right-2 z-30 px-2 py-0.5 rounded bg-[#D99A32] text-[#111014] font-mono-tabular text-[11px] font-bold shadow-md"
                            >
                              Snap C{liveColStart}·R{liveRowStart} · {sizeLabel}
                            </div>
                          )}

                          {/* Widget Block Header */}
                          <div className="shrink-0 px-2 py-1 bg-slate-900 text-white border-b border-slate-800 flex items-center justify-between gap-1">
                            <div className="flex items-center gap-1 min-w-0 flex-1">
                              <button
                                type="button"
                                data-testid={`block-drag-handle-${block.id}`}
                                aria-label={`Drag ${block.title} block to snap anywhere on sheet`}
                                title="Drag to snap this block into any half-grid or full-grid slot"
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
                                className="no-print touch-none cursor-grab active:cursor-grabbing w-6 h-6 -ml-0.5 inline-flex items-center justify-center rounded text-slate-300 hover:text-[#E8B95C] hover:bg-slate-800 shrink-0 focus:outline-none focus:ring-1 focus:ring-[#D99A32]"
                              >
                                <GripVertical
                                  aria-hidden="true"
                                  className="w-3.5 h-3.5"
                                />
                              </button>
                              <input
                                type="text"
                                aria-label={`Block title for ${block.title}`}
                                value={block.title}
                                onChange={(e) =>
                                  handleUpdateBlock(block.id, {
                                    title: e.target.value,
                                  })
                                }
                                className="w-full min-w-0 bg-transparent font-display text-xs font-semibold text-white focus:outline-none focus:ring-1 focus:ring-[#D99A32] rounded px-1 -ml-0.5"
                              />
                            </div>

                            <div className="no-print flex items-center gap-0.5 shrink-0">
                              <select
                                aria-label={`Widget size for ${block.title}`}
                                data-testid={`size-select-${block.type}`}
                                value={`${block.colSpan}x${block.rowSpan}`}
                                onChange={(e) => {
                                  const [c, r] = e.target.value
                                    .split('x')
                                    .map((n) => Number.parseFloat(n));
                                  handleSetBlockSize(
                                    block.id,
                                    (c || 2) as GridSpan,
                                    (r || 2) as GridSpan
                                  );
                                }}
                                title="Pick locked widget size (Columns × Rows, supports ½-snaps)"
                                className="h-6 px-1 rounded bg-[#2F2A37] border border-[#363140] text-[10.5px] font-mono-tabular font-semibold text-[#E8B95C] focus:outline-none focus:border-[#D99A32]"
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
                                className="w-6 h-6 inline-flex items-center justify-center rounded border border-slate-700 text-slate-200 hover:bg-slate-800 disabled:opacity-35"
                                title="Move block earlier"
                              >
                                <ArrowUp className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                aria-label={`Move ${block.title} down`}
                                disabled={index === activeSheet.blocks.length - 1}
                                onClick={() => handleMoveBlock(index, index + 1)}
                                className="w-6 h-6 inline-flex items-center justify-center rounded border border-slate-700 text-slate-200 hover:bg-slate-800 disabled:opacity-35"
                                title="Move block later"
                              >
                                <ArrowDown className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                aria-label={`Remove ${block.title} block`}
                                onClick={() => handleRemoveBlock(block.id)}
                                className="w-6 h-6 inline-flex items-center justify-center rounded border border-slate-700 text-rose-300 hover:bg-rose-950/60"
                                title="Remove block"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          {/* Widget Block Body (Modular Bubbles — scrolls inside locked block height) */}
                          <div className="flex-1 min-h-0 overflow-y-auto p-2">
                            <CustomSheetBlockBody
                              block={block}
                              system={activeSheet.system}
                              characterClass={activeClass}
                              viewMode="edit"
                              snapMode={snapMode}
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
                            title="Drag corner to resize block (supports ½-snaps)"
                            onPointerDown={(e) =>
                              handleResizePointerDown(e, block)
                            }
                            onPointerMove={handleResizePointerMove}
                            onPointerUp={handleResizePointerUp}
                            onPointerCancel={handleResizePointerUp}
                            className="no-print touch-none cursor-nwse-resize absolute bottom-0 right-0 w-8 h-8 flex items-end justify-end p-1 text-slate-500 hover:text-[#D99A32] focus:outline-none"
                          >
                            <span
                              aria-hidden="true"
                              className="w-3.5 h-3.5 border-r-[3px] border-b-[3px] border-current rounded-br-[3px] flex items-center justify-center"
                            >
                              <Maximize2 className="w-2.5 h-2.5 opacity-60 rotate-90" />
                            </span>
                          </button>
                        </section>
                      );
                    })}
                  </div>
                )}
              </div>
            </article>
          </div>
        )}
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
