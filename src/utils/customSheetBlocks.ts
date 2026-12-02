import {
  formatSpellLevelTitle,
  getDefaultClassForEdition,
  getMaxSpellLevelForEdition,
} from '../data/classSpellLists';
import type { GameSystem } from '../types/ttrpg';

export type SheetBlockType =
  | 'identity'
  | 'abilities'
  | 'vitals'
  | 'saves'
  | 'skills'
  | 'attacks'
  | 'spells'
  | 'spell-level'
  | 'features'
  | 'inventory'
  | 'currency'
  | 'conditions'
  | 'proficiencies'
  | 'notes'
  | 'custom';

export type SheetBlockWidth = 'half' | 'full';
export type GridSpan = 1 | 2 | 3 | 4;
export type BubbleRowSpan = 1 | 2;

export interface WidgetSizePreset {
  label: string;
  colSpan: GridSpan;
  rowSpan: GridSpan;
}

export interface BubbleSizePreset {
  label: string;
  colSpan: GridSpan;
  rowSpan: BubbleRowSpan;
}

/**
 * Phone home-screen inspired widget sizes on a 4-column sheet grid.
 */
export const WIDGET_SIZE_PRESETS: WidgetSizePreset[] = [
  { label: '1×1', colSpan: 1, rowSpan: 1 },
  { label: '2×1', colSpan: 2, rowSpan: 1 },
  { label: '4×1', colSpan: 4, rowSpan: 1 },
  { label: '2×2', colSpan: 2, rowSpan: 2 },
  { label: '3×2', colSpan: 3, rowSpan: 2 },
  { label: '4×2', colSpan: 4, rowSpan: 2 },
  { label: '2×3', colSpan: 2, rowSpan: 3 },
  { label: '2×4', colSpan: 2, rowSpan: 4 },
  { label: '4×3', colSpan: 4, rowSpan: 3 },
  { label: '4×4', colSpan: 4, rowSpan: 4 },
];

/**
 * Modular bubble sizes on the internal 4-column grid inside every sheet block.
 */
export const BUBBLE_SIZE_PRESETS: BubbleSizePreset[] = [
  { label: '1×1', colSpan: 1, rowSpan: 1 },
  { label: '2×1', colSpan: 2, rowSpan: 1 },
  { label: '3×1', colSpan: 3, rowSpan: 1 },
  { label: '4×1', colSpan: 4, rowSpan: 1 },
  { label: '2×2', colSpan: 2, rowSpan: 2 },
  { label: '4×2', colSpan: 4, rowSpan: 2 },
];

export const CURRENCY_WRITEIN_BUBBLE_ID = '__currency_writein__';

export interface SheetStatRow {
  id: string;
  label: string;
  value: string;
  meta?: string;
  /** Modular bubble width inside the block's 4-column grid (1..4) */
  colSpan?: GridSpan;
  /** Modular bubble height inside the block's grid (1..2) */
  rowSpan?: BubbleRowSpan;
  /** Explicit 1-indexed Snap-and-Play column start (1..4) */
  colStart?: GridSpan;
  /** Explicit 1-indexed Snap-and-Play row start (1..24) */
  rowStart?: number;
}

export interface CustomSheetSpellItem {
  id: string;
  name: string;
  baseLevel: number;
  school: string;
  castingTime: string;
  range: string;
  areaType?: string;
  areaSizeFt?: number;
  saveType?: string;
  damageDice?: string;
  damageType?: string;
  healingDice?: string;
  scalingDicePerLevel?: string;
  concentration?: boolean;
  sustained?: boolean;
  ritual?: boolean;
  sourceBook?: string;
  description: string;
  colSpan?: GridSpan;
  rowSpan?: BubbleRowSpan;
  colStart?: GridSpan;
  rowStart?: number;
}

export interface CustomSheetBlock {
  id: string;
  type: SheetBlockType;
  title: string;
  /** Legacy width flag kept synced for backward compatibility */
  width: SheetBlockWidth;
  /** Home-screen widget width in grid columns (1..4) */
  colSpan: GridSpan;
  /** Home-screen widget height in grid rows (1..4) */
  rowSpan: GridSpan;
  /** Explicit 1-indexed Snap-and-Play column start (1..4) */
  colStart?: GridSpan;
  /** Explicit 1-indexed Snap-and-Play row start (1..48) */
  rowStart?: number;
  rows: SheetStatRow[];
  notesText?: string;
  /** Editable heading for notes / currency write-in bubble */
  notesTitle?: string;
  /** Modular bubble size & snap position for Currency write-in bubble */
  notesColSpan?: GridSpan;
  notesRowSpan?: BubbleRowSpan;
  notesColStart?: GridSpan;
  notesRowStart?: number;
  /** Dedicated single-level spell block properties */
  spellLevel?: number;
  spellSlotsTotal?: string;
  spells?: CustomSheetSpellItem[];
}

export interface CustomCharacterSheetTemplate {
  id: string;
  name: string;
  system: GameSystem;
  characterClass?: string;
  author: string;
  updatedAt: string;
  blocks: CustomSheetBlock[];
}

export interface SheetBlockCatalogItem {
  type: SheetBlockType;
  title: string;
  description: string;
  defaultWidth: SheetBlockWidth;
  defaultColSpan: GridSpan;
  defaultRowSpan: GridSpan;
}

export const SHEET_BLOCK_CATALOG: SheetBlockCatalogItem[] = [
  {
    type: 'identity',
    title: 'Identity & Biography',
    description: 'Name, ancestry/species, class, level, background, and alignment.',
    defaultWidth: 'full',
    defaultColSpan: 4,
    defaultRowSpan: 2,
  },
  {
    type: 'abilities',
    title: 'Ability Scores & Modifiers',
    description: 'STR, DEX, CON, INT, WIS, CHA modular bubbles with automatic modifiers.',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 2,
  },
  {
    type: 'vitals',
    title: 'Combat Vitals',
    description: 'Armor Class, Hit Points, Temp HP, Initiative, Speed, and Hero Points.',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 2,
  },
  {
    type: 'saves',
    title: 'Saving Throws',
    description: 'Edition-matched saves (Fort/Ref/Will or 6-Ability Saves).',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 2,
  },
  {
    type: 'skills',
    title: 'Skills & Proficiencies',
    description: 'Key skills, proficiency ranks, and total modifiers.',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 3,
  },
  {
    type: 'attacks',
    title: 'Attacks & Weapons',
    description: 'Weapon attacks, hit bonuses, damage dice, and properties/masteries.',
    defaultWidth: 'full',
    defaultColSpan: 4,
    defaultRowSpan: 2,
  },
  {
    type: 'spell-level',
    title: 'Spell Level Block',
    description:
      'Holds 1 spell level at a time (0-Level/Cantrips, 1st-Level, 2nd-Level...) with class-filtered spells or blank print lines.',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 3,
  },
  {
    type: 'spells',
    title: 'Spellcasting Stats',
    description: 'Spell Save DC, spell attack bonus, casting ability, and focus.',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 2,
  },
  {
    type: 'features',
    title: 'Features, Feats & Traits',
    description: 'Class features, ancestry abilities, feats, and homebrew traits.',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 2,
  },
  {
    type: 'inventory',
    title: 'Equipment & Inventory',
    description: 'Carried gear, adventuring packs, weight/bulk, and attuned items.',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 2,
  },
  {
    type: 'currency',
    title: 'Currency & Coins',
    description: 'Fixed coin denominations (PP, GP, EP, SP, CP) with an open write-in space beside them.',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 2,
  },
  {
    type: 'conditions',
    title: 'Conditions & Defenses',
    description: 'Active conditions, resistances, immunities, and status counters.',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 2,
  },
  {
    type: 'proficiencies',
    title: 'Proficiencies & Languages',
    description: 'Armor training, weapon groups, tools, and spoken languages.',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 2,
  },
  {
    type: 'notes',
    title: 'Campaign Notes & Backstory',
    description: 'Freeform session journal, NPCs, ideals, bonds, and flaws.',
    defaultWidth: 'full',
    defaultColSpan: 4,
    defaultRowSpan: 2,
  },
  {
    type: 'custom',
    title: 'Custom Block',
    description: 'Create any custom stat block (Companion, Bastion, Sanity, Reputation, etc.).',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 2,
  },
];

export type CustomSheetPreset = 'full' | 'combat' | 'caster' | 'blank';

export function clampGridSpan(value: number): GridSpan {
  const rounded = Math.round(value);
  if (rounded <= 1) return 1;
  if (rounded === 2) return 2;
  if (rounded === 3) return 3;
  return 4;
}

export function clampBubbleRowSpan(value: number): BubbleRowSpan {
  return Math.round(value) >= 2 ? 2 : 1;
}

export function clampRowStart(value: number, maxRow = 24): number {
  const rounded = Math.round(value);
  if (!Number.isFinite(rounded) || rounded < 1) return 1;
  return Math.min(maxRow, rounded);
}

export function clampColStartForSpan(
  colStart: number,
  colSpan: GridSpan,
  totalCols = 4
): GridSpan {
  const maxStart = Math.max(1, totalCols - colSpan + 1);
  const rounded = Math.round(colStart);
  if (!Number.isFinite(rounded) || rounded < 1) return 1;
  return clampGridSpan(Math.min(maxStart, rounded));
}

