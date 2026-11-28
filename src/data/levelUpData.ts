import type { AbilityKey, GameSystem, ProficiencyRank } from '../types/ttrpg.ts';
import { PF1E_CLASS_OPTIONS } from './pf1eClassesData.ts';
import {
  getPf2eProgressionProfile,
  PF2E_CLASS_OPTIONS,
  PF2E_CLASS_PROGRESSION_PROFILES,
} from './pf2eClassesData.ts';

const PF1E_CLASS_BY_ID = new Map(PF1E_CLASS_OPTIONS.map((c) => [c.id, c]));
const PF2E_CLASS_BY_ID = new Map(PF2E_CLASS_OPTIONS.map((c) => [c.id, c]));

export interface MulticlassPrereq {
  abilities: AbilityKey[];
  mode: 'and' | 'or';
  minScore: number; // e.g., 13 in 5e/5.5e, 14 (+2 mod) in PF2e
}

export interface MulticlassRuleSpec {
  classId: string;
  system: GameSystem;
  prereq?: MulticlassPrereq;
  prereqLabel: string;
  proficienciesGained: string[];
  grantsSkillChoice?: boolean;
  casterWeight: 'full' | 'half' | 'none';
  dedicationSummary?: string; // PF2e Multiclass Archetype Dedication
  notes: string;
}

export type LevelChoiceKind =
  | 'asi-feat'
  | 'subclass'
  | 'fighting-style'
  | 'weapon-mastery'
  | 'spells'
  | 'multiclass-skill'
  | 'pf2e-dedication'
  | 'languages';

export interface ClassLevelFeatureSpec {
  id: string;
  name: string;
  level: number;
  summary: string;
  choiceKind?: LevelChoiceKind;
  choiceCount?: number;
}

export {
  ALL_FEAT_OPTIONS as FEAT_OPTIONS,
  ALL_FIGHTING_STYLES as FIGHTING_STYLE_OPTIONS,
  ALL_WEAPON_MASTERIES as WEAPON_MASTERY_OPTIONS,
  type FeatOption,
  type SimpleChoiceOption,
} from './featsData.ts';

export const MULTICLASS_RULES: Record<string, MulticlassRuleSpec> = {
  // === D&D 5e (2014) ===
  '5e14-fighter': {
    classId: '5e14-fighter',
    system: '5e-2014',
    prereq: { abilities: ['str', 'dex'], mode: 'or', minScore: 13 },
    prereqLabel: 'STR 13 or DEX 13',
    proficienciesGained: ['Light armor', 'Medium armor', 'Shields', 'Simple weapons', 'Martial weapons'],
    casterWeight: 'none',
    notes: 'Gains Fighting Style and Second Wind at Fighter 1; does not gain Heavy Armor or starting Save proficiencies.',
  },
  '5e14-wizard': {
    classId: '5e14-wizard',
    system: '5e-2014',
    prereq: { abilities: ['int'], mode: 'and', minScore: 13 },
    prereqLabel: 'INT 13',
    proficienciesGained: ['Spellbook & Arcane Recovery'],
    casterWeight: 'full',
    notes: 'Full caster levels stack into combined 5e Multiclass Spell Slots. Prepares Wizard spells based on Wizard level.',
  },
  '5e14-cleric': {
    classId: '5e14-cleric',
    system: '5e-2014',
    prereq: { abilities: ['wis'], mode: 'and', minScore: 13 },
    prereqLabel: 'WIS 13',
    proficienciesGained: ['Light armor', 'Medium armor', 'Shields'],
    casterWeight: 'full',
    notes: 'Full caster levels stack into combined 5e Multiclass Spell Slots and unlocks a Divine Domain at Cleric 1.',
  },
  '5e14-rogue': {
    classId: '5e14-rogue',
    system: '5e-2014',
    prereq: { abilities: ['dex'], mode: 'and', minScore: 13 },
    prereqLabel: 'DEX 13',
    proficienciesGained: ['Light armor', "Thieves' Tools", '1 Skill from Rogue list'],
    grantsSkillChoice: true,
    casterWeight: 'none',
    notes: 'Grants Sneak Attack (1d6), Expertise, Thieves’ Cant, and 1 additional skill proficiency.',
  },
  '5e14-barbarian': {
    classId: '5e14-barbarian',
    system: '5e-2014',
    prereq: { abilities: ['str'], mode: 'and', minScore: 13 },
    prereqLabel: 'STR 13',
    proficienciesGained: ['Shields', 'Simple weapons', 'Martial weapons'],
    casterWeight: 'none',
    notes: 'Unlocks Rage (d12 Hit Die) and Unarmored Defense at Barbarian 1; chooses Primal Path at Level 3.',
  },
  '5e14-bard': {
    classId: '5e14-bard',
    system: '5e-2014',
    prereq: { abilities: ['cha'], mode: 'and', minScore: 13 },
    prereqLabel: 'CHA 13',
    proficienciesGained: ['Light armor', '1 Skill of choice', '1 Musical Instrument'],
    grantsSkillChoice: true,
    casterWeight: 'full',
    notes: 'Full caster stacking into combined spell slots plus Bardic Inspiration (d6) and 1 skill proficiency.',
  },
  '5e14-druid': {
    classId: '5e14-druid',
    system: '5e-2014',
    prereq: { abilities: ['wis'], mode: 'and', minScore: 13 },
    prereqLabel: 'WIS 13',
    proficienciesGained: ['Light armor', 'Medium armor (nonmetal)', 'Shields'],
    casterWeight: 'full',
    notes: 'Full caster stacking into combined spell slots, Druidic, and Wild Shape + Druid Circle at Level 2.',
  },
  '5e14-monk': {
    classId: '5e14-monk',
    system: '5e-2014',
    prereq: { abilities: ['dex', 'wis'], mode: 'and', minScore: 13 },
    prereqLabel: 'DEX 13 and WIS 13',
    proficienciesGained: ['Simple weapons', 'Shortswords'],
    casterWeight: 'none',
    notes: 'Grants Martial Arts (bonus action unarmed strike) and Unarmored Defense (10 + DEX + WIS).',
  },
  '5e14-paladin': {
    classId: '5e14-paladin',
    system: '5e-2014',
    prereq: { abilities: ['str', 'cha'], mode: 'and', minScore: 13 },
    prereqLabel: 'STR 13 and CHA 13',
    proficienciesGained: ['Light armor', 'Medium armor', 'Shields', 'Simple weapons', 'Martial weapons'],
    casterWeight: 'half',
    notes: 'Half-caster (adds floor(Paladin/2) to multiclass caster level) with Lay on Hands, Divine Smite at 2, and Sacred Oath at 3.',
  },
  '5e14-ranger': {
    classId: '5e14-ranger',
    system: '5e-2014',
    prereq: { abilities: ['dex', 'wis'], mode: 'and', minScore: 13 },
    prereqLabel: 'DEX 13 and WIS 13',
    proficienciesGained: ['Light armor', 'Medium armor', 'Shields', 'Simple & Martial weapons', '1 Ranger Skill'],
    grantsSkillChoice: true,
    casterWeight: 'half',
    notes: 'Half-caster with 1 extra Ranger skill, Deft Explorer / Favored Enemy, and Ranger Archetype at Level 3.',
  },
  '5e14-sorcerer': {
    classId: '5e14-sorcerer',
    system: '5e-2014',
    prereq: { abilities: ['cha'], mode: 'and', minScore: 13 },
    prereqLabel: 'CHA 13',
    proficienciesGained: ['Sorcerous Origin (Level 1)', 'Full Arcane Spellcasting'],
    casterWeight: 'full',
    notes: 'Full caster stacking into combined slots and unlocks your Sorcerous Origin immediately at Sorcerer Level 1.',
  },
  '5e14-warlock': {
    classId: '5e14-warlock',
    system: '5e-2014',
    prereq: { abilities: ['cha'], mode: 'and', minScore: 13 },
    prereqLabel: 'CHA 13',
    proficienciesGained: ['Light armor', 'Simple weapons', 'Otherworldly Patron (Level 1)'],
    casterWeight: 'none',
    notes: 'Pact Magic slots recharge on Short Rest independently of standard Spellcasting and unlock your Patron at Level 1.',
  },
  '5e14-artificer': {
    classId: '5e14-artificer',
    system: '5e-2014',
    prereq: { abilities: ['int'], mode: 'and', minScore: 13 },
    prereqLabel: 'INT 13',
    proficienciesGained: ['Light armor', 'Medium armor', 'Shields', "Thieves' Tools", "Tinker's Tools"],
    casterWeight: 'half',
    notes: 'TCoE half-caster rounding UP half levels for multiclass slots, with Magical Tinkering and Infusions at Level 2.',
  },

  // === D&D 5.5 (2024) ===
  '5e24-paladin': {
    classId: '5e24-paladin',
    system: '5e-2024',
    prereq: { abilities: ['str', 'cha'], mode: 'and', minScore: 13 },
    prereqLabel: 'STR 13 and CHA 13',
    proficienciesGained: ['Light armor', 'Medium armor', 'Shields', 'Martial weapons'],
    casterWeight: 'half',
    notes: '2024 Half-Caster rounds up half levels for Multiclass Spell Slots and grants Lay on Hands & Weapon Mastery.',
  },
  '5e24-fighter': {
    classId: '5e24-fighter',
    system: '5e-2024',
    prereq: { abilities: ['str', 'dex'], mode: 'or', minScore: 13 },
    prereqLabel: 'STR 13 or DEX 13',
    proficienciesGained: ['Light armor', 'Medium armor', 'Shields', 'Martial weapons'],
    casterWeight: 'none',
    notes: 'Grants Fighting Style Feat, Second Wind (2 uses), and 3 Weapon Masteries at Fighter 1.',
  },
  '5e24-wizard': {
    classId: '5e24-wizard',
    system: '5e-2024',
    prereq: { abilities: ['int'], mode: 'and', minScore: 13 },
    prereqLabel: 'INT 13',
    proficienciesGained: ['Spellbook & Ritual Adept'],
    casterWeight: 'full',
    notes: 'Stacks full caster levels into combined 2024 Multiclass Spell Slots and unlocks Arcane Recovery.',
  },
  '5e24-rogue': {
    classId: '5e24-rogue',
    system: '5e-2024',
    prereq: { abilities: ['dex'], mode: 'and', minScore: 13 },
    prereqLabel: 'DEX 13',
    proficienciesGained: ['Light armor', "Thieves' Tools", '1 Skill from Rogue list'],
    grantsSkillChoice: true,
    casterWeight: 'none',
    notes: 'Grants Sneak Attack (1d6), Expertise, 2 Weapon Masteries, and 1 Rogue skill proficiency.',
  },
  '5e24-barbarian': {
    classId: '5e24-barbarian',
    system: '5e-2024',
    prereq: { abilities: ['str'], mode: 'and', minScore: 13 },
    prereqLabel: 'STR 13',
    proficienciesGained: ['Shields', 'Martial weapons', '2 Weapon Masteries'],
    casterWeight: 'none',
    notes: 'Grants 2024 Rage (10-minute Bonus Action sustain), Unarmored Defense, and 2 Weapon Masteries.',
  },
  '5e24-bard': {
    classId: '5e24-bard',
    system: '5e-2024',
    prereq: { abilities: ['cha'], mode: 'and', minScore: 13 },
    prereqLabel: 'CHA 13',
    proficienciesGained: ['Light armor', '1 Skill of choice', '1 Musical Instrument'],
    grantsSkillChoice: true,
    casterWeight: 'full',
    notes: 'Full caster stacking into combined 2024 slots with 1-hour Bardic Inspiration and 1 skill choice.',
  },
  '5e24-cleric': {
    classId: '5e24-cleric',
    system: '5e-2024',
    prereq: { abilities: ['wis'], mode: 'and', minScore: 13 },
    prereqLabel: 'WIS 13',
    proficienciesGained: ['Light armor', 'Medium armor', 'Shields', 'Divine Order'],
    casterWeight: 'full',
    notes: 'Full caster with Divine Order (Protector or Thaumaturge) at Level 1 and Divine Domain at Level 3.',
  },
  '5e24-druid': {
    classId: '5e24-druid',
    system: '5e-2024',
    prereq: { abilities: ['wis'], mode: 'and', minScore: 13 },
    prereqLabel: 'WIS 13',
    proficienciesGained: ['Light armor', 'Shields', 'Primal Order'],
    casterWeight: 'full',
    notes: 'Full caster with Primal Order (Magician or Warden) at Level 1, Bonus Action Wild Shape at 2, and Druid Circle at 3.',
  },
  '5e24-monk': {
    classId: '5e24-monk',
    system: '5e-2024',
    prereq: { abilities: ['dex', 'wis'], mode: 'and', minScore: 13 },
    prereqLabel: 'DEX 13 and WIS 13',
    proficienciesGained: ['Simple weapons', 'Light Martial weapons'],
    casterWeight: 'none',
    notes: 'Grants 2024 Martial Arts (1d6 die, DEX Grapples/Shoves) and Unarmored Defense.',
  },
  '5e24-ranger': {
    classId: '5e24-ranger',
    system: '5e-2024',
    prereq: { abilities: ['dex', 'wis'], mode: 'and', minScore: 13 },
    prereqLabel: 'DEX 13 and WIS 13',
    proficienciesGained: ['Light armor', 'Medium armor', 'Shields', 'Martial weapons', '1 Ranger Skill'],
    grantsSkillChoice: true,
    casterWeight: 'half',
    notes: '2024 Half-Caster rounding up half levels for slots, with free Hunter’s Mark casts and 2 Weapon Masteries.',
  },
  '5e24-sorcerer': {
    classId: '5e24-sorcerer',
    system: '5e-2024',
    prereq: { abilities: ['cha'], mode: 'and', minScore: 13 },
    prereqLabel: 'CHA 13',
    proficienciesGained: ['Innate Sorcery (+1 Spell DC & Advantage)', 'Full Spellcasting'],
    casterWeight: 'full',
    notes: 'Full caster granting Innate Sorcery at Level 1, Metamagic at Level 2, and Sorcerer Subclass at Level 3.',
  },
  '5e24-warlock': {
    classId: '5e24-warlock',
    system: '5e-2024',
    prereq: { abilities: ['cha'], mode: 'and', minScore: 13 },
    prereqLabel: 'CHA 13',
    proficienciesGained: ['Light armor', '1 Eldritch Invocation (Pact of Blade/Tome/Chain)'],
    casterWeight: 'none',
    notes: '2024 Pact Magic plus an immediate Level 1 Eldritch Invocation; choose Warlock Patron at Level 3.',
  },
  '5e24-artificer': {
    classId: '5e24-artificer',
    system: '5e-2024',
    prereq: { abilities: ['int'], mode: 'and', minScore: 13 },
    prereqLabel: 'INT 13',
    proficienciesGained: ['Light armor', 'Medium armor', 'Shields', "Tinker's Tools"],
    casterWeight: 'half',
    notes: 'EFotA 2024 Half-Caster rounding up half levels with Tinker’s Magic, Replicate Magic Item at 2, and Specialist at 3.',
  },

  // === Pathfinder 1e (Complete 44-Class Open Multiclass Rules) ===
  ...Object.fromEntries(
    PF1E_CLASS_OPTIONS.map((cls): [string, MulticlassRuleSpec] => {
      const babText =
        cls.babProgression === 'full'
          ? '+1 Full BAB'
          : cls.babProgression === '3/4'
            ? '3/4 BAB (+0 at Lvl 1)'
            : '1/2 BAB (+0 at Lvl 1)';
      const saveNames = (cls.goodSavesPf1 ?? []).map((s) =>
        s === 'fort' ? '+2 Base Fortitude' : s === 'ref' ? '+2 Base Reflex' : '+2 Base Will'
      );
      const casterWeight: MulticlassRuleSpec['casterWeight'] = cls.isFullCaster
        ? 'full'
        : cls.isHalfCaster && !cls.spellUnlockLevel
          ? 'half'
          : 'none';
      const baseName = cls.name.replace(' (PF1e)', '');
      return [
        cls.id,
        {
          classId: cls.id,
          system: 'pf1e',
          prereqLabel:
            cls.id === 'pf1e-paladin'
              ? 'No Ability Prerequisite (Lawful Good · PF1e Open Multiclass)'
              : cls.id === 'pf1e-antipaladin'
                ? 'No Ability Prerequisite (Chaotic Evil · PF1e Open Multiclass)'
                : 'No Ability Prerequisite (PF1e Open Multiclass)',
          proficienciesGained: [
            cls.armorSetup.label,
            `${baseName} Class Skills`,
            ...cls.features.slice(0, 2).map((f) => f.name),
          ],
          casterWeight,
          notes: `Stacks ${babText}, ${saveNames.join(' & ') || 'Base Saves'}, d${cls.hitDie} Hit Die, and ${cls.skillChoicesCount} + INT skill ranks/level.`,
        },
      ];
    })
  ),

  // === Pathfinder 2e Remaster & Expansions (Complete 27-Class Archetype Dedications) ===
  ...Object.fromEntries(
    PF2E_CLASS_OPTIONS.map((cls): [string, MulticlassRuleSpec] => {
      const profile = PF2E_CLASS_PROGRESSION_PROFILES[cls.id];
      const ded = profile?.dedication;
      const baseName = cls.name.replace(' (PF2e)', '');
      return [
        cls.id,
        {
          classId: cls.id,
          system: 'pf2e',
          prereq: ded
            ? { abilities: ded.abilities, mode: ded.mode, minScore: 14 }
            : { abilities: [cls.keyAbility], mode: 'and', minScore: 14 },
          prereqLabel: ded
            ? `${ded.prereqLabel} (Archetype Dedication)`
            : `${cls.keyAbility.toUpperCase()} +2 (Archetype Dedication)`,
          proficienciesGained: ded?.proficienciesGained ?? [
            `Trained in ${baseName} core training`,
          ],
          grantsSkillChoice: ded?.grantsSkillChoice,
          casterWeight: ded?.casterWeight ?? (cls.isFullCaster || cls.isHalfCaster ? 'half' : 'none'),
          dedicationSummary:
            ded?.summary ??
            `${baseName} Dedication: Gain ${baseName} Multiclass Archetype training and unlock ${baseName} Archetype feats.`,
          notes:
            'PF2e multiclassing uses Archetype Dedication Feats instead of splitting class levels. Advances your primary class level and HP.',
        },
      ];
    })
  ),
};

