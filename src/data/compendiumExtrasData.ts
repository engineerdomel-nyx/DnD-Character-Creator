import type { CompendiumEntry, GameSystem, MonsterCodexEntry } from '../types/ttrpg.ts';
import type { EquipmentCatalogItem } from './characterBuilderData.ts';
import type { FeatOption, SimpleChoiceOption } from './featsData.ts';
import type { RaceSpeciesOption } from './racesData.ts';
import type { CatalogSpellEntry } from './spellsData.ts';

// ============================================================================
// Iconic Magic Items, Fundamental Runes & Relics (Merged into EQUIPMENT_CATALOG)
// ============================================================================
export const EXTRA_MAGIC_EQUIPMENT: EquipmentCatalogItem[] = [
  {
    id: 'eq-flame-tongue-longsword',
    name: 'Flame Tongue Longsword',
    category: 'weapon',
    costGp: 4000,
    weightLb: 3,
    summary: 'Rare (Attunement): Bonus Action ignites blade for +2d6 fire damage and 40 ft bright light.',
    weaponTemplate: {
      name: 'Flame Tongue Longsword',
      ability: 'str',
      damageDice: '1d8+2d6',
      damageType: 'slashing + fire',
      mastery: 'Sap',
      critRange: '19–20',
      critMult: 2,
    },
  },
  {
    id: 'eq-sun-blade',
    name: 'Sun Blade',
    category: 'weapon',
    costGp: 5000,
    weightLb: 3,
    summary: 'Rare (Attunement): +2 Finesse Radiant Longsword (+1d8 radiant vs Undead; sheds sunlight).',
    weaponTemplate: {
      name: 'Sun Blade',
      ability: 'dex',
      damageDice: '1d8',
      damageType: 'radiant',
      isFinesse: true,
      magicBonus: 2,
      mastery: 'Sap',
      critRange: '19–20',
      critMult: 2,
    },
  },
  {
    id: 'eq-frost-brand-greatsword',
    name: 'Frost Brand Greatsword',
    category: 'weapon',
    costGp: 8000,
    weightLb: 6,
    summary: 'Very Rare (Attunement): +1d6 cold damage on hit and grants Resistance to Fire damage.',
    weaponTemplate: {
      name: 'Frost Brand Greatsword',
      ability: 'str',
      damageDice: '2d6+1d6',
      damageType: 'slashing + cold',
      mastery: 'Graze',
      critRange: '19–20',
      critMult: 2,
    },
  },
  {
    id: 'eq-vorpal-sword',
    name: 'Vorpal Longsword',
    category: 'weapon',
    costGp: 25000,
    weightLb: 3,
    summary: 'Legendary (Attunement): +3 Longsword; ignores slashing Resistance and decapitates (or +6d8 slashing) on a natural 20.',
    weaponTemplate: {
      name: 'Vorpal Longsword',
      ability: 'str',
      damageDice: '1d8',
      damageType: 'slashing',
      magicBonus: 3,
      mastery: 'Sap',
      critRange: '20',
      critMult: 2,
    },
  },
  {
    id: 'eq-holy-avenger',
    name: 'Holy Avenger',
    category: 'weapon',
    costGp: 30000,
    weightLb: 3,
    summary: 'Legendary (Paladin Attunement): +3 Longsword, +2d10 radiant vs Fiends/Undead, 10-ft Aura of Advantage on spell saves.',
    weaponTemplate: {
      name: 'Holy Avenger',
      ability: 'str',
      damageDice: '1d8',
      damageType: 'slashing',
      magicBonus: 3,
      mastery: 'Sap',
      critRange: '19–20',
      critMult: 2,
    },
  },
  {
    id: 'eq-oathbow',
    name: 'Oathbow',
    category: 'weapon',
    costGp: 7500,
    weightLb: 2,
    summary: 'Very Rare (Attunement): Sworn Enemy takes +3d6 piercing, ignores cover, and grants Advantage on bow attacks.',
    weaponTemplate: {
      name: 'Oathbow',
      ability: 'dex',
      damageDice: '1d8+3d6',
      damageType: 'piercing',
      isRanged: true,
      mastery: 'Slow',
      critRange: '20',
      critMult: 3,
    },
  },
  {
    id: 'eq-rapier-plus2',
    name: '+2 Striking Rapier',
    category: 'weapon',
    costGp: 2000,
    weightLb: 2,
    summary: 'Rare / PF2e Level 10: +2 attack & damage (2d8 base dice with Striking Rune).',
    weaponTemplate: {
      name: '+2 Striking Rapier',
      ability: 'dex',
      damageDice: '2d8',
      damageType: 'piercing',
      isFinesse: true,
      magicBonus: 2,
      mastery: 'Vex',
      critRange: '18–20',
      critMult: 2,
    },
  },
  {
    id: 'eq-greataxe-plus2',
    name: '+2 Flaming Greataxe',
    category: 'weapon',
    costGp: 2500,
    weightLb: 7,
    summary: 'Rare / PF1e & PF2e Property Rune: +2 Greataxe dealing +1d6 fire damage on every strike.',
    weaponTemplate: {
      name: '+2 Flaming Greataxe',
      ability: 'str',
      damageDice: '1d12+1d6',
      damageType: 'slashing + fire',
      magicBonus: 2,
      mastery: 'Cleave',
      critRange: '20',
      critMult: 3,
    },
  },
  {
    id: 'eq-plate-plus1',
    name: '+1 Plate Armor',
    category: 'armor',
    costGp: 3500,
    weightLb: 65,
    summary: 'Rare Heavy Armor: AC 19 (+1 enhancement/potency bonus).',
    armorStats: { baseAc: 19, maxDex: 0, itemBonus: 7, armorCategory: 'heavy' },
  },
  {
    id: 'eq-mithral-half-plate',
    name: 'Mithral Half Plate',
    category: 'armor',
    costGp: 1600,
    weightLb: 20,
    summary: 'Uncommon Medium Armor: AC 15 + DEX (max +2), half weight, no Stealth Disadvantage or STR requirement.',
    armorStats: { baseAc: 15, maxDex: 2, itemBonus: 5, armorCategory: 'medium' },
  },
  {
    id: 'eq-elven-chain',
    name: 'Elven Chain',
    category: 'armor',
    costGp: 2500,
    weightLb: 20,
    summary: 'Rare Medium Armor: AC 14 + DEX (max +2), +1 magic bonus, wearable even without Medium Armor proficiency.',
    armorStats: { baseAc: 14, maxDex: 2, itemBonus: 4, armorCategory: 'medium' },
  },
  {
    id: 'eq-studded-plus2',
    name: '+2 Resilient Studded Leather',
    category: 'armor',
    costGp: 3000,
    weightLb: 13,
    summary: 'Very Rare / PF2e Fundamental Rune: AC 14 + DEX (+2 armor bonus and +1 resilient saves in PF2e).',
    armorStats: { baseAc: 14, maxDex: null, itemBonus: 4, armorCategory: 'light' },
  },
  {
    id: 'eq-spellguard-shield',
    name: 'Spellguard Shield',
    category: 'shield',
    costGp: 6000,
    weightLb: 6,
    summary: 'Very Rare (Attunement): +2 AC, Advantage on saves against spells, and spell attacks against you have Disadvantage.',
    shieldBonus: 2,
  },
  {
    id: 'eq-sturdy-shield-pf2e',
    name: 'Sturdy Shield (PF2e)',
    category: 'shield',
    costGp: 100,
    weightLb: 6,
    summary: 'PF2e Level 4–19 Shield: +2 AC when Raised with boosted Hardness (8–20) and HP for repeated Shield Blocks.',
    shieldBonus: 2,
  },
  {
    id: 'eq-ring-of-protection',
    name: 'Ring of Protection',
    category: 'gear',
    costGp: 2000,
    weightLb: 0,
    summary: 'Rare (Attunement) / PF1e Ring of Protection: +1 bonus to Armor Class and saving throws.',
  },
  {
    id: 'eq-amulet-of-health',
    name: 'Amulet of Health',
    category: 'gear',
    costGp: 4000,
    weightLb: 0.5,
    summary: 'Rare (Attunement): Sets your Constitution score to 19 while worn.',
  },
  {
    id: 'eq-belt-giant-strength',
    name: 'Belt of Hill Giant Strength',
    category: 'gear',
    costGp: 4500,
    weightLb: 2,
    summary: 'Rare (Attunement) / PF1e Belt of Giant Strength: Sets Strength to 21 (or +2/+4/+6 enhancement in PF1e).',
  },
  {
    id: 'eq-headband-intellect',
    name: 'Headband of Intellect',
    category: 'gear',
    costGp: 2000,
    weightLb: 0.5,
    summary: 'Uncommon (Attunement) / PF1e Headband of Vast Intelligence: Sets Intelligence to 19 (or +2/+4/+6 in PF1e).',
  },
  {
    id: 'eq-cloak-of-resistance-pf1e',
    name: 'Cloak of Resistance (+1 to +5)',
    category: 'gear',
    costGp: 1000,
    weightLb: 1,
    summary: 'PF1e Essential Big Six Item: Grants a +1 to +5 resistance bonus on Fortitude, Reflex, and Will saving throws.',
  },
  {
    id: 'eq-cloak-of-displacement',
    name: 'Cloak of Displacement',
    category: 'gear',
    costGp: 5000,
    weightLb: 1,
    summary: 'Rare (Attunement): Projects an illusion imposing Disadvantage on attack rolls against you until you take damage.',
  },
  {
    id: 'eq-winged-boots',
    name: 'Winged Boots',
    category: 'gear',
    costGp: 1500,
    weightLb: 1,
    summary: 'Uncommon (Attunement): Gain a flying speed equal to your walking speed for up to 4 hours per day.',
  },
  {
    id: 'eq-boots-of-speed',
    name: 'Boots of Speed',
    category: 'gear',
    costGp: 4000,
    weightLb: 1,
    summary: 'Rare (Attunement): Bonus Action doubles walking speed and imposes Disadvantage on Opportunity Attacks for 10 minutes.',
  },
  {
    id: 'eq-bracers-of-defense',
    name: 'Bracers of Defense',
    category: 'gear',
    costGp: 3000,
    weightLb: 1,
    summary: 'Rare (Attunement): +2 bonus to Armor Class while wearing no armor and using no shield.',
  },
  {
    id: 'eq-pearl-of-power',
    name: 'Pearl of Power',
    category: 'gear',
    costGp: 1000,
    weightLb: 0,
    summary: 'Uncommon (Attunement): Action once per dawn to regain one expended spell slot of up to 3rd level.',
  },
  {
    id: 'eq-wand-of-the-war-mage',
    name: 'Wand of the War Mage (+1/+2/+3)',
    category: 'gear',
    costGp: 1000,
    weightLb: 1,
    summary: 'Uncommon–Very Rare (Attunement): Bonus to spell attack rolls and ignore Half Cover on spell attacks.',
  },
  {
    id: 'eq-staff-of-power',
    name: 'Staff of Power',
    category: 'gear',
    costGp: 20000,
    weightLb: 4,
    summary: 'Very Rare (Attunement): +2 Quarterstaff, +2 AC/Saves/Spell Attacks, 20 charges (Fireball, Cone of Cold, Wall of Force).',
  },
  {
    id: 'eq-staff-of-healing-pf2e',
    name: 'Staff of Healing (PF2e)',
    category: 'gear',
    costGp: 90,
    weightLb: 4,
    summary: 'PF2e Level 4–16 Staff: Adds +1/+2/+3 item bonus to healing spells and provides Stabilize, Heal, and Clear Mind charges.',
  },
  {
    id: 'eq-rune-striking-pf2e',
    name: 'Striking Rune (PF2e Fundamental Rune)',
    category: 'gear',
    costGp: 65,
    weightLb: 0,
    summary: 'PF2e Level 4 Weapon Rune: Upgrades weapon from 1 to 2 damage dice (Greater = 3 dice at Lvl 12; Major = 4 dice at Lvl 19).',
  },
  {
    id: 'eq-rune-resilient-pf2e',
    name: 'Resilient Rune (PF2e Fundamental Rune)',
    category: 'gear',
    costGp: 340,
    weightLb: 0,
    summary: 'PF2e Level 8 Armor Rune: Grants +1 item bonus to all saving throws (+2 Greater at Lvl 14; +3 Major at Lvl 20).',
  },
  {
    id: 'eq-elixir-of-life-pf2e',
    name: 'Elixir of Life (PF2e Alchemical)',
    category: 'gear',
    costGp: 30,
    weightLb: 0.1,
    summary: '1-Action Alchemical Consumable: Restores 3d6+6 HP (Lesser) and grants +1 item bonus vs diseases and poisons for 10 min.',
  },
  {
    id: 'eq-potion-superior-healing',
    name: 'Potion of Superior Healing',
    category: 'gear',
    costGp: 500,
    weightLb: 0.5,
    summary: 'Rare Consumable: Drink as a Bonus Action (2024) or Action (2014) to regain 8d4 + 8 Hit Points.',
  },
  {
    id: 'eq-handy-haversack',
    name: "Heward's Handy Haversack / Spacious Pouch",
    category: 'gear',
    costGp: 1000,
    weightLb: 5,
    summary: 'Rare / PF2e Spacious Pouch: Extradimensional pack whose desired item always rises straight to the top.',
  },
  {
    id: 'eq-immovable-rod',
    name: 'Immovable Rod',
    category: 'gear',
    costGp: 1000,
    weightLb: 2,
    summary: 'Uncommon Rod: Press button to fix rod immovably in midair, supporting up to 8,000 lbs (DC 30 STR to move).',
  },
  {
    id: 'eq-deck-of-many-things',
    name: 'Deck of Many Things',
    category: 'gear',
    costGp: 50000,
    weightLb: 0.5,
    summary: 'Legendary Artifact (DMG & BMT): 22 fate-altering cards granting Wishes, Keeps, Avatars of Death, or Void imprisonment.',
  },
];

