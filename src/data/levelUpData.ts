import type { AbilityKey, GameSystem } from '../types/ttrpg';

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

export interface FeatOption {
  id: string;
  name: string;
  systems: GameSystem[];
  category: 'General' | 'Combat' | 'Magic' | 'Origin';
  summary: string;
  hpPerLevelBonus?: number;
  initiativeBonus?: number;
  acBonus?: number;
  abilityBonus?: Partial<Record<AbilityKey, number>>;
}

export interface SimpleChoiceOption {
  id: string;
  name: string;
  summary: string;
}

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

  // === Pathfinder 1e ===
  'pf1e-fighter': {
    classId: 'pf1e-fighter',
    system: 'pf1e',
    prereqLabel: 'No Ability Prerequisite (PF1e Open Multiclass)',
    proficienciesGained: ['All Armor & Shields (incl. Tower)', 'Simple & Martial Weapons', 'Fighter Class Skills'],
    casterWeight: 'none',
    notes: 'Stacks +1 Full BAB, +2 Base Fortitude, d10 Hit Die, and grants a Level 1 Bonus Combat Feat.',
  },
  'pf1e-magus': {
    classId: 'pf1e-magus',
    system: 'pf1e',
    prereqLabel: 'No Ability Prerequisite (PF1e Open Multiclass)',
    proficienciesGained: ['Light Armor', 'Simple & Martial Weapons', 'Magus Class Skills'],
    casterWeight: 'half',
    notes: 'Stacks 3/4 BAB (+0 at lvl 1), +2 Base Fortitude & +2 Base Will, Arcane Pool, and separate Magus Spellcasting.',
  },
  'pf1e-wizard': {
    classId: 'pf1e-wizard',
    system: 'pf1e',
    prereqLabel: 'No Ability Prerequisite (PF1e Open Multiclass)',
    proficienciesGained: ['Arcane Bond', 'Scribe Scroll', 'Wizard Class Skills'],
    casterWeight: 'full',
    notes: 'Stacks +2 Base Will save, separate Wizard Caster Level 1 spellbook, and Arcane School power.',
  },
  'pf1e-barbarian': {
    classId: 'pf1e-barbarian',
    system: 'pf1e',
    prereqLabel: 'No Ability Prerequisite (PF1e Open Multiclass)',
    proficienciesGained: ['Light & Medium Armor', 'Shields', 'Simple & Martial Weapons', 'Fast Movement (+10 ft)'],
    casterWeight: 'none',
    notes: 'Stacks +1 Full BAB, +2 Base Fortitude, d12 Hit Die, Fast Movement, and 4 + CON rounds of Rage.',
  },
  'pf1e-paladin': {
    classId: 'pf1e-paladin',
    system: 'pf1e',
    prereqLabel: 'No Ability Prerequisite (Lawful Good · PF1e Open Multiclass)',
    proficienciesGained: ['All Armor & Shields', 'Simple & Martial Weapons', 'Smite Evil 1/day'],
    casterWeight: 'none',
    notes: 'Stacks +1 Full BAB, +2 Base Fortitude & +2 Base Will, Smite Evil, and Divine Grace at Paladin 2.',
  },
  'pf1e-alchemist': {
    classId: 'pf1e-alchemist',
    system: 'pf1e',
    prereqLabel: 'No Ability Prerequisite (PF1e Open Multiclass)',
    proficienciesGained: ['Light Armor', 'Simple Weapons & Bombs', 'Mutagen & Extracts'],
    casterWeight: 'half',
    notes: 'Stacks +2 Base Fortitude & +2 Base Reflex, Mutagen (+4 physical stat), Bombs (1d6+INT), and 1st-level Extracts.',
  },
  'pf1e-bloodrager': {
    classId: 'pf1e-bloodrager',
    system: 'pf1e',
    prereqLabel: 'No Ability Prerequisite (PF1e Open Multiclass)',
    proficienciesGained: ['Light & Medium Armor', 'Shields', 'Simple & Martial Weapons', 'Bloodline Power'],
    casterWeight: 'none',
    notes: 'Stacks +1 Full BAB, +2 Base Fortitude, Fast Movement, Bloodrage, and Level 1 Bloodline Power.',
  },

  // === Pathfinder 2e Remaster ===
  'pf2e-fighter': {
    classId: 'pf2e-fighter',
    system: 'pf2e',
    prereq: { abilities: ['str', 'dex'], mode: 'and', minScore: 14 },
    prereqLabel: 'STR +2 and DEX +2 (Archetype Dedication)',
    proficienciesGained: ['Trained in Simple & Martial Weapons', 'Trained in Acrobatics or Athletics'],
    grantsSkillChoice: true,
    casterWeight: 'none',
    dedicationSummary: 'Fighter Dedication: Become Trained in Simple/Martial weapons and Acrobatics or Athletics; unlocks Fighter Archetype feats.',
    notes: 'PF2e multiclassing uses Archetype Dedication Feats instead of splitting class levels. Advances your primary class level and HP.',
  },
  'pf2e-cleric': {
    classId: 'pf2e-cleric',
    system: 'pf2e',
    prereq: { abilities: ['wis'], mode: 'and', minScore: 14 },
    prereqLabel: 'WIS +2 (Archetype Dedication)',
    proficienciesGained: ['Trained in Divine Spellcasting', 'Trained in Religion & Deity Skill', '2 Divine Cantrips'],
    casterWeight: 'half',
    dedicationSummary: 'Cleric Dedication: Cast 2 Divine cantrips per day, become Trained in Religion, and adopt your deity’s edicts and anathema.',
    notes: 'PF2e multiclassing uses Archetype Dedication Feats while advancing your primary class level and HP.',
  },
  'pf2e-wizard': {
    classId: 'pf2e-wizard',
    system: 'pf2e',
    prereq: { abilities: ['int'], mode: 'and', minScore: 14 },
    prereqLabel: 'INT +2 (Archetype Dedication)',
    proficienciesGained: ['Trained in Arcane Spellcasting', 'Trained in Arcana', 'Arcane Spellbook & 2 Cantrips'],
    casterWeight: 'half',
    dedicationSummary: 'Wizard Dedication: Gain an arcane spellbook with 4 cantrips (prepare 2/day) and become Trained in Arcana.',
    notes: 'PF2e multiclassing uses Archetype Dedication Feats while advancing your primary class level and HP.',
  },
  'pf2e-barbarian': {
    classId: 'pf2e-barbarian',
    system: 'pf2e',
    prereq: { abilities: ['str', 'con'], mode: 'and', minScore: 14 },
    prereqLabel: 'STR +2 and CON +2 (Archetype Dedication)',
    proficienciesGained: ['Trained in Athletics', 'Rage Action (+2 melee damage & temp HP)', 'Choose Instinct'],
    casterWeight: 'none',
    dedicationSummary: 'Barbarian Dedication: Become Trained in Athletics, select an Instinct, and gain the Rage action.',
    notes: 'PF2e multiclassing uses Archetype Dedication Feats while advancing your primary class level and HP.',
  },
  'pf2e-champion': {
    classId: 'pf2e-champion',
    system: 'pf2e',
    prereq: { abilities: ['str', 'cha'], mode: 'and', minScore: 14 },
    prereqLabel: 'STR +2 and CHA +2 (Archetype Dedication)',
    proficienciesGained: ['Trained in Light, Medium & Heavy Armor', 'Trained in Religion & Deity Skill', 'Choose Champion Cause'],
    casterWeight: 'none',
    dedicationSummary: 'Champion Dedication: Gain Heavy Armor training, select a Champion Cause, and unlock Champion’s Reaction at Level 6.',
    notes: 'PF2e multiclassing uses Archetype Dedication Feats while advancing your primary class level and HP.',
  },
  'pf2e-magus': {
    classId: 'pf2e-magus',
    system: 'pf2e',
    prereq: { abilities: ['str', 'int'], mode: 'and', minScore: 14 },
    prereqLabel: 'STR +2 (or DEX +2) and INT +2 (Archetype Dedication)',
    proficienciesGained: ['Trained in Arcana', 'Arcane Spellbook (4 Cantrips, 2/day)', 'Spellstriker Access (Lvl 4)'],
    casterWeight: 'half',
    dedicationSummary: 'Magus Dedication: Gain Arcane cantrip spellcasting and unlock Spellstrike via Magus Archetype feats.',
    notes: 'PF2e multiclassing uses Archetype Dedication Feats while advancing your primary class level and HP.',
  },
  'pf2e-kineticist': {
    classId: 'pf2e-kineticist',
    system: 'pf2e',
    prereq: { abilities: ['con'], mode: 'and', minScore: 14 },
    prereqLabel: 'CON +2 (Archetype Dedication)',
    proficienciesGained: ['Trained in Kineticist Class DC', 'Channel Elements & Elemental Blast', 'Choose 1 Kinetic Gate'],
    casterWeight: 'none',
    dedicationSummary: 'Kineticist Dedication: Open a single elemental gate and gain Channel Elements & Elemental Blast.',
    notes: 'PF2e multiclassing uses Archetype Dedication Feats while advancing your primary class level and HP.',
  },
};

