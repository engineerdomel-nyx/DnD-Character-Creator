import type {
  CompendiumEntry,
  EditionComparisonItem,
} from '../types/ttrpg.ts';
import {
  BACKGROUNDS_5E_2014,
  BACKGROUNDS_5E_2024_NATIVE,
  BACKGROUNDS_PF1E,
  BACKGROUNDS_PF2E,
  type BackgroundOption,
} from './backgroundsData.ts';
import { PF1E_CONDITION_COMPENDIUM_ENTRIES } from './pf1eConditionsData.ts';
import { PF2E_CONDITION_COMPENDIUM_ENTRIES } from './pf2eConditionsData.ts';
import { EQUIPMENT_CATALOG } from './characterBuilderData.ts';
import {
  ALL_CLASS_OPTIONS,
  type ClassOption,
} from './classesData.ts';
import {
  ALL_CONDITIONS_COMPENDIUM,
  ALL_CORE_RULES_COMPENDIUM,
  mapEquipmentToCompendium,
  mapFeatsToCompendium,
  mapMonstersToCompendium,
  mapRacesToCompendium,
  mapSpellsToCompendium,
} from './compendiumExtrasData.ts';
import {
  ALL_FEAT_OPTIONS,
  ALL_FIGHTING_STYLES,
  ALL_WEAPON_MASTERIES,
} from './featsData.ts';
import { MONSTER_CODEX } from './monsterCodexData.ts';
import { ALL_RACE_OPTIONS } from './racesData.ts';
import {
  RAW_OFFICIAL_RULEBOOKS,
  type RulebookCategory,
  type RulebookMetadata,
} from './sourcebooksData.ts';
import { ALL_SPELLS_CATALOG } from './spellsData.ts';
import {
  SUBCLASSES_5E_2014,
  SUBCLASSES_5E_2024_COMPAT,
  SUBCLASSES_5E_2024_NATIVE,
  SUBCLASSES_PF2E,
  type SubclassOption,
} from './subclassesData.ts';

export type { RulebookCategory, RulebookMetadata };