// ============================================================================
// Complete Official Conditions Across All 4 Editions
// ============================================================================
interface CompactCondition {
  id: string;
  title: string;
  system: GameSystem;
  sourceBook: string;
  bookId: string;
  summary: string;
  mechanics: string[];
  tags: string[];
}

const RAW_CONDITIONS: CompactCondition[] = [
  // D&D 5e (2014 & 2024) Core Conditions
  {
    id: 'cond-5e-blinded',
    title: 'Blinded (5e / 2024)',
    system: '5e-2024',
    sourceBook: "Player's Handbook (2014 / 2024)",
    bookId: 'rb-55e-phb24',
    summary: 'Cannot see and automatically fails any ability check requiring sight; attack rolls have Disadvantage and attackers gain Advantage.',
    mechanics: ['Auto-fail sight-based checks.', 'Your attack rolls have Disadvantage.', 'Attack rolls against you have Advantage.'],
    tags: ['Condition', 'Vision', '5e', '2024'],
  },
  {
    id: 'cond-5e-charmed',
    title: 'Charmed (5e / 2024)',
    system: '5e-2024',
    sourceBook: "Player's Handbook (2014 / 2024)",
    bookId: 'rb-55e-phb24',
    summary: 'Cannot attack the charmer or target them with harmful abilities/effects; charmer has Advantage on social checks.',
    mechanics: ['Cannot attack or harm the charmer.', 'Charmer has Advantage on Charisma checks interacting socially with you.'],
    tags: ['Condition', 'Mental', '5e', '2024'],
  },
  {
    id: 'cond-5e-deafened',
    title: 'Deafened (5e / 2024)',
    system: '5e-2014',
    sourceBook: "Player's Handbook (2014 / 2024)",
    bookId: 'rb-5e14-phb',
    summary: 'Cannot hear and automatically fails any ability check that requires hearing.',
    mechanics: ['Auto-fail hearing-based Perception checks.', 'Immune to effects requiring you to hear a creature (e.g., Vicious Mockery).'],
    tags: ['Condition', 'Sense', '5e'],
  },
  {
    id: 'cond-5e-frightened',
    title: 'Frightened (5e / 2024)',
    system: '5e-2024',
    sourceBook: "Player's Handbook (2014 / 2024)",
    bookId: 'rb-55e-phb24',
    summary: 'Disadvantage on ability checks and attack rolls while source of fear is in line of sight; cannot willingly move closer to it.',
    mechanics: ['Disadvantage on attacks & checks while source is visible.', 'Cannot willingly move closer to the source of fear.'],
    tags: ['Condition', 'Fear', '5e', '2024'],
  },
  {
    id: 'cond-5e-grappled',
    title: 'Grappled (2024 Revised)',
    system: '5e-2024',
    sourceBook: "Player's Handbook (2024) & SRD 5.2",
    bookId: 'rb-55e-phb24',
    summary: 'Speed becomes 0 and cannot benefit from speed bonuses; in 2024, attacks against anyone other than the grappler have Disadvantage.',
    mechanics: ['Speed is 0.', '2024 Rule: Disadvantage on attacks targeting creatures other than the grappler.', 'Grappler can drag you at half speed.'],
    tags: ['Condition', 'Movement', '2024 Revised'],
  },
  {
    id: 'cond-5e-incapacitated',
    title: 'Incapacitated (5e / 2024)',
    system: '5e-2024',
    sourceBook: "Player's Handbook (2014 / 2024)",
    bookId: 'rb-55e-phb24',
    summary: 'Cannot take Actions, Bonus Actions, or Reactions; Concentration ends immediately; 2024 adds Disadvantage on Initiative.',
    mechanics: ['No Actions, Bonus Actions, or Reactions.', 'Breaks Concentration immediately.', 'Cannot speak (2024) and Disadvantage on Initiative.'],
    tags: ['Condition', 'Action Lock', '2024'],
  },
  {
    id: 'cond-5e-invisible',
    title: 'Invisible (2024 Revised)',
    system: '5e-2024',
    sourceBook: "Player's Handbook (2024) & SRD 5.2",
    bookId: 'rb-55e-phb24',
    summary: 'Concealed from sight without special senses; Advantage on Initiative and attacks; attacks against you have Disadvantage.',
    mechanics: ['Advantage on Initiative rolls (2024).', 'Cannot be targeted by effects requiring sight.', 'Advantage on attacks; attackers have Disadvantage unless they can see you.'],
    tags: ['Condition', 'Stealth', '2024 Revised'],
  },
  {
    id: 'cond-5e-paralyzed',
    title: 'Paralyzed (5e / 2024)',
    system: '5e-2014',
    sourceBook: "Player's Handbook (2014 / 2024)",
    bookId: 'rb-5e14-phb',
    summary: 'Incapacitated, Speed 0, auto-fail STR/DEX saves, attacks against you have Advantage, and hits within 5 ft are automatic Critical Hits.',
    mechanics: ['Incapacitated & Speed 0.', 'Auto-fail STR and DEX saving throws.', 'Attacks within 5 ft are automatic Critical Hits.'],
    tags: ['Condition', 'Auto-Crit', '5e'],
  },
  {
    id: 'cond-5e-petrified',
    title: 'Petrified (5e / 2024)',
    system: '5e-2014',
    sourceBook: "Player's Handbook (2014 / 2024)",
    bookId: 'rb-5e14-phb',
    summary: 'Transformed into solid inanimate stone (×10 weight): Incapacitated, auto-fail STR/DEX saves, Resistance to all damage, immune to Poison/Disease.',
    mechanics: ['Weight ×10, stops aging, Incapacitated.', 'Resistance to all damage.', 'Immunity to Poisoned condition.'],
    tags: ['Condition', 'Stone', '5e'],
  },
  {
    id: 'cond-5e-poisoned',
    title: 'Poisoned (5e / 2024)',
    system: '5e-2014',
    sourceBook: "Player's Handbook (2014 / 2024)",
    bookId: 'rb-5e14-phb',
    summary: 'Disadvantage on all attack rolls and ability checks.',
    mechanics: ['Disadvantage on attack rolls.', 'Disadvantage on ability checks (including Initiative and Grapple escapes).'],
    tags: ['Condition', 'Debuff', '5e'],
  },
  {
    id: 'cond-5e-prone',
    title: 'Prone (5e / 2024)',
    system: '5e-2014',
    sourceBook: "Player's Handbook (2014 / 2024)",
    bookId: 'rb-5e14-phb',
    summary: 'Crawl at half speed (stand costs half speed); Disadvantage on attacks; melee attacks within 5 ft have Advantage, ranged attacks have Disadvantage.',
    mechanics: ['Stand up by spending half your Speed.', 'Your attacks have Disadvantage.', 'Attacks within 5 ft have Advantage; attacks beyond 5 ft have Disadvantage.'],
    tags: ['Condition', 'Positioning', '5e'],
  },
  {
    id: 'cond-5e-restrained',
    title: 'Restrained (5e / 2024)',
    system: '5e-2014',
    sourceBook: "Player's Handbook (2014 / 2024)",
    bookId: 'rb-5e14-phb',
    summary: 'Speed becomes 0; attack rolls against you have Advantage; your attacks and DEX saves have Disadvantage.',
    mechanics: ['Speed 0.', 'Your attacks and DEX saves have Disadvantage.', 'Attack rolls against you have Advantage.'],
    tags: ['Condition', 'Control', '5e'],
  },
  {
    id: 'cond-5e-stunned',
    title: 'Stunned (5e / 2024)',
    system: '5e-2014',
    sourceBook: "Player's Handbook (2014 / 2024)",
    bookId: 'rb-5e14-phb',
    summary: 'Incapacitated, auto-fail STR and DEX saving throws, and attacks against you have Advantage.',
    mechanics: ['Incapacitated.', 'Auto-fail STR and DEX saves.', 'Attack rolls against you have Advantage.'],
    tags: ['Condition', 'Control', '5e'],
  },
  {
    id: 'cond-5e-unconscious',
    title: 'Unconscious (5e / 2024)',
    system: '5e-2014',
    sourceBook: "Player's Handbook (2014 / 2024)",
    bookId: 'rb-5e14-phb',
    summary: 'Incapacitated, drop held items, fall Prone, Speed 0, auto-fail STR/DEX saves, and hits within 5 ft are automatic Critical Hits.',
    mechanics: ['Incapacitated & Prone; unaware of surroundings.', 'Auto-fail STR and DEX saves.', 'Hits within 5 ft are automatic Critical Hits (2 failed Death Saves at 0 HP).'],
    tags: ['Condition', 'Dying', '5e'],
  },

  // Pathfinder 1e Conditions
  {
    id: 'cond-pf1e-shaken-frightened-panicked',
    title: 'Shaken / Frightened / Panicked (PF1e Fear Track)',
    system: 'pf1e',
    sourceBook: 'Pathfinder 1e Core Rulebook',
    bookId: 'rb-pf1e-crb',
    summary: 'Escalating fear penalties: -2 on attacks, saves, skills, and ability checks (Frightened flees; Panicked drops held items and flees).',
    mechanics: ['Shaken: -2 penalty on attacks, saves, skill & ability checks.', 'Frightened: Shaken + must flee from source.', 'Stacking two Shaken effects escalates to Frightened.'],
    tags: ['Condition', 'Fear', 'PF1e'],
  },
  {
    id: 'cond-pf1e-sickened-nauseated',
    title: 'Sickened & Nauseated (PF1e)',
    system: 'pf1e',
    sourceBook: 'Pathfinder 1e Core Rulebook',
    bookId: 'rb-pf1e-crb',
    summary: 'Sickened inflicts -2 on attacks, weapon damage, saves, skills, and checks; Nauseated limits you to a single Move Action per turn.',
    mechanics: ['Sickened: -2 to attacks, weapon damage, saves, skills, checks.', 'Nauseated: Unable to attack, cast spells, or concentrate; 1 Move Action only.'],
    tags: ['Condition', 'Debuff', 'PF1e'],
  },
  {
    id: 'cond-pf1e-flat-footed',
    title: 'Flat-Footed (PF1e)',
    system: 'pf1e',
    sourceBook: 'Pathfinder 1e Core Rulebook',
    bookId: 'rb-pf1e-crb',
    summary: 'Before acting in combat (or while surprised), you lose your DEX bonus to AC, cannot make Attacks of Opportunity, and are vulnerable to Sneak Attack.',
    mechanics: ['Lose DEX and Dodge bonuses to AC (use Flat-Footed AC).', 'Cannot make Attacks of Opportunity or Immediate Actions.', 'Eligible target for Rogue Sneak Attack.'],
    tags: ['Condition', 'AC', 'PF1e'],
  },
  {
    id: 'cond-pf1e-staggered',
    title: 'Staggered (PF1e)',
    system: 'pf1e',
    sourceBook: 'Pathfinder 1e Core Rulebook',
    bookId: 'rb-pf1e-crb',
    summary: 'May take only a single Move Action or Standard Action each round (plus Swift/Free actions), preventing Full Attacks.',
    mechanics: ['Single Move OR Standard action per round.', 'Automatically applies at exactly 0 HP (Disabled).'],
    tags: ['Condition', 'Action Economy', 'PF1e'],
  },
  {
    id: 'cond-pf1e-dazed-stunned',
    title: 'Dazed & Stunned (PF1e)',
    system: 'pf1e',
    sourceBook: 'Pathfinder 1e Core Rulebook',
    bookId: 'rb-pf1e-crb',
    summary: 'Dazed prevents all actions (keeps AC); Stunned drops held items, prevents actions, removes DEX to AC, and inflicts -2 AC.',
    mechanics: ['Dazed: No actions, no AC penalty.', 'Stunned: Drop everything, no actions, -2 AC and lose DEX bonus to AC.'],
    tags: ['Condition', 'Control', 'PF1e'],
  },
  {
    id: 'cond-pf1e-entangled',
    title: 'Entangled (PF1e)',
    system: 'pf1e',
    sourceBook: 'Pathfinder 1e Core Rulebook',
    bookId: 'rb-pf1e-crb',
    summary: 'Move at half speed, cannot Run or Charge, take -2 to attacks and -4 to DEX, and must pass Concentration checks to cast.',
    mechanics: ['Half speed; no Run or Charge.', '-2 attack rolls, -4 effective DEX.', 'Concentration check (DC 15 + spell level) to cast spells.'],
    tags: ['Condition', 'Control', 'PF1e'],
  },
  {
    id: 'cond-pf1e-negative-levels',
    title: 'Energy Drain & Negative Levels (PF1e)',
    system: 'pf1e',
    sourceBook: 'Pathfinder 1e Core Rulebook',
    bookId: 'rb-pf1e-crb',
    summary: 'Each Negative Level imposes -1 to all d20 rolls, CMB/CMD, -5 max HP, and -1 effective level (death if equal to Hit Dice).',
    mechanics: ['-1 penalty to attacks, saves, skills, checks, CMB/CMD per negative level.', '-5 maximum HP per negative level.', 'Permanent negative levels require Restoration.'],
    tags: ['Condition', 'Necromancy', 'PF1e'],
  },

  // Pathfinder 2e Remaster Conditions
  {
    id: 'cond-pf2e-off-guard',
    title: 'Off-Guard (PF2e Remaster)',
    system: 'pf2e',
    sourceBook: 'Pathfinder 2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    summary: 'Renamed from Flat-Footed: imposes a -2 circumstance penalty to Armor Class (triggered by Flanking, Prone, Grabbed, Feint, Hidden).',
    mechanics: ['-2 circumstance penalty to AC.', 'Enables Rogue Sneak Attack.', 'Triggered automatically by flanking or being Prone/Grabbed.'],
    tags: ['Condition', 'AC', 'Remaster', 'PF2e'],
  },
  {
    id: 'cond-pf2e-frightened',
    title: 'Frightened X (PF2e)',
    system: 'pf2e',
    sourceBook: 'Pathfinder 2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    summary: 'Take a status penalty equal to value X to ALL checks and DCs (including AC and saves); reduces by 1 at the end of each of your turns.',
    mechanics: ['-X status penalty to AC, attacks, saves, skills, Perception, and spell DCs.', 'Decreases by 1 automatically at the end of your turn.'],
    tags: ['Condition', 'Status Penalty', 'PF2e'],
  },
  {
    id: 'cond-pf2e-sickened',
    title: 'Sickened X (PF2e)',
    system: 'pf2e',
    sourceBook: 'Pathfinder 2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    summary: 'Take -X status penalty to all checks and DCs and cannot ingest potions/elixirs; spend 1 Action to retch (Fortitude save) to reduce.',
    mechanics: ['-X status penalty to all checks and DCs.', 'Cannot willingly ingest anything (no healing potions/elixirs).', '1 Action Retch (Fortitude vs origin DC) reduces by 1 (2 on Crit Success).'],
    tags: ['Condition', 'Status Penalty', 'PF2e'],
  },
  {
    id: 'cond-pf2e-slowed-stunned',
    title: 'Slowed X & Stunned X (PF2e)',
    system: 'pf2e',
    sourceBook: 'Pathfinder 2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    summary: 'Lose X actions at the start of your turn (Stunned also prevents Reactions and reduces its value as actions are lost).',
    mechanics: ['Slowed X: Regain X fewer actions each turn (e.g. Slowed 1 = 2 actions/turn).', 'Stunned X: Cannot act or use Reactions; reduces by actions lost.', 'Slowed and Stunned do not stack—apply the higher loss.'],
    tags: ['Condition', '3-Action Economy', 'PF2e'],
  },
  {
    id: 'cond-pf2e-clumsy-enfeebled-stupefied',
    title: 'Clumsy X / Enfeebled X / Stupefied X (PF2e)',
    system: 'pf2e',
    sourceBook: 'Pathfinder 2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    summary: 'Attribute status penalties: Clumsy (-X DEX, AC, Reflex), Enfeebled (-X STR attacks/damage/Athletics), Stupefied (-X INT/WIS/CHA, Will, DC 5+X flat check to cast).',
    mechanics: ['Clumsy X: -X status to DEX checks/DCs (AC, Reflex, ranged attacks).', 'Enfeebled X: -X status to STR checks/damage.', 'Stupefied X: -X mental checks/DCs & flat check DC 5+X or lose spell.'],
    tags: ['Condition', 'Attribute Debuff', 'PF2e'],
  },
  {
    id: 'cond-pf2e-drained-doomed',
    title: 'Drained X & Doomed X (PF2e)',
    system: 'pf2e',
    sourceBook: 'Pathfinder 2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    summary: 'Drained reduces CON/Fort saves by X and drops max & current HP by Level × X; Doomed lowers your maximum Dying threshold by X.',
    mechanics: ['Drained X: -X status to CON/Fort saves; lose Level × X max & current HP.', 'Doomed X: Die at Dying (4 - X) instead of Dying 4.'],
    tags: ['Condition', 'Lethal', 'PF2e'],
  },
  {
    id: 'cond-pf2e-dying-wounded',
    title: 'Dying X & Wounded X (PF2e)',
    system: 'pf2e',
    sourceBook: 'Pathfinder 2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    summary: 'Dropping to 0 HP makes you Dying 1 (+ Wounded value; +1 extra on Critical Hit). Roll flat DC 10 + Dying recovery checks each turn.',
    mechanics: ['Recovery Check: Flat d20 vs DC 10 + Dying value.', 'Recovering from Dying increases Wounded by 1.', 'Clear Wounded via Treat Wounds (10 min) or full HP + 10 min rest.'],
    tags: ['Condition', 'Death & Dying', 'PF2e'],
  },
  {
    id: 'cond-pf2e-persistent-damage',
    title: 'Persistent Damage (PF2e)',
    system: 'pf2e',
    sourceBook: 'Pathfinder 2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    summary: 'Take ongoing damage (Bleed, Fire, Acid, Poison, Mental) at the end of each of your turns, then roll a DC 15 flat check to end it.',
    mechanics: ['Apply damage at end of your turn, then roll DC 15 flat check.', 'Assisted Recovery reduces flat check DC to 10 (or auto-ends).', 'Multiple sources of the same type do not stack—use the highest.'],
    tags: ['Condition', 'Damage Over Time', 'PF2e'],
  },
];