export const FIGHTING_STYLE_OPTIONS: SimpleChoiceOption[] = [
  { id: 'fs-defense', name: 'Defense', summary: '+1 bonus to Armor Class while wearing armor.' },
  { id: 'fs-dueling', name: 'Dueling', summary: '+2 bonus to damage rolls with a one-handed melee weapon and no other weapons.' },
  { id: 'fs-great-weapon', name: 'Great Weapon Fighting', summary: 'Treat 1s and 2s on two-handed melee damage dice as 3s (2024) or reroll (2014).' },
  { id: 'fs-archery', name: 'Archery', summary: '+2 bonus to attack rolls made with ranged weapons.' },
  { id: 'fs-protection', name: 'Protection', summary: 'Use Reaction with a shield to impose Disadvantage on attacks targeting an adjacent ally.' },
  { id: 'fs-two-weapon', name: 'Two-Weapon Fighting', summary: 'Add your ability modifier to the damage of your off-hand Light weapon attack.' },
];

export const WEAPON_MASTERY_OPTIONS: SimpleChoiceOption[] = [
  { id: 'wm-sap', name: 'Sap (Longsword / Mace)', summary: 'Target has Disadvantage on its next attack roll before your next turn.' },
  { id: 'wm-vex', name: 'Vex (Rapier / Shortsword / Shortbow)', summary: 'Gain Advantage on your next attack roll against that creature before end of next turn.' },
  { id: 'wm-nick', name: 'Nick (Dagger / Scimitar)', summary: 'Make the extra Light weapon attack as part of the Attack action instead of a Bonus Action.' },
  { id: 'wm-topple', name: 'Topple (Quarterstaff / Battleaxe)', summary: 'Force a CON save or knock the target Prone on hit.' },
  { id: 'wm-slow', name: 'Slow (Javelin / Longbow)', summary: 'Reduce the hit creature’s Speed by 10 feet until the start of your next turn.' },
  { id: 'wm-graze', name: 'Graze (Greatsword / Glaive)', summary: 'On a missed attack roll, still deal damage equal to your attack ability modifier.' },
];