// FIGHTING_STYLE_OPTIONS, WEAPON_MASTERY_OPTIONS, and FEAT_OPTIONS are re-exported from ./featsData above.

export const MULTICLASS_SKILL_OPTIONS: { id: string; name: string; ability: AbilityKey }[] = [
  { id: 'acrobatics', name: 'Acrobatics', ability: 'dex' },
  { id: 'athletics', name: 'Athletics', ability: 'str' },
  { id: 'stealth', name: 'Stealth', ability: 'dex' },
  { id: 'perception', name: 'Perception', ability: 'wis' },
  { id: 'sleight-of-hand', name: 'Sleight of Hand', ability: 'dex' },
  { id: 'deception', name: 'Deception', ability: 'cha' },
  { id: 'arcana', name: 'Arcana', ability: 'int' },
  { id: 'religion', name: 'Religion', ability: 'wis' },
];

const PF1E_MILESTONES: Record<string, Record<number, { name: string; summary: string; choiceKind?: LevelChoiceKind }[]>> = {
  barbarian: {
    2: [{ name: 'Rage Power & Uncanny Dodge', summary: 'Select a Barbarian Rage Power (every even level) and retain DEX to AC even when flat-footed.' }],
    3: [{ name: 'Trap Sense (+1)', summary: '+1 bonus on Reflex saves and dodge AC against traps (+1 every 3 levels).' }],
    4: [{ name: 'Rage Power', summary: 'Gain an additional Barbarian Rage Power.' }],
    5: [{ name: 'Improved Uncanny Dodge', summary: 'Cannot be flanked except by a Rogue at least 4 levels higher.' }],
    7: [{ name: 'Damage Reduction (1/—)', summary: 'Subtract 1 from physical weapon damage (+1 every 3 levels after 7th).' }],
  },
  'unchained-barbarian': {
    2: [{ name: 'Unchained Rage Power & Uncanny Dodge', summary: 'Select an Unchained Stance or Rage Power (every even level) and retain DEX to AC when flat-footed.' }],
    3: [{ name: 'Danger Sense (+1)', summary: '+1 on Reflex saves and AC against traps, plus +1 Perception to notice traps (+1 every 3 levels).' }],
    4: [{ name: 'Unchained Rage Power', summary: 'Gain an additional Unchained Rage Power.' }],
    5: [{ name: 'Improved Uncanny Dodge', summary: 'Cannot be flanked except by a Rogue at least 4 levels higher.' }],
    7: [{ name: 'Damage Reduction (1/—)', summary: 'Subtract 1 from physical weapon damage (+1 every 3 levels after 7th).' }],
  },
  bard: {
    2: [{ name: 'Versatile Performance & Well-Versed', summary: 'Substitute a Perform skill bonus for two associated skills; +4 save bonus vs sonic, language-dependent, and bardic performance effects.' }],
    3: [{ name: 'Inspire Competence (+2)', summary: 'Grant an ally within 30 ft a +2 competence bonus on skill checks (+1 per 4 levels).' }],
    5: [{ name: 'Lore Master (1/Day) & Inspire Courage (+2)', summary: 'Take 10 on any trained Knowledge check (or take 20 once/day); Inspire Courage scales to +2.' }],
    6: [{ name: 'Suggestion (Performance)', summary: 'Weave a Suggestion effect into Fascinate.' }],
  },
  cleric: {
    3: [{ name: 'Channel Energy (2d6)', summary: 'Channel Energy increases to 2d6 (+1d6 every odd Cleric level) and unlocks 2nd-level divine spells.' }],
    5: [{ name: 'Channel Energy (3d6)', summary: 'Channel Energy increases to 3d6 and unlocks 3rd-level divine spells.' }],
    7: [{ name: 'Channel Energy (4d6)', summary: 'Channel Energy increases to 4d6 and unlocks 4th-level divine spells.' }],
    8: [{ name: '8th-Level Domain Powers', summary: 'Unlock the second granted power from both of your chosen Cleric Domains.' }],
  },
  druid: {
    2: [{ name: 'Woodland Stride', summary: 'Move through natural thorns, briars, and overgrown areas at normal speed without penalty.' }],
    3: [{ name: 'Trackless Step', summary: 'Leave no trail in natural surroundings and cannot be tracked unless desired.' }],
    4: [{ name: 'Wild Shape (1/Day) & Resist Nature’s Lure', summary: 'Transform into Small or Medium animals as Beast Shape I (+4 saves vs fey spell-like abilities).' }],
    6: [{ name: 'Wild Shape (2/Day — Large/Tiny/Elemental)', summary: 'Wild Shape expands to Beast Shape II and Elemental Body I.' }],
    9: [{ name: 'Venom Immunity', summary: 'Gain complete immunity to all poisons.' }],
  },
  fighter: {
    2: [{ name: 'Bravery (+1 vs Fear) & Bonus Combat Feat', summary: '+1 Will save vs fear effects plus a Fighter Bonus Combat Feat.', choiceKind: 'asi-feat' }],
    3: [{ name: 'Armor Training 1', summary: 'Reduce Armor Check Penalty by 1, increase Max DEX bonus by +1, and move at full speed in medium armor.' }],
    4: [{ name: 'Fighter Bonus Combat Feat', summary: 'Select an additional Combat Feat at Fighter Level 4.', choiceKind: 'asi-feat' }],
    5: [{ name: 'Weapon Training 1 (+1)', summary: 'Select a Fighter Weapon Group for +1 attack and damage rolls (scales +1 every 4 levels).' }],
    6: [{ name: 'Fighter Bonus Combat Feat', summary: 'Select an additional Combat Feat at Fighter Level 6.', choiceKind: 'asi-feat' }],
    7: [{ name: 'Armor Training 2', summary: 'Move at full speed in heavy armor; cumulative -2 ACP and +2 Max DEX.' }],
    9: [{ name: 'Weapon Training 2 (+2 / +1)', summary: 'Primary weapon group rises to +2 attack/damage; add a second weapon group at +1.' }],
  },
  monk: {
    2: [{ name: 'Evasion & Monk Bonus Feat', summary: 'Take no damage on successful Reflex saves for half damage; gain a Level 2 Monk Bonus Feat.' }],
    3: [{ name: 'Fast Movement (+10 ft), Maneuver Training & Still Mind', summary: '+10 ft unarmored speed, use Monk level as BAB for CMB, and +2 Will saves vs enchantment.' }],
    4: [{ name: 'Ki Pool (Magic), Slow Fall 20 ft & Unarmed 1d8', summary: 'Gain 1/2 lvl + WIS Ki points (extra Flurry attack, +20 ft speed, or +4 dodge AC); unarmed strikes count as magic and deal 1d8.' }],
    5: [{ name: 'High Jump & Purity of Body', summary: 'Add Monk level to Acrobatics jumps and gain immunity to all diseases.' }],
    6: [{ name: 'Monk Bonus Feat & Fast Movement (+20 ft)', summary: 'Gain a 6th-level Monk Bonus Feat and +20 ft unarmored speed.' }],
  },
  'unchained-monk': {
    2: [{ name: 'Evasion & Monk Bonus Feat', summary: 'Take no damage on successful Reflex saves; gain an Unchained Monk Bonus Feat.' }],
    3: [{ name: 'Fast Movement (+10 ft) & Ki Pool', summary: '+10 ft unarmored speed and unlock Ki Pool (1/2 lvl + WIS) with magic unarmed strikes.' }],
    4: [{ name: 'Ki Power & Still Mind', summary: 'Select your first Ki Power (e.g., Barkskin, Qinggong Power, Sudden Speed) and gain +2 vs enchantment; unarmed die becomes 1d8.' }],
    5: [{ name: 'Style Strike (1/Round) & Purity of Body', summary: 'Select a Style Strike (e.g., Flying Kick, Elbow Smash, Defensive Spin) usable during Flurry of Blows.' }],
    6: [{ name: 'Ki Power & Monk Bonus Feat', summary: 'Gain an additional Ki Power, Bonus Feat, and +20 ft Fast Movement.' }],
  },
  paladin: {
    2: [{ name: 'Divine Grace & Lay on Hands', summary: 'Add CHA modifier to all saving throws; heal 1d6 per 2 levels (swift action on self, 1/2 lvl + CHA/day).' }],
    3: [{ name: 'Aura of Courage, Divine Health & Mercy', summary: 'Immune to fear (+4 morale to allies within 10 ft) and disease; Lay on Hands removes a chosen Mercy condition.' }],
    4: [{ name: 'Channel Positive Energy & Paladin Spellcasting', summary: 'Unlock 4-level CHA divine spellcasting and spend 2 uses of Lay on Hands to Channel Positive Energy.', choiceKind: 'spells' }],
    5: [{ name: 'Divine Bond (Weapon or Mount)', summary: 'Bond with your weapon (+1 enhancement/keen/flaming/holy) or summon a celestial warhorse mount.' }],
    6: [{ name: 'Mercy (6th-Level)', summary: 'Add a second Mercy condition removal (e.g., Dazed, Diseased, Staggered) to Lay on Hands.' }],
  },
  antipaladin: {
    2: [{ name: 'Unholy Resilience & Touch of Corruption', summary: 'Add CHA modifier to all saving throws; deal 1d6 negative energy per 2 levels (1/2 lvl + CHA/day).' }],
    3: [{ name: 'Aura of Cowardice, Plague Bringer & Cruelty', summary: 'Enemies within 10 ft take -4 saves vs fear and lose fear immunity; apply a Cruelty debuff with Touch of Corruption.' }],
    4: [{ name: 'Channel Negative Energy & Antipaladin Spellcasting', summary: 'Unlock 4-level CHA divine spellcasting and Channel Negative Energy.', choiceKind: 'spells' }],
    5: [{ name: 'Fiendish Boon (Weapon or Servant)', summary: 'Infuse a weapon with fiendish spirit or summon a fiendish servant.' }],
  },
  ranger: {
    2: [{ name: 'Combat Style Feat', summary: 'Gain a bonus Combat Style Feat (Archery, Two-Weapon, Two-Handed, etc.) ignoring prerequisites.' }],
    3: [{ name: 'Endurance & 1st Favored Terrain (+2)', summary: 'Gain Endurance bonus feat and +2 Initiative, Knowledge (Geography), Perception, Stealth, and Survival in chosen terrain.' }],
    4: [{ name: 'Hunter’s Bond & Ranger Spellcasting', summary: 'Unlock 4-level WIS divine spellcasting; bond with an Animal Companion or share half Favored Enemy bonus with companions.', choiceKind: 'spells' }],
    5: [{ name: '2nd Favored Enemy', summary: 'Add a second Favored Enemy (+2) and increase an existing Favored Enemy by +2.' }],
    6: [{ name: 'Combat Style Feat (6th-Level)', summary: 'Unlock advanced Combat Style feats (e.g., Manyshot or Improved Two-Weapon Fighting).' }],
  },
  rogue: {
    2: [{ name: 'Evasion & Rogue Talent', summary: 'Take zero damage on successful Reflex saves and choose your first Rogue Talent (every even level).' }],
    3: [{ name: 'Sneak Attack (+2d6) & Trap Sense (+1)', summary: 'Sneak Attack increases to +2d6; +1 Reflex and AC against traps.' }],
    4: [{ name: 'Rogue Talent & Uncanny Dodge', summary: 'Gain a Rogue Talent and retain DEX bonus to AC when flat-footed.' }],
    5: [{ name: 'Sneak Attack (+3d6)', summary: 'Sneak Attack increases to +3d6.' }],
    8: [{ name: 'Improved Uncanny Dodge & Rogue Talent', summary: 'Cannot be flanked except by a Rogue 4+ levels higher.' }],
  },
  'unchained-rogue': {
    2: [{ name: 'Evasion & Rogue Talent', summary: 'Take zero damage on successful Reflex saves and select an Unchained Rogue Talent.' }],
    3: [{ name: 'Finesse Training (DEX to Damage) & Sneak Attack (+2d6)', summary: 'Add DEX modifier instead of STR to damage with your chosen finesse weapon; Sneak Attack rises to +2d6; Danger Sense +1.' }],
    4: [{ name: 'Debilitating Injury, Uncanny Dodge & Rogue Talent', summary: 'Sneak Attack imposes Bewildered (-2/-4 AC), Disoriented (-2/-4 Attack), or Hampered (half speed) for 1 round.' }],
    5: [{ name: 'Rogue’s Edge (Skill Unlock) & Sneak Attack (+3d6)', summary: 'Unlock Unchained Skill Unlock benefits for one trained skill; Sneak Attack rises to +3d6.' }],
  },
  sorcerer: {
    3: [{ name: '3rd-Level Bloodline Power & Bloodline Spell', summary: 'Unlock your Bloodline’s 3rd-level power and automatically add your 1st-level Bloodline bonus spell.' }],
    5: [{ name: 'Bloodline Spell (2nd-Level)', summary: 'Automatically learn your Bloodline’s 2nd-level bonus spell.' }],
    7: [{ name: 'Bloodline Feat & 3rd-Level Bloodline Spell', summary: 'Gain a Bloodline Bonus Feat and unlock 3rd-level Bloodline spell.' }],
    9: [{ name: '9th-Level Bloodline Power', summary: 'Unlock your Bloodline’s iconic 9th-level power (e.g., Breath Weapon or New Arcana).' }],
  },
  wizard: {
    3: [{ name: '2nd-Level Wizard Spells', summary: 'Scribe two free 2nd-level spells into your spellbook and prepare 2nd-level arcane slots.' }],
    5: [{ name: 'Wizard Bonus Feat (Metamagic / Item Creation)', summary: 'Gain a bonus Metamagic, Item Creation, or Spell Mastery feat and unlock 3rd-level spells.' }],
    8: [{ name: '8th-Level Arcane School Power', summary: 'Unlock the second signature power of your chosen Arcane School.' }],
    10: [{ name: 'Wizard Bonus Feat (10th-Level)', summary: 'Gain a second Wizard Bonus Feat.' }],
  },
  alchemist: {
    2: [{ name: 'Discovery, Poison Resistance (+2) & Poison Use', summary: 'Select an Alchemist Discovery (every even level) such as Infusion, Precise Bombs, or Feral Mutagen; never self-poison.' }],
    3: [{ name: 'Bomb (2d6) & Swift Alchemy', summary: 'Bombs scale to 2d6 + INT; craft alchemical items in half the time.' }],
    4: [{ name: 'Discovery (4th-Level) & 2nd-Level Extracts', summary: 'Select a new Discovery and unlock 2nd-level Extracts.' }],
    5: [{ name: 'Bomb (3d6) & Poison Resistance (+4)', summary: 'Bombs scale to 3d6 + INT.' }],
    6: [{ name: 'Discovery & Swift Poisoning', summary: 'Apply poison as a move action and gain a 6th-level Discovery.' }],
  },
  cavalier: {
    2: [{ name: 'Order Ability (2nd-Level)', summary: 'Unlock the 2nd-level special ability of your Cavalier Order.' }],
    3: [{ name: 'Cavalier’s Charge', summary: 'Gain +4 bonus (instead of +2) on melee attacks during a mounted charge with no AC penalty.' }],
    4: [{ name: 'Expert Trainer & Challenge (2/Day)', summary: '+1/2 level bonus to Handle Animal to train mounts; Challenge increases to 2/day.' }],
    5: [{ name: 'Banner', summary: 'Allies within 60 ft who see your banner gain +2 morale vs fear and +1 morale on charge attack rolls.' }],
    6: [{ name: 'Cavalier Bonus Feat', summary: 'Gain a bonus Combat Feat (every 6 levels).' }],
  },
  inquisitor: {
    2: [{ name: 'Cunning Initiative, Detect Alignment & Track', summary: 'Add WIS modifier in addition to DEX to Initiative rolls; Detect Chaos/Evil/Good/Law at will; add 1/2 level to Survival tracking.' }],
    3: [{ name: 'Solo Tactics & Bonus Teamwork Feat', summary: 'Gain a Teamwork Feat (every 3 levels) and treat all allies as possessing it for your own positioning.' }],
    4: [{ name: 'Judgment (2/Day) & 2nd-Level Spells', summary: 'Use Judgment twice per day and unlock 2nd-level divine spells.' }],
    5: [{ name: 'Bane (Swift Action, Level Rounds/Day)', summary: 'Imbue your weapon with the Bane property (+2 enhancement and +2d6 damage) against any chosen creature type.' }],
  },
  oracle: {
    3: [{ name: '3rd-Level Revelation', summary: 'Select an additional Revelation from your Oracle Mystery.' }],
    4: [{ name: '2nd-Level Divine Spells & Mystery Spell', summary: 'Unlock 2nd-level spontaneous divine spells and automatically add your Mystery’s 2nd-level bonus spell.' }],
    5: [{ name: 'Oracle’s Curse Progression (5th-Level)', summary: 'Unlock the 5th-level supernatural upgrade of your Oracle’s Curse.' }],
    7: [{ name: '7th-Level Revelation', summary: 'Select a third Revelation from your Oracle Mystery.' }],
  },
  summoner: {
    2: [{ name: 'Bond Senses', summary: 'Share your Eidolon’s senses as a standard action for 1 round per Summoner level.' }],
    3: [{ name: 'Summon Monster II', summary: 'Spell-like ability upgrades to Summon Monster II (scales every odd level).' }],
    4: [{ name: 'Shield Ally & 2nd-Level Spells', summary: 'Gain +2 shield AC and +2 circumstance bonus on saves while adjacent to your Eidolon; unlock 2nd-level spells.' }],
    6: [{ name: 'Maker’s Call', summary: 'Teleport your Eidolon directly to your side as Dimension Door.' }],
  },
  'unchained-summoner': {
    2: [{ name: 'Bond Senses', summary: 'Share your Unchained Eidolon’s senses as a standard action.' }],
    3: [{ name: 'Summon Monster II', summary: 'Spell-like ability upgrades to Summon Monster II.' }],
    4: [{ name: 'Shield Ally & Subtype Evolution', summary: 'Gain +2 shield AC and +2 saves adjacent to Eidolon; Eidolon unlocks its 4th-level Subtype ability.' }],
    6: [{ name: 'Maker’s Call', summary: 'Teleport your Eidolon to your side as Dimension Door.' }],
  },
  witch: {
    2: [{ name: 'Witch Hex (2nd-Level)', summary: 'Select an additional Witch Hex (every even level).' }],
    4: [{ name: 'Witch Hex & Patron Spell (2nd-Level)', summary: 'Select a Witch Hex and automatically learn your Patron’s 2nd-level spell.' }],
    6: [{ name: 'Witch Hex & Patron Spell (3rd-Level)', summary: 'Select a Witch Hex and add your Patron’s 3rd-level spell.' }],
    10: [{ name: 'Major Hex Unlocked', summary: 'Begin selecting Major Hexes (e.g., Ice Tomb, Waxen Image, Retribution).' }],
  },
  magus: {
    2: [{ name: 'Spellstrike', summary: 'Deliver any touch-range Magus spell through your melee weapon attack using the weapon’s critical threat range (18–20 on a scimitar).' }],
    3: [{ name: 'Magus Arcana (3rd-Level)', summary: 'Select a Magus Arcana (every 3 levels) such as Arcane Accuracy, Empowered Magic, or Spell Blending.' }],
    4: [{ name: 'Spell Recall & 2nd-Level Spells', summary: 'Spend Arcane Pool points as a swift action to recall cast spells back into memory; unlock 2nd-level spells.' }],
    5: [{ name: 'Magus Bonus Feat & Arcane Pool (+2 / Weapon Qualities)', summary: 'Gain a Combat/Metamagic/Item Creation bonus feat; add Flaming, Frost, Shock, or Keen via Arcane Pool.' }],
    7: [{ name: 'Knowledge Pool & Medium Armor Casting', summary: 'Cast Magus spells in Medium Armor without arcane spell failure.' }],
  },
  gunslinger: {
    2: [{ name: 'Nimble (+1 Dodge AC)', summary: 'Gain +1 dodge bonus to AC in light or no armor (+1 every 4 levels after 2nd).' }],
    3: [{ name: '3rd-Level Deeds (Gunslinger Initiative, Pistol-Whip, Utility Shot)', summary: '+2 Initiative and Quick Draw with firearms while you have at least 1 Grit point.' }],
    4: [{ name: 'Gunslinger Bonus Feat', summary: 'Gain a bonus Combat or Grit Feat (every 4 levels).' }],
    5: [{ name: 'Gun Training 1 (DEX to Firearm Damage)', summary: 'Add your full DEX modifier to damage rolls with your chosen firearm type and eliminate misfire explosion upgrades.' }],
  },
  ninja: {
    2: [{ name: 'Ki Pool (1/2 Level + CHA) & Ninja Trick', summary: 'Unlock CHA-based Ki Pool (extra attack, +20 ft speed, +4 Stealth) and select a Ninja Trick (e.g., Vanishing Trick, Shadow Clone).' }],
    3: [{ name: 'No Trace (+1) & Sneak Attack (+2d6)', summary: 'Increase DC to track you by +1 and +1 Disguise/Stealth; Sneak Attack rises to +2d6.' }],
    4: [{ name: 'Uncanny Dodge & Ninja Trick', summary: 'Retain DEX to AC when flat-footed and select a second Ninja Trick.' }],
    5: [{ name: 'Sneak Attack (+3d6)', summary: 'Sneak Attack scales to +3d6.' }],
  },
  samurai: {
    2: [{ name: 'Order Ability (2nd-Level)', summary: 'Unlock the 2nd-level ability of your Samurai Order.' }],
    3: [{ name: 'Weapon Expertise', summary: 'Gain Quick Draw and +2 bonus confirming critical hits with Katana, Longbow, Naginata, or Wakizashi.' }],
    4: [{ name: 'Mounted Archer & Challenge (2/Day)', summary: 'Halve ranged attack penalties while riding at double speed or running.' }],
    5: [{ name: 'Banner', summary: 'Allies within 60 ft gain +2 morale vs fear and +1 morale on charge attack rolls.' }],
  },
  arcanist: {
    3: [{ name: 'Arcanist Exploit (3rd-Level)', summary: 'Select an additional Arcanist Exploit (every odd level) such as Dimensional Slide, Counterspell, or Potent Magic.' }],
    4: [{ name: '2nd-Level Arcane Spells', summary: 'Unlock 2nd-level hybrid prepared/spontaneous spellcasting.' }],
    5: [{ name: 'Arcanist Exploit (5th-Level)', summary: 'Select a third Arcanist Exploit.' }],
    11: [{ name: 'Greater Exploits Unlocked', summary: 'Begin selecting Greater Arcanist Exploits (e.g., Greater Metamagic Knowledge, Redirect Spell).' }],
  },
  bloodrager: {
    2: [{ name: 'Uncanny Dodge', summary: 'Retain DEX bonus to AC even when flat-footed or struck by an invisible attacker.' }],
    3: [{ name: 'Blood Sanctuary (+2 Saves vs Ally Spells)', summary: '+2 bonus on saving throws against spells cast by yourself or allies.' }],
    4: [{ name: 'Blood Casting, Eschew Materials & 4th-Level Bloodline Power', summary: 'Unlock 4-level CHA arcane spellcasting usable while Bloodraging and gain your 4th-level Bloodline Power.', choiceKind: 'spells' }],
    5: [{ name: 'Improved Uncanny Dodge', summary: 'Cannot be flanked except by a Rogue 4+ levels higher.' }],
    6: [{ name: 'Bloodline Feat', summary: 'Gain a Bloodline Bonus Feat (Levels 6, 9, 12, 15, 18).' }],
  },
  brawler: {
    2: [{ name: 'Brawler’s Flurry (TWF) & Bonus Combat Feat', summary: 'Make full attacks as Two-Weapon Fighting with unarmed strikes or Close/Monk weapons; gain a Bonus Combat Feat.' }],
    3: [{ name: 'Maneuver Training 1 (+1)', summary: 'Choose one combat maneuver (Trip, Grapple, Dirty Trick, etc.) for +1 CMB and CMD.' }],
    4: [{ name: 'AC Bonus (+1), Knockout (1/Day) & Unarmed 1d8', summary: 'Gain +1 dodge AC in light/no armor; declare a Knockout punch (Fort save or fall unconscious); unarmed damage rises to 1d8.' }],
    5: [{ name: 'Brawler’s Strike (Magic) & Close Weapon Mastery', summary: 'Unarmed strikes bypass DR/magic; Close weapons use scaling Brawler unarmed damage die.' }],
  },
  hunter: {
    2: [{ name: 'Precise Companion & Track', summary: 'Gain Outflank or Precise Shot as a bonus feat (shared with Animal Companion) and add 1/2 level to Survival tracking.' }],
    3: [{ name: 'Hunter Tactics & Bonus Teamwork Feat', summary: 'Automatically grant all of your Teamwork Feats to your Animal Companion (new Teamwork Feat every 3 levels).' }],
    4: [{ name: 'Improved Empathic Link & 2nd-Level Spells', summary: 'Communicate telepathically and see through your companion’s eyes; unlock 2nd-level spells.' }],
    5: [{ name: 'Woodland Stride', summary: 'Both you and your Animal Companion move through natural undergrowth unimpeded.' }],
  },
  investigator: {
    2: [{ name: 'Poison Lore & Poison Resistance (+2)', summary: 'Identify and neutralize poisons without risk of self-poisoning.' }],
    3: [{ name: 'Investigator Talent & Keen Recollection', summary: 'Select an Investigator Talent (every odd level) and make all Knowledge checks untrained.' }],
    4: [{ name: 'Studied Combat & Studied Strike (+1d6)', summary: 'Move action to add +1/2 Investigator level insight bonus to melee attack and damage rolls vs a target; end early for +1d6 Studied Strike.' }],
    5: [{ name: 'Investigator Talent (5th-Level)', summary: 'Select an Investigator Talent (e.g., Quick Study to activate Studied Combat as a swift action!).' }],
  },
  shaman: {
    2: [{ name: 'Shaman Hex (2nd-Level)', summary: 'Select a Shaman or Witch Hex (Levels 2, 4, 8, 10, 12, 16, 18, 20).' }],
    4: [{ name: 'Wandering Spirit & Shaman Hex', summary: 'Bond with a second flexible Spirit each morning that can be swapped daily!' }],
    6: [{ name: 'Wandering Hex', summary: 'Select a flexible Hex from your Wandering Spirit each morning.' }],
    8: [{ name: 'Greater Spirit Ability', summary: 'Unlock the 8th-level Greater Spirit ability of your primary Spirit.' }],
  },
  skald: {
    2: [{ name: 'Versatile Performance & Well-Versed', summary: 'Substitute Perform checks for paired skills and gain +4 saves vs sonic and performance effects.' }],
    3: [{ name: 'Rage Power (Shared via Inspired Rage)', summary: 'Select a Barbarian Rage Power (every 3 levels) automatically shared with every ally accepting your Inspired Rage!' }],
    4: [{ name: 'Uncanny Dodge & 2nd-Level Spells', summary: 'Retain DEX to AC when flat-footed; unlock 2nd-level arcane spells.' }],
    5: [{ name: 'Spell Kenning (1/Day)', summary: 'Full-round action to spontaneously cast ANY spell from the Bard, Cleric, or Sorcerer/Wizard spell lists!' }],
  },
  slayer: {
    2: [{ name: 'Slayer Talent (2nd-Level)', summary: 'Select a Slayer Talent (every even level, including Ranger Combat Style Feats and Rogue Talents).' }],
    3: [{ name: 'Sneak Attack (+1d6)', summary: 'Deal +1d6 precision damage (+1d6 every 3 levels) against flanked or flat-footed foes.' }],
    4: [{ name: 'Slayer Talent (4th-Level)', summary: 'Select a second Slayer Talent.' }],
    5: [{ name: 'Studied Target (+2, 2 Targets)', summary: 'Studied Target rises to +2 and can track two targets simultaneously.' }],
    6: [{ name: 'Sneak Attack (+2d6) & Slayer Talent', summary: 'Sneak Attack increases to +2d6 and select a third Slayer Talent.' }],
  },
  swashbuckler: {
    2: [{ name: 'Charmed Life (3/Day)', summary: 'Immediate action before rolling a save to add your CHA modifier to the saving throw.' }],
    3: [{ name: 'Nimble (+1 AC) & 3rd-Level Deeds (Precise Strike!)', summary: 'Add your full Swashbuckler level to damage rolls with light/one-handed piercing weapons while you have at least 1 Panache!' }],
    4: [{ name: 'Swashbuckler Bonus Feat', summary: 'Gain a bonus Combat Feat (every 4 levels).' }],
    5: [{ name: 'Swashbuckler Weapon Training (+1 & Improved Critical)', summary: '+1 attack/damage and doubled critical threat range (15–20 on a rapier!) with light/one-handed piercing weapons.' }],
  },
  warpriest: {
    2: [{ name: 'Fervor (1d6, 1/2 Level + WIS/Day)', summary: 'Swift action to heal yourself (or cast ANY Warpriest buff spell targeting yourself as a swift action without AoOs!).' }],
    3: [{ name: 'Warpriest Bonus Combat Feat', summary: 'Gain a bonus Combat Feat (every 3 levels) treating Warpriest level as Full BAB and Fighter level for prerequisites.' }],
    4: [{ name: 'Channel Energy & Sacred Weapon (+1)', summary: 'Spend 2 uses of Fervor to Channel Energy; swift action to add +1 enhancement (or weapon qualities) to Sacred Weapons.' }],
    5: [{ name: 'Sacred Weapon (1d8) & Fervor (2d6)', summary: 'Sacred Weapon base die scales to 1d8 and Fervor increases to 2d6.' }],
  },
  kineticist: {
    2: [{ name: 'Elemental Defense & Utility Wild Talent', summary: 'Unlock your element’s defensive Wild Talent (e.g., Force Ward, Flesh of Stone, Shroud of Water, Searing Flesh) plus a Utility Wild Talent.' }],
    3: [{ name: 'Elemental Overflow (+1/+2) & Infusion', summary: 'Accepting Burn grants +1 attack / +2 damage on Kinetic Blasts (scales every 3 levels); Blasts rise to 2d6; gain an Infusion.' }],
    5: [{ name: 'Infusion Specialization (1) & Metakinesis (Empower)', summary: 'Reduce Infusion Burn cost by 1; accept 1 Burn to Empower any Kinetic Blast (×1.5 damage).' }],
    7: [{ name: 'Expanded Element', summary: 'Attune to a second Element (or double down on your primary element) unlocking Composite Blasts!' }],
  },
  medium: {
    2: [{ name: 'Shared Séance', summary: 'Grant your spirit’s Séance Boon (+2 melee damage, +2 spell damage, etc.) to all allies who participate in your daily séance.' }],
    3: [{ name: 'Taboo', summary: 'Accept a spiritual Taboo for 2 free Spirit Surge uses per day without gaining Influence.' }],
    4: [{ name: 'Haunt Channeler & Medium Spellcasting', summary: 'Unlock 4-level CHA psychic spellcasting and sense/channel haunts.', choiceKind: 'spells' }],
    6: [{ name: 'Intermediate Spirit Power', summary: 'Unlock your channeled Spirit’s 6th-level Intermediate power.' }],
  },
  mesmerist: {
    2: [{ name: 'Towering Ego & Touch Treatment (Minor)', summary: 'Add CHA modifier to Will saves; remove Shaken, Dazed, Fascinated, or Fatigued with a touch.' }],
    3: [{ name: 'Bold Stare & Painful Stare (+1d6)', summary: 'Upgrade Hypnotic Stare with a Bold Stare (e.g., Psychic Inception to affect undead/constructs, Sapped Magic, Disorientation).' }],
    4: [{ name: 'Manifold Tricks (2) & 2nd-Level Psychic Spells', summary: 'Implant two active Mesmerist Tricks simultaneously; unlock 2nd-level psychic spells.' }],
    5: [{ name: 'Mental Potency (+1 HD)', summary: 'Affect higher-HD targets with mind-affecting enchantments and illusions.' }],
  },
  occultist: {
    2: [{ name: 'Magic Item Skill & Object Reading', summary: 'Add 1/2 Occultist level to Use Magic Device; read psychic history and identify magic items by touch.' }],
    3: [{ name: 'Focus Power (3rd-Level)', summary: 'Select an additional Focus Power from your Implement schools (every odd level).' }],
    4: [{ name: 'Shift Focus & 2nd-Level Psychic Spells', summary: 'Reallocate Mental Focus between implements during the day; unlock 2nd-level spells.' }],
    6: [{ name: '3rd Implement School', summary: 'Add a third school of magic (or Panoply) to your Implements.' }],
  },
  psychic: {
    2: [{ name: 'Detect Thoughts (SLA)', summary: 'Use Detect Thoughts as a spell-like ability (Psychic level rounds/day) and read surface thoughts.' }],
    3: [{ name: 'Phrenic Amplification (3rd-Level)', summary: 'Select an additional Phrenic Amplification (Levels 3, 7, 11, 15, 19).' }],
    4: [{ name: '2nd-Level Psychic Spells', summary: 'Unlock 2nd-level spontaneous INT psychic spells and your Discipline’s 2nd-level bonus spell.' }],
    5: [{ name: '5th-Level Discipline Power', summary: 'Unlock the 5th-level power of your Psychic Discipline.' }],
  },
  spiritualist: {
    2: [{ name: 'Bonded Senses', summary: 'Share your Phantom’s senses as a standard action.' }],
    3: [{ name: 'Bonded Manifestation', summary: 'Draw partial ectoplasmic/incorporeal power directly into your own body while your Phantom stays in your mind.' }],
    4: [{ name: 'Spiritual Interference & 2nd-Level Spells', summary: 'Gain +2 shield AC and +2 saves while adjacent to your manifested Phantom; unlock 2nd-level spells.' }],
    5: [{ name: 'Detect Undead (At Will)', summary: 'Cast Detect Undead at will as a spell-like ability.' }],
  },
  vigilante: {
    2: [{ name: 'Vigilante Talent (2nd-Level)', summary: 'Select a Vigilante Talent (every even level) such as Lethal Grace, Shield of Blades, or Up Close and Personal.' }],
    3: [{ name: 'Social Talent & Unshakable', summary: 'Select a Social Talent (every odd level); increase Intimidate DCs against you by your Vigilante level.' }],
    4: [{ name: 'Vigilante Talent (4th-Level)', summary: 'Select a second Vigilante Talent.' }],
    5: [{ name: 'Startling Appearance', summary: 'Foes unaware of you become flat-footed until the end of your next turn and take -4 attack rolls against you.' }],
  },
  shifter: {
    2: [{ name: 'Defensive Instinct (WIS to AC) & Track', summary: 'Add WIS modifier to AC when unarmored or wearing non-metal armor (half WIS in non-metal armor); track with Survival.' }],
    3: [{ name: 'Shifter Claws (Magic) & Woodland Stride', summary: 'Shifter Claws overcome DR/magic and move through natural undergrowth unimpeded.' }],
    4: [{ name: 'Wild Shape (Major Aspect Form)', summary: 'Transform into the Major Form of your chosen Shifter Aspect as Beast Shape II (Shifter level + WIS hours/day).' }],
    5: [{ name: 'Second Shifter Aspect', summary: 'Attune to a second animal Aspect.' }],
  },
};