// ============================================================================
// Complete Core Rules Reference Entries Across All 4 Editions
// ============================================================================
const RAW_CORE_RULES: CompendiumEntry[] = [
  {
    id: 'rule-5e-concentration',
    title: 'Concentration & Spellcasting Limits (5e / 2024)',
    system: '5e-2024',
    category: 'Core Rules',
    sourceBook: "Player's Handbook (2024) & SRD 5.2",
    bookId: 'rb-55e-phb24',
    levelOrCr: 'Core Rule · Spellcasting',
    summary: 'You can concentrate on only one spell at a time. Taking damage forces a CON save (DC 10 or half damage taken, max DC 30 in 2024).',
    mechanics: [
      'Concentration Save DC = max(10, floor(damage / 2)), capped at DC 30 in 2024.',
      '2024 Rule: Only one spell slot may be expended per turn (replaces the old Bonus Action spell wording).',
      'Incapacitated, casting another Concentration spell, or dying ends Concentration immediately.',
    ],
    tags: ['Core Rules', 'Spellcasting', 'Concentration', '2024'],
  },
  {
    id: 'rule-5e-cover',
    title: 'Cover & Line of Sight (5e / 2024)',
    system: '5e-2014',
    category: 'Core Rules',
    sourceBook: "Player's Handbook (2014) & SRD 5.1",
    bookId: 'rb-5e14-phb',
    levelOrCr: 'Core Rule · Combat',
    summary: 'Obstacles grant Half Cover (+2 AC & DEX saves), Three-Quarters Cover (+5 AC & DEX saves), or Total Cover (cannot be targeted directly).',
    mechanics: [
      'Half Cover: +2 bonus to AC and Dexterity saving throws.',
      'Three-Quarters Cover: +5 bonus to AC and Dexterity saving throws.',
      'Total Cover: Cannot be targeted directly by attacks or spells (AoEs may still wrap around corners).',
    ],
    tags: ['Core Rules', 'Cover', 'Tactical Combat'],
  },
  {
    id: 'rule-5e-resting',
    title: 'Short Rest & Long Rest Recovery (5e / 2024)',
    system: '5e-2024',
    category: 'Core Rules',
    sourceBook: "Player's Handbook (2024) & SRD 5.2",
    bookId: 'rb-55e-phb24',
    levelOrCr: 'Core Rule · Exploration',
    summary: 'Short Rest (1 hour) lets you spend Hit Dice to heal; Long Rest (8 hours) restores all HP, all Hit Dice (2024), spell slots, and reduces Exhaustion by 1.',
    mechanics: [
      'Short Rest (1 hr): Spend Hit Dice (+ CON mod each) and recharge Short Rest features (Action Surge, Ki/Focus, Pact Magic).',
      'Long Rest (8 hrs): Restore full HP, spell slots, and 100% of Hit Dice (2024) or half Hit Dice (2014).',
      'Exhaustion: Reduces by 1 level per Long Rest with food and water.',
    ],
    tags: ['Core Rules', 'Resting', 'Hit Dice'],
  },
  {
    id: 'rule-5e-death-saves',
    title: 'Death Saving Throws & Stabilizing (5e / 2024)',
    system: '5e-2014',
    category: 'Core Rules',
    sourceBook: "Player's Handbook (2014) & SRD 5.1",
    bookId: 'rb-5e14-phb',
    levelOrCr: 'Core Rule · Combat',
    summary: 'At 0 HP, roll a flat d20 each turn (10+ = Success, 9- = Failure). Three successes stabilize; three failures kill. Nat 20 regains 1 HP; Nat 1 = 2 failures.',
    mechanics: [
      '3 Successes = Stable at 0 HP; 3 Failures = Character Death.',
      'Natural 20: Regain 1 HP and consciousness immediately.',
      'Taking damage at 0 HP = 1 failed Death Save (2 failures on a melee Critical Hit within 5 ft).',
    ],
    tags: ['Core Rules', 'Death Saves', '0 HP'],
  },
  {
    id: 'rule-5e-2024-bastions',
    title: 'Bastions & Stronghold Turns (2024 DMG)',
    system: '5e-2024',
    category: 'Core Rules',
    sourceBook: "Dungeon Master's Guide (2024)",
    bookId: 'rb-55e-dmg24',
    levelOrCr: 'Core Rule · Level 5+ Campaign',
    summary: 'At Level 5, characters acquire a Bastion with Basic & Special Facilities (Arcane Study, Armory, Smithy, Sanctuary, Teleportation Circle) taking Bastion Turns every 7 days.',
    mechanics: [
      'Level 5: 2 Special Facilities; grows to 4 at Level 9, 5 at Level 13, and 6 at Level 17.',
      'Bastion Orders: Craft, Empower, Harvest, Maintain, Recruit, Research, or Trade.',
      'Defenders protect the stronghold during Bastion Events while adventurers are away.',
    ],
    tags: ['Core Rules', 'Bastions', 'DMG 2024', 'Downtime'],
  },
  {
    id: 'rule-5e-multiclass-slots',
    title: 'Multiclass Spell Slot Progression (5e / 2024)',
    system: '5e-2014',
    category: 'Core Rules',
    sourceBook: "Player's Handbook (2014 / 2024)",
    bookId: 'rb-5e14-phb',
    levelOrCr: 'Core Rule · Multiclassing',
    summary: 'Combine Full Caster levels + half Paladin/Ranger/Artificer levels (rounded up for Artificer & 2024 half-casters) + 1/3 Eldritch Knight/Arcane Trickster for shared spell slots.',
    mechanics: [
      'Full Casters (Bard, Cleric, Druid, Sorcerer, Wizard): 1× level.',
      'Half Casters (Paladin, Ranger, Artificer): floor(L/2) in 2014 (ceil for Artificer & 2024 half-casters).',
      'Warlock Pact Magic stays separate, though slots can cast spells from either class.',
    ],
    tags: ['Core Rules', 'Multiclassing', 'Spell Slots'],
  },
  {
    id: 'rule-pf1e-combat-maneuvers',
    title: 'Combat Maneuvers — CMB & CMD (PF1e)',
    system: 'pf1e',
    category: 'Core Rules',
    sourceBook: 'Pathfinder 1e Core Rulebook',
    bookId: 'rb-pf1e-crb',
    levelOrCr: 'Core Rule · Tactical Combat',
    summary: 'Unified system for Bull Rush, Dirty Trick, Disarm, Drag, Grapple, Overrun, Reposition, Steal, Sunder, and Trip: roll d20 + CMB vs target CMD.',
    mechanics: [
      'CMB = BAB + STR mod + Special Size Modifier.',
      'CMD = 10 + BAB + STR mod + DEX mod + Special Size Mod + Dodge/Deflection/Sacred/Insight AC bonuses.',
      'Most maneuvers provoke an Attack of Opportunity unless you possess the Improved [Maneuver] feat.',
    ],
    tags: ['Core Rules', 'CMB', 'CMD', 'PF1e'],
  },
  {
    id: 'rule-pf1e-concentration',
    title: 'Casting Defensively & Concentration (PF1e)',
    system: 'pf1e',
    category: 'Core Rules',
    sourceBook: 'Pathfinder 1e Core Rulebook',
    bookId: 'rb-pf1e-crb',
    levelOrCr: 'Core Rule · Spellcasting',
    summary: 'Roll d20 + Caster Level + Casting Ability Mod against DC 15 + (2 × Spell Level) to cast in melee without provoking Attacks of Opportunity.',
    mechanics: [
      'Concentration Check = d20 + Caster Level + Key Casting Stat Modifier.',
      'Cast Defensively: DC 15 + (2 × Spell Level).',
      'Injured While Casting: DC 10 + Damage Dealt + Spell Level.',
    ],
    tags: ['Core Rules', 'Spellcasting', 'Concentration', 'PF1e'],
  },
  {
    id: 'rule-pf2e-degrees-of-success',
    title: 'Four Degrees of Success & +/-10 Crits (PF2e)',
    system: 'pf2e',
    category: 'Core Rules',
    sourceBook: 'Pathfinder 2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    levelOrCr: 'Core Rule · Resolution',
    summary: 'Every check yields Critical Success, Success, Failure, or Critical Failure. Beating a DC by 10+ upgrades to Crit Success; missing by 10+ drops to Crit Failure.',
    mechanics: [
      'Beat DC by 10+ = Critical Success (2× damage on Strikes, 0× damage on Basic Saves).',
      'Miss DC by 10+ = Critical Failure (2× damage on Basic Saves).',
      'Natural 20 upgrades the degree of success by 1 step; Natural 1 downgrades it by 1 step.',
    ],
    tags: ['Core Rules', 'Degrees of Success', 'Criticals', 'PF2e'],
  },
  {
    id: 'rule-pf2e-hero-points',
    title: 'Hero Points & Heroic Recovery (PF2e)',
    system: 'pf2e',
    category: 'Core Rules',
    sourceBook: 'Pathfinder 2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    levelOrCr: 'Core Rule · Heroic',
    summary: 'Characters start each session with 1 Hero Point (max 3). Spend 1 to reroll any check (Fortune effect) or spend all remaining Hero Points to avoid Dying.',
    mechanics: [
      'Spend 1 Hero Point: Reroll a failed attack, save, or skill check and use the second result.',
      'Heroic Recovery: Spend ALL remaining Hero Points (at least 1) when Dying would increase to stabilize at 0 HP without increasing Wounded.',
    ],
    tags: ['Core Rules', 'Hero Points', 'Remaster', 'PF2e'],
  },
  {
    id: 'rule-pf2e-counteract',
    title: 'Counteract Checks (PF2e)',
    system: 'pf2e',
    category: 'Core Rules',
    sourceBook: 'Pathfinder 2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    levelOrCr: 'Core Rule · Magic',
    summary: 'Used by Dispel Magic, Cleanse Affliction, and Counterspell: roll spell attack/skill check vs target DC and compare Counteract Ranks.',
    mechanics: [
      'Critical Success: Counteract target if its rank is ≤ your Counteract Rank + 3.',
      'Success: Counteract target if its rank is ≤ your Counteract Rank + 1.',
      'Failure: Counteract only if target rank is strictly lower than your Counteract Rank.',
    ],
    tags: ['Core Rules', 'Counteract', 'Dispel', 'PF2e'],
  },
  {
    id: 'rule-pf2e-recall-knowledge',
    title: 'Recall Knowledge & Weaknesses (PF2e Remaster)',
    system: 'pf2e',
    category: 'Core Rules',
    sourceBook: 'Pathfinder 2e Player Core (Remaster)',
    bookId: 'rb-pf2e-pc1',
    levelOrCr: 'Core Rule · Combat Tactics',
    summary: '1 Action secret skill check (Arcana, Nature, Occultism, Religion, Society, or Lore) to ask the GM a direct question about a creature’s lowest save, weaknesses, or abilities.',
    mechanics: [
      'Success: Ask 1 direct tactical question (e.g., lowest save, damage weakness, special reaction).',
      'Critical Success: Ask 2 questions and gain extra context.',
      'Specific Lore lowers the DC by -5; Unspecific Lore lowers the DC by -2.',
    ],
    tags: ['Core Rules', 'Recall Knowledge', 'Remaster', 'PF2e'],
  },
];

