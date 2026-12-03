import {
  formatSpellLevelTitle,
  getDefaultClassForEdition,
  getMaxSpellLevelForEdition,
} from '../data/classSpellLists';
import {
  EQUIPMENT_CATALOG,
  type EquipmentCatalogItem,
} from '../data/characterBuilderData';
import { EXTRA_MAGIC_EQUIPMENT } from '../data/compendiumExtrasData';
import { getEditionSkillCatalog } from '../engine/builderWizardLogic';
import {
  classifyArmorSubcategory,
  getRulebookArmorDetails,
  getRulebookWeaponDetails,
} from '../engine/equipmentTableHelpers';
import type { AbilityKey, GameSystem } from '../types/ttrpg';

export type SheetBlockType =
  | 'identity'
  | 'abilities'
  | 'vitals'
  | 'saves'
  | 'skills'
  | 'attacks'
  | 'armor'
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
export type SnapResolution = 'free' | 'half' | 'full';
/** Sheet column span in physical page-column units (0.5..4 in 0.25 increments) */
export type GridSpan = number;
/** Sheet row span for outer blocks (0.5..8 in 0.25 increments — up to a full US Letter page) */
export type BlockRowSpan = number;
/** 1-indexed Snap-and-Play column start (1..4.75 in 0.25 increments) */
export type GridColStart = number;
/** Modular bubble row span (0.5..6 in 0.25 increments) */
export type BubbleRowSpan = number;

export const MAX_BLOCK_COL_SPAN = 4;
export const MAX_BLOCK_ROW_SPAN = 8;
export const MAX_BUBBLE_ROW_SPAN = 6;

export interface WidgetSizePreset {
  label: string;
  colSpan: GridSpan;
  rowSpan: BlockRowSpan;
}

export interface BubbleSizePreset {
  label: string;
  colSpan: GridSpan;
  rowSpan: BubbleRowSpan;
}

/**
 * Widget sizes on the 4-column sheet grid (including tall sizes beyond 4×4 up to full 8-row page height).
 */
export const WIDGET_SIZE_PRESETS: WidgetSizePreset[] = [
  { label: '0.5×1', colSpan: 0.5, rowSpan: 1 },
  { label: '1×0.5', colSpan: 1, rowSpan: 0.5 },
  { label: '1×1', colSpan: 1, rowSpan: 1 },
  { label: '1.5×1', colSpan: 1.5, rowSpan: 1 },
  { label: '1.5×1.5', colSpan: 1.5, rowSpan: 1.5 },
  { label: '1.5×2', colSpan: 1.5, rowSpan: 2 },
  { label: '2×0.5', colSpan: 2, rowSpan: 0.5 },
  { label: '2×1', colSpan: 2, rowSpan: 1 },
  { label: '2×1.5', colSpan: 2, rowSpan: 1.5 },
  { label: '2×2', colSpan: 2, rowSpan: 2 },
  { label: '2×2.5', colSpan: 2, rowSpan: 2.5 },
  { label: '2×3', colSpan: 2, rowSpan: 3 },
  { label: '2×4', colSpan: 2, rowSpan: 4 },
  { label: '2×5', colSpan: 2, rowSpan: 5 },
  { label: '2×6', colSpan: 2, rowSpan: 6 },
  { label: '2.5×1.5', colSpan: 2.5, rowSpan: 1.5 },
  { label: '2.5×2', colSpan: 2.5, rowSpan: 2 },
  { label: '3×1.5', colSpan: 3, rowSpan: 1.5 },
  { label: '3×2', colSpan: 3, rowSpan: 2 },
  { label: '3×5', colSpan: 3, rowSpan: 5 },
  { label: '3.5×2', colSpan: 3.5, rowSpan: 2 },
  { label: '4×0.5', colSpan: 4, rowSpan: 0.5 },
  { label: '4×1', colSpan: 4, rowSpan: 1 },
  { label: '4×1.5', colSpan: 4, rowSpan: 1.5 },
  { label: '4×2', colSpan: 4, rowSpan: 2 },
  { label: '4×2.5', colSpan: 4, rowSpan: 2.5 },
  { label: '4×3', colSpan: 4, rowSpan: 3 },
  { label: '4×4', colSpan: 4, rowSpan: 4 },
  { label: '4×5', colSpan: 4, rowSpan: 5 },
  { label: '4×6', colSpan: 4, rowSpan: 6 },
  { label: '4×8', colSpan: 4, rowSpan: 8 },
];

/**
 * Modular bubble sizes in physical page-column units inside any block (automatically filtered to <= block.colSpan).
 */
export const BUBBLE_SIZE_PRESETS: BubbleSizePreset[] = [
  { label: '0.5×1', colSpan: 0.5, rowSpan: 1 },
  { label: '1×1', colSpan: 1, rowSpan: 1 },
  { label: '1.5×1', colSpan: 1.5, rowSpan: 1 },
  { label: '2×1', colSpan: 2, rowSpan: 1 },
  { label: '2.5×1', colSpan: 2.5, rowSpan: 1 },
  { label: '3×1', colSpan: 3, rowSpan: 1 },
  { label: '3.5×1', colSpan: 3.5, rowSpan: 1 },
  { label: '4×1', colSpan: 4, rowSpan: 1 },
  { label: '1×1.5', colSpan: 1, rowSpan: 1.5 },
  { label: '1.5×1.5', colSpan: 1.5, rowSpan: 1.5 },
  { label: '2×1.5', colSpan: 2, rowSpan: 1.5 },
  { label: '2×2', colSpan: 2, rowSpan: 2 },
  { label: '2×3', colSpan: 2, rowSpan: 3 },
  { label: '4×2', colSpan: 4, rowSpan: 2 },
  { label: '4×3', colSpan: 4, rowSpan: 3 },
];

export const CURRENCY_WRITEIN_BUBBLE_ID = '__currency_writein__';

export interface SheetStatRow {
  id: string;
  label: string;
  value: string;
  meta?: string;
  /** Physical bubble width in page-column units (0.5..parentBlock.colSpan in 0.25 steps) */
  colSpan?: GridSpan;
  /** Modular bubble height (0.5..6 in 0.25 steps) */
  rowSpan?: BubbleRowSpan;
  /** Explicit 1-indexed Snap-and-Play column start (1..parentBlock.colSpan in 0.25 steps) */
  colStart?: GridColStart;
  /** Explicit 1-indexed Snap-and-Play row start (1..36 in 0.25 steps) */
  rowStart?: number;
  /** Skill metadata for edition-aware Skills block */
  skillAbility?: AbilityKey;
  isProficient?: boolean;
  isClassSkill?: boolean;
  skillRanks?: number;
  /** Armor / shield metadata for automatic AC computation */
  equipped?: boolean;
  armorBaseAc?: number;
  armorMaxDex?: number | null;
  armorItemBonus?: number;
  armorShieldBonus?: number;
  armorCategory?: 'light' | 'medium' | 'heavy' | 'shield';
  /** Manual override marker (e.g. if user manually types over Auto-AC in Combat Vitals) */
  manualOverride?: boolean;
}

export interface CustomSheetSubBlock {
  id: string;
  title: string;
  rows: SheetStatRow[];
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
  prepared?: boolean;
  sourceBook?: string;
  description: string;
  colSpan?: GridSpan;
  rowSpan?: BubbleRowSpan;
  colStart?: GridColStart;
  rowStart?: number;
}