export interface SnapBoardItem {
  id: string;
  colSpan: GridSpan;
  rowSpan: BubbleRowSpan;
  colStart?: GridSpan;
  rowStart?: number;
}

export interface ResolvedSnapPlacement {
  id: string;
  colStart: GridSpan;
  rowStart: number;
  colSpan: GridSpan;
  rowSpan: BubbleRowSpan;
}

export interface ResolvedBubbleGridLayout {
  placements: Record<string, ResolvedSnapPlacement>;
  ordered: ResolvedSnapPlacement[];
  totalRows: number;
  hasGaps: boolean;
}

function rectsOverlap(
  a: { colStart: number; rowStart: number; colSpan: number; rowSpan: number },
  b: { colStart: number; rowStart: number; colSpan: number; rowSpan: number }
): boolean {
  const aColEnd = a.colStart + a.colSpan - 1;
  const aRowEnd = a.rowStart + a.rowSpan - 1;
  const bColEnd = b.colStart + b.colSpan - 1;
  const bRowEnd = b.rowStart + b.rowSpan - 1;
  return !(
    aColEnd < b.colStart ||
    bColEnd < a.colStart ||
    aRowEnd < b.rowStart ||
    bRowEnd < a.rowStart
  );
}

function canFitCells(
  occupied: Set<string>,
  colStart: number,
  rowStart: number,
  colSpan: number,
  rowSpan: number,
  totalCols = 4
): boolean {
  if (colStart < 1 || rowStart < 1 || colStart + colSpan - 1 > totalCols) {
    return false;
  }
  for (let r = rowStart; r < rowStart + rowSpan; r++) {
    for (let c = colStart; c < colStart + colSpan; c++) {
      if (occupied.has(`${c},${r}`)) return false;
    }
  }
  return true;
}

function markOccupiedCells(
  occupied: Set<string>,
  colStart: number,
  rowStart: number,
  colSpan: number,
  rowSpan: number
): void {
  for (let r = rowStart; r < rowStart + rowSpan; r++) {
    for (let c = colStart; c < colStart + colSpan; c++) {
      occupied.add(`${c},${r}`);
    }
  }
}

function findFirstOpenGridSlot(
  occupied: Set<string>,
  colSpan: GridSpan,
  rowSpan: number,
  totalCols = 4,
  startRow = 1,
  maxRow = 24
): { colStart: GridSpan; rowStart: number } {
  const maxStartCol = Math.max(1, totalCols - colSpan + 1);
  for (let r = Math.max(1, startRow); r <= maxRow; r++) {
    for (let c = 1; c <= maxStartCol; c++) {
      if (canFitCells(occupied, c, r, colSpan, rowSpan, totalCols)) {
        return { colStart: clampGridSpan(c), rowStart: r };
      }
    }
  }
  return { colStart: 1, rowStart: maxRow };
}

export const MAX_SHEET_BLOCK_ROWS = 48;

export interface BlockSnapBoardItem {
  id: string;
  colSpan: GridSpan;
  rowSpan: GridSpan;
  colStart?: GridSpan;
  rowStart?: number;
}

export interface ResolvedBlockSnapPlacement {
  id: string;
  colStart: GridSpan;
  rowStart: number;
  colSpan: GridSpan;
  rowSpan: GridSpan;
}

export interface ResolvedSheetBlockGridLayout {
  placements: Record<string, ResolvedBlockSnapPlacement>;
  ordered: ResolvedBlockSnapPlacement[];
  totalRows: number;
  hasGaps: boolean;
}

/**
 * Resolves a collision-free 2D snap-and-play layout for outer sheet blocks on a 4-column board.
 * Preserves explicit (colStart, rowStart) slots and auto-packs unplaced blocks.
 */
export function resolveSheetBlockGridLayout(
  items: BlockSnapBoardItem[],
  totalCols = 4
): ResolvedSheetBlockGridLayout {
  const occupied = new Set<string>();
  const placements: Record<string, ResolvedBlockSnapPlacement> = {};
  const deferred: BlockSnapBoardItem[] = [];

  for (const item of items) {
    const colSpan = clampGridSpan(item.colSpan);
    const rowSpan = clampGridSpan(item.rowSpan);
    if (typeof item.colStart === 'number' && typeof item.rowStart === 'number') {
      const colStart = clampColStartForSpan(item.colStart, colSpan, totalCols);
      const rowStart = clampRowStart(item.rowStart, MAX_SHEET_BLOCK_ROWS);
      if (canFitCells(occupied, colStart, rowStart, colSpan, rowSpan, totalCols)) {
        markOccupiedCells(occupied, colStart, rowStart, colSpan, rowSpan);
        placements[item.id] = { id: item.id, colStart, rowStart, colSpan, rowSpan };
        continue;
      }
    }
    deferred.push({ ...item, colSpan, rowSpan });
  }

  for (const item of deferred) {
    const slot = findFirstOpenGridSlot(
      occupied,
      item.colSpan,
      item.rowSpan,
      totalCols,
      1,
      MAX_SHEET_BLOCK_ROWS
    );
    markOccupiedCells(occupied, slot.colStart, slot.rowStart, item.colSpan, item.rowSpan);
    placements[item.id] = {
      id: item.id,
      colStart: slot.colStart,
      rowStart: slot.rowStart,
      colSpan: item.colSpan,
      rowSpan: item.rowSpan,
    };
  }

  const ordered = Object.values(placements).sort((a, b) =>
    a.rowStart !== b.rowStart ? a.rowStart - b.rowStart : a.colStart - b.colStart
  );
  const totalRows = ordered.reduce(
    (max, p) => Math.max(max, p.rowStart + p.rowSpan - 1),
    1
  );

  const compactOccupied = new Set<string>();
  let hasGaps = false;
  for (const p of ordered) {
    const best = findFirstOpenGridSlot(
      compactOccupied,
      p.colSpan,
      p.rowSpan,
      totalCols,
      1,
      MAX_SHEET_BLOCK_ROWS
    );
    markOccupiedCells(compactOccupied, best.colStart, best.rowStart, p.colSpan, p.rowSpan);
    if (
      best.rowStart < p.rowStart ||
      (best.rowStart === p.rowStart && best.colStart < p.colStart)
    ) {
      hasGaps = true;
    }
  }

  return { placements, ordered, totalRows, hasGaps };
}

/**
 * Maps a pointer drag over the 4-column printable sheet grid to the nearest valid block snap slot.
 */
export function computeBlockSnapTargetCell(params: {
  pointerX: number;
  pointerY: number;
  gridLeft: number;
  gridTop: number;
  gridWidth: number;
  colSpan: GridSpan;
  rowSpan: GridSpan;
  rowUnitPx: number;
  gapPx: number;
  maxRows: number;
  grabOffsetX?: number;
  grabOffsetY?: number;
  totalCols?: number;
}): { colStart: GridSpan; rowStart: number } {
  const totalCols = params.totalCols ?? 4;
  const safeGridWidth = Math.max(160, params.gridWidth);
  const colStep = (safeGridWidth + params.gapPx) / totalCols;
  const rowStep = Math.max(60, params.rowUnitPx + params.gapPx);
  const relX = params.pointerX - params.gridLeft - (params.grabOffsetX ?? 0);
  const relY = params.pointerY - params.gridTop - (params.grabOffsetY ?? 0);
  const rawCol = Math.round(relX / colStep) + 1;
  const rawRow = Math.round(relY / rowStep) + 1;
  return {
    colStart: clampColStartForSpan(rawCol, params.colSpan, totalCols),
    rowStart: clampRowStart(
      rawRow,
      Math.min(MAX_SHEET_BLOCK_ROWS, Math.max(1, params.maxRows + 1))
    ),
  };
}

/**
 * Snaps a dragged sheet block into (targetColStart, targetRowStart) on the 4-column printable board.
 * Smart-swaps when dropping onto a single compatible neighbor, or smoothly reflows colliding blocks.
 */