function getPf1eClassProgressionFeatures(
  classId: string,
  classLevel: number,
  options?: { isMulticlassFirstLevel?: boolean; subclassUnlockLevel?: number }
): ClassLevelFeatureSpec[] {
  const features: ClassLevelFeatureSpec[] = [];
  const clsKey = classId.replace(/^pf1e-/, '');
  const clsOpt = PF1E_CLASS_BY_ID.get(classId);
  const baseName = clsOpt ? clsOpt.name.replace(' (PF1e)', '') : clsKey;

  if (classLevel === 1) {
    if (options?.isMulticlassFirstLevel) {
      const rule = MULTICLASS_RULES[classId];
      features.push({
        id: `${classId}-mc-prof`,
        name: 'PF1e Multiclass Proficiencies Gained',
        level: 1,
        summary: rule?.proficienciesGained.join(' · ') ?? 'PF1e multiclass training applied.',
      });
    } else if (clsOpt) {
      clsOpt.features.forEach((f, idx) => {
        features.push({
          id: `${classId}-lvl1-${idx}`,
          name: f.name,
          level: 1,
          summary: f.summary,
        });
      });
    }

    if (clsKey === 'fighter') {
      features.push({
        id: `${classId}-bonus-feat-1`,
        name: 'Fighter Bonus Combat Feat (Lvl 1)',
        level: 1,
        summary: 'Select a bonus Combat Feat at Fighter Level 1.',
        choiceKind: 'asi-feat',
        choiceCount: 1,
      });
    }

    if (clsOpt && (clsOpt.isFullCaster || (clsOpt.isHalfCaster && !clsOpt.spellUnlockLevel))) {
      features.push({
        id: `${classId}-spellcasting-1`,
        name:
          clsKey === 'alchemist' || clsKey === 'investigator'
            ? 'Alchemy & Level 1 Extracts'
            : clsKey === 'magus'
              ? 'Magus Arcane Spellcasting'
              : `${baseName} Spellcasting`,
        level: 1,
        summary: `Prepare or spontaneously cast Level 1 ${baseName} spells using ${(clsOpt.castingAbility ?? clsOpt.keyAbility).toUpperCase()}.`,
        choiceKind: 'spells',
        choiceCount: 2,
      });
    }

    return features;
  }

  // Level 2+ PF1e Class-Specific Milestones
  const classTable = PF1E_MILESTONES[clsKey];
  const levelEntries = classTable?.[classLevel] ?? [];
  for (let i = 0; i < levelEntries.length; i++) {
    const entry = levelEntries[i];
    features.push({
      id: `${classId}-pf1-${classLevel}-${i}`,
      name: entry.name,
      level: classLevel,
      summary: entry.summary,
      choiceKind: entry.choiceKind,
      choiceCount: entry.choiceKind ? 1 : undefined,
    });
  }

  // PF1e Iterative Attack Milestone Note (Full BAB at Lvl 6, 11, 16; 3/4 BAB at Lvl 8, 15)
  if (
    (clsOpt?.babProgression === 'full' && (classLevel === 6 || classLevel === 11 || classLevel === 16)) ||
    (clsOpt?.babProgression === '3/4' && (classLevel === 8 || classLevel === 15))
  ) {
    const bab =
      clsOpt.babProgression === 'full' ? classLevel : Math.floor(classLevel * 0.75);
    const iter =
      bab >= 16
        ? `+${bab}/+${bab - 5}/+${bab - 10}/+${bab - 15}`
        : bab >= 11
          ? `+${bab}/+${bab - 5}/+${bab - 10}`
          : `+${bab}/+${bab - 5}`;
    features.push({
      id: `${classId}-iter-bab-${classLevel}`,
      name: `Iterative Attack Unlocked (BAB ${iter})`,
      level: classLevel,
      summary: `Base Attack Bonus reaches +${bab}, unlocking an additional attack during a Full-Attack Action (${iter}).`,
    });
  }

  // PF1e Odd-Level Character Feats & Every-4th-Level +1 Ability Score Increase
  if (classLevel % 2 === 1) {
    features.push({
      id: `${classId}-pf1-feat-${classLevel}`,
      name: `Level ${classLevel} Character Feat`,
      level: classLevel,
      summary: 'Select a new Pathfinder 1e Feat (Combat, General, Metamagic, or Teamwork) at every odd character level.',
      choiceKind: 'asi-feat',
      choiceCount: 1,
    });
  }
  if (classLevel % 4 === 0) {
    features.push({
      id: `${classId}-pf1-asi-${classLevel}`,
      name: `Level ${classLevel} Ability Score Increase (+1)`,
      level: classLevel,
      summary: 'Permanently increase any one ability score by +1 (PF1e grants +1 at levels 4, 8, 12, 16, and 20).',
      choiceKind: 'asi-feat',
      choiceCount: 1,
    });
  }

  // PF1e Spellcasting Advancement (respects spellUnlockLevel = 4 for Paladin/Ranger/Bloodrager/Antipaladin/Medium)
  const hasSpellsAtLevel =
    clsOpt &&
    (clsOpt.isFullCaster ||
      (clsOpt.isHalfCaster && classLevel >= (clsOpt.spellUnlockLevel ?? 1)));
  if (hasSpellsAtLevel && !features.some((f) => f.choiceKind === 'spells')) {
    features.push({
      id: `${classId}-pf1-spells-${classLevel}`,
      name:
        clsKey === 'alchemist' || clsKey === 'investigator'
          ? 'New Formulae & Extract Slots'
          : 'PF1e Spellcasting Advancement',
      level: classLevel,
      summary: `Gain higher Caster Level (${classLevel}) and new ${baseName} spells known or prepared.`,
      choiceKind: 'spells',
      choiceCount: 1,
    });
  }

  // Generic PF1e advancement note if a higher level has no specific milestone entry above
  if (features.length === 0) {
    features.push({
      id: `${classId}-pf1-adv-${classLevel}`,
      name: `${baseName} Advancement (Level ${classLevel})`,
      level: classLevel,
      summary: `Advance Hit Dice (d${clsOpt?.hitDie ?? 8}), Base Attack Bonus, Base Saves, and ${clsOpt?.skillChoicesCount ?? 2} + INT skill ranks.`,
    });
  }

  return features;
}