const BASE_COMPENDIUM_ENTRIES: CompendiumEntry[] = [
  // =========================================================================
  // SPELLS — Core & Complementary Books
  // =========================================================================
  {
    id: 'spell-5e14-fireball',
    title: 'Fireball',
    system: '5e-2014',
    category: 'Spells',
    sourceBook: "Player's Handbook (2014) / SRD 5.1",
    bookId: 'rb-5e14-phb',
    levelOrCr: '3rd-Level Evocation',
    summary:
      'A bright streak flashes from your finger to a point within 150 ft and blossoms into a 20-foot-radius sphere of flame.',
    mechanics: [
      'Casting Time: 1 Action · Range: 150 ft · Area: 20-ft radius sphere',
      'Save: DEX save for half damage · Base Damage: 8d6 fire',
      'At Higher Levels: +1d6 fire damage for each slot level above 3rd.',
    ],
    tags: ['Evocation', 'Fire', 'AoE', 'DEX Save'],
    spellTemplate: {
      name: 'Fireball',
      baseLevel: 3,
      school: 'Evocation',
      castingTime: '1 Action',
      range: '150 ft',
      areaType: 'sphere',
      areaSizeFt: 20,
      saveType: 'DEX',
      damageDice: '8d6',
      scalingDicePerLevel: '1d6',
      scalingStep: 1,
      damageType: 'fire',
      description:
        'Each creature in a 20-foot-radius sphere makes a Dexterity saving throw, taking 8d6 fire damage on a fail or half on a success.',
      system: '5e-2014',
    },
  },
  {
    id: 'spell-5e14-toll-the-dead',
    title: 'Toll the Dead',
    system: '5e-2014',
    category: 'Spells',
    sourceBook: "Xanathar's Guide to Everything",
    bookId: 'rb-5e14-xgte',
    levelOrCr: 'Necromancy Cantrip',
    summary:
      'A dolorous bell tolls around a target within 60 ft: deals 1d8 necrotic damage, or 1d12 if the target is missing any Hit Points.',
    mechanics: [
      'Casting Time: 1 Action · Range: 60 ft · Save: Wisdom negates',
      'Damage: 1d8 necrotic (full HP) or 1d12 necrotic (injured target)',
      'Cantrip Scaling: +1 die at levels 5, 11, and 17 (up to 4d12).',
    ],
    tags: ['Necromancy', 'Cantrip', 'XGtE', 'WIS Save'],
    spellTemplate: {
      name: 'Toll the Dead',
      baseLevel: 0,
      school: 'Necromancy',
      castingTime: '1 Action',
      range: '60 ft',
      areaType: 'single',
      saveType: 'WIS',
      damageDice: '1d12',
      damageType: 'necrotic',
      description:
        'Target makes a WIS save or takes 1d8 necrotic damage (1d12 if missing any HP). Scales at levels 5, 11, 17.',
      system: '5e-2014',
    },
  },
  {
    id: 'spell-5e14-synaptic-static',
    title: 'Synaptic Static',
    system: '5e-2014',
    category: 'Spells',
    sourceBook: "Xanathar's Guide to Everything",
    bookId: 'rb-5e14-xgte',
    levelOrCr: '5th-Level Enchantment',
    summary:
      'Psychic detonation in a 20-ft-radius sphere dealing 8d6 psychic damage (INT save) and subtracting 1d6 from failed targets’ attacks and ability checks.',
    mechanics: [
      'Casting Time: 1 Action · Range: 120 ft · Area: 20-ft-radius sphere',
      'Save: INT save for half · Damage: 8d6 psychic',
      'Muddled Thoughts (No Concentration!): Failed targets subtract 1d6 from attacks, ability checks, and Concentration saves for 1 minute (repeat INT save end of turn).',
    ],
    tags: ['Enchantment', 'Psychic', 'INT Save', 'XGtE'],
    spellTemplate: {
      name: 'Synaptic Static',
      baseLevel: 5,
      school: 'Enchantment',
      castingTime: '1 Action',
      range: '120 ft',
      areaType: 'sphere',
      areaSizeFt: 20,
      saveType: 'INT',
      damageDice: '8d6',
      damageType: 'psychic',
      description:
        '20-ft-radius psychic blast (8d6 psychic, INT save half). Failed targets suffer -1d6 to attacks, checks, and Concentration saves.',
      system: '5e-2014',
    },
  },
  {
    id: 'spell-5e14-mind-sliver',
    title: 'Mind Sliver',
    system: '5e-2014',
    category: 'Spells',
    sourceBook: "Tasha's Cauldron of Everything",
    bookId: 'rb-5e14-tcoe',
    levelOrCr: 'Enchantment Cantrip',
    summary:
      'Drive a disorienting spike of psychic energy into one creature within 60 ft (INT save), dealing 1d6 psychic damage and subtracting 1d4 from its next saving throw.',
    mechanics: [
      'Casting Time: 1 Action · Range: 60 ft · Save: Intelligence',
      'Damage: 1d6 psychic (scales at 5th/11th/17th)',
      'Debuff: Target subtracts 1d4 from the next saving throw it makes before the end of your next turn.',
    ],
    tags: ['Cantrip', 'Psychic', 'Save Debuff', 'TCoE'],
    spellTemplate: {
      name: 'Mind Sliver',
      baseLevel: 0,
      school: 'Enchantment',
      castingTime: '1 Action',
      range: '60 ft',
      areaType: 'single',
      saveType: 'INT',
      damageDice: '1d6',
      damageType: 'psychic',
      description:
        'INT save or take 1d6 psychic damage and subtract 1d4 from the next saving throw before the end of your next turn.',
      system: '5e-2014',
    },
  },
  {
    id: 'spell-5e14-psychic-lance',
    title: "Raulothim's Psychic Lance",
    system: '5e-2014',
    category: 'Spells',
    sourceBook: "Fizban's Treasury of Dragons",
    bookId: 'rb-5e14-ftod',
    levelOrCr: '4th-Level Enchantment',
    summary:
      'Unleash a shimmering lance of psychic power within 120 ft (can target by true name without line of sight), dealing 7d6 psychic damage and Incapacitating on a failed INT save.',
    mechanics: [
      'Casting Time: 1 Action · Range: 120 ft · Save: INT save (half dmg, no incapacitation)',
      'Damage: 7d6 psychic · Condition: Incapacitated until start of your next turn on fail',
      'Upcast: +1d6 psychic damage per slot level above 4th.',
    ],
    tags: ['Psychic', 'Incapacitated', 'INT Save', 'FToD'],
    spellTemplate: {
      name: "Raulothim's Psychic Lance",
      baseLevel: 4,
      school: 'Enchantment',
      castingTime: '1 Action',
      range: '120 ft',
      areaType: 'single',
      saveType: 'INT',
      damageDice: '7d6',
      scalingDicePerLevel: '1d6',
      scalingStep: 1,
      damageType: 'psychic',
      description:
        'Deals 7d6 psychic damage and Incapacitates target until start of your next turn on failed INT save (half on success).',
      system: '5e-2014',
    },
  },
  {
    id: 'spell-5e14-silvery-barbs',
    title: 'Silvery Barbs',
    system: '5e-2014',
    category: 'Spells',
    sourceBook: 'Strixhaven: A Curriculum of Chaos',
    bookId: 'rb-5e14-scc',
    levelOrCr: '1st-Level Enchantment',
    summary:
      'Reaction when a creature within 60 ft succeeds on an attack, check, or save: force a reroll taking the lower result and grant Advantage to an ally.',
    mechanics: [
      'Casting Time: 1 Reaction · Range: 60 ft',
      'Trigger: Visible creature within 60 ft succeeds on an attack roll, ability check, or saving throw',
      'Effect: Target must reroll d20 and use the lower roll; another creature within 60 ft gains Advantage on its next attack, check, or save within 1 minute.',
    ],
    tags: ['Reaction', 'Reroll', 'Advantage', 'Strixhaven'],
    spellTemplate: {
      name: 'Silvery Barbs',
      baseLevel: 1,
      school: 'Enchantment',
      castingTime: '1 Reaction',
      range: '60 ft',
      areaType: 'single',
      description:
        'Force a creature within 60 ft to reroll a successful d20 (taking the lower) and grant an ally Advantage on their next d20 roll.',
      system: '5e-2014',
    },
  },
  {
    id: 'spell-5e24-fireball',
    title: 'Fireball (2024 Revised)',
    system: '5e-2024',
    category: 'Spells',
    sourceBook: "Player's Handbook (2024) / SRD 5.2",
    bookId: 'rb-55e-phb24',
    levelOrCr: 'Level 3 Evocation',
    summary:
      'Updated 2024 wording: ignites flammable objects not worn or carried; one spell slot per turn limit applies.',
    mechanics: [
      'Casting Time: Action · Range: 150 ft · Area: 20-ft-radius Sphere',
      'Save: Dexterity saving throw · Damage: 8d6 Fire (half on success)',
      'Using a Higher-Level Spell Slot: +1d6 damage per slot level above 3.',
    ],
    tags: ['Evocation', 'Fire', 'Sphere', '2024 Revised'],
    spellTemplate: {
      name: 'Fireball',
      baseLevel: 3,
      school: 'Evocation',
      castingTime: '1 Action',
      range: '150 ft',
      areaType: 'sphere',
      areaSizeFt: 20,
      saveType: 'DEX',
      damageDice: '8d6',
      scalingDicePerLevel: '1d6',
      scalingStep: 1,
      damageType: 'fire',
      description:
        '20-ft-radius sphere of flame. DEX save for half. Scales +1d6 per spell slot above 3.',
      system: '5e-2024',
    },
  },
  {
    id: 'spell-5e24-spellfire-flare',
    title: 'Spellfire Flare (2024 Faerûn)',
    system: '5e-2024',
    category: 'Spells',
    sourceBook: 'Forgotten Realms: Heroes of Faerûn',
    bookId: 'rb-55e-frhof',
    levelOrCr: 'Level 1 Evocation',
    summary:
      'Hurl silver-blue beams of raw Weave energy that deal 2d10 radiant damage per blast and ignore Half Cover.',
    mechanics: [
      'Casting Time: Action · Range: 60 ft · Attack: Ranged Spell Attack',
      'Damage: 2d10 radiant (ignores Half Cover and Three-Quarters Cover)',
      'Using a Higher-Level Spell Slot: Fire 1 additional blast per slot level above 1.',
    ],
    tags: ['Radiant', 'Spellfire', 'FRHoF', '2024 Expansion'],
    spellTemplate: {
      name: 'Spellfire Flare',
      baseLevel: 1,
      school: 'Evocation',
      castingTime: '1 Action',
      range: '60 ft',
      areaType: 'single',
      saveType: 'Attack',
      damageDice: '2d10',
      scalingDicePerLevel: '2d10',
      scalingStep: 1,
      damageType: 'radiant',
      description:
        'Ranged spell attack unleashing silver-blue Weave energy for 2d10 radiant damage per blast, ignoring cover.',
      system: '5e-2024',
    },
  },
  {
    id: 'spell-pf1e-fireball',
    title: 'Fireball (PF1e)',
    system: 'pf1e',
    category: 'Spells',
    sourceBook: 'PF1e Core Rulebook',
    bookId: 'rb-pf1e-crb',
    levelOrCr: '3rd-Level Evocation',
    summary:
      'Explodes into a 20-ft-radius spread dealing 1d6 fire damage per Caster Level (maximum 10d6).',
    mechanics: [
      'Casting Time: 1 standard action · Range: Long (400 ft + 40 ft/CL)',
      'Save: Reflex half · Spell Resistance: Yes',
      'Damage: 1d6 fire per Caster Level (max 10d6 at CL 10).',
    ],
    tags: ['Evocation', 'Fire', 'Caster Level', 'Reflex'],
    spellTemplate: {
      name: 'Fireball',
      baseLevel: 3,
      school: 'Evocation',
      castingTime: '1 Standard Action',
      range: '400 ft + 40 ft/CL',
      areaType: 'sphere',
      areaSizeFt: 20,
      saveType: 'Reflex',
      damageDice: '5d6',
      damageType: 'fire',
      description:
        'Deals 1d6 fire damage per caster level (maximum 10d6) in a 20-ft-radius spread. Reflex save for half.',
      system: 'pf1e',
    },
  },
  {
    id: 'spell-pf1e-battering-blast',
    title: 'Battering Blast (PF1e)',
    system: 'pf1e',
    category: 'Spells',
    sourceBook: "Advanced Player's Guide (PF1e)",
    bookId: 'rb-pf1e-apg',
    levelOrCr: '3rd-Level Evocation [Force]',
    summary:
      'Fires spheres of pure force (1 sphere per 5 CL) as ranged touch attacks dealing 1d6/2 CL force damage (uncapped!) and triggering a Bull Rush.',
    mechanics: [
      'Casting Time: 1 Standard Action · Range: Close (25 ft + 5 ft/2 CL)',
      'Attack: Ranged Touch Attack · 1d6 force per 2 CL (max 5d6/sphere, +1 sphere every 5 CL)',
      'Bull Rush: Uses CL + Casting Mod; target falls Prone on failed Reflex save if pushed.',
    ],
    tags: ['Force', 'Ranged Touch', 'Bull Rush', 'PF1e APG'],
    spellTemplate: {
      name: 'Battering Blast',
      baseLevel: 3,
      school: 'Evocation',
      castingTime: '1 Standard Action',
      range: 'Close (25 ft + 5 ft/2 CL)',
      areaType: 'single',
      saveType: 'Attack',
      damageDice: '4d6',
      damageType: 'force',
      description:
        'Ranged touch force sphere dealing 1d6/2 CL force damage and attempting a magical Bull Rush.',
      system: 'pf1e',
    },
  },
  {
    id: 'spell-pf2e-fireball',
    title: 'Fireball (PF2e Remaster)',
    system: 'pf2e',
    category: 'Spells',
    sourceBook: 'PF2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    levelOrCr: 'Rank 3 Evocation',
    summary:
      '2-Action Arcane/Primal burst in a 20-ft burst dealing 6d6 fire damage with a Basic Reflex save (4 Degrees of Success).',
    mechanics: [
      'Cast: 2 Actions (◆◆) · Range: 500 ft · Area: 20-ft burst',
      'Save: Basic Reflex (Crit Success: 0 dmg, Success: half, Failure: full, Crit Failure: double)',
      'Heightened (+1): +2d6 fire damage per rank above 3rd.',
    ],
    tags: ['Fire', 'Concentrate', 'Manipulate', 'Basic Reflex'],
    spellTemplate: {
      name: 'Fireball',
      baseLevel: 3,
      school: 'Evocation',
      castingTime: '2 Actions',
      range: '500 ft',
      areaType: 'sphere',
      areaSizeFt: 20,
      saveType: 'Reflex',
      damageDice: '6d6',
      scalingDicePerLevel: '2d6',
      scalingStep: 1,
      damageType: 'fire',
      description:
        '20-ft burst dealing 6d6 fire damage with a Basic Reflex save. Heightened (+1): +2d6.',
      system: 'pf2e',
    },
  },
  {
    id: 'spell-pf2e-synesthesia',
    title: 'Synesthesia (PF2e Occult)',
    system: 'pf2e',
    category: 'Spells',
    sourceBook: "Advanced Player's Guide (PF2e)",
    bookId: 'rb-pf2e-apg',
    levelOrCr: 'Rank 5 Occult [Mental]',
    summary:
      'Signature Occult debuff rewiring the target’s senses: inflicts Clumsy 3 (-3 AC & Reflex), Concealed on all foes, and -10 ft Speed even on a successful Will save for 1 round.',
    mechanics: [
      'Cast: 2 Actions (◆◆) · Range: 30 ft · Save: Will',
      'Success: Clumsy 3, Concealed targets, -10 ft Speed for 1 round',
      'Failure: Lasts 1 minute · Critical Failure: Plus Stunned 2.',
    ],
    tags: ['Occult', 'Mental', 'Clumsy 3', 'PF2e APG'],
    spellTemplate: {
      name: 'Synesthesia',
      baseLevel: 5,
      school: 'Occult',
      castingTime: '2 Actions',
      range: '30 ft',
      areaType: 'single',
      saveType: 'Will',
      description:
        'Rewires target senses: Clumsy 3 (-3 AC/Reflex), all creatures Concealed, and -10 ft Speed (1 round on Success, 1 minute on Failure).',
      system: 'pf2e',
    },
  },
  {
    id: 'spell-pf2e-timber',
    title: 'Timber (PF2e Wood Cantrip)',
    system: 'pf2e',
    category: 'Spells',
    sourceBook: 'Rage of Elements',
    bookId: 'rb-pf2e-roe',
    levelOrCr: 'Cantrip 1 [Wood · Arcane/Primal]',
    summary:
      'Conjure a falling deadwood tree in a 15-ft line dealing 2d4 bludgeoning damage with a Basic Reflex save, scaling +1d4 per rank.',
    mechanics: [
      'Cast: 2 Actions (◆◆) · Area: 15-ft line · Traits: Concentrate, Manipulate, Wood',
      'Save: Basic Reflex · Base Damage: 2d4 bludgeoning',
      'Heightened (+1): +1d4 bludgeoning damage per rank.',
    ],
    tags: ['Wood', 'Cantrip', 'Line AoE', 'Rage of Elements'],
    spellTemplate: {
      name: 'Timber',
      baseLevel: 0,
      school: 'Wood',
      castingTime: '2 Actions',
      range: '15-ft line',
      areaType: 'line',
      areaSizeFt: 15,
      saveType: 'Reflex',
      damageDice: '2d4',
      scalingDicePerLevel: '1d4',
      scalingStep: 1,
      damageType: 'bludgeoning',
      description:
        'A conjured tree topples across a 15-ft line dealing 2d4 bludgeoning (Basic Reflex). Heightened (+1): +1d4.',
      system: 'pf2e',
    },
  },
  {
    id: 'spell-5e24-cure-wounds',
    title: 'Cure Wounds (2024 Buffed)',
    system: '5e-2024',
    category: 'Spells',
    sourceBook: "Player's Handbook (2024)",
    bookId: 'rb-55e-phb24',
    levelOrCr: 'Level 1 Abjuration',
    summary:
      'Significantly boosted in 5.5e (2024) from 1d8 to 2d8 + spellcasting modifier healing per slot level.',
    mechanics: [
      'Casting Time: Action · Range: Touch · School: Abjuration (was Evocation in 2014)',
      'Healing: 2d8 + spellcasting ability modifier',
      'Upcast: +2d8 healing per slot level above 1.',
    ],
    tags: ['Healing', 'Abjuration', '2024 Buff'],
    spellTemplate: {
      name: 'Cure Wounds',
      baseLevel: 1,
      school: 'Abjuration',
      castingTime: '1 Action',
      range: 'Touch',
      areaType: 'single',
      healingDice: '2d8',
      scalingDicePerLevel: '2d8',
      scalingStep: 1,
      damageType: 'healing',
      description:
        'A creature you touch regains Hit Points equal to 2d8 plus your spellcasting ability modifier.',
      system: '5e-2024',
    },
  },
  {
    id: 'spell-pf2e-heal',
    title: 'Heal (PF2e 1/2/3-Action)',
    system: 'pf2e',
    category: 'Spells',
    sourceBook: 'PF2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    levelOrCr: 'Rank 1 Healing',
    summary:
      'Flexible variable-action spell: 1 action (touch), 2 actions (30-ft ranged +8 flat bonus/rank), or 3 actions (30-ft emanation AoE).',
    mechanics: [
      'Cast: 1, 2, or 3 Actions · Traits: Healing, Manipulate, Vitality',
      '2-Action Version: 1d8 + 8 healing at Rank 1; harms Undead (Basic Fortitude)',
      'Heightened (+1): Increases healing/damage by +1d8 (and +8 for 2-action version).',
    ],
    tags: ['Vitality', 'Healing', 'Variable Action'],
    spellTemplate: {
      name: 'Heal (2-Action)',
      baseLevel: 1,
      school: 'Vitality',
      castingTime: '2 Actions',
      range: '30 ft',
      areaType: 'single',
      saveType: 'Fortitude',
      healingDice: '1d8+8',
      scalingDicePerLevel: '1d8+8',
      scalingStep: 1,
      damageType: 'vitality',
      description:
        'Channels vitality energy to restore 1d8+8 HP at 30 ft, or damage undead with a Basic Fortitude save.',
      system: 'pf2e',
    },
  },
  {
    id: 'spell-5e14-counterspell',
    title: 'Counterspell (2014)',
    system: '5e-2014',
    category: 'Spells',
    sourceBook: "Player's Handbook (2014) / SRD 5.1",
    bookId: 'rb-5e14-phb',
    levelOrCr: '3rd-Level Abjuration',
    summary:
      'Reaction to interrupt a creature casting a spell within 60 ft; auto-counters <= 3rd level or requires spellcasting ability check.',
    mechanics: [
      'Casting Time: 1 Reaction · Range: 60 ft',
      'Automatic cancel if target spell level <= Counterspell slot level.',
      'Otherwise make spellcasting ability check DC = 10 + target spell level.',
    ],
    tags: ['Abjuration', 'Reaction', 'Control'],
    spellTemplate: {
      name: 'Counterspell',
      baseLevel: 3,
      school: 'Abjuration',
      castingTime: '1 Reaction',
      range: '60 ft',
      areaType: 'single',
      description: 'Attempt to interrupt a creature casting a spell within 60 ft.',
      system: '5e-2014',
    },
  },
  {
    id: 'spell-5e24-counterspell',
    title: 'Counterspell (2024 Revised)',
    system: '5e-2024',
    category: 'Spells',
    sourceBook: "Player's Handbook (2024)",
    bookId: 'rb-55e-phb24',
    levelOrCr: 'Level 3 Abjuration',
    summary:
      'Redesigned in 2024: forces a Constitution saving throw on the caster; if they fail, the spell dissipates and their slot is NOT expended.',
    mechanics: [
      'Casting Time: Reaction · Range: 60 ft',
      'Target makes a CON saving throw against your Spell Save DC.',
      'On fail: spell fails and has no effect, but target does not expend its spell slot.',
    ],
    tags: ['Abjuration', 'CON Save', '2024 Rework'],
    spellTemplate: {
      name: 'Counterspell',
      baseLevel: 3,
      school: 'Abjuration',
      castingTime: '1 Reaction',
      range: '60 ft',
      areaType: 'single',
      saveType: 'CON',
      description:
        'Target makes a CON save; on failure the spell fails with no effect and its slot is preserved.',
      system: '5e-2024',
    },
  },
  {
    id: 'spell-pf1e-shocking-grasp',
    title: 'Shocking Grasp (Magus Staple)',
    system: 'pf1e',
    category: 'Spells',
    sourceBook: 'PF1e Core Rulebook',
    bookId: 'rb-pf1e-crb',
    levelOrCr: '1st-Level Evocation',
    summary:
      'Melee touch attack dealing 1d6 electricity per Caster Level (max 5d6), with +3 attack bonus vs metal armor.',
    mechanics: [
      'Casting Time: 1 Standard Action · Range: Touch',
      'Attack: Melee Touch Attack (+3 if target wears metal armor/weapons)',
      'Damage: 1d6/CL electricity (max 5d6); pairs with Magus Spellstrike.',
    ],
    tags: ['Electricity', 'Touch Attack', 'Spellstrike'],
    spellTemplate: {
      name: 'Shocking Grasp',
      baseLevel: 1,
      school: 'Evocation',
      castingTime: '1 Standard Action',
      range: 'Touch',
      areaType: 'single',
      saveType: 'Attack',
      damageDice: '5d6',
      damageType: 'electricity',
      description:
        'Melee touch attack dealing 1d6 electricity per caster level (max 5d6). +3 to hit targets wearing metal.',
      system: 'pf1e',
    },
  },
  {
    id: 'spell-pf2e-electric-arc',
    title: 'Electric Arc (Cantrip)',
    system: 'pf2e',
    category: 'Spells',
    sourceBook: 'PF2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    levelOrCr: 'Cantrip 1 (Arcane/Primal)',
    summary:
      '2-Action cantrip arcing lightning between up to 2 targets within 30 ft for 2d4 electricity damage (Basic Reflex).',
    mechanics: [
      'Cast: 2 Actions (◆◆) · Range: 30 ft · Targets: 1 or 2 creatures',
      'Save: Basic Reflex · Remaster Damage: 2d4 electricity (no longer adds ability mod)',
      'Heightened (+1): +1d4 damage per rank.',
    ],
    tags: ['Cantrip', 'Electricity', 'Two-Target'],
    spellTemplate: {
      name: 'Electric Arc',
      baseLevel: 0,
      school: 'Evocation',
      castingTime: '2 Actions',
      range: '30 ft',
      areaType: 'single',
      saveType: 'Reflex',
      damageDice: '2d4',
      scalingDicePerLevel: '1d4',
      scalingStep: 1,
      damageType: 'electricity',
      description:
        'Arcs lightning at up to two targets within 30 ft for 2d4 electricity (Basic Reflex). Heightened (+1): +1d4.',
      system: 'pf2e',
    },
  },

  // =========================================================================
  // CLASSES & SUBCLASSES — Core & Complementary Books
  // =========================================================================
  {
    id: 'class-5e14-evoker',
    title: 'Wizard — School of Evocation',
    system: '5e-2014',
    category: 'Classes',
    sourceBook: "Player's Handbook (2014) / SRD 5.1",
    bookId: 'rb-5e14-phb',
    levelOrCr: 'Core Class (INT · d6 HD)',
    summary:
      'Masters of elemental blasts featuring Sculpt Spells to shield allies from Evocation area effects.',
    mechanics: [
      'Hit Die: d6 · Saving Throws: INT, WIS',
      'Sculpt Spells (Lvl 2): Protect 1 + Spell Level allies, auto-succeeding saves and taking 0 damage.',
      'Potent Cantrip (Lvl 6): Targets take half damage even on successful cantrip saves.',
    ],
    tags: ['Wizard', 'Full Caster', 'Evocation'],
  },
  {
    id: 'class-5e14-hexblade',
    title: 'Warlock — The Hexblade',
    system: '5e-2014',
    category: 'Classes',
    sourceBook: "Xanathar's Guide to Everything",
    bookId: 'rb-5e14-xgte',
    levelOrCr: 'Subclass (Level 1 · CHA · d8 HD)',
    summary:
      'Shadowfell-forged martial warlock granting Medium Armor, Shields, Martial Weapons, and Charisma-based weapon attacks at Level 1.',
    mechanics: [
      'Hex Warrior (Lvl 1): Use CHA instead of STR/DEX for attack & damage rolls with one weapon.',
      "Hexblade's Curse (Lvl 1): Bonus Action curse adding +PB damage, 19–20 crit range, and heal on kill.",
      'Accursed Specter (Lvl 6): Raise a slain humanoid as a loyal specter until next Long Rest.',
    ],
    tags: ['Warlock', 'Hexblade', 'Gish', 'XGtE'],
  },
  {
    id: 'class-5e14-gloomstalker',
    title: 'Ranger — Gloom Stalker',
    system: '5e-2014',
    category: 'Classes',
    sourceBook: "Xanathar's Guide to Everything",
    bookId: 'rb-5e14-xgte',
    levelOrCr: 'Subclass (Level 3 · DEX/WIS · d10 HD)',
    summary:
      'Ambush predator adding WIS to Initiative, gaining an extra first-round attack (+1d8), and turning invisible to creatures relying on Darkvision.',
    mechanics: [
      'Dread Ambusher (Lvl 3): +WIS to Initiative; Round 1 grants +10 ft speed and an extra attack dealing +1d8 damage.',
      'Umbral Sight (Lvl 3): 60-ft Darkvision (+30 ft if you already have it) and Invisible in darkness to darkvision.',
      'Iron Mind (Lvl 7): Proficiency in Wisdom saving throws.',
    ],
    tags: ['Ranger', 'Ambush', 'Darkvision', 'XGtE'],
  },
  {
    id: 'class-5e14-artificer',
    title: 'Artificer (Alchemist · Armorer · Artillerist · Battle Smith)',
    system: '5e-2014',
    category: 'Classes',
    sourceBook: "Tasha's Cauldron of Everything",
    bookId: 'rb-5e14-tcoe',
    levelOrCr: 'Half-Caster (INT · d8 HD · CON/INT Saves)',
    summary:
      'Arcane inventor class with Magical Tinkering, Infuse Item magic gear creation, Tool Expertise, and Flash of Genius.',
    mechanics: [
      'Infuse Item (Lvl 2): Turn mundane gear into +1 Weapons, Bag of Holding, Repeating Shot, or Mind Sharpener.',
      'Flash of Genius (Lvl 7): Reaction to add INT modifier to any ally’s ability check or saving throw within 30 ft.',
      'Magic Item Savant (Lvl 14): Attune up to 5 (and 6 at Lvl 18) magic items ignoring class/race prerequisites.',
    ],
    tags: ['Artificer', 'Infusions', 'TCoE', 'ERLW'],
  },
  {
    id: 'class-5e14-twilight-cleric',
    title: 'Cleric — Twilight Domain',
    system: '5e-2014',
    category: 'Classes',
    sourceBook: "Tasha's Cauldron of Everything",
    bookId: 'rb-5e14-tcoe',
    levelOrCr: 'Subclass (Level 1 · WIS · Heavy Armor)',
    summary:
      'Protective twilight guardian granting 300-ft shareable Darkvision, Vigilant Blessing Initiative advantage, and Twilight Sanctuary temporary HP aura.',
    mechanics: [
      'Eyes of Night (Lvl 1): 300-ft Darkvision shareable with allies for 1 hour.',
      'Twilight Sanctuary (Lvl 2): Channel Divinity 30-ft dim-light sphere granting 1d6 + Cleric Level Temp HP or ending Charmed/Frightened each turn.',
      'Steps of Night (Lvl 6): Bonus Action flying speed in dim light or darkness.',
    ],
    tags: ['Cleric', 'Temp HP Aura', 'Support', 'TCoE'],
  },
  {
    id: 'class-5e14-echo-knight',
    title: 'Fighter — Echo Knight',
    system: '5e-2014',
    category: 'Classes',
    sourceBook: "Explorer's Guide to Wildemount",
    bookId: 'rb-5e14-egtw',
    levelOrCr: 'Subclass (Level 3 · Dunamancy Martial)',
    summary:
      'Manifest a translucent timeline echo within 15 ft to attack from two positions, swap places via teleportation, and unleash extra strikes.',
    mechanics: [
      'Manifest Echo (Lvl 3): Bonus Action to create an AC 14+PB, 1 HP echo; attack or make Opportunity Attacks from its space.',
      'Unleash Incarnation (Lvl 3): Extra melee attack from echo’s position CON-mod times per Long Rest.',
      'Echo Swap: Spend 15 ft of movement to teleport and trade places with your Echo.',
    ],
    tags: ['Fighter', 'Teleport', 'Dunamancy', 'EGtW'],
  },
  {
    id: 'class-5e24-paladin',
    title: 'Paladin — Oath of Vengeance (2024)',
    system: '5e-2024',
    category: 'Classes',
    sourceBook: "Player's Handbook (2024)",
    bookId: 'rb-55e-phb24',
    levelOrCr: 'Half-Caster (CHA/STR · d10 HD)',
    summary:
      '2024 Paladin gains Weapon Mastery at Level 1, Spellcasting at Level 1, Bonus Action Lay on Hands, and Bonus Action Divine Smite.',
    mechanics: [
      'Weapon Mastery (Lvl 1): Apply Nick, Vex, Topple, or Push to mastered weapons.',
      'Divine Smite (Lvl 2): Now a Bonus Action spell; only one leveled spell slot per turn.',
      'Abjure Foes (Lvl 9): Channel Divinity to Frighten multiple enemies.',
    ],
    tags: ['Paladin', 'Weapon Mastery', '2024 Rework'],
  },
  {
    id: 'class-5e24-artificer',
    title: 'Artificer (2024 Revised · Forge of the Artificer)',
    system: '5e-2024',
    category: 'Classes',
    sourceBook: 'Eberron: Forge of the Artificer',
    bookId: 'rb-55e-efota',
    levelOrCr: 'Half-Caster (INT · d8 HD · 2024 Rules)',
    summary:
      'Updated 2024 Artificer featuring Replicate Magic Item plans, Level 3 standardized subclasses (including the new Cartographer), and Magic Item Tinker.',
    mechanics: [
      'Replicate Magic Item (Lvl 2): Maintain active magic item plans swapped on Long Rest using 2024 crafting tags.',
      'Cartographer Subclass (Lvl 3): Adventurer’s Atlas links party positioning, grants Initiative bonuses, and enables Portal Jump.',
      'Flash of Genius (Lvl 7): Reaction +INT modifier to failed checks or saves (recharges on Short/Long Rest scaling).',
    ],
    tags: ['Artificer', 'Cartographer', 'EFotA', '2024 Expansion'],
  },
  {
    id: 'class-5e24-bladesinger',
    title: 'Wizard — Bladesinger (2024 Faerûn)',
    system: '5e-2024',
    category: 'Classes',
    sourceBook: 'Forgotten Realms: Heroes of Faerûn',
    bookId: 'rb-55e-frhof',
    levelOrCr: 'Subclass (Level 3 · INT/DEX Martial Caster)',
    summary:
      '2024-native Bladesinger gaining Light Armor, Weapon Mastery on one finesse/melee weapon, INT-to-AC Bladesong, and Cantrip Extra Attack at Level 6.',
    mechanics: [
      'Bladesong (Lvl 3): Bonus Action grants +INT to AC, +10 ft speed, Advantage on Acrobatics, and +INT to Concentration saves.',
      'Extra Attack (Lvl 6): Attack twice and replace one attack with a Wizard cantrip.',
      'Song of Victory (Lvl 14): Add INT modifier to melee weapon damage while Bladesong is active.',
    ],
    tags: ['Wizard', 'Bladesinger', 'FRHoF', '2024 Expansion'],
  },
  {
    id: 'class-pf1e-magus',
    title: 'Magus (PF1e Spellblade)',
    system: 'pf1e',
    category: 'Classes',
    sourceBook: 'Ultimate Magic',
    bookId: 'rb-pf1e-um',
    levelOrCr: '3/4 BAB · 6th-Lvl Prepared Caster',
    summary:
      'Combines martial combat with arcane touch spells via Spell Combat and Spellstrike.',
    mechanics: [
      'Spell Combat: Full-attack with a -2 penalty while simultaneously casting a spell.',
      'Spellstrike: Deliver touch spells through a melee weapon strike (inherits weapon crit threat!).',
      'Arcane Pool: Swift action to add +1 to +5 enhancement or Keen/Flaming to weapon.',
    ],
    tags: ['Magus', 'Gish', 'Spellstrike', 'Ultimate Magic'],
  },
  {
    id: 'class-pf1e-alchemist',
    title: 'Alchemist (PF1e APG)',
    system: 'pf1e',
    category: 'Classes',
    sourceBook: "Advanced Player's Guide (PF1e)",
    bookId: 'rb-pf1e-apg',
    levelOrCr: '3/4 BAB · Extracts, Bombs & Mutagens (INT · d8 HD)',
    summary:
      'Master of volatile splash bombs (ranged touch attacks), self-buffing Mutagens (+4 physical stat, +2 natural armor), and brewable Extracts.',
    mechanics: [
      'Bombs: 1d6 + INT fire damage (scales +1d6 every odd level) as a ranged touch attack with splash damage.',
      'Mutagen: Gain +4 alchemical bonus to STR/DEX/CON and +2 natural armor for 10 min/level.',
      'Discoveries: Customize bombs (Frost, Force, Fast Bombs) or share extracts via Infusion.',
    ],
    tags: ['Alchemist', 'Bombs', 'Mutagen', 'PF1e APG'],
  },
  {
    id: 'class-pf1e-arcanist',
    title: 'Arcanist (PF1e Hybrid Caster)',
    system: 'pf1e',
    category: 'Classes',
    sourceBook: 'Advanced Class Guide',
    bookId: 'rb-pf1e-acg',
    levelOrCr: '1/2 BAB · Flexible Prepared-Spontaneous Caster (INT/CHA)',
    summary:
      'Blends Wizard spellbooks with Sorcerer spontaneous slot casting plus Arcane Reservoir points to boost Caster Level or Save DC by +1/+2.',
    mechanics: [
      'Flexible Casting: Prepare a daily set of spells from your spellbook, then cast them spontaneously using spell slots.',
      'Arcane Reservoir: Spend 1 point to boost Spell Save DC or Caster Level by +1 (+2 with Potent Magic exploit).',
      'Arcane Exploits: Dimensional Slide teleportation, Quick Study mid-day spell swap, and Counterspell.',
    ],
    tags: ['Arcanist', 'Hybrid Class', 'Arcane Reservoir', 'PF1e ACG'],
  },
  {
    id: 'class-pf1e-unchained-rogue',
    title: 'Unchained Rogue (PF1e)',
    system: 'pf1e',
    category: 'Classes',
    sourceBook: 'Pathfinder Unchained',
    bookId: 'rb-pf1e-pu',
    levelOrCr: '3/4 BAB · Finesse Training & Debilitating Injury (d8 HD)',
    summary:
      'Overhauls PF1e Rogue with free Weapon Finesse at Level 1, automatic DEX-to-Damage at Level 3, Debilitating Injury on Sneak Attacks, and Skill Unlocks.',
    mechanics: [
      'Finesse Training (Lvl 1 & 3): Free Weapon Finesse at Lvl 1; add DEX instead of STR to damage with a chosen finesse weapon at Lvl 3.',
      'Debilitating Injury (Lvl 4): Sneak Attack applies Bewildered (-2/-4 AC), Disoriented (-2/-4 Atk), or Hampered (half speed).',
      "Rogue's Edge (Lvl 5): Unlocks signature Skill Unlock upgrades every 5 levels.",
    ],
    tags: ['Rogue', 'DEX-to-Damage', 'Pathfinder Unchained'],
  },
  {
    id: 'class-pf2e-cleric',
    title: 'Cleric — Cloistered Doctrine (Remaster)',
    system: 'pf2e',
    category: 'Classes',
    sourceBook: 'PF2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    levelOrCr: 'Divine Full Caster (WIS · 8 HP/lvl)',
    summary:
      'Commands 4+ extra Divine Font slots of Heal/Harm regardless of Charisma (Remaster update).',
    mechanics: [
      'Divine Font (Remaster): 4 extra max-rank Heal or Harm slots at Level 1 (5 at Lvl 5, 6 at Lvl 15).',
      'Domain Initiate: Gains Focus Point and initial domain focus spell.',
      'Proficiency: Reaches Legendary Divine spellcasting at Level 19.',
    ],
    tags: ['Cleric', 'Divine Font', 'Remaster'],
  },
  {
    id: 'class-pf2e-magus',
    title: 'Magus (PF2e Spellstrike & Hybrid Studies)',
    system: 'pf2e',
    category: 'Classes',
    sourceBook: 'Secrets of Magic',
    bookId: 'rb-pf2e-som',
    levelOrCr: 'Bounded Arcane Martial (STR/DEX · 8 HP/lvl)',
    summary:
      'Channels arcane spells directly into weapon strikes via 2-Action Spellstrike and recharges through Hybrid Study conflux focus spells.',
    mechanics: [
      'Spellstrike (◆◆): Cast a spell and make a Strike using a single attack roll to resolve both weapon and spell damage.',
      'Arcane Cascade (◆): Stance adding bonus damage matching your last spell’s school/element.',
      'Hybrid Studies: Starlit Span (ranged Spellstrike), Laughing Shadow, Inexorable Iron, Sparkling Targe, Twisting Tree.',
    ],
    tags: ['Magus', 'Spellstrike', 'Secrets of Magic'],
  },
  {
    id: 'class-pf2e-kineticist',
    title: 'Kineticist (PF2e Elemental Impulse Class)',
    system: 'pf2e',
    category: 'Classes',
    sourceBook: 'Rage of Elements',
    bookId: 'rb-pf2e-roe',
    levelOrCr: 'CON Key Ability · At-Will Elemental Impulses (8 HP/lvl)',
    summary:
      'Channel unlimited elemental magic from up to six elemental gates (Air, Earth, Fire, Metal, Water, Wood) using Constitution as your key class DC.',
    mechanics: [
      'Channel Elements (◆): Open your kinetic aura and unleash Elemental Blasts or Impulses without expending spell slots.',
      'Overflow Impulses: High-impact AoE/utility effects that close your aura until re-channeled.',
      'Single Gate vs. Dual Gate: Specialize in one element’s Impulse Junction or combine two elements.',
    ],
    tags: ['Kineticist', 'CON Caster', 'Impulses', 'Rage of Elements'],
  },
  {
    id: 'class-pf2e-thaumaturge',
    title: 'Thaumaturge (PF2e Exploit Vulnerability)',
    system: 'pf2e',
    category: 'Classes',
    sourceBook: 'Dark Archive',
    bookId: 'rb-pf2e-da',
    levelOrCr: 'CHA Key Ability · Esoteric Striker (8 HP/lvl)',
    summary:
      'Monster-hunting occult specialist who triggers real or Personal Antithesis weaknesses on any foe and wields magical Implements (Amulet, Mirror, Tome, Weapon, Lantern).',
    mechanics: [
      'Exploit Vulnerability (◆): Esoteric Lore check to trigger a creature’s highest Weakness or create a Personal Antithesis (2 + half level weakness).',
      'Implement’s Empowerment: +2 damage per weapon damage die when holding your implement and a 1-handed weapon.',
      'Implements: Gain 3 iconic Implements across levels 1, 5, and 15 (e.g., Amulet reaction DR, Weapon Reactive Strike).',
    ],
    tags: ['Thaumaturge', 'Exploit Vulnerability', 'Dark Archive'],
  },
  {
    id: 'class-pf2e-gunslinger',
    title: 'Gunslinger (PF2e Remastered)',
    system: 'pf2e',
    category: 'Classes',
    sourceBook: 'Guns & Gears (Remastered)',
    bookId: 'rb-pf2e-gg',
    levelOrCr: 'DEX Key Ability · Expert→Legendary Firearms (8 HP/lvl)',
    summary:
      'Starts at Expert proficiency with firearms & crossbows (matching Fighter accuracy) to chase devastating Fatal critical hits, paired with unique Way reload actions.',
    mechanics: [
      'Singular Expertise: Starts Expert in firearms/crossbows (+2 above standard martials) and reaches Legendary at Level 13.',
      'Gunslinger Ways: Sniper (One Shot, One Kill), Pistolero (Raconteur’s Reload), Drifter (blade + pistol), Vanguard, Spellshot.',
      'Fatal Criticals: Upgrade weapon damage dice and add an extra weapon die on Critical Hits.',
    ],
    tags: ['Gunslinger', 'Firearms', 'Fatal Crits', 'Guns & Gears'],
  },
  {
    id: 'class-pf2e-animist-exemplar',
    title: 'Animist & Exemplar (PF2e Mythic Era)',
    system: 'pf2e',
    category: 'Classes',
    sourceBook: 'War of Immortals',
    bookId: 'rb-pf2e-woi',
    levelOrCr: 'WIS Apparition Caster / STR-DEX Divine Martial',
    summary:
      'Two War of Immortals classes: the Animist attunes daily to spirits (Apparitions) for flexible spontaneous + prepared divine magic, while the Exemplar shifts a spark of divinity across three Ikons.',
    mechanics: [
      'Animist: Combines prepared Divine slots with spontaneous Apparition spells and Vessel Focus Spells.',
      'Exemplar: Shift Immanence (◆) between Weapon, Worn, and Body Ikons to unleash Transcendence actions.',
      'Mythic Callings: Optional Mythic Points allow rolling Mythic Proficiency (Level + 10) on heroic checks.',
    ],
    tags: ['Animist', 'Exemplar', 'Mythic', 'War of Immortals'],
  },

  // =========================================================================
  // FEATS, ARCHETYPES & MASTERIES — Core & Complementary Books
  // =========================================================================
  {
    id: 'feat-5e24-vex',
    title: 'Weapon Mastery: Vex, Topple & Nick',
    system: '5e-2024',
    category: 'Feats & Masteries',
    sourceBook: "Player's Handbook (2024) / SRD 5.2",
    bookId: 'rb-55e-phb24',
    levelOrCr: 'Level 1 Martial Feature',
    summary:
      'Signature 5.5e (2024) weapon properties adding tactical riders without extra resource cost.',
    mechanics: [
      'Vex (Rapier, Shortsword, Handaxe): Hit grants Advantage on your next attack roll against that target before the end of your next turn.',
      'Topple (Trident, Lance, Battleaxe, Quarterstaff): Hit forces CON save (DC 8 + PB + Attack Mod) or target falls Prone.',
      'Nick (Scimitar, Dagger): Move the extra Light weapon attack into the Attack action itself, freeing your Bonus Action.',
    ],
    tags: ['Weapon Mastery', 'Martial', '5.5e Exclusive'],
  },
  {
    id: 'feat-5e14-gwm',
    title: 'Great Weapon Master (2014)',
    system: '5e-2014',
    category: 'Feats & Masteries',
    sourceBook: "Player's Handbook (2014)",
    bookId: 'rb-5e14-phb',
    levelOrCr: 'General Feat',
    summary:
      'Classic -5 attack roll penalty for +10 damage with Heavy melee weapons, plus Bonus Action attack on crit/kill.',
    mechanics: [
      'Heavy Weapon Toggle: Take -5 to attack roll; on hit deal +10 damage.',
      'Hew: On melee crit or reducing target to 0 HP, make one melee attack as a Bonus Action.',
    ],
    tags: ['Feat', 'Heavy Weapon', '2014 Classic'],
  },
  {
    id: 'feat-5e14-fey-touched',
    title: 'Fey Touched (Tasha’s Half-Feat)',
    system: '5e-2014',
    category: 'Feats & Masteries',
    sourceBook: "Tasha's Cauldron of Everything",
    bookId: 'rb-5e14-tcoe',
    levelOrCr: 'General Half-Feat (+1 INT/WIS/CHA)',
    summary:
      'Increase INT, WIS, or CHA by 1 and learn Misty Step plus one 1st-level Divination or Enchantment spell (e.g., Bless, Silvery Barbs, Gift of Alacrity) with 1 free cast each per Long Rest.',
    mechanics: [
      'Ability Increase: +1 to Intelligence, Wisdom, or Charisma (max 20).',
      'Free Casts: Cast Misty Step and your chosen 1st-level spell once each per Long Rest without a spell slot.',
      'Slot Casting: Can also cast both spells using any spell slots of the appropriate level.',
    ],
    tags: ['Half-Feat', 'Misty Step', 'TCoE'],
  },
  {
    id: 'feat-5e14-elven-accuracy',
    title: 'Elven Accuracy (Racial Feat)',
    system: '5e-2014',
    category: 'Feats & Masteries',
    sourceBook: "Xanathar's Guide to Everything",
    bookId: 'rb-5e14-xgte',
    levelOrCr: 'Racial Half-Feat (Elf / Half-Elf)',
    summary:
      'Grants +1 to DEX, INT, WIS, or CHA and lets you reroll one of the dice whenever you have Advantage on an attack roll using DEX, INT, WIS, or CHA ("triple advantage").',
    mechanics: [
      'Prerequisite: Elf or Half-Elf · +1 DEX, INT, WIS, or CHA.',
      'Super-Advantage: Roll 3d20 and take the highest on Advantage attacks using DEX/INT/WIS/CHA.',
    ],
    tags: ['Racial Feat', 'Advantage', 'Crit Fishing', 'XGtE'],
  },
  {
    id: 'feat-pf1e-power-attack',
    title: 'Power Attack (PF1e)',
    system: 'pf1e',
    category: 'Feats & Masteries',
    sourceBook: 'PF1e Core Rulebook',
    bookId: 'rb-pf1e-crb',
    levelOrCr: 'Combat Feat (Prereq: STR 13, BAB +1)',
    summary:
      'Trade -1 attack for +2 damage (+3 two-handed), scaling by +1/-1 for every 4 points of Base Attack Bonus.',
    mechanics: [
      'Penalty: -1 attack, +2 damage (increases by -1/+2 at BAB +4, +8, +12, +16).',
      'Two-Handed Multiplier: +50% bonus damage (+3 per -1 penalty).',
    ],
    tags: ['Combat Feat', 'BAB Scaling'],
  },
  {
    id: 'feat-pf1e-crane-style',
    title: 'Crane Style Chain (PF1e Style Feats)',
    system: 'pf1e',
    category: 'Feats & Masteries',
    sourceBook: 'Ultimate Combat',
    bookId: 'rb-pf1e-uc',
    levelOrCr: 'Style Feat Chain (Improved Unarmed Strike, Dodge)',
    summary:
      'Iconic defensive martial style reducing Fighting Defensively attack penalty to -2 while boosting dodge AC bonus and deflecting melee attacks.',
    mechanics: [
      'Crane Style: Fighting Defensively penalty drops from -4 to -2 and grants +1 extra dodge AC.',
      'Crane Wing: Gain +4 additional dodge AC against one melee attack per round while one hand is free.',
      'Crane Riposte: Reduce penalty to -1 and trigger an Attack of Opportunity when deflecting a blow.',
    ],
    tags: ['Style Feat', 'Dodge AC', 'Ultimate Combat'],
  },
  {
    id: 'feat-pf2e-reactive-strike',
    title: 'Reactive Strike (PF2e)',
    system: 'pf2e',
    category: 'Feats & Masteries',
    sourceBook: 'PF2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    levelOrCr: 'Reaction (↺) · Fighter / lvl 6 Martial',
    summary:
      'Restricted in PF2e so most creatures lack opportunity attacks; disrupts Manipulate actions on a Critical Hit.',
    mechanics: [
      'Trigger: Creature in reach uses a Manipulate or Move action, or leaves a square during move.',
      'Effect: Make a melee Strike without Multiple Attack Penalty; Crit disrupts Manipulate actions.',
    ],
    tags: ['Reaction', 'Disrupt', 'Tactical'],
  },
  {
    id: 'feat-pf2e-medic-archetype',
    title: 'Medic & Beastmaster Dedication (PF2e Archetypes)',
    system: 'pf2e',
    category: 'Feats & Masteries',
    sourceBook: "Advanced Player's Guide (PF2e)",
    bookId: 'rb-pf2e-apg',
    levelOrCr: 'Level 2 Archetype Dedications',
    summary:
      'Two of PF2e’s highest-impact complementary archetypes: Medic supercharges Battle Medicine (+5/+10/+15 HP & Doctor’s Visitation), while Beastmaster grants a scaling animal companion to any class.',
    mechanics: [
      'Medic Dedication (Lvl 2): Instant Expert in Medicine, bonus Battle Medicine HP, and 1/day (or 1/hour at Master) immunity bypass.',
      "Doctor's Visitation (Lvl 4): 1-Action Stride + Battle Medicine compression.",
      'Beastmaster Dedication (Lvl 2): Gain a Young Animal Companion with mature/nimble/savage progression feats.',
    ],
    tags: ['Archetype', 'Battle Medicine', 'Companion', 'PF2e APG'],
  },

  // =========================================================================
  // CONDITIONS & CORE RULES — Core & Complementary Books
  // =========================================================================
  {
    id: 'rule-5e24-exhaustion',
    title: 'Exhaustion (2024 Revised)',
    system: '5e-2024',
    category: 'Conditions',
    sourceBook: "Player's Handbook (2024) / SRD 5.2",
    bookId: 'rb-55e-phb24',
    levelOrCr: 'Condition (Levels 1–6)',
    summary:
      'Streamlined numeric penalty: -2 to all D20 Tests per Exhaustion level and -5 ft Speed per level; Level 6 is death.',
    mechanics: [
      'D20 Tests Affected: Subtract 2 × Exhaustion Level from all attack rolls, ability checks, and saving throws.',
      'Speed Reduction: Speed reduced by 5 × Exhaustion Level feet.',
      'Recovery: Finishing a Long Rest removes 1 level of Exhaustion.',
    ],
    tags: ['Condition', '2024 Rules Glossary'],
  },
  {
    id: 'rule-5e24-bastions',
    title: 'Bastions Stronghold System (2024 DMG)',
    system: '5e-2024',
    category: 'Core Rules',
    sourceBook: "Dungeon Master's Guide (2024)",
    bookId: 'rb-55e-dmg24',
    levelOrCr: 'Campaign Subsystem (Character Level 5+)',
    summary:
      'Player-owned strongholds granting special facilities (Arcane Study, Armory, Sanctuary, Smithy, Teleportation Circle) that execute Bastion Orders between adventures.',
    mechanics: [
      'Unlock: Every PC gains a Bastion at Level 5 with 2 Special Facilities (scaling to 6 at Level 17).',
      'Bastion Turns: Every 7 in-game days, issue Craft, Empower, Harvest, Maintain, Recruit, Research, or Trade orders.',
      'Bastion Points & Charms: Earn temporary charms, crafted magic items, and defenders.',
    ],
    tags: ['Bastions', 'Downtime', 'Stronghold', "DMG '24"],
  },
  {
    id: 'rule-5e24-compat-guide',
    title: 'Using 2014 Complementary Subclasses & Spells in 2024',
    system: '5e-2024',
    category: 'Core Rules',
    sourceBook: '5e (2014 → 2024) Backward-Compatibility Rules',
    bookId: 'rb-55e-compat',
    levelOrCr: 'Cross-Edition Conversion Rule',
    summary:
      'Official guidelines for porting Xanathar’s, Tasha’s, Fizban’s, and setting subclasses or backgrounds directly into 2024 characters.',
    mechanics: [
      'Subclass Level Alignment: Legacy 1st/2nd-level subclasses (e.g., Hexblade, Twilight Cleric) are gained at Class Level 3 on 2024 classes.',
      'Background Conversion: Legacy backgrounds grant +2/+1 (or +1/+1/+1) Ability Scores plus an Origin Feat of your choice.',
      'Spell Precedence: If a spell was reprinted in 2024 PHB, use the 2024 version; unprinted XGtE/TCoE spells remain legal as written.',
    ],
    tags: ['Backward Compatibility', 'XGtE', 'TCoE', '2024 Rules'],
  },
  {
    id: 'rule-5e14-exhaustion',
    title: 'Exhaustion (2014 Escalating Table)',
    system: '5e-2014',
    category: 'Conditions',
    sourceBook: "Player's Handbook (2014) / SRD 5.1",
    bookId: 'rb-5e14-phb',
    levelOrCr: 'Condition (Levels 1–6)',
    summary:
      'Six escalating tiers: 1 (Disadv Checks), 2 (Half Speed), 3 (Disadv Attacks/Saves), 4 (HP Max Halved), 5 (Speed 0), 6 (Death).',
    mechanics: [
      'Cumulative effects across 6 distinct penalty tiers.',
      'Level 3 imposes severe Disadvantage on all Attacks and Saving Throws.',
    ],
    tags: ['Condition', '2014 Rules'],
  },
  {
    id: 'rule-pf2e-frightened',
    title: 'Frightened & Off-Guard (PF2e)',
    system: 'pf2e',
    category: 'Conditions',
    sourceBook: 'PF2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    levelOrCr: 'Status & Circumstance Penalties',
    summary:
      'Frightened imposes a universal status penalty to all checks and DCs (including AC); Off-Guard gives -2 circumstance penalty to AC.',
    mechanics: [
      'Frightened X: -X status penalty to all checks and DCs (AC, saves, attacks, skills). Decreases by 1 at end of your turn.',
      'Off-Guard (formerly Flat-Footed): -2 circumstance penalty to AC (e.g., from Flanking, Prone, or Grabbed).',
    ],
    tags: ['Condition', 'Status Penalty', 'Flanking'],
  },
  {
    id: 'rule-pf1e-cmd-cmb',
    title: 'CMB, CMD & Touch/Flat-Footed AC',
    system: 'pf1e',
    category: 'Core Rules',
    sourceBook: 'PF1e Core Rulebook',
    bookId: 'rb-pf1e-crb',
    levelOrCr: 'Core Combat Math',
    summary:
      'Pathfinder 1e splits AC into Standard, Touch (ignores armor/shield/natural), and Flat-Footed (ignores DEX), alongside CMB/CMD.',
    mechanics: [
      'CMB = BAB + STR mod + Size mod',
      'CMD = 10 + BAB + STR mod + DEX mod + Size mod + Deflection/Dodge bonuses',
      'Touch AC = 10 + DEX + Dodge + Deflection (used by rays and melee touch spells).',
    ],
    tags: ['AC Types', 'Combat Maneuvers'],
  },

  // =========================================================================
  // MONSTERS — Spawnable onto Combat Map (Core & Complementary Books)
  // =========================================================================
  {
    id: 'mon-5e24-owlbear',
    title: 'Owlbear (2025 Monster Manual)',
    system: '5e-2024',
    category: 'Monsters',
    sourceBook: 'Monster Manual (2025)',
    bookId: 'rb-55e-mm25',
    levelOrCr: 'CR 3 · Large Monstrosity',
    summary:
      '59 HP, AC 13, Multiattack (2 Rend strikes) dealing 1d10+5 slashing each.',
    mechanics: [
      'AC 13 · HP 59 (7d10 + 21) · Speed 40 ft',
      'STR +5, DEX +1, CON +3, INT -4, WIS +1, CHA -2',
      'Multiattack: Two Rend attacks (+7 to hit, 14 slashing).',
    ],
    tags: ['Monstrosity', 'CR 3', 'Large', "MM '25"],
    monsterTemplate: {
      name: 'Owlbear',
      hpMax: 59,
      ac: 13,
      initMod: 1,
      sizeSquares: 2,
      color: '#92400e',
    },
  },
  {
    id: 'mon-5e14-goblin-boss',
    title: 'Goblin Boss',
    system: '5e-2014',
    category: 'Monsters',
    sourceBook: 'Monster Manual (2014)',
    bookId: 'rb-5e14-mm',
    levelOrCr: 'CR 1 · Small Humanoid',
    summary:
      '21 HP, AC 17 (Chain Shirt + Shield), Redirect Attack reaction swaps places with adjacent goblin.',
    mechanics: [
      'AC 17 · HP 21 (6d6) · Speed 30 ft',
      'Multiattack: Two Scimitar attacks (+4 to hit, 1d6+2 slashing).',
      'Reaction — Redirect Attack: Swap spaces with ally goblin within 5 ft.',
    ],
    tags: ['Goblinoid', 'CR 1', 'Skirmisher'],
    monsterTemplate: {
      name: 'Goblin Boss',
      hpMax: 21,
      ac: 17,
      initMod: 2,
      sizeSquares: 1,
      color: '#15803d',
    },
  },
  {
    id: 'mon-5e14-star-spawn-mangler',
    title: 'Star Spawn Mangler',
    system: '5e-2014',
    category: 'Monsters',
    sourceBook: 'Mordenkainen Presents: Monsters of the Multiverse',
    bookId: 'rb-5e14-mpmm',
    levelOrCr: 'CR 5 · Medium Aberration',
    summary:
      'Terrifying ambush aberration with Flurry of Claws (6 claw attacks on Recharge 4–6) and Shadow Stealth Bonus Action.',
    mechanics: [
      'AC 14 · HP 71 (13d8 + 13) · Speed 40 ft, Climb 40 ft',
      'Ambush: Advantage on attacks vs targets that haven’t acted yet (+2d6 psychic damage).',
      'Flurry of Claws (Recharge 4–6): Six claw strikes (+7 to hit, 1d8+4 slashing each).',
    ],
    tags: ['Aberration', 'CR 5', 'Ambush', 'MPMM'],
    monsterTemplate: {
      name: 'Star Spawn Mangler',
      hpMax: 71,
      ac: 14,
      initMod: 4,
      sizeSquares: 1,
      color: '#581c87',
    },
  },
  {
    id: 'mon-pf2e-skeleton-guard',
    title: 'Skeleton Guard (PF2e)',
    system: 'pf2e',
    category: 'Monsters',
    sourceBook: 'GM Core & Monster Core (Remaster)',
    bookId: 'rb-pf2e-gmc',
    levelOrCr: 'Creature -1 · Undead',
    summary:
      'AC 16, 4 HP, Void Healing, Resistance 5 to Cold/Electricity/Fire/Piercing/Slashing.',
    mechanics: [
      'AC 16 · HP 4 · Fort +2, Ref +8, Will +2',
      '◆ Scimitar +6 (1d6+2 slashing, forceful, sweep)',
      'Immunities: Death effects, disease, mental, poison, unconscious.',
    ],
    tags: ['Undead', 'Mindless', 'Level -1'],
    monsterTemplate: {
      name: 'Skeleton Guard',
      hpMax: 12,
      ac: 16,
      initMod: 4,
      sizeSquares: 1,
      color: '#475569',
    },
  },
  {
    id: 'mon-pf2e-graveknight',
    title: 'Graveknight Captain (PF2e)',
    system: 'pf2e',
    category: 'Monsters',
    sourceBook: 'Book of the Dead',
    bookId: 'rb-pf2e-botd',
    levelOrCr: 'Creature 10 · Undead Warrior',
    summary:
      'Armored undead warlord rejuvenating from cursed plate armor, unleashing 30-ft Devastating Blast and Sacrilegious Aura.',
    mechanics: [
      'AC 30 · HP 175 · Void Healing · Reactive Strike',
      'Devastating Blast (◆◆): 30-ft cone dealing 6d12 elemental damage (Basic Reflex DC 29).',
      'Rejuvenation: Rebuilds a new body inside its armor within 1d10 days unless destroyed properly.',
    ],
    tags: ['Undead', 'Boss', 'Level 10', 'Book of the Dead'],
    monsterTemplate: {
      name: 'Graveknight',
      hpMax: 175,
      ac: 30,
      initMod: 19,
      sizeSquares: 1,
      color: '#1e1b4b',
    },
  },
  {
    id: 'mon-pf1e-orc-warlord',
    title: 'Orc Berserker (PF1e)',
    system: 'pf1e',
    category: 'Monsters',
    sourceBook: 'PF1e Core Rulebook & Bestiary',
    bookId: 'rb-pf1e-crb',
    levelOrCr: 'CR 2 · Medium Humanoid',
    summary:
      'Ferocity allows fighting below 0 HP until reaching negative CON score; Falchion 18–20/×2 crit.',
    mechanics: [
      'AC 14 (Touch 11, FF 13) · HP 24 · Fort +5, Ref +1, Will +0',
      'Falchion +7 (2d4+6 / 18–20)',
      'Ferocity: Remains conscious and fighting at negative HP.',
    ],
    tags: ['Humanoid', 'Ferocity', 'CR 2'],
    monsterTemplate: {
      name: 'Orc Berserker',
      hpMax: 24,
      ac: 14,
      initMod: 1,
      sizeSquares: 1,
      color: '#9f1239',
    },
  },
];