export const FEAT_OPTIONS: FeatOption[] = [
  {
    id: 'feat-tough',
    name: 'Tough',
    systems: ['5e-2014', '5e-2024', 'pf1e', 'pf2e'],
    category: 'General',
    summary: 'Your Hit Point maximum increases by +2 per character level (and +2 for every level gained hereafter).',
    hpPerLevelBonus: 2,
  },
  {
    id: 'feat-war-caster',
    name: 'War Caster',
    systems: ['5e-2014', '5e-2024'],
    category: 'Magic',
    summary: 'Advantage on CON saves to maintain Concentration; cast spells as opportunity attacks (+1 INT/WIS/CHA in 2024).',
  },
  {
    id: 'feat-alert',
    name: 'Alert',
    systems: ['5e-2014', '5e-2024'],
    category: 'Origin',
    summary: 'Add your Proficiency Bonus (or +5 in 2014) to Initiative rolls and swap Initiative with a willing ally.',
    initiativeBonus: 3,
  },
  {
    id: 'feat-sentinel',
    name: 'Sentinel',
    systems: ['5e-2014', '5e-2024'],
    category: 'Combat',
    summary: 'Opportunity attacks drop target Speed to 0; strike enemies that attack nearby allies.',
  },
  {
    id: 'feat-great-weapon-master',
    name: 'Great Weapon Master',
    systems: ['5e-2014', '5e-2024'],
    category: 'Combat',
    summary: 'Add Proficiency Bonus to Heavy weapon damage rolls and gain a Bonus Action strike on crits or kills.',
    abilityBonus: { str: 1 },
  },
  {
    id: 'feat-resilient-con',
    name: 'Resilient (Constitution)',
    systems: ['5e-2014', '5e-2024'],
    category: 'General',
    summary: 'Increase Constitution by +1 and gain proficiency in Constitution saving throws.',
    abilityBonus: { con: 1 },
  },
  {
    id: 'feat-power-attack',
    name: 'Power Attack',
    systems: ['pf1e'],
    category: 'Combat',
    summary: 'Take a -1 penalty on melee attacks for +2 damage (+3 two-handed), scaling every +4 BAB.',
  },
  {
    id: 'feat-spell-focus',
    name: 'Spell Focus (Evocation)',
    systems: ['pf1e'],
    category: 'Magic',
    summary: '+1 bonus to Difficulty Class for all saving throws against spells from your chosen school.',
  },
  {
    id: 'feat-fleet',
    name: 'Fleet',
    systems: ['pf2e'],
    category: 'General',
    summary: 'Your Speed increases by 5 feet.',
  },
  {
    id: 'feat-battle-medicine',
    name: 'Battle Medicine',
    systems: ['pf2e'],
    category: 'General',
    summary: '1-Action Medicine check to restore HP in combat without triggering Treat Wounds cooldown.',
  },
  {
    id: 'feat-keen-mind',
    name: 'Keen Mind',
    systems: ['5e-2014', '5e-2024'],
    category: 'General',
    summary: 'Increase Intelligence by +1 (unlocks additional language capacity if INT mod rises) and gain Study/Lore expertise.',
    abilityBonus: { int: 1 },
  },
  {
    id: 'feat-fey-touched-int',
    name: 'Fey Touched (Intelligence)',
    systems: ['5e-2014', '5e-2024'],
    category: 'Magic',
    summary: 'Increase Intelligence by +1 and learn Misty Step plus a 1st-level Divination or Enchantment spell.',
    abilityBonus: { int: 1 },
  },
  {
    id: 'feat-linguist',
    name: 'Linguist',
    systems: ['5e-2014', '5e-2024'],
    category: 'General',
    summary: 'Increase Intelligence by +1, craft written ciphers, and expand your language capacity with higher Intellect.',
    abilityBonus: { int: 1 },
  },
  {
    id: 'feat-cunning-scholar',
    name: 'Cunning Scholar (+2 INT Training)',
    systems: ['pf1e', 'pf2e'],
    category: 'General',
    summary: 'Intensive academic study grants +2 Intelligence (+1 INT mod), increasing skill ranks and bonus languages known.',
    abilityBonus: { int: 2 },
  },
  {
    id: 'feat-reactive-strike',
    name: 'Reactive Strike',
    systems: ['pf2e'],
    category: 'Combat',
    summary: 'Use your Reaction to lash out when an enemy within reach uses a manipulate or move action.',
  },
];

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

