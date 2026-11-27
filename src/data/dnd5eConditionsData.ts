export interface Dnd5eConditionEntry {
  id: string;
  name: string;
  category: 'Sensory' | 'Movement' | 'Incapacitating' | 'Mental & Debuff' | 'Exhaustion & Spell';
  valued?: boolean;
  maxValue?: number;
  shortEffect: string;
  rulesSummary: string;
  sourceBook: string;
}

/**
 * Complete official D&D 5e (2014) PHB Appendix A Conditions Catalog (all 15 official
 * conditions + Concentration tracking, with authentic 6-tier 2014 Exhaustion rules).
 */
export const DND5E_2014_CONDITIONS_CATALOG: Dnd5eConditionEntry[] = [
  {
    id: '5e14-cond-exhaustion',
    name: 'Exhaustion',
    category: 'Exhaustion & Spell',
    valued: true,
    maxValue: 6,
    shortEffect: '1: Disadv checks · 2: Half speed · 3: Disadv atk/saves · 4: Half Max HP · 5: Speed 0 · 6: Death',
    rulesSummary:
      'Exhaustion is measured in six cumulative levels (1–6). Finishing a Long Rest reduces Exhaustion by 1 level provided you have ingested food and drink.',
    sourceBook: "Player's Handbook (2014) · Appendix A",
  },
  {
    id: '5e14-cond-concentrating',
    name: 'Concentrating',
    category: 'Exhaustion & Spell',
    shortEffect: 'CON save DC max(10, half damage) when taking damage; lost if Incapacitated',
    rulesSummary:
      'Maintaining a Concentration spell. Taking damage triggers a Constitution saving throw (DC 10 or half the damage taken, whichever is higher). Casting another concentration spell or becoming Incapacitated ends Concentration.',
    sourceBook: "Player's Handbook (2014) · Ch. 10",
  },
  {
    id: '5e14-cond-blinded',
    name: 'Blinded',
    category: 'Sensory',
    shortEffect: 'Auto-fail sight checks; Disadv on attacks; attacks against you have Advantage',
    rulesSummary:
      'A blinded creature cannot see and automatically fails any ability check that requires sight. Attack rolls against the creature have Advantage, and the creature’s attack rolls have Disadvantage.',
    sourceBook: "Player's Handbook (2014) · Appendix A",
  },
  {
    id: '5e14-cond-charmed',
    name: 'Charmed',
    category: 'Mental & Debuff',
    shortEffect: 'Cannot attack charmer; charmer has Advantage on social ability checks against you',
    rulesSummary:
      'A charmed creature cannot attack the charmer or target the charmer with harmful abilities or magical effects. The charmer has Advantage on any ability check to interact socially with the creature.',
    sourceBook: "Player's Handbook (2014) · Appendix A",
  },
  {
    id: '5e14-cond-deafened',
    name: 'Deafened',
    category: 'Sensory',
    shortEffect: 'Cannot hear; automatically fail any ability check requiring hearing',
    rulesSummary:
      'A deafened creature cannot hear and automatically fails any ability check that requires hearing.',
    sourceBook: "Player's Handbook (2014) · Appendix A",
  },
  {
    id: '5e14-cond-frightened',
    name: 'Frightened',
    category: 'Mental & Debuff',
    shortEffect: 'Disadv on checks & attacks while source is in sight; cannot willingly move closer',
    rulesSummary:
      'A frightened creature has Disadvantage on ability checks and attack rolls while the source of its fear is within line of sight. The creature cannot willingly move closer to the source of its fear.',
    sourceBook: "Player's Handbook (2014) · Appendix A",
  },
  {
    id: '5e14-cond-grappled',
    name: 'Grappled',
    category: 'Movement',
    shortEffect: 'Speed becomes 0; cannot benefit from any bonus to speed',
    rulesSummary:
      'A grappled creature’s speed becomes 0, and it cannot benefit from any bonus to its speed. The condition ends if the grappler is incapacitated or if an effect removes the creature from the grappler’s reach.',
    sourceBook: "Player's Handbook (2014) · Appendix A",
  },
  {
    id: '5e14-cond-incapacitated',
    name: 'Incapacitated',
    category: 'Incapacitating',
    shortEffect: 'Cannot take Actions or Reactions; breaks Concentration',
    rulesSummary:
      'An incapacitated creature cannot take actions or reactions, and immediately loses Concentration on spells.',
    sourceBook: "Player's Handbook (2014) · Appendix A",
  },
  {
    id: '5e14-cond-invisible',
    name: 'Invisible',
    category: 'Sensory',
    shortEffect: 'Heavily obscured; Advantage on attacks; attacks against you have Disadvantage',
    rulesSummary:
      'An invisible creature is impossible to see without magic or a special sense. Attack rolls against the creature have Disadvantage, and the creature’s attack rolls have Advantage.',
    sourceBook: "Player's Handbook (2014) · Appendix A",
  },
  {
    id: '5e14-cond-paralyzed',
    name: 'Paralyzed',
    category: 'Incapacitating',
    shortEffect: 'Incapacitated, Speed 0, auto-fail STR/DEX saves; melee hits within 5 ft are auto-crits',
    rulesSummary:
      'A paralyzed creature is Incapacitated and cannot move or speak. It automatically fails STR and DEX saving throws. Attack rolls against it have Advantage, and any attack that hits from within 5 feet is a critical hit.',
    sourceBook: "Player's Handbook (2014) · Appendix A",
  },
  {
    id: '5e14-cond-petrified',
    name: 'Petrified',
    category: 'Incapacitating',
    shortEffect: 'Incapacitated, Speed 0, auto-fail STR/DEX saves, Resistance to all damage, immune poison/disease',
    rulesSummary:
      'Transformed into solid inanimate stone (weight ×10). Incapacitated, cannot move or speak, unaware of surroundings, auto-fails STR/DEX saves, attacks against have Advantage, resistant to all damage, immune to poison and disease.',
    sourceBook: "Player's Handbook (2014) · Appendix A",
  },
  {
    id: '5e14-cond-poisoned',
    name: 'Poisoned',
    category: 'Mental & Debuff',
    shortEffect: 'Disadvantage on attack rolls and ability checks',
    rulesSummary:
      'A poisoned creature has Disadvantage on attack rolls and ability checks.',
    sourceBook: "Player's Handbook (2014) · Appendix A",
  },
  {
    id: '5e14-cond-prone',
    name: 'Prone',
    category: 'Movement',
    shortEffect: 'Crawl only (half speed to stand); Disadv on attacks; melee within 5 ft has Adv (ranged Disadv)',
    rulesSummary:
      'A prone creature’s only movement option is to crawl unless it stands up (costing half its speed). It has Disadvantage on attack rolls. Attacks from within 5 feet have Advantage; attacks from farther away have Disadvantage.',
    sourceBook: "Player's Handbook (2014) · Appendix A",
  },
  {
    id: '5e14-cond-restrained',
    name: 'Restrained',
    category: 'Movement',
    shortEffect: 'Speed 0; Disadv on attacks & DEX saves; attacks against you have Advantage',
    rulesSummary:
      'A restrained creature’s speed becomes 0 and cannot benefit from bonuses to speed. Attack rolls against the creature have Advantage, its own attack rolls have Disadvantage, and it has Disadvantage on DEX saving throws.',
    sourceBook: "Player's Handbook (2014) · Appendix A",
  },
  {
    id: '5e14-cond-stunned',
    name: 'Stunned',
    category: 'Incapacitating',
    shortEffect: 'Incapacitated, Speed 0, auto-fail STR/DEX saves; attacks against you have Advantage',
    rulesSummary:
      'A stunned creature is Incapacitated, cannot move, and can speak only falteringly. The creature automatically fails STR and DEX saving throws, and attack rolls against it have Advantage.',
    sourceBook: "Player's Handbook (2014) · Appendix A",
  },
  {
    id: '5e14-cond-unconscious',
    name: 'Unconscious',
    category: 'Incapacitating',
    shortEffect: 'Incapacitated, Prone, Speed 0, auto-fail STR/DEX saves; hits within 5 ft are auto-crits',
    rulesSummary:
      'An unconscious creature is Incapacitated, cannot move or speak, drops whatever it is holding, and falls Prone. It auto-fails STR/DEX saves, attacks against it have Advantage, and hits from within 5 feet are critical hits.',
    sourceBook: "Player's Handbook (2014) · Appendix A",
  },
];

export const DND5E_2014_QUICK_CONDITION_NAMES: string[] = [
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

export const DND5E_2014_EXHAUSTION_TIERS: Record<number, string> = {
  1: 'Disadvantage on ability checks',
  2: 'Speed halved',
  3: 'Disadvantage on attack rolls and saving throws',
  4: 'Hit point maximum halved',
  5: 'Speed reduced to 0',
  6: 'Death',
};