export interface CustomSheetBlock {
  id: string;
  type: SheetBlockType;
  title: string;
  /** Legacy width flag kept synced for backward compatibility */
  width: SheetBlockWidth;
  /** Widget width in page grid columns (0.5..4 in 0.25 steps) */
  colSpan: GridSpan;
  /** Widget height in page grid rows (0.5..8 in 0.25 steps) */
  rowSpan: BlockRowSpan;
  /** Explicit 1-indexed Snap-and-Play column start (1..4.75 in 0.25 steps) */
  colStart?: GridColStart;
  /** Explicit 1-indexed Snap-and-Play row start (1..48 in 0.25 steps) */
  rowStart?: number;
  rows: SheetStatRow[];
  /** Optional organizational sub-blocks inside this block (e.g., "Class Features" with child bubbles) */
  subBlocks?: CustomSheetSubBlock[];
  notesText?: string;
  /** Editable heading for notes / currency write-in bubble */
  notesTitle?: string;
  /** Modular bubble size & snap position for Currency write-in bubble */
  notesColSpan?: GridSpan;
  notesRowSpan?: BubbleRowSpan;
  notesColStart?: GridColStart;
  notesRowStart?: number;
  /** Dedicated single-level spell block properties */
  spellLevel?: number;
  spellSlotsTotal?: string;
  /** Number of known spells for this spell level (shown on right side of block title) */
  spellsKnownCount?: string;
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
  defaultRowSpan: BlockRowSpan;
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
    description: 'Armor Class (auto-synced with Armor block), HP, Initiative, Speed, and Hero Points.',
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
    title: 'Skills',
    description: 'Full edition skill list with proficiency & Class Skill toggles and live totals.',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 4,
  },
  {
    type: 'attacks',
    title: 'Attacks & Weapons',
    description: 'Edition weapons with catalog picker, hit bonuses, damage dice, and masteries.',
    defaultWidth: 'full',
    defaultColSpan: 4,
    defaultRowSpan: 2,
  },
  {
    type: 'armor',
    title: 'Armor & Shields',
    description: 'Edition armor & shields with catalog picker and automatic AC calculation.',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 2,
  },
  {
    type: 'spell-level',
    title: 'Spell Level Block',
    description:
      'Holds 1 spell level at a time with Known & Slots in the title bar and Prepared toggles.',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 3,
  },
  {
    type: 'spells',
    title: 'Spellcasting Stats',
    description: 'Spell Save DC, spell attack bonus, casting ability, and focus (up to 2 blocks for multiclassing).',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 2,
  },
  {
    type: 'features',
    title: 'Features, Feats & Traits',
    description: 'Class features, ancestry abilities, feats, and sub-blocks for grouping traits.',
    defaultWidth: 'half',
    defaultColSpan: 2,
    defaultRowSpan: 2,
  },
  {
    type: 'inventory',
    title: 'Equipment & Inventory',
    description: 'Carried gear with edition catalog picker, weight/bulk, and attuned items.',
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

export const GRID_HALF_SUBDIVISIONS = 2;
export const GRID_QUARTER_SUBDIVISIONS = 4;

export function spanToHalfTracks(span: number): number {
  return Math.max(1, Math.round(span * GRID_HALF_SUBDIVISIONS));
}

export function halfTracksToSpan(tracks: number): number {
  return Math.max(1, Math.round(tracks)) / GRID_HALF_SUBDIVISIONS;
}

export function startToHalfTrack(start: number): number {
  return Math.max(1, Math.round((start - 1) * GRID_HALF_SUBDIVISIONS) + 1);
}

export function halfTrackToStart(track: number): number {
  return 1 + (Math.max(1, Math.round(track)) - 1) / GRID_HALF_SUBDIVISIONS;
}

export function spanToQuarterTracks(span: number): number {
  return Math.max(1, Math.round(span * GRID_QUARTER_SUBDIVISIONS));
}

export function quarterTracksToSpan(tracks: number): number {
  return Math.max(1, Math.round(tracks)) / GRID_QUARTER_SUBDIVISIONS;
}

export function startToQuarterTrack(start: number): number {
  return Math.max(1, Math.round((start - 1) * GRID_QUARTER_SUBDIVISIONS) + 1);
}

export function quarterTrackToStart(track: number): number {
  return 1 + (Math.max(1, Math.round(track)) - 1) / GRID_QUARTER_SUBDIVISIONS;
}

function stepForSnapMode(snapMode: SnapResolution): number {
  if (snapMode === 'full') return 1;
  if (snapMode === 'half') return 0.5;
  return 0.25;
}

function roundToQuarter(value: number): number {
  return Math.round(value * GRID_QUARTER_SUBDIVISIONS) / GRID_QUARTER_SUBDIVISIONS;
}

export function clampGridSpan(
  value: number,
  snapMode: SnapResolution = 'free',
  maxCols = MAX_BLOCK_COL_SPAN
): GridSpan {
  const step = stepForSnapMode(snapMode);
  const minSpan = snapMode === 'full' ? 1 : 0.5;
  const safeMax = Math.max(minSpan, roundToQuarter(maxCols));
  const safe = Number.isFinite(value) ? value : minSpan;
  const snapped = Math.round(safe / step) * step;
  const clamped = Math.max(minSpan, Math.min(safeMax, snapped));
  return roundToQuarter(clamped);
}

export function clampBlockRowSpan(
  value: number,
  snapMode: SnapResolution = 'free'
): BlockRowSpan {
  const step = stepForSnapMode(snapMode);
  const minSpan = snapMode === 'full' ? 1 : 0.5;
  const safe = Number.isFinite(value) ? value : 1;
  const snapped = Math.round(safe / step) * step;
  const clamped = Math.max(minSpan, Math.min(MAX_BLOCK_ROW_SPAN, snapped));
  return roundToQuarter(clamped);
}

export function clampBubbleRowSpan(
  value: number,
  snapMode: SnapResolution = 'free'
): BubbleRowSpan {
  const step = stepForSnapMode(snapMode);
  const minSpan = snapMode === 'full' ? 1 : 0.5;
  const safe = Number.isFinite(value) ? value : 1;
  const snapped = Math.round(safe / step) * step;
  const clamped = Math.max(minSpan, Math.min(MAX_BUBBLE_ROW_SPAN, snapped));
  return roundToQuarter(clamped);
}

/**
 * Ensures an interior bubble keeps its exact physical width when its parent block widens/narrows,
 * clamping ONLY when the parent block becomes narrower than the bubble.
 */
export function clampBubbleColSpanToParent(
  bubbleColSpan: number,
  parentColSpan: number,
  snapMode: SnapResolution = 'free'
): GridSpan {
  const safeParent = Math.max(0.5, roundToQuarter(parentColSpan));
  const clamped = clampGridSpan(bubbleColSpan, snapMode, safeParent);
  return Math.min(clamped, safeParent);
}

export function clampRowStart(
  value: number,
  maxRow = 36,
  snapMode: SnapResolution = 'free'
): number {
  if (!Number.isFinite(value) || value < 1) return 1;
  const step = stepForSnapMode(snapMode);
  const snapped = 1 + Math.round((value - 1) / step) * step;
  const clamped = Math.max(1, Math.min(maxRow, snapped));
  return roundToQuarter(clamped);
}

export function clampColStartForSpan(
  colStart: number,
  colSpan: GridSpan,
  totalCols = 4,
  snapMode: SnapResolution = 'free'
): GridColStart {
  const totalTracks = Math.max(2, spanToQuarterTracks(totalCols));
  const spanTracks = Math.min(totalTracks, spanToQuarterTracks(colSpan));
  const maxStartTrack = Math.max(1, totalTracks - spanTracks + 1);
  if (!Number.isFinite(colStart) || colStart < 1) return 1;
  const step = stepForSnapMode(snapMode);
  const snappedStart = 1 + Math.round((colStart - 1) / step) * step;
  const rawTrack = startToQuarterTrack(snappedStart);
  const clampedTrack = Math.max(1, Math.min(maxStartTrack, rawTrack));
  return quarterTrackToStart(clampedTrack);
}

/**
 * Magnetically snaps a target edge (start + span) to any adjacent sibling's edge when within threshold.
 */
export function snapSpanToAdjacentEdges(
  rawSpan: number,
  startPos: number,
  siblingEdges: number[] | undefined,
  minSpan: number,
  maxSpan: number,
  threshold = 0.22
): number {
  if (!siblingEdges || siblingEdges.length === 0) return rawSpan;
  const rawEnd = startPos + rawSpan;
  let bestSpan = rawSpan;
  let bestDist = threshold;
  for (const edge of siblingEdges) {
    const dist = Math.abs(rawEnd - edge);
    if (dist <= bestDist) {
      const candidateSpan = roundToQuarter(edge - startPos);
      if (candidateSpan >= minSpan && candidateSpan <= maxSpan) {
        bestDist = dist;
        bestSpan = candidateSpan;
      }
    }
  }
  return bestSpan;
}

/**
 * Magnetically snaps a dragged item's start or end edge to adjacent sibling edges when within threshold.
 */
export function snapStartToAdjacentEdges(
  rawStart: number,
  span: number,
  siblingEdges: number[] | undefined,
  minStart: number,
  maxStart: number,
  threshold = 0.22
): number {
  if (!siblingEdges || siblingEdges.length === 0) return rawStart;
  let bestStart = rawStart;
  let bestDist = threshold;
  for (const edge of siblingEdges) {
    // Snap leading edge to sibling edge
    const leadDist = Math.abs(rawStart - edge);
    if (leadDist <= bestDist) {
      const candidate = roundToQuarter(edge);
      if (candidate >= minStart && candidate <= maxStart) {
        bestDist = leadDist;
        bestStart = candidate;
      }
    }
    // Snap trailing edge to sibling edge
    const trailDist = Math.abs(rawStart + span - edge);
    if (trailDist <= bestDist) {
      const candidate = roundToQuarter(edge - span);
      if (candidate >= minStart && candidate <= maxStart) {
        bestDist = trailDist;
        bestStart = candidate;
      }
    }
  }
  return bestStart;
}

export interface SnapBoardItem {
  id: string;
  colSpan: GridSpan;
  rowSpan: BubbleRowSpan;
  colStart?: GridColStart;
  rowStart?: number;
}

export interface ResolvedSnapPlacement {
  id: string;
  colStart: GridColStart;
  rowStart: number;
  colSpan: GridSpan;
  rowSpan: BubbleRowSpan;
}

export interface ResolvedBubbleGridLayout {
  placements: Record<string, ResolvedSnapPlacement>;
  ordered: ResolvedSnapPlacement[];
  totalRows: number;
  totalCols: number;
  hasGaps: boolean;
}

interface TrackRect {
  colTrack: number;
  rowTrack: number;
  colTracks: number;
  rowTracks: number;
}

function toQuarterTrackRect(item: {
  colStart: number;
  rowStart: number;
  colSpan: number;
  rowSpan: number;
}): TrackRect {
  return {
    colTrack: startToQuarterTrack(item.colStart),
    rowTrack: startToQuarterTrack(item.rowStart),
    colTracks: spanToQuarterTracks(item.colSpan),
    rowTracks: spanToQuarterTracks(item.rowSpan),
  };
}

function rectsOverlap(
  a: { colStart: number; rowStart: number; colSpan: number; rowSpan: number },
  b: { colStart: number; rowStart: number; colSpan: number; rowSpan: number }
): boolean {
  const ar = toQuarterTrackRect(a);
  const br = toQuarterTrackRect(b);
  const aColEnd = ar.colTrack + ar.colTracks - 1;
  const aRowEnd = ar.rowTrack + ar.rowTracks - 1;
  const bColEnd = br.colTrack + br.colTracks - 1;
  const bRowEnd = br.rowTrack + br.rowTracks - 1;
  return !(
    aColEnd < br.colTrack ||
    bColEnd < ar.colTrack ||
    aRowEnd < br.rowTrack ||
    bRowEnd < ar.rowTrack
  );
}

function canFitTracks(
  occupied: Set<string>,
  colTrack: number,
  rowTrack: number,
  colTracks: number,
  rowTracks: number,
  totalColTracks: number
): boolean {
  if (colTrack < 1 || rowTrack < 1 || colTrack + colTracks - 1 > totalColTracks) {
    return false;
  }
  for (let r = rowTrack; r < rowTrack + rowTracks; r++) {
    for (let c = colTrack; c < colTrack + colTracks; c++) {
      if (occupied.has(`${c},${r}`)) return false;
    }
  }
  return true;
}

function markOccupiedTracks(
  occupied: Set<string>,
  colTrack: number,
  rowTrack: number,
  colTracks: number,
  rowTracks: number
): void {
  for (let r = rowTrack; r < rowTrack + rowTracks; r++) {
    for (let c = colTrack; c < colTrack + colTracks; c++) {
      occupied.add(`${c},${r}`);
    }
  }
}

function findFirstOpenTrackSlot(
  occupied: Set<string>,
  colTracks: number,
  rowTracks: number,
  totalColTracks: number,
  startRowTrack = 1,
  maxRowTrack = 192,
  colTrackStep = 1,
  rowTrackStep = 1
): { colTrack: number; rowTrack: number } {
  const maxStartCol = Math.max(1, totalColTracks - colTracks + 1);
  const safeStartRow = Math.max(1, startRowTrack);
  for (let r = safeStartRow; r <= maxRowTrack; r += rowTrackStep) {
    for (let c = 1; c <= maxStartCol; c += colTrackStep) {
      if (canFitTracks(occupied, c, r, colTracks, rowTracks, totalColTracks)) {
        return { colTrack: c, rowTrack: r };
      }
    }
  }
  if (safeStartRow > 1) {
    for (let r = 1; r < safeStartRow; r += 1) {
      for (let c = 1; c <= maxStartCol; c += 1) {
        if (canFitTracks(occupied, c, r, colTracks, rowTracks, totalColTracks)) {
          return { colTrack: c, rowTrack: r };
        }
      }
    }
  }
  return { colTrack: 1, rowTrack: maxRowTrack };
}

export const MAX_SHEET_BLOCK_ROWS = 48;

export interface BlockSnapBoardItem {
  id: string;
  colSpan: GridSpan;
  rowSpan: BlockRowSpan;
  colStart?: GridColStart;
  rowStart?: number;
}

export interface ResolvedBlockSnapPlacement {
  id: string;
  colStart: GridColStart;
  rowStart: number;
  colSpan: GridSpan;
  rowSpan: BlockRowSpan;
}

export interface ResolvedSheetBlockGridLayout {
  placements: Record<string, ResolvedBlockSnapPlacement>;
  ordered: ResolvedBlockSnapPlacement[];
  totalRows: number;
  hasGaps: boolean;
}

/**
 * Resolves a collision-free 2D snap-and-play layout for outer sheet blocks on a 4-column
 * (16 quarter-track) board. Supports rowSpan up to 8 (full US Letter page) and 0.25-unit precision.
 */
export function resolveSheetBlockGridLayout(
  items: BlockSnapBoardItem[],
  totalCols = 4
): ResolvedSheetBlockGridLayout {
  const totalColTracks = Math.max(2, spanToQuarterTracks(totalCols));
  const maxRowTrack = MAX_SHEET_BLOCK_ROWS * GRID_QUARTER_SUBDIVISIONS;
  const occupied = new Set<string>();
  const placements: Record<string, ResolvedBlockSnapPlacement> = {};
  const deferred: BlockSnapBoardItem[] = [];

  for (const item of items) {
    const colSpan = clampGridSpan(item.colSpan, 'free', totalCols);
    const rowSpan = clampBlockRowSpan(item.rowSpan, 'free');
    if (typeof item.colStart === 'number' && typeof item.rowStart === 'number') {
      const colStart = clampColStartForSpan(item.colStart, colSpan, totalCols, 'free');
      const rowStart = clampRowStart(item.rowStart, MAX_SHEET_BLOCK_ROWS, 'free');
      const rect = toQuarterTrackRect({ colStart, rowStart, colSpan, rowSpan });
      if (
        canFitTracks(
          occupied,
          rect.colTrack,
          rect.rowTrack,
          rect.colTracks,
          rect.rowTracks,
          totalColTracks
        )
      ) {
        markOccupiedTracks(
          occupied,
          rect.colTrack,
          rect.rowTrack,
          rect.colTracks,
          rect.rowTracks
        );
        placements[item.id] = { id: item.id, colStart, rowStart, colSpan, rowSpan };
        continue;
      }
    }
    deferred.push({ ...item, colSpan, rowSpan });
  }

  for (const item of deferred) {
    const colTracks = spanToQuarterTracks(item.colSpan);
    const rowTracks = spanToQuarterTracks(item.rowSpan);
    const isWholeSpan = colTracks % 4 === 0 && rowTracks % 4 === 0;
    const isHalfSpan = colTracks % 2 === 0 && rowTracks % 2 === 0;
    const preferredStep = isWholeSpan ? 4 : isHalfSpan ? 2 : 1;
    let slot = findFirstOpenTrackSlot(
      occupied,
      colTracks,
      rowTracks,
      totalColTracks,
      1,
      maxRowTrack,
      preferredStep,
      preferredStep
    );
    if (
      !canFitTracks(
        occupied,
        slot.colTrack,
        slot.rowTrack,
        colTracks,
        rowTracks,
        totalColTracks
      )
    ) {
      slot = findFirstOpenTrackSlot(
        occupied,
        colTracks,
        rowTracks,
        totalColTracks,
        1,
        maxRowTrack,
        1,
        1
      );
    }
    markOccupiedTracks(occupied, slot.colTrack, slot.rowTrack, colTracks, rowTracks);
    placements[item.id] = {
      id: item.id,
      colStart: quarterTrackToStart(slot.colTrack),
      rowStart: quarterTrackToStart(slot.rowTrack),
      colSpan: item.colSpan,
      rowSpan: item.rowSpan,
    };
  }

  const ordered = Object.values(placements).sort((a, b) =>
    a.rowStart !== b.rowStart ? a.rowStart - b.rowStart : a.colStart - b.colStart
  );
  const totalRows = ordered.reduce(
    (max, p) => Math.max(max, Math.ceil(p.rowStart + p.rowSpan - 1)),
    1
  );

  const compactOccupied = new Set<string>();
  let hasGaps = false;
  for (const p of ordered) {
    const colTracks = spanToQuarterTracks(p.colSpan);
    const rowTracks = spanToQuarterTracks(p.rowSpan);
    const best = findFirstOpenTrackSlot(
      compactOccupied,
      colTracks,
      rowTracks,
      totalColTracks,
      1,
      maxRowTrack,
      1,
      1
    );
    markOccupiedTracks(compactOccupied, best.colTrack, best.rowTrack, colTracks, rowTracks);
    const bestRow = quarterTrackToStart(best.rowTrack);
    const bestCol = quarterTrackToStart(best.colTrack);
    if (bestRow < p.rowStart || (bestRow === p.rowStart && bestCol < p.colStart)) {
      hasGaps = true;
    }
  }

  return { placements, ordered, totalRows, hasGaps };
}

/**
 * Maps a pointer drag over the 4-column printable sheet grid to the nearest valid
 * block snap slot, supporting free 0.25-unit movement with magnetic snap to adjacent blocks,
 * ½-unit half-snap, or 1-unit full snap.
 */
export function computeBlockSnapTargetCell(params: {
  pointerX: number;
  pointerY: number;
  gridLeft: number;
  gridTop: number;
  gridWidth: number;
  colSpan: GridSpan;
  rowSpan: BlockRowSpan;
  rowUnitPx: number;
  gapPx: number;
  maxRows: number;
  grabOffsetX?: number;
  grabOffsetY?: number;
  totalCols?: number;
  snapMode?: SnapResolution;
  siblingColEdges?: number[];
  siblingRowEdges?: number[];
}): { colStart: GridColStart; rowStart: number } {
  const totalCols = params.totalCols ?? 4;
  const snapMode: SnapResolution = params.snapMode ?? 'half';
  const safeGridWidth = Math.max(160, params.gridWidth);
  const fullColStep = (safeGridWidth + params.gapPx) / totalCols;
  const fullRowStep = Math.max(60, params.rowUnitPx + params.gapPx);
  const relX = params.pointerX - params.gridLeft - (params.grabOffsetX ?? 0);
  const relY = params.pointerY - params.gridTop - (params.grabOffsetY ?? 0);

  const maxRow = Math.min(MAX_SHEET_BLOCK_ROWS, Math.max(1, params.maxRows + 1));
  const maxColStart = Math.max(1, totalCols - params.colSpan + 1);

  if (snapMode === 'free') {
    const rawCol = 1 + relX / fullColStep;
    const rawRow = 1 + relY / fullRowStep;
    const magCol = snapStartToAdjacentEdges(
      rawCol,
      params.colSpan,
      params.siblingColEdges,
      1,
      maxColStart
    );
    const magRow = snapStartToAdjacentEdges(
      rawRow,
      params.rowSpan,
      params.siblingRowEdges,
      1,
      maxRow
    );
    return {
      colStart: clampColStartForSpan(magCol, params.colSpan, totalCols, 'free'),
      rowStart: clampRowStart(magRow, maxRow, 'free'),
    };
  }

  if (snapMode === 'half') {
    const halfColStep = fullColStep / GRID_HALF_SUBDIVISIONS;
    const halfRowStep = fullRowStep / GRID_HALF_SUBDIVISIONS;
    const rawColTrack = Math.round(relX / halfColStep) + 1;
    const rawRowTrack = Math.round(relY / halfRowStep) + 1;
    return {
      colStart: clampColStartForSpan(
        halfTrackToStart(Math.max(1, rawColTrack)),
        params.colSpan,
        totalCols,
        'half'
      ),
      rowStart: clampRowStart(
        halfTrackToStart(Math.max(1, rawRowTrack)),
        maxRow,
        'half'
      ),
    };
  }

  const rawCol = Math.round(relX / fullColStep) + 1;
  const rawRow = Math.round(relY / fullRowStep) + 1;
  return {
    colStart: clampColStartForSpan(rawCol, params.colSpan, totalCols, 'full'),
    rowStart: clampRowStart(rawRow, maxRow, 'full'),
  };
}

/**
 * Snaps a dragged sheet block into (targetColStart, targetRowStart) on the 4-column
 * printable board without ever mutating any block's size.
 */
export function snapSheetBlockToCell(
  items: BlockSnapBoardItem[],
  draggedId: string,
  targetColStart: number,
  targetRowStart: number,
  totalCols = 4
): Record<string, ResolvedBlockSnapPlacement> {
  const totalColTracks = Math.max(2, spanToQuarterTracks(totalCols));
  const maxRowTrack = MAX_SHEET_BLOCK_ROWS * GRID_QUARTER_SUBDIVISIONS;
  const current = resolveSheetBlockGridLayout(items, totalCols);
  const orig = current.placements[draggedId];
  if (!orig) return current.placements;

  const targetCol = clampColStartForSpan(targetColStart, orig.colSpan, totalCols, 'free');
  const targetRow = clampRowStart(targetRowStart, MAX_SHEET_BLOCK_ROWS, 'free');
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
  const draggedRect = toQuarterTrackRect(nextDragged);
  markOccupiedTracks(
    occupied,
    draggedRect.colTrack,
    draggedRect.rowTrack,
    draggedRect.colTracks,
    draggedRect.rowTracks
  );

  for (const p of nonColliding) {
    const r = toQuarterTrackRect(p);
    markOccupiedTracks(occupied, r.colTrack, r.rowTrack, r.colTracks, r.rowTracks);
    nextPlacements[p.id] = { ...p };
  }

  if (colliding.length === 1) {
    const neighbor = colliding[0];
    const swapCol = clampColStartForSpan(orig.colStart, neighbor.colSpan, totalCols, 'free');
    const swapRow = orig.rowStart;
    const swapRect = toQuarterTrackRect({
      colStart: swapCol,
      rowStart: swapRow,
      colSpan: neighbor.colSpan,
      rowSpan: neighbor.rowSpan,
    });
    if (
      canFitTracks(
        occupied,
        swapRect.colTrack,
        swapRect.rowTrack,
        swapRect.colTracks,
        swapRect.rowTracks,
        totalColTracks
      )
    ) {
      markOccupiedTracks(
        occupied,
        swapRect.colTrack,
        swapRect.rowTrack,
        swapRect.colTracks,
        swapRect.rowTracks
      );
      nextPlacements[neighbor.id] = {
        ...neighbor,
        colStart: swapCol,
        rowStart: swapRow,
      };
      return nextPlacements;
    }
  }

  for (const neighbor of colliding) {
    const colTracks = spanToQuarterTracks(neighbor.colSpan);
    const rowTracks = spanToQuarterTracks(neighbor.rowSpan);
    const preferredStartRowTrack = Math.max(
      startToQuarterTrack(neighbor.rowStart),
      draggedRect.rowTrack
    );
    const slot = findFirstOpenTrackSlot(
      occupied,
      colTracks,
      rowTracks,
      totalColTracks,
      preferredStartRowTrack,
      maxRowTrack,
      1,
      1
    );
    markOccupiedTracks(occupied, slot.colTrack, slot.rowTrack, colTracks, rowTracks);
    nextPlacements[neighbor.id] = {
      ...neighbor,
      colStart: quarterTrackToStart(slot.colTrack),
      rowStart: quarterTrackToStart(slot.rowTrack),
    };
  }

  return nextPlacements;
}

export function packSheetBlocksCompact(
  items: BlockSnapBoardItem[],
  totalCols = 4
): Record<string, ResolvedBlockSnapPlacement> {
  const totalColTracks = Math.max(2, spanToQuarterTracks(totalCols));
  const maxRowTrack = MAX_SHEET_BLOCK_ROWS * GRID_QUARTER_SUBDIVISIONS;
  const current = resolveSheetBlockGridLayout(items, totalCols);
  const occupied = new Set<string>();
  const packed: Record<string, ResolvedBlockSnapPlacement> = {};
  for (const p of current.ordered) {
    const colTracks = spanToQuarterTracks(p.colSpan);
    const rowTracks = spanToQuarterTracks(p.rowSpan);
    const slot = findFirstOpenTrackSlot(
      occupied,
      colTracks,
      rowTracks,
      totalColTracks,
      1,
      maxRowTrack,
      1,
      1
    );
    markOccupiedTracks(occupied, slot.colTrack, slot.rowTrack, colTracks, rowTracks);
    packed[p.id] = {
      ...p,
      colStart: quarterTrackToStart(slot.colTrack),
      rowStart: quarterTrackToStart(slot.rowTrack),
    };
  }
  return packed;
}

/**
 * Resolves a collision-free 2D snap-and-play layout for interior bubbles.
 * `totalCols` equals the parent block's `colSpan` (defaulting to 4 for standalone tests),
 * so interior bubbles keep their exact physical width without shrinking when the parent block resizes,
 * clamping only if a bubble is wider than its parent block.
 */
export function resolveBubbleGridLayout(
  items: SnapBoardItem[],
  totalCols = 4
): ResolvedBubbleGridLayout {
  const safeTotalCols = Math.max(0.5, roundToQuarter(totalCols));
  const totalColTracks = Math.max(2, spanToQuarterTracks(safeTotalCols));
  const maxRowTrack = 36 * GRID_QUARTER_SUBDIVISIONS;
  const occupied = new Set<string>();
  const placements: Record<string, ResolvedSnapPlacement> = {};
  const deferred: SnapBoardItem[] = [];

  for (const item of items) {
    const colSpan = clampBubbleColSpanToParent(item.colSpan, safeTotalCols, 'free');
    const rowSpan = clampBubbleRowSpan(item.rowSpan, 'free');
    if (typeof item.colStart === 'number' && typeof item.rowStart === 'number') {
      const colStart = clampColStartForSpan(item.colStart, colSpan, safeTotalCols, 'free');
      const rowStart = clampRowStart(item.rowStart, 36, 'free');
      const rect = toQuarterTrackRect({ colStart, rowStart, colSpan, rowSpan });
      if (
        canFitTracks(
          occupied,
          rect.colTrack,
          rect.rowTrack,
          rect.colTracks,
          rect.rowTracks,
          totalColTracks
        )
      ) {
        markOccupiedTracks(
          occupied,
          rect.colTrack,
          rect.rowTrack,
          rect.colTracks,
          rect.rowTracks
        );
        placements[item.id] = { id: item.id, colStart, rowStart, colSpan, rowSpan };
        continue;
      }
    }
    deferred.push({ ...item, colSpan, rowSpan });
  }

  for (const item of deferred) {
    const colTracks = spanToQuarterTracks(item.colSpan);
    const rowTracks = spanToQuarterTracks(item.rowSpan);
    const isWholeSpan = colTracks % 4 === 0 && rowTracks % 4 === 0;
    const isHalfSpan = colTracks % 2 === 0 && rowTracks % 2 === 0;
    const preferredStep = isWholeSpan ? 4 : isHalfSpan ? 2 : 1;
    let slot = findFirstOpenTrackSlot(
      occupied,
      colTracks,
      rowTracks,
      totalColTracks,
      1,
      maxRowTrack,
      preferredStep,
      preferredStep
    );
    if (
      !canFitTracks(
        occupied,
        slot.colTrack,
        slot.rowTrack,
        colTracks,
        rowTracks,
        totalColTracks
      )
    ) {
      slot = findFirstOpenTrackSlot(
        occupied,
        colTracks,
        rowTracks,
        totalColTracks,
        1,
        maxRowTrack,
        1,
        1
      );
    }
    markOccupiedTracks(occupied, slot.colTrack, slot.rowTrack, colTracks, rowTracks);
    placements[item.id] = {
      id: item.id,
      colStart: quarterTrackToStart(slot.colTrack),
      rowStart: quarterTrackToStart(slot.rowTrack),
      colSpan: item.colSpan,
      rowSpan: item.rowSpan,
    };
  }

  const ordered = Object.values(placements).sort((a, b) =>
    a.rowStart !== b.rowStart ? a.rowStart - b.rowStart : a.colStart - b.colStart
  );
  const totalRows = ordered.reduce(
    (max, p) => Math.max(max, Math.ceil(p.rowStart + p.rowSpan - 1)),
    1
  );

  const compactOccupied = new Set<string>();
  let hasGaps = false;
  for (const p of ordered) {
    const colTracks = spanToQuarterTracks(p.colSpan);
    const rowTracks = spanToQuarterTracks(p.rowSpan);
    const best = findFirstOpenTrackSlot(
      compactOccupied,
      colTracks,
      rowTracks,
      totalColTracks,
      1,
      maxRowTrack,
      1,
      1
    );
    markOccupiedTracks(compactOccupied, best.colTrack, best.rowTrack, colTracks, rowTracks);
    const bestRow = quarterTrackToStart(best.rowTrack);
    const bestCol = quarterTrackToStart(best.colTrack);
    if (bestRow < p.rowStart || (bestRow === p.rowStart && bestCol < p.colStart)) {
      hasGaps = true;
    }
  }

  return { placements, ordered, totalRows, totalCols: safeTotalCols, hasGaps };
}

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
  snapMode?: SnapResolution;
  siblingColEdges?: number[];
  siblingRowEdges?: number[];
}): { colStart: GridColStart; rowStart: number } {
  const totalCols = Math.max(0.5, params.totalCols ?? 4);
  const snapMode: SnapResolution = params.snapMode ?? 'half';
  const safeGridWidth = Math.max(80, params.gridWidth);
  const fullColStep = (safeGridWidth + params.gapPx) / totalCols;
  const fullRowStep = Math.max(40, params.rowUnitPx + params.gapPx);
  const relX = params.pointerX - params.gridLeft - (params.grabOffsetX ?? 0);
  const relY = params.pointerY - params.gridTop - (params.grabOffsetY ?? 0);
  const maxRow = Math.min(36, Math.max(1, params.maxRows + 1));
  const maxColStart = Math.max(1, totalCols - params.colSpan + 1);

  if (snapMode === 'free') {
    const rawCol = 1 + relX / fullColStep;
    const rawRow = 1 + relY / fullRowStep;
    const magCol = snapStartToAdjacentEdges(
      rawCol,
      params.colSpan,
      params.siblingColEdges,
      1,
      maxColStart
    );
    const magRow = snapStartToAdjacentEdges(
      rawRow,
      params.rowSpan,
      params.siblingRowEdges,
      1,
      maxRow
    );
    return {
      colStart: clampColStartForSpan(magCol, params.colSpan, totalCols, 'free'),
      rowStart: clampRowStart(magRow, maxRow, 'free'),
    };
  }

  if (snapMode === 'half') {
    const halfColStep = fullColStep / GRID_HALF_SUBDIVISIONS;
    const halfRowStep = fullRowStep / GRID_HALF_SUBDIVISIONS;
    const rawColTrack = Math.round(relX / halfColStep) + 1;
    const rawRowTrack = Math.round(relY / halfRowStep) + 1;
    return {
      colStart: clampColStartForSpan(
        halfTrackToStart(Math.max(1, rawColTrack)),
        params.colSpan,
        totalCols,
        'half'
      ),
      rowStart: clampRowStart(
        halfTrackToStart(Math.max(1, rawRowTrack)),
        maxRow,
        'half'
      ),
    };
  }

  const rawCol = Math.round(relX / fullColStep) + 1;
  const rawRow = Math.round(relY / fullRowStep) + 1;
  return {
    colStart: clampColStartForSpan(rawCol, params.colSpan, totalCols, 'full'),
    rowStart: clampRowStart(rawRow, maxRow, 'full'),
  };
}