export function snapSheetBlockToCell(
  items: BlockSnapBoardItem[],
  draggedId: string,
  targetColStart: number,
  targetRowStart: number,
  totalCols = 4
): Record<string, ResolvedBlockSnapPlacement> {
  const current = resolveSheetBlockGridLayout(items, totalCols);
  const orig = current.placements[draggedId];
  if (!orig) return current.placements;

  const targetCol = clampColStartForSpan(targetColStart, orig.colSpan, totalCols);
  const targetRow = clampRowStart(targetRowStart, MAX_SHEET_BLOCK_ROWS);
  if (targetCol === orig.colStart && targetRow === orig.rowStart) {
    return current.placements;
  }

  const nextDragged: ResolvedBlockSnapPlacement = {
    ...orig,
    colStart: targetCol,
    rowStart: targetRow,
  };

  const others = current.ordered.filter((p) => p.id !== draggedId);
  const colliding = others.filter((p) => rectsOverlap(nextDragged, p));
  const nonColliding = others.filter((p) => !rectsOverlap(nextDragged, p));

  const occupied = new Set<string>();
  const nextPlacements: Record<string, ResolvedBlockSnapPlacement> = {
    [draggedId]: nextDragged,
  };
  markOccupiedCells(
    occupied,
    nextDragged.colStart,
    nextDragged.rowStart,
    nextDragged.colSpan,
    nextDragged.rowSpan
  );

  for (const p of nonColliding) {
    markOccupiedCells(occupied, p.colStart, p.rowStart, p.colSpan, p.rowSpan);
    nextPlacements[p.id] = { ...p };
  }

  if (colliding.length === 1) {
    const neighbor = colliding[0];
    const swapCol = clampColStartForSpan(orig.colStart, neighbor.colSpan, totalCols);
    const swapRow = orig.rowStart;
    if (
      canFitCells(occupied, swapCol, swapRow, neighbor.colSpan, neighbor.rowSpan, totalCols)
    ) {
      markOccupiedCells(occupied, swapCol, swapRow, neighbor.colSpan, neighbor.rowSpan);
      nextPlacements[neighbor.id] = {
        ...neighbor,
        colStart: swapCol,
        rowStart: swapRow,
      };
      return nextPlacements;
    }
  }

  for (const neighbor of colliding) {
    const slot = findFirstOpenGridSlot(
      occupied,
      neighbor.colSpan,
      neighbor.rowSpan,
      totalCols,
      1,
      MAX_SHEET_BLOCK_ROWS
    );
    markOccupiedCells(occupied, slot.colStart, slot.rowStart, neighbor.colSpan, neighbor.rowSpan);
    nextPlacements[neighbor.id] = {
      ...neighbor,
      colStart: slot.colStart,
      rowStart: slot.rowStart,
    };
  }

  return nextPlacements;
}

/**
 * Compacts all sheet blocks to remove empty snap-slot gaps while preserving visual reading order.
 */
export function packSheetBlocksCompact(
  items: BlockSnapBoardItem[],
  totalCols = 4
): Record<string, ResolvedBlockSnapPlacement> {
  const current = resolveSheetBlockGridLayout(items, totalCols);
  const occupied = new Set<string>();
  const packed: Record<string, ResolvedBlockSnapPlacement> = {};
  for (const p of current.ordered) {
    const slot = findFirstOpenGridSlot(
      occupied,
      p.colSpan,
      p.rowSpan,
      totalCols,
      1,
      MAX_SHEET_BLOCK_ROWS
    );
    markOccupiedCells(occupied, slot.colStart, slot.rowStart, p.colSpan, p.rowSpan);
    packed[p.id] = {
      ...p,
      colStart: slot.colStart,
      rowStart: slot.rowStart,
    };
  }
  return packed;
}

/**
 * Resolves a collision-free 2D snap-and-play layout on a 4-column grid.
 * Preserves explicit (colStart, rowStart) slots and auto-packs unplaced bubbles.
 */
export function resolveBubbleGridLayout(
  items: SnapBoardItem[],
  totalCols = 4
): ResolvedBubbleGridLayout {
  const occupied = new Set<string>();
  const placements: Record<string, ResolvedSnapPlacement> = {};
  const deferred: SnapBoardItem[] = [];

  // Pass 1: honor explicitly placed items that do not overlap
  for (const item of items) {
    const colSpan = clampGridSpan(item.colSpan);
    const rowSpan = clampBubbleRowSpan(item.rowSpan);
    if (typeof item.colStart === 'number' && typeof item.rowStart === 'number') {
      const colStart = clampColStartForSpan(item.colStart, colSpan, totalCols);
      const rowStart = clampRowStart(item.rowStart);
      if (canFitCells(occupied, colStart, rowStart, colSpan, rowSpan, totalCols)) {
        markOccupiedCells(occupied, colStart, rowStart, colSpan, rowSpan);
        placements[item.id] = { id: item.id, colStart, rowStart, colSpan, rowSpan };
        continue;
      }
    }
    deferred.push({ ...item, colSpan, rowSpan });
  }

  // Pass 2: auto-place unplaced or colliding items in first free slot
  for (const item of deferred) {
    const slot = findFirstOpenGridSlot(
      occupied,
      item.colSpan,
      item.rowSpan,
      totalCols,
      1
    );
    markOccupiedCells(occupied, slot.colStart, slot.rowStart, item.colSpan, item.rowSpan);
    placements[item.id] = {
      id: item.id,
      colStart: slot.colStart,
      rowStart: slot.rowStart,
      colSpan: item.colSpan,
      rowSpan: item.rowSpan,
    };
  }

  const ordered = Object.values(placements).sort((a, b) =>
    a.rowStart !== b.rowStart ? a.rowStart - b.rowStart : a.colStart - b.colStart
  );
  const totalRows = ordered.reduce(
    (max, p) => Math.max(max, p.rowStart + p.rowSpan - 1),
    1
  );

  // Determine whether any bubble could shift earlier if compacted
  const compactOccupied = new Set<string>();
  let hasGaps = false;
  for (const p of ordered) {
    const best = findFirstOpenGridSlot(
      compactOccupied,
      p.colSpan,
      p.rowSpan,
      totalCols,
      1
    );
    markOccupiedCells(compactOccupied, best.colStart, best.rowStart, p.colSpan, p.rowSpan);
    if (best.rowStart < p.rowStart || (best.rowStart === p.rowStart && best.colStart < p.colStart)) {
      hasGaps = true;
    }
  }

  return { placements, ordered, totalRows, hasGaps };
}

/**
 * Maps a pointer drag position over the internal 4-column snap board to the nearest valid grid cell.
 */
export function computeSnapTargetCell(params: {
  pointerX: number;
  pointerY: number;
  gridLeft: number;
  gridTop: number;
  gridWidth: number;
  colSpan: GridSpan;
  rowSpan: BubbleRowSpan;
  rowUnitPx: number;
  gapPx: number;
  maxRows: number;
  grabOffsetX?: number;
  grabOffsetY?: number;
  totalCols?: number;
}): { colStart: GridSpan; rowStart: number } {
  const totalCols = params.totalCols ?? 4;
  const safeGridWidth = Math.max(120, params.gridWidth);
  const colStep = (safeGridWidth + params.gapPx) / totalCols;
  const rowStep = Math.max(40, params.rowUnitPx + params.gapPx);
  const relX = params.pointerX - params.gridLeft - (params.grabOffsetX ?? 0);
  const relY = params.pointerY - params.gridTop - (params.grabOffsetY ?? 0);
  const rawCol = Math.round(relX / colStep) + 1;
  const rawRow = Math.round(relY / rowStep) + 1;
  return {
    colStart: clampColStartForSpan(rawCol, params.colSpan, totalCols),
    rowStart: clampRowStart(rawRow, Math.min(24, Math.max(1, params.maxRows + 1))),
  };
}

/**
 * Snaps a dragged bubble directly into (targetColStart, targetRowStart) on the 4-column snap board.
 * Performs an instant swap when landing on a single compatible neighbor, or smoothly reflows
 * colliding neighbors while keeping all unaffected bubbles pinned where the user placed them.
 */
export function snapBubbleToCell(
  items: SnapBoardItem[],
  draggedId: string,
  targetColStart: number,
  targetRowStart: number,
  totalCols = 4
): Record<string, ResolvedSnapPlacement> {
  const current = resolveBubbleGridLayout(items, totalCols);
  const orig = current.placements[draggedId];
  if (!orig) return current.placements;

  const targetCol = clampColStartForSpan(targetColStart, orig.colSpan, totalCols);
  const targetRow = clampRowStart(targetRowStart, 24);
  if (targetCol === orig.colStart && targetRow === orig.rowStart) {
    return current.placements;
  }

  const nextDragged: ResolvedSnapPlacement = {
    ...orig,
    colStart: targetCol,
    rowStart: targetRow,
  };

  const others = current.ordered.filter((p) => p.id !== draggedId);
  const colliding = others.filter((p) => rectsOverlap(nextDragged, p));
  const nonColliding = others.filter((p) => !rectsOverlap(nextDragged, p));

  const occupied = new Set<string>();
  const nextPlacements: Record<string, ResolvedSnapPlacement> = {
    [draggedId]: nextDragged,
  };
  markOccupiedCells(
    occupied,
    nextDragged.colStart,
    nextDragged.rowStart,
    nextDragged.colSpan,
    nextDragged.rowSpan
  );

  for (const p of nonColliding) {
    markOccupiedCells(occupied, p.colStart, p.rowStart, p.colSpan, p.rowSpan);
    nextPlacements[p.id] = { ...p };
  }

  // Smart swap when dropping directly onto a single neighbor that fits in the dragged bubble's original spot
  if (colliding.length === 1) {
    const neighbor = colliding[0];
    const swapCol = clampColStartForSpan(orig.colStart, neighbor.colSpan, totalCols);
    const swapRow = orig.rowStart;
    if (
      canFitCells(occupied, swapCol, swapRow, neighbor.colSpan, neighbor.rowSpan, totalCols)
    ) {
      markOccupiedCells(occupied, swapCol, swapRow, neighbor.colSpan, neighbor.rowSpan);
      nextPlacements[neighbor.id] = {
        ...neighbor,
        colStart: swapCol,
        rowStart: swapRow,
      };
      return nextPlacements;
    }
  }

  // General reflow: move colliding neighbors to the closest open grid slots
  for (const neighbor of colliding) {
    const slot = findFirstOpenGridSlot(
      occupied,
      neighbor.colSpan,
      neighbor.rowSpan,
      totalCols,
      1
    );
    markOccupiedCells(occupied, slot.colStart, slot.rowStart, neighbor.colSpan, neighbor.rowSpan);
    nextPlacements[neighbor.id] = {
      ...neighbor,
      colStart: slot.colStart,
      rowStart: slot.rowStart,
    };
  }

  return nextPlacements;
}

