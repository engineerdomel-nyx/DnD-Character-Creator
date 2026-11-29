import type { GameSystem, HomebrewCategory } from '../types/ttrpg';

export type HomebrewFieldKind = 'text' | 'select' | 'multiselect';

export interface HomebrewCharacteristicField {
  id: string;
  label: string;
  kind: HomebrewFieldKind;
  placeholder?: string;
  options?: string[];
  defaultValue?: string;
  wide?: boolean;
  monospace?: boolean;
}

export interface EditionCategorySchema {
  system: GameSystem;
  category: HomebrewCategory;
  sourceReference: string;
  fields: HomebrewCharacteristicField[];
}

/**
 * Ordered editions for Homebrew Studio creation & filtering:
 * PF1e -> PF2e -> D&D 5e (2014) -> D&D 5.5e (2024)
 */
export const HOMEBREW_EDITION_ORDER: GameSystem[] = [
  'pf1e',
  'pf2e',
  '5e-2014',
  '5e-2024',
];

// ============================================================================
// 1. PATHFINDER 1st EDITION (Core Rulebook / Ultimate Equipment)
// ============================================================================
const PF1E_SCHEMAS: Record<HomebrewCategory, EditionCategorySchema> = {
  Weapon: {
    system: 'pf1e',
    category: 'Weapon',
    sourceReference: 'Pathfinder 1e Core Rulebook & Ultimate Equipment · Weapons Table',
    fields: [
      {
        id: 'proficiency',
        label: 'Proficiency Category',
        kind: 'select',
        options: ['Simple', 'Martial', 'Exotic'],
        defaultValue: 'Martial',
      },
      {
        id: 'handedness',
        label: 'Encumbrance / Handedness',
        kind: 'select',
        options: [
          'Unarmed',
          'Light Melee',
          'One-Handed Melee',
          'Two-Handed Melee',
          'Ranged',
          'Ammunition',
        ],
        defaultValue: 'One-Handed Melee',
      },
      {
        id: 'cost',
        label: 'Cost',
        kind: 'text',
        placeholder: 'e.g. 15 gp',
        defaultValue: '15 gp',
        monospace: true,
      },
      {
        id: 'dmgSmall',
        label: 'Dmg (Small)',
        kind: 'text',
        placeholder: 'e.g. 1d6',
        defaultValue: '1d6',
        monospace: true,
      },
      {
        id: 'dmgMedium',
        label: 'Dmg (Medium)',
        kind: 'text',
        placeholder: 'e.g. 1d8',
        defaultValue: '1d8',
        monospace: true,
      },
      {
        id: 'critical',
        label: 'Critical Range & Multiplier',
        kind: 'text',
        placeholder: 'e.g. 19-20/×2 or ×3',
        defaultValue: '19-20/×2',
        monospace: true,
      },
      {
        id: 'rangeIncrement',
        label: 'Range Increment',
        kind: 'text',
        placeholder: 'e.g. — or 10 ft. / 100 ft.',
        defaultValue: '—',
        monospace: true,
      },
      {
        id: 'weight',
        label: 'Weight',
        kind: 'text',
        placeholder: 'e.g. 4 lbs.',
        defaultValue: '4 lbs.',
        monospace: true,
      },
      {
        id: 'damageType',
        label: 'Damage Type',
        kind: 'select',
        options: ['S (Slashing)', 'P (Piercing)', 'B (Bludgeoning)', 'B or P', 'P or S', 'B and P'],
        defaultValue: 'S (Slashing)',
      },
      {
        id: 'material',
        label: 'Special Material',
        kind: 'select',
        options: ['Standard Steel', 'Cold Iron', 'Alchemical Silver', 'Adamantine', 'Mithral', 'Darkwood'],
        defaultValue: 'Standard Steel',
      },
      {
        id: 'weaponGroup',
        label: 'Fighter Weapon Group',
        kind: 'select',
        options: [
          'Heavy Blades',
          'Light Blades',
          'Axes',
          'Bows',
          'Crossbows',
          'Close',
          'Double',
          'Flails',
          'Hammers',
          'Monk',
          'Natural',
          'Polearms',
          'Spears',
          'Thrown',
        ],
        defaultValue: 'Heavy Blades',
      },
      {
        id: 'specialQualities',
        label: 'Special Weapon Qualities',
        kind: 'multiselect',
        options: [
          'Blocking',
          'Brace',
          'Deadly',
          'Disarm',
          'Distracting',
          'Double',
          'Finesse',
          'Fragile',
          'Grapple',
          'Monk',
          'Nonlethal',
          'Performance',
          'Reach',
          'Sunder',
          'Trip',
        ],
        defaultValue: '',
        wide: true,
      },
    ],
  },
  Armor: {
    system: 'pf1e',
    category: 'Armor',
    sourceReference: 'Pathfinder 1e Core Rulebook · Armor & Shields Table',
    fields: [
      {
        id: 'armorCategory',
        label: 'Armor Category',
        kind: 'select',
        options: ['Light Armor', 'Medium Armor', 'Heavy Armor', 'Shield', 'Armor Extra'],
        defaultValue: 'Medium Armor',
      },
      {
        id: 'cost',
        label: 'Cost',
        kind: 'text',
        placeholder: 'e.g. 200 gp',
        defaultValue: '200 gp',
        monospace: true,
      },
      {
        id: 'armorBonus',
        label: 'Armor / Shield Bonus',
        kind: 'text',
        placeholder: 'e.g. +6',
        defaultValue: '+6',
        monospace: true,
      },
      {
        id: 'maxDexBonus',
        label: 'Maximum Dex Bonus',
        kind: 'text',
        placeholder: 'e.g. +3 or —',
        defaultValue: '+3',
        monospace: true,
      },
      {
        id: 'armorCheckPenalty',
        label: 'Armor Check Penalty (ACP)',
        kind: 'text',
        placeholder: 'e.g. -4',
        defaultValue: '-4',
        monospace: true,
      },
      {
        id: 'arcaneSpellFailure',
        label: 'Arcane Spell Failure (ASF)',
        kind: 'text',
        placeholder: 'e.g. 25%',
        defaultValue: '25%',
        monospace: true,
      },
      {
        id: 'speed30',
        label: 'Speed (30 ft. Base)',
        kind: 'text',
        placeholder: 'e.g. 20 ft.',
        defaultValue: '20 ft.',
        monospace: true,
      },
      {
        id: 'speed20',
        label: 'Speed (20 ft. Base)',
        kind: 'text',
        placeholder: 'e.g. 15 ft.',
        defaultValue: '15 ft.',
        monospace: true,
      },
      {
        id: 'weight',
        label: 'Weight',
        kind: 'text',
        placeholder: 'e.g. 30 lbs.',
        defaultValue: '30 lbs.',
        monospace: true,
      },
      {
        id: 'material',
        label: 'Special Material',
        kind: 'select',
        options: ['Standard', 'Mithral', 'Adamantine', 'Dragonhide', 'Darkleaf Cloth', 'Darkwood'],
        defaultValue: 'Standard',
      },
    ],
  },
  'Magic Weapon': {
    system: 'pf1e',
    category: 'Magic Weapon',
    sourceReference: 'Pathfinder 1e Core Rulebook · Magic Weapons & Crafting',
    fields: [
      {
        id: 'baseWeapon',
        label: 'Base Weapon',
        kind: 'text',
        placeholder: 'e.g. Masterwork Longsword',
        defaultValue: 'Longsword',
      },
      {
        id: 'enhancementBonus',
        label: 'Enhancement Bonus',
        kind: 'select',
        options: ['+1', '+2', '+3', '+4', '+5'],
        defaultValue: '+1',
      },
      {
        id: 'dmgAndCrit',
        label: 'Damage & Critical',
        kind: 'text',
        placeholder: 'e.g. 1d8+1 + 1d6 fire · 19-20/×2',
        defaultValue: '1d8+1 · 19-20/×2',
        monospace: true,
      },
      {
        id: 'aura',
        label: 'Aura (Strength & School)',
        kind: 'text',
        placeholder: 'e.g. Moderate Evocation',
        defaultValue: 'Moderate Evocation',
      },
      {
        id: 'casterLevel',
        label: 'Caster Level (CL)',
        kind: 'text',
        placeholder: 'e.g. CL 10th',
        defaultValue: 'CL 8th',
        monospace: true,
      },
      {
        id: 'slot',
        label: 'Slot',
        kind: 'select',
        options: ['None (Held)', 'Wrists', 'Hands'],
        defaultValue: 'None (Held)',
      },
      {
        id: 'price',
        label: 'Market Price',
        kind: 'text',
        placeholder: 'e.g. 8,315 gp',
        defaultValue: '8,315 gp',
        monospace: true,
      },
      {
        id: 'craftCost',
        label: 'Construction Cost',
        kind: 'text',
        placeholder: 'e.g. 4,315 gp',
        defaultValue: '4,315 gp',
        monospace: true,
      },
      {
        id: 'weight',
        label: 'Weight',
        kind: 'text',
        placeholder: 'e.g. 4 lbs.',
        defaultValue: '4 lbs.',
        monospace: true,
      },
      {
        id: 'specialAbilities',
        label: 'Weapon Special Abilities',
        kind: 'multiselect',
        options: [
          'Bane (+1)',
          'Corrosive (+1)',
          'Defending (+1)',
          'Flaming (+1)',
          'Frost (+1)',
          'Ghost Touch (+1)',
          'Keen (+1)',
          'Merciful (+1)',
          'Shock (+1)',
          'Flaming Burst (+2)',
          'Holy (+2)',
          'Unholy (+2)',
          'Speed (+3)',
          'Brilliant Energy (+4)',
          'Vorpal (+5)',
        ],
        defaultValue: '',
        wide: true,
      },
      {
        id: 'constructionReqs',
        label: 'Construction Requirements',
        kind: 'text',
        placeholder: 'e.g. Craft Magic Arms and Armor, fireball',
        defaultValue: 'Craft Magic Arms and Armor',
        wide: true,
      },
    ],
  },
  'Magic Armor': {
    system: 'pf1e',
    category: 'Magic Armor',
    sourceReference: 'Pathfinder 1e Core Rulebook · Magic Armor & Shields',
    fields: [
      {
        id: 'baseArmor',
        label: 'Base Armor / Shield',
        kind: 'text',
        placeholder: 'e.g. Masterwork Breastplate',
        defaultValue: 'Breastplate',
      },
      {
        id: 'enhancementBonus',
        label: 'Enhancement Bonus',
        kind: 'select',
        options: ['+1', '+2', '+3', '+4', '+5'],
        defaultValue: '+1',
      },
      {
        id: 'acAndPenalties',
        label: 'Total AC / Max Dex / ACP / ASF',
        kind: 'text',
        placeholder: 'e.g. +7 AC · Max Dex +3 · ACP -3 · ASF 25%',
        defaultValue: '+7 AC · Max Dex +3 · ACP -3 · ASF 25%',
        monospace: true,
      },
      {
        id: 'aura',
        label: 'Aura (Strength & School)',
        kind: 'text',
        placeholder: 'e.g. Faint Abjuration',
        defaultValue: 'Faint Abjuration',
      },
      {
        id: 'casterLevel',
        label: 'Caster Level (CL)',
        kind: 'text',
        placeholder: 'e.g. CL 7th',
        defaultValue: 'CL 5th',
        monospace: true,
      },
      {
        id: 'slot',
        label: 'Slot',
        kind: 'select',
        options: ['Armor', 'Shield'],
        defaultValue: 'Armor',
      },
      {
        id: 'price',
        label: 'Market Price',
        kind: 'text',
        placeholder: 'e.g. 4,350 gp',
        defaultValue: '4,350 gp',
        monospace: true,
      },
      {
        id: 'craftCost',
        label: 'Construction Cost',
        kind: 'text',
        placeholder: 'e.g. 2,350 gp',
        defaultValue: '2,350 gp',
        monospace: true,
      },
      {
        id: 'weight',
        label: 'Weight',
        kind: 'text',
        placeholder: 'e.g. 30 lbs.',
        defaultValue: '30 lbs.',
        monospace: true,
      },
      {
        id: 'specialAbilities',
        label: 'Armor Special Abilities',
        kind: 'multiselect',
        options: [
          'Glamered (+2,700 gp)',
          'Shadow (+3,750 gp)',
          'Slick (+3,750 gp)',
          'Light Fortification (+1)',
          'Spell Storing (+1)',
          'Spell Resistance 13 (+2)',
          'Ghost Touch (+3)',
          'Invulnerability (+3)',
          'Moderate Fortification (+3)',
          'Heavy Fortification (+5)',
        ],
        defaultValue: '',
        wide: true,
      },
      {
        id: 'constructionReqs',
        label: 'Construction Requirements',
        kind: 'text',
        placeholder: 'e.g. Craft Magic Arms and Armor, shield of faith',
        defaultValue: 'Craft Magic Arms and Armor',
        wide: true,
      },
    ],
  },
  Spell: {
    system: 'pf1e',
    category: 'Spell',
    sourceReference: 'Pathfinder 1e Core Rulebook · Spell Stat Block',
    fields: [
      {
        id: 'school',
        label: 'School & Subschool / Descriptors',
        kind: 'text',
        placeholder: 'e.g. Evocation [fire]',
        defaultValue: 'Evocation [fire]',
      },
      {
        id: 'classLevels',
        label: 'Class & Spell Level',
        kind: 'text',
        placeholder: 'e.g. Sorcerer/Wizard 3, Magus 3',
        defaultValue: 'Sorcerer/Wizard 3',
      },
      {
        id: 'castingTime',
        label: 'Casting Time',
        kind: 'select',
        options: [
          '1 standard action',
          '1 swift action',
          '1 immediate action',
          '1 full-round action',
          '1 round',
          '1 minute',
          '10 minutes',
        ],
        defaultValue: '1 standard action',
      },
      {
        id: 'components',
        label: 'Components',
        kind: 'text',
        placeholder: 'e.g. V, S, M (guano and sulfur)',
        defaultValue: 'V, S',
      },
      {
        id: 'range',
        label: 'Range',
        kind: 'select',
        options: [
          'Personal',
          'Touch',
          'Close (25 ft. + 5 ft./2 levels)',
          'Medium (100 ft. + 10 ft./level)',
          'Long (400 ft. + 40 ft./level)',
          'Unlimited',
        ],
        defaultValue: 'Medium (100 ft. + 10 ft./level)',
      },
      {
        id: 'areaTarget',
        label: 'Area / Target / Effect',
        kind: 'text',
        placeholder: 'e.g. 20-ft.-radius spread',
        defaultValue: 'One creature',
      },
      {
        id: 'duration',
        label: 'Duration',
        kind: 'text',
        placeholder: 'e.g. Instantaneous or 1 round/level (D)',
        defaultValue: 'Instantaneous',
      },
      {
        id: 'savingThrow',
        label: 'Saving Throw',
        kind: 'text',
        placeholder: 'e.g. Reflex half, Will negates, None',
        defaultValue: 'Reflex half',
      },
      {
        id: 'spellResistance',
        label: 'Spell Resistance (SR)',
        kind: 'select',
        options: ['Yes', 'No', 'Yes (harmless)', 'Yes (object)'],
        defaultValue: 'Yes',
      },
      {
        id: 'damageDice',
        label: 'Damage / Scaling Dice',
        kind: 'text',
        placeholder: 'e.g. 1d6/level (max 10d6)',
        defaultValue: '1d6/level',
        monospace: true,
      },
    ],
  },
  Feat: {
    system: 'pf1e',
    category: 'Feat',
    sourceReference: 'Pathfinder 1e Core Rulebook · Feats Format',
    fields: [
      {
        id: 'featType',
        label: 'Feat Type',
        kind: 'select',
        options: ['General', 'Combat', 'Metamagic', 'Item Creation', 'Teamwork', 'Critical', 'Style', 'Grit / Panache', 'Story'],
        defaultValue: 'Combat',
      },
      {
        id: 'prerequisites',
        label: 'Prerequisites',
        kind: 'text',
        placeholder: 'e.g. STR 13, Power Attack, BAB +1',
        defaultValue: 'BAB +1',
        wide: true,
      },
      {
        id: 'normal',
        label: 'Normal (Without Feat)',
        kind: 'text',
        placeholder: 'e.g. You provoke an AoO when attempting this maneuver.',
        defaultValue: '',
        wide: true,
      },
      {
        id: 'special',
        label: 'Special (Bonus Feat / Stacking)',
        kind: 'text',
        placeholder: 'e.g. A fighter may select this as a combat bonus feat.',
        defaultValue: '',
        wide: true,
      },
    ],
  },
  Class: {
    system: 'pf1e',
    category: 'Class',
    sourceReference: 'Pathfinder 1e Core Rulebook · Base Class Chassis',
    fields: [
      {
        id: 'hitDie',
        label: 'Hit Die',
        kind: 'select',
        options: ['d6', 'd8', 'd10', 'd12'],
        defaultValue: 'd8',
      },
      {
        id: 'babProgression',
        label: 'BAB Progression',
        kind: 'select',
        options: ['Full (+1/level)', '3/4 (+0.75/level)', '1/2 (+0.5/level)'],
        defaultValue: '3/4 (+0.75/level)',
      },
      {
        id: 'goodSaves',
        label: 'Good Saving Throws',
        kind: 'multiselect',
        options: ['Fortitude', 'Reflex', 'Will'],
        defaultValue: 'Fortitude, Will',
      },
      {
        id: 'skillRanks',
        label: 'Skill Ranks per Level',
        kind: 'select',
        options: ['2 + Int modifier', '4 + Int modifier', '6 + Int modifier', '8 + Int modifier'],
        defaultValue: '4 + Int modifier',
      },
      {
        id: 'alignment',
        label: 'Alignment Requirement',
        kind: 'text',
        placeholder: 'e.g. Any, Any non-lawful',
        defaultValue: 'Any',
      },
      {
        id: 'startingWealth',
        label: 'Starting Wealth',
        kind: 'text',
        placeholder: 'e.g. 4d6 × 10 gp',
        defaultValue: '4d6 × 10 gp',
        monospace: true,
      },
      {
        id: 'casting',
        label: 'Spellcasting Progression',
        kind: 'select',
        options: ['None', '4th-Level Caster', '6th-Level Prepared', '6th-Level Spontaneous', '9th-Level Prepared', '9th-Level Spontaneous'],
        defaultValue: '6th-Level Prepared',
      },
      {
        id: 'proficiencies',
        label: 'Weapon & Armor Proficiencies',
        kind: 'text',
        placeholder: 'e.g. Simple & Martial weapons, Light & Medium armor, Shields',
        defaultValue: 'Simple weapons, Light armor',
        wide: true,
      },
    ],
  },
  Subclass: {
    system: 'pf1e',
    category: 'Subclass',
    sourceReference: 'Pathfinder 1e · Archetype / Bloodline / Order / Mystery',
    fields: [
      {
        id: 'parentClass',
        label: 'Parent Class',
        kind: 'text',
        placeholder: 'e.g. Fighter, Paladin, Sorcerer',
        defaultValue: 'Fighter',
      },
      {
        id: 'archetypeKind',
        label: 'Variant Type',
        kind: 'select',
        options: ['Archetype', 'Bloodline', 'Order', 'Domain', 'Mystery', 'Arcane School', 'Patron', 'Combat Style'],
        defaultValue: 'Archetype',
      },
      {
        id: 'unlockLevels',
        label: 'Feature Levels',
        kind: 'text',
        placeholder: 'e.g. 1st, 3rd, 7th, 11th, 15th',
        defaultValue: '1st, 3rd, 7th, 11th',
      },
      {
        id: 'replaces',
        label: 'Replaces / Alters Features',
        kind: 'text',
        placeholder: 'e.g. Replaces Bravery and Armor Training 1',
        defaultValue: '',
        wide: true,
      },
    ],
  },
};