export function snapBubbleToCell(
  items: SnapBoardItem[],
  draggedId: string,
  targetColStart: number,
  targetRowStart: number,
  totalCols = 4
): Record<string, ResolvedSnapPlacement> {
  const safeTotalCols = Math.max(0.5, roundToQuarter(totalCols));
  const totalColTracks = Math.max(2, spanToQuarterTracks(safeTotalCols));
  const maxRowTrack = 36 * GRID_QUARTER_SUBDIVISIONS;
  const current = resolveBubbleGridLayout(items, safeTotalCols);
  const orig = current.placements[draggedId];
  if (!orig) return current.placements;

  const targetCol = clampColStartForSpan(targetColStart, orig.colSpan, safeTotalCols, 'free');
  const targetRow = clampRowStart(targetRowStart, 36, 'free');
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
  const draggedRect = toQuarterTrackRect(nextDragged);
  markOccupiedTracks(
    occupied,
    draggedRect.colTrack,
    draggedRect.rowTrack,
    draggedRect.colTracks,
    draggedRect.rowTracks
  );

  for (const p of nonColliding) {
    const r = toQuarterTrackRect(p);
    markOccupiedTracks(occupied, r.colTrack, r.rowTrack, r.colTracks, r.rowTracks);
    nextPlacements[p.id] = { ...p };
  }

  if (colliding.length === 1) {
    const neighbor = colliding[0];
    const swapCol = clampColStartForSpan(orig.colStart, neighbor.colSpan, safeTotalCols, 'free');
    const swapRow = orig.rowStart;
    const swapRect = toQuarterTrackRect({
      colStart: swapCol,
      rowStart: swapRow,
      colSpan: neighbor.colSpan,
      rowSpan: neighbor.rowSpan,
    });
    if (
      canFitTracks(
        occupied,
        swapRect.colTrack,
        swapRect.rowTrack,
        swapRect.colTracks,
        swapRect.rowTracks,
        totalColTracks
      )
    ) {
      markOccupiedTracks(
        occupied,
        swapRect.colTrack,
        swapRect.rowTrack,
        swapRect.colTracks,
        swapRect.rowTracks
      );
      nextPlacements[neighbor.id] = {
        ...neighbor,
        colStart: swapCol,
        rowStart: swapRow,
      };
      return nextPlacements;
    }
  }

  for (const neighbor of colliding) {
    const colTracks = spanToQuarterTracks(neighbor.colSpan);
    const rowTracks = spanToQuarterTracks(neighbor.rowSpan);
    const preferredStartRowTrack = Math.max(
      startToQuarterTrack(neighbor.rowStart),
      draggedRect.rowTrack
    );
    const slot = findFirstOpenTrackSlot(
      occupied,
      colTracks,
      rowTracks,
      totalColTracks,
      preferredStartRowTrack,
      maxRowTrack,
      1,
      1
    );
    markOccupiedTracks(occupied, slot.colTrack, slot.rowTrack, colTracks, rowTracks);
    nextPlacements[neighbor.id] = {
      ...neighbor,
      colStart: quarterTrackToStart(slot.colTrack),
      rowStart: quarterTrackToStart(slot.rowTrack),
    };
  }

  return nextPlacements;
}