/**
 * Compacts all bubbles on a snap board to remove empty whitespace gaps while preserving reading order.
 */
export function packBubblesCompact(
  items: SnapBoardItem[],
  totalCols = 4
): Record<string, ResolvedSnapPlacement> {
  const current = resolveBubbleGridLayout(items, totalCols);
  const occupied = new Set<string>();
  const packed: Record<string, ResolvedSnapPlacement> = {};
  for (const p of current.ordered) {
    const slot = findFirstOpenGridSlot(occupied, p.colSpan, p.rowSpan, totalCols, 1);
    markOccupiedCells(occupied, slot.colStart, slot.rowStart, p.colSpan, p.rowSpan);
    packed[p.id] = {
      ...p,
      colStart: slot.colStart,
      rowStart: slot.rowStart,
    };
  }
  return packed;
}

export function formatWidgetSize(colSpan: GridSpan, rowSpan: GridSpan | BubbleRowSpan): string {
  return `${colSpan}×${rowSpan}`;
}

/**
 * Computes TTRPG ability modifier. Returns empty string when left blank or non-numeric
 * so blank printable sheets never auto-fill zeros.
 */
export function computeAbilityModifier(scoreStr: string): string {
  if (!scoreStr || !scoreStr.trim()) return '';
  const num = Number.parseInt(scoreStr.trim(), 10);
  if (Number.isNaN(num)) return '';
  const mod = Math.floor((num - 10) / 2);
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

export function getDefaultBubbleSizeForBlock(type: SheetBlockType): {
  colSpan: GridSpan;
  rowSpan: BubbleRowSpan;
} {
  switch (type) {
    case 'attacks':
    case 'spell-level':
    case 'features':
      return { colSpan: 4, rowSpan: 1 };
    case 'abilities':
    case 'identity':
    case 'vitals':
    case 'saves':
    case 'skills':
    case 'spells':
    case 'inventory':
    case 'currency':
    case 'conditions':
    case 'proficiencies':
    case 'custom':
    default:
      return { colSpan: 2, rowSpan: 1 };
  }
}

/**
 * Returns the next sequential spell level for a newly added dedicated Spell Level block:
 * 1st block -> 0 (Cantrips / 0-Level), 2nd -> 1 (1st-Level), 3rd -> 2 (2nd-Level), etc.
 */
export function getNextSpellBlockLevel(
  blocks: CustomSheetBlock[],
  system: GameSystem
): number {
  const maxLevel = getMaxSpellLevelForEdition(system);
  const usedLevels = new Set<number>();
  for (const b of blocks) {
    if (b.type === 'spell-level' && typeof b.spellLevel === 'number') {
      usedLevels.add(b.spellLevel);
    }
  }
  for (let lvl = 0; lvl <= maxLevel; lvl++) {
    if (!usedLevels.has(lvl)) return lvl;
  }
  return maxLevel;
}

/**
 * Computes new snapped home-screen grid spans from a photo-style corner drag gesture.
 */
export function computeResizedGridSpan(params: {
  startColSpan: GridSpan;
  startRowSpan: GridSpan;
  deltaX: number;
  deltaY: number;
  colUnitPx: number;
  rowUnitPx: number;
}): { colSpan: GridSpan; rowSpan: GridSpan } {
  const safeColPx = Math.max(40, params.colUnitPx);
  const safeRowPx = Math.max(40, params.rowUnitPx);
  const colDelta = Math.round(params.deltaX / safeColPx);
  const rowDelta = Math.round(params.deltaY / safeRowPx);
  return {
    colSpan: clampGridSpan(params.startColSpan + colDelta),
    rowSpan: clampGridSpan(params.startRowSpan + rowDelta),
  };
}

/**
 * Computes new snapped internal modular bubble spans (1..4 cols × 1..2 rows)
 * from a photo-style corner drag gesture inside any block.
 */
export function computeResizedBubbleSpan(params: {
  startColSpan: GridSpan;
  startRowSpan: BubbleRowSpan;
  deltaX: number;
  deltaY: number;
  colUnitPx: number;
  rowUnitPx: number;
}): { colSpan: GridSpan; rowSpan: BubbleRowSpan } {
  const safeColPx = Math.max(36, params.colUnitPx);
  const safeRowPx = Math.max(36, params.rowUnitPx);
  const colDelta = Math.round(params.deltaX / safeColPx);
  const rowDelta = Math.round(params.deltaY / safeRowPx);
  return {
    colSpan: clampGridSpan(params.startColSpan + colDelta),
    rowSpan: clampBubbleRowSpan(params.startRowSpan + rowDelta),
  };
}

/**
 * Ensures any persisted block (including older half/full blocks) has valid colSpan, rowSpan, and bubble spans.
 */
export function normalizeCustomSheetBlock(
  block: Partial<CustomSheetBlock> & { id: string; type: SheetBlockType; title: string }
): CustomSheetBlock {
  const catalogMatch = SHEET_BLOCK_CATALOG.find((c) => c.type === block.type);
  const fallbackCol: GridSpan =
    block.width === 'full'
      ? 4
      : block.width === 'half'
        ? 2
        : catalogMatch?.defaultColSpan ?? 2;
  const fallbackRow: GridSpan = catalogMatch?.defaultRowSpan ?? 2;
  const colSpan =
    typeof block.colSpan === 'number'
      ? clampGridSpan(block.colSpan)
      : fallbackCol;
  const rowSpan =
    typeof block.rowSpan === 'number'
      ? clampGridSpan(block.rowSpan)
      : fallbackRow;
  const defaultBubble = getDefaultBubbleSizeForBlock(block.type);

  const normalizedRows: SheetStatRow[] = Array.isArray(block.rows)
    ? block.rows.map((r) => {
        const rColSpan =
          typeof r.colSpan === 'number'
            ? clampGridSpan(r.colSpan)
            : defaultBubble.colSpan;
        const rRowSpan =
          typeof r.rowSpan === 'number'
            ? clampBubbleRowSpan(r.rowSpan)
            : defaultBubble.rowSpan;
        return {
          ...r,
          colSpan: rColSpan,
          rowSpan: rRowSpan,
          colStart:
            typeof r.colStart === 'number'
              ? clampColStartForSpan(r.colStart, rColSpan)
              : undefined,
          rowStart:
            typeof r.rowStart === 'number' ? clampRowStart(r.rowStart) : undefined,
        };
      })
    : [];

  const normalizedSpells: CustomSheetSpellItem[] | undefined =
    block.type === 'spell-level'
      ? Array.isArray(block.spells)
        ? block.spells.map((sp) => {
            const spColSpan =
              typeof sp.colSpan === 'number' ? clampGridSpan(sp.colSpan) : 4;
            const spRowSpan =
              typeof sp.rowSpan === 'number'
                ? clampBubbleRowSpan(sp.rowSpan)
                : 1;
            return {
              ...sp,
              colSpan: spColSpan,
              rowSpan: spRowSpan,
              colStart:
                typeof sp.colStart === 'number'
                  ? clampColStartForSpan(sp.colStart, spColSpan)
                  : undefined,
              rowStart:
                typeof sp.rowStart === 'number'
                  ? clampRowStart(sp.rowStart)
                  : undefined,
            };
          })
        : []
      : block.spells;

  const notesColSpan =
    typeof block.notesColSpan === 'number'
      ? clampGridSpan(block.notesColSpan)
      : block.type === 'currency'
        ? 2
        : undefined;
  const notesRowSpan =
    typeof block.notesRowSpan === 'number'
      ? clampBubbleRowSpan(block.notesRowSpan)
      : block.type === 'currency'
        ? 2
        : undefined;

  return {
    id: block.id,
    type: block.type,
    title: block.title,
    width: colSpan >= 3 ? 'full' : 'half',
    colSpan,
    rowSpan,
    colStart:
      typeof block.colStart === 'number'
        ? clampColStartForSpan(block.colStart, colSpan)
        : undefined,
    rowStart:
      typeof block.rowStart === 'number'
        ? clampRowStart(block.rowStart, MAX_SHEET_BLOCK_ROWS)
        : undefined,
    rows: normalizedRows,
    notesText: block.notesText,
    notesTitle:
      block.notesTitle ??
      (block.type === 'currency'
        ? 'Gems, Trade Bars & Write-In Space'
        : undefined),
    notesColSpan,
    notesRowSpan,
    notesColStart:
      typeof block.notesColStart === 'number' && notesColSpan
        ? clampColStartForSpan(block.notesColStart, notesColSpan)
        : block.type === 'currency' && (notesColSpan ?? 2) <= 2
          ? 3
          : undefined,
    notesRowStart:
      typeof block.notesRowStart === 'number'
        ? clampRowStart(block.notesRowStart)
        : block.type === 'currency' && (notesColSpan ?? 2) <= 2
          ? 1
          : undefined,
    spellLevel:
      block.type === 'spell-level'
        ? typeof block.spellLevel === 'number'
          ? block.spellLevel
          : 0
        : block.spellLevel,
    spellSlotsTotal:
      block.type === 'spell-level' ? (block.spellSlotsTotal ?? '') : block.spellSlotsTotal,
    spells: normalizedSpells,
  };
}

export function normalizeCustomSheetTemplate(
  sheet: CustomCharacterSheetTemplate
): CustomCharacterSheetTemplate {
  const normalizedBlocks = Array.isArray(sheet.blocks)
    ? sheet.blocks.map((b) => normalizeCustomSheetBlock(b))
    : [];
  const characterClass =
    sheet.characterClass ?? getDefaultClassForEdition(sheet.system);

  // Seamlessly migrate legacy combined Inventory & Currency blocks into separate blocks
  const hasCurrencyBlock = normalizedBlocks.some((b) => b.type === 'currency');
  if (!hasCurrencyBlock) {
    const migrated: CustomSheetBlock[] = [];
    for (const block of normalizedBlocks) {
      if (
        block.type === 'inventory' &&
        (block.title.toLowerCase().includes('currency') ||
          block.rows.some((r) => r.label.trim().toLowerCase() === 'currency'))
      ) {
        const cleanedRows = block.rows.filter(
          (r) => r.label.trim().toLowerCase() !== 'currency'
        );
        migrated.push({
          ...block,
          title: 'Equipment & Inventory',
          rows: cleanedRows,
        });
        migrated.push(createBlockByType('currency', sheet.system, 'migrated'));
      } else {
        migrated.push(block);
      }
    }
    return {
      ...sheet,
      characterClass,
      blocks: migrated,
    };
  }

  return {
    ...sheet,
    characterClass,
    blocks: normalizedBlocks,
  };
}

export function createSpellLevelBlock(
  system: GameSystem,
  level: number,
  idSuffix?: string
): CustomSheetBlock {
  const safeLevel = Math.max(
    0,
    Math.min(getMaxSpellLevelForEdition(system), Math.round(level))
  );
  const suffix =
    idSuffix ?? `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  return {
    id: `blk-spell-level-${safeLevel}-${suffix}`,
    type: 'spell-level',
    title: formatSpellLevelTitle(safeLevel, system),
    width: 'half',
    colSpan: 2,
    rowSpan: 3,
    rows: [],
    spellLevel: safeLevel,
    spellSlotsTotal: '',
    spells: [],
  };
}

export function createBlockByType(
  type: SheetBlockType,
  system: GameSystem,
  idSuffix?: string,
  options?: { spellLevel?: number }
): CustomSheetBlock {
  if (type === 'spell-level') {
    return createSpellLevelBlock(system, options?.spellLevel ?? 0, idSuffix);
  }

  const suffix =
    idSuffix ?? `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const id = `blk-${type}-${suffix}`;
  const isPathfinder = system === 'pf1e' || system === 'pf2e';

  switch (type) {
    case 'identity':
      return {
        id,
        type,
        title: 'Identity & Biography',
        width: 'full',
        colSpan: 4,
        rowSpan: 2,
        rows: [
          { id: `${id}-r1`, label: 'Character Name', value: '', colSpan: 2, rowSpan: 1 },
          {
            id: `${id}-r2`,
            label: isPathfinder ? 'Ancestry / Heritage' : 'Species / Race',
            value: '',
            colSpan: 2,
            rowSpan: 1,
          },
          { id: `${id}-r3`, label: 'Class & Subclass', value: '', colSpan: 2, rowSpan: 1 },
          { id: `${id}-r4`, label: 'Level', value: '', colSpan: 1, rowSpan: 1 },
          { id: `${id}-r5`, label: 'Background', value: '', colSpan: 1, rowSpan: 1 },
          { id: `${id}-r6`, label: 'Alignment / Edicts', value: '', colSpan: 2, rowSpan: 1 },
        ],
      };
    case 'abilities':
      return {
        id,
        type,
        title: 'Ability Scores & Modifiers',
        width: 'half',
        colSpan: 2,
        rowSpan: 2,
        rows: [
          { id: `${id}-str`, label: 'STR', value: '16', meta: 'Strength', colSpan: 2, rowSpan: 1 },
          { id: `${id}-dex`, label: 'DEX', value: '14', meta: 'Dexterity', colSpan: 2, rowSpan: 1 },
          { id: `${id}-con`, label: 'CON', value: '14', meta: 'Constitution', colSpan: 2, rowSpan: 1 },
          { id: `${id}-int`, label: 'INT', value: '10', meta: 'Intelligence', colSpan: 2, rowSpan: 1 },
          { id: `${id}-wis`, label: 'WIS', value: '12', meta: 'Wisdom', colSpan: 2, rowSpan: 1 },
          { id: `${id}-cha`, label: 'CHA', value: '10', meta: 'Charisma', colSpan: 2, rowSpan: 1 },
        ],
      };
    case 'vitals':
      return {
        id,
        type,
        title: 'Combat Vitals',
        width: 'half',
        colSpan: 2,
        rowSpan: 2,
        rows: [
          {
            id: `${id}-ac`,
            label: 'Armor Class (AC)',
            value: '16',
            meta: isPathfinder ? 'Flat-Footed / Touch' : 'Standard',
            colSpan: 2,
            rowSpan: 1,
          },
          {
            id: `${id}-hp`,
            label: 'Hit Points (Cur / Max)',
            value: '12 / 12',
            meta: 'Temp HP',
            colSpan: 2,
            rowSpan: 1,
          },
          {
            id: `${id}-init`,
            label: isPathfinder ? 'Perception / Init' : 'Initiative',
            value: '+2',
            colSpan: 2,
            rowSpan: 1,
          },
          {
            id: `${id}-spd`,
            label: 'Speed',
            value: system === 'pf2e' ? '25 ft.' : '30 ft.',
            colSpan: 2,
            rowSpan: 1,
          },
          {
            id: `${id}-hd`,
            label: system === 'pf2e' ? 'Hero Points' : 'Hit Dice',
            value: system === 'pf2e' ? '1 / 3' : '1d10',
            colSpan: 2,
            rowSpan: 1,
          },
          {
            id: `${id}-pb`,
            label: system === 'pf1e' ? 'Base Attack Bonus' : 'Proficiency',
            value: system === 'pf1e' ? '+1' : '+2',
            colSpan: 2,
            rowSpan: 1,
          },
        ],
      };
    case 'saves':
      return {
        id,
        type,
        title: 'Saving Throws',
        width: 'half',
        colSpan: 2,
        rowSpan: 2,
        rows: isPathfinder
          ? [
              { id: `${id}-fort`, label: 'Fortitude', value: '+5', meta: 'CON · Expert', colSpan: 4, rowSpan: 1 },
              { id: `${id}-ref`, label: 'Reflex', value: '+4', meta: 'DEX · Trained', colSpan: 4, rowSpan: 1 },
              { id: `${id}-will`, label: 'Will', value: '+3', meta: 'WIS · Trained', colSpan: 4, rowSpan: 1 },
            ]
          : [
              { id: `${id}-str`, label: 'Strength Save', value: '+5', meta: 'Proficient', colSpan: 2, rowSpan: 1 },
              { id: `${id}-dex`, label: 'Dexterity Save', value: '+2', meta: '', colSpan: 2, rowSpan: 1 },
              { id: `${id}-con`, label: 'Constitution Save', value: '+4', meta: 'Proficient', colSpan: 2, rowSpan: 1 },
              { id: `${id}-int`, label: 'Intelligence Save', value: '', meta: '', colSpan: 2, rowSpan: 1 },
              { id: `${id}-wis`, label: 'Wisdom Save', value: '+1', meta: '', colSpan: 2, rowSpan: 1 },
              { id: `${id}-cha`, label: 'Charisma Save', value: '', meta: '', colSpan: 2, rowSpan: 1 },
            ],
      };
    case 'skills':
      return {
        id,
        type,
        title: 'Skills & Proficiencies',
        width: 'half',
        colSpan: 2,
        rowSpan: 3,
        rows: [
          { id: `${id}-s1`, label: 'Athletics (STR)', value: '+5', meta: 'Trained', colSpan: 2, rowSpan: 1 },
          { id: `${id}-s2`, label: 'Perception (WIS)', value: '+3', meta: 'Trained', colSpan: 2, rowSpan: 1 },
          { id: `${id}-s3`, label: 'Stealth (DEX)', value: '+2', meta: '', colSpan: 2, rowSpan: 1 },
          { id: `${id}-s4`, label: 'Arcana (INT)', value: '', meta: '', colSpan: 2, rowSpan: 1 },
          {
            id: `${id}-s5`,
            label: isPathfinder ? 'Diplomacy (CHA)' : 'Persuasion (CHA)',
            value: '+2',
            meta: 'Trained',
            colSpan: 2,
            rowSpan: 1,
          },
        ],
      };
    case 'attacks':
      return {
        id,
        type,
        title: 'Attacks & Weapons',
        width: 'full',
        colSpan: 4,
        rowSpan: 2,
        rows: [
          {
            id: `${id}-a1`,
            label: 'Longsword',
            value: '+5 to hit · 1d8+3 slashing',
            meta:
              system === '5e-2024'
                ? 'Versatile (1d10) · Sap'
                : system === 'pf2e'
                  ? 'Versatile P · Sword'
                  : system === 'pf1e'
                    ? '19-20/×2'
                    : 'Versatile (1d10)',
            colSpan: 4,
            rowSpan: 1,
          },
          {
            id: `${id}-a2`,
            label: 'Shortbow',
            value: '+4 to hit · 1d6+2 piercing',
            meta: system === '5e-2024' ? 'Range 80/320 · Vex' : 'Range 60/80 ft.',
            colSpan: 4,
            rowSpan: 1,
          },
        ],
      };
    case 'spells':
      return {
        id,
        type,
        title: 'Spellcasting Stats',
        width: 'half',
        colSpan: 2,
        rowSpan: 2,
        rows: [
          { id: `${id}-ab`, label: 'Spellcasting Ability', value: '', colSpan: 2, rowSpan: 1 },
          { id: `${id}-dc`, label: 'Spell Save DC', value: '', colSpan: 2, rowSpan: 1 },
          { id: `${id}-atk`, label: 'Spell Attack Bonus', value: '', colSpan: 2, rowSpan: 1 },
          { id: `${id}-focus`, label: 'Arcane / Divine Focus', value: '', colSpan: 2, rowSpan: 1 },
        ],
      };
    case 'features':
      return {
        id,
        type,
        title: 'Features, Feats & Traits',
        width: 'half',
        colSpan: 2,
        rowSpan: 2,
        rows: [
          { id: `${id}-f1`, label: 'Core Class Feature', value: '', colSpan: 4, rowSpan: 1 },
          { id: `${id}-f2`, label: 'Ancestry / Species Trait', value: '', colSpan: 4, rowSpan: 1 },
          { id: `${id}-f3`, label: 'Feat', value: '', colSpan: 4, rowSpan: 1 },
        ],
      };
    case 'inventory':
      return {
        id,
        type,
        title: 'Equipment & Inventory',
        width: 'half',
        colSpan: 2,
        rowSpan: 2,
        rows: [
          {
            id: `${id}-i1`,
            label: 'Explorer’s Pack',
            value: '1',
            meta: system === 'pf2e' ? 'Bulk 2' : '10 lb.',
            colSpan: 2,
            rowSpan: 1,
          },
          {
            id: `${id}-i2`,
            label: 'Healing Potion',
            value: '2',
            meta: 'Consumable',
            colSpan: 2,
            rowSpan: 1,
          },
          {
            id: `${id}-i3`,
            label: 'Torch / Rations',
            value: '5 days',
            meta: system === 'pf2e' ? 'Bulk L' : '5 lb.',
            colSpan: 4,
            rowSpan: 1,
          },
        ],
      };
    case 'currency':
      return {
        id,
        type,
        title: 'Currency & Coins',
        width: 'half',
        colSpan: 2,
        rowSpan: 2,
        rows: isPathfinder
          ? [
              { id: `${id}-pp`, label: 'PP', value: '', meta: 'Platinum', colSpan: 2, rowSpan: 1, colStart: 1, rowStart: 1 },
              { id: `${id}-gp`, label: 'GP', value: '15', meta: 'Gold', colSpan: 2, rowSpan: 1, colStart: 1, rowStart: 2 },
              { id: `${id}-sp`, label: 'SP', value: '', meta: 'Silver', colSpan: 2, rowSpan: 1, colStart: 1, rowStart: 3 },
              { id: `${id}-cp`, label: 'CP', value: '', meta: 'Copper', colSpan: 2, rowSpan: 1, colStart: 1, rowStart: 4 },
            ]
          : [
              { id: `${id}-pp`, label: 'PP', value: '', meta: 'Platinum', colSpan: 2, rowSpan: 1, colStart: 1, rowStart: 1 },
              { id: `${id}-gp`, label: 'GP', value: '15', meta: 'Gold', colSpan: 2, rowSpan: 1, colStart: 1, rowStart: 2 },
              { id: `${id}-ep`, label: 'EP', value: '', meta: 'Electrum', colSpan: 2, rowSpan: 1, colStart: 1, rowStart: 3 },
              { id: `${id}-sp`, label: 'SP', value: '', meta: 'Silver', colSpan: 2, rowSpan: 1, colStart: 1, rowStart: 4 },
              { id: `${id}-cp`, label: 'CP', value: '', meta: 'Copper', colSpan: 2, rowSpan: 1, colStart: 1, rowStart: 5 },
            ],
        notesText: '',
        notesTitle: 'Gems, Trade Bars & Write-In Space',
        notesColSpan: 2,
        notesRowSpan: 2,
        notesColStart: 3,
        notesRowStart: 1,
      };
    case 'conditions':
      return {
        id,
        type,
        title: 'Conditions & Defenses',
        width: 'half',
        colSpan: 2,
        rowSpan: 2,
        rows: [
          { id: `${id}-c1`, label: 'Active Conditions', value: '', colSpan: 2, rowSpan: 1 },
          { id: `${id}-c2`, label: 'Resistances / Immunities', value: '', colSpan: 2, rowSpan: 1 },
          {
            id: `${id}-c3`,
            label: system === 'pf2e' ? 'Dying / Wounded' : 'Exhaustion / Death Saves',
            value: '',
            colSpan: 4,
            rowSpan: 1,
          },
        ],
      };
    case 'proficiencies':
      return {
        id,
        type,
        title: 'Proficiencies & Languages',
        width: 'half',
        colSpan: 2,
        rowSpan: 2,
        rows: [
          { id: `${id}-p1`, label: 'Armor & Shields', value: '', colSpan: 2, rowSpan: 1 },
          { id: `${id}-p2`, label: 'Weapons', value: '', colSpan: 2, rowSpan: 1 },
          { id: `${id}-p3`, label: 'Languages', value: '', colSpan: 4, rowSpan: 1 },
        ],
      };
    case 'notes':
      return {
        id,
        type,
        title: 'Campaign Notes & Backstory',
        width: 'full',
        colSpan: 4,
        rowSpan: 2,
        rows: [],
        notesText: '',
      };
    case 'custom':
    default:
      return {
        id,
        type: 'custom',
        title: 'Custom Block',
        width: 'half',
        colSpan: 2,
        rowSpan: 2,
        rows: [
          { id: `${id}-c1`, label: 'Field 1', value: '', colSpan: 2, rowSpan: 1 },
          { id: `${id}-c2`, label: 'Field 2', value: '', colSpan: 2, rowSpan: 1 },
        ],
        notesText: '',
      };
  }
}

export function createBlocksForPreset(
  preset: CustomSheetPreset,
  system: GameSystem
): CustomSheetBlock[] {
  if (preset === 'caster') {
    return [
      createBlockByType('identity', system, 'caster-0'),
      createBlockByType('abilities', system, 'caster-1'),
      createBlockByType('vitals', system, 'caster-2'),
      createBlockByType('saves', system, 'caster-3'),
      createBlockByType('spells', system, 'caster-4'),
      createSpellLevelBlock(system, 0, 'caster-5'),
      createSpellLevelBlock(system, 1, 'caster-6'),
      createBlockByType('features', system, 'caster-7'),
      createBlockByType('notes', system, 'caster-8'),
    ];
  }

  const typesByPreset: Record<Exclude<CustomSheetPreset, 'caster'>, SheetBlockType[]> = {
    full: [
      'identity',
      'abilities',
      'vitals',
      'saves',
      'skills',
      'attacks',
      'spells',
      'features',
      'inventory',
      'currency',
      'conditions',
      'proficiencies',
      'notes',
    ],
    combat: ['identity', 'abilities', 'vitals', 'saves', 'attacks', 'conditions'],
    blank: ['identity'],
  };
  return typesByPreset[preset].map((t, i) =>
    createBlockByType(t, system, `${preset}-${i}`)
  );
}

function applySheetBlockPlacements(
  blocks: CustomSheetBlock[],
  placements: Record<string, ResolvedBlockSnapPlacement>,
  sortByVisualOrder = true
): CustomSheetBlock[] {
  const updated = blocks.map((b) => {
    const p = placements[b.id];
    return p
      ? {
          ...b,
          colSpan: p.colSpan,
          rowSpan: p.rowSpan,
          width: (p.colSpan >= 3 ? 'full' : 'half') as SheetBlockWidth,
          colStart: p.colStart,
          rowStart: p.rowStart,
        }
      : b;
  });
  if (!sortByVisualOrder) return updated;
  return updated.sort((a, b) => {
    const aRow = a.rowStart ?? 999;
    const bRow = b.rowStart ?? 999;
    if (aRow !== bRow) return aRow - bRow;
    return (a.colStart ?? 999) - (b.colStart ?? 999);
  });
}

export function snapSheetBlockPosition(
  blocks: CustomSheetBlock[],
  blockId: string,
  targetColStart: number,
  targetRowStart: number
): CustomSheetBlock[] {
  const items: BlockSnapBoardItem[] = blocks.map((b) => ({
    id: b.id,
    colSpan: b.colSpan,
    rowSpan: b.rowSpan,
    colStart: b.colStart,
    rowStart: b.rowStart,
  }));
  const nextPlacements = snapSheetBlockToCell(
    items,
    blockId,
    targetColStart,
    targetRowStart
  );
  return applySheetBlockPlacements(blocks, nextPlacements, true);
}

export function packSheetBlocks(blocks: CustomSheetBlock[]): CustomSheetBlock[] {
  const items: BlockSnapBoardItem[] = blocks.map((b) => ({
    id: b.id,
    colSpan: b.colSpan,
    rowSpan: b.rowSpan,
    colStart: b.colStart,
    rowStart: b.rowStart,
  }));
  const packed = packSheetBlocksCompact(items);
  return applySheetBlockPlacements(blocks, packed, true);
}

export function reorderSheetBlocks(
  blocks: CustomSheetBlock[],
  fromIndex: number,
  toIndex: number
): CustomSheetBlock[] {
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= blocks.length ||
    toIndex >= blocks.length ||
    fromIndex === toIndex
  ) {
    return blocks;
  }
  const next = [...blocks];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  const layout = resolveSheetBlockGridLayout(
    next.map((b) => ({
      id: b.id,
      colSpan: b.colSpan,
      rowSpan: b.rowSpan,
    }))
  );
  return applySheetBlockPlacements(next, layout.placements, false);
}