function backgroundToCompendiumEntry(bg: BackgroundOption): CompendiumEntry {
  const formatSkill = (s: string) =>
    s
      .split('-')
      .map((w) => w[0].toUpperCase() + w.slice(1))
      .join(' ');
  const mechanics: string[] = [];
  if (bg.system === '5e-2024') {
    const abText =
      bg.abilityOptions.length === 6
        ? 'Any 3 Abilities (+2/+1 or +1/+1/+1)'
        : `${bg.abilityOptions.map((a) => a.toUpperCase()).join(', ')} (+2/+1 or +1/+1/+1)`;
    mechanics.push(`Ability Scores: ${abText}`);
  }
  if (bg.originFeat) {
    mechanics.push(`Origin Feat: ${bg.originFeat}`);
  }
  mechanics.push(`Skill Proficiencies: ${bg.trainedSkills.map(formatSkill).join(', ')}`);
  if (bg.toolProficiencies?.length) {
    mechanics.push(`Tool Proficiencies: ${bg.toolProficiencies.join(', ')}`);
  }
  if (bg.languagesGranted) {
    mechanics.push(`Languages: ${bg.languagesGranted}`);
  }
  if (bg.featureName) {
    mechanics.push(`Feature: ${bg.featureName}`);
  }
  if (bg.startingEquipment) {
    mechanics.push(`Equipment: ${bg.startingEquipment}`);
  }

  return {
    id: `comp-${bg.id}`,
    title: bg.name,
    system: bg.system,
    category: 'Backgrounds',
    sourceBook: bg.sourceBook,
    bookId: bg.bookId,
    levelOrCr:
      bg.system === '5e-2024'
        ? `Origin Background · ${bg.originFeat ?? 'Origin Feat'}`
        : `Background · ${bg.featureName ?? bg.originFeat ?? bg.sourceCode}`,
    summary: bg.summary,
    mechanics,
    tags: [
      bg.sourceCode,
      bg.system === '5e-2024' ? '2024 Origin' : '5e Background',
      ...(bg.originFeat ? [bg.originFeat] : []),
      ...bg.trainedSkills.map(formatSkill),
    ],
  };
}