const PF2E_RANK_LABEL: Record<ProficiencyRank, string> = {
  untrained: 'Untrained',
  trained: 'Trained (+2 + Lvl)',
  expert: 'Expert (+4 + Lvl)',
  master: 'Master (+6 + Lvl)',
  legendary: 'Legendary (+8 + Lvl)',
};

function getPf2eClassProgressionFeatures(
  classId: string,
  classLevel: number,
  options?: { isMulticlassFirstLevel?: boolean; subclassUnlockLevel?: number }
): ClassLevelFeatureSpec[] {
  const features: ClassLevelFeatureSpec[] = [];
  const clsOpt = PF2E_CLASS_BY_ID.get(classId);
  const profile = getPf2eProgressionProfile(classId);
  const clsKey = classId.replace(/^pf2e-/, '');
  const titleName = clsOpt
    ? clsOpt.name.replace(' (PF2e)', '')
    : clsKey[0].toUpperCase() + clsKey.slice(1);
  const isSlotCaster =
    profile.spellcastingMode === 'full-3' ||
    profile.spellcastingMode === 'full-4' ||
    profile.spellcastingMode === 'psychic-2' ||
    profile.spellcastingMode === 'bounded';

  // PF2e Multiclass Archetype Dedication flow
  if (options?.isMulticlassFirstLevel) {
    const rule = MULTICLASS_RULES[classId];
    features.push({
      id: `${classId}-dedication`,
      name: `${titleName} Dedication (Multiclass Archetype)`,
      level: classLevel,
      summary:
        rule?.dedicationSummary ??
        'Gain multiclass archetype dedication proficiencies and unlock archetype feats.',
      choiceKind: rule?.grantsSkillChoice ? 'multiclass-skill' : 'pf2e-dedication',
      choiceCount: 1,
    });
    if (isSlotCaster || profile.dedication.casterWeight === 'half') {
      features.push({
        id: `${classId}-dedication-spells`,
        name: 'Archetype Cantrips & Spellcasting',
        level: classLevel,
        summary: 'Select cantrips or archetype spells granted by your multiclass dedication.',
        choiceKind: 'spells',
        choiceCount: 2,
      });
    }
    return features;
  }

  if (classLevel === 1) {
    features.push({
      id: `${classId}-core-pf2`,
      name: `Core ${titleName} Proficiencies (TEML)`,
      level: 1,
      summary: `Apply PF2e Remaster Key Ability Boost (+2 ${clsOpt?.keyAbility.toUpperCase() ?? 'KEY'}), Ancestry + ${clsOpt?.hitDie ?? 8} Class HP, and starting TEML weapon/armor/save proficiencies.`,
    });
    if (clsOpt) {
      clsOpt.features.forEach((f, idx) => {
        features.push({
          id: `${classId}-pf2-l1-${idx}`,
          name: f.name,
          level: 1,
          summary: f.summary,
        });
      });
    }
    if (isSlotCaster) {
      features.push({
        id: `${classId}-pf2-casting`,
        name:
          profile.spellcastingMode === 'bounded'
            ? `${titleName} Bounded Rank 1 Spellcasting`
            : `${titleName} Rank 1 Spellcasting`,
        level: 1,
        summary: `Cast Rank 1 spells and auto-heightening Cantrips using ${(clsOpt?.castingAbility ?? clsOpt?.keyAbility ?? 'int').toUpperCase()}.`,
        choiceKind: 'spells',
        choiceCount: 2,
      });
    }
    return features;
  }

  // PF2e Level 2+ Standard Feats & Skill Increases
  if (classLevel % 2 === 0) {
    features.push({
      id: `${classId}-pf2-class-feat-${classLevel}`,
      name: `Level ${classLevel} Class Feat & Skill Feat`,
      level: classLevel,
      summary:
        profile.skillIncreasesEveryLevel
          ? 'Select a PF2e Class Feat, a Skill Feat, and an extra Skill Increase (Rogue/Investigator every-level cadence).'
          : 'Select a PF2e Class Feat and a Skill Feat unlocked at every even level.',
      choiceKind: 'asi-feat',
      choiceCount: 1,
    });
  } else if (profile.skillIncreasesEveryLevel && classLevel >= 3) {
    features.push({
      id: `${classId}-pf2-skill-inc-${classLevel}`,
      name: `Level ${classLevel} Skill Increase & Skill Feat`,
      level: classLevel,
      summary: `${titleName} gains a Skill Increase (Trained → Expert → Master → Legendary) and bonus Skill Feat at every level.`,
    });
  } else if (classLevel % 2 === 1 && classLevel >= 3 && classLevel !== 3 && classLevel !== 7 && classLevel !== 11 && classLevel !== 15 && classLevel !== 19) {
    features.push({
      id: `${classId}-pf2-skill-inc-${classLevel}`,
      name: `Level ${classLevel} Skill Increase`,
      level: classLevel,
      summary: 'Upgrade one skill proficiency rank (Trained → Expert at L3+, Master at L7+, Legendary at L15+).',
    });
  }

  if (classLevel === 3 || classLevel === 7 || classLevel === 11 || classLevel === 15 || classLevel === 19) {
    features.push({
      id: `${classId}-pf2-general-${classLevel}`,
      name: `Level ${classLevel} General Feat & Skill Increase`,
      level: classLevel,
      summary: 'Select a General Feat and upgrade one skill proficiency rank (Trained → Expert → Master → Legendary).',
      choiceKind: 'asi-feat',
      choiceCount: 1,
    });
  }

  if (classLevel % 5 === 0) {
    features.push({
      id: `${classId}-pf2-boosts-${classLevel}`,
      name: `Level ${classLevel} Ability Boosts (4 Stats) & Ancestry Feat`,
      level: classLevel,
      summary: 'Apply four distinct Ability Boosts (+2 each, or +1 if 18+) and select a new Ancestry Feat.',
      choiceKind: 'asi-feat',
      choiceCount: 1,
    });
  }

  // Exact TEML Proficiency Upgrades driven by PF2E_CLASS_PROGRESSION_PROFILES
  const weaponUpgrade = profile.weapon[classLevel];
  if (weaponUpgrade) {
    const isFighterMaster = clsKey === 'fighter' && weaponUpgrade === 'master';
    features.push({
      id: `${classId}-pf2-weapon-rank-${classLevel}`,
      name: isFighterMaster
        ? 'Fighter Weapon Mastery (Master)'
        : `${titleName} Weapon Proficiency (${weaponUpgrade[0].toUpperCase() + weaponUpgrade.slice(1)})`,
      level: classLevel,
      summary: `Weapon proficiency automatically advances to ${PF2E_RANK_LABEL[weaponUpgrade]} and unlocks Critical Specialization effects where applicable.`,
    });
  }

  const armorUpgrade = profile.armor[classLevel];
  if (armorUpgrade) {
    features.push({
      id: `${classId}-pf2-armor-rank-${classLevel}`,
      name: `Armor Proficiency (${armorUpgrade[0].toUpperCase() + armorUpgrade.slice(1)})`,
      level: classLevel,
      summary: `Defensive armor proficiency upgrades to ${PF2E_RANK_LABEL[armorUpgrade]}.`,
    });
  }

  const saveUpgrades: string[] = [];
  if (profile.saves.fort[classLevel]) {
    saveUpgrades.push(`Fortitude → ${PF2E_RANK_LABEL[profile.saves.fort[classLevel]!]}`);
  }
  if (profile.saves.ref[classLevel]) {
    saveUpgrades.push(`Reflex → ${PF2E_RANK_LABEL[profile.saves.ref[classLevel]!]}`);
  }
  if (profile.saves.will[classLevel]) {
    saveUpgrades.push(`Will → ${PF2E_RANK_LABEL[profile.saves.will[classLevel]!]}`);
  }
  if (saveUpgrades.length > 0) {
    features.push({
      id: `${classId}-pf2-save-rank-${classLevel}`,
      name: `Saving Throw Upgrade (${saveUpgrades.map((s) => s.split(' ')[0]).join(' & ')})`,
      level: classLevel,
      summary: `Saving throw proficiency increases: ${saveUpgrades.join(' · ')}.`,
    });
  }

  const percUpgrade = profile.perception[classLevel];
  if (percUpgrade) {
    features.push({
      id: `${classId}-pf2-perc-rank-${classLevel}`,
      name: `Perception Expertise (${percUpgrade[0].toUpperCase() + percUpgrade.slice(1)})`,
      level: classLevel,
      summary: `Perception and Initiative proficiency advances to ${PF2E_RANK_LABEL[percUpgrade]}.`,
    });
  }

  const castingUpgrade = profile.casting[classLevel];
  if (castingUpgrade && (isSlotCaster || profile.spellcastingMode === 'focus-only')) {
    features.push({
      id: `${classId}-pf2-cast-rank-${classLevel}`,
      name: `Spellcasting Proficiency (${castingUpgrade[0].toUpperCase() + castingUpgrade.slice(1)})`,
      level: classLevel,
      summary: `Spell Attack rolls and Spell DCs advance to ${PF2E_RANK_LABEL[castingUpgrade]}.`,
    });
  }

  const classDcUpgrade = profile.classDc[classLevel];
  if (classDcUpgrade) {
    features.push({
      id: `${classId}-pf2-classdc-rank-${classLevel}`,
      name: `Class DC Proficiency (${classDcUpgrade[0].toUpperCase() + classDcUpgrade.slice(1)})`,
      level: classLevel,
      summary: `${titleName} Class DC advances to ${PF2E_RANK_LABEL[classDcUpgrade]}.`,
    });
  }

  // PF2e Weapon Specialization (L7 for martials, L13 for casters) & Greater Weapon Specialization (L15 martials)
  const isMartialWeaponScaler = Boolean(profile.weapon[5]);
  if (isMartialWeaponScaler && classLevel === 7) {
    features.push({
      id: `${classId}-pf2-wspec-7`,
      name: 'Weapon Specialization',
      level: 7,
      summary: 'Deal +2 bonus damage with Expert weapons (+3 Master, +4 Legendary).',
    });
  } else if (isMartialWeaponScaler && classLevel === 15) {
    features.push({
      id: `${classId}-pf2-gwspec-15`,
      name: 'Greater Weapon Specialization',
      level: 15,
      summary: 'Weapon Specialization bonus damage doubles to +4 Expert, +6 Master, and +8 Legendary.',
    });
  }

  // Spell Rank unlocks at odd levels 3–19 (capped at Rank 9 for bounded casters at L17, Rank 10 for full casters at L19)
  if (isSlotCaster && classLevel % 2 === 1 && classLevel >= 3) {
    const rank = Math.min(10, Math.ceil(classLevel / 2));
    if (profile.spellcastingMode !== 'bounded' || rank <= 9) {
      features.push({
        id: `${classId}-pf2-spell-rank-${classLevel}`,
        name: `Rank ${rank} Spell Slots Unlocked`,
        level: classLevel,
        summary: `Unlock Rank ${rank} spells and automatically heighten your cantrips and focus spells to Rank ${rank}.`,
        choiceKind: 'spells',
        choiceCount: 1,
      });
    }
  }

  return features;
}