export function setBlockGridSize(
  blocks: CustomSheetBlock[],
  blockId: string,
  colSpan: number,
  rowSpan: number
): CustomSheetBlock[] {
  const nextCol = clampGridSpan(colSpan);
  const nextRow = clampGridSpan(rowSpan);
  const resized = blocks.map((b) =>
    b.id === blockId
      ? {
          ...b,
          colSpan: nextCol,
          rowSpan: nextRow,
          width: (nextCol >= 3 ? 'full' : 'half') as SheetBlockWidth,
          colStart:
            typeof b.colStart === 'number'
              ? clampColStartForSpan(b.colStart, nextCol)
              : undefined,
        }
      : b
  );
  const target = resized.find((b) => b.id === blockId);
  if (!target) return resized;
  // Keep resized block at its anchor and reflow any overlapping neighbor cleanly
  const orderedItems: BlockSnapBoardItem[] = [
    {
      id: target.id,
      colSpan: target.colSpan,
      rowSpan: target.rowSpan,
      colStart: target.colStart,
      rowStart: target.rowStart,
    },
    ...resized
      .filter((b) => b.id !== blockId)
      .map((b) => ({
        id: b.id,
        colSpan: b.colSpan,
        rowSpan: b.rowSpan,
        colStart: b.colStart,
        rowStart: b.rowStart,
      })),
  ];
  const layout = resolveSheetBlockGridLayout(orderedItems);
  return applySheetBlockPlacements(resized, layout.placements, false);
}