const CLASS_BY_ID = new Map<string, ClassOption>(
  ALL_CLASS_OPTIONS.map((cls) => [cls.id, cls])
);

function classToCompendiumEntry(cls: ClassOption): CompendiumEntry {
  const casterText = cls.isFullCaster
    ? `Full Caster (${cls.castingAbility?.toUpperCase() ?? cls.keyAbility.toUpperCase()})`
    : cls.isHalfCaster
      ? `Half Caster (${cls.castingAbility?.toUpperCase() ?? cls.keyAbility.toUpperCase()})`
      : 'Martial / Non-Caster';
  const mechanics: string[] = [
    `Hit Die: d${cls.hitDie} · Key Ability: ${cls.keyAbility.toUpperCase()} · ${casterText}`,
    `Level-1 Class Skills: Pick ${cls.skillChoicesCount} · Armor: ${cls.armorSetup.label}`,
    ...(cls.system !== 'pf1e' ? [`Subclass Specialization: ${cls.subclassLabel}`] : []),
    ...cls.features.slice(0, 3).map((f) => `${f.name}: ${f.summary}`),
  ];

  return {
    id: `comp-cls-${cls.id}`,
    title: cls.name,
    system: cls.system,
    category: 'Classes',
    sourceBook: cls.sourceBook,
    bookId: cls.bookId,
    levelOrCr: `Class · d${cls.hitDie} · ${cls.sourceCode}`,
    summary: `${cls.name} (${cls.sourceBook}): ${cls.features[0]?.summary ?? `d${cls.hitDie} core class.`}`,
    mechanics,
    tags: [
      cls.sourceCode,
      'Class',
      ...(cls.system !== 'pf1e' ? [cls.subclassLabel] : []),
      `d${cls.hitDie}`,
      cls.keyAbility.toUpperCase(),
    ],
  };
}