// ============================================================================
// 2. PATHFINDER 2nd EDITION REMASTER (Player Core / GM Core / Treasure Vault)
// ============================================================================
const PF2E_SCHEMAS: Record<HomebrewCategory, EditionCategorySchema> = {
  Weapon: {
    system: 'pf2e',
    category: 'Weapon',
    sourceReference: 'Pathfinder 2e Player Core · Weapons & Traits Table',
    fields: [
      {
        id: 'proficiency',
        label: 'Weapon Category',
        kind: 'select',
        options: ['Unarmed', 'Simple', 'Martial', 'Advanced'],
        defaultValue: 'Martial',
      },
      {
        id: 'weaponGroup',
        label: 'Weapon Group',
        kind: 'select',
        options: [
          'Sword',
          'Axe',
          'Bow',
          'Brawling',
          'Club',
          'Crossbow',
          'Dart',
          'Firearm',
          'Flail',
          'Hammer',
          'Knife',
          'Pick',
          'Polearm',
          'Shield',
          'Sling',
          'Spear',
        ],
        defaultValue: 'Sword',
      },
      {
        id: 'price',
        label: 'Price',
        kind: 'text',
        placeholder: 'e.g. 1 gp, 2 gp',
        defaultValue: '2 gp',
        monospace: true,
      },
      {
        id: 'damage',
        label: 'Damage Die & Type',
        kind: 'text',
        placeholder: 'e.g. 1d8 S, 1d6 P, 1d10 B',
        defaultValue: '1d8 S',
        monospace: true,
      },
      {
        id: 'hands',
        label: 'Hands',
        kind: 'select',
        options: ['1', '1+', '2'],
        defaultValue: '1',
      },
      {
        id: 'bulk',
        label: 'Bulk',
        kind: 'select',
        options: ['—', 'L', '1', '2', '3'],
        defaultValue: '1',
      },
      {
        id: 'range',
        label: 'Range Increment',
        kind: 'text',
        placeholder: 'e.g. — or 60 ft.',
        defaultValue: '—',
        monospace: true,
      },
      {
        id: 'reload',
        label: 'Reload',
        kind: 'select',
        options: ['—', '0', '1', '2'],
        defaultValue: '—',
      },
      {
        id: 'traits',
        label: 'Weapon Traits',
        kind: 'multiselect',
        options: [
          'Agile',
          'Backstabber',
          'Backswing',
          'Deadly d8',
          'Disarm',
          'Fatal d10',
          'Finesse',
          'Forceful',
          'Free-Hand',
          'Parry',
          'Propulsive',
          'Reach',
          'Shove',
          'Sweep',
          'Thrown 20 ft.',
          'Trip',
          'Twin',
          'Two-Hand d10',
          'Unarmed',
          'Versatile P',
          'Volley 30 ft.',
        ],
        defaultValue: 'Versatile P',
        wide: true,
      },
      {
        id: 'critSpec',
        label: 'Critical Specialization Effect',
        kind: 'text',
        placeholder: 'e.g. Target is off-guard until start of your next turn.',
        defaultValue: '',
        wide: true,
      },
    ],
  },
  Armor: {
    system: 'pf2e',
    category: 'Armor',
    sourceReference: 'Pathfinder 2e Player Core · Armor & Shields Table',
    fields: [
      {
        id: 'armorCategory',
        label: 'Armor Category',
        kind: 'select',
        options: ['Unarmored', 'Light', 'Medium', 'Heavy', 'Shield'],
        defaultValue: 'Medium',
      },
      {
        id: 'armorGroup',
        label: 'Armor Group',
        kind: 'select',
        options: ['Cloth', 'Leather', 'Composite', 'Chain', 'Plate', 'Wood', 'Skeletal', 'None (Shield)'],
        defaultValue: 'Plate',
      },
      {
        id: 'price',
        label: 'Price',
        kind: 'text',
        placeholder: 'e.g. 8 gp, 30 gp',
        defaultValue: '8 gp',
        monospace: true,
      },
      {
        id: 'acBonus',
        label: 'AC Bonus',
        kind: 'text',
        placeholder: 'e.g. +4',
        defaultValue: '+4',
        monospace: true,
      },
      {
        id: 'dexCap',
        label: 'Dex Cap',
        kind: 'text',
        placeholder: 'e.g. +1',
        defaultValue: '+1',
        monospace: true,
      },
      {
        id: 'checkPenalty',
        label: 'Check Penalty',
        kind: 'select',
        options: ['0', '-1', '-2', '-3'],
        defaultValue: '-2',
      },
      {
        id: 'speedPenalty',
        label: 'Speed Penalty',
        kind: 'select',
        options: ['—', '-5 ft.', '-10 ft.'],
        defaultValue: '-5 ft.',
      },
      {
        id: 'strThreshold',
        label: 'Strength (Ignore Penalties)',
        kind: 'select',
        options: ['—', '+0', '+1', '+2', '+3', '+4'],
        defaultValue: '+3',
      },
      {
        id: 'bulk',
        label: 'Bulk',
        kind: 'select',
        options: ['L', '1', '2', '3', '4'],
        defaultValue: '2',
      },
      {
        id: 'traits',
        label: 'Armor / Shield Traits',
        kind: 'multiselect',
        options: ['Bulwark', 'Comfort', 'Flexible', 'Laminar', 'Noisy', 'Ponderous', 'Foldaway', 'Hefty'],
        defaultValue: '',
        wide: true,
      },
      {
        id: 'shieldStats',
        label: 'Shield Hardness / HP / BT (if Shield)',
        kind: 'text',
        placeholder: 'e.g. Hardness 5 · HP 20 (BT 10)',
        defaultValue: '',
        wide: true,
        monospace: true,
      },
    ],
  },
  'Magic Weapon': {
    system: 'pf2e',
    category: 'Magic Weapon',
    sourceReference: 'Pathfinder 2e GM Core · Specific Magic Weapons & Runes',
    fields: [
      {
        id: 'itemLevel',
        label: 'Item Level',
        kind: 'text',
        placeholder: 'e.g. Level 8',
        defaultValue: 'Level 8',
        monospace: true,
      },
      {
        id: 'rarity',
        label: 'Rarity',
        kind: 'select',
        options: ['Common', 'Uncommon', 'Rare', 'Unique'],
        defaultValue: 'Uncommon',
      },
      {
        id: 'price',
        label: 'Price',
        kind: 'text',
        placeholder: 'e.g. 500 gp',
        defaultValue: '500 gp',
        monospace: true,
      },
      {
        id: 'baseWeapon',
        label: 'Base Weapon & Group',
        kind: 'text',
        placeholder: 'e.g. Longsword (Sword)',
        defaultValue: 'Longsword (Sword)',
      },
      {
        id: 'fundamentalRunes',
        label: 'Fundamental Runes',
        kind: 'select',
        options: [
          '+1 Weapon Potency',
          '+1 Striking',
          '+2 Striking',
          '+2 Greater Striking',
          '+3 Greater Striking',
          '+3 Major Striking',
        ],
        defaultValue: '+1 Striking',
      },
      {
        id: 'damage',
        label: 'Total Damage Dice',
        kind: 'text',
        placeholder: 'e.g. 2d8 S + 1d6 fire',
        defaultValue: '2d8 S + 1d6 fire',
        monospace: true,
      },
      {
        id: 'usageAndBulk',
        label: 'Usage & Bulk',
        kind: 'text',
        placeholder: 'e.g. Held in 1 hand · Bulk 1',
        defaultValue: 'Held in 1 hand · Bulk 1',
      },
      {
        id: 'activate',
        label: 'Activate Action & Frequency',
        kind: 'text',
        placeholder: 'e.g. [◆◆] Command · Once per day',
        defaultValue: '[◆] Command · Once per day',
      },
      {
        id: 'propertyRunes',
        label: 'Property Runes & Traits',
        kind: 'multiselect',
        options: [
          'Magical',
          'Flaming',
          'Frost',
          'Shock',
          'Corrosive',
          'Ghost Touch',
          'Returning',
          'Shifting',
          'Keen',
          'Astral',
          'Holy',
          'Unholy',
          'Speed',
          'Cursed',
        ],
        defaultValue: 'Magical, Flaming',
        wide: true,
      },
    ],
  },
  'Magic Armor': {
    system: 'pf2e',
    category: 'Magic Armor',
    sourceReference: 'Pathfinder 2e GM Core · Magic Armor & Runes',
    fields: [
      {
        id: 'itemLevel',
        label: 'Item Level',
        kind: 'text',
        placeholder: 'e.g. Level 8',
        defaultValue: 'Level 8',
        monospace: true,
      },
      {
        id: 'rarity',
        label: 'Rarity',
        kind: 'select',
        options: ['Common', 'Uncommon', 'Rare', 'Unique'],
        defaultValue: 'Uncommon',
      },
      {
        id: 'price',
        label: 'Price',
        kind: 'text',
        placeholder: 'e.g. 500 gp',
        defaultValue: '500 gp',
        monospace: true,
      },
      {
        id: 'baseArmor',
        label: 'Base Armor & Group',
        kind: 'text',
        placeholder: 'e.g. Breastplate (Plate)',
        defaultValue: 'Breastplate (Plate)',
      },
      {
        id: 'fundamentalRunes',
        label: 'Fundamental Runes',
        kind: 'select',
        options: [
          '+1 Armor Potency',
          '+1 Resilient',
          '+2 Resilient',
          '+2 Greater Resilient',
          '+3 Greater Resilient',
          '+3 Major Resilient',
        ],
        defaultValue: '+1 Resilient',
      },
      {
        id: 'usageAndBulk',
        label: 'Usage & Bulk',
        kind: 'text',
        placeholder: 'e.g. Worn armor · Bulk 2',
        defaultValue: 'Worn armor · Bulk 2',
      },
      {
        id: 'activate',
        label: 'Activate Action & Frequency',
        kind: 'text',
        placeholder: 'e.g. [↺] Envision · Once per hour',
        defaultValue: '[◆] Command · Once per day',
      },
      {
        id: 'propertyRunes',
        label: 'Property Runes & Traits',
        kind: 'multiselect',
        options: [
          'Invested',
          'Magical',
          'Shadow',
          'Slick',
          'Glamered',
          'Ready',
          'Energy-Resistant',
          'Invisibility',
          'Fortification',
          'Winged',
          'Antimagic',
        ],
        defaultValue: 'Invested, Magical',
        wide: true,
      },
    ],
  },
  Spell: {
    system: 'pf2e',
    category: 'Spell',
    sourceReference: 'Pathfinder 2e Player Core · Spell Stat Block',
    fields: [
      {
        id: 'spellRank',
        label: 'Spell Rank',
        kind: 'select',
        options: [
          'Cantrip',
          'Rank 1',
          'Rank 2',
          'Rank 3',
          'Rank 4',
          'Rank 5',
          'Rank 6',
          'Rank 7',
          'Rank 8',
          'Rank 9',
          'Rank 10',
          'Focus 1',
        ],
        defaultValue: 'Rank 3',
      },
      {
        id: 'castActions',
        label: 'Cast Actions',
        kind: 'select',
        options: [
          '1 Action [◆]',
          '2 Actions [◆◆]',
          '3 Actions [◆◆◆]',
          'Reaction [↺]',
          'Free Action [◇]',
          '1 to 3 Actions',
          '1 minute',
        ],
        defaultValue: '2 Actions [◆◆]',
      },
      {
        id: 'traditions',
        label: 'Magic Traditions',
        kind: 'multiselect',
        options: ['Arcane', 'Divine', 'Occult', 'Primal'],
        defaultValue: 'Arcane, Primal',
      },
      {
        id: 'rangeArea',
        label: 'Range / Area / Targets',
        kind: 'text',
        placeholder: 'e.g. 60 feet · 20-foot burst',
        defaultValue: '60 feet · 20-foot burst',
      },
      {
        id: 'defense',
        label: 'Defense / Save',
        kind: 'select',
        options: [
          'Basic Reflex',
          'Basic Fortitude',
          'Basic Will',
          'AC (Spell Attack)',
          'Fortitude',
          'Reflex',
          'Will',
          'None',
        ],
        defaultValue: 'Basic Reflex',
      },
      {
        id: 'duration',
        label: 'Duration',
        kind: 'text',
        placeholder: 'e.g. Instantaneous, Sustained up to 1 minute',
        defaultValue: 'Instantaneous',
      },
      {
        id: 'damageDice',
        label: 'Damage / Healing Dice',
        kind: 'text',
        placeholder: 'e.g. 6d6 fire',
        defaultValue: '6d6 fire',
        monospace: true,
      },
      {
        id: 'traits',
        label: 'Spell Traits',
        kind: 'multiselect',
        options: [
          'Concentrate',
          'Manipulate',
          'Attack',
          'Fire',
          'Cold',
          'Electricity',
          'Force',
          'Spirit',
          'Mental',
          'Healing',
          'Incapacitation',
          'Subtle',
        ],
        defaultValue: 'Concentrate, Manipulate',
        wide: true,
      },
      {
        id: 'heightened',
        label: 'Heightened Scaling',
        kind: 'text',
        placeholder: 'e.g. Heightened (+1): Damage increases by 2d6.',
        defaultValue: 'Heightened (+1): Damage increases by 2d6.',
        wide: true,
      },
    ],
  },
  Feat: {
    system: 'pf2e',
    category: 'Feat',
    sourceReference: 'Pathfinder 2e Player Core · Feat Stat Block',
    fields: [
      {
        id: 'featLevel',
        label: 'Feat Level',
        kind: 'text',
        placeholder: 'e.g. Level 4',
        defaultValue: 'Level 4',
        monospace: true,
      },
      {
        id: 'featCategory',
        label: 'Feat Category',
        kind: 'select',
        options: ['Ancestry', 'Class', 'General', 'Skill', 'Archetype'],
        defaultValue: 'Class',
      },
      {
        id: 'actionCost',
        label: 'Action Cost',
        kind: 'select',
        options: ['Passive', '1 Action [◆]', '2 Actions [◆◆]', '3 Actions [◆◆◆]', 'Reaction [↺]', 'Free Action [◇]'],
        defaultValue: '1 Action [◆]',
      },
      {
        id: 'rarity',
        label: 'Rarity',
        kind: 'select',
        options: ['Common', 'Uncommon', 'Rare'],
        defaultValue: 'Common',
      },
      {
        id: 'traits',
        label: 'Feat Traits',
        kind: 'multiselect',
        options: ['Flourish', 'Press', 'Open', 'Concentrate', 'Manipulate', 'Fortune', 'Stance', 'Spellshape', 'Skill', 'General'],
        defaultValue: '',
        wide: true,
      },
      {
        id: 'prerequisites',
        label: 'Prerequisites / Requirements / Trigger',
        kind: 'text',
        placeholder: 'e.g. Expert in Athletics; Requirements: You are wielding a melee weapon',
        defaultValue: '',
        wide: true,
      },
    ],
  },
  Class: {
    system: 'pf2e',
    category: 'Class',
    sourceReference: 'Pathfinder 2e Player Core · Class Chassis',
    fields: [
      {
        id: 'keyAttribute',
        label: 'Key Attribute(s)',
        kind: 'text',
        placeholder: 'e.g. Strength or Dexterity',
        defaultValue: 'Strength or Dexterity',
      },
      {
        id: 'hpPerLevel',
        label: 'Hit Points per Level',
        kind: 'select',
        options: ['6 + Con', '8 + Con', '10 + Con', '12 + Con'],
        defaultValue: '10 + Con',
      },
      {
        id: 'perception',
        label: 'Initial Perception',
        kind: 'select',
        options: ['Trained', 'Expert'],
        defaultValue: 'Expert',
      },
      {
        id: 'saves',
        label: 'Initial Saves (Fort / Ref / Will)',
        kind: 'text',
        placeholder: 'e.g. Expert / Expert / Trained',
        defaultValue: 'Expert / Trained / Expert',
      },
      {
        id: 'skills',
        label: 'Initial Skill Trainings',
        kind: 'text',
        placeholder: 'e.g. 3 + Int modifier',
        defaultValue: '3 + Int modifier',
      },
      {
        id: 'castingTradition',
        label: 'Spellcasting Tradition & Style',
        kind: 'select',
        options: ['None (Martial)', 'Prepared Arcane', 'Prepared Divine', 'Prepared Primal', 'Spontaneous Occult', 'Spontaneous Arcane', 'Bounded Caster'],
        defaultValue: 'None (Martial)',
      },
    ],
  },
  Subclass: {
    system: 'pf2e',
    category: 'Subclass',
    sourceReference: 'Pathfinder 2e Player Core · Subclass / Instinct / Doctrine / Muse',
    fields: [
      {
        id: 'parentClass',
        label: 'Parent Class',
        kind: 'text',
        placeholder: 'e.g. Barbarian, Cleric, Rogue, Bard',
        defaultValue: 'Barbarian',
      },
      {
        id: 'subclassType',
        label: 'Subclass Term',
        kind: 'text',
        placeholder: 'e.g. Instinct, Doctrine, Muse, Racket, Arcane School',
        defaultValue: 'Instinct',
      },
      {
        id: 'grantedSkill',
        label: 'Granted Skill / Level 1 Benefit',
        kind: 'text',
        placeholder: 'e.g. Trained in Religion · +2 Rage damage',
        defaultValue: '',
        wide: true,
      },
      {
        id: 'anathema',
        label: 'Edicts & Anathema',
        kind: 'text',
        placeholder: 'e.g. Anathema: Refusing a fair duel',
        defaultValue: '',
        wide: true,
      },
    ],
  },
};