interface Dnd5eMilestoneSpec {
  name: string;
  summary: string;
  choiceKind?: LevelChoiceKind;
  choiceCount?: number;
}

const DND5E_2014_CLASS_MILESTONES: Record<string, Record<number, Dnd5eMilestoneSpec[]>> = {
  barbarian: {
    1: [
      { name: 'Rage', summary: 'Enter primal fury as a Bonus Action for bonus melee damage (+2/+3/+4), Advantage on STR checks/saves, and resistance to bludgeoning, piercing, and slashing damage.' },
      { name: 'Unarmored Defense (Barbarian)', summary: 'While not wearing armor, your Armor Class equals 10 + DEX modifier + CON modifier (you may still use a shield).' },
    ],
    2: [
      { name: 'Reckless Attack', summary: 'Gain Advantage on melee STR weapon attack rolls this turn; attack rolls against you have Advantage until your next turn.' },
      { name: 'Danger Sense', summary: 'Advantage on DEX saving throws against effects you can see, such as traps and spells.' },
    ],
    5: [
      { name: 'Extra Attack', summary: 'Attack twice, instead of once, whenever you take the Attack action on your turn.' },
      { name: 'Fast Movement', summary: 'Your walking speed increases by +10 feet while you are not wearing heavy armor.' },
    ],
    6: [{ name: 'Primal Path Feature', summary: 'Unlock your 6th-level Primal Path specialization feature (Rage count increases to 4/long rest).' }],
    7: [{ name: 'Feral Instinct', summary: 'Advantage on Initiative rolls; act normally on turn 1 when surprised if you enter Rage.' }],
    9: [{ name: 'Brutal Critical (1 die)', summary: 'Roll one additional weapon damage die when determining extra damage for a critical hit (Rage damage rises to +3).' }],
    10: [{ name: 'Primal Path Feature', summary: 'Unlock your 10th-level Primal Path specialization feature.' }],
    11: [{ name: 'Relentless Rage', summary: 'If you drop to 0 HP while raging, make a DC 10 CON save to drop to 1 HP instead.' }],
    13: [{ name: 'Brutal Critical (2 dice)', summary: 'Roll two additional weapon damage dice when scoring a critical hit with a melee attack.' }],
    14: [{ name: 'Primal Path Feature', summary: 'Unlock your 14th-level Primal Path capstone specialization feature.' }],
    15: [{ name: 'Persistent Rage', summary: 'Your Rage ends early only if you fall unconscious or choose to end it.' }],
    17: [{ name: 'Brutal Critical (3 dice)', summary: 'Roll three additional weapon damage dice on melee critical hits (Rage damage rises to +4).' }],
    18: [{ name: 'Indomitable Might', summary: 'If your total for a Strength check is less than your Strength score, use your Strength score instead.' }],
    20: [{ name: 'Primal Champion', summary: 'Your Strength and Constitution scores increase by +4, and your maximum for those scores becomes 24. Unlimited Rages.' }],
  },
  bard: {
    1: [
      { name: 'Bardic Inspiration (d6)', summary: 'Bonus Action to grant an ally within 60 ft a d6 Inspiration die (CHA mod uses per Long Rest).' },
    ],
    2: [
      { name: 'Jack of All Trades', summary: 'Add half your Proficiency Bonus (rounded down) to any ability check you make that does not already include your Proficiency Bonus, including Initiative.' },
      { name: 'Song of Rest (d6)', summary: 'Allies spending Hit Dice during a Short Rest regain an extra 1d6 HP (scales to d8/d10/d12).' },
    ],
    3: [
      { name: 'Expertise (2 Skills)', summary: 'Double your Proficiency Bonus for two skill proficiencies of your choice.' },
    ],
    5: [
      { name: 'Font of Inspiration', summary: 'Regain all expended uses of Bardic Inspiration on a Short or Long Rest (die improves to d8).' },
    ],
    6: [
      { name: 'Countercharm & Bard College Feature', summary: 'Perform to grant allies within 30 ft Advantage vs frightened/charmed, plus unlock your 6th-level College feature.' },
    ],
    7: [{ name: '4th-Level Spellcasting', summary: 'Unlock 4th-level Bard spells and expanded repertoire.' }],
    9: [{ name: 'Song of Rest (d8) & 5th-Level Spells', summary: 'Song of Rest improves to 1d8; unlock 5th-level Bard spells.' }],
    10: [
      { name: 'Magical Secrets (2 Spells) & Expertise', summary: 'Learn two spells of your choice from any class list, gain Expertise in two more skills, and Bardic Inspiration becomes d10.' },
    ],
    11: [{ name: '6th-Level Spellcasting', summary: 'Unlock 6th-level Bard spells.' }],
    13: [{ name: 'Song of Rest (d10) & 7th-Level Spells', summary: 'Song of Rest improves to 1d10; unlock 7th-level Bard spells.' }],
    14: [{ name: 'Magical Secrets & College Capstone', summary: 'Learn two more spells from any class list and unlock your 14th-level Bard College feature.' }],
    15: [{ name: 'Bardic Inspiration (d12) & 8th-Level Spells', summary: 'Bardic Inspiration die improves to d12; unlock 8th-level Bard spells.' }],
    17: [{ name: 'Song of Rest (d12) & 9th-Level Spells', summary: 'Song of Rest improves to 1d12; unlock 9th-level Bard spells.' }],
    18: [{ name: 'Magical Secrets (2 Spells)', summary: 'Learn two additional spells of up to 9th level from any class list.' }],
    20: [{ name: 'Superior Inspiration', summary: 'When you roll Initiative and have no uses of Bardic Inspiration left, you regain one use.' }],
  },
  cleric: {
    2: [
      { name: 'Channel Divinity (1/rest) & Turn Undead', summary: 'Channel divine power once per Short or Long Rest to Turn Undead or invoke your Divine Domain Channel Divinity.' },
    ],
    3: [{ name: '2nd-Level Spellcasting', summary: 'Unlock 2nd-level Cleric spells and Domain spells.' }],
    5: [{ name: 'Destroy Undead (CR 1/2)', summary: 'Undead of CR 1/2 or lower that fail their Turn Undead save are instantly destroyed. Unlock 3rd-level spells.' }],
    6: [{ name: 'Channel Divinity (2/rest) & Domain Feature', summary: 'Use Channel Divinity twice between rests and unlock your 6th-level Divine Domain feature.' }],
    7: [{ name: '4th-Level Spellcasting', summary: 'Unlock 4th-level Cleric spells and Domain spells.' }],
    8: [{ name: 'Destroy Undead (CR 1) & Domain Feature', summary: 'Destroy Undead threshold rises to CR 1; gain your 8th-level Divine Strike or Potent Spellcasting feature.' }],
    9: [{ name: '5th-Level Spellcasting', summary: 'Unlock 5th-level Cleric spells and Domain spells.' }],
    10: [{ name: 'Divine Intervention', summary: 'Call on your deity to intervene on your behalf (percentage roll <= Cleric level).' }],
    11: [{ name: 'Destroy Undead (CR 2) & 6th-Level Spells', summary: 'Destroy Undead threshold rises to CR 2; unlock 6th-level Cleric spells.' }],
    13: [{ name: '7th-Level Spellcasting', summary: 'Unlock 7th-level Cleric spells.' }],
    14: [{ name: 'Destroy Undead (CR 3)', summary: 'Destroy Undead threshold rises to CR 3.' }],
    15: [{ name: '8th-Level Spellcasting', summary: 'Unlock 8th-level Cleric spells.' }],
    17: [{ name: 'Destroy Undead (CR 4) & Domain Capstone', summary: 'Destroy Undead rises to CR 4, unlock 9th-level spells, and gain your 17th-level Domain capstone.' }],
    18: [{ name: 'Channel Divinity (3/rest)', summary: 'Use Channel Divinity three times between Short or Long Rests.' }],
    20: [{ name: 'Divine Intervention Improvement', summary: 'Your Divine Intervention succeeds automatically without requiring a percentile roll.' }],
  },
  druid: {
    1: [{ name: 'Druidic', summary: 'You know Druidic, the secret language of druids, and can leave hidden messages.' }],
    2: [{ name: 'Wild Shape', summary: 'Magically assume the shape of a beast you have seen before twice per Short or Long Rest (CR 1/4 max, no fly/swim).' }],
    3: [{ name: '2nd-Level Spellcasting', summary: 'Unlock 2nd-level Druid spells.' }],
    4: [{ name: 'Wild Shape Improvement (CR 1/2)', summary: 'Wild Shape allows beasts up to CR 1/2 with a swimming speed (still no flying speed).' }],
    5: [{ name: '3rd-Level Spellcasting', summary: 'Unlock 3rd-level Druid spells.' }],
    6: [{ name: 'Druid Circle Feature', summary: 'Unlock your 6th-level Druid Circle specialization feature.' }],
    7: [{ name: '4th-Level Spellcasting', summary: 'Unlock 4th-level Druid spells.' }],
    8: [{ name: 'Wild Shape Improvement (CR 1)', summary: 'Wild Shape allows beasts up to CR 1, including flying beasts.' }],
    9: [{ name: '5th-Level Spellcasting', summary: 'Unlock 5th-level Druid spells.' }],
    10: [{ name: 'Druid Circle Feature', summary: 'Unlock your 10th-level Druid Circle specialization feature.' }],
    11: [{ name: '6th-Level Spellcasting', summary: 'Unlock 6th-level Druid spells.' }],
    13: [{ name: '7th-Level Spellcasting', summary: 'Unlock 7th-level Druid spells.' }],
    14: [{ name: 'Druid Circle Capstone', summary: 'Unlock your 14th-level Druid Circle capstone feature.' }],
    15: [{ name: '8th-Level Spellcasting', summary: 'Unlock 8th-level Druid spells.' }],
    17: [{ name: '9th-Level Spellcasting', summary: 'Unlock 9th-level Druid spells.' }],
    18: [
      { name: 'Timeless Body & Beast Spells', summary: 'You age 1 year for every 10 that pass, and you can cast many Druid spells while in Wild Shape.' },
    ],
    20: [{ name: 'Archdruid', summary: 'You can use Wild Shape an unlimited number of times and ignore verbal/somatic/non-costly material components.' }],
  },
  fighter: {
    1: [
      { name: 'Fighting Style', summary: 'Adopt a particular style of fighting as your specialty.', choiceKind: 'fighting-style', choiceCount: 1 },
      { name: 'Second Wind', summary: 'Bonus Action to regain 1d10 + Fighter level Hit Points once per Short or Long Rest.' },
    ],
    2: [{ name: 'Action Surge (1/rest)', summary: 'Take one additional Action on your turn once per Short or Long Rest.' }],
    5: [{ name: 'Extra Attack', summary: 'Attack twice whenever you take the Attack action on your turn.' }],
    7: [{ name: 'Martial Archetype Feature', summary: 'Unlock your 7th-level Martial Archetype specialization feature.' }],
    9: [{ name: 'Indomitable (1/long rest)', summary: 'Reroll a saving throw that you fail once per Long Rest.' }],
    10: [{ name: 'Martial Archetype Feature', summary: 'Unlock your 10th-level Martial Archetype specialization feature.' }],
    11: [{ name: 'Extra Attack (2)', summary: 'Attack three times whenever you take the Attack action on your turn.' }],
    13: [{ name: 'Indomitable (2/long rest)', summary: 'Use Indomitable twice between Long Rests.' }],
    15: [{ name: 'Martial Archetype Feature', summary: 'Unlock your 15th-level Martial Archetype specialization feature.' }],
    17: [{ name: 'Action Surge (2/rest) & Indomitable (3/long rest)', summary: 'Use Action Surge twice per rest (once per turn) and Indomitable three times per Long Rest.' }],
    18: [{ name: 'Martial Archetype Capstone', summary: 'Unlock your 18th-level Martial Archetype capstone feature.' }],
    20: [{ name: 'Extra Attack (3)', summary: 'Attack four times whenever you take the Attack action on your turn.' }],
  },
  monk: {
    1: [
      { name: 'Unarmored Defense (Monk)', summary: 'While wearing no armor and not wielding a shield, your AC equals 10 + DEX modifier + WIS modifier.' },
      { name: 'Martial Arts (1d4)', summary: 'Use DEX for unarmed strikes and monk weapons, roll 1d4 damage (scales to d6/d8/d10), and make an unarmed strike as a Bonus Action.' },
    ],
    2: [
      { name: 'Ki', summary: 'Pool of Ki points equal to your Monk level (recharge on Short/Long Rest) for Flurry of Blows, Patient Defense, and Step of the Wind.' },
      { name: 'Unarmored Movement (+10 ft)', summary: 'Your speed increases by +10 feet while unarmored (scales to +15/+20/+25/+30 ft).' },
    ],
    3: [{ name: 'Deflect Missiles', summary: 'Use your Reaction to reduce ranged weapon damage by 1d10 + DEX mod + Monk level.' }],
    4: [{ name: 'Slow Fall', summary: 'Use your Reaction when falling to reduce falling damage by 5 × Monk level.' }],
    5: [
      { name: 'Extra Attack & Stunning Strike', summary: 'Attack twice per Attack action; spend 1 Ki on a melee hit to force a CON save or Stun the target until the end of your next turn. Martial Arts die becomes d6.' },
    ],
    6: [{ name: 'Ki-Empowered Strikes & Tradition Feature', summary: 'Unarmed strikes count as magical for overcoming resistance; Unarmored Movement increases to +15 ft; unlock 6th-level Monastic Tradition feature.' }],
    7: [{ name: 'Evasion & Stillness of Mind', summary: 'Take 0 damage on successful DEX saves (half on failure), and spend an Action to end Charmed or Frightened on yourself.' }],
    9: [{ name: 'Unarmored Movement Improvement', summary: 'Move along vertical surfaces and across liquids on your turn without falling.' }],
    10: [{ name: 'Purity of Body', summary: 'You are immune to disease and poison. Unarmored Movement increases to +20 ft.' }],
    11: [{ name: 'Monastic Tradition Feature & Martial Arts (1d8)', summary: 'Unlock your 11th-level Monastic Tradition feature; Martial Arts die improves to 1d8.' }],
    13: [{ name: 'Tongue of the Sun and Moon', summary: 'Understand all spoken languages and be understood by any creature that knows a language.' }],
    14: [{ name: 'Diamond Soul', summary: 'Gain proficiency in ALL six saving throws and spend 1 Ki to reroll a failed saving throw. Unarmored Movement rises to +25 ft.' }],
    15: [{ name: 'Timeless Body', summary: 'You suffer none of the frailty of old age and no longer need food or water.' }],
    17: [{ name: 'Monastic Tradition Capstone & Martial Arts (1d10)', summary: 'Unlock your 17th-level Monastic Tradition capstone; Martial Arts die improves to 1d10.' }],
    18: [{ name: 'Empty Body', summary: 'Spend 4 Ki to become invisible and resistant to all damage except force for 1 minute. Unarmored Movement rises to +30 ft.' }],
    20: [{ name: 'Perfect Self', summary: 'When you roll Initiative and have no Ki points remaining, you regain 4 Ki points.' }],
  },
  paladin: {
    1: [
      { name: 'Divine Sense', summary: 'Detect celestials, fiends, and undead within 60 ft (1 + CHA mod uses per Long Rest).' },
      { name: 'Lay on Hands', summary: 'Healing pool equal to 5 × Paladin level; restore HP or spend 5 HP to cure one disease or neutralize one poison.' },
    ],
    2: [
      { name: 'Fighting Style', summary: 'Adopt a martial Fighting Style specialization.', choiceKind: 'fighting-style', choiceCount: 1 },
      { name: 'Spellcasting & Divine Smite', summary: 'Prepare Paladin spells using Charisma and expend spell slots on melee hits to deal +2d8 radiant damage (+1d8 per slot level above 1st, +1d8 vs undead/fiends).' },
    ],
    3: [{ name: 'Divine Health', summary: 'The divine magic flowing through you makes you immune to disease.' }],
    5: [{ name: 'Extra Attack', summary: 'Attack twice whenever you take the Attack action on your turn. Unlock 2nd-level Paladin spells.' }],
    6: [{ name: 'Aura of Protection', summary: 'Whenever you or a friendly creature within 10 ft makes a saving throw, gain a bonus equal to your Charisma modifier (minimum +1).' }],
    7: [{ name: 'Sacred Oath Feature', summary: 'Unlock your 7th-level Sacred Oath aura or specialization feature.' }],
    9: [{ name: '3rd-Level Spellcasting', summary: 'Unlock 3rd-level Paladin spells.' }],
    10: [{ name: 'Aura of Courage', summary: 'You and friendly creatures within 10 ft cannot be Frightened while you are conscious.' }],
    11: [{ name: 'Improved Divine Smite', summary: 'Whenever you hit a creature with a melee weapon, the creature takes an extra 1d8 radiant damage.' }],
    13: [{ name: '4th-Level Spellcasting', summary: 'Unlock 4th-level Paladin spells.' }],
    14: [{ name: 'Cleansing Touch', summary: 'Use your Action to end one spell on yourself or a willing creature (CHA mod uses per Long Rest).' }],
    15: [{ name: 'Sacred Oath Feature', summary: 'Unlock your 15th-level Sacred Oath specialization feature.' }],
    17: [{ name: '5th-Level Spellcasting', summary: 'Unlock 5th-level Paladin spells.' }],
    18: [{ name: 'Aura Improvements (30 ft)', summary: 'The range of your Aura of Protection and Aura of Courage expands from 10 feet to 30 feet.' }],
    20: [{ name: 'Sacred Oath Capstone', summary: 'Unlock your 20th-level Sacred Oath transformation capstone.' }],
  },
  ranger: {
    1: [
      { name: 'Favored Enemy & Natural Explorer', summary: 'Track and recall lore on chosen favored enemies and excel at wilderness travel in favored terrain.' },
    ],
    2: [
      { name: 'Fighting Style', summary: 'Adopt a combat Fighting Style (Archery, Defense, Dueling, Two-Weapon Fighting).', choiceKind: 'fighting-style', choiceCount: 1 },
      { name: 'Ranger Spellcasting', summary: 'Learn and cast Ranger spells using Wisdom starting at Level 2.' },
    ],
    3: [{ name: 'Primeval Awareness', summary: 'Expend a spell slot to sense aberrations, celestials, dragons, elementals, fey, fiends, and undead within 1 mile.' }],
    5: [{ name: 'Extra Attack', summary: 'Attack twice whenever you take the Attack action on your turn. Unlock 2nd-level Ranger spells.' }],
    6: [{ name: 'Favored Enemy & Natural Explorer Improvement', summary: 'Choose an additional favored enemy/language and favored terrain.' }],
    7: [{ name: 'Ranger Archetype Feature', summary: 'Unlock your 7th-level Ranger Archetype specialization feature.' }],
    8: [{ name: "Land's Stride", summary: 'Move through nonmagical difficult terrain at no extra movement cost; Advantage vs magical plants.' }],
    9: [{ name: '3rd-Level Spellcasting', summary: 'Unlock 3rd-level Ranger spells.' }],
    10: [{ name: 'Hide in Plain Sight', summary: 'Spend 1 minute camouflaging yourself to gain +10 to Stealth checks while remaining still.' }],
    11: [{ name: 'Ranger Archetype Feature', summary: 'Unlock your 11th-level Ranger Archetype specialization feature.' }],
    13: [{ name: '4th-Level Spellcasting', summary: 'Unlock 4th-level Ranger spells.' }],
    14: [{ name: 'Vanish', summary: 'Use the Hide action as a Bonus Action on your turn; cannot be tracked by nonmagical means.' }],
    15: [{ name: 'Ranger Archetype Capstone', summary: 'Unlock your 15th-level Ranger Archetype defensive capstone.' }],
    17: [{ name: '5th-Level Spellcasting', summary: 'Unlock 5th-level Ranger spells.' }],
    18: [{ name: 'Feral Senses', summary: 'No Disadvantage attacking invisible creatures you cannot see; aware of invisible creatures within 30 ft.' }],
    20: [{ name: 'Foe Slayer', summary: 'Once on each of your turns, add your Wisdom modifier to the attack roll or damage roll against a favored enemy.' }],
  },
  rogue: {
    1: [
      { name: 'Expertise (2 Skills)', summary: 'Double your Proficiency Bonus for two chosen skill proficiencies (or Thieves’ Tools).' },
      { name: 'Sneak Attack (1d6)', summary: 'Deal +1d6 extra damage once per turn on a finesse/ranged hit with Advantage or an adjacent ally (scales +1d6 every odd level to 10d6).' },
      { name: "Thieves' Cant", summary: 'Secret mix of dialect, jargon, and code understood by rogues.' },
    ],
    2: [{ name: 'Cunning Action', summary: 'Use a Bonus Action on each turn to Dash, Disengage, or Hide.' }],
    3: [{ name: 'Sneak Attack (2d6)', summary: 'Sneak Attack damage increases to 2d6.' }],
    5: [{ name: 'Uncanny Dodge & Sneak Attack (3d6)', summary: 'Use your Reaction to halve damage from an attack that hits you from an attacker you can see; Sneak Attack rises to 3d6.' }],
    6: [{ name: 'Expertise (2 More Skills)', summary: 'Choose two additional skill proficiencies to gain Expertise.' }],
    7: [{ name: 'Evasion & Sneak Attack (4d6)', summary: 'Take 0 damage on successful DEX saves (half on failure); Sneak Attack rises to 4d6.' }],
    9: [{ name: 'Roguish Archetype Feature & Sneak Attack (5d6)', summary: 'Unlock your 9th-level Roguish Archetype feature; Sneak Attack rises to 5d6.' }],
    11: [{ name: 'Reliable Talent & Sneak Attack (6d6)', summary: 'Treat any d20 roll of 9 or lower as a 10 on ability checks using a skill you are proficient in; Sneak Attack rises to 6d6.' }],
    13: [{ name: 'Roguish Archetype Feature & Sneak Attack (7d6)', summary: 'Unlock your 13th-level Roguish Archetype feature; Sneak Attack rises to 7d6.' }],
    14: [{ name: 'Blindsense', summary: 'While able to hear, you are aware of the location of any hidden or invisible creature within 10 feet.' }],
    15: [{ name: 'Slippery Mind & Sneak Attack (8d6)', summary: 'Gain proficiency in Wisdom saving throws; Sneak Attack rises to 8d6.' }],
    17: [{ name: 'Roguish Archetype Capstone & Sneak Attack (9d6)', summary: 'Unlock your 17th-level Roguish Archetype capstone; Sneak Attack rises to 9d6.' }],
    18: [{ name: 'Elusive', summary: 'No attack roll has Advantage against you while you are not Incapacitated.' }],
    19: [{ name: 'Sneak Attack (10d6)', summary: 'Sneak Attack damage reaches maximum 10d6.' }],
    20: [{ name: 'Stroke of Luck', summary: 'Turn a missed attack into a hit, or treat a failed ability check as a natural 20 (1/Short or Long Rest).' }],
  },
  sorcerer: {
    2: [{ name: 'Font of Magic (Sorcery Points)', summary: 'Pool of Sorcery Points equal to Sorcerer level to create spell slots or convert slots to points.' }],
    3: [{ name: 'Metamagic (2 Options)', summary: 'Choose two Metamagic options (e.g. Quickened, Twinned, Subtle, Careful, Empowered Spell) to reshape spells.' }],
    5: [{ name: '3rd-Level Spellcasting', summary: 'Unlock 3rd-level Sorcerer spells.' }],
    6: [{ name: 'Sorcerous Origin Feature', summary: 'Unlock your 6th-level Sorcerous Origin specialization feature.' }],
    7: [{ name: '4th-Level Spellcasting', summary: 'Unlock 4th-level Sorcerer spells.' }],
    9: [{ name: '5th-Level Spellcasting', summary: 'Unlock 5th-level Sorcerer spells.' }],
    10: [{ name: 'Metamagic (3rd Option)', summary: 'Learn one additional Metamagic option.' }],
    11: [{ name: '6th-Level Spellcasting', summary: 'Unlock 6th-level Sorcerer spells.' }],
    13: [{ name: '7th-Level Spellcasting', summary: 'Unlock 7th-level Sorcerer spells.' }],
    14: [{ name: 'Sorcerous Origin Feature', summary: 'Unlock your 14th-level Sorcerous Origin feature.' }],
    15: [{ name: '8th-Level Spellcasting', summary: 'Unlock 8th-level Sorcerer spells.' }],
    17: [{ name: 'Metamagic (4th Option) & 9th-Level Spells', summary: 'Learn a fourth Metamagic option and unlock 9th-level Sorcerer spells.' }],
    18: [{ name: 'Sorcerous Origin Capstone', summary: 'Unlock your 18th-level Sorcerous Origin capstone feature.' }],
    20: [{ name: 'Sorcerous Restoration', summary: 'Regain 4 expended Sorcery Points whenever you finish a Short Rest.' }],
  },
  warlock: {
    2: [{ name: 'Eldritch Invocations (2)', summary: 'Choose two Eldritch Invocations (e.g. Agonizing Blast, Devil’s Sight, Repelling Blast, Armor of Shadows).' }],
    3: [{ name: 'Pact Boon', summary: 'Receive a Pact Boon from your patron: Pact of the Chain, Pact of the Blade, Pact of the Tome, or Pact of the Talisman. Pact slots rise to 2nd level.' }],
    5: [{ name: '3rd-Level Pact Slots & 3rd Invocation', summary: 'Pact Magic slots upgrade to 3rd level (Short Rest recharge); learn a 3rd Eldritch Invocation.' }],
    6: [{ name: 'Otherworldly Patron Feature', summary: 'Unlock your 6th-level Otherworldly Patron feature.' }],
    7: [{ name: '4th-Level Pact Slots & 4th Invocation', summary: 'Pact Magic slots upgrade to 4th level; learn a 4th Eldritch Invocation.' }],
    9: [{ name: '5th-Level Pact Slots & 5th Invocation', summary: 'Pact Magic slots upgrade to 5th level; learn a 5th Eldritch Invocation.' }],
    10: [{ name: 'Otherworldly Patron Feature', summary: 'Unlock your 10th-level Otherworldly Patron feature.' }],
    11: [{ name: 'Mystic Arcanum (6th Level) & 3 Pact Slots', summary: 'Gain a 3rd 5th-level Pact slot and choose one 6th-level Warlock spell castable 1/Long Rest without a slot.' }],
    12: [{ name: '6th Eldritch Invocation', summary: 'Learn a 6th Eldritch Invocation.' }],
    13: [{ name: 'Mystic Arcanum (7th Level)', summary: 'Choose one 7th-level Warlock spell castable 1/Long Rest without expending a spell slot.' }],
    14: [{ name: 'Otherworldly Patron Capstone', summary: 'Unlock your 14th-level Otherworldly Patron capstone feature.' }],
    15: [{ name: 'Mystic Arcanum (8th Level) & 7th Invocation', summary: 'Choose one 8th-level Warlock spell (1/Long Rest) and learn a 7th Eldritch Invocation.' }],
    17: [{ name: 'Mystic Arcanum (9th Level) & 4 Pact Slots', summary: 'Gain a 4th 5th-level Pact slot and choose one 9th-level Warlock spell castable 1/Long Rest.' }],
    18: [{ name: '8th Eldritch Invocation', summary: 'Learn your 8th Eldritch Invocation.' }],
    20: [{ name: 'Eldritch Master', summary: 'Spend 1 minute entreating your patron to regain all expended Pact Magic spell slots (1/Long Rest).' }],
  },
  wizard: {
    1: [{ name: 'Arcane Recovery', summary: 'Once per day during a Short Rest, recover expended spell slots with combined level <= ceil(Wizard level / 2).' }],
    2: [{ name: 'Arcane Tradition Feature', summary: 'Unlock your chosen Arcane Tradition (School of Magic) 2nd-level features.' }],
    3: [{ name: '2nd-Level Spellcasting', summary: 'Inscribe and prepare 2nd-level Wizard spells.' }],
    5: [{ name: '3rd-Level Spellcasting', summary: 'Inscribe and prepare 3rd-level Wizard spells.' }],
    6: [{ name: 'Arcane Tradition Feature', summary: 'Unlock your 6th-level Arcane Tradition specialization feature.' }],
    7: [{ name: '4th-Level Spellcasting', summary: 'Inscribe and prepare 4th-level Wizard spells.' }],
    9: [{ name: '5th-Level Spellcasting', summary: 'Inscribe and prepare 5th-level Wizard spells.' }],
    10: [{ name: 'Arcane Tradition Feature', summary: 'Unlock your 10th-level Arcane Tradition specialization feature.' }],
    11: [{ name: '6th-Level Spellcasting', summary: 'Inscribe and prepare 6th-level Wizard spells.' }],
    13: [{ name: '7th-Level Spellcasting', summary: 'Inscribe and prepare 7th-level Wizard spells.' }],
    14: [{ name: 'Arcane Tradition Capstone', summary: 'Unlock your 14th-level Arcane Tradition capstone feature.' }],
    15: [{ name: '8th-Level Spellcasting', summary: 'Inscribe and prepare 8th-level Wizard spells.' }],
    17: [{ name: '9th-Level Spellcasting', summary: 'Inscribe and prepare 9th-level Wizard spells.' }],
    18: [{ name: 'Spell Mastery', summary: 'Cast one chosen 1st-level and one chosen 2nd-level Wizard spell at will without expending a spell slot.' }],
    20: [{ name: 'Signature Spells', summary: 'Two chosen 3rd-level Wizard spells are always prepared and each can be cast once per Short or Long Rest without a slot.' }],
  },
  artificer: {
    1: [{ name: 'Magical Tinkering', summary: 'Imbue tiny mundane objects with light, recorded messages, odors, or static illusions.' }],
    2: [{ name: 'Infuse Item', summary: 'Learn 4 Artificer Infusions and imbue up to 2 mundane items with active magic properties (scales up to 6 infused items).' }],
    3: [{ name: 'The Right Tool for the Job', summary: 'Use Thieves’ Tools or Artisan’s Tools to magically create a set of Artisan’s Tools in 1 hour.' }],
    5: [{ name: 'Artificer Specialist Feature (Lvl 5)', summary: 'Unlock your 5th-level Artificer Specialist feature (e.g. Extra Attack or Alchemical Savant) and 2nd-level spells.' }],
    6: [{ name: 'Tool Expertise', summary: 'Double your Proficiency Bonus for any ability check you make using your proficiency with a tool.' }],
    7: [{ name: 'Flash of Genius', summary: 'Use your Reaction to add your Intelligence modifier to an ability check or saving throw made by you or an ally within 30 ft (INT mod uses/Long Rest).' }],
    9: [{ name: 'Artificer Specialist Feature (Lvl 9)', summary: 'Unlock your 9th-level Artificer Specialist feature and 3rd-level spells.' }],
    10: [{ name: 'Magic Item Adept', summary: 'Attune to up to 4 magic items at once; craft Common/Uncommon magic items in a quarter of the time and half the gold.' }],
    11: [{ name: 'Spell-Storing Item', summary: 'Store a 1st- or 2nd-level Artificer spell in a weapon or focus (usable 2 × INT mod times per Long Rest).' }],
    13: [{ name: '4th-Level Spellcasting', summary: 'Unlock 4th-level Artificer spells.' }],
    14: [{ name: 'Magic Item Savant', summary: 'Attune to up to 5 magic items at once and ignore all class, race, spell, and level requirements on magic items.' }],
    15: [{ name: 'Artificer Specialist Capstone (Lvl 15)', summary: 'Unlock your 15th-level Artificer Specialist capstone feature.' }],
    17: [{ name: '5th-Level Spellcasting', summary: 'Unlock 5th-level Artificer spells.' }],
    18: [{ name: 'Magic Item Master', summary: 'Attune to up to 6 magic items at once.' }],
    20: [{ name: 'Soul of Artifice', summary: '+1 bonus to all saving throws per magic item you are attuned to, and Reaction to end an infusion to drop to 1 HP instead of 0.' }],
  },
};

