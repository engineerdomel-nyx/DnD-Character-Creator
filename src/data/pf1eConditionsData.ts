import type { CompendiumEntry } from '../types/ttrpg.ts';

export interface Pf1eConditionSpec {
  id: string;
  name: string;
  category: 'Core Condition' | 'Tactical / Buff';
  quickBar?: boolean;
  hasValue?: boolean;
  shortEffect: string;
  summary: string;
  mechanics: string[];
}

/**
 * Complete Pathfinder 1st Edition Core Rulebook Conditions (all 34 official conditions)
 * plus standard tactical combat states.
 */
export const PF1E_CONDITIONS_CATALOG: Pf1eConditionSpec[] = [
  {
    id: 'bleed',
    name: 'Bleed',
    category: 'Core Condition',
    shortEffect: 'Take ongoing bleed damage at start of turn',
    summary:
      'A creature taking bleed damage takes the listed amount of damage at the beginning of its turn.',
    mechanics: [
      'Bleeding can be stopped by a DC 15 Heal check or through any magical healing that restores hit points.',
      'Bleed effects do not stack with each other unless they deal different kinds of damage.',
    ],
  },
  {
    id: 'blinded',
    name: 'Blinded',
    category: 'Core Condition',
    quickBar: true,
    shortEffect: '-2 AC, loses Dex to AC, -4 Str/Dex checks & Perception',
    summary: 'The creature cannot see and suffers severe defensive and physical penalties.',
    mechanics: [
      '-2 penalty to Armor Class and loses Dexterity bonus to AC (if any).',
      '-4 penalty on most Strength- and Dexterity-based skill checks and on opposed Perception checks.',
      'All opponents are considered to have total concealment (50% miss chance).',
      'Must make a DC 10 Acrobatics check to move faster than half speed or fall prone.',
    ],
  },
  {
    id: 'broken',
    name: 'Broken',
    category: 'Core Condition',
    shortEffect: 'Damaged gear (-2 atk/dmg on weapons, half AC on armor)',
    summary:
      'Items that have taken damage exceeding half their hit points gain the broken condition.',
    mechanics: [
      'Broken weapons suffer a -2 penalty on attack and damage rolls and only score critical hits on a natural 20 for ×2 damage.',
      'Broken armor and shields halve their AC bonus (rounded down) and double their armor check penalty.',
    ],
  },
  {
    id: 'confused',
    name: 'Confused',
    category: 'Core Condition',
    shortEffect: 'Roll d% each turn to determine random action',
    summary:
      'A confused creature is mentally befuddled and cannot act normally in combat.',
    mechanics: [
      '01–25: Act normally. 26–50: Do nothing but babble incoherently.',
      '51–75: Deal 1d8 + Str modifier damage to self with item in hand.',
      '76–100: Attack nearest creature (if attacked, automatically retaliates against attacker next round).',
    ],
  },
  {
    id: 'cowering',
    name: 'Cowering',
    category: 'Core Condition',
    shortEffect: 'Frozen in fear; -2 AC, loses Dex to AC, no actions',
    summary: 'The character is frozen in fear and can take no actions.',
    mechanics: [
      '-2 penalty to Armor Class and loses Dexterity bonus to AC (if any).',
      'Cannot take any actions while cowering.',
    ],
  },
  {
    id: 'dazed',
    name: 'Dazed',
    category: 'Core Condition',
    shortEffect: 'Unable to act normally; no AC penalty',
    summary:
      'The creature is unable to act normally and can take no actions, but has no penalty to AC.',
    mechanics: [
      'Cannot take actions (standard, move, swift, or immediate).',
      'Retains Dexterity bonus to AC and suffers no AC penalty.',
    ],
  },
  {
    id: 'dazzled',
    name: 'Dazzled',
    category: 'Core Condition',
    shortEffect: '-1 attack rolls & sight-based Perception checks',
    summary: 'The creature is unable to see well because of overstimulation of the eyes.',
    mechanics: [
      '-1 penalty on all attack rolls.',
      '-1 penalty on sight-based Perception checks.',
    ],
  },
  {
    id: 'dead',
    name: 'Dead',
    category: 'Core Condition',
    shortEffect: 'Negative HP >= Con score; soul leaves body',
    summary:
      'The character’s hit points are reduced to a negative amount equal to their Constitution score, or Constitution drops to 0.',
    mechanics: [
      'Cannot benefit from normal or magical healing; requires Raise Dead, Resurrection, or similar magic.',
    ],
  },
  {
    id: 'deafened',
    name: 'Deafened',
    category: 'Core Condition',
    shortEffect: '-4 Initiative, auto-fail sound Perception, 20% verbal ASF',
    summary: 'A deafened character cannot hear and reacts more slowly in combat.',
    mechanics: [
      '-4 penalty on Initiative checks.',
      'Automatically fails Perception checks based on sound (-4 on opposed Perception checks).',
      '20% chance of spell failure when casting spells with verbal components.',
    ],
  },
  {
    id: 'disabled',
    name: 'Disabled',
    category: 'Core Condition',
    shortEffect: 'At 0 HP; 1 move or standard action (strenuous costs 1 HP)',
    summary:
      'A character with 0 hit points (or negative HP who is stable and conscious) is disabled.',
    mechanics: [
      'May take only a single move action or standard action each turn (not both, and no full-round actions).',
      'Performing a standard action or strenuous activity deals 1 point of damage after completion, dropping HP to -1 and becoming dying.',
    ],
  },
  {
    id: 'dying',
    name: 'Dying',
    category: 'Core Condition',
    shortEffect: 'Negative HP; unconscious, lose 1 HP/round until DC 10 Con stabilizes',
    summary:
      'A dying creature is unconscious and near death with negative hit points.',
    mechanics: [
      'Unconscious and cannot take actions.',
      'Each round, make a DC 10 Constitution check (penalty equal to negative HP total) to stabilize, or lose 1 additional hit point.',
    ],
  },
  {
    id: 'energy-drained',
    name: 'Energy Drained',
    category: 'Core Condition',
    hasValue: true,
    shortEffect: 'Negative levels: -1 all checks/attacks/saves/CMD/CL & -5 max HP per level',
    summary:
      'The character gains one or more negative levels, draining vitality and combat prowess.',
    mechanics: [
      'For each negative level: -1 penalty on all ability checks, attack rolls, combat maneuver checks, CMD, saving throws, and skill checks.',
      'Reduce current and total hit points by 5 per negative level; effective level/caster level reduced by 1 per negative level.',
      'If negative levels equal or exceed Hit Dice, the creature dies.',
    ],
  },
  {
    id: 'entangled',
    name: 'Entangled',
    category: 'Core Condition',
    quickBar: true,
    shortEffect: '-2 attack, -4 Dex, half speed, Concentration to cast',
    summary: 'The character is ensnared by webs, vines, nets, or magical bonds.',
    mechanics: [
      '-2 penalty on all attack rolls and -4 penalty to effective Dexterity (-2 Dex modifier).',
      'Moves at half speed and cannot run or charge.',
      'Casting a spell requires a Concentration check (DC 15 + spell level) or the spell is lost.',
    ],
  },
  {
    id: 'exhausted',
    name: 'Exhausted',
    category: 'Core Condition',
    quickBar: true,
    shortEffect: '-6 Str, -6 Dex, half speed, cannot run or charge',
    summary:
      'An exhausted character is severely drained of stamina and moves at half speed.',
    mechanics: [
      '-6 penalty to effective Strength (-3 mod) and -6 penalty to effective Dexterity (-3 mod).',
      'Moves at half speed and cannot run or charge.',
      'After 1 hour of complete rest, becomes fatigued instead.',
    ],
  },
  {
    id: 'fascinated',
    name: 'Fascinated',
    category: 'Core Condition',
    shortEffect: 'Entranced; -4 Perception & reactive skill checks',
    summary:
      'A fascinated creature is entranced by a supernatural or spell effect and stands or sits quietly.',
    mechanics: [
      '-4 penalty on skill checks made as reactions, such as Perception checks.',
      'Any potential threat grants a new saving throw; any obvious threat automatically breaks the effect.',
    ],
  },
  {
    id: 'fatigued',
    name: 'Fatigued',
    category: 'Core Condition',
    quickBar: true,
    shortEffect: '-2 Str, -2 Dex, cannot run or charge',
    summary: 'A fatigued character suffers mild physical weariness.',
    mechanics: [
      '-2 penalty to effective Strength (-1 mod) and -2 penalty to effective Dexterity (-1 mod).',
      'Cannot run or charge; doing anything that would normally cause fatigue causes exhaustion instead.',
      'Removed after 8 hours of complete rest.',
    ],
  },
  {
    id: 'flat-footed',
    name: 'Flat-Footed',
    category: 'Core Condition',
    quickBar: true,
    shortEffect: 'Loses Dex bonus to AC & CMD; no AoOs',
    summary:
      'A character who has not yet acted during combat (or is caught off-guard) is flat-footed.',
    mechanics: [
      'Loses Dexterity bonus to AC and CMD (if positive).',
      'Cannot make attacks of opportunity unless possessing Combat Reflexes.',
      'Vulnerable to Sneak Attack.',
    ],
  },
  {
    id: 'frightened',
    name: 'Frightened',
    category: 'Core Condition',
    quickBar: true,
    shortEffect: '-2 attacks, saves, skill & ability checks; must flee',
    summary:
      'A frightened creature flees from the source of its fear as best it can.',
    mechanics: [
      '-2 penalty on all attack rolls, saving throws, skill checks, and ability checks.',
      'Must flee from the source of fear; if unable to flee, may fight with the -2 penalty.',
      'Fear escalates: Shaken -> Frightened -> Panicked.',
    ],
  },
  {
    id: 'grappled',
    name: 'Grappled',
    category: 'Core Condition',
    quickBar: true,
    shortEffect: '-4 Dex, -2 attacks/maneuvers (except grapple), cannot move',
    summary: 'A grappled creature is restrained by another creature, trap, or effect.',
    mechanics: [
      'Cannot move and takes a -4 penalty to effective Dexterity (-2 mod).',
      '-2 penalty on all attack rolls and combat maneuver checks, except those made to grapple or escape a grapple.',
      'Cannot take actions requiring two hands; casting spells requires a Concentration check (DC 10 + grappler CMB + spell level).',
    ],
  },
  {
    id: 'helpless',
    name: 'Helpless',
    category: 'Core Condition',
    shortEffect: 'Effective Dex 0 (-5 mod), +4 melee vs target, Coup de Grace',
    summary: 'A helpless character is paralyzed, held, bound, sleeping, or unconscious.',
    mechanics: [
      'Treated as having Dexterity 0 (-5 modifier) to AC.',
      'Melee attacks against a helpless target gain a +4 bonus (ranged attacks gain no bonus).',
      'Adjacent enemies can perform a full-round Coup de Grace (automatic critical hit + Fortitude save DC 10 + damage dealt or die).',
    ],
  },
  {
    id: 'incorporeal',
    name: 'Incorporeal',
    category: 'Core Condition',
    shortEffect: 'No physical body; immune to nonmagical attacks, half dmg from magic',
    summary:
      'An incorporeal creature has no physical body and takes damage only from magic weapons, spells, and force effects.',
    mechanics: [
      'Immune to all nonmagical attack forms; takes 50% damage from corporeal magic weapons, spells, and supernatural effects (full damage from Force & Ghost Touch).',
      'Gains a deflection bonus to AC equal to Charisma modifier (minimum +1) and no natural armor or armor bonus.',
    ],
  },
  {
    id: 'invisible',
    name: 'Invisible',
    category: 'Core Condition',
    shortEffect: '+2 attack, ignores target Dex to AC, +20/+40 Stealth',
    summary: 'Invisibility makes a creature visually undetectable.',
    mechanics: [
      '+2 bonus on attack rolls against sighted opponents and ignores their Dexterity bonus to AC.',
      '+20 bonus on Stealth checks while moving (+40 while immobile).',
      'Opponents suffer a 50% miss chance when attacking the invisible creature’s square.',
    ],
  },
  {
    id: 'nauseated',
    name: 'Nauseated',
    category: 'Core Condition',
    shortEffect: 'Stomach distress; only a single move action per turn',
    summary:
      'Creatures with the nauseated condition experience stomach distress severe enough to prevent combat actions.',
    mechanics: [
      'Unable to attack, cast spells, concentrate on spells, or do anything requiring attention.',
      'The only action a nauseated character can take is a single move action per turn.',
    ],
  },
  {
    id: 'panicked',
    name: 'Panicked',
    category: 'Core Condition',
    shortEffect: '-2 attacks/saves/skills; drops held items & flees at top speed',
    summary: 'A panicked creature must drop anything it holds and flee at top speed.',
    mechanics: [
      '-2 penalty on all saving throws, skill checks, ability checks, and attack rolls.',
      'Drops everything held and flees at top speed along a random path away from the fear source.',
      'If cornered, cowers and cannot take actions.',
    ],
  },
  {
    id: 'paralyzed',
    name: 'Paralyzed',
    category: 'Core Condition',
    shortEffect: 'Frozen in place; effective Str 0 & Dex 0, helpless',
    summary:
      'A paralyzed character is frozen in place and unable to move or act physically.',
    mechanics: [
      'Effective Strength and Dexterity scores of 0 (-5 modifier) and considered helpless.',
      'May take purely mental actions (such as casting a spell with no somatic or verbal components).',
    ],
  },
  {
    id: 'petrified',
    name: 'Petrified',
    category: 'Core Condition',
    shortEffect: 'Turned to stone; unconscious with Hardness 8',
    summary: 'A petrified character has been turned to stone and is considered unconscious.',
    mechanics: [
      'Considered unconscious; if cracked or broken, suffers proportional physical damage upon restoration.',
      'Stone form typically grants Hardness 8.',
    ],
  },
  {
    id: 'pinned',
    name: 'Pinned',
    category: 'Core Condition',
    shortEffect: 'Tightly bound; -4 AC, loses Dex to AC, cannot move',
    summary:
      'A pinned creature is tightly bound and can take very few actions (more severe than grappled).',
    mechanics: [
      'Denied Dexterity bonus to AC and suffers an additional -4 penalty to Armor Class.',
      'Cannot move; limited to attempting to break free or casting spells without somatic components (requires Concentration check).',
    ],
  },
  {
    id: 'prone',
    name: 'Prone',
    category: 'Core Condition',
    quickBar: true,
    shortEffect: '-4 melee attack, -4 AC vs melee, +4 AC vs ranged',
    summary: 'The character is lying on the ground.',
    mechanics: [
      '-4 penalty on melee attack rolls and cannot use ranged weapons (except crossbows and shuriken).',
      '-4 penalty to AC against melee attacks, but +4 bonus to AC against ranged attacks.',
      'Standing up is a move action that provokes attacks of opportunity.',
    ],
  },
  {
    id: 'shaken',
    name: 'Shaken',
    category: 'Core Condition',
    quickBar: true,
    shortEffect: '-2 attacks, saves, skill checks & ability checks',
    summary: 'A shaken character is mildly fearful and takes a -2 penalty to most d20 rolls.',
    mechanics: [
      '-2 penalty on attack rolls, saving throws, skill checks, and ability checks.',
      'Least severe fear state; stacking shaken conditions escalates to Frightened, then Panicked.',
    ],
  },
  {
    id: 'sickened',
    name: 'Sickened',
    category: 'Core Condition',
    quickBar: true,
    shortEffect: '-2 attacks, weapon damage, saves, skills & ability checks',
    summary: 'The character is wracked by nausea and malaise.',
    mechanics: [
      '-2 penalty on all attack rolls, weapon damage rolls, saving throws, skill checks, and ability checks.',
    ],
  },
  {
    id: 'stable',
    name: 'Stable',
    category: 'Core Condition',
    shortEffect: 'Negative HP, no longer losing 1 HP/round; remains unconscious',
    summary:
      'A character who was dying has stabilized and no longer loses 1 hit point each round.',
    mechanics: [
      'Remains unconscious with negative hit points until healed or succeeding on an hourly DC 10 Constitution check.',
    ],
  },
  {
    id: 'staggered',
    name: 'Staggered',
    category: 'Core Condition',
    shortEffect: 'Only a single move OR standard action each round',
    summary:
      'A staggered creature may take a single move action or standard action each round (plus free, swift, and immediate actions).',
    mechanics: [
      'Cannot take full-round actions; cannot take both a move and standard action in the same round.',
    ],
  },
  {
    id: 'stunned',
    name: 'Stunned',
    category: 'Core Condition',
    quickBar: true,
    shortEffect: 'Drops held items, no actions, -2 AC, loses Dex to AC',
    summary:
      'A stunned creature drops everything held, can take no actions, and loses its defensive awareness.',
    mechanics: [
      'Drops everything held and can take no actions.',
      '-2 penalty to Armor Class and loses Dexterity bonus to AC (if any).',
      'Attackers receive a +4 bonus on attack rolls to perform combat maneuvers against a stunned opponent.',
    ],
  },
  {
    id: 'unconscious',
    name: 'Unconscious',
    category: 'Core Condition',
    shortEffect: 'Knocked out and helpless (Dex 0)',
    summary:
      'Unconscious creatures are knocked out and helpless, unable to act or perceive their surroundings.',
    mechanics: [
      'Considered helpless (effective Dex 0 / -5 modifier, +4 melee attack against, vulnerable to Coup de Grace).',
      'Triggered by dropping to negative HP or nonlethal damage exceeding current HP.',
    ],
  },
  {
    id: 'hasted',
    name: 'Hasted',
    category: 'Tactical / Buff',
    quickBar: true,
    shortEffect: '+1 attack, +1 dodge AC & Reflex, +30 ft speed, +1 extra attack',
    summary:
      'Under the effects of Haste: accelerated reflexes, speed, and an extra full-BAB attack on a full-attack action.',
    mechanics: [
      '+1 bonus on attack rolls and +1 dodge bonus to AC and Reflex saves.',
      'All modes of movement increase by +30 feet (maximum double normal speed).',
      'Gain one extra attack at full Base Attack Bonus when making a full-attack action.',
    ],
  },
];

export const PF1E_QUICK_CONDITION_NAMES: string[] = PF1E_CONDITIONS_CATALOG.filter(
  (c) => c.quickBar
).map((c) => c.name);

export const PF1E_ALL_CONDITION_NAMES: string[] = PF1E_CONDITIONS_CATALOG.map(
  (c) => c.name
);

export const PF1E_CONDITION_COMPENDIUM_ENTRIES: CompendiumEntry[] =
  PF1E_CONDITIONS_CATALOG.map((cond) => ({
    id: `cond-pf1e-${cond.id}`,
    title: `${cond.name} (PF1e Condition)`,
    system: 'pf1e',
    category: 'Conditions',
    sourceBook: 'PF1e Core Rulebook (Appendix 2: Conditions)',
    bookId: 'pf1e-crb',
    summary: `${cond.shortEffect}. ${cond.summary}`,
    mechanics: cond.mechanics,
    tags: [
      'PF1e',
      'Condition',
      cond.category,
      cond.name.toLowerCase(),
      'Core Rulebook',
    ],
  }));