function subclassToCompendiumEntry(sub: SubclassOption): CompendiumEntry {
  const parent = CLASS_BY_ID.get(sub.classId);
  const parentName = parent?.name.replace(/\s*\((2024|PF1e|PF2e)\)$/, '') ?? 'Class';
  const subLabel = parent?.subclassLabel ?? 'Subclass';
  const mechanics: string[] = [
    `Class: ${parent?.name ?? parentName} · ${subLabel} (Unlocks Level ${sub.unlockLevel})`,
    `Sourcebook: ${sub.sourceBook} (${sub.sourceCode})${sub.isLegacyCompat ? ' · 2024 Backward-Compatible Conversion' : ''}`,
    ...sub.features.map((f) => `${f.name}: ${f.summary}`),
  ];

  return {
    id: `comp-${sub.id}`,
    title: `${parentName}: ${sub.name}`,
    system: sub.system,
    category: 'Classes',
    sourceBook: sub.sourceBook,
    bookId: sub.bookId,
    levelOrCr: `${subLabel} · Lvl ${sub.unlockLevel} · ${sub.sourceCode}`,
    summary: sub.summary,
    mechanics,
    tags: [
      sub.sourceCode,
      parentName,
      subLabel,
      sub.isLegacyCompat ? '5e Compat' : 'Subclass',
    ],
  };
}