const DND5E_2014_FULL_CASTERS = new Set(['wizard', 'cleric', 'bard', 'druid', 'sorcerer', 'warlock']);

function isThirdCasterSub(subclassName?: string): boolean {
  if (!subclassName) return false;
  const lower = subclassName.toLowerCase();
  return lower.includes('eldritch knight') || lower.includes('arcane trickster');
}

function get5e2014ClassProgressionFeatures(
  classId: string,
  classLevel: number,
  options?: { isMulticlassFirstLevel?: boolean; subclassUnlockLevel?: number; subclassName?: string }
): ClassLevelFeatureSpec[] {
  const features: ClassLevelFeatureSpec[] = [];
  const clsKey = classId.split('-').slice(1).join('-');
  const subclassLvl =
    options?.subclassUnlockLevel ??
    (clsKey === 'cleric' || clsKey === 'sorcerer' || clsKey === 'warlock'
      ? 1
      : clsKey === 'wizard' || clsKey === 'druid'
        ? 2
        : 3);

  // Level 1 core or multiclass proficiencies
  if (classLevel === 1) {
    if (options?.isMulticlassFirstLevel) {
      const rule = MULTICLASS_RULES[classId];
      features.push({
        id: `${classId}-mc-prof`,
        name: 'Multiclass Proficiencies Gained',
        level: 1,
        summary: rule?.proficienciesGained.join(' · ') ?? 'Multiclass training applied.',
        choiceKind: rule?.grantsSkillChoice ? 'multiclass-skill' : undefined,
        choiceCount: rule?.grantsSkillChoice ? 1 : undefined,
      });
    } else {
      features.push({
        id: `${classId}-core-traits`,
        name: `Core ${clsKey[0].toUpperCase() + clsKey.slice(1)} Traits`,
        level: 1,
        summary: 'Primary class hit die, saving throw proficiencies, weapon/armor training, and starting skills.',
      });
    }
    if (DND5E_2014_FULL_CASTERS.has(clsKey) || clsKey === 'artificer') {
      features.push({
        id: `${classId}-spellcasting-1`,
        name: clsKey === 'warlock' ? 'Pact Magic' : 'Spellcasting',
        level: 1,
        summary:
          clsKey === 'warlock'
            ? 'Cast Warlock spells using Pact Magic slots that recharge on a Short or Long Rest.'
            : 'Learn and prepare Level 1 spells and cantrips for your D&D 5e (2014) casting class.',
        choiceKind: 'spells',
        choiceCount: 2,
      });
    }
  }

  // Class-specific official 2014 PHB/TCoE milestones for this exact level
  const milestoneList = DND5E_2014_CLASS_MILESTONES[clsKey]?.[classLevel] ?? [];
  milestoneList.forEach((m, idx) => {
    features.push({
      id: `${classId}-2014-l${classLevel}-${idx}`,
      name: m.name,
      level: classLevel,
      summary: m.summary,
      choiceKind: m.choiceKind,
      choiceCount: m.choiceCount,
    });
  });

  // Subclass unlock at exact 2014 level (L1 Cleric/Sorcerer/Warlock, L2 Wizard/Druid, L3 all others)
  if (classLevel === subclassLvl) {
    features.push({
      id: `${classId}-subclass-${classLevel}`,
      name: 'Subclass Selection',
      level: classLevel,
      summary: 'Choose your D&D 5e (2014) subclass specialization and unlock its signature features.',
      choiceKind: 'subclass',
      choiceCount: 1,
    });
  }

  // ASI / Feat Milestones (Fighter: 4,6,8,12,14,16,19; Rogue: 4,8,10,12,16,19; All others: 4,8,12,16,19)
  const asiLevels =
    clsKey === 'fighter'
      ? [4, 6, 8, 12, 14, 16, 19]
      : clsKey === 'rogue'
        ? [4, 8, 10, 12, 16, 19]
        : [4, 8, 12, 16, 19];
  if (asiLevels.includes(classLevel)) {
    features.push({
      id: `${classId}-asi-feat-${classLevel}`,
      name: 'Ability Score Improvement or Feat',
      level: classLevel,
      summary: 'Increase one ability score by +2 (or two by +1, up to max 20), or select a D&D 5e (2014) Feat.',
      choiceKind: 'asi-feat',
      choiceCount: 1,
    });
  }

  // Spellcasting choices above Level 1 (Full casters, Artificer L2+, Paladin/Ranger L2+, Eldritch Knight/Arcane Trickster L3+)
  const unlocksSpellsAtLevel =
    (classLevel > 1 &&
      (DND5E_2014_FULL_CASTERS.has(clsKey) ||
        clsKey === 'artificer' ||
        clsKey === 'paladin' ||
        clsKey === 'ranger')) ||
    (classLevel >= 3 && isThirdCasterSub(options?.subclassName));

  if (unlocksSpellsAtLevel) {
    features.push({
      id: `${classId}-spells-lvl-${classLevel}`,
      name: 'Spells Added & Prepared Swaps',
      level: classLevel,
      summary: 'Learn new spells unlocked at this level or swap an existing known/prepared spell.',
      choiceKind: 'spells',
      choiceCount: 1,
    });
  }

  return features;
}