// ============================================================================
// 3. D&D 5th EDITION (2014 PHB / DMG)
// ============================================================================
const DND5E_SCHEMAS: Record<HomebrewCategory, EditionCategorySchema> = {
  Weapon: {
    system: '5e-2014',
    category: 'Weapon',
    sourceReference: 'D&D 5e (2014) Player’s Handbook · Weapons Table (p. 149)',
    fields: [
      {
        id: 'weaponCategory',
        label: 'Weapon Category',
        kind: 'select',
        options: ['Simple Melee', 'Simple Ranged', 'Martial Melee', 'Martial Ranged'],
        defaultValue: 'Martial Melee',
      },
      {
        id: 'cost',
        label: 'Cost',
        kind: 'text',
        placeholder: 'e.g. 15 gp',
        defaultValue: '15 gp',
        monospace: true,
      },
      {
        id: 'damage',
        label: 'Damage & Type',
        kind: 'text',
        placeholder: 'e.g. 1d8 slashing',
        defaultValue: '1d8 slashing',
        monospace: true,
      },
      {
        id: 'weight',
        label: 'Weight',
        kind: 'text',
        placeholder: 'e.g. 3 lb.',
        defaultValue: '3 lb.',
        monospace: true,
      },
      {
        id: 'range',
        label: 'Range (Normal / Long)',
        kind: 'text',
        placeholder: 'e.g. — or 20/60 ft.',
        defaultValue: '—',
        monospace: true,
      },
      {
        id: 'versatileDamage',
        label: 'Versatile Damage (if Versatile)',
        kind: 'text',
        placeholder: 'e.g. 1d10',
        defaultValue: '',
        monospace: true,
      },
      {
        id: 'properties',
        label: 'Weapon Properties',
        kind: 'multiselect',
        options: [
          'Ammunition',
          'Finesse',
          'Heavy',
          'Light',
          'Loading',
          'Range',
          'Reach',
          'Special',
          'Thrown',
          'Two-Handed',
          'Versatile',
        ],
        defaultValue: 'Finesse',
        wide: true,
      },
    ],
  },
  Armor: {
    system: '5e-2014',
    category: 'Armor',
    sourceReference: 'D&D 5e (2014) Player’s Handbook · Armor Table (p. 145)',
    fields: [
      {
        id: 'armorCategory',
        label: 'Armor Type',
        kind: 'select',
        options: ['Light Armor', 'Medium Armor', 'Heavy Armor', 'Shield'],
        defaultValue: 'Medium Armor',
      },
      {
        id: 'cost',
        label: 'Cost',
        kind: 'text',
        placeholder: 'e.g. 400 gp',
        defaultValue: '400 gp',
        monospace: true,
      },
      {
        id: 'acFormula',
        label: 'Armor Class (AC)',
        kind: 'text',
        placeholder: 'e.g. 14 + Dex modifier (max 2)',
        defaultValue: '14 + Dex modifier (max 2)',
        monospace: true,
      },
      {
        id: 'strReq',
        label: 'Strength Requirement',
        kind: 'select',
        options: ['—', 'Str 13', 'Str 15'],
        defaultValue: '—',
      },
      {
        id: 'stealth',
        label: 'Stealth',
        kind: 'select',
        options: ['Normal', 'Disadvantage'],
        defaultValue: 'Normal',
      },
      {
        id: 'weight',
        label: 'Weight',
        kind: 'text',
        placeholder: 'e.g. 20 lb.',
        defaultValue: '20 lb.',
        monospace: true,
      },
      {
        id: 'donDoff',
        label: 'Don / Doff Time',
        kind: 'select',
        options: ['1 min / 1 min (Light)', '5 min / 1 min (Medium)', '10 min / 5 min (Heavy)', '1 Action / 1 Action (Shield)'],
        defaultValue: '5 min / 1 min (Medium)',
      },
    ],
  },
  'Magic Weapon': {
    system: '5e-2014',
    category: 'Magic Weapon',
    sourceReference: 'D&D 5e (2014) Dungeon Master’s Guide · Magic Weapons',
    fields: [
      {
        id: 'baseWeapon',
        label: 'Weapon Type',
        kind: 'text',
        placeholder: 'e.g. Weapon (any sword)',
        defaultValue: 'Weapon (longsword)',
      },
      {
        id: 'rarity',
        label: 'Rarity',
        kind: 'select',
        options: ['Common', 'Uncommon', 'Rare', 'Very Rare', 'Legendary', 'Artifact'],
        defaultValue: 'Rare',
      },
      {
        id: 'attunement',
        label: 'Attunement',
        kind: 'select',
        options: [
          'No Attunement',
          'Requires Attunement',
          'Requires Attunement by a Spellcaster',
          'Requires Attunement by a Good Creature',
        ],
        defaultValue: 'Requires Attunement',
      },
      {
        id: 'magicBonus',
        label: 'Attack & Damage Bonus',
        kind: 'select',
        options: ['+0', '+1', '+2', '+3'],
        defaultValue: '+1',
      },
      {
        id: 'damageDice',
        label: 'Damage & Extra Elemental Dice',
        kind: 'text',
        placeholder: 'e.g. 1d8+1 slashing + 1d6 radiant',
        defaultValue: '1d8+1 slashing + 1d6 fire',
        monospace: true,
      },
      {
        id: 'charges',
        label: 'Charges & Recharge',
        kind: 'text',
        placeholder: 'e.g. 3 charges · regains 1d3 at dawn',
        defaultValue: '',
      },
      {
        id: 'properties',
        label: 'Weapon Properties & Tags',
        kind: 'multiselect',
        options: ['Finesse', 'Light', 'Heavy', 'Reach', 'Thrown', 'Two-Handed', 'Versatile', 'Cursed', 'Sentient'],
        defaultValue: 'Versatile',
        wide: true,
      },
    ],
  },
  'Magic Armor': {
    system: '5e-2014',
    category: 'Magic Armor',
    sourceReference: 'D&D 5e (2014) Dungeon Master’s Guide · Magic Armor',
    fields: [
      {
        id: 'baseArmor',
        label: 'Armor / Shield Type',
        kind: 'text',
        placeholder: 'e.g. Armor (medium or heavy)',
        defaultValue: 'Armor (breastplate)',
      },
      {
        id: 'rarity',
        label: 'Rarity',
        kind: 'select',
        options: ['Common', 'Uncommon', 'Rare', 'Very Rare', 'Legendary', 'Artifact'],
        defaultValue: 'Rare',
      },
      {
        id: 'attunement',
        label: 'Attunement',
        kind: 'select',
        options: ['No Attunement', 'Requires Attunement', 'Requires Attunement by a Cleric or Paladin'],
        defaultValue: 'Requires Attunement',
      },
      {
        id: 'acBonus',
        label: 'Magic AC Bonus',
        kind: 'select',
        options: ['+0', '+1', '+2', '+3'],
        defaultValue: '+1',
      },
      {
        id: 'resistances',
        label: 'Damage Resistances / Immunities',
        kind: 'text',
        placeholder: 'e.g. Resistance to cold damage',
        defaultValue: '',
      },
      {
        id: 'stealthOverride',
        label: 'Stealth / Str Property',
        kind: 'text',
        placeholder: 'e.g. No Stealth disadvantage',
        defaultValue: '',
      },
    ],
  },
  Spell: {
    system: '5e-2014',
    category: 'Spell',
    sourceReference: 'D&D 5e (2014) Player’s Handbook · Spell Stat Block',
    fields: [
      {
        id: 'spellLevel',
        label: 'Spell Level',
        kind: 'select',
        options: ['Cantrip', '1st-level', '2nd-level', '3rd-level', '4th-level', '5th-level', '6th-level', '7th-level', '8th-level', '9th-level'],
        defaultValue: '3rd-level',
      },
      {
        id: 'school',
        label: 'School of Magic',
        kind: 'select',
        options: ['Abjuration', 'Conjuration', 'Divination', 'Enchantment', 'Evocation', 'Illusion', 'Necromancy', 'Transmutation'],
        defaultValue: 'Evocation',
      },
      {
        id: 'ritual',
        label: 'Ritual',
        kind: 'select',
        options: ['No', 'Yes (Ritual)'],
        defaultValue: 'No',
      },
      {
        id: 'castingTime',
        label: 'Casting Time',
        kind: 'select',
        options: ['1 action', '1 bonus action', '1 reaction', '1 minute', '10 minutes', '1 hour'],
        defaultValue: '1 action',
      },
      {
        id: 'range',
        label: 'Range & Area',
        kind: 'text',
        placeholder: 'e.g. 120 feet (20-foot-radius sphere)',
        defaultValue: '60 feet',
      },
      {
        id: 'components',
        label: 'Components (V, S, M)',
        kind: 'text',
        placeholder: 'e.g. V, S, M (a pinch of sulfur)',
        defaultValue: 'V, S',
      },
      {
        id: 'duration',
        label: 'Duration & Concentration',
        kind: 'text',
        placeholder: 'e.g. Concentration, up to 1 minute',
        defaultValue: 'Instantaneous',
      },
      {
        id: 'saveOrAttack',
        label: 'Saving Throw / Attack',
        kind: 'select',
        options: ['DEX Save', 'CON Save', 'WIS Save', 'STR Save', 'INT Save', 'CHA Save', 'Ranged Spell Attack', 'Melee Spell Attack', 'None'],
        defaultValue: 'DEX Save',
      },
      {
        id: 'damageDice',
        label: 'Damage / Healing Dice',
        kind: 'text',
        placeholder: 'e.g. 6d6 fire',
        defaultValue: '4d8 force',
        monospace: true,
      },
      {
        id: 'higherLevels',
        label: 'At Higher Levels',
        kind: 'text',
        placeholder: 'e.g. +1d8 damage per slot level above 3rd.',
        defaultValue: '+1d8 per slot level above base.',
        wide: true,
      },
      {
        id: 'classes',
        label: 'Spell Lists',
        kind: 'multiselect',
        options: ['Bard', 'Cleric', 'Druid', 'Paladin', 'Ranger', 'Sorcerer', 'Warlock', 'Wizard'],
        defaultValue: 'Wizard, Sorcerer',
        wide: true,
      },
    ],
  },
  Feat: {
    system: '5e-2014',
    category: 'Feat',
    sourceReference: 'D&D 5e (2014) Player’s Handbook · Feats (Ch. 6)',
    fields: [
      {
        id: 'prerequisite',
        label: 'Prerequisite',
        kind: 'text',
        placeholder: 'e.g. Spellcasting feature, Dexterity 13+, or None',
        defaultValue: 'None',
      },
      {
        id: 'asi',
        label: 'Ability Score Increase',
        kind: 'select',
        options: ['None', '+1 STR', '+1 DEX', '+1 CON', '+1 INT', '+1 WIS', '+1 CHA', '+1 to Choice of Two'],
        defaultValue: 'None',
      },
    ],
  },
  Class: {
    system: '5e-2014',
    category: 'Class',
    sourceReference: 'D&D 5e (2014) Player’s Handbook · Class Features',
    fields: [
      {
        id: 'hitDie',
        label: 'Hit Die',
        kind: 'select',
        options: ['d6', 'd8', 'd10', 'd12'],
        defaultValue: 'd8',
      },
      {
        id: 'primaryAbility',
        label: 'Primary Ability',
        kind: 'text',
        placeholder: 'e.g. Dexterity & Wisdom',
        defaultValue: 'Dexterity',
      },
      {
        id: 'savingThrows',
        label: 'Saving Throw Proficiencies',
        kind: 'text',
        placeholder: 'e.g. DEX & WIS',
        defaultValue: 'DEX & INT',
      },
      {
        id: 'subclassLevel',
        label: 'Subclass Unlock Level',
        kind: 'select',
        options: ['Level 1', 'Level 2', 'Level 3'],
        defaultValue: 'Level 3',
      },
      {
        id: 'casting',
        label: 'Spellcasting Progression',
        kind: 'select',
        options: ['None', 'Full Caster', 'Half Caster (Level 2)', 'Pact Magic'],
        defaultValue: 'None',
      },
      {
        id: 'proficiencies',
        label: 'Armor, Weapon & Skill Proficiencies',
        kind: 'text',
        placeholder: 'e.g. Light & Medium armor, Simple & Martial weapons, 2 skills',
        defaultValue: 'Light armor, Simple weapons, 2 skills',
        wide: true,
      },
    ],
  },
  Subclass: {
    system: '5e-2014',
    category: 'Subclass',
    sourceReference: 'D&D 5e (2014) · Martial Archetype / Arcane Tradition / Oath',
    fields: [
      {
        id: 'parentClass',
        label: 'Parent Class',
        kind: 'text',
        placeholder: 'e.g. Paladin, Wizard, Fighter',
        defaultValue: 'Paladin',
      },
      {
        id: 'unlockLevel',
        label: 'Unlock Level',
        kind: 'select',
        options: ['Level 1', 'Level 2', 'Level 3'],
        defaultValue: 'Level 3',
      },
      {
        id: 'milestoneLevels',
        label: 'Feature Milestone Levels',
        kind: 'text',
        placeholder: 'e.g. 3, 7, 15, 20',
        defaultValue: '3, 7, 15, 20',
      },
      {
        id: 'expandedSpells',
        label: 'Expanded / Oath / Domain Spells',
        kind: 'text',
        placeholder: 'e.g. 3rd: Shield of Faith, Heroism · 5th: Misty Step',
        defaultValue: '',
        wide: true,
      },
    ],
  },
};