function deduplicateCompendiumEntries(entries: CompendiumEntry[]): CompendiumEntry[] {
  const seenIds = new Set<string>();
  const seenKey = new Set<string>();
  const result: CompendiumEntry[] = [];
  for (const entry of entries) {
    const normTitle = entry.title
      .toLowerCase()
      .replace(/\s*\((2024|2024 revised|pf1e|pf2e|5e|remaster)\)$/i, '')
      .trim();
    const compositeKey = `${entry.system}::${entry.category}::${normTitle}`;
    if (seenIds.has(entry.id) || seenKey.has(compositeKey)) continue;
    seenIds.add(entry.id);
    seenKey.add(compositeKey);
    result.push(entry);
  }
  return result;
}

export const COMPENDIUM_ENTRIES: CompendiumEntry[] = deduplicateCompendiumEntries([
  ...BASE_COMPENDIUM_ENTRIES,
  ...mapSpellsToCompendium(ALL_SPELLS_CATALOG),
  ...mapFeatsToCompendium(ALL_FEAT_OPTIONS, ALL_FIGHTING_STYLES, ALL_WEAPON_MASTERIES),
  ...mapRacesToCompendium(ALL_RACE_OPTIONS),
  ...BACKGROUNDS_5E_2024_NATIVE.map(backgroundToCompendiumEntry),
  ...BACKGROUNDS_5E_2014.map(backgroundToCompendiumEntry),
  ...BACKGROUNDS_PF1E.map(backgroundToCompendiumEntry),
  ...BACKGROUNDS_PF2E.map(backgroundToCompendiumEntry),
  ...ALL_CLASS_OPTIONS.map(classToCompendiumEntry),
  ...SUBCLASSES_5E_2024_NATIVE.map(subclassToCompendiumEntry),
  ...SUBCLASSES_5E_2024_COMPAT.map(subclassToCompendiumEntry),
  ...SUBCLASSES_5E_2014.map(subclassToCompendiumEntry),
  ...SUBCLASSES_PF2E.map(subclassToCompendiumEntry),
  ...mapEquipmentToCompendium(EQUIPMENT_CATALOG),
  ...mapMonstersToCompendium(MONSTER_CODEX),
  ...PF1E_CONDITION_COMPENDIUM_ENTRIES,
  ...PF2E_CONDITION_COMPENDIUM_ENTRIES,
  ...ALL_CONDITIONS_COMPENDIUM,
  ...ALL_CORE_RULES_COMPENDIUM,
]);