// === D&D 5.5e (2024 PHB + Artificer) COMPLETE L1–L20 CLASS MILESTONES ===
const DND5E_2024_FULL_CASTERS = new Set([
  'bard',
  'cleric',
  'druid',
  'sorcerer',
  'warlock',
  'wizard',
]);

const DND5E_2024_CLASS_MILESTONES: Record<
  string,
  Record<number, Dnd5eMilestoneSpec[]>
> = {
  barbarian: {
    1: [
      {
        name: 'Rage & Unarmored Defense',
        summary:
          'Bonus Action to Rage (resistance to B/P/S damage, bonus Rage damage, Advantage on STR checks/saves); AC 10 + DEX + CON unarmored.',
      },
      {
        name: 'Weapon Mastery',
        summary: 'Master two melee weapons (e.g. Cleave, Graze, Topple).',
        choiceKind: 'weapon-mastery',
        choiceCount: 2,
      },
    ],
    2: [
      {
        name: 'Danger Sense & Reckless Attack',
        summary:
          'Advantage on DEX saving throws unless Incapacitated; gain Advantage on STR attacks this turn while granting Advantage against you.',
      },
    ],
    3: [
      {
        name: 'Primal Knowledge',
        summary:
          'Gain proficiency in another Barbarian skill; while Raging you can use STR for Acrobatics, Intimidation, Perception, Stealth, or Survival.',
      },
    ],
    5: [
      {
        name: 'Extra Attack & Fast Movement',
        summary:
          'Attack twice on the Attack action; +10 ft Speed while not wearing Heavy Armor.',
      },
    ],
    7: [
      {
        name: 'Feral Instinct & Instinctive Pounce',
        summary:
          'Advantage on Initiative rolls; move up to half your Speed when entering Rage.',
      },
    ],
    9: [
      {
        name: 'Brutal Strike',
        summary:
          'Forgo Reckless Attack Advantage on one attack to deal +1d10 extra damage and inflict Forceful or Hamstring Blow.',
      },
    ],
    11: [
      {
        name: 'Relentless Rage',
        summary:
          'When reduced to 0 HP while Raging, make a DC 10 CON save to drop to HP equal to twice your Barbarian level instead.',
      },
    ],
    13: [
      {
        name: 'Improved Brutal Strike',
        summary: 'Unlock Staggering Blow and Sundering Blow Brutal Strike options.',
      },
    ],
    15: [
      {
        name: 'Persistent Rage',
        summary:
          'Regain all expended Rage uses on Initiative once per Long Rest; Rage lasts 10 minutes without requiring attacks.',
      },
    ],
    17: [
      {
        name: 'Improved Brutal Strike (2d10)',
        summary:
          'Brutal Strike bonus damage rises to +2d10 and you can apply two different Brutal Strike effects at once.',
      },
    ],
    18: [
      {
        name: 'Indomitable Might',
        summary:
          'If your total for a Strength check or Strength save is less than your Strength score, use your Strength score instead.',
      },
    ],
    20: [
      {
        name: 'Primal Champion (2024)',
        summary:
          'Your Strength and Constitution scores increase by +4 each, to a maximum of 25.',
      },
    ],
  },
  bard: {
    1: [
      {
        name: 'Bardic Inspiration (d6)',
        summary:
          'Bonus Action to grant an ally within 60 ft a d6 Inspiration die usable within 1 hour.',
      },
    ],
    2: [
      {
        name: 'Expertise & Jack of All Trades',
        summary:
          'Gain Expertise in two proficient skills; add half Proficiency Bonus (rounded down) to unproficient skill checks.',
      },
    ],
    5: [
      {
        name: 'Font of Inspiration (d8)',
        summary:
          'Regain Bardic Inspiration on Short/Long Rest or by spending a spell slot; Inspiration die becomes d8.',
      },
    ],
    7: [
      {
        name: 'Countercharm',
        summary:
          'Reaction to grant rerolls with Advantage against Charmed or Frightened saves within 30 ft.',
      },
    ],
    9: [
      {
        name: 'Expertise (9th Level)',
        summary: 'Gain Expertise in two additional proficient skills.',
      },
    ],
    10: [
      {
        name: 'Magical Secrets (d10)',
        summary:
          'Prepare spells from the Bard, Cleric, Druid, and Wizard spell lists whenever you gain Bard levels; Inspiration die becomes d10.',
      },
    ],
    15: [
      {
        name: 'Bardic Inspiration (d12)',
        summary: 'Your Bardic Inspiration die upgrades to d12.',
      },
    ],
    18: [
      {
        name: 'Superior Inspiration',
        summary:
          'When rolling Initiative with fewer than 2 Bardic Inspiration uses, regain uses until you have 2.',
      },
    ],
    20: [
      {
        name: 'Words of Creation',
        summary:
          'Always have Power Word Heal and Power Word Kill prepared and can target a second creature within 10 ft.',
      },
    ],
  },
  cleric: {
    1: [
      {
        name: 'Divine Order',
        summary:
          'Choose Protector (Martial Weapons & Heavy Armor) or Thaumaturge (extra Cantrip + WIS bonus to Arcana/Religion).',
      },
    ],
    2: [
      {
        name: 'Channel Divinity (Divine Spark & Turn Undead)',
        summary:
          'Channel Divinity twice per rest to heal/damage with Divine Spark (1d8 + WIS) or Turn Undead.',
      },
    ],
    5: [
      {
        name: 'Sear Undead',
        summary:
          'Undead failing Turn Undead also take Radiant damage equal to your WIS modifier × d8.',
      },
    ],
    7: [
      {
        name: 'Blessed Strikes',
        summary:
          'Choose Divine Strike (+1d8 Radiant/Necrotic once per turn on weapon hits) or Potent Spellcasting (+WIS to cantrip damage).',
      },
    ],
    10: [
      {
        name: 'Divine Intervention',
        summary:
          'Cast any Cleric spell of 5th level or lower without a spell slot or material components once per Long Rest.',
      },
    ],
    14: [
      {
        name: 'Improved Blessed Strikes',
        summary:
          'Divine Strike rises to 2d8, or Potent Spellcasting grants Temp HP equal to 2 × WIS mod when dealing cantrip damage.',
      },
    ],
    20: [
      {
        name: 'Greater Divine Intervention',
        summary:
          'You can choose Wish when using Divine Intervention (usable again after 2d4 Long Rests).',
      },
    ],
  },
  druid: {
    1: [
      {
        name: 'Druidic & Primal Order',
        summary:
          'Speak Druidic and always have Speak with Animals prepared; choose Magician (extra Cantrip + WIS to Arcana/Nature) or Warden (Medium Armor & Martial Weapons).',
      },
    ],
    2: [
      {
        name: 'Wild Shape & Wild Companion',
        summary:
          'Bonus Action Wild Shape retaining Temp HP equal to Druid level, or expend a use to cast Find Familiar.',
      },
    ],
    5: [
      {
        name: 'Wild Resurgence',
        summary:
          'Convert a spell slot into a Wild Shape use, or expend a Wild Shape use to regain a 1st-level spell slot once per Long Rest.',
      },
    ],
    7: [
      {
        name: 'Elemental Fury',
        summary:
          'Choose Potent Spellcasting (+WIS to cantrip damage) or Primal Strike (+1d8 Cold/Fire/Lightning/Thunder on weapon/beast attacks).',
      },
    ],
    15: [
      {
        name: 'Improved Elemental Fury',
        summary:
          'Potent Spellcasting adds +300 ft cantrip range, or Primal Strike increases to +2d8 elemental damage.',
      },
    ],
    18: [
      {
        name: 'Beast Spells',
        summary: 'Cast your Druid spells while transformed in Wild Shape.',
      },
    ],
    20: [
      {
        name: 'Archdruid',
        summary:
          'Evergreen Wild Shape on Initiative, convert Wild Shape uses to spell slots freely, and gain Nature Magician longevity.',
      },
    ],
  },
  fighter: {
    1: [
      {
        name: 'Second Wind',
        summary:
          'Bonus Action to regain 1d10 + Fighter level HP (multiple uses per rest).',
      },
      {
        name: 'Fighting Style',
        summary: 'Adopt a 2024 Fighting Style feat.',
        choiceKind: 'fighting-style',
        choiceCount: 1,
      },
      {
        name: 'Weapon Mastery',
        summary: 'Master three weapons and apply their Mastery properties on attacks.',
        choiceKind: 'weapon-mastery',
        choiceCount: 2,
      },
    ],
    2: [
      {
        name: 'Action Surge & Tactical Mind',
        summary:
          'Take one extra Action once per Short/Long Rest; spend Second Wind to add 1d10 to a failed ability check.',
      },
    ],
    5: [
      {
        name: 'Extra Attack & Tactical Shift',
        summary:
          'Attack twice on the Attack action; move up to half Speed without provoking Opportunity Attacks when using Second Wind.',
      },
    ],
    9: [
      {
        name: 'Indomitable & Tactical Master',
        summary:
          'Reroll a failed saving throw adding your Fighter level to the roll; swap a weapon’s mastery to Push, Sap, or Slow.',
      },
    ],
    11: [
      {
        name: 'Two Extra Attacks',
        summary: 'Attack three times whenever you take the Attack action.',
      },
    ],
    13: [
      {
        name: 'Studied Attacks & Indomitable (2/LR)',
        summary:
          'Missing a creature grants you Advantage on your next attack against it before your next turn ends.',
      },
    ],
    17: [
      {
        name: 'Action Surge (2/SR) & Indomitable (3/LR)',
        summary: 'Gain a second Action Surge per rest and a third Indomitable use.',
      },
    ],
    20: [
      {
        name: 'Three Extra Attacks',
        summary: 'Attack four times whenever you take the Attack action.',
      },
    ],
  },
  monk: {
    1: [
      {
        name: 'Martial Arts (d6) & Unarmored Defense',
        summary:
          'Bonus Action Unarmed Strike with DEX, d6 Martial Arts die, and Unarmored AC 10 + DEX + WIS.',
      },
    ],
    2: [
      {
        name: "Monk's Focus, Unarmored Movement (+10 ft) & Uncanny Metabolism",
        summary:
          'Focus Points equal to Monk level (Flurry of Blows, Patient Defense, Step of the Wind), +10 ft Speed unarmored, and regain all Focus Points on Initiative once per Long Rest.',
      },
    ],
    3: [
      {
        name: 'Deflect Attacks',
        summary:
          'Reaction to reduce incoming B/P/S attack damage by 1d10 + DEX mod + Monk level, redirecting on 0 damage.',
      },
    ],
    4: [
      {
        name: 'Slow Fall',
        summary: 'Reaction to reduce falling damage by 5 × Monk level.',
      },
    ],
    5: [
      {
        name: 'Extra Attack, Stunning Strike & Martial Arts (d8)',
        summary:
          'Attack twice; spend 1 Focus Point on a hit to force a CON save vs Stunned (half speed + next attack Adv on success).',
      },
    ],
    6: [
      {
        name: 'Empowered Strikes & Unarmored Movement (+15 ft)',
        summary: 'Unarmed Strikes can deal Force damage; Speed bonus rises to +15 ft.',
      },
    ],
    7: [
      {
        name: 'Evasion',
        summary:
          'Take 0 damage on successful DEX saves and half damage on failed DEX saves.',
      },
    ],
    9: [
      {
        name: 'Acrobatic Movement',
        summary: 'Run along vertical surfaces and across liquids while unarmored.',
      },
    ],
    10: [
      {
        name: 'Heightened Focus, Self-Restoration & Unarmored Movement (+20 ft)',
        summary:
          'Flurry of Blows makes 3 strikes; end Charmed/Frightened/Poisoned at end of turn; Speed bonus +20 ft.',
      },
    ],
    11: [
      {
        name: 'Martial Arts (d10)',
        summary: 'Your Martial Arts die upgrades to d10.',
      },
    ],
    13: [
      {
        name: 'Deflect Energy',
        summary: 'Deflect Attacks now works against any damage type.',
      },
    ],
    14: [
      {
        name: 'Disciplined Survivor & Unarmored Movement (+25 ft)',
        summary:
          'Gain proficiency in ALL 6 saving throws and spend 1 Focus Point to reroll a failed save; Speed bonus +25 ft.',
      },
    ],
    15: [
      {
        name: 'Perfect Focus',
        summary:
          'When rolling Initiative with fewer than 4 Focus Points, regain Focus Points up to 4.',
      },
    ],
    17: [
      {
        name: 'Martial Arts (d12)',
        summary: 'Your Martial Arts die upgrades to d12.',
      },
    ],
    18: [
      {
        name: 'Superior Defense & Unarmored Movement (+30 ft)',
        summary:
          'Spend 3 Focus Points for Resistance to all damage except Force for 1 minute; Speed bonus +30 ft.',
      },
    ],
    20: [
      {
        name: 'Body and Mind (2024)',
        summary:
          'Your Dexterity and Wisdom scores increase by +4 each, to a maximum of 25.',
      },
    ],
  },
  paladin: {
    1: [
      {
        name: 'Lay On Hands',
        summary:
          'Healing pool equal to 5 × Paladin level; restore HP or remove Poisoned as a Bonus Action.',
      },
      {
        name: 'Weapon Mastery',
        summary: 'Master two weapons (e.g. Sap, Slow, Topple).',
        choiceKind: 'weapon-mastery',
        choiceCount: 2,
      },
    ],
    2: [
      {
        name: 'Fighting Style & Paladin’s Smite',
        summary:
          'Always have Divine Smite prepared with one free casting per Long Rest; select a Fighting Style feat.',
        choiceKind: 'fighting-style',
        choiceCount: 1,
      },
    ],
    3: [
      {
        name: 'Channel Divinity (Divine Sense & Oath)',
        summary:
          'Use Channel Divinity twice per rest for Divine Sense or Sacred Oath powers.',
      },
    ],
    5: [
      {
        name: 'Extra Attack & Faithful Steed',
        summary:
          'Attack twice on the Attack action; always have Find Steed prepared with one free casting per Long Rest.',
      },
    ],
    6: [
      {
        name: 'Aura of Protection',
        summary:
          'You and allies within 10 ft add your Charisma modifier (min +1) to all saving throws.',
      },
    ],
    9: [
      {
        name: 'Abjure Foes',
        summary:
          'Expend Channel Divinity to Frighten creatures equal to your CHA modifier within 60 ft.',
      },
    ],
    10: [
      {
        name: 'Aura of Courage',
        summary:
          'You and allies in your Aura of Protection have Immunity to the Frightened condition.',
      },
    ],
    11: [
      {
        name: 'Radiant Strikes',
        summary: 'All melee weapon and unarmed attacks deal +1d8 Radiant damage.',
      },
    ],
    14: [
      {
        name: 'Restoring Touch',
        summary:
          'Spend 5 HP from Lay On Hands to end Blinded, Charmed, Deafened, Frightened, Paralyzed, or Stunned.',
      },
    ],
    18: [
      {
        name: 'Aura Expansion',
        summary: 'Your Aura of Protection radius expands to 30 feet.',
      },
    ],
    20: [
      {
        name: 'Sacred Oath Capstone',
        summary:
          'Unlock your 20th-level Sacred Oath transformation (rechargeable via a 5th-level spell slot).',
      },
    ],
  },
  ranger: {
    1: [
      {
        name: 'Favored Enemy (Hunter’s Mark)',
        summary:
          'Always have Hunter’s Mark prepared with free castings per Long Rest.',
      },
      {
        name: 'Weapon Mastery',
        summary: 'Master two weapons (e.g. Vex, Nick, Slow).',
        choiceKind: 'weapon-mastery',
        choiceCount: 2,
      },
    ],
    2: [
      {
        name: 'Deft Explorer & Fighting Style',
        summary:
          'Gain Expertise in one skill, two extra languages, and a Fighting Style feat.',
        choiceKind: 'fighting-style',
        choiceCount: 1,
      },
    ],
    5: [
      {
        name: 'Extra Attack',
        summary: 'Attack twice whenever you take the Attack action.',
      },
    ],
    6: [
      {
        name: 'Roving',
        summary:
          '+10 ft Speed while not wearing Heavy Armor, plus Climb and Swim Speeds equal to your Speed.',
      },
    ],
    9: [
      {
        name: 'Expertise (9th Level)',
        summary: 'Gain Expertise in two additional proficient skills.',
      },
    ],
    10: [
      {
        name: 'Tireless',
        summary:
          'Grant yourself 1d8 + WIS Temp HP as a Magic action and reduce Exhaustion by 1 on a Short Rest.',
      },
    ],
    13: [
      {
        name: 'Relentless Hunter',
        summary: 'Taking damage cannot break your Concentration on Hunter’s Mark.',
      },
    ],
    14: [
      {
        name: 'Nature’s Veil',
        summary:
          'Bonus Action to become Invisible until the end of your next turn (WIS mod uses per Long Rest).',
      },
    ],
    17: [
      {
        name: 'Precise Hunter',
        summary:
          'You have Advantage on attack rolls against the creature currently marked by your Hunter’s Mark.',
      },
    ],
    18: [
      {
        name: 'Feral Senses',
        summary: 'Gain Blindsight out to 30 feet.',
      },
    ],
    20: [
      {
        name: 'Foe Slayer',
        summary: 'Your Hunter’s Mark extra damage die increases from d6 to d10.',
      },
    ],
  },
  rogue: {
    1: [
      {
        name: 'Expertise, Sneak Attack (1d6) & Thieves’ Cant',
        summary:
          'Expertise in two skills, +1d6 Sneak Attack (scales every odd level), and Thieves’ Cant.',
      },
      {
        name: 'Weapon Mastery',
        summary: 'Master two Finesse or Light/Ranged weapons (e.g. Vex and Nick).',
        choiceKind: 'weapon-mastery',
        choiceCount: 2,
      },
    ],
    2: [
      {
        name: 'Cunning Action',
        summary: 'Dash, Disengage, or Hide as a Bonus Action.',
      },
    ],
    3: [
      {
        name: 'Steady Aim & Sneak Attack (2d6)',
        summary:
          'Bonus Action (with 0 movement) for Advantage on your next attack this turn.',
      },
    ],
    5: [
      {
        name: 'Cunning Strike & Uncanny Dodge (3d6)',
        summary:
          'Trade Sneak Attack dice for Poison, Trip, or Withdraw; Reaction to halve attack damage.',
      },
    ],
    6: [
      {
        name: 'Expertise (6th Level)',
        summary: 'Gain Expertise in two additional proficient skills.',
      },
    ],
    7: [
      {
        name: 'Evasion & Reliable Talent (4d6)',
        summary:
          'Take 0 damage on successful DEX saves; treat any d20 roll of 9 or lower as a 10 on proficient ability checks.',
      },
    ],
    11: [
      {
        name: 'Improved Cunning Strike (6d6)',
        summary: 'Apply up to two Cunning Strike effects on a single Sneak Attack.',
      },
    ],
    14: [
      {
        name: 'Devious Strikes',
        summary: 'Unlock Daze, Knock Out, and Obscure Cunning Strike options.',
      },
    ],
    15: [
      {
        name: 'Slippery Mind (2024)',
        summary: 'Gain proficiency in both Wisdom and Charisma saving throws.',
      },
    ],
    18: [
      {
        name: 'Elusive',
        summary:
          'No attack roll can have Advantage against you while you aren’t Incapacitated.',
      },
    ],
    20: [
      {
        name: 'Stroke of Luck',
        summary:
          'Turn a failed D20 Test into a natural 20 once per Short or Long Rest.',
      },
    ],
  },
  sorcerer: {
    1: [
      {
        name: 'Innate Sorcery',
        summary:
          'Bonus Action for 1 minute: +1 Sorcerer spell save DC and Advantage on Sorcerer spell attack rolls (2/LR).',
      },
    ],
    2: [
      {
        name: 'Font of Magic & Metamagic',
        summary:
          'Sorcery Points equal to Sorcerer level plus two Metamagic options starting at Level 2.',
      },
    ],
    5: [
      {
        name: 'Sorcerous Restoration',
        summary:
          'Regain Sorcery Points equal to half your Sorcerer level on a Short Rest once per Long Rest.',
      },
    ],
    7: [
      {
        name: 'Sorcery Incarnate',
        summary:
          'Spend 2 Sorcery Points to activate Innate Sorcery and apply up to two Metamagic options per spell while active.',
      },
    ],
    10: [
      {
        name: 'Metamagic Expansion (10th Level)',
        summary: 'Learn two additional Metamagic options.',
      },
    ],
    17: [
      {
        name: 'Metamagic Expansion (17th Level)',
        summary: 'Learn two additional Metamagic options (6 total).',
      },
    ],
    20: [
      {
        name: 'Arcane Apotheosis',
        summary:
          'While Innate Sorcery is active, use one Metamagic option per turn without spending Sorcery Points.',
      },
    ],
  },
  warlock: {
    1: [
      {
        name: 'Eldritch Invocations (1st Level)',
        summary:
          'Choose your first Eldritch Invocation at Level 1 (including Pact of the Blade, Chain, or Tome).',
      },
    ],
    2: [
      {
        name: 'Magical Cunning & Invocations (3 Total)',
        summary:
          'Perform a 1-minute rite once per Long Rest to regain half your Pact Magic spell slots; gain two more Invocations.',
      },
    ],
    9: [
      {
        name: 'Contact Patron',
        summary:
          'Always have Contact Other Plane prepared and cast it once per Long Rest automatically succeeding.',
      },
    ],
    11: [
      {
        name: 'Mystic Arcanum (6th Level)',
        summary: 'Gain one 6th-level Warlock spell castable once per Long Rest.',
      },
    ],
    13: [
      {
        name: 'Mystic Arcanum (7th Level)',
        summary: 'Gain one 7th-level Warlock spell castable once per Long Rest.',
      },
    ],
    15: [
      {
        name: 'Mystic Arcanum (8th Level)',
        summary: 'Gain one 8th-level Warlock spell castable once per Long Rest.',
      },
    ],
    17: [
      {
        name: 'Mystic Arcanum (9th Level)',
        summary: 'Gain one 9th-level Warlock spell castable once per Long Rest.',
      },
    ],
    20: [
      {
        name: 'Eldritch Master',
        summary:
          'Magical Cunning now restores ALL expended Pact Magic spell slots.',
      },
    ],
  },
  wizard: {
    1: [
      {
        name: 'Ritual Adept & Arcane Recovery',
        summary:
          'Cast any Ritual spell in your spellbook as a ritual; recover spell slots totaling ceil(Wizard level / 2) on a Short Rest.',
      },
    ],
    2: [
      {
        name: 'Scholar (Expertise)',
        summary:
          'Gain Expertise in one Intelligence-based skill (Arcana, History, Investigation, Medicine, Nature, or Religion).',
      },
    ],
    5: [
      {
        name: 'Memorize Spell',
        summary:
          'Swap one prepared Wizard spell from your spellbook on a Short Rest.',
      },
    ],
    18: [
      {
        name: 'Spell Mastery',
        summary:
          'Cast one chosen 1st-level and one 2nd-level Wizard spell at will without expending spell slots.',
      },
    ],
    20: [
      {
        name: 'Signature Spells',
        summary:
          'Two 3rd-level Wizard spells are always prepared and castable once each per Short/Long Rest without slots.',
      },
    ],
  },
  artificer: {
    1: [
      {
        name: 'Tinker’s Magic & Magical Tinkering',
        summary:
          'Imbue mundane gear with minor arcane effects and craft temporary adventuring gear.',
      },
    ],
    2: [
      {
        name: 'Replicate Magic Item (Plans)',
        summary:
          'Learn magic item plans and manifest active replicated magic items after each Long Rest.',
      },
    ],
    3: [
      {
        name: 'Right Tool for the Job',
        summary: 'Manifest artisan’s tools magically when needed.',
      },
    ],
    6: [
      {
        name: 'Tool Expertise',
        summary: 'Double Proficiency Bonus on all proficient tool checks.',
      },
    ],
    7: [
      {
        name: 'Flash of Genius',
        summary:
          'Reaction to add your INT modifier to an ability check or saving throw within 30 ft (INT mod/LR).',
      },
    ],
    10: [
      {
        name: 'Magic Item Adept',
        summary:
          'Attune to up to 4 magic items at once and craft Common/Uncommon items faster.',
      },
    ],
    11: [
      {
        name: 'Spell-Storing Item',
        summary:
          'Store a 1st- to 3rd-level Artificer spell in an object for 2 × INT mod castings.',
      },
    ],
    14: [
      {
        name: 'Magic Item Savant',
        summary:
          'Attune to up to 5 magic items at once and ignore class/species/level attunement prerequisites.',
      },
    ],
    18: [
      {
        name: 'Magic Item Master',
        summary: 'Attune to up to 6 magic items at once.',
      },
    ],
    20: [
      {
        name: 'Soul of Artifice',
        summary:
          '+1 to all saving throws per attuned magic item and expend an active item plan to drop to 1 HP instead of 0.',
      },
    ],
  },
};