export const ALL_CONDITIONS_COMPENDIUM: CompendiumEntry[] = RAW_CONDITIONS.map((c) => ({
  id: c.id,
  title: c.title,
  system: c.system,
  category: 'Conditions',
  sourceBook: c.sourceBook,
  bookId: c.bookId,
  levelOrCr: 'Condition',
  summary: c.summary,
  mechanics: c.mechanics,
  tags: c.tags,
}));

export const ALL_CORE_RULES_COMPENDIUM: CompendiumEntry[] = RAW_CORE_RULES;

// ============================================================================
// Automated Compendium Mappers (Spells, Feats, Species, Equipment, Monsters)
// ============================================================================
function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatSpellLevelLabel(system: GameSystem, level: number, school: string): string {
  if (level === 0) return `${school} Cantrip`;
  if (system === 'pf2e') return `Rank ${level} · ${school}`;
  const suffix = level === 1 ? 'st' : level === 2 ? 'nd' : level === 3 ? 'rd' : 'th';
  return `${level}${suffix}-Level ${school}`;
}

export function mapSpellsToCompendium(spells: CatalogSpellEntry[]): CompendiumEntry[] {
  return spells.map((spell) => {
    const mechanics: string[] = [
      `Casting Time: ${spell.castingTime} · Range: ${spell.range}${spell.areaSizeFt ? ` · Area: ${spell.areaSizeFt}-ft ${spell.areaType ?? 'area'}` : ''}`,
    ];
    if (spell.saveType) {
      mechanics.push(`Resolution: ${spell.saveType === 'Attack' ? 'Spell Attack Roll' : `${spell.saveType} Saving Throw`}`);
    }
    if (spell.damageDice) {
      mechanics.push(
        `Damage: ${spell.damageDice} ${spell.damageType ?? ''}${spell.scalingDicePerLevel ? ` (+${spell.scalingDicePerLevel} per +${spell.scalingStep ?? 1} level/rank)` : ''}`.trim()
      );
    }
    if (spell.healingDice) {
      mechanics.push(
        `Healing: ${spell.healingDice}${spell.scalingDicePerLevel ? ` (+${spell.scalingDicePerLevel} per +${spell.scalingStep ?? 1} level/rank)` : ''}`
      );
    }
    if (spell.concentration) mechanics.push('Requires Concentration.');
    if (spell.sustained) mechanics.push('Sustained spell (1 Action per turn to maintain).');
    if (spell.ritual) mechanics.push('Ritual: Can be cast without expending a spell slot (+10 min).');

    const tags = [spell.school, spell.baseLevel === 0 ? 'Cantrip' : `Level ${spell.baseLevel}`];
    if (spell.damageType) tags.push(spell.damageType);
    if (spell.concentration) tags.push('Concentration');
    if (spell.ritual) tags.push('Ritual');

    return {
      id: `comp-spell-${spell.system}-${slugify(spell.name)}`,
      title: spell.name,
      system: spell.system,
      category: 'Spells',
      sourceBook: spell.sourceBook,
      bookId: spell.bookId,
      levelOrCr: formatSpellLevelLabel(spell.system, spell.baseLevel, spell.school),
      summary: spell.description,
      mechanics,
      tags,
      spellTemplate: {
        name: spell.name,
        baseLevel: spell.baseLevel,
        school: spell.school,
        castingTime: spell.castingTime,
        range: spell.range,
        areaType: spell.areaType,
        areaSizeFt: spell.areaSizeFt,
        saveType: spell.saveType,
        damageDice: spell.damageDice,
        scalingDicePerLevel: spell.scalingDicePerLevel,
        scalingStep: spell.scalingStep,
        damageType: spell.damageType,
        healingDice: spell.healingDice,
        concentration: spell.concentration,
        sustained: spell.sustained,
        ritual: spell.ritual,
        sourceBook: spell.sourceBook,
        bookId: spell.bookId,
        description: spell.description,
        system: spell.system,
      },
    };
  });
}