/**
 * Returns the class features unlocked at a specific class level across all 4 editions,
 * including interactive choices (blue `!` indicators in D&D Beyond style).
 */
export function getClassProgressionFeatures(
  classId: string,
  system: GameSystem,
  classLevel: number,
  options?: { isMulticlassFirstLevel?: boolean; subclassUnlockLevel?: number }
): ClassLevelFeatureSpec[] {
  const features: ClassLevelFeatureSpec[] = [];
  const is5e = system === '5e-2014' || system === '5e-2024';
  const is2024 = system === '5e-2024';
  const isPf1 = system === 'pf1e';
  const isPf2 = system === 'pf2e';
  const clsKey = classId.split('-').slice(1).join('-'); // fighter, wizard, paladin, cleric, rogue, barbarian, bard, druid, monk, ranger, sorcerer, warlock, artificer, magus, alchemist, bloodrager, champion, kineticist
  const subclassLvl =
    options?.subclassUnlockLevel ??
    (is2024
      ? 3
      : isPf1 || isPf2
        ? 1
        : clsKey === 'cleric' || clsKey === 'sorcerer' || clsKey === 'warlock'
          ? 1
          : clsKey === 'wizard' || clsKey === 'druid'
            ? 2
            : 3);

  // PF2e Multiclass Archetype Dedication flow
  if (isPf2 && options?.isMulticlassFirstLevel) {
    const rule = MULTICLASS_RULES[classId];
    features.push({
      id: `${classId}-dedication`,
      name: `${clsKey[0].toUpperCase() + clsKey.slice(1)} Dedication (Multiclass Archetype)`,
      level: classLevel,
      summary: rule?.dedicationSummary ?? 'Gain multiclass archetype dedication proficiencies and unlock archetype feats.',
      choiceKind: rule?.grantsSkillChoice ? 'multiclass-skill' : 'pf2e-dedication',
      choiceCount: 1,
    });
    if (clsKey === 'cleric' || clsKey === 'wizard' || clsKey === 'magus') {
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

  // Level 1 (including Multiclass Level 1)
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

    if (clsKey === 'fighter') {
      features.push({
        id: `${classId}-second-wind`,
        name: 'Second Wind',
        level: 1,
        summary: 'Bonus Action to regain 1d10 + Fighter level Hit Points.',
      });
      if (is5e) {
        features.push({
          id: `${classId}-fighting-style`,
          name: 'Fighting Style',
          level: 1,
          summary: 'Adopt a martial Fighting Style specialization.',
          choiceKind: 'fighting-style',
          choiceCount: 1,
        });
      }
      if (is2024) {
        features.push({
          id: `${classId}-weapon-mastery`,
          name: 'Weapon Mastery',
          level: 1,
          summary: 'Choose mastery properties for your signature weapons.',
          choiceKind: 'weapon-mastery',
          choiceCount: 2,
        });
      }
      if (isPf1) {
        features.push({
          id: `${classId}-bonus-feat-1`,
          name: 'Fighter Bonus Combat Feat',
          level: 1,
          summary: 'Gain a bonus Combat Feat at Fighter Level 1.',
          choiceKind: 'asi-feat',
          choiceCount: 1,
        });
      }
    }

    if (clsKey === 'paladin') {
      features.push({
        id: `${classId}-lay-on-hands`,
        name: 'Lay On Hands',
        level: 1,
        summary: 'Healing pool equal to 5 × Paladin level; restore HP as a Bonus Action (2024).',
      });
      features.push({
        id: `${classId}-spellcasting-1`,
        name: 'Spellcasting',
        level: 1,
        summary: 'Prepare divine Paladin spells and cast using Charisma.',
        choiceKind: 'spells',
        choiceCount: 2,
      });
      if (is2024) {
        features.push({
          id: `${classId}-weapon-mastery`,
          name: 'Weapon Mastery',
          level: 1,
          summary: 'Unlock mastery properties on two melee weapons (e.g. Sap, Slow, Topple).',
          choiceKind: 'weapon-mastery',
          choiceCount: 2,
        });
      }
    }

    if (clsKey === 'rogue') {
      features.push({
        id: `${classId}-sneak-attack`,
        name: 'Sneak Attack (1d6)',
        level: 1,
        summary: 'Deal +1d6 extra precision damage once per turn when you have Advantage or an adjacent ally.',
      });
      if (is2024) {
        features.push({
          id: `${classId}-weapon-mastery`,
          name: 'Weapon Mastery',
          level: 1,
          summary: 'Master two finesse or ranged weapons (e.g. Vex and Nick).',
          choiceKind: 'weapon-mastery',
          choiceCount: 2,
        });
      }
    }

    if (
      clsKey === 'wizard' ||
      clsKey === 'cleric' ||
      clsKey === 'magus' ||
      clsKey === 'bard' ||
      clsKey === 'druid' ||
      clsKey === 'sorcerer' ||
      clsKey === 'warlock' ||
      clsKey === 'artificer' ||
      clsKey === 'alchemist'
    ) {
      features.push({
        id: `${classId}-spellcasting-1`,
        name:
          clsKey === 'magus'
            ? 'Magus Spellcasting & Arcane Pool'
            : clsKey === 'warlock'
              ? 'Pact Magic & Invocations'
              : clsKey === 'alchemist'
                ? 'Alchemy, Extracts & Bombs'
                : 'Spellcasting',
        level: 1,
        summary: 'Learn and prepare Level 1 spells, cantrips, or extracts for your casting tradition.',
        choiceKind: 'spells',
        choiceCount: 2,
      });
    }

    if (clsKey === 'barbarian' || clsKey === 'bloodrager') {
      features.push({
        id: `${classId}-rage-1`,
        name: clsKey === 'bloodrager' ? 'Bloodrage & Bloodline Power' : 'Rage',
        level: 1,
        summary: 'Enter a primal battle fury granting bonus melee damage and damage resistance or temp HP.',
      });
      if (is2024) {
        features.push({
          id: `${classId}-weapon-mastery`,
          name: 'Weapon Mastery',
          level: 1,
          summary: 'Master two melee weapons (e.g. Cleave, Graze, Topple).',
          choiceKind: 'weapon-mastery',
          choiceCount: 2,
        });
      }
    }

    if (clsKey === 'ranger') {
      features.push({
        id: `${classId}-favored-enemy`,
        name: is2024 ? 'Favored Enemy & Spellcasting' : 'Favored Enemy & Deft Explorer',
        level: 1,
        summary: is2024
          ? 'Always have Hunter’s Mark prepared with free castings and Level 1 Ranger spells.'
          : 'Track prey across wilderness terrain and gain Expertise via Deft Explorer.',
        choiceKind: is2024 ? 'spells' : undefined,
        choiceCount: is2024 ? 2 : undefined,
      });
      if (is2024) {
        features.push({
          id: `${classId}-weapon-mastery`,
          name: 'Weapon Mastery',
          level: 1,
          summary: 'Master two ranged or finesse weapons (e.g. Vex, Nick, Slow).',
          choiceKind: 'weapon-mastery',
          choiceCount: 2,
        });
      }
    }

    if (clsKey === 'monk') {
      features.push({
        id: `${classId}-martial-arts`,
        name: 'Martial Arts & Unarmored Defense',
        level: 1,
        summary: 'Bonus Action unarmed strikes with scaling Martial Arts die and AC 10 + DEX + WIS.',
      });
    }

    if (clsKey === 'champion') {
      features.push({
        id: `${classId}-champion-aura`,
        name: 'Champion’s Aura & Reaction',
        level: 1,
        summary: 'Protect allies within 15 ft using your Cause reaction and Lay on Hands devotion spell.',
      });
    }

    if (clsKey === 'kineticist') {
      features.push({
        id: `${classId}-kinetic-aura`,
        name: 'Channel Elements & Kinetic Gate',
        level: 1,
        summary: 'Open your elemental gate for at-will Elemental Blasts and 1st-level Impulses.',
      });
    }
  }

  // Level 2+ Class Progression
  if (classLevel === 2) {
    if (clsKey === 'fighter') {
      features.push({
        id: `${classId}-action-surge`,
        name: isPf1 ? 'Bravery (+1 vs Fear) & Bonus Feat' : 'Action Surge',
        level: 2,
        summary: isPf1
          ? '+1 Will save vs fear effects plus a Fighter Bonus Combat Feat.'
          : 'Take one additional Action on your turn once per Short or Long Rest.',
        choiceKind: isPf1 ? 'asi-feat' : undefined,
        choiceCount: isPf1 ? 1 : undefined,
      });
    } else if (clsKey === 'paladin') {
      features.push({
        id: `${classId}-fighting-style-2`,
        name: isPf1 ? 'Divine Grace & Lay on Hands' : 'Fighting Style & Paladin’s Smite',
        level: 2,
        summary: isPf1
          ? 'Add CHA modifier to all saving throws and unlock Lay on Hands healing.'
          : 'Always have Divine Smite prepared and choose a Fighting Style.',
        choiceKind: isPf1 ? undefined : 'fighting-style',
        choiceCount: isPf1 ? undefined : 1,
      });
    } else if (clsKey === 'ranger') {
      features.push({
        id: `${classId}-ranger-fighting-style-2`,
        name: 'Fighting Style & Deft Explorer',
        level: 2,
        summary: 'Adopt a combat Fighting Style (e.g. Archery or Two-Weapon Fighting) and expand Ranger spells.',
        choiceKind: 'fighting-style',
        choiceCount: 1,
      });
    } else if (clsKey === 'barbarian') {
      features.push({
        id: `${classId}-reckless-attack`,
        name: 'Reckless Attack & Danger Sense',
        level: 2,
        summary: 'Gain Advantage on STR melee attacks and Advantage on DEX saves against visible threats.',
      });
    } else if (clsKey === 'bard') {
      features.push({
        id: `${classId}-jack-of-all-trades`,
        name: 'Jack of All Trades & Expertise',
        level: 2,
        summary: 'Add half Proficiency Bonus to unproficient ability checks and gain Expertise in two skills.',
      });
    } else if (clsKey === 'druid') {
      features.push({
        id: `${classId}-wild-shape`,
        name: 'Wild Shape',
        level: 2,
        summary: 'Transform into beasts or channel Wild Companion / Starry Form / Symbiotic Entity.',
      });
    } else if (clsKey === 'monk') {
      features.push({
        id: `${classId}-focus-points`,
        name: is2024 ? 'Monk’s Focus & Unarmored Movement' : 'Ki & Unarmored Movement',
        level: 2,
        summary: 'Unlock Flurry of Blows, Patient Defense, Step of the Wind, and +10 ft movement speed.',
      });
    } else if (clsKey === 'sorcerer') {
      features.push({
        id: `${classId}-metamagic`,
        name: is2024 ? 'Font of Magic & Metamagic' : 'Font of Magic (Sorcery Points)',
        level: 2,
        summary: 'Channel Sorcery Points to reshape spells or synthesize flexible spell slots.',
      });
    } else if (clsKey === 'warlock') {
      features.push({
        id: `${classId}-invocations`,
        name: 'Eldritch Invocations & Magical Cunning',
        level: 2,
        summary: 'Gain additional Eldritch Invocations (e.g. Agonizing Blast, Repelling Blast, Devil’s Sight).',
      });
    } else if (clsKey === 'artificer') {
      features.push({
        id: `${classId}-infusions`,
        name: is2024 ? 'Replicate Magic Item (Plans)' : 'Infuse Item',
        level: 2,
        summary: 'Imbue mundane weapons, armor, and wondrous items with active arcane magic.',
      });
    } else if (clsKey === 'rogue') {
      features.push({
        id: `${classId}-cunning-action`,
        name: 'Cunning Action',
        level: 2,
        summary: 'Dash, Disengage, or Hide as a Bonus Action on each turn.',
      });
    } else if (clsKey === 'wizard') {
      features.push({
        id: `${classId}-scholar`,
        name: is2024 ? 'Scholar (Expertise)' : 'Arcane Tradition Feature',
        level: 2,
        summary: is2024
          ? 'Gain Expertise in one Intelligence-based academic skill.'
          : 'Unlock your chosen Arcane School specialization.',
      });
    } else if (clsKey === 'cleric') {
      features.push({
        id: `${classId}-channel-divinity`,
        name: 'Channel Divinity',
        level: 2,
        summary: 'Harness divine energy to Turn Undead or invoke your Divine Spark.',
      });
    } else if (clsKey === 'magus') {
      features.push({
        id: `${classId}-spellstrike`,
        name: 'Spellstrike',
        level: 2,
        summary: 'Deliver touch spells directly through your melee weapon strikes with weapon crit range.',
      });
    }
  }

  // Subclass Unlock Check
  if (classLevel === subclassLvl) {
    features.push({
      id: `${classId}-subclass-${classLevel}`,
      name: isPf1 ? 'Archetype / Specialization Feature' : 'Subclass Selection',
      level: classLevel,
      summary: 'Choose or unlock your dedicated subclass specialization and signature features.',
      choiceKind: 'subclass',
      choiceCount: 1,
    });
  }

  // Level 5 Martial Extra Attack / Cantrip Scaling / 3rd-Rank Spells
  if (classLevel === 5) {
    if (
      clsKey === 'fighter' ||
      clsKey === 'paladin' ||
      clsKey === 'barbarian' ||
      clsKey === 'monk' ||
      clsKey === 'ranger' ||
      clsKey === 'bloodrager'
    ) {
      features.push({
        id: `${classId}-extra-attack`,
        name: 'Extra Attack',
        level: 5,
        summary: 'Attack twice whenever you take the Attack action on your turn.',
      });
    } else if (clsKey === 'rogue') {
      features.push({
        id: `${classId}-uncanny-dodge`,
        name: 'Uncanny Dodge & Cunning Strike',
        level: 5,
        summary: 'Use your Reaction to halve damage from an attack that hits you.',
      });
    } else {
      features.push({
        id: `${classId}-tier2-surge`,
        name: 'Tier 2 Spellcasting / Class Mastery',
        level: 5,
        summary: 'Unlock 3rd-level/rank spell slots and enhanced cantrip or impulse scaling.',
      });
    }
  }

  // ASI / Feat Milestones (5e/5.5e: 4, 8, 12, 16, 19; PF1e: odd levels 3, 5, 7, 9... + ASI 4,8,12; PF2e: even levels feat + 5,10,15,20 ability boosts)
  const isAsiOrFeatLevel =
    (is5e && [4, 8, 12, 16, 19].includes(classLevel)) ||
    (isPf1 && (classLevel % 2 === 1 || classLevel % 4 === 0) && classLevel > 1) ||
    (isPf2 && (classLevel % 2 === 0 || classLevel % 5 === 0) && classLevel > 1);

  if (isAsiOrFeatLevel) {
    features.push({
      id: `${classId}-asi-feat-${classLevel}`,
      name: isPf2
        ? classLevel % 5 === 0
          ? 'Ability Boosts & Ancestry/Class Feat'
          : 'Class & Skill Feat'
        : isPf1
          ? classLevel % 4 === 0
            ? 'Ability Score Increase (+1) & Class Feature'
            : 'New Character Feat'
          : 'Ability Score Improvement or Feat',
      level: classLevel,
      summary: is5e
        ? 'Increase one ability score by +2 (or two by +1), or choose a new Feat.'
        : 'Select a new Feat or apply your level-up Ability Score Increase.',
      choiceKind: 'asi-feat',
      choiceCount: 1,
    });
  }

  // Generic iconic milestone features for levels 6, 7, 9, 10+
  if (classLevel >= 6 && !features.some((f) => !f.choiceKind)) {
    const labelMap: Record<number, { name: string; summary: string }> = {
      6: {
        name: clsKey === 'paladin' ? 'Aura of Protection' : 'Subclass Improvement',
        summary:
          clsKey === 'paladin'
            ? 'You and allies within 10 ft add your CHA modifier to all saving throws.'
            : 'Your class specialization advances with an upgraded combat or utility feature.',
      },
      7: {
        name: clsKey === 'rogue' ? 'Evasion' : 'Tier 2 Class Feature',
        summary:
          clsKey === 'rogue'
            ? 'Take zero damage on successful DEX saves and half damage on failures.'
            : 'Unlock 4th-level spell power or advanced tactical class abilities.',
      },
      9: {
        name: clsKey === 'fighter' ? 'Indomitable' : 'Heroic Mastery',
        summary:
          clsKey === 'fighter'
            ? 'Reroll a failed saving throw with a bonus equal to your Fighter level.'
            : 'Proficiency scales up and unlocks 5th-level/rank magical or martial mastery.',
      },
      10: {
        name: 'Paragon Subclass Feature',
        summary: 'Unlock your 10th-level signature subclass feature (e.g., Empowered Evocation or Aura of Courage).',
      },
    };
    const fallback = labelMap[classLevel] ?? {
      name: `Level ${classLevel} Class Advancement`,
      summary: `Increased Hit Dice, class resource scaling, and tier progression at Level ${classLevel}.`,
    };
    features.push({
      id: `${classId}-adv-${classLevel}`,
      name: fallback.name,
      level: classLevel,
      summary: fallback.summary,
    });
  }

  // Spellcasters gain new spells / spell swaps every level above 1
  if (
    classLevel > 1 &&
    (clsKey === 'wizard' ||
      clsKey === 'cleric' ||
      clsKey === 'paladin' ||
      clsKey === 'magus' ||
      clsKey === 'bard' ||
      clsKey === 'druid' ||
      clsKey === 'ranger' ||
      clsKey === 'sorcerer' ||
      clsKey === 'warlock' ||
      clsKey === 'artificer' ||
      clsKey === 'alchemist' ||
      clsKey === 'bloodrager')
  ) {
    features.push({
      id: `${classId}-spells-lvl-${classLevel}`,
      name: 'Spells Added & Prepared Swaps',
      level: classLevel,
      summary: 'Learn new spells unlocked at this level or swap an existing prepared spell.',
      choiceKind: 'spells',
      choiceCount: 1,
    });
  }

  return features;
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
