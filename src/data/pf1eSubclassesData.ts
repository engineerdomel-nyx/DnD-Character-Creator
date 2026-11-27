import type { SubclassOption } from './subclassesData.ts';

const CRB = 'Pathfinder 1e Core Rulebook';
const APG = "Advanced Player's Guide (PF1e)";
const UM = 'Ultimate Magic';
const UC = 'Ultimate Combat';
const ACG = 'Advanced Class Guide';
const PU = 'Pathfinder Unchained';
const OA = 'Occult Adventures';
const UI = 'Ultimate Intrigue';
const UW = 'Ultimate Wilderness';

function pf1eSub(
  id: string,
  classId: string,
  name: string,
  bookId: string,
  sourceBook: string,
  sourceCode: string,
  summary: string,
  features: { name: string; summary: string }[],
  unlockLevel = 1
): SubclassOption {
  return {
    id,
    classId,
    system: 'pf1e',
    name,
    bookId,
    sourceBook,
    sourceCode,
    unlockLevel,
    summary,
    features: features.map((f) => ({
      name: f.name,
      source: `${name} (${sourceCode})`,
      summary: f.summary,
    })),
  };
}

/**
 * Authentic PF1e Subclasses, Archetypes, Bloodlines, Domains, Mysteries, Orders,
 * Patrons, Elements, Disciplines, and Spirits for all newly added PF1e classes.
 * (Merged into ALL_SUBCLASS_OPTIONS in subclassesData.ts)
 */