// Dynamically compute exact indexed entry counts for every book
export const OFFICIAL_RULEBOOKS: RulebookMetadata[] = RAW_OFFICIAL_RULEBOOKS.map(
  (book) => ({
    ...book,
    entryCount: COMPENDIUM_ENTRIES.filter((entry) => entry.bookId === book.id).length,
  })
);

export const EDITION_COMPARISONS: EditionComparisonItem[] = [
  {
    id: 'cmp-fireball',
    topic: 'Fireball Scaling & Save Resolution',
    category: 'Spellcasting',
    editions: {
      '5e-2014': {
        title: 'Slot-Level Upcasting',
        ruleSummary:
          'Deals 8d6 fire at 3rd level. Save is binary DEX save (full or half). Gains +1d6 per higher slot used.',
        keyFormula: '8d6 + 1d6/slot above 3rd · DC = 8 + PB + Mod',
      },
      '5e-2024': {
        title: 'Updated Wording & 1-Slot Limit',
        ruleSummary:
          'Still 8d6 fire (+1d6/slot above 3rd). Cannot be paired with another leveled spell slot on the same turn.',
        keyFormula: '8d6 + 1d6/slot above 3rd · Max 1 slot/turn',
      },
      pf1e: {
        title: 'Caster Level Auto-Scaling',
        ruleSummary:
          'Always consumes a 3rd-level slot, but damage automatically scales with Caster Level up to 10d6 without spending higher slots.',
        keyFormula: '1d6/CL (max 10d6) · DC = 13 + Mod',
      },
      pf2e: {
        title: 'Heightening & 4 Degrees of Success',
        ruleSummary:
          'Base 6d6 fire at Rank 3. Basic Reflex save yields 0×, 0.5×, 1×, or 2× damage on Crit Fail. Heightened (+1) adds +2d6!',
        keyFormula: '6d6 + 2d6/rank above 3rd · Basic Reflex',
      },
    },
  },
  {
    id: 'cmp-action-economy',
    topic: 'Turn Action Economy & Multi-Attacks',
    category: 'Combat Loop',
    editions: {
      '5e-2014': {
        title: 'Action + Bonus Action + Move + Reaction',
        ruleSummary:
          'Extra Attack grants multiple full-bonus attacks during Attack Action. Bonus Action requires specific feature.',
        keyFormula: '1 Action · 1 Bonus · 1 Reaction · Move',
      },
      '5e-2024': {
        title: 'Mastery-Enhanced Actions',
        ruleSummary:
          'Nick Weapon Mastery folds off-hand Light attack into the Attack Action. Equip/stow 1 weapon per attack.',
        keyFormula: 'Nick frees Bonus Action · 1 Slot/Turn rule',
      },
      pf1e: {
        title: 'Standard / Move / Swift / Full-Round',
        ruleSummary:
          'Moving more than a 5-ft step prevents a Full Attack. Full Attacks unlock iterative strikes at BAB -5/-10/-15.',
        keyFormula: 'Iterative BAB: +11 / +6 / +1',
      },
      pf2e: {
        title: 'Modular 3-Action Economy (◆ ◆ ◆)',
        ruleSummary:
          'Any combination of 3 actions + 1 reaction (↺). Every Strike beyond the first incurs Multiple Attack Penalty (MAP).',
        keyFormula: '3 Actions (◆ ◆ ◆) · MAP 0 / -5 / -10 (-4/-8 Agile)',
      },
    },
  },
  {
    id: 'cmp-exhaustion',
    topic: 'Exhaustion / Fatigue Conditions',
    category: 'Conditions',
    editions: {
      '5e-2014': {
        title: '6-Tier Escalating Table',
        ruleSummary:
          'Tier 1 gives Disadvantage on checks, Tier 2 halves speed, Tier 3 imposes Disadvantage on attacks & saves.',
        keyFormula: 'Discrete penalty table (1–6)',
      },
      '5e-2024': {
        title: 'Linear -2 Penalty Per Level',
        ruleSummary:
          'Replaces table with clean math: -2 to all D20 Tests and -5 ft Speed per Exhaustion level (death at 6).',
        keyFormula: '-2 × Level to D20 Tests · -5 ft × Level Speed',
      },
      pf1e: {
        title: 'Fatigued → Exhausted Binary',
        ruleSummary:
          'Fatigued gives -2 STR/DEX and no Run/Charge. Exhausted moves at half speed and imposes -6 STR/DEX.',
        keyFormula: 'Fatigued (-2 STR/DEX) · Exhausted (-6 STR/DEX)',
      },
      pf2e: {
        title: 'Fatigued & Doomed / Drained',
        ruleSummary:
          'Fatigued imposes -1 status penalty to AC and saving throws and prevents exploration activities.',
        keyFormula: 'Fatigued: -1 Status to AC & Saves',
      },
    },
  },
  {
    id: 'cmp-grid',
    topic: 'Diagonal Grid Movement',
    category: 'Tactical Map',
    editions: {
      '5e-2014': {
        title: 'Uniform 5-ft Diagonals (Default)',
        ruleSummary: 'Every square moved diagonally costs 5 feet (Chebyshev grid).',
        keyFormula: 'max(|dx|, |dy|) × 5 ft',
      },
      '5e-2024': {
        title: 'Uniform 5-ft Diagonals (Standard)',
        ruleSummary: 'Continues uniform 5-ft diagonal cost as standard grid rule.',
        keyFormula: 'max(|dx|, |dy|) × 5 ft',
      },
      pf1e: {
        title: '5-10-5 Alternating Diagonals',
        ruleSummary:
          'First diagonal costs 5 ft, second costs 10 ft, third costs 5 ft.',
        keyFormula: 'straights×5 + floor(diag×1.5)×5 ft',
      },
      pf2e: {
        title: '5-10-5 Alternating Diagonals',
        ruleSummary:
          'Every odd diagonal is 5 ft and every even diagonal is 10 ft for realistic Euclidean radii.',
        keyFormula: 'straights×5 + floor(diag×1.5)×5 ft',
      },
    },
  },
];
