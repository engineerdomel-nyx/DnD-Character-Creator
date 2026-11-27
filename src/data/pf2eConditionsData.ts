import type { CompendiumEntry } from '../types/ttrpg.ts';

export interface Pf2eConditionSpec {
  id: string;
  name: string;
  category:
    | 'Core Condition'
    | 'Valued Debuff'
    | 'Death & Dying'
    | 'Senses & Detection'
    | 'Attitude';
  quickBar?: boolean;
  hasValue?: boolean;
  maxValue?: number;
  shortEffect: string;
  summary: string;
  mechanics: string[];
}

/**
 * Complete Pathfinder 2e Remaster Conditions Catalog (all 42 official Player Core / GM Core conditions).
 */
export const PF2E_CONDITIONS_CATALOG: Pf2eConditionSpec[] = [
  // === Valued Debuffs & Conditions ===
  {
    id: 'clumsy',
    name: 'Clumsy',
    category: 'Valued Debuff',
    quickBar: true,
    hasValue: true,
    maxValue: 6,
    shortEffect: '-X status to DEX checks/DCs, AC, Reflex, & ranged/finesse attacks',
    summary:
      'Your movements become clumsy and inexact. Clumsy always includes a value.',
    mechanics: [
      'Take a status penalty equal to the condition value to Dexterity-based checks and DCs, including AC, Reflex saves, ranged attack rolls, and skill checks using Acrobatics, Stealth, and Thievery.',
      'Status penalties do not stack with other status penalties (such as Frightened or Sickened); apply only the highest status penalty to each roll or DC.',
    ],
  },
  {
    id: 'doomed',
    name: 'Doomed',
    category: 'Death & Dying',
    hasValue: true,
    maxValue: 4,
    shortEffect: 'Max Dying threshold reduced by X (die at Dying 4 - X)',
    summary:
      'A powerful force has gripped your soul, calling you closer to death. Doomed always includes a value.',
    mechanics: [
      'The maximum Dying value at which you die is reduced by your Doomed value (normally Dying 4 - Doomed, or Dying 5 - Doomed with Diehard).',
      'If your maximum Dying value is reduced to 0, you instantly die. Doomed typically decreases by 1 after a full night’s rest.',
    ],
  },
  {
    id: 'drained',
    name: 'Drained',
    category: 'Valued Debuff',
    quickBar: true,
    hasValue: true,
    maxValue: 6,
    shortEffect: '-X status to CON checks/Fort saves; -Level×X Max & Current HP',
    summary:
      'When a creature successfully drains you of blood or life force, you become less healthy. Drained always includes a value.',
    mechanics: [
      'Take a status penalty equal to your Drained value on Constitution-based checks, including Fortitude saves.',
      'You lose Hit Points equal to your level times the Drained value, and your maximum Hit Points are reduced by the same amount.',
      'Drained decreases by 1 after a full night’s rest.',
    ],
  },
  {
    id: 'dying',
    name: 'Dying',
    category: 'Death & Dying',
    quickBar: true,
    hasValue: true,
    maxValue: 5,
    shortEffect: 'Unconscious at 0 HP; Recovery Check DC 10 + Dying; die at Dying 4',
    summary:
      'You are bleeding out or otherwise at death’s door. While Dying, you are Unconscious.',
    mechanics: [
      'At the start of your turn, attempt a flat Recovery Check (DC 10 + Dying value). Crit Success: -2 Dying; Success: -1; Fail: +1; Crit Fail: +2.',
      'When you lose the Dying condition, increase your Wounded value by 1. You die at Dying 4 (or 4 - Doomed; 5 - Doomed with Diehard).',
    ],
  },
  {
    id: 'enfeebled',
    name: 'Enfeebled',
    category: 'Valued Debuff',
    quickBar: true,
    hasValue: true,
    maxValue: 6,
    shortEffect: '-X status to STR checks/DCs, melee attacks, melee damage, & Athletics',
    summary:
      'You are physically weakened. Enfeebled always includes a value.',
    mechanics: [
      'Take a status penalty equal to the condition value to Strength-based rolls and DCs, including Strength-based melee attack rolls, Strength-based damage rolls, and Athletics checks.',
      'Does not stack with other status penalties like Frightened or Sickened.',
    ],
  },
  {
    id: 'frightened',
    name: 'Frightened',
    category: 'Valued Debuff',
    quickBar: true,
    hasValue: true,
    maxValue: 6,
    shortEffect: '-X status penalty to ALL checks and DCs (AC, saves, attacks, skills)',
    summary:
      'You are gripped by fear and struggle to control your nerves. Frightened always includes a value.',
    mechanics: [
      'Take a status penalty equal to your Frightened value to ALL checks and DCs (including AC, saves, attack rolls, Perception, skills, and Spell/Class DC).',
      'Unless specified otherwise, at the end of each of your turns, your Frightened value decreases by 1.',
    ],
  },
  {
    id: 'sickened',
    name: 'Sickened',
    category: 'Valued Debuff',
    quickBar: true,
    hasValue: true,
    maxValue: 6,
    shortEffect: '-X status to ALL checks & DCs; cannot willingly ingest anything',
    summary:
      'You feel ill and nauseated. Sickened always includes a value.',
    mechanics: [
      'Take a status penalty equal to your Sickened value on ALL checks and DCs.',
      'You cannot willingly ingest anything (including elixirs and potions). You can spend 1 Action to retch (Fortitude save vs source DC) to reduce Sickened by 1 (or 2 on Crit Success).',
    ],
  },
  {
    id: 'slowed',
    name: 'Slowed',
    category: 'Valued Debuff',
    quickBar: true,
    hasValue: true,
    maxValue: 3,
    shortEffect: 'Lose X actions at the start of your turn (3 - X actions)',
    summary:
      'You have fewer actions. Slowed always includes a value.',
    mechanics: [
      'When you regain your actions at the start of your turn, reduce the number of actions you regain by your Slowed value.',
      'Does not stack with Stunned’s action loss — use the greater reduction.',
    ],
  },
  {
    id: 'stunned',
    name: 'Stunned',
    category: 'Valued Debuff',
    hasValue: true,
    maxValue: 4,
    shortEffect: 'Cannot act; lose X actions (or duration) before regaining actions',
    summary:
      'You have become senseless and cannot act while Stunned.',
    mechanics: [
      'Stunned usually includes a value indicating how many total actions you lose (reducing your actions each turn until the value reaches 0).',
      'While Stunned, you cannot act (including Reactions). Stunned overrides Slowed while active.',
    ],
  },
  {
    id: 'stupefied',
    name: 'Stupefied',
    category: 'Valued Debuff',
    hasValue: true,
    maxValue: 6,
    shortEffect: '-X status to INT/WIS/CHA checks, Will saves, Spell Attack/DC; DC 5+X flat check to cast',
    summary:
      'Your thoughts and instincts are clouded. Stupefied always includes a value.',
    mechanics: [
      'Take a status penalty equal to your Stupefied value on Intelligence-, Wisdom-, and Charisma-based checks and DCs, including Will saving throws, Perception, spell attack rolls, spell DCs, and mental skills.',
      'Whenever you attempt to Cast a Spell while Stupefied, succeed at a DC 5 + Stupefied flat check or the spell is disrupted.',
    ],
  },
  {
    id: 'wounded',
    name: 'Wounded',
    category: 'Death & Dying',
    quickBar: true,
    hasValue: true,
    maxValue: 4,
    shortEffect: 'If knocked to 0 HP, start Dying at 1 + Wounded (2 + Wounded on crit)',
    summary:
      'You have been seriously injured. Wounded always includes a value.',
    mechanics: [
      'If you gain the Dying condition while Wounded, increase your Dying value by your Wounded value.',
      'The Wounded condition ends if someone successfully restores HP to you with Treat Wounds, or if you are restored to full HP and rest for 10 minutes.',
    ],
  },
  {
    id: 'persistent-damage',
    name: 'Persistent Damage',
    category: 'Valued Debuff',
    hasValue: true,
    maxValue: 20,
    shortEffect: 'Take ongoing damage at end of turn; DC 15 flat check to end',
    summary:
      'Persistent damage (bleed, fire, acid, poison, etc.) deals damage at the end of each of your turns until cured or recovered.',
    mechanics: [
      'At the end of your turn, take the listed persistent damage, then attempt a DC 15 flat check to end the condition (DC 10 with particularly effective assisted recovery).',
    ],
  },

  // === Core Combat & Movement Conditions ===
  {
    id: 'off-guard',
    name: 'Off-Guard',
    category: 'Core Condition',
    quickBar: true,
    shortEffect: '-2 circumstance penalty to AC (formerly Flat-Footed)',
    summary:
      'You are distracted or otherwise unable to focus your full attention on defense (Remaster term for Flat-Footed).',
    mechanics: [
      'You take a -2 circumstance penalty to AC.',
      'Circumstance penalties do not stack with other circumstance penalties to AC (such as Prone or Flanking).',
    ],
  },
  {
    id: 'prone',
    name: 'Prone',
    category: 'Core Condition',
    quickBar: true,
    shortEffect: 'Off-Guard (-2 circ AC), -2 circ to attacks, must Crawl or Stand',
    summary:
      'You are lying on the ground and vulnerable to melee strikes.',
    mechanics: [
      'You are Off-Guard (-2 circumstance penalty to AC) and take a -2 circumstance penalty to attack rolls.',
      'The only move actions you can use while Prone are Crawl and Stand. You can Take Cover to gain Greater Cover (+4 AC) against ranged attacks.',
    ],
  },
  {
    id: 'grabbed',
    name: 'Grabbed',
    category: 'Core Condition',
    quickBar: true,
    shortEffect: 'Off-Guard & Immobilized; DC 5 flat check for manipulate actions',
    summary:
      'You are held in place by another creature, giving you the Off-Guard and Immobilized conditions.',
    mechanics: [
      'You are Off-Guard (-2 circumstance penalty to AC) and Immobilized (cannot use actions with the Move trait).',
      'If you attempt a manipulate action (including many spells), succeed at a DC 5 flat check or the action is lost.',
    ],
  },
  {
    id: 'restrained',
    name: 'Restrained',
    category: 'Core Condition',
    shortEffect: 'Off-Guard & Immobilized; cannot attack/manipulate except Escape or Force Open',
    summary:
      'You are tied up and can barely move, or a creature has you pinned.',
    mechanics: [
      'You are Off-Guard (-2 circumstance penalty to AC) and Immobilized.',
      'You cannot use any attack or manipulate actions except to attempt to Escape or Force Open your bonds. Restrained overrides Grabbed.',
    ],
  },
  {
    id: 'immobilized',
    name: 'Immobilized',
    category: 'Core Condition',
    shortEffect: 'Cannot use any action with the Move trait',
    summary:
      'You cannot move from your current space.',
    mechanics: [
      'You cannot use any action with the Move trait. If you are held by an external force, you must Escape or Force Open to end it.',
    ],
  },
  {
    id: 'encumbered',
    name: 'Encumbered',
    category: 'Core Condition',
    shortEffect: 'Clumsy 1 (-1 status DEX/AC/Ref) and -10 ft penalty to all Speeds',
    summary:
      'You are carrying more Bulk than your Encumbered limit (5 + STR modifier).',
    mechanics: [
      'While Encumbered, you are Clumsy 1 and take a -10-foot penalty to all your Speeds (minimum 5 ft).',
      'Your maximum carrying capacity is 10 + STR modifier Bulk.',
    ],
  },
  {
    id: 'fatigued',
    name: 'Fatigued',
    category: 'Core Condition',
    shortEffect: '-1 status penalty to AC & saving throws; cannot use exploration activities',
    summary:
      'You are tired and cannot summon much energy.',
    mechanics: [
      'Take a -1 status penalty to AC and all saving throws.',
      'You cannot use exploration activities while traveling. Recovers after a full night’s rest.',
    ],
  },
  {
    id: 'quickened',
    name: 'Quickened',
    category: 'Core Condition',
    quickBar: true,
    shortEffect: '+1 extra action at the start of your turn (typically Stride or Strike)',
    summary:
      'You gain 1 additional action at the start of your turn each round.',
    mechanics: [
      'Many effects that make you Quickened specify the types of actions you can use with this additional action (e.g., Haste allows Stride or Strike).',
      'Multiple Quickened effects do not stack to grant more than 1 extra action.',
    ],
  },
  {
    id: 'paralyzed',
    name: 'Paralyzed',
    category: 'Core Condition',
    shortEffect: 'Frozen in place, Off-Guard, cannot act except Recall Knowledge/mental',
    summary:
      'Your body is frozen in place and cannot move.',
    mechanics: [
      'You have the Off-Guard condition (-2 circumstance penalty to AC) and cannot act except to Recall Knowledge and use actions that require only your mind.',
      'Your senses still function, though you can only perceive what is in front of you.',
    ],
  },
  {
    id: 'petrified',
    name: 'Petrified',
    category: 'Core Condition',
    shortEffect: 'Turned to stone; cannot act, senses disabled, Hardness 8',
    summary:
      'You have been turned to stone and cannot act or sense anything.',
    mechanics: [
      'You cannot act, nor can you sense anything. You become an object with a Bulk double your normal Bulk (typically 12 for Medium), AC 9, Hardness 8, and the same current HP.',
    ],
  },
  {
    id: 'unconscious',
    name: 'Unconscious',
    category: 'Death & Dying',
    shortEffect: '-4 status to AC, Perception, & Reflex; Blinded, Off-Guard, & Prone',
    summary:
      'You are sleeping or knocked out and cannot act.',
    mechanics: [
      'You cannot act, take a -4 status penalty to AC, Perception, and Reflex saves, and have the Blinded and Off-Guard conditions.',
      'When you gain Unconscious, you fall Prone and drop items you are holding.',
    ],
  },
  {
    id: 'confused',
    name: 'Confused',
    category: 'Core Condition',
    shortEffect: 'Off-Guard; must spend all actions attacking random creatures; no allies',
    summary:
      'You do not have your wits about you and attack wildly.',
    mechanics: [
      'You are Off-Guard, treat no one as your ally, and cannot Delay, Ready, or use Reactions.',
      'You use all your actions to Strike or cast offensive cantrips against randomly determined targets. Each time you take damage, attempt a DC 11 flat check to recover.',
    ],
  },
  {
    id: 'controlled',
    name: 'Controlled',
    category: 'Core Condition',
    shortEffect: 'Controller dictates how you act on your turn',
    summary:
      'Someone else is making your decisions for you, usually because you are being commanded or magically dominated.',
    mechanics: [
      'The controller dictates how you act and can make you use any of your actions, including attacks, reactions, or even Delay.',
    ],
  },
  {
    id: 'fascinated',
    name: 'Fascinated',
    category: 'Core Condition',
    shortEffect: '-2 status to Perception & skill checks; no concentrate actions except vs subject',
    summary:
      'You are compelled to focus your attention on something, distracting you from everything else.',
    mechanics: [
      'Take a -2 status penalty to Perception and skill checks, and you cannot use actions with the Concentrate trait unless they target or relate to the subject of your fascination.',
      'Ends automatically if a creature uses hostile actions against you or your allies.',
    ],
  },
  {
    id: 'fleeing',
    name: 'Fleeing',
    category: 'Core Condition',
    shortEffect: 'Must spend all actions escaping source of fear as fast as possible',
    summary:
      'You are forced to run away due to fear or some other compulsion.',
    mechanics: [
      'On your turn, you must spend each of your actions trying to escape the source of the Fleeing condition as expediently as possible.',
      'You cannot Delay or Ready while Fleeing.',
    ],
  },
  {
    id: 'broken',
    name: 'Broken',
    category: 'Core Condition',
    shortEffect: 'Item at/below Broken Threshold (half HP); unusable or -1/-2 AC on armor',
    summary:
      'A condition affecting objects and gear whose Hit Points drop to or below their Broken Threshold.',
    mechanics: [
      'Broken items cannot be used for their normal function; Broken armor still grants its item bonus reduced by 1 (light), 2 (medium), or 3 (heavy).',
    ],
  },

  // === Senses & Degrees of Detection ===
  {
    id: 'blinded',
    name: 'Blinded',
    category: 'Senses & Detection',
    shortEffect: 'Off-Guard, -4 status Perception, all terrain difficult, auto-fail vision',
    summary:
      'You cannot see. All normal terrain is difficult terrain to you.',
    mechanics: [
      'You cannot detect anything using vision and automatically critically fail Perception checks requiring sight.',
      'If vision is your only precise sense, you take a -4 status penalty to Perception checks, and all creatures are Hidden or Undetected to you.',
    ],
  },
  {
    id: 'dazzled',
    name: 'Dazzled',
    category: 'Senses & Detection',
    shortEffect: 'All creatures are Concealed to you (DC 5 flat check to target)',
    summary:
      'Your eyes are overstimulated or vision is impaired.',
    mechanics: [
      'If vision is your only precise sense, all creatures and objects are Concealed from you (DC 5 flat check required to target them).',
    ],
  },
  {
    id: 'deafened',
    name: 'Deafened',
    category: 'Senses & Detection',
    shortEffect: '-2 status Perception (initiative/sound); DC 5 flat check for auditory actions',
    summary:
      'You cannot hear and automatically critically fail Perception checks requiring hearing.',
    mechanics: [
      'You take a -2 status penalty to Perception checks for initiative and checks involving sound.',
      'To perform an Auditory action, you must succeed at a DC 5 flat check or the action is lost.',
    ],
  },
  {
    id: 'concealed',
    name: 'Concealed',
    category: 'Senses & Detection',
    shortEffect: 'Attackers must pass a DC 5 flat check to target you',
    summary:
      'You are obscured by mist, dim light, or foliage, making you harder to hit.',
    mechanics: [
      'A creature targeting a Concealed creature must succeed at a DC 5 flat check or the attack, spell, or effect fails to affect the target.',
    ],
  },
  {
    id: 'hidden',
    name: 'Hidden',
    category: 'Senses & Detection',
    shortEffect: 'Known square, but DC 11 flat check to target; enemies are Off-Guard to you',
    summary:
      'A creature knows what space you occupy, but cannot see you clearly.',
    mechanics: [
      'Creatures targeting you must succeed at a DC 11 flat check. Targets you attack are Off-Guard against your attacks.',
    ],
  },
  {
    id: 'invisible',
    name: 'Invisible',
    category: 'Senses & Detection',
    shortEffect: 'Undetected to sight; if located via Seek, still Hidden (DC 11 flat check)',
    summary:
      'You cannot be seen by normal vision.',
    mechanics: [
      'You are Undetected to everyone relying on sight. If a creature locates you via another sense or Seek, you remain Hidden (DC 11 flat check to target).',
    ],
  },
  {
    id: 'observed',
    name: 'Observed',
    category: 'Senses & Detection',
    shortEffect: 'Clearly perceived with a precise sense (normal targeting)',
    summary:
      'Anything in plain view is Observed by you. Standard combat visibility state.',
    mechanics: [
      'No flat check is required to target an Observed creature.',
    ],
  },
  {
    id: 'undetected',
    name: 'Undetected',
    category: 'Senses & Detection',
    shortEffect: 'Location unknown; attackers must guess square & pass secret DC 11 flat check',
    summary:
      'You are completely hidden from a creature’s senses — it does not even know what space you occupy.',
    mechanics: [
      'Creatures must guess your square and pass a secret DC 11 flat check to target you; creatures are Off-Guard against your attacks.',
    ],
  },
  {
    id: 'unnoticed',
    name: 'Unnoticed',
    category: 'Senses & Detection',
    shortEffect: 'Target is completely unaware of your presence (Undetected + surprise)',
    summary:
      'A creature has no idea you are present at all.',
    mechanics: [
      'You are also Undetected by the creature, and it cannot even know to Seek for you.',
    ],
  },

  // === Attitude Conditions (Social Encounters) ===
  {
    id: 'helpful',
    name: 'Helpful',
    category: 'Attitude',
    shortEffect: 'Willing to assist and accept Requests readily',
    summary:
      'A Helpful creature wishes to actively aid you and accepts reasonable Requests.',
    mechanics: [
      'NPCs with a Helpful attitude gladly grant favors and assistance that do not endanger them.',
    ],
  },
  {
    id: 'friendly',
    name: 'Friendly',
    category: 'Attitude',
    shortEffect: 'Warm disposition; open to Requests & Diplomacy',
    summary:
      'A Friendly creature likes you and chats openly, though it may need persuasion for costly favors.',
    mechanics: [
      'You can attempt the Request action against Friendly or Helpful creatures.',
    ],
  },
  {
    id: 'indifferent',
    name: 'Indifferent',
    category: 'Attitude',
    shortEffect: 'Neutral disposition; default NPC attitude',
    summary:
      'An Indifferent creature does not care about you one way or another.',
    mechanics: [
      'Use Make an Impression (Diplomacy) to improve attitude to Friendly.',
    ],
  },
  {
    id: 'unfriendly',
    name: 'Unfriendly',
    category: 'Attitude',
    shortEffect: 'Dislikes you; will not help without coercion or major diplomacy',
    summary:
      'An Unfriendly creature dislikes you and refuses to help, though it does not immediately attack.',
    mechanics: [
      'Requires Coerce (Intimidation) or successful Make an Impression to shift attitude.',
    ],
  },
  {
    id: 'hostile',
    name: 'Hostile',
    category: 'Attitude',
    shortEffect: 'Actively works against or attacks you on sight',
    summary:
      'A Hostile creature seeks to harm or thwart you whenever possible.',
    mechanics: [
      'Will not accept Diplomacy Requests; typically initiates combat or sabotage.',
    ],
  },
];

export const PF2E_QUICK_CONDITION_NAMES: string[] = PF2E_CONDITIONS_CATALOG.filter(
  (c) => c.quickBar
).map((c) => c.name);

export const PF2E_VALUED_CONDITION_NAMES = new Set<string>(
  PF2E_CONDITIONS_CATALOG.filter((c) => c.hasValue).map((c) => c.name)
);

export const PF2E_CONDITION_COMPENDIUM_ENTRIES: CompendiumEntry[] =
  PF2E_CONDITIONS_CATALOG.map((cond) => ({
    id: `cond-pf2e-core-${cond.id}`,
    title: `${cond.name} (PF2e)`,
    system: 'pf2e',
    category: 'Conditions',
    sourceBook: 'Pathfinder 2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    levelOrCr: cond.hasValue ? `${cond.category} · Valued` : cond.category,
    summary: cond.summary,
    mechanics: cond.mechanics,
    tags: [
      'PF2e',
      'Condition',
      cond.category,
      ...(cond.hasValue ? ['Valued'] : []),
    ],
  }));