function get5e2024ClassProgressionFeatures(
  classId: string,
  classLevel: number,
  options?: {
    isMulticlassFirstLevel?: boolean;
    subclassUnlockLevel?: number;
    subclassName?: string;
  }
): ClassLevelFeatureSpec[] {
  const features: ClassLevelFeatureSpec[] = [];
  const clsKey = classId.split('-').slice(1).join('-');
  const subclassLvl = options?.subclassUnlockLevel ?? 3;
  const isThirdCaster = isThirdCasterSub(options?.subclassName);

  // Level 1 core traits / multiclass proficiencies & Level 1 Spellcasting (including 2024 Paladin & Ranger!)
  if (classLevel === 1) {
    if (options?.isMulticlassFirstLevel) {
      const rule = MULTICLASS_RULES[classId];
      features.push({
        id: `${classId}-mc-prof`,
        name: 'Multiclass Proficiencies Gained',
        level: 1,
        summary:
          rule?.proficienciesGained.join(' · ') ?? 'Multiclass training applied.',
        choiceKind: rule?.grantsSkillChoice ? 'multiclass-skill' : undefined,
        choiceCount: rule?.grantsSkillChoice ? 1 : undefined,
      });
    } else {
      features.push({
        id: `${classId}-core-traits`,
        name: `Core ${clsKey[0].toUpperCase() + clsKey.slice(1)} Traits`,
        level: 1,
        summary:
          'Primary 2024 class hit die, saving throw proficiencies, weapon/armor training, and starting skills.',
      });
    }

    if (
      DND5E_2024_FULL_CASTERS.has(clsKey) ||
      clsKey === 'paladin' ||
      clsKey === 'ranger' ||
      clsKey === 'artificer'
    ) {
      features.push({
        id: `${classId}-spellcasting-1`,
        name:
          clsKey === 'warlock'
            ? 'Pact Magic'
            : clsKey === 'paladin' || clsKey === 'ranger'
              ? 'Spellcasting (2024)'
              : 'Spellcasting',
        level: 1,
        summary:
          clsKey === 'warlock'
            ? 'Cast Warlock spells with Pact Magic slots that recharge on a Short or Long Rest.'
            : 'Prepare Level 1 spells and cantrips for your D&D 5.5e (2024) casting class.',
        choiceKind: 'spells',
        choiceCount: 2,
      });
    }
  }

  // Class-specific authentic 2024 PHB milestones for this exact level
  const milestoneList = DND5E_2024_CLASS_MILESTONES[clsKey]?.[classLevel] ?? [];
  milestoneList.forEach((m, idx) => {
    features.push({
      id: `${classId}-2024-l${classLevel}-${idx}`,
      name: m.name,
      level: classLevel,
      summary: m.summary,
      choiceKind: m.choiceKind,
      choiceCount: m.choiceCount,
    });
  });

  // Subclass unlock at Level 3 for ALL 2024 classes
  if (classLevel === subclassLvl) {
    features.push({
      id: `${classId}-subclass-${classLevel}`,
      name: 'Subclass Selection',
      level: classLevel,
      summary:
        'Choose your D&D 5.5e (2024) subclass specialization at Level 3 and unlock its signature features.',
      choiceKind: 'subclass',
      choiceCount: 1,
    });
  }

  // ASI / Feat Milestones (Fighter: 4,6,8,12,14,16,19; Rogue: 4,8,10,12,16,19; All others: 4,8,12,16,19; Level 19 = Epic Boon Feat)
  const asiLevels =
    clsKey === 'fighter'
      ? [4, 6, 8, 12, 14, 16, 19]
      : clsKey === 'rogue'
        ? [4, 8, 10, 12, 16, 19]
        : [4, 8, 12, 16, 19];
  if (asiLevels.includes(classLevel)) {
    features.push({
      id: `${classId}-asi-feat-${classLevel}`,
      name:
        classLevel === 19
          ? 'Epic Boon Feat'
          : 'Ability Score Improvement or Feat',
      level: classLevel,
      summary:
        classLevel === 19
          ? 'Select an Epic Boon Feat (2024 PHB) or another Feat of your choice (+1 ability up to max 30 for Epic Boons).'
          : 'Increase one ability score by +2 (or two by +1, max 20), or select a General/Fighting Style Feat.',
      choiceKind: 'asi-feat',
      choiceCount: 1,
    });
  }

  // Spellcasting choices above Level 1 (Full casters, Paladin/Ranger/Artificer L2+, Eldritch Knight/Arcane Trickster L3+)
  const unlocksSpellsAtLevel =
    (classLevel > 1 &&
      (DND5E_2024_FULL_CASTERS.has(clsKey) ||
        clsKey === 'paladin' ||
        clsKey === 'ranger' ||
        clsKey === 'artificer')) ||
    (isThirdCaster && classLevel >= 3);

  if (unlocksSpellsAtLevel) {
    features.push({
      id: `${classId}-spells-lvl-${classLevel}`,
      name:
        isThirdCaster && classLevel === 3
          ? 'Subclass Spellcasting Unlocked'
          : 'Spells Prepared & Swaps',
      level: classLevel,
      summary:
        isThirdCaster && classLevel === 3
          ? 'Unlock Wizard spellcasting (Cantrips and 1st-level spells) through your Eldritch Knight or Arcane Trickster subclass.'
          : 'Prepare additional spells unlocked at this level or swap an existing prepared spell.',
      choiceKind: 'spells',
      choiceCount: 1,
    });
  }

  return features;
}

/**
 * Returns the class features unlocked at a specific class level across all 4 editions,
 * strictly isolated by ruleset so 5e, 5.5e, PF1e, and PF2e features never cross over.
 */
export function getClassProgressionFeatures(
  classId: string,
  system: GameSystem,
  classLevel: number,
  options?: { isMulticlassFirstLevel?: boolean; subclassUnlockLevel?: number; subclassName?: string }
): ClassLevelFeatureSpec[] {
  if (system === 'pf1e') {
    return getPf1eClassProgressionFeatures(classId, classLevel, options);
  }
  if (system === 'pf2e') {
    return getPf2eClassProgressionFeatures(classId, classLevel, options);
  }
  if (system === '5e-2014') {
    return get5e2014ClassProgressionFeatures(classId, classLevel, options);
  }
  return get5e2024ClassProgressionFeatures(classId, classLevel, options);
}

/**
 * Generates a summary list of upcoming features for the D&D Beyond "Available at Higher Levels (N) +" accordion.
 */
export function getHigherLevelFeatures(
  classId: string,
  system: GameSystem,
  currentClassLevel: number,
  subclassUnlockLevel = 3
): ClassLevelFeatureSpec[] {
  const upcoming: ClassLevelFeatureSpec[] = [];
  for (let lvl = currentClassLevel + 1; lvl <= Math.min(20, currentClassLevel + 8); lvl++) {
    const list = getClassProgressionFeatures(classId, system, lvl, {
      subclassUnlockLevel,
    });
    for (const item of list) {
      if (item.choiceKind !== 'spells') {
        upcoming.push(item);
      }
    }
  }
  return upcoming;
}