function getCurrencyBoardItems(block: CustomSheetBlock): SnapBoardItem[] {
  const coinItems: SnapBoardItem[] = block.rows.map((r) => ({
    id: r.id,
    colSpan: r.colSpan ?? 2,
    rowSpan: r.rowSpan ?? 1,
    colStart: r.colStart,
    rowStart: r.rowStart,
  }));
  const notesColSpan = block.notesColSpan ?? 2;
  const notesRowSpan = block.notesRowSpan ?? 2;
  coinItems.push({
    id: CURRENCY_WRITEIN_BUBBLE_ID,
    colSpan: notesColSpan,
    rowSpan: notesRowSpan,
    colStart: block.notesColStart ?? (notesColSpan <= 2 ? 3 : undefined),
    rowStart: block.notesRowStart ?? (notesColSpan <= 2 ? 1 : undefined),
  });
  return coinItems;
}

function applyRowPlacements(
  rows: SheetStatRow[],
  placements: Record<string, ResolvedSnapPlacement>
): SheetStatRow[] {
  return rows
    .map((r) => {
      const p = placements[r.id];
      return p
        ? {
            ...r,
            colSpan: p.colSpan,
            rowSpan: p.rowSpan,
            colStart: p.colStart,
            rowStart: p.rowStart,
          }
        : r;
    })
    .sort((a, b) => {
      const aRow = a.rowStart ?? 999;
      const bRow = b.rowStart ?? 999;
      if (aRow !== bRow) return aRow - bRow;
      return (a.colStart ?? 999) - (b.colStart ?? 999);
    });
}