function defaultBookIdForSystem(system: GameSystem): string {
  switch (system) {
    case '5e-2014':
      return 'rb-5e14-phb';
    case '5e-2024':
      return 'rb-55e-phb24';
    case 'pf1e':
      return 'rb-pf1e-crb';
    case 'pf2e':
      return 'rb-pf2e-pc1';
  }
}

export function mapFeatsToCompendium(
  feats: FeatOption[],
  fightingStyles: SimpleChoiceOption[],
  weaponMasteries: SimpleChoiceOption[]
): CompendiumEntry[] {
  const entries: CompendiumEntry[] = [];

  for (const feat of feats) {
    for (const system of feat.systems) {
      const mechanics: string[] = [`Category: ${feat.category} Feat`];
      if (feat.prerequisites) mechanics.push(`Prerequisites: ${feat.prerequisites}`);
      if (feat.abilityBonus) {
        const bonuses = Object.entries(feat.abilityBonus)
          .map(([k, v]) => `+${v} ${k.toUpperCase()}`)
          .join(', ');
        mechanics.push(`Ability Score Increase: ${bonuses}`);
      }
      if (feat.hpPerLevelBonus) mechanics.push(`Bonus HP: +${feat.hpPerLevelBonus} HP per character level`);
      if (feat.initiativeBonus) mechanics.push(`Initiative Bonus: +${feat.initiativeBonus}`);
      if (feat.acBonus) mechanics.push(`Armor Class Bonus: +${feat.acBonus}`);
      mechanics.push(feat.summary);

      const bookId =
        feat.bookId &&
        ((system === '5e-2014' && feat.bookId.startsWith('rb-5e14-')) ||
          (system === '5e-2024' && feat.bookId.startsWith('rb-55e-')) ||
          (system === 'pf1e' && feat.bookId.startsWith('rb-pf1e-')) ||
          (system === 'pf2e' && feat.bookId.startsWith('rb-pf2e-')))
          ? feat.bookId
          : defaultBookIdForSystem(system);

      entries.push({
        id: `comp-feat-${system}-${feat.id}`,
        title: feat.name,
        system,
        category: 'Feats & Masteries',
        sourceBook: feat.sourceBook ?? 'Core Rulebook',
        bookId,
        levelOrCr: `${feat.category} Feat`,
        summary: feat.summary,
        mechanics,
        tags: ['Feat', feat.category, ...(feat.prerequisites ? ['Prerequisite'] : [])],
      });
    }
  }

  for (const fs of fightingStyles) {
    for (const system of ['5e-2014', '5e-2024'] as const) {
      entries.push({
        id: `comp-fs-${system}-${fs.id}`,
        title: `Fighting Style: ${fs.name}`,
        system,
        category: 'Feats & Masteries',
        sourceBook: fs.sourceBook ?? "Player's Handbook",
        bookId: system === '5e-2024' ? 'rb-55e-phb24' : (fs.bookId ?? 'rb-5e14-phb'),
        levelOrCr: 'Fighting Style Feat',
        summary: fs.summary,
        mechanics: [`Martial Fighting Style: ${fs.name}`, fs.summary],
        tags: ['Fighting Style', 'Combat', system === '5e-2024' ? '2024' : '5e'],
      });
    }
  }

  for (const wm of weaponMasteries) {
    entries.push({
      id: `comp-wm-5e24-${wm.id}`,
      title: `Weapon Mastery: ${wm.name}`,
      system: '5e-2024',
      category: 'Feats & Masteries',
      sourceBook: wm.sourceBook ?? "Player's Handbook (2024) & SRD 5.2",
      bookId: wm.bookId ?? 'rb-55e-phb24',
      levelOrCr: '2024 Weapon Mastery',
      summary: wm.summary,
      mechanics: [`Weapon Mastery Property: ${wm.name}`, wm.summary],
      tags: ['Weapon Mastery', 'Combat', '2024'],
    });
  }

  return entries;
}