export function packBubblesCompact(
  items: SnapBoardItem[],
  totalCols = 4
): Record<string, ResolvedSnapPlacement> {
  const safeTotalCols = Math.max(0.5, roundToQuarter(totalCols));
  const totalColTracks = Math.max(2, spanToQuarterTracks(safeTotalCols));
  const maxRowTrack = 36 * GRID_QUARTER_SUBDIVISIONS;
  const current = resolveBubbleGridLayout(items, safeTotalCols);
  const occupied = new Set<string>();
  const packed: Record<string, ResolvedSnapPlacement> = {};
  for (const p of current.ordered) {
    const colTracks = spanToQuarterTracks(p.colSpan);
    const rowTracks = spanToQuarterTracks(p.rowSpan);
    const slot = findFirstOpenTrackSlot(
      occupied,
      colTracks,
      rowTracks,
      totalColTracks,
      1,
      maxRowTrack,
      1,
      1
    );
    markOccupiedTracks(occupied, slot.colTrack, slot.rowTrack, colTracks, rowTracks);
    packed[p.id] = {
      ...p,
      colStart: quarterTrackToStart(slot.colTrack),
      rowStart: quarterTrackToStart(slot.rowTrack),
    };
  }
  return packed;
}

export function formatWidgetSize(colSpan: GridSpan, rowSpan: BlockRowSpan | BubbleRowSpan): string {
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

export function formatSignedBonus(value: number): string {
  return value >= 0 ? `+${value}` : `${value}`;
}

/**
 * Returns true if the given edition uses Class Skills (+3 trained bonus in Pathfinder 1e).
 */
export function editionUsesClassSkills(system: GameSystem): boolean {
  return system === 'pf1e';
}

/**
 * Returns true if the selected class prepares spells in the selected edition
 * (enabling Prepared toggle bubbles in Custom Sheet spell level blocks).
 */
export function isPreparedSpellcasterClass(
  characterClass: string | undefined,
  system: GameSystem
): boolean {
  const cls = (characterClass ?? '').trim().toLowerCase();
  if (!cls) return false;
  if (system === '5e-2014') {
    return ['artificer', 'cleric', 'druid', 'paladin', 'wizard'].includes(cls);
  }
  if (system === '5e-2024') {
    return ['artificer', 'cleric', 'druid', 'paladin', 'ranger', 'wizard'].includes(cls);
  }
  if (system === 'pf1e') {
    return [
      'alchemist',
      'cleric',
      'druid',
      'magus',
      'paladin',
      'ranger',
      'witch',
      'wizard',
    ].includes(cls);
  }
  // pf2e
  return ['alchemist', 'cleric', 'druid', 'magus', 'witch', 'wizard'].includes(cls);
}

export function countSpellcastingStatsBlocks(blocks: CustomSheetBlock[]): number {
  return blocks.filter((b) => b.type === 'spells').length;
}

export function canAddSecondSpellcastingStats(blocks: CustomSheetBlock[]): boolean {
  return countSpellcastingStatsBlocks(blocks) < 2;
}

/**
 * Builds the complete official skill rows for the given edition so the Skills block
 * is auto-populated with every skill in that edition.
 */
export function buildEditionSkillRows(
  system: GameSystem,
  idPrefix: string
): SheetStatRow[] {
  const catalog = getEditionSkillCatalog(system);
  return catalog.map((skill, idx) => ({
    id: `${idPrefix}-sk-${skill.id || idx}`,
    label: `${skill.name} (${skill.ability.toUpperCase()})`,
    value: '',
    meta: '',
    colSpan: 1,
    rowSpan: 1,
    skillAbility: skill.ability,
    isProficient: false,
    isClassSkill: false,
    skillRanks: 0,
  }));
}

/**
 * Extracts parsed ability scores (STR..CHA) from the sheet's Ability Scores block.
 */
export function extractAbilityScoresFromBlocks(
  blocks: CustomSheetBlock[]
): Record<AbilityKey, number | null> {
  const result: Record<AbilityKey, number | null> = {
    str: null,
    dex: null,
    con: null,
    int: null,
    wis: null,
    cha: null,
  };
  const abilitiesBlock = blocks.find((b) => b.type === 'abilities');
  if (!abilitiesBlock) return result;
  for (const row of abilitiesBlock.rows) {
    const key = row.label.trim().toLowerCase().slice(0, 3) as AbilityKey;
    if (key in result) {
      const parsed = Number.parseInt((row.value ?? '').trim(), 10);
      if (!Number.isNaN(parsed)) {
        result[key] = parsed;
      }
    }
  }
  return result;
}

/**
 * Reads proficiency / training bonus from the Combat Vitals or Identity blocks.
 */
export function extractProficiencyBonusFromBlocks(
  blocks: CustomSheetBlock[],
  system: GameSystem
): number {
  const vitalsBlock = blocks.find((b) => b.type === 'vitals');
  if (vitalsBlock) {
    const profRow = vitalsBlock.rows.find((r) =>
      /proficiency|base attack/i.test(r.label)
    );
    if (profRow) {
      const match = (profRow.value ?? '').match(/[-+]?\d+/);
      if (match) {
        const parsed = Number.parseInt(match[0], 10);
        if (!Number.isNaN(parsed) && parsed > 0) return parsed;
      }
    }
  }
  const identityBlock = blocks.find((b) => b.type === 'identity');
  if (identityBlock) {
    const lvlRow = identityBlock.rows.find((r) => /level/i.test(r.label));
    if (lvlRow) {
      const lvl = Number.parseInt((lvlRow.value ?? '').trim(), 10);
      if (!Number.isNaN(lvl) && lvl >= 1) {
        if (system === 'pf1e') return Math.min(20, lvl);
        if (system === 'pf2e') return 2 + Math.min(20, lvl);
        return Math.floor((Math.min(20, lvl) - 1) / 4) + 2;
      }
    }
  }
  return system === 'pf1e' ? 1 : 2;
}

function inferSkillAbility(row: SheetStatRow): AbilityKey | null {
  if (row.skillAbility) return row.skillAbility;
  const match = row.label.match(/\((STR|DEX|CON|INT|WIS|CHA)\)/i);
  if (match) return match[1].toLowerCase() as AbilityKey;
  return null;
}

export interface ComputedCustomSheetSkill {
  ability: AbilityKey | null;
  abilityMod: number | null;
  proficiencyBonus: number;
  classSkillBonus: number;
  numericTotal: number | null;
  formattedTotal: string;
  breakdown: string;
}

/**
 * Computes the total bonus for a skill row in the Custom Sheet Skills block.
 * In Pathfinder 1e, toggling Class Skill adds the +3 Class Skill bonus directly into the skill total.
 */
export function computeCustomSheetSkillBonus(
  row: SheetStatRow,
  blocks: CustomSheetBlock[],
  system: GameSystem
): ComputedCustomSheetSkill {
  const ability = inferSkillAbility(row);
  const scores = extractAbilityScoresFromBlocks(blocks);
  const rawScore = ability ? scores[ability] : null;
  const abilityMod = rawScore !== null ? Math.floor((rawScore - 10) / 2) : null;
  const baseProf = extractProficiencyBonusFromBlocks(blocks, system);

  let proficiencyBonus = 0;
  let classSkillBonus = 0;

  if (system === 'pf1e') {
    const ranks =
      typeof row.skillRanks === 'number' && row.skillRanks > 0
        ? row.skillRanks
        : row.isProficient
          ? Math.max(1, baseProf)
          : 0;
    proficiencyBonus = ranks;
    classSkillBonus = row.isClassSkill ? 3 : 0;
  } else if (system === 'pf2e') {
    proficiencyBonus = row.isProficient ? Math.max(2, baseProf) : 0;
  } else {
    proficiencyBonus = row.isProficient ? baseProf : 0;
  }

  const hasAnyNumericComponent =
    abilityMod !== null || proficiencyBonus > 0 || classSkillBonus > 0;
  const numericTotal = hasAnyNumericComponent
    ? (abilityMod ?? 0) + proficiencyBonus + classSkillBonus
    : null;

  const parts: string[] = [];
  if (ability && abilityMod !== null) {
    parts.push(`${ability.toUpperCase()} ${formatSignedBonus(abilityMod)}`);
  }
  if (proficiencyBonus > 0) {
    parts.push(
      system === 'pf1e'
        ? `Ranks +${proficiencyBonus}`
        : system === 'pf2e'
          ? `Trained +${proficiencyBonus}`
          : `Prof +${proficiencyBonus}`
    );
  }
  if (classSkillBonus > 0) {
    parts.push(`Class Skill +${classSkillBonus}`);
  }

  return {
    ability,
    abilityMod,
    proficiencyBonus,
    classSkillBonus,
    numericTotal,
    formattedTotal: numericTotal !== null ? formatSignedBonus(numericTotal) : '',
    breakdown: parts.join(' · '),
  };
}

export interface CustomSheetAutoAcResult {
  ac: number;
  dexMod: number;
  baseAc: number;
  armorBonus: number;
  shieldBonus: number;
  armorName: string | null;
  shieldName: string | null;
  breakdown: string;
  hasArmorItems: boolean;
}

/**
 * Automatically calculates AC from equipped items in the Armor & Shields block(s)
 * combined with the DEX modifier from the Ability Scores block.
 */
export function computeCustomSheetAutoAc(
  blocks: CustomSheetBlock[],
  system: GameSystem
): CustomSheetAutoAcResult {
  const scores = extractAbilityScoresFromBlocks(blocks);
  const dexMod = scores.dex !== null ? Math.floor((scores.dex - 10) / 2) : 0;

  const armorBlocks = blocks.filter((b) => b.type === 'armor');
  const allArmorRows = armorBlocks.flatMap((b) => [
    ...b.rows,
    ...(b.subBlocks ?? []).flatMap((sb) => sb.rows),
  ]);

  const equippedRows = allArmorRows.filter(
    (r) => r.equipped !== false && r.label.trim().length > 0
  );
  const bodyArmors = equippedRows.filter(
    (r) =>
      r.armorCategory === 'light' ||
      r.armorCategory === 'medium' ||
      r.armorCategory === 'heavy' ||
      (typeof r.armorBaseAc === 'number' &&
        r.armorBaseAc > 0 &&
        r.armorCategory !== 'shield')
  );
  const shields = equippedRows.filter(
    (r) =>
      r.armorCategory === 'shield' ||
      (typeof r.armorShieldBonus === 'number' && r.armorShieldBonus > 0)
  );

  const evalBodyArmor = (candidate: SheetStatRow) => {
    const maxDex =
      candidate.armorMaxDex !== undefined
        ? candidate.armorMaxDex
        : candidate.armorCategory === 'heavy'
          ? 0
          : candidate.armorCategory === 'medium'
            ? 2
            : null;
    const effDex = maxDex !== null ? Math.min(dexMod, maxDex) : dexMod;
    let bAc: number;
    let aBonus: number;
    if (system === 'pf2e') {
      aBonus = Math.max(
        0,
        candidate.armorItemBonus ?? Math.max(0, (candidate.armorBaseAc ?? 11) - 10)
      );
      bAc = 10 + aBonus;
    } else {
      bAc = candidate.armorBaseAc ?? 10 + Math.max(0, candidate.armorItemBonus ?? 0);
      aBonus = Math.max(0, bAc - 10);
    }
    return { row: candidate, baseAc: bAc, armorBonus: aBonus, effectiveDex: effDex, total: bAc + effDex };
  };

  let bodyArmor: SheetStatRow | undefined;
  let baseAc = 10;
  let armorBonus = 0;
  let effectiveDex = dexMod;

  if (bodyArmors.length > 0) {
    const best = bodyArmors.map(evalBodyArmor).reduce((acc, cur) =>
      cur.total >= acc.total ? cur : acc
    );
    bodyArmor = best.row;
    baseAc = best.baseAc;
    armorBonus = best.armorBonus;
    effectiveDex = best.effectiveDex;
  }

  const shield =
    shields.length > 0
      ? shields.reduce((acc, cur) =>
          (cur.armorShieldBonus ?? 2) >= (acc.armorShieldBonus ?? 2) ? cur : acc
        )
      : undefined;

  const shieldBonus = shield ? Math.max(0, shield.armorShieldBonus ?? 2) : 0;
  const ac = baseAc + effectiveDex + shieldBonus;

  const parts: string[] = [];
  if (bodyArmor) {
    parts.push(`${bodyArmor.label} (${baseAc})`);
  } else {
    parts.push('Unarmored (10)');
  }
  if (effectiveDex !== 0) {
    parts.push(`DEX ${formatSignedBonus(effectiveDex)}`);
  }
  if (shield && shieldBonus > 0) {
    parts.push(`${shield.label} +${shieldBonus}`);
  }

  return {
    ac,
    dexMod: effectiveDex,
    baseAc,
    armorBonus,
    shieldBonus,
    armorName: bodyArmor?.label ?? null,
    shieldName: shield?.label ?? null,
    breakdown: parts.join(' + '),
    hasArmorItems: Boolean(bodyArmor || shield),
  };
}

/**
 * Syncs automatically calculated AC from the Armor & Shields block into the Combat Vitals AC bubble
 * unless the user explicitly manually overrode it (or when `force` is true).
 */
export function syncAutoAcToVitals(
  blocks: CustomSheetBlock[],
  system: GameSystem,
  force = false
): CustomSheetBlock[] {
  const hasArmorBlock = blocks.some((b) => b.type === 'armor');
  if (!hasArmorBlock) return blocks;
  const autoAc = computeCustomSheetAutoAc(blocks, system);
  if (!autoAc.hasArmorItems && !force) return blocks;

  return blocks.map((b) => {
    if (b.type !== 'vitals') return b;
    return {
      ...b,
      rows: b.rows.map((r) => {
        if (!/armor class|\bac\b/i.test(r.label)) return r;
        if (r.manualOverride && !force) return r;
        return {
          ...r,
          value: String(autoAc.ac),
          meta: autoAc.breakdown,
          manualOverride: false,
        };
      }),
    };
  });
}

export function isEditionEquipmentPickerBlock(
  type: SheetBlockType
): type is 'inventory' | 'attacks' | 'armor' {
  return type === 'inventory' || type === 'attacks' || type === 'armor';
}

/**
 * Returns standard equipment catalog items filtered strictly for the specified edition and block type.
 */
export function getEditionCatalogItemsForBlock(
  system: GameSystem,
  blockType: 'inventory' | 'attacks' | 'armor'
): EquipmentCatalogItem[] {
  const combined = [...EQUIPMENT_CATALOG, ...EXTRA_MAGIC_EQUIPMENT];
  const seen = new Set<string>();
  const editionItems = combined.filter((item) => {
    if (item.systems && item.systems.length > 0 && !item.systems.includes(system)) {
      return false;
    }
    const key = `${item.category}:${item.name.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  if (blockType === 'armor') {
    return editionItems.filter(
      (item) => item.category === 'armor' || item.category === 'shield'
    );
  }
  if (blockType === 'attacks') {
    return editionItems.filter((item) => item.category === 'weapon');
  }
  // inventory: gear first, then other items
  const gearFirst = editionItems.filter((item) => item.category === 'gear');
  const rest = editionItems.filter((item) => item.category !== 'gear');
  return [...gearFirst, ...rest];
}

/**
 * Converts a standard edition catalog item into a Custom Sheet row tailored to its target block.
 */
export function buildRowFromCatalogItem(
  item: EquipmentCatalogItem,
  system: GameSystem,
  blockType: 'inventory' | 'attacks' | 'armor',
  idPrefix = `row-${Date.now()}`
): SheetStatRow {
  const id = `${idPrefix}-${Math.random().toString(36).slice(2, 6)}`;

  if (blockType === 'armor') {
    const details = getRulebookArmorDetails(item, system);
    const group = classifyArmorSubcategory(item);
    const isShield = group === 'shield' || item.category === 'shield';
    const metaParts = [
      details.groupLabel,
      details.maxDexText !== '—' ? `Max DEX ${details.maxDexText}` : '',
      details.stealthText !== '—' ? details.stealthText : '',
      details.weightText !== '—' ? details.weightText : '',
    ].filter(Boolean);
    return {
      id,
      label: item.name,
      value: details.acDisplay,
      meta: metaParts.join(' · '),
      colSpan: 2,
      rowSpan: 1,
      equipped: true,
      armorCategory: group,
      armorBaseAc: isShield ? undefined : item.armorStats?.baseAc ?? 11,
      armorMaxDex: isShield
        ? undefined
        : item.armorStats?.maxDex !== undefined
          ? item.armorStats.maxDex
          : group === 'heavy'
            ? 0
            : group === 'medium'
              ? 2
              : null,
      armorItemBonus: isShield
        ? undefined
        : item.armorStats?.itemBonus ?? Math.max(0, (item.armorStats?.baseAc ?? 11) - 10),
      armorShieldBonus: isShield ? Math.max(1, item.shieldBonus ?? 2) : undefined,
    };
  }

  if (blockType === 'attacks') {
    const details = getRulebookWeaponDetails(item, system);
    const metaParts = [
      details.propertiesText !== '—' ? details.propertiesText : '',
      details.masteryOrCritText !== '—'
        ? `${details.masteryOrCritLabel}: ${details.masteryOrCritText}`
        : '',
      details.weightText !== '—' ? details.weightText : '',
    ].filter(Boolean);
    return {
      id,
      label: item.name,
      value: details.damageText,
      meta: metaParts.join(' · '),
      colSpan: 4,
      rowSpan: 1,
    };
  }

  const metaParts = [
    item.summary,
    typeof item.weightLb === 'number' && item.weightLb > 0
      ? system === 'pf2e'
        ? `${Math.max(0, Math.round(item.weightLb / 5))} Bulk`
        : `${item.weightLb} lb.`
      : '',
    item.costGp > 0 ? `${item.costGp} gp` : '',
  ].filter(Boolean);
  return {
    id,
    label: item.name,
    value: '1',
    meta: metaParts.join(' · '),
    colSpan: 2,
    rowSpan: 1,
  };
}

export function getDefaultBubbleSizeForBlock(type: SheetBlockType): {
  colSpan: GridSpan;
  rowSpan: BubbleRowSpan;
} {
  switch (type) {
    case 'attacks':
      return { colSpan: 4, rowSpan: 1 };
    case 'spell-level':
    case 'features':
    case 'armor':
      return { colSpan: 2, rowSpan: 1 };
    case 'identity':
      return { colSpan: 2, rowSpan: 1 };
    case 'abilities':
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
      return { colSpan: 1, rowSpan: 1 };
  }
}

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
 * Computes new grid spans from a corner drag gesture.
 * Supports free 0.25-unit movement beyond 4×4 (up to 4×8 full page) with magnetic edge snapping to adjacent blocks.
 */
export function computeResizedGridSpan(params: {
  startColSpan: GridSpan;
  startRowSpan: BlockRowSpan;
  deltaX: number;
  deltaY: number;
  colUnitPx: number;
  rowUnitPx: number;
  snapMode?: SnapResolution;
  startColStart?: number;
  startRowStart?: number;
  siblingColEdges?: number[];
  siblingRowEdges?: number[];
}): { colSpan: GridSpan; rowSpan: BlockRowSpan } {
  const snapMode: SnapResolution = params.snapMode ?? 'half';
  const step = stepForSnapMode(snapMode);
  const safeColPx = Math.max(40, params.colUnitPx);
  const safeRowPx = Math.max(40, params.rowUnitPx);
  const rawCol = params.startColSpan + params.deltaX / safeColPx;
  const rawRow = params.startRowSpan + params.deltaY / safeRowPx;

  if (snapMode === 'free') {
    const snappedCol = snapSpanToAdjacentEdges(
      rawCol,
      params.startColStart ?? 1,
      params.siblingColEdges,
      0.5,
      MAX_BLOCK_COL_SPAN
    );
    const snappedRow = snapSpanToAdjacentEdges(
      rawRow,
      params.startRowStart ?? 1,
      params.siblingRowEdges,
      0.5,
      MAX_BLOCK_ROW_SPAN
    );
    return {
      colSpan: clampGridSpan(snappedCol, 'free', MAX_BLOCK_COL_SPAN),
      rowSpan: clampBlockRowSpan(snappedRow, 'free'),
    };
  }

  const colDelta = Math.round(params.deltaX / (safeColPx * step)) * step;
  const rowDelta = Math.round(params.deltaY / (safeRowPx * step)) * step;
  return {
    colSpan: clampGridSpan(params.startColSpan + colDelta, snapMode, MAX_BLOCK_COL_SPAN),
    rowSpan: clampBlockRowSpan(params.startRowSpan + rowDelta, snapMode),
  };
}

/**
 * Computes new internal bubble spans from a corner drag gesture,
 * clamped to parentColSpan (bubbles can never be wider than their parent block)
 * with magnetic snapping to adjacent bubbles.
 */
export function computeResizedBubbleSpan(params: {
  startColSpan: GridSpan;
  startRowSpan: BubbleRowSpan;
  deltaX: number;
  deltaY: number;
  colUnitPx: number;
  rowUnitPx: number;
  snapMode?: SnapResolution;
  maxColSpan?: number;
  startColStart?: number;
  startRowStart?: number;
  siblingColEdges?: number[];
  siblingRowEdges?: number[];
}): { colSpan: GridSpan; rowSpan: BubbleRowSpan } {
  const snapMode: SnapResolution = params.snapMode ?? 'half';
  const maxCols = Math.max(0.5, params.maxColSpan ?? MAX_BLOCK_COL_SPAN);
  const step = stepForSnapMode(snapMode);
  const safeColPx = Math.max(36, params.colUnitPx);
  const safeRowPx = Math.max(36, params.rowUnitPx);

  if (snapMode === 'free') {
    const rawCol = params.startColSpan + params.deltaX / safeColPx;
    const rawRow = params.startRowSpan + params.deltaY / safeRowPx;
    const snappedCol = snapSpanToAdjacentEdges(
      rawCol,
      params.startColStart ?? 1,
      params.siblingColEdges,
      0.5,
      maxCols
    );
    const snappedRow = snapSpanToAdjacentEdges(
      rawRow,
      params.startRowStart ?? 1,
      params.siblingRowEdges,
      0.5,
      MAX_BUBBLE_ROW_SPAN
    );
    return {
      colSpan: clampBubbleColSpanToParent(snappedCol, maxCols, 'free'),
      rowSpan: clampBubbleRowSpan(snappedRow, 'free'),
    };
  }

  const colDelta = Math.round(params.deltaX / (safeColPx * step)) * step;
  const rowDelta = Math.round(params.deltaY / (safeRowPx * step)) * step;
  return {
    colSpan: clampBubbleColSpanToParent(params.startColSpan + colDelta, maxCols, snapMode),
    rowSpan: clampBubbleRowSpan(params.startRowSpan + rowDelta, snapMode),
  };
}

function normalizeRowForParent(
  r: SheetStatRow,
  parentColSpan: GridSpan,
  defaultBubble: { colSpan: GridSpan; rowSpan: BubbleRowSpan }
): SheetStatRow {
  const rColSpan = clampBubbleColSpanToParent(
    typeof r.colSpan === 'number' ? r.colSpan : defaultBubble.colSpan,
    parentColSpan,
    'free'
  );
  const rRowSpan =
    typeof r.rowSpan === 'number'
      ? clampBubbleRowSpan(r.rowSpan, 'free')
      : defaultBubble.rowSpan;
  return {
    ...r,
    colSpan: rColSpan,
    rowSpan: rRowSpan,
    colStart:
      typeof r.colStart === 'number'
        ? clampColStartForSpan(r.colStart, rColSpan, parentColSpan, 'free')
        : undefined,
    rowStart:
      typeof r.rowStart === 'number' ? clampRowStart(r.rowStart, 36, 'free') : undefined,
  };
}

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
  const fallbackRow: BlockRowSpan = catalogMatch?.defaultRowSpan ?? 2;
  const colSpan =
    typeof block.colSpan === 'number'
      ? clampGridSpan(block.colSpan, 'free', MAX_BLOCK_COL_SPAN)
      : fallbackCol;
  const rowSpan =
    typeof block.rowSpan === 'number'
      ? clampBlockRowSpan(block.rowSpan, 'free')
      : fallbackRow;
  const defaultBubble = getDefaultBubbleSizeForBlock(block.type);

  const normalizedRows: SheetStatRow[] = Array.isArray(block.rows)
    ? block.rows.map((r) => normalizeRowForParent(r, colSpan, defaultBubble))
    : [];

  const normalizedSubBlocks: CustomSheetSubBlock[] | undefined = Array.isArray(
    block.subBlocks
  )
    ? block.subBlocks.map((sb) => ({
        id: sb.id,
        title: sb.title || 'Sub-Block',
        rows: Array.isArray(sb.rows)
          ? sb.rows.map((r) => normalizeRowForParent(r, colSpan, defaultBubble))
          : [],
      }))
    : undefined;

  const normalizedSpells: CustomSheetSpellItem[] | undefined =
    block.type === 'spell-level'
      ? Array.isArray(block.spells)
        ? block.spells.map((sp) => {
            const spColSpan = clampBubbleColSpanToParent(
              typeof sp.colSpan === 'number' ? sp.colSpan : colSpan,
              colSpan,
              'free'
            );
            const spRowSpan =
              typeof sp.rowSpan === 'number'
                ? clampBubbleRowSpan(sp.rowSpan, 'free')
                : 1;
            return {
              ...sp,
              colSpan: spColSpan,
              rowSpan: spRowSpan,
              colStart:
                typeof sp.colStart === 'number'
                  ? clampColStartForSpan(sp.colStart, spColSpan, colSpan, 'free')
                  : undefined,
              rowStart:
                typeof sp.rowStart === 'number'
                  ? clampRowStart(sp.rowStart, 36, 'free')
                  : undefined,
            };
          })
        : []
      : block.spells;

  const notesColSpan =
    typeof block.notesColSpan === 'number'
      ? clampBubbleColSpanToParent(block.notesColSpan, colSpan, 'free')
      : block.type === 'currency'
        ? Math.min(1, colSpan)
        : undefined;
  const notesRowSpan =
    typeof block.notesRowSpan === 'number'
      ? clampBubbleRowSpan(block.notesRowSpan, 'free')
      : block.type === 'currency'
        ? 2
        : undefined;

  const normalizedTitle =
    block.type === 'skills' &&
    block.title.trim().toLowerCase() === 'skills & proficiencies'
      ? 'Skills'
      : block.title;

  return {
    id: block.id,
    type: block.type,
    title: normalizedTitle,
    width: colSpan >= 3 ? 'full' : 'half',
    colSpan,
    rowSpan,
    colStart:
      typeof block.colStart === 'number'
        ? clampColStartForSpan(block.colStart, colSpan, MAX_BLOCK_COL_SPAN, 'free')
        : undefined,
    rowStart:
      typeof block.rowStart === 'number'
        ? clampRowStart(block.rowStart, MAX_SHEET_BLOCK_ROWS, 'free')
        : undefined,
    rows: normalizedRows,
    subBlocks: normalizedSubBlocks,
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
        ? clampColStartForSpan(block.notesColStart, notesColSpan, colSpan, 'free')
        : block.type === 'currency' && notesColSpan && colSpan >= 2
          ? Math.max(1, colSpan - notesColSpan + 1)
          : undefined,
    notesRowStart:
      typeof block.notesRowStart === 'number'
        ? clampRowStart(block.notesRowStart, 36, 'free')
        : block.type === 'currency' && notesColSpan && colSpan >= 2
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
    spellsKnownCount:
      block.type === 'spell-level' ? (block.spellsKnownCount ?? '') : block.spellsKnownCount,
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
    spellsKnownCount: '',
    spells: [],
  };
}

export function createBlockByType(
  type: SheetBlockType,
  system: GameSystem,
  idSuffix?: string,
  options?: { spellLevel?: number; instanceNumber?: number }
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
          { id: `${id}-str`, label: 'STR', value: '16', meta: 'Strength', colSpan: 1, rowSpan: 1 },
          { id: `${id}-dex`, label: 'DEX', value: '14', meta: 'Dexterity', colSpan: 1, rowSpan: 1 },
          { id: `${id}-con`, label: 'CON', value: '14', meta: 'Constitution', colSpan: 1, rowSpan: 1 },
          { id: `${id}-int`, label: 'INT', value: '10', meta: 'Intelligence', colSpan: 1, rowSpan: 1 },
          { id: `${id}-wis`, label: 'WIS', value: '12', meta: 'Wisdom', colSpan: 1, rowSpan: 1 },
          { id: `${id}-cha`, label: 'CHA', value: '10', meta: 'Charisma', colSpan: 1, rowSpan: 1 },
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
            colSpan: 1,
            rowSpan: 1,
          },
          {
            id: `${id}-hp`,
            label: 'Hit Points (Cur / Max)',
            value: '12 / 12',
            meta: 'Temp HP',
            colSpan: 1,
            rowSpan: 1,
          },
          {
            id: `${id}-init`,
            label: isPathfinder ? 'Perception / Init' : 'Initiative',
            value: '+2',
            colSpan: 1,
            rowSpan: 1,
          },
          {
            id: `${id}-spd`,
            label: 'Speed',
            value: system === 'pf2e' ? '25 ft.' : '30 ft.',
            colSpan: 1,
            rowSpan: 1,
          },
          {
            id: `${id}-hd`,
            label: system === 'pf2e' ? 'Hero Points' : 'Hit Dice',
            value: system === 'pf2e' ? '1 / 3' : '1d10',
            colSpan: 1,
            rowSpan: 1,
          },
          {
            id: `${id}-pb`,
            label: system === 'pf1e' ? 'Base Attack Bonus' : 'Proficiency',
            value: system === 'pf1e' ? '+1' : '+2',
            colSpan: 1,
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
              { id: `${id}-fort`, label: 'Fortitude', value: '+5', meta: 'CON · Expert', colSpan: 2, rowSpan: 1 },
              { id: `${id}-ref`, label: 'Reflex', value: '+4', meta: 'DEX · Trained', colSpan: 2, rowSpan: 1 },
              { id: `${id}-will`, label: 'Will', value: '+3', meta: 'WIS · Trained', colSpan: 2, rowSpan: 1 },
            ]
          : [
              { id: `${id}-str`, label: 'Strength Save', value: '+5', meta: 'Proficient', colSpan: 1, rowSpan: 1 },
              { id: `${id}-dex`, label: 'Dexterity Save', value: '+2', meta: '', colSpan: 1, rowSpan: 1 },
              { id: `${id}-con`, label: 'Constitution Save', value: '+4', meta: 'Proficient', colSpan: 1, rowSpan: 1 },
              { id: `${id}-int`, label: 'Intelligence Save', value: '', meta: '', colSpan: 1, rowSpan: 1 },
              { id: `${id}-wis`, label: 'Wisdom Save', value: '+1', meta: '', colSpan: 1, rowSpan: 1 },
              { id: `${id}-cha`, label: 'Charisma Save', value: '', meta: '', colSpan: 1, rowSpan: 1 },
            ],
      };
    case 'skills':
      return {
        id,
        type,
        title: 'Skills',
        width: 'half',
        colSpan: 2,
        rowSpan: 4,
        rows: buildEditionSkillRows(system, id),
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
    case 'armor':
      return {
        id,
        type,
        title: 'Armor & Shields',
        width: 'half',
        colSpan: 2,
        rowSpan: 2,
        rows: [
          {
            id: `${id}-arm1`,
            label: 'Chain Shirt',
            value: system === 'pf2e' ? '+3 AC' : '13 + Dex (max 2)',
            meta: 'Medium Armor · Max DEX +2',
            colSpan: 2,
            rowSpan: 1,
            equipped: true,
            armorCategory: 'medium',
            armorBaseAc: 13,
            armorMaxDex: 2,
            armorItemBonus: 3,
          },
          {
            id: `${id}-shd1`,
            label: 'Shield',
            value: system === 'pf2e' ? '+2 (Raise)' : '+2',
            meta: 'Shields · 6 lb.',
            colSpan: 2,
            rowSpan: 1,
            equipped: true,
            armorCategory: 'shield',
            armorShieldBonus: 2,
          },
        ],
      };
    case 'spells': {
      const isSecond = (options?.instanceNumber ?? 1) >= 2;
      return {
        id,
        type,
        title: isSecond ? 'Spellcasting Stats (2nd Class)' : 'Spellcasting Stats',
        width: 'half',
        colSpan: 2,
        rowSpan: 2,
        rows: [
          { id: `${id}-ab`, label: 'Spellcasting Ability', value: '', colSpan: 1, rowSpan: 1 },
          { id: `${id}-dc`, label: 'Spell Save DC', value: '', colSpan: 1, rowSpan: 1 },
          { id: `${id}-atk`, label: 'Spell Attack Bonus', value: '', colSpan: 1, rowSpan: 1 },
          { id: `${id}-focus`, label: 'Arcane / Divine Focus', value: '', colSpan: 1, rowSpan: 1 },
        ],
      };
    }
    case 'features':
      return {
        id,
        type,
        title: 'Features, Feats & Traits',
        width: 'half',
        colSpan: 2,
        rowSpan: 2,
        rows: [
          { id: `${id}-f1`, label: 'Core Class Feature', value: '', colSpan: 2, rowSpan: 1 },
          { id: `${id}-f2`, label: 'Ancestry / Species Trait', value: '', colSpan: 2, rowSpan: 1 },
          { id: `${id}-f3`, label: 'Feat', value: '', colSpan: 2, rowSpan: 1 },
        ],
        subBlocks: [],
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
            colSpan: 1,
            rowSpan: 1,
          },
          {
            id: `${id}-i2`,
            label: 'Healing Potion',
            value: '2',
            meta: 'Consumable',
            colSpan: 1,
            rowSpan: 1,
          },
          {
            id: `${id}-i3`,
            label: 'Torch / Rations',
            value: '5 days',
            meta: system === 'pf2e' ? 'Bulk L' : '5 lb.',
            colSpan: 2,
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
              { id: `${id}-pp`, label: 'PP', value: '', meta: 'Platinum', colSpan: 1, rowSpan: 1, colStart: 1, rowStart: 1 },
              { id: `${id}-gp`, label: 'GP', value: '15', meta: 'Gold', colSpan: 1, rowSpan: 1, colStart: 1, rowStart: 2 },
              { id: `${id}-sp`, label: 'SP', value: '', meta: 'Silver', colSpan: 1, rowSpan: 1, colStart: 1, rowStart: 3 },
              { id: `${id}-cp`, label: 'CP', value: '', meta: 'Copper', colSpan: 1, rowSpan: 1, colStart: 1, rowStart: 4 },
            ]
          : [
              { id: `${id}-pp`, label: 'PP', value: '', meta: 'Platinum', colSpan: 1, rowSpan: 1, colStart: 1, rowStart: 1 },
              { id: `${id}-gp`, label: 'GP', value: '15', meta: 'Gold', colSpan: 1, rowSpan: 1, colStart: 1, rowStart: 2 },
              { id: `${id}-ep`, label: 'EP', value: '', meta: 'Electrum', colSpan: 1, rowSpan: 1, colStart: 1, rowStart: 3 },
              { id: `${id}-sp`, label: 'SP', value: '', meta: 'Silver', colSpan: 1, rowSpan: 1, colStart: 1, rowStart: 4 },
              { id: `${id}-cp`, label: 'CP', value: '', meta: 'Copper', colSpan: 1, rowSpan: 1, colStart: 1, rowStart: 5 },
            ],
        notesText: '',
        notesTitle: 'Gems, Trade Bars & Write-In Space',
        notesColSpan: 1,
        notesRowSpan: 2,
        notesColStart: 2,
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
          { id: `${id}-c1`, label: 'Active Conditions', value: '', colSpan: 1, rowSpan: 1 },
          { id: `${id}-c2`, label: 'Resistances / Immunities', value: '', colSpan: 1, rowSpan: 1 },
          {
            id: `${id}-c3`,
            label: system === 'pf2e' ? 'Dying / Wounded' : 'Exhaustion / Death Saves',
            value: '',
            colSpan: 2,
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
          { id: `${id}-p1`, label: 'Armor & Shields', value: '', colSpan: 1, rowSpan: 1 },
          { id: `${id}-p2`, label: 'Weapons', value: '', colSpan: 1, rowSpan: 1 },
          { id: `${id}-p3`, label: 'Languages', value: '', colSpan: 2, rowSpan: 1 },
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
          { id: `${id}-c1`, label: 'Field 1', value: '', colSpan: 1, rowSpan: 1 },
          { id: `${id}-c2`, label: 'Field 2', value: '', colSpan: 1, rowSpan: 1 },
        ],
        subBlocks: [],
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
      'armor',
      'spells',
      'features',
      'inventory',
      'currency',
      'conditions',
      'proficiencies',
      'notes',
    ],
    combat: ['identity', 'abilities', 'vitals', 'saves', 'attacks', 'armor', 'conditions'],
    blank: ['identity'],
  };
  const blocks = typesByPreset[preset].map((t, i) =>
    createBlockByType(t, system, `${preset}-${i}`)
  );
  return syncAutoAcToVitals(blocks, system);
}

// ---------------------------------------------------------------------------
// Sub-Block Management Helpers
// ---------------------------------------------------------------------------

export function addSubBlockToBlock(
  blocks: CustomSheetBlock[],
  blockId: string,
  title = 'Class Features'
): CustomSheetBlock[] {
  const subId = `sub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  return blocks.map((b) => {
    if (b.id !== blockId) return b;
    const defaultCol = Math.min(b.colSpan, 2);
    const nextSub: CustomSheetSubBlock = {
      id: subId,
      title: title.trim() || 'Sub-Block',
      rows: [
        {
          id: `${subId}-r1`,
          label: 'Feature 1',
          value: '',
          colSpan: defaultCol,
          rowSpan: 1,
        },
      ],
    };
    return {
      ...b,
      subBlocks: [...(b.subBlocks ?? []), nextSub],
    };
  });
}

export function updateSubBlockTitle(
  blocks: CustomSheetBlock[],
  blockId: string,
  subBlockId: string,
  title: string
): CustomSheetBlock[] {
  return blocks.map((b) => {
    if (b.id !== blockId || !Array.isArray(b.subBlocks)) return b;
    return {
      ...b,
      subBlocks: b.subBlocks.map((sb) =>
        sb.id === subBlockId ? { ...sb, title } : sb
      ),
    };
  });
}

export function removeSubBlockFromBlock(
  blocks: CustomSheetBlock[],
  blockId: string,
  subBlockId: string
): CustomSheetBlock[] {
  return blocks.map((b) => {
    if (b.id !== blockId || !Array.isArray(b.subBlocks)) return b;
    return {
      ...b,
      subBlocks: b.subBlocks.filter((sb) => sb.id !== subBlockId),
    };
  });
}

export function addRowToSubBlock(
  blocks: CustomSheetBlock[],
  blockId: string,
  subBlockId: string,
  row?: Partial<SheetStatRow>
): CustomSheetBlock[] {
  return blocks.map((b) => {
    if (b.id !== blockId || !Array.isArray(b.subBlocks)) return b;
    return {
      ...b,
      subBlocks: b.subBlocks.map((sb) => {
        if (sb.id !== subBlockId) return sb;
        const nextRow: SheetStatRow = {
          id: row?.id ?? `${subBlockId}-r-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          label: row?.label ?? `Item ${sb.rows.length + 1}`,
          value: row?.value ?? '',
          meta: row?.meta,
          colSpan: clampBubbleColSpanToParent(
            row?.colSpan ?? Math.min(b.colSpan, 2),
            b.colSpan,
            'free'
          ),
          rowSpan: clampBubbleRowSpan(row?.rowSpan ?? 1, 'free'),
        };
        return { ...sb, rows: [...sb.rows, nextRow] };
      }),
    };
  });
}

export function updateSubBlockRow(
  blocks: CustomSheetBlock[],
  blockId: string,
  subBlockId: string,
  rowId: string,
  patch: Partial<SheetStatRow>
): CustomSheetBlock[] {
  return blocks.map((b) => {
    if (b.id !== blockId || !Array.isArray(b.subBlocks)) return b;
    return {
      ...b,
      subBlocks: b.subBlocks.map((sb) => {
        if (sb.id !== subBlockId) return sb;
        return {
          ...sb,
          rows: sb.rows.map((r) => (r.id === rowId ? { ...r, ...patch } : r)),
        };
      }),
    };
  });
}

export function removeSubBlockRow(
  blocks: CustomSheetBlock[],
  blockId: string,
  subBlockId: string,
  rowId: string
): CustomSheetBlock[] {
  return blocks.map((b) => {
    if (b.id !== blockId || !Array.isArray(b.subBlocks)) return b;
    return {
      ...b,
      subBlocks: b.subBlocks.map((sb) =>
        sb.id === subBlockId
          ? { ...sb, rows: sb.rows.filter((r) => r.id !== rowId) }
          : sb
      ),
    };
  });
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

/**
 * Resizes an outer sheet block cleanly while preserving interior bubbles' physical widths
 * (clamping only bubbles that would otherwise exceed the resized parent block's width).
 */
export function setBlockGridSize(
  blocks: CustomSheetBlock[],
  blockId: string,
  colSpan: number,
  rowSpan: number
): CustomSheetBlock[] {
  const nextCol = clampGridSpan(colSpan, 'free', MAX_BLOCK_COL_SPAN);
  const nextRow = clampBlockRowSpan(rowSpan, 'free');
  const beforeLayout = resolveSheetBlockGridLayout(
    blocks.map((b) => ({
      id: b.id,
      colSpan: b.colSpan,
      rowSpan: b.rowSpan,
      colStart: b.colStart,
      rowStart: b.rowStart,
    }))
  );
  const resized = blocks.map((b) => {
    const cur = beforeLayout.placements[b.id];
    const anchorCol = cur?.colStart ?? b.colStart;
    const anchorRow = cur?.rowStart ?? b.rowStart;
    if (b.id === blockId) {
      // Preserve interior bubbles' physical width; clamp only if wider than nextCol
      const adjustedRows = b.rows.map((r) => {
        const curBubbleCol = r.colSpan ?? 1;
        const clampedCol = clampBubbleColSpanToParent(curBubbleCol, nextCol, 'free');
        return {
          ...r,
          colSpan: clampedCol,
          colStart:
            typeof r.colStart === 'number'
              ? clampColStartForSpan(r.colStart, clampedCol, nextCol, 'free')
              : undefined,
        };
      });
      const adjustedSubBlocks = b.subBlocks?.map((sb) => ({
        ...sb,
        rows: sb.rows.map((r) => {
          const clampedCol = clampBubbleColSpanToParent(r.colSpan ?? 1, nextCol, 'free');
          return {
            ...r,
            colSpan: clampedCol,
            colStart:
              typeof r.colStart === 'number'
                ? clampColStartForSpan(r.colStart, clampedCol, nextCol, 'free')
                : undefined,
          };
        }),
      }));
      const adjustedSpells = b.spells?.map((sp) => {
        const clampedCol = clampBubbleColSpanToParent(sp.colSpan ?? nextCol, nextCol, 'free');
        return {
          ...sp,
          colSpan: clampedCol,
          colStart:
            typeof sp.colStart === 'number'
              ? clampColStartForSpan(sp.colStart, clampedCol, nextCol, 'free')
              : undefined,
        };
      });
      const adjustedNotesColSpan =
        typeof b.notesColSpan === 'number'
          ? clampBubbleColSpanToParent(b.notesColSpan, nextCol, 'free')
          : b.notesColSpan;
      const adjustedNotesColStart =
        typeof b.notesColStart === 'number' && adjustedNotesColSpan
          ? clampColStartForSpan(b.notesColStart, adjustedNotesColSpan, nextCol, 'free')
          : b.notesColStart;

      return {
        ...b,
        colSpan: nextCol,
        rowSpan: nextRow,
        width: (nextCol >= 3 ? 'full' : 'half') as SheetBlockWidth,
        colStart:
          typeof anchorCol === 'number'
            ? clampColStartForSpan(anchorCol, nextCol, MAX_BLOCK_COL_SPAN, 'free')
            : undefined,
        rowStart: anchorRow,
        rows: adjustedRows,
        subBlocks: adjustedSubBlocks,
        spells: adjustedSpells,
        notesColSpan: adjustedNotesColSpan,
        notesColStart: adjustedNotesColStart,
      };
    }
    return {
      ...b,
      colStart: anchorCol,
      rowStart: anchorRow,
    };
  });
  const target = resized.find((b) => b.id === blockId);
  if (!target) return resized;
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
  const parentCols = block.colSpan;
  const coinItems: SnapBoardItem[] = block.rows.map((r) => ({
    id: r.id,
    colSpan: clampBubbleColSpanToParent(r.colSpan ?? 1, parentCols, 'free'),
    rowSpan: r.rowSpan ?? 1,
    colStart: r.colStart,
    rowStart: r.rowStart,
  }));
  const notesColSpan = clampBubbleColSpanToParent(
    block.notesColSpan ?? 1,
    parentCols,
    'free'
  );
  const notesRowSpan = block.notesRowSpan ?? 2;
  coinItems.push({
    id: CURRENCY_WRITEIN_BUBBLE_ID,
    colSpan: notesColSpan,
    rowSpan: notesRowSpan,
    colStart:
      block.notesColStart ??
      (parentCols >= 2 ? Math.max(1, parentCols - notesColSpan + 1) : undefined),
    rowStart: block.notesRowStart ?? (parentCols >= 2 ? 1 : undefined),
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
    const parentCols = b.colSpan;
    if (b.type === 'currency') {
      const boardItems = getCurrencyBoardItems(b);
      const nextPlacements = snapBubbleToCell(
        boardItems,
        bubbleId,
        targetColStart,
        targetRowStart,
        parentCols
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
      colSpan: clampBubbleColSpanToParent(r.colSpan ?? 1, parentCols, 'free'),
      rowSpan: r.rowSpan ?? 1,
      colStart: r.colStart,
      rowStart: r.rowStart,
    }));
    const nextPlacements = snapBubbleToCell(
      items,
      bubbleId,
      targetColStart,
      targetRowStart,
      parentCols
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
    const parentCols = b.colSpan;
    const items: SnapBoardItem[] = b.spells.map((sp) => ({
      id: sp.id,
      colSpan: clampBubbleColSpanToParent(sp.colSpan ?? parentCols, parentCols, 'free'),
      rowSpan: sp.rowSpan ?? 1,
      colStart: sp.colStart,
      rowStart: sp.rowStart,
    }));
    const nextPlacements = snapBubbleToCell(
      items,
      spellId,
      targetColStart,
      targetRowStart,
      parentCols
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
    const parentCols = b.colSpan;
    if (b.type === 'spell-level' && Array.isArray(b.spells)) {
      const items: SnapBoardItem[] = b.spells.map((sp) => ({
        id: sp.id,
        colSpan: clampBubbleColSpanToParent(sp.colSpan ?? parentCols, parentCols, 'free'),
        rowSpan: sp.rowSpan ?? 1,
        colStart: sp.colStart,
        rowStart: sp.rowStart,
      }));
      const packed = packBubblesCompact(items, parentCols);
      return { ...b, spells: applySpellPlacements(b.spells, packed) };
    }
    if (b.type === 'currency') {
      const packed = packBubblesCompact(getCurrencyBoardItems(b), parentCols);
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
      colSpan: clampBubbleColSpanToParent(r.colSpan ?? 1, parentCols, 'free'),
      rowSpan: r.rowSpan ?? 1,
      colStart: r.colStart,
      rowStart: r.rowStart,
    }));
    const packed = packBubblesCompact(items, parentCols);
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
    const parentCols = b.colSpan;
    const nextRows = [...b.rows];
    const [moved] = nextRows.splice(fromIndex, 1);
    nextRows.splice(toIndex, 0, moved);
    if (b.type === 'currency') {
      const cleanedCoins = nextRows.map((r) => ({
        ...r,
        colStart: undefined,
        rowStart: undefined,
      }));
      const notesColSpan = clampBubbleColSpanToParent(b.notesColSpan ?? 1, parentCols, 'free');
      const boardItems: SnapBoardItem[] = [
        {
          id: CURRENCY_WRITEIN_BUBBLE_ID,
          colSpan: notesColSpan,
          rowSpan: b.notesRowSpan ?? 2,
          colStart: b.notesColStart ?? (parentCols >= 2 ? Math.max(1, parentCols - notesColSpan + 1) : undefined),
          rowStart: b.notesRowStart ?? (parentCols >= 2 ? 1 : undefined),
        },
        ...cleanedCoins.map((r) => ({
          id: r.id,
          colSpan: clampBubbleColSpanToParent(r.colSpan ?? 1, parentCols, 'free'),
          rowSpan: r.rowSpan ?? 1,
        })),
      ];
      const layout = resolveBubbleGridLayout(boardItems, parentCols);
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
      colSpan: clampBubbleColSpanToParent(r.colSpan ?? 1, parentCols, 'free'),
      rowSpan: r.rowSpan ?? 1,
    }));
    const layout = resolveBubbleGridLayout(items, parentCols);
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
  const nextRow = clampBubbleRowSpan(rowSpan, 'free');
  return blocks.map((b) => {
    if (b.id !== blockId) return b;
    const parentCols = b.colSpan;
    const nextCol = clampBubbleColSpanToParent(colSpan, parentCols, 'free');
    const resizedRows = b.rows.map((r) =>
      r.id === bubbleId
        ? {
            ...r,
            colSpan: nextCol,
            rowSpan: nextRow,
            colStart:
              typeof r.colStart === 'number'
                ? clampColStartForSpan(r.colStart, nextCol, parentCols, 'free')
                : undefined,
          }
        : r
    );
    const targetRow = resizedRows.find((r) => r.id === bubbleId);
    if (!targetRow) return { ...b, rows: resizedRows };
    if (b.type === 'currency') {
      const updatedBlock = { ...b, rows: resizedRows };
      const layout = resolveBubbleGridLayout(getCurrencyBoardItems(updatedBlock), parentCols);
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
    const orderedItems: SnapBoardItem[] = [
      {
        id: targetRow.id,
        colSpan: targetRow.colSpan ?? 1,
        rowSpan: targetRow.rowSpan ?? 1,
        colStart: targetRow.colStart,
        rowStart: targetRow.rowStart,
      },
      ...resizedRows
        .filter((r) => r.id !== bubbleId)
        .map((r) => ({
          id: r.id,
          colSpan: r.colSpan ?? 1,
          rowSpan: r.rowSpan ?? 1,
          colStart: r.colStart,
          rowStart: r.rowStart,
        })),
    ];
    const layout = resolveBubbleGridLayout(orderedItems, parentCols);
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
    const parentCols = b.colSpan;
    const nextSpells = [...b.spells];
    const [moved] = nextSpells.splice(fromIndex, 1);
    nextSpells.splice(toIndex, 0, moved);
    const layout = resolveBubbleGridLayout(
      nextSpells.map((sp) => ({
        id: sp.id,
        colSpan: clampBubbleColSpanToParent(sp.colSpan ?? parentCols, parentCols, 'free'),
        rowSpan: sp.rowSpan ?? 1,
      })),
      parentCols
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
  const nextRow = clampBubbleRowSpan(rowSpan, 'free');
  return blocks.map((b) => {
    if (b.id !== blockId || !Array.isArray(b.spells)) return b;
    const parentCols = b.colSpan;
    const nextCol = clampBubbleColSpanToParent(colSpan, parentCols, 'free');
    const resizedSpells = b.spells.map((sp) =>
      sp.id === spellId
        ? {
            ...sp,
            colSpan: nextCol,
            rowSpan: nextRow,
            colStart:
              typeof sp.colStart === 'number'
                ? clampColStartForSpan(sp.colStart, nextCol, parentCols, 'free')
                : undefined,
          }
        : sp
    );
    const target = resizedSpells.find((sp) => sp.id === spellId);
    if (!target) return { ...b, spells: resizedSpells };
    const orderedItems: SnapBoardItem[] = [
      {
        id: target.id,
        colSpan: target.colSpan ?? parentCols,
        rowSpan: target.rowSpan ?? 1,
        colStart: target.colStart,
        rowStart: target.rowStart,
      },
      ...resizedSpells
        .filter((sp) => sp.id !== spellId)
        .map((sp) => ({
          id: sp.id,
          colSpan: sp.colSpan ?? parentCols,
          rowSpan: sp.rowSpan ?? 1,
          colStart: sp.colStart,
          rowStart: sp.rowStart,
        })),
    ];
    const layout = resolveBubbleGridLayout(orderedItems, parentCols);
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
 * Clears all editable field values across every block (including sub-blocks and spell counts)
 * so the player gets a spotless blank printable character sheet with write-in lines.
 */
export function clearAllBlockValues(
  blocks: CustomSheetBlock[]
): CustomSheetBlock[] {
  return blocks.map((b) => ({
    ...b,
    rows: b.rows.map((r) => ({
      ...r,
      value: '',
      meta: '',
      isProficient: false,
      isClassSkill: false,
      skillRanks: 0,
    })),
    subBlocks: b.subBlocks?.map((sb) => ({
      ...sb,
      rows: sb.rows.map((r) => ({ ...r, value: '', meta: '' })),
    })),
    notesText: '',
    spellSlotsTotal: b.type === 'spell-level' ? '' : b.spellSlotsTotal,
    spellsKnownCount: b.type === 'spell-level' ? '' : b.spellsKnownCount,
    spells: b.type === 'spell-level' ? [] : b.spells,
  }));
}

export function toggleBlockWidth(
  blocks: CustomSheetBlock[],
  blockId: string
): CustomSheetBlock[] {
  const target = blocks.find((b) => b.id === blockId);
  if (!target) return blocks;
  const nextColSpan: GridSpan = target.width === 'full' ? 2 : 4;
  return setBlockGridSize(blocks, blockId, nextColSpan, target.rowSpan);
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
