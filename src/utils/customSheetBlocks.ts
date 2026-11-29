import type { GameSystem } from '../types/ttrpg';

export type SheetBlockType =
  | 'identity'
  | 'abilities'
  | 'vitals'
  | 'saves'
  | 'skills'
  | 'attacks'
  | 'spells'
  | 'features'
  | 'inventory'
  | 'conditions'
  | 'proficiencies'
  | 'notes'
  | 'custom';

export type SheetBlockWidth = 'half' | 'full';

export interface SheetStatRow {
  id: string;
  label: string;
  value: string;
  meta?: string;
}

export interface CustomSheetBlock {
  id: string;
  type: SheetBlockType;
  title: string;
  width: SheetBlockWidth;
  rows: SheetStatRow[];
  notesText?: string;
}

export interface CustomCharacterSheetTemplate {
  id: string;
  name: string;
  system: GameSystem;
  author: string;
  updatedAt: string;
  blocks: CustomSheetBlock[];
}

export interface SheetBlockCatalogItem {
  type: SheetBlockType;
  title: string;
  description: string;
  defaultWidth: SheetBlockWidth;
}

export const SHEET_BLOCK_CATALOG: SheetBlockCatalogItem[] = [
  {
    type: 'identity',
    title: 'Identity & Biography',
    description: 'Name, ancestry/species, class, level, background, and alignment.',
    defaultWidth: 'full',
  },
  {
    type: 'abilities',
    title: 'Ability Scores & Modifiers',
    description: 'STR, DEX, CON, INT, WIS, CHA scores with automatic modifiers.',
    defaultWidth: 'half',
  },
  {
    type: 'vitals',
    title: 'Combat Vitals',
    description: 'Armor Class, Hit Points, Temp HP, Initiative, Speed, and Hero Points.',
    defaultWidth: 'half',
  },
  {
    type: 'saves',
    title: 'Saving Throws',
    description: 'Edition-matched saves (Fort/Ref/Will or 6-Ability Saves).',
    defaultWidth: 'half',
  },
  {
    type: 'skills',
    title: 'Skills & Proficiencies',
    description: 'Key skills, proficiency ranks, and total modifiers.',
    defaultWidth: 'half',
  },
  {
    type: 'attacks',
    title: 'Attacks & Weapons',
    description: 'Weapon attacks, hit bonuses, damage dice, and properties/masteries.',
    defaultWidth: 'full',
  },
  {
    type: 'spells',
    title: 'Spellcasting & Spell Slots',
    description: 'Spell DC, attack bonus, slot counters, and known/prepared spells.',
    defaultWidth: 'half',
  },
  {
    type: 'features',
    title: 'Features, Feats & Traits',
    description: 'Class features, ancestry abilities, feats, and homebrew traits.',
    defaultWidth: 'half',
  },
  {
    type: 'inventory',
    title: 'Inventory & Currency',
    description: 'Coin pouch, carried gear, weight/bulk, and attuned items.',
    defaultWidth: 'half',
  },
  {
    type: 'conditions',
    title: 'Conditions & Defenses',
    description: 'Active conditions, resistances, immunities, and status counters.',
    defaultWidth: 'half',
  },
  {
    type: 'proficiencies',
    title: 'Proficiencies & Languages',
    description: 'Armor training, weapon groups, tools, and spoken languages.',
    defaultWidth: 'half',
  },
  {
    type: 'notes',
    title: 'Campaign Notes & Backstory',
    description: 'Freeform session journal, NPCs, ideals, bonds, and flaws.',
    defaultWidth: 'full',
  },
  {
    type: 'custom',
    title: 'Custom Block',
    description: 'Create any custom stat block (Companion, Bastion, Sanity, Reputation, etc.).',
    defaultWidth: 'half',
  },
];

export type CustomSheetPreset = 'full' | 'combat' | 'caster' | 'blank';