// ============================================================================
// 4. D&D 5.5e / 2024 REVISED (PHB 2024 / DMG 2024)
// ============================================================================
const DND55E_SCHEMAS: Record<HomebrewCategory, EditionCategorySchema> = {
  Weapon: {
    system: '5e-2024',
    category: 'Weapon',
    sourceReference: 'D&D 5.5e (2024) Player’s Handbook · Weapons & Mastery Table',
    fields: [
      {
        id: 'weaponCategory',
        label: 'Weapon Category',
        kind: 'select',
        options: ['Simple Melee', 'Simple Ranged', 'Martial Melee', 'Martial Ranged'],
        defaultValue: 'Martial Melee',
      },
      {
        id: 'cost',
        label: 'Cost',
        kind: 'text',
        placeholder: 'e.g. 15 gp',
        defaultValue: '15 gp',
        monospace: true,
      },
      {
        id: 'damage',
        label: 'Damage & Type',
        kind: 'text',
        placeholder: 'e.g. 1d8 Slashing',
        defaultValue: '1d8 Slashing',
        monospace: true,
      },
      {
        id: 'mastery',
        label: 'Weapon Mastery Property (2024)',
        kind: 'select',
        options: ['Cleave', 'Graze', 'Nick', 'Push', 'Sap', 'Slow', 'Topple', 'Vex'],
        defaultValue: 'Vex',
      },
      {
        id: 'weight',
        label: 'Weight',
        kind: 'text',
        placeholder: 'e.g. 3 lb.',
        defaultValue: '3 lb.',
        monospace: true,
      },
      {
        id: 'range',
        label: 'Range (Normal / Long)',
        kind: 'text',
        placeholder: 'e.g. — or 20/60 ft.',
        defaultValue: '—',
        monospace: true,
      },
      {
        id: 'versatileDamage',
        label: 'Versatile Damage',
        kind: 'text',
        placeholder: 'e.g. 1d10',
        defaultValue: '',
        monospace: true,
      },
      {
        id: 'properties',
        label: 'Weapon Properties',
        kind: 'multiselect',
        options: [
          'Ammunition',
          'Finesse',
          'Heavy',
          'Light',
          'Loading',
          'Range',
          'Reach',
          'Thrown',
          'Two-Handed',
          'Versatile',
        ],
        defaultValue: 'Finesse',
        wide: true,
      },
    ],
  },
  Armor: {
    system: '5e-2024',
    category: 'Armor',
    sourceReference: 'D&D 5.5e (2024) Player’s Handbook · Armor Training Table',
    fields: [
      {
        id: 'armorCategory',
        label: 'Armor Category',
        kind: 'select',
        options: ['Light Armor', 'Medium Armor', 'Heavy Armor', 'Shield'],
        defaultValue: 'Medium Armor',
      },
      {
        id: 'cost',
        label: 'Cost',
        kind: 'text',
        placeholder: 'e.g. 400 gp',
        defaultValue: '400 gp',
        monospace: true,
      },
      {
        id: 'acFormula',
        label: 'Armor Class (AC)',
        kind: 'text',
        placeholder: 'e.g. 14 + Dex modifier (max 2)',
        defaultValue: '14 + Dex modifier (max 2)',
        monospace: true,
      },
      {
        id: 'strReq',
        label: 'Strength Requirement',
        kind: 'select',
        options: ['—', 'Str 13', 'Str 15'],
        defaultValue: '—',
      },
      {
        id: 'stealth',
        label: 'Stealth',
        kind: 'select',
        options: ['Normal', 'Disadvantage'],
        defaultValue: 'Normal',
      },
      {
        id: 'weight',
        label: 'Weight',
        kind: 'text',
        placeholder: 'e.g. 20 lb.',
        defaultValue: '20 lb.',
        monospace: true,
      },
      {
        id: 'donDoff',
        label: 'Don / Doff (2024 Action Economy)',
        kind: 'select',
        options: ['1 min / 1 min (Light)', '5 min / 1 min (Medium)', '10 min / 5 min (Heavy)', 'Utilize Action (Shield)'],
        defaultValue: '5 min / 1 min (Medium)',
      },
    ],
  },
  'Magic Weapon': {
    system: '5e-2024',
    category: 'Magic Weapon',
    sourceReference: 'D&D 5.5e (2024) Dungeon Master’s Guide · Magic Weapons & Crafting',
    fields: [
      {
        id: 'baseWeapon',
        label: 'Base Weapon Type',
        kind: 'text',
        placeholder: 'e.g. Longsword, Greataxe',
        defaultValue: 'Longsword',
      },
      {
        id: 'mastery',
        label: 'Weapon Mastery Property (2024)',
        kind: 'select',
        options: ['Cleave', 'Graze', 'Nick', 'Push', 'Sap', 'Slow', 'Topple', 'Vex'],
        defaultValue: 'Sap',
      },
      {
        id: 'rarity',
        label: 'Rarity',
        kind: 'select',
        options: ['Common', 'Uncommon', 'Rare', 'Very Rare', 'Legendary', 'Artifact'],
        defaultValue: 'Rare',
      },
      {
        id: 'attunement',
        label: 'Attunement',
        kind: 'select',
        options: ['No Attunement', 'Requires Attunement', 'Requires Attunement by a Spellcaster'],
        defaultValue: 'Requires Attunement',
      },
      {
        id: 'magicBonus',
        label: 'Attack & Damage Bonus',
        kind: 'select',
        options: ['+0', '+1', '+2', '+3'],
        defaultValue: '+1',
      },
      {
        id: 'damageDice',
        label: 'Damage & Extra Elemental Dice',
        kind: 'text',
        placeholder: 'e.g. 1d8+1 Slashing + 1d6 Radiant',
        defaultValue: '1d8+1 Slashing + 1d6 Radiant',
        monospace: true,
      },
      {
        id: 'crafting2024',
        label: '2024 Crafting (Tool · Days · Cost)',
        kind: 'text',
        placeholder: 'e.g. Smith’s Tools · 50 days · 2,000 gp',
        defaultValue: 'Smith’s Tools · 50 days · 2,000 gp',
        wide: true,
      },
      {
        id: 'magicAction',
        label: 'Magic Action / Charges',
        kind: 'text',
        placeholder: 'e.g. Magic Action · 3 charges (regains 1d3 at dawn)',
        defaultValue: '',
        wide: true,
      },
    ],
  },
  'Magic Armor': {
    system: '5e-2024',
    category: 'Magic Armor',
    sourceReference: 'D&D 5.5e (2024) Dungeon Master’s Guide · Magic Armor & Crafting',
    fields: [
      {
        id: 'baseArmor',
        label: 'Base Armor / Shield',
        kind: 'text',
        placeholder: 'e.g. Half Plate, Shield',
        defaultValue: 'Half Plate',
      },
      {
        id: 'rarity',
        label: 'Rarity',
        kind: 'select',
        options: ['Common', 'Uncommon', 'Rare', 'Very Rare', 'Legendary', 'Artifact'],
        defaultValue: 'Rare',
      },
      {
        id: 'attunement',
        label: 'Attunement',
        kind: 'select',
        options: ['No Attunement', 'Requires Attunement', 'Requires Attunement by a Spellcaster'],
        defaultValue: 'Requires Attunement',
      },
      {
        id: 'acBonus',
        label: 'Magic AC Bonus',
        kind: 'select',
        options: ['+0', '+1', '+2', '+3'],
        defaultValue: '+1',
      },
      {
        id: 'resistances',
        label: 'Resistances / Protective Wards',
        kind: 'text',
        placeholder: 'e.g. Resistance to Necrotic damage',
        defaultValue: '',
      },
      {
        id: 'crafting2024',
        label: '2024 Crafting (Tool · Days · Cost)',
        kind: 'text',
        placeholder: 'e.g. Smith’s Tools · 50 days · 2,000 gp',
        defaultValue: 'Smith’s Tools · 50 days · 2,000 gp',
      },
    ],
  },
  Spell: {
    system: '5e-2024',
    category: 'Spell',
    sourceReference: 'D&D 5.5e (2024) Player’s Handbook · Revised Spell Format',
    fields: [
      {
        id: 'spellLevel',
        label: 'Spell Level',
        kind: 'select',
        options: ['Cantrip', 'Level 1', 'Level 2', 'Level 3', 'Level 4', 'Level 5', 'Level 6', 'Level 7', 'Level 8', 'Level 9'],
        defaultValue: 'Level 3',
      },
      {
        id: 'school',
        label: 'School of Magic',
        kind: 'select',
        options: ['Abjuration', 'Conjuration', 'Divination', 'Enchantment', 'Evocation', 'Illusion', 'Necromancy', 'Transmutation'],
        defaultValue: 'Evocation',
      },
      {
        id: 'ritual',
        label: 'Ritual',
        kind: 'select',
        options: ['No', 'Yes (Ritual)'],
        defaultValue: 'No',
      },
      {
        id: 'castingTime',
        label: 'Casting Time',
        kind: 'select',
        options: ['Action', 'Bonus Action', 'Reaction', '1 Minute', '10 Minutes', '1 Hour'],
        defaultValue: 'Action',
      },
      {
        id: 'rangeArea',
        label: 'Range & Area / Emanation',
        kind: 'text',
        placeholder: 'e.g. Self (15-foot Emanation) or 120 feet',
        defaultValue: '60 feet',
      },
      {
        id: 'components',
        label: 'Components (V, S, M)',
        kind: 'text',
        placeholder: 'e.g. V, S, M (a diamond worth 50+ GP)',
        defaultValue: 'V, S',
      },
      {
        id: 'duration',
        label: 'Duration & Concentration',
        kind: 'text',
        placeholder: 'e.g. Concentration, up to 1 minute',
        defaultValue: 'Instantaneous',
      },
      {
        id: 'saveOrAttack',
        label: 'Saving Throw / Attack',
        kind: 'select',
        options: ['DEX Save', 'CON Save', 'WIS Save', 'STR Save', 'INT Save', 'CHA Save', 'Spell Attack', 'None'],
        defaultValue: 'DEX Save',
      },
      {
        id: 'damageDice',
        label: 'Damage / Healing Dice',
        kind: 'text',
        placeholder: 'e.g. 4d8 Radiant',
        defaultValue: '4d8 Radiant',
        monospace: true,
      },
      {
        id: 'higherSlot',
        label: 'Using a Higher-Level Spell Slot',
        kind: 'text',
        placeholder: 'e.g. Damage increases by 1d8 for each spell slot level above 3.',
        defaultValue: 'Damage increases by 1d8 per slot level above base.',
        wide: true,
      },
      {
        id: 'classes',
        label: 'Class Spell Lists',
        kind: 'multiselect',
        options: ['Bard', 'Cleric', 'Druid', 'Paladin', 'Ranger', 'Sorcerer', 'Warlock', 'Wizard'],
        defaultValue: 'Cleric, Paladin',
        wide: true,
      },
    ],
  },
  Feat: {
    system: '5e-2024',
    category: 'Feat',
    sourceReference: 'D&D 5.5e (2024) Player’s Handbook · Categorized Feats',
    fields: [
      {
        id: 'featCategory2024',
        label: '2024 Feat Category',
        kind: 'select',
        options: ['Origin Feat', 'General Feat', 'Fighting Style Feat', 'Epic Boon Feat'],
        defaultValue: 'General Feat',
      },
      {
        id: 'prerequisite',
        label: 'Prerequisites',
        kind: 'text',
        placeholder: 'e.g. Level 4+, Level 19+, Fighting Style feature',
        defaultValue: 'Level 4+',
      },
      {
        id: 'asi',
        label: 'Ability Score Increase',
        kind: 'select',
        options: ['None (Origin/Style)', '+1 to Choice (max 20)', '+1 STR or DEX (max 20)', '+1 INT, WIS, or CHA (max 20)', '+1 to Any Ability (max 30 · Epic Boon)'],
        defaultValue: '+1 to Choice (max 20)',
      },
      {
        id: 'repeatable',
        label: 'Repeatable',
        kind: 'select',
        options: ['No', 'Yes'],
        defaultValue: 'No',
      },
    ],
  },
  Class: {
    system: '5e-2024',
    category: 'Class',
    sourceReference: 'D&D 5.5e (2024) Player’s Handbook · Core Class Traits',
    fields: [
      {
        id: 'primaryAbility',
        label: 'Primary Ability',
        kind: 'text',
        placeholder: 'e.g. Strength or Dexterity',
        defaultValue: 'Strength or Dexterity',
      },
      {
        id: 'hitDie',
        label: 'Hit Point Die',
        kind: 'select',
        options: ['D6', 'D8', 'D10', 'D12'],
        defaultValue: 'D10',
      },
      {
        id: 'savingThrows',
        label: 'Saving Throw Proficiencies',
        kind: 'text',
        placeholder: 'e.g. Strength & Constitution',
        defaultValue: 'Strength & Constitution',
      },
      {
        id: 'weaponMasteries',
        label: 'Weapon Mastery Count (2024)',
        kind: 'select',
        options: ['None', '2 Weapon Masteries', '3 Weapon Masteries', '4+ Weapon Masteries'],
        defaultValue: '2 Weapon Masteries',
      },
      {
        id: 'casting',
        label: 'Spellcasting (2024)',
        kind: 'select',
        options: ['None', 'Full Caster (Level 1)', 'Half Caster (Level 1)', 'Pact Magic'],
        defaultValue: 'None',
      },
      {
        id: 'training',
        label: 'Armor Training, Weapons & Skills',
        kind: 'text',
        placeholder: 'e.g. Light & Medium armor, Shields, Martial weapons, 2 skills',
        defaultValue: 'Light & Medium armor, Shields, Martial weapons, 2 skills',
        wide: true,
      },
    ],
  },
  Subclass: {
    system: '5e-2024',
    category: 'Subclass',
    sourceReference: 'D&D 5.5e (2024) Player’s Handbook · Level 3 Subclasses',
    fields: [
      {
        id: 'parentClass',
        label: 'Parent Class',
        kind: 'text',
        placeholder: 'e.g. Fighter, Paladin, Wizard, Warlock',
        defaultValue: 'Fighter',
      },
      {
        id: 'unlockLevel',
        label: 'Unlock Level (2024 Standard)',
        kind: 'select',
        options: ['Level 3'],
        defaultValue: 'Level 3',
      },
      {
        id: 'milestoneLevels',
        label: 'Subclass Feature Levels',
        kind: 'text',
        placeholder: 'e.g. 3, 6, 10, 14',
        defaultValue: '3, 6, 10, 14',
      },
      {
        id: 'alwaysPreparedSpells',
        label: 'Always-Prepared Subclass Spells',
        kind: 'text',
        placeholder: 'e.g. Level 3: Shield, Misty Step',
        defaultValue: '',
        wide: true,
      },
    ],
  },
};