function applySpellPlacements(
  spells: CustomSheetSpellItem[],
  placements: Record<string, ResolvedSnapPlacement>
): CustomSheetSpellItem[] {
  return spells
    .map((sp) => {
      const p = placements[sp.id];
      return p
        ? {
            ...sp,
            colSpan: p.colSpan,
            rowSpan: p.rowSpan,
            colStart: p.colStart,
            rowStart: p.rowStart,
          }
        : sp;
    })
    .sort((a, b) => {
      const aRow = a.rowStart ?? 999;
      const bRow = b.rowStart ?? 999;
      if (aRow !== bRow) return aRow - bRow;
      return (a.colStart ?? 999) - (b.colStart ?? 999);
    });
}

export function snapBlockBubblePosition(
  blocks: CustomSheetBlock[],
  blockId: string,
  bubbleId: string,
  targetColStart: number,
  targetRowStart: number
): CustomSheetBlock[] {
  return blocks.map((b) => {
    if (b.id !== blockId) return b;
    if (b.type === 'currency') {
      const boardItems = getCurrencyBoardItems(b);
      const nextPlacements = snapBubbleToCell(
        boardItems,
        bubbleId,
        targetColStart,
        targetRowStart
      );
      const writeInPlacement = nextPlacements[CURRENCY_WRITEIN_BUBBLE_ID];
      return {
        ...b,
        rows: applyRowPlacements(b.rows, nextPlacements),
        notesColStart: writeInPlacement?.colStart ?? b.notesColStart,
        notesRowStart: writeInPlacement?.rowStart ?? b.notesRowStart,
      };
    }
    const items: SnapBoardItem[] = b.rows.map((r) => ({
      id: r.id,
      colSpan: r.colSpan ?? 2,
      rowSpan: r.rowSpan ?? 1,
      colStart: r.colStart,
      rowStart: r.rowStart,
    }));
    const nextPlacements = snapBubbleToCell(
      items,
      bubbleId,
      targetColStart,
      targetRowStart
    );
    return { ...b, rows: applyRowPlacements(b.rows, nextPlacements) };
  });
}

export function snapSpellBubblePosition(
  blocks: CustomSheetBlock[],
  blockId: string,
  spellId: string,
  targetColStart: number,
  targetRowStart: number
): CustomSheetBlock[] {
  return blocks.map((b) => {
    if (b.id !== blockId || !Array.isArray(b.spells)) return b;
    const items: SnapBoardItem[] = b.spells.map((sp) => ({
      id: sp.id,
      colSpan: sp.colSpan ?? 4,
      rowSpan: sp.rowSpan ?? 1,
      colStart: sp.colStart,
      rowStart: sp.rowStart,
    }));
    const nextPlacements = snapBubbleToCell(
      items,
      spellId,
      targetColStart,
      targetRowStart
    );
    return { ...b, spells: applySpellPlacements(b.spells, nextPlacements) };
  });
}

export function packBlockBubbles(
  blocks: CustomSheetBlock[],
  blockId: string
): CustomSheetBlock[] {
  return blocks.map((b) => {
    if (b.id !== blockId) return b;
    if (b.type === 'spell-level' && Array.isArray(b.spells)) {
      const items: SnapBoardItem[] = b.spells.map((sp) => ({
        id: sp.id,
        colSpan: sp.colSpan ?? 4,
        rowSpan: sp.rowSpan ?? 1,
        colStart: sp.colStart,
        rowStart: sp.rowStart,
      }));
      const packed = packBubblesCompact(items);
      return { ...b, spells: applySpellPlacements(b.spells, packed) };
    }
    if (b.type === 'currency') {
      const packed = packBubblesCompact(getCurrencyBoardItems(b));
      const writeInPlacement = packed[CURRENCY_WRITEIN_BUBBLE_ID];
      return {
        ...b,
        rows: applyRowPlacements(b.rows, packed),
        notesColStart: writeInPlacement?.colStart ?? b.notesColStart,
        notesRowStart: writeInPlacement?.rowStart ?? b.notesRowStart,
      };
    }
    const items: SnapBoardItem[] = b.rows.map((r) => ({
      id: r.id,
      colSpan: r.colSpan ?? 2,
      rowSpan: r.rowSpan ?? 1,
      colStart: r.colStart,
      rowStart: r.rowStart,
    }));
    const packed = packBubblesCompact(items);
    return { ...b, rows: applyRowPlacements(b.rows, packed) };
  });
}