export function computeAbilityModifier(scoreStr: string): string {
  const num = Number.parseInt(scoreStr, 10);
  if (Number.isNaN(num)) return '+0';
  const mod = Math.floor((num - 10) / 2);
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

export function createBlockByType(
  type: SheetBlockType,
  system: GameSystem,
  idSuffix?: string
): CustomSheetBlock {
  const suffix = idSuffix ?? `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const id = `blk-${type}-${suffix}`;
  const isPathfinder = system === 'pf1e' || system === 'pf2e';

  switch (type) {
    case 'identity':
      return {
        id,
        type,
        title: 'Identity & Biography',
        width: 'full',
        rows: [
          { id: `${id}-r1`, label: 'Character Name', value: 'New Adventurer' },
          { id: `${id}-r2`, label: isPathfinder ? 'Ancestry / Heritage' : 'Species / Race', value: 'Human' },
          { id: `${id}-r3`, label: 'Class & Subclass', value: 'Fighter' },
          { id: `${id}-r4`, label: 'Level', value: '1' },
          { id: `${id}-r5`, label: 'Background', value: 'Soldier' },
          { id: `${id}-r6`, label: 'Alignment / Edicts', value: 'Neutral Good' },
        ],
      };
    case 'abilities':
      return {
        id,
        type,
        title: 'Ability Scores & Modifiers',
        width: 'half',
        rows: [
          { id: `${id}-str`, label: 'STR', value: '16', meta: 'Strength' },
          { id: `${id}-dex`, label: 'DEX', value: '14', meta: 'Dexterity' },
          { id: `${id}-con`, label: 'CON', value: '14', meta: 'Constitution' },
          { id: `${id}-int`, label: 'INT', value: '10', meta: 'Intelligence' },
          { id: `${id}-wis`, label: 'WIS', value: '12', meta: 'Wisdom' },
          { id: `${id}-cha`, label: 'CHA', value: '10', meta: 'Charisma' },
        ],
      };
    case 'vitals':
      return {
        id,
        type,
        title: 'Combat Vitals',
        width: 'half',
        rows: [
          { id: `${id}-ac`, label: 'Armor Class (AC)', value: '16', meta: isPathfinder ? 'Flat-Footed / Touch' : 'Standard' },
          { id: `${id}-hp`, label: 'Hit Points (Cur / Max)', value: '12 / 12', meta: 'Temp: 0' },
          { id: `${id}-init`, label: isPathfinder ? 'Perception / Init' : 'Initiative', value: '+2' },
          { id: `${id}-spd`, label: 'Speed', value: system === 'pf2e' ? '25 ft.' : '30 ft.' },
          { id: `${id}-hd`, label: system === 'pf2e' ? 'Hero Points' : 'Hit Dice', value: system === 'pf2e' ? '1 / 3' : '1d10' },
          { id: `${id}-pb`, label: system === 'pf1e' ? 'Base Attack Bonus' : 'Proficiency', value: system === 'pf1e' ? '+1' : '+2' },
        ],
      };
    case 'saves':
      return {
        id,
        type,
        title: 'Saving Throws',
        width: 'half',
        rows: isPathfinder
          ? [
              { id: `${id}-fort`, label: 'Fortitude', value: '+5', meta: 'CON · Expert' },
              { id: `${id}-ref`, label: 'Reflex', value: '+4', meta: 'DEX · Trained' },
              { id: `${id}-will`, label: 'Will', value: '+3', meta: 'WIS · Trained' },
            ]
          : [
              { id: `${id}-str`, label: 'Strength Save', value: '+5', meta: 'Proficient' },
              { id: `${id}-dex`, label: 'Dexterity Save', value: '+2', meta: '—' },
              { id: `${id}-con`, label: 'Constitution Save', value: '+4', meta: 'Proficient' },
              { id: `${id}-int`, label: 'Intelligence Save', value: '+0', meta: '—' },
              { id: `${id}-wis`, label: 'Wisdom Save', value: '+1', meta: '—' },
              { id: `${id}-cha`, label: 'Charisma Save', value: '+0', meta: '—' },
            ],
      };
    case 'skills':
      return {
        id,
        type,
        title: 'Skills & Proficiencies',
        width: 'half',
        rows: [
          { id: `${id}-s1`, label: 'Athletics (STR)', value: '+5', meta: 'Trained' },
          { id: `${id}-s2`, label: 'Perception (WIS)', value: '+3', meta: 'Trained' },
          { id: `${id}-s3`, label: 'Stealth (DEX)', value: '+2', meta: 'Untrained' },
          { id: `${id}-s4`, label: 'Arcana (INT)', value: '+0', meta: 'Untrained' },
          { id: `${id}-s5`, label: isPathfinder ? 'Diplomacy (CHA)' : 'Persuasion (CHA)', value: '+2', meta: 'Trained' },
        ],
      };
    case 'attacks':
      return {
        id,
        type,
        title: 'Attacks & Weapons',
        width: 'full',
        rows: [
          {
            id: `${id}-a1`,
            label: 'Longsword',
            value: '+5 to hit · 1d8+3 slashing',
            meta: system === '5e-2024' ? 'Versatile (1d10) · Sap' : system === 'pf2e' ? 'Versatile P · Sword' : system === 'pf1e' ? '19-20/×2' : 'Versatile (1d10)',
          },
          {
            id: `${id}-a2`,
            label: 'Shortbow',
            value: '+4 to hit · 1d6+2 piercing',
            meta: system === '5e-2024' ? 'Range 80/320 · Vex' : 'Range 60/80 ft.',
          },
        ],
      };
    case 'spells':
      return {
        id,
        type,
        title: 'Spellcasting & Spell Slots',
        width: 'half',
        rows: [
          { id: `${id}-dc`, label: 'Spell Save DC', value: '13', meta: 'Spell Attack: +5' },
          { id: `${id}-slots`, label: system === 'pf2e' ? 'Rank 1 Slots' : '1st-Level Slots', value: '2 / 2' },
          { id: `${id}-cantrips`, label: 'Cantrips', value: 'Light, Mage Hand' },
          { id: `${id}-prep`, label: 'Prepared / Known', value: 'Shield, Magic Missile' },
        ],
      };
    case 'features':
      return {
        id,
        type,
        title: 'Features, Feats & Traits',
        width: 'half',
        rows: [
          { id: `${id}-f1`, label: 'Core Class Feature', value: 'Second Wind / Attack of Opportunity' },
          { id: `${id}-f2`, label: 'Ancestry / Species Trait', value: 'Versatile Heritage' },
          { id: `${id}-f3`, label: 'Feat', value: 'Tough / Power Attack' },
        ],
      };
    case 'inventory':
      return {
        id,
        type,
        title: 'Equipment, Inventory & Currency',
        width: 'half',
        rows: [
          { id: `${id}-coin`, label: 'Currency', value: '15 gp · 0 sp · 0 cp' },
          { id: `${id}-i1`, label: 'Explorer’s Pack', value: '1', meta: system === 'pf2e' ? 'Bulk 2' : '10 lb.' },
          { id: `${id}-i2`, label: 'Healing Potion', value: '2', meta: 'Consumable' },
        ],
      };
    case 'conditions':
      return {
        id,
        type,
        title: 'Conditions & Defenses',
        width: 'half',
        rows: [
          { id: `${id}-c1`, label: 'Active Conditions', value: 'None' },
          { id: `${id}-c2`, label: 'Resistances / Immunities', value: 'None' },
          { id: `${id}-c3`, label: system === 'pf2e' ? 'Dying / Wounded' : 'Exhaustion / Death Saves', value: '0' },
        ],
      };
    case 'proficiencies':
      return {
        id,
        type,
        title: 'Proficiencies & Languages',
        width: 'half',
        rows: [
          { id: `${id}-p1`, label: 'Armor & Shields', value: 'Light, Medium, Shields' },
          { id: `${id}-p2`, label: 'Weapons', value: 'Simple, Martial' },
          { id: `${id}-p3`, label: 'Languages', value: 'Common, Dwarvish' },
        ],
      };
    case 'notes':
      return {
        id,
        type,
        title: 'Campaign Notes & Backstory',
        width: 'full',
        rows: [],
        notesText: 'Record party allies, active quests, character backstory, and session notes here.',
      };
    case 'custom':
    default:
      return {
        id,
        type: 'custom',
        title: 'Custom Block',
        width: 'half',
        rows: [
          { id: `${id}-c1`, label: 'Field 1', value: 'Value' },
          { id: `${id}-c2`, label: 'Field 2', value: 'Value' },
        ],
        notesText: '',
      };
  }
}

export function createBlocksForPreset(
  preset: CustomSheetPreset,
  system: GameSystem
): CustomSheetBlock[] {
  const typesByPreset: Record<CustomSheetPreset, SheetBlockType[]> = {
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
      'conditions',
      'proficiencies',
      'notes',
    ],
    combat: ['identity', 'abilities', 'vitals', 'saves', 'attacks', 'conditions'],
    caster: ['identity', 'abilities', 'vitals', 'saves', 'spells', 'features', 'notes'],
    blank: ['identity'],
  };
  return typesByPreset[preset].map((t, i) => createBlockByType(t, system, `${preset}-${i}`));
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
  return next;
}

export function toggleBlockWidth(
  blocks: CustomSheetBlock[],
  blockId: string
): CustomSheetBlock[] {
  return blocks.map((b) =>
    b.id === blockId ? { ...b, width: b.width === 'full' ? 'half' : 'full' } : b
  );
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
  preset: CustomSheetPreset = 'full'
): CustomCharacterSheetTemplate {
  return {
    id: `csheet-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: name.trim() || 'Custom Character Sheet',
    system,
    author: author.trim() || 'Community Creator',
    updatedAt: new Date().toISOString().slice(0, 10),
    blocks: createBlocksForPreset(preset, system),
  };
}