export const PF1E_EXTRA_SUBCLASS_OPTIONS: SubclassOption[] = [
  // === BARD ===
  pf1eSub(
    'sub-pf1e-bard-archaeologist',
    'pf1e-bard',
    'Archaeologist Archetype',
    'rb-pf1e-uc',
    UC,
    'PF1e UC',
    'Trades group performance for Archaeologist’s Luck (+1 luck to attacks, saves, skills, weapon damage as a swift action), Trapfinding, and Rogue Talents.',
    [
      { name: 'Archaeologist’s Luck', summary: 'Swift action for +1 luck bonus (+1 per 6 levels) to attack rolls, saving throws, skill checks, and weapon damage rolls.' },
      { name: 'Clever Explorer (Lvl 2)', summary: 'Add half Bard level to Disable Device and Perception checks to locate/disarm traps.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-bard-arcane-duelist',
    'pf1e-bard',
    'Arcane Duelist Archetype',
    'rb-pf1e-apg',
    APG,
    'PF1e APG',
    'Martial skald-blade specialist with Arcane Strike at Level 1, Rallying Cry, Bladethirst, and medium/heavy armor casting.',
    [
      { name: 'Arcane Strike (Bonus Feat)', summary: 'Swift action to add +1 (+1 per 5 CL) damage to weapons and treat them as magic.' },
      { name: 'Rallying Cry', summary: 'Use Intimidate check via Bardic Performance to bolster allies against fear.' },
    ]
  ),

  // === CLERIC ===
  pf1eSub(
    'sub-pf1e-cleric-sun-healing',
    'pf1e-cleric',
    'Sun & Healing Domains',
    'rb-pf1e-crb',
    CRB,
    'PF1e CRB',
    'Radiant champion of Sarenrae or Iomedae adding Cleric level to Channel Energy damage vs undead and empowering healing magic.',
    [
      { name: 'Sun’s Blessing', summary: 'Add your Cleric level to Channel Positive Energy damage against undead and strip their Channel Resistance.' },
      { name: 'Rebuke Death', summary: 'Touch a living creature below 0 HP to restore 1d4 + 1/2 Cleric level HP (3 + WIS/day).' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-cleric-war-glory',
    'pf1e-cleric',
    'War & Glory Domains',
    'rb-pf1e-crb',
    CRB,
    'PF1e CRB',
    'Battlefield crusader empowering allies with Battle Rage, Touch of Glory, and boosted Channel Energy DCs.',
    [
      { name: 'Battle Rage', summary: 'Touch an ally to grant +1/2 Cleric level (min +1) bonus on melee damage rolls for 1 round (3 + WIS/day).' },
      { name: 'Touch of Glory', summary: 'Grant a creature a bonus equal to your Cleric level on a single Charisma-based skill or ability check.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-cleric-ecclesitheurge',
    'pf1e-cleric',
    'Ecclesitheurge Archetype',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Unarmored scholar-priest able to prepare primary domain spells in regular spell slots and swap secondary deity domains daily.',
    [
      { name: 'Domain Mastery', summary: 'Prepare spells from your primary domain in non-domain slots and switch secondary domain each morning.' },
      { name: 'Blessing of the Faithful', summary: 'Standard action to grant a +2 sacred bonus to an ally’s AC, attack, saves, or skills within 30 ft.' },
    ]
  ),

  // === DRUID ===
  pf1eSub(
    'sub-pf1e-druid-animal-companion',
    'pf1e-druid',
    'Nature Bond: Animal Companion',
    'rb-pf1e-crb',
    CRB,
    'PF1e CRB',
    'Fight alongside a loyal Big Cat, Wolf, Bear, or Roc companion that scales with your Druid level and shares spells.',
    [
      { name: 'Animal Companion & Link', summary: 'Handle your companion as a free action (+4 Handle Animal) and share personal-range Druid spells.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-druid-weather-domain',
    'pf1e-druid',
    'Nature Bond: Weather / Storm Domain',
    'rb-pf1e-crb',
    CRB,
    'PF1e CRB',
    'Pure caster Druid channeling Storm Burst blasts, Call Lightning, and bonus elemental domain slots.',
    [
      { name: 'Storm Burst', summary: '30-ft ranged touch attack dealing 1d6 + 1/2 Druid level nonlethal damage and imposing -2 attack rolls for 1 round (3 + WIS/day).' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-druid-goliath',
    'pf1e-druid',
    'Goliath Druid Archetype',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Primal giant-shifter wielding oversized weapons and transforming into trolls, giants, and megafauna via Wild Shape.',
    [
      { name: 'Primal Bond & Giant Form', summary: 'Access Rage/Strength domains or dinosaur companions; Wild Shape into Large and Huge Giants at higher levels.' },
    ]
  ),

  // === MONK ===
  pf1eSub(
    'sub-pf1e-monk-zen-archer',
    'pf1e-monk',
    'Zen Archer Archetype',
    'rb-pf1e-apg',
    APG,
    'PF1e APG',
    'Legendary bow-master using Flurry of Blows with a longbow, Point-Blank Master, and WIS to ranged attack rolls at Level 3.',
    [
      { name: 'Flurry of Blows (Bow)', summary: 'Use Flurry of Blows exclusively with bows, gaining Perfect Strike and free archery bonus feats.' },
      { name: 'Zen Archery (Lvl 3)', summary: 'Use WIS modifier instead of DEX on ranged attack rolls with any bow.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-monk-qinggong',
    'pf1e-monk',
    'Qinggong / Master of Many Styles',
    'rb-pf1e-um',
    UM,
    'PF1e UM',
    'Flexible Ki master swapping standard Monk features for spell-like Ki powers (Barkskin, True Strike, Scorching Ray) or fusing two Style Feats.',
    [
      { name: 'Ki Power Flexibility', summary: 'Replace fixed higher-level Monk abilities with custom spell-like Ki Powers and martial style stances.' },
    ]
  ),

  // === RANGER ===
  pf1eSub(
    'sub-pf1e-ranger-archery',
    'pf1e-ranger',
    'Archery Combat Style',
    'rb-pf1e-crb',
    CRB,
    'PF1e CRB',
    'Deadly sharpshooter unlocking Rapid Shot, Manyshot, and Improved Precise Shot without needing prerequisite feats.',
    [
      { name: 'Archery Style Feats (Lvl 2+)', summary: 'Select Rapid Shot, Point-Blank Shot, or Precise Shot at Level 2, and Manyshot / Improved Precise Shot at Level 6.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-ranger-two-weapon',
    'pf1e-ranger',
    'Two-Weapon Combat Style',
    'rb-pf1e-crb',
    CRB,
    'PF1e CRB',
    'Twin-blade skirmisher unlocking Two-Weapon Fighting and Improved TWF regardless of DEX score.',
    [
      { name: 'Two-Weapon Style Feats (Lvl 2+)', summary: 'Bypass high DEX requirements for Two-Weapon Fighting, Double Slice, and Improved Two-Weapon Fighting.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-ranger-guide',
    'pf1e-ranger',
    'Guide Archetype',
    'rb-pf1e-apg',
    APG,
    'PF1e APG',
    'Replaces narrow Favored Enemy with Ranger’s Focus—declare any single foe in combat for +2 attack and damage rolls.',
    [
      { name: 'Ranger’s Focus (1/Day)', summary: 'Swift action to designate any target for +2 attack and damage rolls until defeated (scales to +8).' },
    ]
  ),

  // === ROGUE ===
  pf1eSub(
    'sub-pf1e-rogue-knife-master',
    'pf1e-rogue',
    'Knife Master Archetype',
    'rb-pf1e-uc',
    UC,
    'PF1e UC',
    'Dagger and kukri specialist upgrading Sneak Attack dice from d6s to d8s with light blades.',
    [
      { name: 'Sneak Stab (d8)', summary: 'Roll d8s instead of d6s for Sneak Attack damage with daggers, kukris, punch daggers, and starknives (d4s with other weapons).' },
      { name: 'Hidden Blade', summary: 'Add 1/2 Rogue level to Sleight of Hand checks to conceal light blades.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-rogue-scout',
    'pf1e-rogue',
    'Scout Archetype',
    'rb-pf1e-apg',
    APG,
    'PF1e APG',
    'Mobile skirmisher able to trigger Sneak Attack automatically on charges (Lvl 4) and whenever moving 10+ ft (Lvl 8).',
    [
      { name: 'Scout’s Charge (Lvl 4) & Skirmisher (Lvl 8)', summary: 'Treat targets as flat-footed at the end of a charge and qualify for Sneak Attack after moving 10+ ft.' },
    ]
  ),

  // === SORCERER ===
  pf1eSub(
    'sub-pf1e-sorcerer-draconic',
    'pf1e-sorcerer',
    'Draconic Bloodline',
    'rb-pf1e-crb',
    CRB,
    'PF1e CRB',
    'Channel ancient dragon heritage: +1 damage per die on spells of your energy type, claws, natural armor, breath weapon, and wings.',
    [
      { name: 'Draconic Bloodline Arcana', summary: 'Spells with your dragon’s energy descriptor deal +1 damage per die rolled.' },
      { name: 'Claws (3 + CHA Rounds/Day)', summary: 'Free action to grow two 1d4 primary claw attacks.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-sorcerer-arcane',
    'pf1e-sorcerer',
    'Arcane Bloodline',
    'rb-pf1e-crb',
    CRB,
    'PF1e CRB',
    'Pure metamagic prodigy gaining an Arcane Bond (familiar or bonded item), higher metamagic DCs, and bonus spells known.',
    [
      { name: 'Arcane Bloodline Arcana', summary: 'Increase the save DC of any spell modified by a metamagic feat that raises its casting time by +1.' },
      { name: 'Arcane Bond', summary: 'Gain a Familiar or Bonded Object exactly as a Wizard of your Sorcerer level.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-sorcerer-sage',
    'pf1e-sorcerer',
    'Sage (Wildblooded) Bloodline',
    'rb-pf1e-um',
    UM,
    'PF1e UM',
    'Scholarly Wildblooded variant of Arcane that uses Intelligence instead of Charisma for all Sorcerer spellcasting and bloodline powers.',
    [
      { name: 'Arcane Bolt & INT Casting', summary: 'Use INT for Sorcerer spells and DCs; fire a 30-ft ranged touch force bolt dealing 1d4 + 1/2 level damage (3 + INT/day).' },
    ]
  ),

  // === ANTIPALADIN ===
  pf1eSub(
    'sub-pf1e-antipaladin-tyrant',
    'pf1e-antipaladin',
    'Tyrant Archetype',
    'rb-pf1e-ui',
    UI,
    'PF1e UI',
    'Lawful Evil iron-fisted conqueror replacing Chaotic Evil restrictions with diabolic discipline and fear-inducing rule.',
    [
      { name: 'Lawful Evil Code & Diabolic Boon', summary: 'Channel Lawful Evil authority with full Smite Good, Unholy Resilience, and Fiendish Boon.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-antipaladin-insinuator',
    'pf1e-antipaladin',
    'Insinuator Archetype',
    'rb-pf1e-ha',
    'Horror Adventures',
    'PF1e HA',
    'Self-serving mercenary antipaladin invoking outsider patrons daily to Smite Impiety against foes of opposing alignments.',
    [
      { name: 'Invoke Patron & Selfish Healing', summary: 'Channel a chosen outsider patron each day and use Selfish Healing on yourself as a swift action.' },
    ]
  ),

  // === CAVALIER ===
  pf1eSub(
    'sub-pf1e-cavalier-order-sword',
    'pf1e-cavalier',
    'Order of the Sword',
    'rb-pf1e-apg',
    APG,
    'PF1e APG',
    'Chivalrous mounted knight gaining +1 morale bonus to attack rolls vs challenged foes while mounted and adding mount STR on mounted charges.',
    [
      { name: 'Order of the Sword Challenge', summary: 'Gain +1 morale bonus (+1 per 4 levels) on attack rolls against your challenged target while mounted.' },
      { name: 'By My Honor (Lvl 2)', summary: 'Choose one alignment aspect and gain a +2 morale bonus on one save type while upholding it.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-cavalier-order-dragon',
    'pf1e-cavalier',
    'Order of the Dragon',
    'rb-pf1e-apg',
    APG,
    'PF1e APG',
    'Tactical party protector whose Challenge grants allies +1 circumstance bonus to attack rolls and whose Aid Another scales to +3/+4.',
    [
      { name: 'Order of the Dragon Challenge', summary: 'Allies receive a +1 circumstance bonus (+1 per 4 levels) on melee attack rolls against your challenged foe.' },
      { name: 'Aid Allies (Lvl 2)', summary: 'Aid Another grants +3 bonus (scaling up to +6) instead of +2.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-cavalier-gendarme',
    'pf1e-cavalier',
    'Gendarme Archetype',
    'rb-pf1e-uc',
    UC,
    'PF1e UC',
    'Heavy shock cavalry swapping Tactician for bonus mounted combat feats (Power Attack, Ride-By Attack, Spirited Charge).',
    [
      { name: 'Bonus Mounted Feats', summary: 'Gain a bonus mounted combat feat at Levels 1, 5, 8, 14, and 20.' },
    ]
  ),

  // === INQUISITOR ===
  pf1eSub(
    'sub-pf1e-inquisitor-sanctified-slayer',
    'pf1e-inquisitor',
    'Sanctified Slayer Archetype',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Church assassin trading Judgment for Studied Target, Sneak Attack (+1d6 scaling), and Slayer Talents.',
    [
      { name: 'Studied Target & Sneak Attack', summary: 'Study heretics for scaling attack, damage, and DC bonuses plus Sneak Attack starting at Level 4.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-inquisitor-monster-tactician',
    'pf1e-inquisitor',
    'Monster Tactician Archetype',
    'rb-pf1e-ag',
    "Adventurer's Guide",
    'PF1e AG',
    'Summons celestial or fiendish allies as a standard action (1 min/level) and shares all Inquisitor Teamwork Feats with summoned creatures.',
    [
      { name: 'Summon Monster SLA & Summon Tactics', summary: 'Cast Summon Monster I–IX (3 + WIS/day) lasting 1 min/level and share your Teamwork Feats automatically.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-inquisitor-conversion',
    'pf1e-inquisitor',
    'Conversion Inquisition',
    'rb-pf1e-um',
    UM,
    'PF1e UM',
    'Silver-tongued inquisitor using Wisdom instead of Charisma for Bluff, Diplomacy, and Intimidate checks.',
    [
      { name: 'Charm of Wisdom', summary: 'Use your WIS modifier instead of CHA on all Bluff, Diplomacy, and Intimidate skill checks.' },
    ]
  ),

  // === ORACLE ===
  pf1eSub(
    'sub-pf1e-oracle-life',
    'pf1e-oracle',
    'Life Mystery',
    'rb-pf1e-apg',
    APG,
    'PF1e APG',
    'Premier divine healer channeling Positive Energy, Life Link (healing allies 5 HP/round automatically), and Safe Curing.',
    [
      { name: 'Channel / Life Link Revelation', summary: 'Choose Channel Positive Energy (1 + CHA/day) or Life Link (bond allies to transfer 5 damage/round to yourself).' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-oracle-battle',
    'pf1e-oracle',
    'Battle Mystery',
    'rb-pf1e-apg',
    APG,
    'PF1e APG',
    'Frontline war-prophet unlocking War Sight (roll twice for Initiative), Skill at Arms (Heavy Armor & Martial Weapons), and Weapon Mastery.',
    [
      { name: 'Skill at Arms / War Sight', summary: 'Gain proficiency with all martial weapons and heavy armor, or roll twice on Initiative and take the higher result.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-oracle-lore',
    'pf1e-oracle',
    'Lore Mystery',
    'rb-pf1e-apg',
    APG,
    'PF1e APG',
    'Omniscient diviner adding CHA instead of DEX to AC and Reflex saves via Sidestep Secret and querying Lore Keeper.',
    [
      { name: 'Sidestep Secret', summary: 'Add your CHA modifier instead of DEX to both AC and Reflex saving throws (capped by armor Max DEX).' },
    ]
  ),

  // === SUMMONER ===
  pf1eSub(
    'sub-pf1e-summoner-quadruped',
    'pf1e-summoner',
    'Quadruped Eidolon (Pounce Striker)',
    'rb-pf1e-apg',
    APG,
    'PF1e APG',
    'Fast 40-ft four-legged outsider built for Pounce, Claws, Bite, and devastating full-attack charges.',
    [
      { name: 'Quadruped Base Form', summary: '40 ft base speed, Bite (1d6), +2 natural armor, and eligible for Pounce evolution.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-summoner-master-summoner',
    'pf1e-summoner',
    'Master Summoner Archetype',
    'rb-pf1e-um',
    UM,
    'PF1e UM',
    'Commands multiple simultaneous Summon Monster hordes (5 + CHA/day) with Augment Summoning at Level 2.',
    [
      { name: 'Lesser Eidolon & Mass Summoning', summary: 'Use Summon Monster SLA 5 + CHA times/day even while your Lesser Eidolon is present.' },
    ]
  ),

  // === WITCH ===
  pf1eSub(
    'sub-pf1e-witch-elements',
    'pf1e-witch',
    'Elements Patron (Slumber & Evil Eye)',
    'rb-pf1e-apg',
    APG,
    'PF1e APG',
    'Blaster-controller combining iconic Witch debuff Hexes with Fireball, Flaming Sphere, and Cone of Cold.',
    [
      { name: 'Slumber / Evil Eye Hex', summary: 'Put foes to sleep (Will negates) or impose -2 to AC, attacks, saves, or skills (-4 at Lvl 8), extendable with Cackle.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-witch-shadow',
    'pf1e-witch',
    'Shadow / Time Patron',
    'rb-pf1e-um',
    UM,
    'PF1e UM',
    'Battlefield manipulator adding Shadow Conjuration, Haste, and Silence to the Witch’s arcane repertoire.',
    [
      { name: 'Patron Spells & Hexcraft', summary: 'Unlock Haste, Shadow Evocation, and Fortune/Misfortune reroll Hexes.' },
    ]
  ),

  // === GUNSLINGER ===
  pf1eSub(
    'sub-pf1e-gunslinger-pistolero',
    'pf1e-gunslinger',
    'Pistolero Archetype',
    'rb-pf1e-uc',
    UC,
    'PF1e UC',
    'Fast-draw one-handed pistol duelist adding Up Close and Deadly (+1d6 precision damage on touch shots).',
    [
      { name: 'Up Close and Deadly', summary: 'Spend 1 Grit to add +1d6 extra damage (+1d6 every 5 levels) to a one-handed firearm shot (half damage even on a miss).' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-gunslinger-musket-master',
    'pf1e-gunslinger',
    'Musket Master Archetype',
    'rb-pf1e-uc',
    UC,
    'PF1e UC',
    'Long-range rifle sniper gaining Rapid Reload (Musket) at Level 1 and reloading two-handed firearms as one-handed weapons at Level 3.',
    [
      { name: 'Rapid Reload & Steady Aim', summary: 'Gain Rapid Reload (Musket) at Level 1 and spend 1 Grit as a move action to extend your musket’s touch-attack range by +10 ft.' },
    ]
  ),

  // === NINJA ===
  pf1eSub(
    'sub-pf1e-ninja-shadow-clone',
    'pf1e-ninja',
    'Vanishing & Shadow Clone Path',
    'rb-pf1e-uc',
    UC,
    'PF1e UC',
    'Classic shinobi focusing Ki Pool on Vanishing Trick (swift invisibility), Shadow Clone (mirror images), and Invisible Blade.',
    [
      { name: 'Shinobi Arts', summary: 'Specialize in Vanishing Trick and Shadow Clone Ninja Tricks unlocked at Level 2+.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-ninja-scout-blade',
    'pf1e-ninja',
    'Hidden Blade & Smoke Bomb Path',
    'rb-pf1e-uc',
    UC,
    'PF1e UC',
    'Alchemical saboteur combining Smoke Bombs, Poison Bomb, and Flurry of Stars for multi-attack shuriken volleys.',
    [
      { name: 'Alchemical Shinobi', summary: 'Specialize in Smoke Bomb obscurement and Flurry of Stars thrown volleys.' },
    ]
  ),

  // === SAMURAI ===
  pf1eSub(
    'sub-pf1e-samurai-order-warrior',
    'pf1e-samurai',
    'Order of the Warrior',
    'rb-pf1e-uc',
    UC,
    'PF1e UC',
    'Disciplined bushido master gaining DR/- against challenged foes and Way of the Samurai rerolls.',
    [
      { name: 'Order of the Warrior Challenge', summary: 'Gain DR 1/- (+1 per 4 levels) against attacks made by your challenged target.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-samurai-ronin',
    'pf1e-samurai',
    'Order of the Ronin (Knight Errant)',
    'rb-pf1e-uc',
    UC,
    'PF1e UC',
    'Masterless wanderer gaining +1 morale bonus on attack/damage vs challenged foes who strike back and Self-Reliant save rerolls.',
    [
      { name: 'Self-Reliant & Without Master', summary: 'Gain morale bonus against targets that attack you and automatic stabilization at negative HP.' },
    ]
  ),

  // === ARCANIST ===
  pf1eSub(
    'sub-pf1e-arcanist-exploiter',
    'pf1e-arcanist',
    'Quick Study & Dimensional Slide Focus',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Ultimate utility spellcaster swapping prepared spells in 1 round via Quick Study and teleporting out of danger with Dimensional Slide.',
    [
      { name: 'Quick Study / Potent Magic', summary: 'Spend 1 Arcane Reservoir point to swap a prepared spell in 1 full-round action or boost CL/DC by +2 instead of +1.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-arcanist-blood-arcanist',
    'pf1e-arcanist',
    'Blood Arcanist Archetype',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Merges Arcanist spellbook flexibility with a full Sorcerer Bloodline Arcana and Bloodline Powers.',
    [
      { name: 'Sorcerer Bloodline Integration', summary: 'Select any Sorcerer Bloodline and gain its Bloodline Arcana and 1st-level Bloodline Power immediately.' },
    ]
  ),

  // === BRAWLER ===
  pf1eSub(
    'sub-pf1e-brawler-base',
    'pf1e-brawler',
    'Master of Martial Flexibility',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Versatile pugilist combining Brawler’s Flurry, Knockout punches, and rapid combat-maneuver adaptation.',
    [
      { name: 'Tactical Adaptation', summary: 'Pivot instantly into Dedicated Adversary, Improved Trip/Grapple, Blind-Fight, or Step Up via Martial Flexibility.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-brawler-mutagenic-mauler',
    'pf1e-brawler',
    'Mutagenic Mauler Archetype',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Trades Martial Flexibility for Alchemist Mutagen (+4 STR/DEX/CON and +2 natural armor) and raw unarmed damage bonuses.',
    [
      { name: 'Mutagen (Lvl 1)', summary: 'Brew an alchemical Mutagen granting +4 physical ability bonus and +2 natural armor for 10 min/level.' },
    ]
  ),

  // === HUNTER ===
  pf1eSub(
    'sub-pf1e-hunter-packmaster',
    'pf1e-hunter',
    'Primal Companion & Teamwork Focus',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Synergizes Outflank, Pack Flanking, and Precise Strike automatically with a full-powered Animal Companion.',
    [
      { name: 'Pack Synergy', summary: 'Automatically grant every bonus Teamwork Feat to your Animal Companion starting at Level 3.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-hunter-divine-hunter',
    'pf1e-hunter',
    'Divine Hunter Archetype',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Infuses your Animal Companion with the Celestial or Fiendish template (Smite, DR, Energy Resistance) and gains a Cleric Domain.',
    [
      { name: 'Otherworldly Companion', summary: 'Your Animal Companion gains the Celestial or Fiendish template and you gain a deity Domain.' },
    ]
  ),

  // === INVESTIGATOR ===
  pf1eSub(
    'sub-pf1e-investigator-empiricist',
    'pf1e-investigator',
    'Empiricist Archetype',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Hyper-logical detective using Intelligence instead of DEX/WIS/CHA for Disable Device, Perception, Sense Motive, and Use Magic Device.',
    [
      { name: 'Ceaseless Observation (Lvl 2)', summary: 'Use INT modifier for Disable Device, Perception, Sense Motive, and Use Magic Device checks.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-investigator-sleuth',
    'pf1e-investigator',
    'Sleuth Archetype',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Non-magical noir detective replacing Alchemy with CHA-based Sleuth’s Luck deeds and daring escapes.',
    [
      { name: 'Sleuth’s Luck', summary: 'Spend Luck points to boost rolls, dodge danger, or turn narrow escapes into triumphant clues.' },
    ]
  ),

  // === SHAMAN ===
  pf1eSub(
    'sub-pf1e-shaman-life',
    'pf1e-shaman',
    'Life Spirit',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Radiant spirit healer granting Channel Positive Energy (1 + CHA/day) and Restoration/Breath of Life spirit magic.',
    [
      { name: 'Channel Positive Energy', summary: 'Channel positive energy as a Cleric of your Shaman level (1 + CHA/day).' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-shaman-lore',
    'pf1e-shaman',
    'Lore Spirit',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Arcane-touched mystic unlocking Arcane Enlightenment (add Wizard/Sorcerer spells to your Shaman spell list!).',
    [
      { name: 'Monstrous Insight & Arcane Enlightenment', summary: 'Identify enemy weaknesses with a touch and borrow Wizard spells via the Arcane Enlightenment Hex.' },
    ]
  ),

  // === SKALD ===
  pf1eSub(
    'sub-pf1e-skald-base',
    'pf1e-skald',
    'Battle-Chanter (Beast Totem / Reckless Abandon)',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Shares Beast Totem claws, natural armor, and Pounce across the entire party through Inspired Rage.',
    [
      { name: 'Shared Rage Powers', summary: 'Grant allies your Rage Powers (such as Lesser Beast Totem and Spirit Totem) during Inspired Rage.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-skald-spell-warrior',
    'pf1e-skald',
    'Spell Warrior Archetype',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Replaces Inspired Rage with Enhance Weapons—granting every ally’s weapon +1 enhancement, Keen, Flaming, or Ghost Touch.',
    [
      { name: 'Enhance Weapons (Raging Song)', summary: 'Grant +1 enhancement bonus (+1 per 5 levels) or special weapon qualities to all allies’ weapons.' },
    ]
  ),

  // === SLAYER ===
  pf1eSub(
    'sub-pf1e-slayer-vanguard',
    'pf1e-slayer',
    'Vanguard Archetype',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Frontline squad leader adding 1/2 level to Initiative, granting allies Studied Target, and sharing Teamwork Feats.',
    [
      { name: 'Lookout & Vanguard’s Bond', summary: 'Add 1/2 Slayer level to Initiative checks and share your Studied Target bonus with allies.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-slayer-deliverer',
    'pf1e-slayer',
    'Deliverer Archetype',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Zealous divine enforcer gaining Determined Zeal and +2d6 Divine Anathema bonus damage against foes two alignment steps away.',
    [
      { name: 'Determined Zeal & Divine Anathema', summary: 'Gain Diehard against alignment foes and add +2d6 bonus damage on every hit against diametrically opposed foes at Lvl 10.' },
    ]
  ),

  // === SWASHBUCKLER ===
  pf1eSub(
    'sub-pf1e-swashbuckler-inspired-blade',
    'pf1e-swashbuckler',
    'Inspired Blade Archetype',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Rapier virtuoso starting with both Weapon Finesse AND Weapon Focus (Rapier) at Level 1 plus INT + CHA Panache pool.',
    [
      { name: 'Inspired Panache & Rapier Mastery', summary: 'Combine INT and CHA modifiers for Panache; gain Weapon Focus (Rapier) at Level 1.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-swashbuckler-whirling-dervish',
    'pf1e-swashbuckler',
    'Daring Champion / Mouser Archetype',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Agile skirmisher slipping underfoot of Large foes to impose -4 attack penalties and grant flanking to all adjacent allies.',
    [
      { name: 'Underfoot Assault', summary: 'When a larger foe misses you in melee, move into their square for free and penalize their attacks against allies.' },
    ]
  ),

  // === WARPRIEST ===
  pf1eSub(
    'sub-pf1e-warpriest-arsenal-chaplain',
    'pf1e-warpriest',
    'Molthuni Arsenal Chaplain Archetype',
    'rb-pf1e-wmh',
    "Weapon Master's Handbook & Armor Master's Handbook",
    'PF1e WMH',
    'Elite military chaplain gaining Fighter Weapon Training (+1/+2/+3/+4) alongside swift-action Fervor self-buffs.',
    [
      { name: 'War Blessing & Weapon Training', summary: 'Focus on the War Blessing and unlock Fighter Weapon Training starting at Level 5.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-warpriest-sacred-fist',
    'pf1e-warpriest',
    'Sacred Fist Archetype',
    'rb-pf1e-acg',
    ACG,
    'PF1e ACG',
    'Unarmored divine martial artist combining Monk Flurry of Blows and WIS AC Bonus with Warpriest Fervor spells.',
    [
      { name: 'Unarmed Strike, WIS AC & Flurry', summary: 'Gain Monk-style Flurry of Blows and add WIS to unarmored AC while casting Warpriest divine spells.' },
    ]
  ),

  // === UNCHAINED CLASSES ===
  pf1eSub(
    'sub-pf1e-ubarb-invulnerable',
    'pf1e-unchained-barbarian',
    'Invulnerable Rager (Unchained)',
    'rb-pf1e-pu',
    PU,
    'PF1e PU',
    'Pairs Unchained Temporary HP Rage with doubled Damage Reduction (1/2 Barbarian level DR/-) and lethal Accuracy Stance.',
    [
      { name: 'Invulnerability & Unchained Stances', summary: 'Gain DR equal to half Barbarian level starting at Lvl 2 plus Accurate/Lethal Stance Rage Powers.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-ubarb-beast-totem',
    'pf1e-unchained-barbarian',
    'Beast Totem / Primal Stance (Unchained)',
    'rb-pf1e-pu',
    PU,
    'PF1e PU',
    'Unchained feral berserker stacking Beast Totem natural armor, claw attacks, and Pounce with Unchained flat melee accuracy/damage.',
    [
      { name: 'Beast Totem Line', summary: 'Gain two claw attacks while raging, scaling Natural Armor, and full-attack Pounce at Lvl 10.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-umonk-flying-kick',
    'pf1e-unchained-monk',
    'Flying Kick & Dragon Style Path',
    'rb-pf1e-pu',
    PU,
    'PF1e PU',
    'Full-BAB striker leaping across the battlefield with Flying Kick Style Strikes and 1.5× STR Dragon Style punches.',
    [
      { name: 'Unchained Style Mastery', summary: 'Combine Full BAB Flurry with Flying Kick (Lvl 5) and Barkskin/Abundant Step Ki Powers.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-umonk-scaled-fist',
    'pf1e-unchained-monk',
    'Scaled Fist (Unchained)',
    'rb-pf1e-pu',
    PU,
    'PF1e PU',
    'Draconic-trained Unchained Monk using Charisma instead of Wisdom for AC Bonus, Ki Pool, and elemental dragon breath.',
    [
      { name: 'Draconic Might & CHA AC', summary: 'Add Charisma modifier to AC and Ki Pool; spend Ki for elemental unarmed strikes and breath weapon.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-urog-knife-master',
    'pf1e-unchained-rogue',
    'Unchained Knife Master / Scout',
    'rb-pf1e-pu',
    PU,
    'PF1e PU',
    'Pairs automatic DEX-to-damage Finesse Training (Lvl 3) and Debilitating Injury (Lvl 4) with d8 Sneak Stab blades.',
    [
      { name: 'Finesse Precision & Debilitation', summary: 'Add DEX to weapon damage at Lvl 3 and apply -2 AC / -2 Attack Debilitating Injuries on every Sneak Attack at Lvl 4.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-urog-eldritch-scoundrel',
    'pf1e-unchained-rogue',
    'Eldritch Scoundrel (Unchained)',
    'rb-pf1e-pu',
    PU,
    'PF1e PU',
    'Arcane-dabbling Unchained Rogue weaving 6th-level wizard spells, Vanish, and Sense Vitals into precision Sneak Attacks.',
    [
      { name: 'Arcane Trickery', summary: 'Prepares arcane spells up to 6th level alongside Finesse Training and Debilitating Injury.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-usum-angel',
    'pf1e-unchained-summoner',
    'Angel / Azata Eidolon Subtype',
    'rb-pf1e-pu',
    PU,
    'PF1e PU',
    'Celestial outsider companion with radiant resistances, martial weapon proficiency, and angelic flight evolutions.',
    [
      { name: 'Celestial Subtype', summary: 'Eidolon gains Darkvision, +4 saves vs poison, acid/cold/petrification resistance, and celestial evolutions.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-usum-inevitable',
    'pf1e-unchained-summoner',
    'Inevitable / Protean Eidolon Subtype',
    'rb-pf1e-pu',
    PU,
    'PF1e PU',
    'Planar construct or serpentine chaos outsider bound to an Unchained Summoner with law/chaos alignment evolutions.',
    [
      { name: 'Planar Subtype', summary: 'Eidolon gains constructed resilience or amorphous protean anatomy plus bonus subtype evolutions.' },
    ]
  ),

  // === OCCULT ADVENTURES ===
  pf1eSub(
    'sub-pf1e-kineticist-pyrokineticist',
    'pf1e-kineticist',
    'Pyrokineticist (Fire Element)',
    'rb-pf1e-oa',
    OA,
    'PF1e OA',
    'High-accuracy ranged touch Fire Blast striker targeting Touch AC with Burning Infusion, Fan of Flames, and Searing Flesh.',
    [
      { name: 'Fire Blast (Touch AC)', summary: '30-ft ranged touch attack dealing 1d6 + 1/2 CON fire damage (+1d6 every odd level).' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-kineticist-telekineticist',
    'pf1e-kineticist',
    'Telekineticist (Aether Element)',
    'rb-pf1e-oa',
    OA,
    'PF1e OA',
    'Force-manipulating kineticist hurling physical Telekinetic Blasts with Force Ward temporary HP shields and invisible utility tricks.',
    [
      { name: 'Telekinetic Blast & Basic Telekinesis', summary: 'Hurl physical objects for 1d6+1+CON damage and manipulate distant objects like improved Mage Hand.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-kineticist-geokineticist',
    'pf1e-kineticist',
    'Geokineticist (Earth Element)',
    'rb-pf1e-oa',
    OA,
    'PF1e OA',
    'Armored stone-shaper pairing heavy physical Earth Blasts with Flesh of Stone DR/adamantine.',
    [
      { name: 'Earth Blast & Basic Geokinesis', summary: 'Launch crushing stone blasts (1d6+1+CON bludgeoning/piercing/slashing) and shape earth at will.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-medium-champion',
    'pf1e-medium',
    'Champion Spirit Focus',
    'rb-pf1e-oa',
    OA,
    'PF1e OA',
    'Channels a legendary warrior for +1 attack rolls, +3 melee damage (with Séance Boon), martial/exotic weapon proficiency, and Sudden Attack.',
    [
      { name: 'Champion’s Prowess', summary: 'Gain proficiency with all martial weapons and one exotic weapon plus +2 non-spell damage via Séance Boon.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-medium-archmage',
    'pf1e-medium',
    'Archmage Spirit Focus',
    'rb-pf1e-oa',
    OA,
    'PF1e OA',
    'Channels a master wizard granting daily bonus Sorcerer/Wizard spells and +2 bonus damage on spell attacks.',
    [
      { name: 'Archmage Arcana', summary: 'Cast bonus Wizard/Sorcerer spells each day and add +2 damage to damaging spells via Séance Boon.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-mesmerist-eyebiter',
    'pf1e-mesmerist',
    'Psychic Inception & Fearmonger Path',
    'rb-pf1e-oa',
    OA,
    'PF1e OA',
    'Bypasses mind-affecting immunities on undead/constructs via Psychic Inception Bold Stare and amplifies ally attacks.',
    [
      { name: 'Psychic Inception Focus', summary: 'Prepare for Lvl 3 Bold Stare (Psychic Inception) allowing Hypnotic Stare and mind-affecting spells to pierce immunity.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-mesmerist-vexing-daredevil',
    'pf1e-mesmerist',
    'Vexing Daredevil (Feint Duelist)',
    'rb-pf1e-oa',
    OA,
    'PF1e OA',
    'Swashbuckling psychic duelist pairing Hypnotic Stare with Dazzling Feints, martial weapon proficiency, and blinding melee flourishes.',
    [
      { name: 'Dazzling Feint', summary: 'Gain martial weapon proficiency and inflict blinding/tripping penalties whenever you feint your Hypnotic Stare target.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-occultist-trappings',
    'pf1e-occultist',
    'Trappings of the Warrior Panoply',
    'rb-pf1e-pa',
    'Planar Adventures',
    'PF1e PA',
    'Combines Abjuration (Shield) and Transmutation (Weapon) implements to elevate the Occultist to Full BAB and martial supremacy.',
    [
      { name: 'Abjuration + Transmutation Implements', summary: 'Start with Legacy Weapon (+1 weapon enhancement/bane) and Mind Barrier/Aegis defense.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-occultist-relichunter',
    'pf1e-occultist',
    'Evocation & Divination Implement Focus',
    'rb-pf1e-oa',
    OA,
    'PF1e OA',
    'Arcane relic blaster pairing Intense Focus (+damage on Evocation spells) with Third Eye perception and Sudden Insight.',
    [
      { name: 'Energy Ray & Sudden Insight', summary: 'Fire elemental touch rays and spend 1 Focus for +1/2 level insight bonus to an attack, skill, or ability check.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-psychic-rebirth',
    'pf1e-psychic',
    'Rebirth Discipline',
    'rb-pf1e-oa',
    OA,
    'PF1e OA',
    'Draws on past lives (CHA Phrenic stat) to add any single spell from ANY class list daily via Mnemonic Esoterica.',
    [
      { name: 'Past-Life Recall', summary: 'Add 1/2 Psychic level to all Knowledge checks and recall spells from past incarnations.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-psychic-abomination',
    'pf1e-psychic',
    'Abomination Discipline',
    'rb-pf1e-oa',
    OA,
    'PF1e OA',
    'Unleashes Dark Half eldritch fury (CHA Phrenic stat) boosting spell DCs, claw attacks, and frightful presence.',
    [
      { name: 'Dark Half (3 + CHA Rounds/Day)', summary: 'Manifest eldritch power granting +2 morale to Will saves, claw attacks, and +1 DC on psychic spells.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-spiritualist-dedication',
    'pf1e-spiritualist',
    'Dedication / Anger Phantom',
    'rb-pf1e-oa',
    OA,
    'PF1e OA',
    'Manifests a fiercely loyal guardian Phantom (Iron Will + Dutiful Strike) or raging Anger Phantom (Power Attack + Powerful Strike).',
    [
      { name: 'Emotional Focus Manifestation', summary: 'Manifest your Phantom as an Ectoplasmic bruiser or Incorporeal scout with Iron Will / Power Attack.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-spiritualist-ectoplasmatist',
    'pf1e-spiritualist',
    'Ectoplasmatist Archetype',
    'rb-pf1e-oa',
    OA,
    'PF1e OA',
    'Absorbs the Phantom directly into spectral Ectoplasmic Lash weapons capable of Spell Combat and Spellstrike.',
    [
      { name: 'Ectoplasmic Lash', summary: 'Manifest reach ectoplasmic tendrils (1d6/1d8) and deliver touch spells through them.' },
    ]
  ),

  // === ULTIMATE INTRIGUE & ULTIMATE WILDERNESS ===
  pf1eSub(
    'sub-pf1e-vigilante-avenger',
    'pf1e-vigilante',
    'Avenger Specialization (Full BAB)',
    'rb-pf1e-ui',
    UI,
    'PF1e UI',
    'Heroic masked combatant upgrading Vigilante BAB to Full (+1/level) with lethal combat talents like Shield of Blades and Mad Rush.',
    [
      { name: 'Avenger Full BAB', summary: 'Your Base Attack Bonus equals your full Vigilante level (+1/level) and unlocks Fighter-tier Vigilante Talents.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-vigilante-stalker',
    'pf1e-vigilante',
    'Stalker Specialization (Hidden Strike)',
    'rb-pf1e-ui',
    UI,
    'PF1e UI',
    'Shadowy infiltrator dealing Hidden Strike (1d8 precision damage vs unaware foes, 1d4 vs flanked) and stealth ambush talents.',
    [
      { name: 'Hidden Strike (1d8 / 1d4)', summary: 'Deal +1d8 precision damage against foes unaware of you (+1d4 when flanking), scaling every odd level.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-shifter-weretouched',
    'pf1e-shifter',
    'Weretouched Archetype (Lycanthrope Aspect)',
    'rb-pf1e-uw',
    UW,
    'PF1e UW',
    'Focuses deeply on a single beast (Tiger, Bear, Wolf, Deinonychus) to adopt a powerful Hybrid Form with DR/silver.',
    [
      { name: 'Lycanthropic Aspect', summary: 'Channel your single apex animal aspect for enhanced physical bonuses and hybrid Wild Shape at Level 4.' },
    ]
  ),
  pf1eSub(
    'sub-pf1e-shifter-adaptive',
    'pf1e-shifter',
    'Adaptive Shifter Archetype',
    'rb-pf1e-uw',
    UW,
    'PF1e UW',
    'Fluid shapeshifter swapping reactive animal traits on demand (Spiked Form, Giant Form, Winged Form) with scaling natural armor.',
    [
      { name: 'Reactive Forms', summary: 'Spend Reactive Form minutes as a swift action to sprout wings, reach tentacles, spines, or thick hide.' },
    ]
  ),
];
