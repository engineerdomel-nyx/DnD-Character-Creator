export interface Dnd55eConditionEntry {
  id: string;
  name: string;
  category:
    | 'Sensory'
    | 'Movement'
    | 'Incapacitating'
    | 'Mental & Debuff'
    | 'Exhaustion & Spell';
  valued?: boolean;
  maxValue?: number;
  shortEffect: string;
  rulesSummary: string;
  sourceBook: string;
}

/**
 * Complete official D&D 5.5e (2024 PHB) Rules Glossary Conditions Catalog (all 15 official
 * conditions + Concentration tracking, with authentic 2024 6-level Exhaustion rules).
 */
export const DND5E_2024_CONDITIONS_CATALOG: Dnd55eConditionEntry[] = [
  {
    id: '5e24-cond-exhaustion',
    name: 'Exhaustion',
    category: 'Exhaustion & Spell',
    valued: true,
    maxValue: 6,
    shortEffect:
      'Each level: -2 to ALL D20 Tests & -5 ft Speed · Level 6: Death (2024 PHB)',
    rulesSummary:
      'Cumulative levels 1–6. Subtract 2 × Exhaustion level from every D20 Test (attacks, ability checks, saving throws) and reduce Speed by 5 × Exhaustion level feet. Reaching level 6 causes immediate death. Finishing a Long Rest removes 1 level.',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
  {
    id: '5e24-cond-concentrating',
    name: 'Concentrating',
    category: 'Exhaustion & Spell',
    shortEffect:
      'CON save DC max(10, half damage, max 30) on damage; lost if Incapacitated',
    rulesSummary:
      'Maintaining a Concentration spell or effect. Taking damage triggers a Constitution saving throw (DC 10 or half damage taken, max DC 30). Casting another Concentration spell or gaining the Incapacitated condition ends Concentration.',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
  {
    id: '5e24-cond-blinded',
    name: 'Blinded',
    category: 'Sensory',
    shortEffect:
      'Auto-fail sight checks; Disadv on attacks; attacks against you have Advantage',
    rulesSummary:
      'Can’t see and automatically fail any ability check requiring sight. Attack rolls against you have Advantage, and your attack rolls have Disadvantage.',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
  {
    id: '5e24-cond-charmed',
    name: 'Charmed',
    category: 'Mental & Debuff',
    shortEffect:
      'Cannot attack charmer; charmer has Advantage on social checks against you',
    rulesSummary:
      'You can’t attack the charmer or target them with damaging abilities or magical effects. The charmer has Advantage on any ability check to interact socially with you.',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
  {
    id: '5e24-cond-deafened',
    name: 'Deafened',
    category: 'Sensory',
    shortEffect: 'Cannot hear; automatically fail ability checks requiring hearing',
    rulesSummary:
      'You can’t hear and automatically fail any ability check that requires hearing.',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
  {
    id: '5e24-cond-frightened',
    name: 'Frightened',
    category: 'Mental & Debuff',
    shortEffect:
      'Disadv on checks & attacks while source is in sight; cannot willingly move closer',
    rulesSummary:
      'Disadvantage on ability checks and attack rolls while the source of fear is within line of sight. You can’t willingly move closer to the source of fear.',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
  {
    id: '5e24-cond-grappled',
    name: 'Grappled',
    category: 'Movement',
    shortEffect:
      'Speed 0; Disadv on attacks against targets other than the grappler (2024)',
    rulesSummary:
      'Your Speed becomes 0 and can’t increase. You have Disadvantage on attack rolls against any target other than the grappler. The grappler can drag or carry you at half speed (unless you are Tiny or two sizes smaller).',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
  {
    id: '5e24-cond-incapacitated',
    name: 'Incapacitated',
    category: 'Incapacitating',
    shortEffect:
      'No Actions, Bonus Actions, or Reactions; breaks Concentration; Disadv on Initiative',
    rulesSummary:
      'You can’t take any Action, Bonus Action, or Reaction. Concentration is broken, you can’t speak, and if Incapacitated when rolling Initiative you have Disadvantage on the roll.',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
  {
    id: '5e24-cond-invisible',
    name: 'Invisible',
    category: 'Sensory',
    shortEffect:
      'Advantage on Initiative & attacks; attacks against you have Disadvantage (2024)',
    rulesSummary:
      'If Invisible when rolling Initiative, you have Advantage on the roll. You aren’t affected by effects requiring sight unless the creator can see you. Your attack rolls have Advantage, and attack rolls against you have Disadvantage.',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
  {
    id: '5e24-cond-paralyzed',
    name: 'Paralyzed',
    category: 'Incapacitating',
    shortEffect:
      'Incapacitated, Speed 0, auto-fail STR/DEX saves; hits within 5 ft are auto-crits',
    rulesSummary:
      'You have the Incapacitated condition, Speed 0, automatically fail STR and DEX saving throws, attacks against you have Advantage, and any attack that hits from within 5 feet is a Critical Hit.',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
  {
    id: '5e24-cond-petrified',
    name: 'Petrified',
    category: 'Incapacitating',
    shortEffect:
      'Incapacitated, Speed 0, auto-fail STR/DEX saves, Resistance to all damage, immune Poisoned',
    rulesSummary:
      'Transformed into solid inanimate substance (weight ×10). Incapacitated, Speed 0, auto-fail STR/DEX saves, attacks against have Advantage, Resistance to all damage, and Immunity to the Poisoned condition.',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
  {
    id: '5e24-cond-poisoned',
    name: 'Poisoned',
    category: 'Mental & Debuff',
    shortEffect: 'Disadvantage on attack rolls and ability checks',
    rulesSummary:
      'You have Disadvantage on attack rolls and ability checks.',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
  {
    id: '5e24-cond-prone',
    name: 'Prone',
    category: 'Movement',
    shortEffect:
      'Crawl only (half Speed to stand); Disadv on attacks; within 5 ft Adv / farther Disadv',
    rulesSummary:
      'Restricted to crawling (or spending half Speed to stand). Disadvantage on attack rolls. Attack rolls against you have Advantage if the attacker is within 5 feet, otherwise Disadvantage.',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
  {
    id: '5e24-cond-restrained',
    name: 'Restrained',
    category: 'Movement',
    shortEffect:
      'Speed 0; Disadv on attacks & DEX saves; attacks against you have Advantage',
    rulesSummary:
      'Your Speed becomes 0 and can’t increase. Attack rolls against you have Advantage, your attack rolls have Disadvantage, and you have Disadvantage on Dexterity saving throws.',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
  {
    id: '5e24-cond-stunned',
    name: 'Stunned',
    category: 'Incapacitating',
    shortEffect:
      'Incapacitated, Speed 0, auto-fail STR/DEX saves; attacks against you have Advantage',
    rulesSummary:
      'You have the Incapacitated condition, automatically fail STR and DEX saving throws, and attack rolls against you have Advantage.',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
  {
    id: '5e24-cond-unconscious',
    name: 'Unconscious',
    category: 'Incapacitating',
    shortEffect:
      'Incapacitated, Prone, Speed 0, auto-fail STR/DEX saves; hits within 5 ft are auto-crits',
    rulesSummary:
      'Incapacitated and Prone, drop whatever you hold, Speed 0, unaware of surroundings, auto-fail STR and DEX saving throws, attacks against you have Advantage, and hits from within 5 feet are Critical Hits.',
    sourceBook: "Player's Handbook (2024) · Rules Glossary",
  },
];

export const DND5E_2024_QUICK_CONDITION_NAMES: string[] = [
  'Exhaustion',
  'Concentrating',
  'Poisoned',
  'Frightened',
  'Prone',
  'Grappled',
  'Restrained',
  'Blinded',
  'Incapacitated',
  'Paralyzed',
  'Stunned',
];

export const DND5E_2024_EXHAUSTION_TIERS: Record<number, string> = {
  1: '-2 to all D20 Tests · -5 ft Speed',
  2: '-4 to all D20 Tests · -10 ft Speed',
  3: '-6 to all D20 Tests · -15 ft Speed',
  4: '-8 to all D20 Tests · -20 ft Speed',
  5: '-10 to all D20 Tests · -25 ft Speed',
  6: 'Death (-12 D20 Tests · -30 ft Speed)',
};