export function mapRacesToCompendium(races: RaceSpeciesOption[]): CompendiumEntry[] {
  return races.map((race) => {
    const bonuses = Object.entries(race.abilityBonuses)
      .filter(([, val]) => typeof val === 'number' && val !== 0)
      .map(([k, val]) => `${val! > 0 ? '+' : ''}${val} ${k.toUpperCase()}`)
      .join(', ');
    const mechanics: string[] = [
      `Size: ${race.size} · Speed: ${race.speed} ft${race.darkvisionFt ? ` · Darkvision ${race.darkvisionFt} ft` : ''}${race.ancestryHp ? ` · Ancestry HP: ${race.ancestryHp}` : ''}`,
      ...(bonuses ? [`Ability Modifiers: ${bonuses}${race.freeBoosts ? ` + ${race.freeBoosts} Free Boost(s)` : ''}`] : []),
      `Languages: ${race.languages.join(', ')}${race.extraLanguageChoices ? ` (+${race.extraLanguageChoices} choice)` : ''}`,
      ...race.traits.slice(0, 4).map((t) => `${t.name}: ${t.summary}`),
    ];

    return {
      id: `comp-race-${race.id}`,
      title: race.name,
      system: race.system,
      category: 'Species & Ancestries',
      sourceBook: race.sourceBook ?? 'Core Rulebook',
      bookId: race.bookId ?? defaultBookIdForSystem(race.system),
      levelOrCr: `${race.size} ${race.creatureType ?? 'Humanoid'} · ${race.speed} ft`,
      summary: race.traits[0]?.summary ?? `${race.name} playable lineage (${race.size}, ${race.speed} ft speed).`,
      mechanics,
      tags: [
        race.system === 'pf2e' ? 'Ancestry' : race.system === '5e-2024' ? 'Species' : 'Race',
        race.size,
        ...(race.sourceCode ? [race.sourceCode] : []),
        ...(race.darkvisionFt ? ['Darkvision'] : []),
      ],
    };
  });
}