export const HOMEBREW_EDITION_SCHEMAS: Record<
  GameSystem,
  Record<HomebrewCategory, EditionCategorySchema>
> = {
  pf1e: PF1E_SCHEMAS,
  pf2e: PF2E_SCHEMAS,
  '5e-2014': DND5E_SCHEMAS,
  '5e-2024': DND55E_SCHEMAS,
};

export function getEditionCategorySchema(
  system: GameSystem,
  category: HomebrewCategory
): EditionCategorySchema {
  return HOMEBREW_EDITION_SCHEMAS[system][category];
}

export function buildDefaultItemProperties(
  system: GameSystem,
  category: HomebrewCategory
): Record<string, string> {
  const schema = getEditionCategorySchema(system, category);
  const out: Record<string, string> = {};
  for (const field of schema.fields) {
    out[field.id] = field.defaultValue ?? '';
  }
  return out;
}

export function toggleMultiselectValue(current: string, option: string): string {
  const parts = current
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const idx = parts.findIndex((p) => p.toLowerCase() === option.toLowerCase());
  if (idx >= 0) {
    parts.splice(idx, 1);
  } else {
    parts.push(option);
  }
  return parts.join(', ');
}

export function summarizeItemProperties(
  system: GameSystem,
  category: HomebrewCategory,
  values: Record<string, string>
): {
  levelOrCr: string;
  damageDice: string;
  saveOrAc: string;
  labeledPairs: { label: string; value: string }[];
} {
  const schema = getEditionCategorySchema(system, category);
  const clean = (id: string) => (values[id] ?? '').trim();
  const labeledPairs = schema.fields
    .map((f) => ({ label: f.label, value: clean(f.id) }))
    .filter((pair) => pair.value.length > 0 && pair.value !== '—');

  let levelOrCr = '';
  let damageDice = '';
  let saveOrAc = '';

  if (category === 'Weapon') {
    const cat = clean('proficiency') || clean('weaponCategory');
    const hand = clean('handedness') || clean('weaponGroup');
    const cost = clean('cost') || clean('price');
    levelOrCr = [cat, hand, cost].filter(Boolean).join(' · ') || 'Custom Weapon';
    damageDice =
      clean('damage') ||
      [clean('dmgMedium'), clean('damageType')].filter(Boolean).join(' ');
    saveOrAc = [
      clean('mastery') ? `Mastery: ${clean('mastery')}` : '',
      clean('critical') ? `Crit ${clean('critical')}` : '',
      clean('traits') || clean('properties') || clean('specialQualities'),
    ]
      .filter(Boolean)
      .join(' · ');
  } else if (category === 'Armor') {
    const cat = clean('armorCategory');
    const cost = clean('cost') || clean('price');
    levelOrCr = [cat, cost].filter(Boolean).join(' · ') || 'Custom Armor';
    damageDice = clean('shieldStats') || '';
    saveOrAc = [
      clean('acFormula') || (clean('armorBonus') ? `AC ${clean('armorBonus')}` : '') || (clean('acBonus') ? `AC ${clean('acBonus')}` : ''),
      clean('dexCap') ? `Dex Cap ${clean('dexCap')}` : clean('maxDexBonus') ? `Max Dex ${clean('maxDexBonus')}` : '',
      clean('armorCheckPenalty') ? `ACP ${clean('armorCheckPenalty')}` : '',
      clean('arcaneSpellFailure') ? `ASF ${clean('arcaneSpellFailure')}` : '',
    ]
      .filter(Boolean)
      .join(' · ');
  } else if (category === 'Magic Weapon') {
    levelOrCr = [
      clean('itemLevel') || clean('rarity'),
      clean('attunement') || clean('casterLevel'),
      clean('price'),
    ]
      .filter(Boolean)
      .join(' · ');
    damageDice = clean('damageDice') || clean('damage') || clean('dmgAndCrit');
    saveOrAc = [
      clean('enhancementBonus') || clean('magicBonus') || clean('fundamentalRunes'),
      clean('mastery') ? `Mastery: ${clean('mastery')}` : '',
      clean('propertyRunes') || clean('specialAbilities') || clean('properties'),
    ]
      .filter(Boolean)
      .join(' · ');
  } else if (category === 'Magic Armor') {
    levelOrCr = [
      clean('itemLevel') || clean('rarity'),
      clean('attunement') || clean('casterLevel'),
      clean('price'),
    ]
      .filter(Boolean)
      .join(' · ');
    damageDice = '';
    saveOrAc = [
      clean('acAndPenalties') || clean('enhancementBonus') || clean('acBonus') || clean('fundamentalRunes'),
      clean('resistances') || clean('propertyRunes') || clean('specialAbilities'),
    ]
      .filter(Boolean)
      .join(' · ');
  } else if (category === 'Spell') {
    levelOrCr = [
      clean('spellRank') || clean('spellLevel') || clean('classLevels'),
      clean('school') || clean('traditions'),
    ]
      .filter(Boolean)
      .join(' · ');
    damageDice = clean('damageDice');
    saveOrAc = [
      clean('castActions') || clean('castingTime'),
      clean('defense') || clean('saveOrAttack') || clean('savingThrow'),
    ]
      .filter(Boolean)
      .join(' · ');
  } else if (category === 'Feat') {
    levelOrCr = [
      clean('featCategory2024') || clean('featCategory') || clean('featType'),
      clean('featLevel'),
    ]
      .filter(Boolean)
      .join(' · ');
    damageDice = '';
    saveOrAc = [clean('actionCost'), clean('prerequisites') || clean('prerequisite'), clean('asi')]
      .filter((v) => v && v !== 'None')
      .join(' · ');
  } else if (category === 'Class') {
    levelOrCr = [
      clean('hitDie') ? `${clean('hitDie')} Hit Die` : clean('hpPerLevel') ? `${clean('hpPerLevel')} HP/lvl` : '',
      clean('primaryAbility') || clean('keyAttribute') || clean('babProgression'),
    ]
      .filter(Boolean)
      .join(' · ');
    damageDice = clean('hitDie') || clean('hpPerLevel');
    saveOrAc = [
      clean('savingThrows') || clean('saves') || clean('goodSaves'),
      clean('weaponMasteries') !== 'None' ? clean('weaponMasteries') : '',
    ]
      .filter(Boolean)
      .join(' · ');
  } else {
    levelOrCr = [
      clean('parentClass'),
      clean('subclassType') || clean('archetypeKind') || 'Subclass',
      clean('unlockLevel'),
    ]
      .filter(Boolean)
      .join(' · ');
    damageDice = '';
    saveOrAc = clean('milestoneLevels') || clean('unlockLevels') || clean('grantedSkill');
  }

  return {
    levelOrCr: levelOrCr || `${category}`,
    damageDice,
    saveOrAc,
    labeledPairs,
  };
}