export function reorderBlockBubbles(
  blocks: CustomSheetBlock[],
  blockId: string,
  fromIndex: number,
  toIndex: number
): CustomSheetBlock[] {
  return blocks.map((b) => {
    if (b.id !== blockId) return b;
    if (
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= b.rows.length ||
      toIndex >= b.rows.length ||
      fromIndex === toIndex
    ) {
      return b;
    }
    const nextRows = [...b.rows];
    const [moved] = nextRows.splice(fromIndex, 1);
    nextRows.splice(toIndex, 0, moved);
    // Clear explicit coordinates on reordered items so linear reorder reflects visually cleanly
    if (b.type === 'currency') {
      const cleanedCoins = nextRows.map((r) => ({
        ...r,
        colStart: undefined,
        rowStart: undefined,
      }));
      const boardItems: SnapBoardItem[] = [
        {
          id: CURRENCY_WRITEIN_BUBBLE_ID,
          colSpan: b.notesColSpan ?? 2,
          rowSpan: b.notesRowSpan ?? 2,
          colStart: b.notesColStart ?? ((b.notesColSpan ?? 2) <= 2 ? 3 : undefined),
          rowStart: b.notesRowStart ?? ((b.notesColSpan ?? 2) <= 2 ? 1 : undefined),
        },
        ...cleanedCoins.map((r) => ({
          id: r.id,
          colSpan: r.colSpan ?? 2,
          rowSpan: r.rowSpan ?? 1,
        })),
      ];
      const layout = resolveBubbleGridLayout(boardItems);
      return {
        ...b,
        rows: cleanedCoins.map((r) => ({
          ...r,
          colStart: layout.placements[r.id]?.colStart,
          rowStart: layout.placements[r.id]?.rowStart,
        })),
      };
    }
    const items: SnapBoardItem[] = nextRows.map((r) => ({
      id: r.id,
      colSpan: r.colSpan ?? 2,
      rowSpan: r.rowSpan ?? 1,
    }));
    const layout = resolveBubbleGridLayout(items);
    return {
      ...b,
      rows: nextRows.map((r) => ({
        ...r,
        colStart: layout.placements[r.id]?.colStart,
        rowStart: layout.placements[r.id]?.rowStart,
      })),
    };
  });
}

export function setBubbleGridSize(
  blocks: CustomSheetBlock[],
  blockId: string,
  bubbleId: string,
  colSpan: number,
  rowSpan: number
): CustomSheetBlock[] {
  const nextCol = clampGridSpan(colSpan);
  const nextRow = clampBubbleRowSpan(rowSpan);
  return blocks.map((b) => {
    if (b.id !== blockId) return b;
    const resizedRows = b.rows.map((r) =>
      r.id === bubbleId
        ? {
            ...r,
            colSpan: nextCol,
            rowSpan: nextRow,
            colStart:
              typeof r.colStart === 'number'
                ? clampColStartForSpan(r.colStart, nextCol)
                : undefined,
          }
        : r
    );
    // Keep resized bubble at its anchor and reflow any overlapping neighbor cleanly
    const targetRow = resizedRows.find((r) => r.id === bubbleId);
    if (!targetRow) return { ...b, rows: resizedRows };
    if (b.type === 'currency') {
      const updatedBlock = { ...b, rows: resizedRows };
      const layout = resolveBubbleGridLayout(getCurrencyBoardItems(updatedBlock));
      const writeIn = layout.placements[CURRENCY_WRITEIN_BUBBLE_ID];
      return {
        ...updatedBlock,
        rows: resizedRows.map((r) => ({
          ...r,
          colStart: layout.placements[r.id]?.colStart,
          rowStart: layout.placements[r.id]?.rowStart,
        })),
        notesColStart: writeIn?.colStart ?? b.notesColStart,
        notesRowStart: writeIn?.rowStart ?? b.notesRowStart,
      };
    }
    // Put resized item first so it retains its anchor during collision resolution
    const orderedItems: SnapBoardItem[] = [
      {
        id: targetRow.id,
        colSpan: targetRow.colSpan ?? 2,
        rowSpan: targetRow.rowSpan ?? 1,
        colStart: targetRow.colStart,
        rowStart: targetRow.rowStart,
      },
      ...resizedRows
        .filter((r) => r.id !== bubbleId)
        .map((r) => ({
          id: r.id,
          colSpan: r.colSpan ?? 2,
          rowSpan: r.rowSpan ?? 1,
          colStart: r.colStart,
          rowStart: r.rowStart,
        })),
    ];
    const layout = resolveBubbleGridLayout(orderedItems);
    return {
      ...b,
      rows: applyRowPlacements(resizedRows, layout.placements),
    };
  });
}

export function reorderSpellBubbles(
  blocks: CustomSheetBlock[],
  blockId: string,
  fromIndex: number,
  toIndex: number
): CustomSheetBlock[] {
  return blocks.map((b) => {
    if (b.id !== blockId || !Array.isArray(b.spells)) return b;
    if (
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= b.spells.length ||
      toIndex >= b.spells.length ||
      fromIndex === toIndex
    ) {
      return b;
    }
    const nextSpells = [...b.spells];
    const [moved] = nextSpells.splice(fromIndex, 1);
    nextSpells.splice(toIndex, 0, moved);
    const layout = resolveBubbleGridLayout(
      nextSpells.map((sp) => ({
        id: sp.id,
        colSpan: sp.colSpan ?? 4,
        rowSpan: sp.rowSpan ?? 1,
      }))
    );
    return {
      ...b,
      spells: nextSpells.map((sp) => ({
        ...sp,
        colStart: layout.placements[sp.id]?.colStart,
        rowStart: layout.placements[sp.id]?.rowStart,
      })),
    };
  });
}

export function setSpellBubbleGridSize(
  blocks: CustomSheetBlock[],
  blockId: string,
  spellId: string,
  colSpan: number,
  rowSpan: number
): CustomSheetBlock[] {
  const nextCol = clampGridSpan(colSpan);
  const nextRow = clampBubbleRowSpan(rowSpan);
  return blocks.map((b) => {
    if (b.id !== blockId || !Array.isArray(b.spells)) return b;
    const resizedSpells = b.spells.map((sp) =>
      sp.id === spellId
        ? {
            ...sp,
            colSpan: nextCol,
            rowSpan: nextRow,
            colStart:
              typeof sp.colStart === 'number'
                ? clampColStartForSpan(sp.colStart, nextCol)
                : undefined,
          }
        : sp
    );
    const target = resizedSpells.find((sp) => sp.id === spellId);
    if (!target) return { ...b, spells: resizedSpells };
    const orderedItems: SnapBoardItem[] = [
      {
        id: target.id,
        colSpan: target.colSpan ?? 4,
        rowSpan: target.rowSpan ?? 1,
        colStart: target.colStart,
        rowStart: target.rowStart,
      },
      ...resizedSpells
        .filter((sp) => sp.id !== spellId)
        .map((sp) => ({
          id: sp.id,
          colSpan: sp.colSpan ?? 4,
          rowSpan: sp.rowSpan ?? 1,
          colStart: sp.colStart,
          rowStart: sp.rowStart,
        })),
    ];
    const layout = resolveBubbleGridLayout(orderedItems);
    return {
      ...b,
      spells: applySpellPlacements(resizedSpells, layout.placements),
    };
  });
}

export function updateSpellBubble(
  blocks: CustomSheetBlock[],
  blockId: string,
  spellId: string,
  patch: Partial<CustomSheetSpellItem>
): CustomSheetBlock[] {
  return blocks.map((b) =>
    b.id === blockId && Array.isArray(b.spells)
      ? {
          ...b,
          spells: b.spells.map((sp) =>
            sp.id === spellId ? { ...sp, ...patch } : sp
          ),
        }
      : b
  );
}

/**
 * Clears all editable field values across every block to empty strings
 * so the player gets a spotless blank printable character sheet with write-in lines.
 */
export function clearAllBlockValues(
  blocks: CustomSheetBlock[]
): CustomSheetBlock[] {
  return blocks.map((b) => ({
    ...b,
    rows: b.rows.map((r) => ({ ...r, value: '', meta: '' })),
    notesText: '',
    spellSlotsTotal: b.type === 'spell-level' ? '' : b.spellSlotsTotal,
    spells: b.type === 'spell-level' ? [] : b.spells,
  }));
}

export function toggleBlockWidth(
  blocks: CustomSheetBlock[],
  blockId: string
): CustomSheetBlock[] {
  return blocks.map((b) => {
    if (b.id !== blockId) return b;
    const nextWidth: SheetBlockWidth = b.width === 'full' ? 'half' : 'full';
    return {
      ...b,
      width: nextWidth,
      colSpan: nextWidth === 'full' ? 4 : 2,
    };
  });
}

export function removeBlockFromSheet(
  blocks: CustomSheetBlock[],
  blockId: string
): CustomSheetBlock[] {
  return blocks.filter((b) => b.id !== blockId);
}

export function createCustomSheetFromPreset(
  name: string,
  system: GameSystem,
  author: string,
  preset: CustomSheetPreset = 'full',
  characterClass?: string
): CustomCharacterSheetTemplate {
  return {
    id: `csheet-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: name.trim() || 'Custom Character Sheet',
    system,
    characterClass: characterClass ?? getDefaultClassForEdition(system),
    author: author.trim() || 'Community Creator',
    updatedAt: new Date().toISOString().slice(0, 10),
    blocks: createBlocksForPreset(preset, system),
  };
}