export function mapEquipmentToCompendium(items: EquipmentCatalogItem[]): CompendiumEntry[] {
  return items.map((item) => {
    const isPf2e = item.id.includes('pf2e') || item.name.includes('PF2e');
    const isPf1e = item.id.includes('pf1e') || item.name.includes('PF1e');
    const system: GameSystem = isPf2e ? 'pf2e' : isPf1e ? 'pf1e' : '5e-2024';
    const bookId = isPf2e
      ? 'rb-pf2e-tv'
      : isPf1e
        ? 'rb-pf1e-ue'
        : item.costGp >= 400
          ? 'rb-55e-dmg24'
          : 'rb-55e-phb24';
    const sourceBook = isPf2e
      ? 'Treasure Vault (Remastered) / Player Core'
      : isPf1e
        ? 'Ultimate Equipment / PF1e Core Rulebook'
        : item.costGp >= 400
          ? "Dungeon Master's Guide (2024 / 2014)"
          : "Player's Handbook (2024 / 2014)";

    const mechanics: string[] = [
      `Category: ${item.category[0].toUpperCase() + item.category.slice(1)} · Value: ${item.costGp.toLocaleString()} gp${item.weightLb ? ` · Weight: ${item.weightLb} lb` : ''}`,
    ];
    if (item.armorStats) {
      mechanics.push(
        `Armor: Base AC ${item.armorStats.baseAc} (${item.armorStats.armorCategory}) · Max DEX: ${item.armorStats.maxDex === null ? 'Unlimited' : `+${item.armorStats.maxDex}`}`
      );
    }
    if (item.shieldBonus) {
      mechanics.push(`Shield Bonus: +${item.shieldBonus} AC`);
    }
    if (item.weaponTemplate) {
      mechanics.push(
        `Weapon: ${item.weaponTemplate.damageDice} ${item.weaponTemplate.damageType}${item.weaponTemplate.magicBonus ? ` (+${item.weaponTemplate.magicBonus} Magic)` : ''}${item.weaponTemplate.mastery ? ` · Mastery: ${item.weaponTemplate.mastery}` : ''}`
      );
    }
    mechanics.push(item.summary);

    return {
      id: `comp-eq-${item.id}`,
      title: item.name,
      system,
      category: 'Equipment',
      sourceBook,
      bookId,
      levelOrCr: `${item.category[0].toUpperCase() + item.category.slice(1)} · ${item.costGp.toLocaleString()} gp`,
      summary: item.summary,
      mechanics,
      tags: [
        'Equipment',
        item.category[0].toUpperCase() + item.category.slice(1),
        ...(item.costGp >= 400 ? ['Magic Item'] : ['Mundane']),
      ],
    };
  });
}

function guessMonsterBookId(m: MonsterCodexEntry): string {
  const sb = m.sourceBook.toLowerCase();
  if (m.system === '5e-2014') {
    if (sb.includes('multiverse') || sb.includes('mpmm')) return 'rb-5e14-mpmm';
    if (sb.includes('volo')) return 'rb-5e14-vgtm';
    if (sb.includes('tome of foes')) return 'rb-5e14-mtof';
    if (sb.includes('fizban')) return 'rb-5e14-ftod';
    if (sb.includes('bigby')) return 'rb-5e14-bgg';
    if (sb.includes('ravenloft')) return 'rb-5e14-vrgtr';
    return 'rb-5e14-mm';
  }
  if (m.system === '5e-2024') {
    if (sb.includes('dragon delves')) return 'rb-55e-dd25';
    return 'rb-55e-mm25';
  }
  if (m.system === 'pf1e') {
    if (sb.includes('monster codex')) return 'rb-pf1e-mc';
    if (sb.includes('bestiary 2') || sb.includes('bestiary 3') || sb.includes('bestiary 4')) return 'rb-pf1e-b2';
    return 'rb-pf1e-crb';
  }
  if (sb.includes('book of the dead')) return 'rb-pf2e-botd';
  if (sb.includes('howl')) return 'rb-pf2e-hotw';
  return 'rb-pf2e-gmc';
}

export function mapMonstersToCompendium(monsters: MonsterCodexEntry[]): CompendiumEntry[] {
  return monsters.map((m) => ({
    id: `comp-${m.id}`,
    title: m.name,
    system: m.system,
    category: 'Monsters',
    sourceBook: m.sourceBook,
    bookId: guessMonsterBookId(m),
    levelOrCr: `${m.crOrLevel} · ${m.size} ${m.creatureType}`,
    summary: m.summary,
    mechanics: [
      `AC ${m.ac} · HP ${m.hpMax} · Initiative ${m.initMod >= 0 ? `+${m.initMod}` : m.initMod} · Speed ${m.speed}`,
      `Actions: ${m.actionsSummary}`,
    ],
    tags: [m.creatureType, m.size, m.crOrLevel, ...m.tags.slice(0, 3)],
    monsterTemplate: {
      name: m.name,
      hpMax: m.hpMax,
      ac: m.ac,
      initMod: m.initMod,
      sizeSquares: m.sizeSquares,
      color: m.color,
    },
  }));
}
