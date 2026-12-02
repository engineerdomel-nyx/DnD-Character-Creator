import type { GameSystem } from '../types/ttrpg.ts';

export interface SubclassOption {
  id: string;
  classId: string;
  system: GameSystem;
  name: string;
  unlockLevel: number;
  bookId: string;
  sourceBook: string;
  sourceCode: string;
  summary: string;
  features: { name: string; source: string; summary: string }[];
  isLegacyCompat?: boolean;
}

interface CompactSubSpec {
  id: string;
  classId: string;
  name: string;
  unlockLevel: number;
  bookId: string;
  sourceBook: string;
  sourceCode: string;
  summary: string;
  featureName: string;
  featureSummary: string;
}

function buildSubs(system: GameSystem, specs: CompactSubSpec[]): SubclassOption[] {
  return specs.map((s) => ({
    id: s.id,
    classId: s.classId,
    system,
    name: s.name,
    unlockLevel: s.unlockLevel,
    bookId: s.bookId,
    sourceBook: s.sourceBook,
    sourceCode: s.sourceCode,
    summary: s.summary,
    features: [
      {
        name: s.featureName,
        source: `${s.name} · ${s.sourceCode} (Lvl ${s.unlockLevel})`,
        summary: s.featureSummary,
      },
    ],
  }));
}

// Sourcebook metadata shorthands
const PHB14 = { bookId: 'rb-5e14-phb', sourceBook: "Player's Handbook (2014)", sourceCode: "PHB '14" };
const DMG14 = { bookId: 'rb-5e14-dmg', sourceBook: "Dungeon Master's Guide (2014)", sourceCode: "DMG '14" };
const SCAG = { bookId: 'rb-5e14-scag', sourceBook: "Sword Coast Adventurer's Guide", sourceCode: 'SCAG' };
const XGTE = { bookId: 'rb-5e14-xgte', sourceBook: "Xanathar's Guide to Everything", sourceCode: 'XGtE' };
const TCOE = { bookId: 'rb-5e14-tcoe', sourceBook: "Tasha's Cauldron of Everything", sourceCode: 'TCoE' };
const GGTR = { bookId: 'rb-5e14-ggtr', sourceBook: "Guildmasters' Guide to Ravnica", sourceCode: 'GGtR' };
const ERLW = { bookId: 'rb-5e14-erlw', sourceBook: 'Eberron: Rising from the Last War', sourceCode: 'ERLW' };
const EGTW = { bookId: 'rb-5e14-egtw', sourceBook: "Explorer's Guide to Wildemount", sourceCode: 'EGtW' };
const MOOT = { bookId: 'rb-5e14-moot', sourceBook: 'Mythic Odysseys of Theros', sourceCode: 'MOoT' };
const VRGTR = { bookId: 'rb-5e14-vrgtr', sourceBook: "Van Richten's Guide to Ravenloft", sourceCode: 'VRGtR' };
const FTOD = { bookId: 'rb-5e14-ftod', sourceBook: "Fizban's Treasury of Dragons", sourceCode: 'FToD' };
const DSOTDQ = { bookId: 'rb-5e14-dsotdq', sourceBook: 'Dragonlance: Shadow of the Dragon Queen', sourceCode: 'DSotDQ' };
const BGG = { bookId: 'rb-5e14-bgg', sourceBook: 'Bigby Presents: Glory of the Giants', sourceCode: 'BGG' };

const PHB24 = { bookId: 'rb-55e-phb24', sourceBook: "Player's Handbook (2024)", sourceCode: "PHB '24" };
const FRHOF = { bookId: 'rb-55e-frhof', sourceBook: 'Forgotten Realms: Heroes of Faerûn', sourceCode: 'FRHoF' };
const EFOTA = { bookId: 'rb-55e-efota', sourceBook: 'Eberron: Forge of the Artificer', sourceCode: 'EFotA' };

// ============================================================================
// D&D 5e (2014) — Complete Official Subclass Library Across Every Sourcebook
// ============================================================================
export const SUBCLASSES_5E_2014: SubclassOption[] = buildSubs('5e-2014', [
  // --- ARTIFICER (TCoE / ERLW) ---
  { id: 'sub-5e14-alchemist', classId: '5e14-artificer', name: 'Alchemist', unlockLevel: 3, ...TCOE, summary: 'Brew Experimental Elixirs with healing, flight, AC, and speed effects.', featureName: 'Experimental Elixir', featureSummary: 'Create magical elixirs after every Long Rest or by spending a 1st-level slot.' },
  { id: 'sub-5e14-armorer', classId: '5e14-artificer', name: 'Armorer', unlockLevel: 3, ...TCOE, summary: 'Turn heavy armor into Guardian (Thunder Gauntlets) or Infiltrator (Lightning Launcher) power armor.', featureName: 'Arcane Armor', featureSummary: 'Attack with INT using Thunder Gauntlets or Lightning Launcher with no STR requirement.' },
  { id: 'sub-5e14-artillerist', classId: '5e14-artificer', name: 'Artillerist', unlockLevel: 3, ...TCOE, summary: 'Deploy Eldritch Cannons (Flamethrower, Force Ballista, or Protector temp HP aura).', featureName: 'Eldritch Cannon', featureSummary: 'Summon a Small or Tiny magical cannon activated as a Bonus Action.' },
  { id: 'sub-5e14-battlesmith', classId: '5e14-artificer', name: 'Battle Smith', unlockLevel: 3, ...ERLW, summary: 'Fight alongside a Steel Defender construct and attack with Intelligence using magic weapons.', featureName: 'Battle Ready & Steel Defender', featureSummary: 'Use INT for magic weapon attacks and command a Steel Defender with Bonus Action.' },

  // --- BARBARIAN PATHS (PHB '14, SCAG, XGtE, TCoE, BGG) ---
  { id: 'sub-5e14-berserker', classId: '5e14-barbarian', name: 'Path of the Berserker', unlockLevel: 3, ...PHB14, summary: 'Unbridled fury grants Bonus Action Frenzy melee attacks and charm/fear immunity.', featureName: 'Frenzy', featureSummary: 'Make an additional melee weapon attack as a Bonus Action on every turn while raging.' },
  { id: 'sub-5e14-totem', classId: '5e14-barbarian', name: 'Path of the Totem Warrior', unlockLevel: 3, ...PHB14, summary: 'Channel Bear (resist all non-psychic), Eagle, Wolf, Elk, or Tiger spirit totems.', featureName: 'Totem Spirit', featureSummary: 'Bear grants resistance to all damage except psychic while raging; Wolf grants allies Advantage.' },
  { id: 'sub-5e14-battlerager', classId: '5e14-barbarian', name: 'Path of the Battlerager', unlockLevel: 3, ...SCAG, summary: 'Spiked armor brawling specialist charging headlong into grapples and bonus spike strikes.', featureName: 'Battlerager Armor', featureSummary: 'Make a Bonus Action spiked armor attack (1d4 + STR) and deal 3 piercing damage on grapples.' },
  { id: 'sub-5e14-ancestral', classId: '5e14-barbarian', name: 'Path of the Ancestral Guardian', unlockLevel: 3, ...XGTE, summary: 'Spectral ancestors protect allies by imposing Disadvantage and resistance against a marked foe.', featureName: 'Ancestral Protectors', featureSummary: 'First creature hit while raging has Disadvantage vs allies and allies resist its damage.' },
  { id: 'sub-5e14-storm-herald', classId: '5e14-barbarian', name: 'Path of the Storm Herald', unlockLevel: 3, ...XGTE, summary: 'Radiate Desert fire, Sea lightning, or Tundra frost auras while raging.', featureName: 'Storm Aura', featureSummary: 'Trigger elemental aura damage or temporary HP every turn as a Bonus Action.' },
  { id: 'sub-5e14-zealot', classId: '5e14-barbarian', name: 'Path of the Zealot', unlockLevel: 3, ...XGTE, summary: 'Channel divine fury for extra radiant/necrotic damage and cost-free resurrection.', featureName: 'Divine Fury & Warrior of the Gods', featureSummary: 'First hit each turn deals +1d6 + half Barbarian level radiant/necrotic damage.' },
  { id: 'sub-5e14-beast', classId: '5e14-barbarian', name: 'Path of the Beast', unlockLevel: 3, ...TCOE, summary: 'Manifest Bite (lifesteal), Claws (extra strike), or Tail (+1d8 AC reaction) when raging.', featureName: 'Form of the Beast', featureSummary: 'Transform limbs into natural weapons with healing bite, double claw strikes, or defensive tail.' },
  { id: 'sub-5e14-wild-magic-barb', classId: '5e14-barbarian', name: 'Path of Wild Magic', unlockLevel: 3, ...TCOE, summary: 'Surge with unpredictable fey/arcane wild magic effects whenever entering Rage.', featureName: 'Wild Surge', featureSummary: 'Roll on the Wild Magic Rage table for teleports, force blasts, protective auras, or light weapons.' },
  { id: 'sub-5e14-giant', classId: '5e14-barbarian', name: 'Path of the Giant', unlockLevel: 3, ...BGG, summary: 'Grow to Large/Huge size while raging, extend reach +5 ft, and hurl elemental-infused weapons.', featureName: 'Giant’s Havoc', featureSummary: 'Become Large with +5 ft reach and add Rage damage to thrown weapons.' },

  // --- BARD COLLEGES (PHB '14, XGtE, TCoE, MOoT, VRGtR) ---
  { id: 'sub-5e14-lore', classId: '5e14-bard', name: 'College of Lore', unlockLevel: 3, ...PHB14, summary: 'Gain 3 bonus skills, Cutting Words reaction penalty, and early Additional Magical Secrets.', featureName: 'Cutting Words', featureSummary: 'Use Reaction and Bardic Inspiration to subtract your roll from an enemy’s attack, check, or damage.' },
  { id: 'sub-5e14-valor', classId: '5e14-bard', name: 'College of Valor', unlockLevel: 3, ...PHB14, summary: 'Medium armor, shields, martial weapons, Combat Inspiration, and Extra Attack at Level 6.', featureName: 'Combat Inspiration', featureSummary: 'Allies can add Bardic Inspiration to weapon damage rolls or as a Reaction to AC.' },
  { id: 'sub-5e14-glamour', classId: '5e14-bard', name: 'College of Glamour', unlockLevel: 3, ...XGTE, summary: 'Feywild majesty grants party-wide temp HP + free repositioning and Enthralling Performance.', featureName: 'Mantle of Inspiration', featureSummary: 'Bonus Action grants up to CHA mod allies temp HP and reaction movement without opportunity attacks.' },
  { id: 'sub-5e14-swords', classId: '5e14-bard', name: 'College of Swords', unlockLevel: 3, ...XGTE, summary: 'Dueling/Two-Weapon Fighting Style and Blade Flourishes (Defensive, Mobile, Slashing).', featureName: 'Blade Flourish', featureSummary: 'Spend Bardic Inspiration on weapon hits for bonus AC, push, or cleave damage + 10 ft speed.' },
  { id: 'sub-5e14-whispers', classId: '5e14-bard', name: 'College of Whispers', unlockLevel: 3, ...XGTE, summary: 'Spycraft bard dealing Psychic Blades burst damage and stealing personas.', featureName: 'Psychic Blades', featureSummary: 'Expend Bardic Inspiration on a weapon hit to deal +2d6 (scaling to 8d6) psychic damage.' },
  { id: 'sub-5e14-creation', classId: '5e14-bard', name: 'College of Creation', unlockLevel: 3, ...TCOE, summary: 'Sing mundane objects into existence and empower Inspiration with Motes of Potential.', featureName: 'Performance of Creation', featureSummary: 'Conjure nonmagical items worth up to 20 × Bard level gp and animate objects at Level 6.' },
  { id: 'sub-5e14-eloquence', classId: '5e14-bard', name: 'College of Eloquence', unlockLevel: 3, ...MOOT, summary: 'Silver Tongue minimum 10 on Persuasion/Deception and Unsettling Words save penalty.', featureName: 'Silver Tongue & Unsettling Words', featureSummary: 'Treat Persuasion/Deception rolls of 9 or lower as 10; subtract Inspiration die from enemy saves.' },
  { id: 'sub-5e14-spirits', classId: '5e14-bard', name: 'College of Spirits', unlockLevel: 3, ...VRGTR, summary: 'Channel occult Tales from Beyond through a Spiritual Focus.', featureName: 'Tales from Beyond', featureSummary: 'Roll on the Spirit Tales table to store supernatural buffs, blasts, or dread tales.' },

  // --- CLERIC DOMAINS (PHB '14, DMG '14, SCAG, XGtE, GGtR, TCoE) ---
  { id: 'sub-5e14-life', classId: '5e14-cleric', name: 'Life Domain', unlockLevel: 1, ...PHB14, summary: 'Heavy armor proficiency and Disciple of Life bonus healing.', featureName: 'Disciple of Life', featureSummary: 'Healing spells restore an additional 2 + spell level HP.' },
  { id: 'sub-5e14-light', classId: '5e14-cleric', name: 'Light Domain', unlockLevel: 1, ...PHB14, summary: 'Warding Flare imposes Disadvantage on attackers and unlocks Fireball.', featureName: 'Warding Flare', featureSummary: 'Reaction to impose Disadvantage on an attacker within 30 ft.' },
  { id: 'sub-5e14-knowledge', classId: '5e14-cleric', name: 'Knowledge Domain', unlockLevel: 1, ...PHB14, summary: 'Double proficiency in two lore skills, bonus languages, and Channel Divinity skill mastery.', featureName: 'Blessings of Knowledge', featureSummary: 'Learn 2 languages and gain Expertise in two of Arcana, History, Nature, or Religion.' },
  { id: 'sub-5e14-nature', classId: '5e14-cleric', name: 'Nature Domain', unlockLevel: 1, ...PHB14, summary: 'Heavy armor, Druid cantrip, and elemental Dampen Elements reaction.', featureName: 'Acolyte of Nature', featureSummary: 'Learn one Druid cantrip and gain Heavy Armor proficiency.' },
  { id: 'sub-5e14-tempest', classId: '5e14-cleric', name: 'Tempest Domain', unlockLevel: 1, ...PHB14, summary: 'Heavy armor, martial weapons, Wrath of the Storm retaliation, and maxed lightning/thunder damage.', featureName: 'Wrath of the Storm', featureSummary: 'Reaction when hit in melee to deal 2d8 lightning or thunder damage (DEX save).' },
  { id: 'sub-5e14-trickery', classId: '5e14-cleric', name: 'Trickery Domain', unlockLevel: 1, ...PHB14, summary: 'Grant Stealth Advantage to an ally and project an illusory Invoke Duplicity clone.', featureName: 'Blessing of the Trickster', featureSummary: 'Grant another creature Advantage on Stealth checks for 1 hour.' },
  { id: 'sub-5e14-war', classId: '5e14-cleric', name: 'War Domain', unlockLevel: 1, ...PHB14, summary: 'Heavy armor, martial weapons, Bonus Action War Priest attacks, and +10 Guided Strike.', featureName: 'War Priest', featureSummary: 'Make a Bonus Action weapon attack after the Attack action (WIS mod uses/Long Rest).' },
  { id: 'sub-5e14-death', classId: '5e14-cleric', name: 'Death Domain', unlockLevel: 1, ...DMG14, summary: 'Martial weapons, twinned Necromancy cantrips (Reaper), and necrotic Touch of Death.', featureName: 'Reaper', featureSummary: 'Necromancy cantrips targeting one creature can target two creatures within 5 ft of each other.' },
  { id: 'sub-5e14-arcana', classId: '5e14-cleric', name: 'Arcana Domain', unlockLevel: 1, ...SCAG, summary: 'Learn 2 Wizard cantrips as Cleric spells and master Arcane Abjuration & Spell Breaker.', featureName: 'Arcane Initiate', featureSummary: 'Gain Arcana proficiency and two Wizard cantrips cast using Wisdom.' },
  { id: 'sub-5e14-forge', classId: '5e14-cleric', name: 'Forge Domain', unlockLevel: 1, ...XGTE, summary: 'Heavy armor, Smith’s Tools, and Blessing of the Forge (+1 magic weapon or armor at Lvl 1).', featureName: 'Blessing of the Forge', featureSummary: 'Imbue one nonmagical weapon or armor with a +1 magical bonus until your next Long Rest.' },
  { id: 'sub-5e14-grave', classId: '5e14-cleric', name: 'Grave Domain', unlockLevel: 1, ...XGTE, summary: 'Max healing on 0-HP allies, cancel crits, and Path to the Grave vulnerability curse.', featureName: 'Circle of Mortality', featureSummary: 'Maximize healing dice on creatures at 0 HP and cast Spare the Dying at 30 ft as a Bonus Action.' },
  { id: 'sub-5e14-order', classId: '5e14-cleric', name: 'Order Domain', unlockLevel: 1, ...GGTR, summary: 'Heavy armor and Voice of Authority letting buffed allies make immediate reaction strikes.', featureName: 'Voice of Authority', featureSummary: 'When you cast a leveled spell on an ally, that ally can use its Reaction to make one weapon attack.' },
  { id: 'sub-5e14-peace', classId: '5e14-cleric', name: 'Peace Domain', unlockLevel: 1, ...TCOE, summary: 'Emboldening Bond grants a +1d4 attack/save/check link across bonded allies.', featureName: 'Emboldening Bond', featureSummary: 'Bond PB allies for 10 minutes; once per turn each adds +1d4 to an attack, check, or save.' },
  { id: 'sub-5e14-twilight', classId: '5e14-cleric', name: 'Twilight Domain', unlockLevel: 1, ...TCOE, summary: '300-ft shareable Darkvision, Initiative Advantage, heavy armor, and Twilight Sanctuary temp HP.', featureName: 'Eyes of Night & Vigilant Blessing', featureSummary: '300-ft Darkvision shareable with allies and grant Advantage on the next Initiative roll.' },

  // --- DRUID CIRCLES (PHB '14, XGtE, GGtR, TCoE) ---
  { id: 'sub-5e14-land', classId: '5e14-druid', name: 'Circle of the Land', unlockLevel: 2, ...PHB14, summary: 'Bonus cantrip, Natural Recovery slot recharge on Short Rest, and terrain circle spells.', featureName: 'Natural Recovery', featureSummary: 'Recover spell slots totaling up to half your Druid level during a Short Rest.' },
  { id: 'sub-5e14-moon', classId: '5e14-druid', name: 'Circle of the Moon', unlockLevel: 2, ...PHB14, summary: 'Bonus Action Combat Wild Shape into CR 1+ beasts and later Elemental forms.', featureName: 'Combat Wild Shape', featureSummary: 'Wild Shape as a Bonus Action into CR 1 beasts (scaling to CR = Druid level / 3).' },
  { id: 'sub-5e14-dreams', classId: '5e14-druid', name: 'Circle of Dreams', unlockLevel: 2, ...XGTE, summary: 'Feywild healer with non-spell Balm of the Summer Court healing pool (120 ft range).', featureName: 'Balm of the Summer Court', featureSummary: 'Pool of d6s equal to Druid level; Bonus Action heal + temp HP at 120 ft without spending slots.' },
  { id: 'sub-5e14-shepherd', classId: '5e14-druid', name: 'Circle of the Shepherd', unlockLevel: 2, ...XGTE, summary: 'Summon Bear, Hawk, or Unicorn Spirit Totems to buff allies and summoned creatures.', featureName: 'Spirit Totem', featureSummary: 'Bonus Action summons a 30-ft aura granting temp HP, Advantage reactions, or AoE healing.' },
  { id: 'sub-5e14-spores', classId: '5e14-druid', name: 'Circle of Spores', unlockLevel: 2, ...GGTR, summary: 'Trade Wild Shape for Symbiotic Entity temp HP, necrotic Halo of Spores, and fungal zombies.', featureName: 'Symbiotic Entity', featureSummary: 'Gain 4 × Druid level temp HP, +1d6 necrotic melee damage, and doubled Halo of Spores.' },
  { id: 'sub-5e14-stars', classId: '5e14-druid', name: 'Circle of Stars', unlockLevel: 2, ...TCOE, summary: 'Assume Archer (radiant bolt), Chalice (bonus heal), or Dragon (concentration floor 10) Starry Form.', featureName: 'Starry Form', featureSummary: 'Expend Wild Shape as Bonus Action for radiant bolts, bonus healing, or minimum-10 Concentration.' },
  { id: 'sub-5e14-wildfire', classId: '5e14-druid', name: 'Circle of Wildfire', unlockLevel: 2, ...TCOE, summary: 'Summon a Wildfire Spirit that deals fire damage and teleports allies 15 ft at will.', featureName: 'Summon Wildfire Spirit', featureSummary: 'Expend Wild Shape to summon a fiery spirit with Bonus Action Fiery Teleportation.' },

  // --- FIGHTER ARCHETYPES (PHB '14, SCAG, XGtE, EGtW, TCoE) ---
  { id: 'sub-5e14-champion', classId: '5e14-fighter', name: 'Champion', unlockLevel: 3, ...PHB14, summary: 'Improved Critical on 19–20 and Remarkable Athlete.', featureName: 'Improved Critical', featureSummary: 'Weapon attacks score a critical hit on a roll of 19 or 20.' },
  { id: 'sub-5e14-battlemaster', classId: '5e14-fighter', name: 'Battle Master', unlockLevel: 3, ...PHB14, summary: 'Superiority dice and tactical combat maneuvers.', featureName: 'Combat Superiority', featureSummary: '4× d8 Superiority Dice with Precision Attack, Trip Attack, and Riposte.' },
  { id: 'sub-5e14-eldritch-knight', classId: '5e14-fighter', name: 'Eldritch Knight', unlockLevel: 3, ...PHB14, summary: 'Abjuration/Evocation Wizard spellcasting (Shield, Absorb Elements) and Weapon Bond.', featureName: 'Spellcasting & Weapon Bond', featureSummary: 'Cast Wizard spells in heavy armor and summon bonded weapons as a Bonus Action.' },
  { id: 'sub-5e14-pdk', classId: '5e14-fighter', name: 'Purple Dragon Knight (Banneret)', unlockLevel: 3, ...SCAG, summary: 'Inspiring battlefield commander whose Second Wind heals up to three nearby allies.', featureName: 'Rallying Cry', featureSummary: 'When you use Second Wind, up to 3 allies within 60 ft regain HP equal to your Fighter level.' },
  { id: 'sub-5e14-arcane-archer', classId: '5e14-fighter', name: 'Arcane Archer', unlockLevel: 3, ...XGTE, summary: 'Imbue arrows with Grasping, Shadow, Bursting, or Banishing Arcane Shots.', featureName: 'Arcane Shot', featureSummary: 'Infuse two Short-Rest bow attacks with magical debuffs and extra force/psychic damage.' },
  { id: 'sub-5e14-cavalier', classId: '5e14-fighter', name: 'Cavalier', unlockLevel: 3, ...XGTE, summary: 'Frontline defender marking foes with Unwavering Mark and superior mounted mastery.', featureName: 'Unwavering Mark', featureSummary: 'Melee hits mark foes with Disadvantage vs allies and unlock Bonus Action special strikes.' },
  { id: 'sub-5e14-samurai', classId: '5e14-fighter', name: 'Samurai', unlockLevel: 3, ...XGTE, summary: 'Fighting Spirit grants on-demand Advantage on all attacks this turn plus temporary HP.', featureName: 'Fighting Spirit', featureSummary: 'Bonus Action grants Advantage on all weapon attacks this turn and +5 temp HP (3/Long Rest).' },
  { id: 'sub-5e14-echo-knight', classId: '5e14-fighter', name: 'Echo Knight', unlockLevel: 3, ...EGTW, summary: 'Manifest a Dunamancy echo to teleport, strike from afar, and unleash extra melee attacks.', featureName: 'Manifest Echo & Unleash Incarnation', featureSummary: 'Summon a shadow echo as Bonus Action, swap places for 15 ft speed, and make CON-mod bonus attacks.' },
  { id: 'sub-5e14-psi-warrior', classId: '5e14-fighter', name: 'Psi Warrior', unlockLevel: 3, ...TCOE, summary: 'Spend Psionic Energy dice for Protective Field damage reduction, Psionic Strike, and Telekinesis.', featureName: 'Psionic Power', featureSummary: 'Psionic Energy dice power force strikes, ally damage shields, and telekinetic movement.' },
  { id: 'sub-5e14-rune-knight', classId: '5e14-fighter', name: 'Rune Knight', unlockLevel: 3, ...TCOE, summary: 'Carve Giant Runes (Cloud, Fire, Stone, Frost) onto gear and grow to Large with Giant’s Might.', featureName: 'Rune Carver & Giant’s Might', featureSummary: 'Inscribe magical Giant Runes and become Large with Advantage on STR checks and +1d6 damage.' },

  // --- MONK TRADITIONS (PHB '14, SCAG, XGtE, TCoE, FToD) ---
  { id: 'sub-5e14-open-hand', classId: '5e14-monk', name: 'Way of the Open Hand', unlockLevel: 3, ...PHB14, summary: 'Flurry of Blows knocks targets Prone, pushes 15 ft, or strips Reactions.', featureName: 'Open Hand Technique', featureSummary: 'Impose Prone, 15-ft Push, or no-Reactions rider whenever you hit with Flurry of Blows.' },
  { id: 'sub-5e14-shadow', classId: '5e14-monk', name: 'Way of Shadow', unlockLevel: 3, ...PHB14, summary: 'Cast Pass without Trace, Darkness, and Silence with Ki and teleport between shadows.', featureName: 'Shadow Arts', featureSummary: 'Spend 2 Ki to cast Darkness, Darkvision, Pass without Trace, or Silence plus Minor Illusion.' },
  { id: 'sub-5e14-four-elements', classId: '5e14-monk', name: 'Way of the Four Elements', unlockLevel: 3, ...PHB14, summary: 'Channel elemental Ki disciplines like Fangs of the Fire Snake and Water Whip.', featureName: 'Disciple of the Elements', featureSummary: 'Learn Elemental Attunement and spend Ki to unleash elemental strikes and spells.' },
  { id: 'sub-5e14-long-death', classId: '5e14-monk', name: 'Way of the Long Death', unlockLevel: 3, ...SCAG, summary: 'Harvest temp HP whenever a nearby creature dies and refuse death at 1 Ki.', featureName: 'Touch of Death', featureSummary: 'Gain WIS mod + Monk level temporary HP whenever a creature within 5 ft drops to 0 HP.' },
  { id: 'sub-5e14-sun-soul', classId: '5e14-monk', name: 'Way of the Sun Soul', unlockLevel: 3, ...SCAG, summary: 'Fire 30-ft Radiant Sun Bolts with Martial Arts dice and unleash Searing Sunbursts.', featureName: 'Radiant Sun Bolt', featureSummary: 'Ranged 30-ft radiant spell attacks using DEX and Martial Arts die, compatible with Flurry.' },
  { id: 'sub-5e14-drunken', classId: '5e14-monk', name: 'Way of the Drunken Master', unlockLevel: 3, ...XGTE, summary: 'Flurry of Blows grants free Disengage and +10 ft speed for erratic hit-and-run mobility.', featureName: 'Drunken Technique', featureSummary: 'Whenever you use Flurry of Blows, gain Disengage and +10 ft movement speed.' },
  { id: 'sub-5e14-kensei', classId: '5e14-monk', name: 'Way of the Kensei', unlockLevel: 3, ...XGTE, summary: 'Master one melee & ranged Kensei weapon (Longsword/Longbow) with Agile Parry (+2 AC).', featureName: 'Path of the Kensei', featureSummary: 'Gain Agile Parry (+2 AC) and Kensei’s Shot (+1d4 ranged damage) with chosen weapons.' },
  { id: 'sub-5e14-mercy', classId: '5e14-monk', name: 'Way of Mercy', unlockLevel: 3, ...TCOE, summary: 'Balance life and death with Hand of Healing and Hand of Harm necrotic strikes.', featureName: 'Hand of Healing & Hand of Harm', featureSummary: 'Spend 1 Ki to heal Martial Arts die + WIS or add extra necrotic damage (plus Poisoned at Lvl 6).' },
  { id: 'sub-5e14-astral-self', classId: '5e14-monk', name: 'Way of the Astral Self', unlockLevel: 3, ...TCOE, summary: 'Manifest 10-ft reach spectral Arms using Wisdom for attacks and STR checks.', featureName: 'Arms of the Astral Self', featureSummary: 'Spend 1 Ki for 10-ft reach force unarmed strikes powered entirely by Wisdom.' },
  { id: 'sub-5e14-ascendant-dragon', classId: '5e14-monk', name: 'Way of the Ascendant Dragon', unlockLevel: 3, ...FTOD, summary: 'Swap unarmed strikes to elemental damage and unleash Breath of the Dragon cones/lines.', featureName: 'Draconic Strike & Breath of the Dragon', featureSummary: 'Deal acid/cold/fire/lightning/poison unarmed damage and breathe elemental cones PB/Long Rest.' },

  // --- PALADIN OATHS (PHB '14, DMG '14, SCAG, XGtE, MOoT, TCoE) ---
  { id: 'sub-5e14-devotion', classId: '5e14-paladin', name: 'Oath of Devotion', unlockLevel: 3, ...PHB14, summary: 'Sacred Weapon adds CHA to attack rolls and Aura of Devotion blocks Charm.', featureName: 'Sacred Weapon', featureSummary: 'Channel Divinity adds CHA mod to weapon attack rolls and emits bright light for 1 minute.' },
  { id: 'sub-5e14-ancients', classId: '5e14-paladin', name: 'Oath of the Ancients', unlockLevel: 3, ...PHB14, summary: 'Fey-touched warden with Nature’s Wrath vines and Aura of Warding spell damage resistance.', featureName: 'Nature’s Wrath & Turn the Faithless', featureSummary: 'Restrain foes with spectral vines and later halve all damage from spells within your aura.' },
  { id: 'sub-5e14-vengeance', classId: '5e14-paladin', name: 'Oath of Vengeance', unlockLevel: 3, ...PHB14, summary: 'Relentless hunter with Vow of Enmity Advantage, Misty Step, and Haste.', featureName: 'Vow of Enmity', featureSummary: 'Bonus Action Channel Divinity grants Advantage on all attacks vs one foe for 1 minute.' },
  { id: 'sub-5e14-oathbreaker', classId: '5e14-paladin', name: 'Oathbreaker', unlockLevel: 3, ...DMG14, summary: 'Dark paladin commanding Control Undead, Dreadful Aspect fear, and Aura of Hate.', featureName: 'Control Undead & Dreadful Aspect', featureSummary: 'Seize control of an undead creature or frighten enemies within 30 ft.' },
  { id: 'sub-5e14-crown', classId: '5e14-paladin', name: 'Oath of the Crown', unlockLevel: 3, ...SCAG, summary: 'Loyal bastion taunting enemies with Champion Challenge and healing allies with Turn the Tide.', featureName: 'Champion Challenge & Turn the Tide', featureSummary: 'Lock enemies within 30 ft of you or heal bloodied allies in 30 ft as a Bonus Action.' },
  { id: 'sub-5e14-conquest', classId: '5e14-paladin', name: 'Oath of Conquest', unlockLevel: 3, ...XGTE, summary: 'Fear-locking tyrant with Guided Strike (+10 hit), Conquering Presence, and Aura of Conquest.', featureName: 'Conquering Presence & Guided Strike', featureSummary: 'Frighten enemies within 30 ft (later locking their Speed to 0) or add +10 to an attack roll.' },
  { id: 'sub-5e14-redemption', classId: '5e14-paladin', name: 'Oath of Redemption', unlockLevel: 3, ...XGTE, summary: 'Peacekeeper with +5 Persuasion Emissary of Peace and Rebuke the Violent damage reflection.', featureName: 'Rebuke the Violent', featureSummary: 'Reaction reflects radiant damage equal to an enemy’s attack right back at the attacker.' },
  { id: 'sub-5e14-glory', classId: '5e14-paladin', name: 'Oath of Glory', unlockLevel: 3, ...MOOT, summary: 'Heroic athlete distributing Inspiring Smite temp HP and Peerless Athlete prowess.', featureName: 'Inspiring Smite & Peerless Athlete', featureSummary: 'Distribute 2d8 + Paladin level temp HP to allies after Divine Smite.' },
  { id: 'sub-5e14-watchers', classId: '5e14-paladin', name: 'Oath of the Watchers', unlockLevel: 3, ...TCOE, summary: 'Extraplanar sentinel granting mental-save Advantage and PB Initiative Aura.', featureName: 'Watcher’s Will', featureSummary: 'Grant CHA mod allies Advantage on INT, WIS, and CHA saving throws for 1 minute.' },

  // --- RANGER ARCHETYPES (PHB '14, XGtE, TCoE, FToD) ---
  { id: 'sub-5e14-hunter', classId: '5e14-ranger', name: 'Hunter', unlockLevel: 3, ...PHB14, summary: 'Choose Colossus Slayer (+1d8), Giant Killer, or Horde Breaker martial tactics.', featureName: 'Hunter’s Prey (Colossus Slayer)', featureSummary: 'Deal +1d8 extra weapon damage once per turn to any creature below max HP.' },
  { id: 'sub-5e14-beast-master', classId: '5e14-ranger', name: 'Beast Master', unlockLevel: 3, ...PHB14, summary: 'Fight beside a Primal Companion (Beast of the Land, Sea, or Sky).', featureName: 'Primal Companion', featureSummary: 'Command a loyal beast companion using your Bonus Action.' },
  { id: 'sub-5e14-gloom-stalker', classId: '5e14-ranger', name: 'Gloom Stalker', unlockLevel: 3, ...XGTE, summary: 'Dread Ambusher (+WIS Initiative, extra opening attack +1d8) and Umbral Sight invisibility in darkness.', featureName: 'Dread Ambusher & Umbral Sight', featureSummary: '+WIS to Initiative, +10 ft speed & bonus +1d8 attack on Turn 1, and invisible to Darkvision.' },
  { id: 'sub-5e14-horizon-walker', classId: '5e14-ranger', name: 'Horizon Walker', unlockLevel: 3, ...XGTE, summary: 'Planar warden converting strikes to +1d8 force damage and teleporting with Distant Strike.', featureName: 'Planar Warrior', featureSummary: 'Bonus Action converts your next hit to pure Force damage plus +1d8 (2d8 at Lvl 11).' },
  { id: 'sub-5e14-monster-slayer', classId: '5e14-ranger', name: 'Monster Slayer', unlockLevel: 3, ...XGTE, summary: 'Analyze monster resistances/immunities with Hunter’s Sense and mark foes with Slayer’s Prey.', featureName: 'Slayer’s Prey & Hunter’s Sense', featureSummary: 'Learn target immunities/vulnerabilities and deal +1d6 extra damage once per turn.' },
  { id: 'sub-5e14-fey-wanderer', classId: '5e14-ranger', name: 'Fey Wanderer', unlockLevel: 3, ...TCOE, summary: 'Add +1d4 psychic Dreadful Strikes per target and add WIS modifier to all Charisma checks.', featureName: 'Dreadful Strikes & Otherworldly Glamour', featureSummary: 'Deal +1d4 psychic once per turn per target and add WIS mod to CHA checks.' },
  { id: 'sub-5e14-swarmkeeper', classId: '5e14-ranger', name: 'Swarmkeeper', unlockLevel: 3, ...TCOE, summary: 'Gathered Swarm adds +1d6 piercing damage, 15-ft forced push, or 5-ft free reposition on hit.', featureName: 'Gathered Swarm', featureSummary: 'Once per turn on hit, choose +1d6 piercing, push target 15 ft, or glide 5 ft safely.' },
  { id: 'sub-5e14-drakewarden', classId: '5e14-ranger', name: 'Drakewarden', unlockLevel: 3, ...FTOD, summary: 'Summon an elemental Drake Companion that infuses your strikes with elemental damage.', featureName: 'Drake Companion', featureSummary: 'Command an elemental Drake with Bonus Action and Infused Strikes (+1d6 elemental).' },

  // --- ROGUE ARCHETYPES (PHB '14, SCAG, XGtE, TCoE) ---
  { id: 'sub-5e14-thief', classId: '5e14-rogue', name: 'Thief', unlockLevel: 3, ...PHB14, summary: 'Fast Hands Cunning Action and Second-Story Work climbing.', featureName: 'Fast Hands', featureSummary: 'Use Sleight of Hand or Use an Object as a Bonus Action.' },
  { id: 'sub-5e14-assassin', classId: '5e14-rogue', name: 'Assassin', unlockLevel: 3, ...PHB14, summary: 'Advantage on attacks against creatures that have not acted yet and auto-crit vs surprised foes.', featureName: 'Assassinate', featureSummary: 'Advantage vs creatures yet to act; hits on surprised targets auto-crit.' },
  { id: 'sub-5e14-arcane-trickster', classId: '5e14-rogue', name: 'Arcane Trickster', unlockLevel: 3, ...PHB14, summary: 'Illusion/Enchantment Wizard spells and invisible Mage Hand Legerdemain.', featureName: 'Mage Hand Legerdemain', featureSummary: 'Cast invisible Mage Hand to pick pockets and disarm traps from 30 ft away.' },
  { id: 'sub-5e14-mastermind', classId: '5e14-rogue', name: 'Mastermind', unlockLevel: 3, ...SCAG, summary: 'Master of Tactics grants Bonus Action Help at 30 ft range and mimicry disguise mastery.', featureName: 'Master of Tactics', featureSummary: 'Use the Help action as a Bonus Action to aid an ally’s attack from up to 30 ft.' },
  { id: 'sub-5e14-swashbuckler', classId: '5e14-rogue', name: 'Swashbuckler', unlockLevel: 3, ...SCAG, summary: 'Fancy Footwork free disengage, +CHA Initiative, and solo-duel Sneak Attack.', featureName: 'Fancy Footwork & Rakish Audacity', featureSummary: 'Add CHA to Initiative, trigger Sneak Attack in 1v1 duels, and evade opportunity attacks.' },
  { id: 'sub-5e14-inquisitive', classId: '5e14-rogue', name: 'Inquisitive', unlockLevel: 3, ...XGTE, summary: 'Detective rogue with Ear for Deceit and Insightful Fighting Sneak Attack without Advantage.', featureName: 'Insightful Fighting', featureSummary: 'Bonus Action Insight vs Deception unlocks Sneak Attack vs that foe for 1 minute.' },
  { id: 'sub-5e14-scout', classId: '5e14-rogue', name: 'Scout', unlockLevel: 3, ...XGTE, summary: 'Skirmisher half-speed reaction retreat plus free Nature & Survival Expertise.', featureName: 'Skirmisher & Survivalist', featureSummary: 'Reaction move half speed without opportunity attacks when an enemy ends turn within 5 ft.' },
  { id: 'sub-5e14-phantom', classId: '5e14-rogue', name: 'Phantom', unlockLevel: 3, ...TCOE, summary: 'Wails from the Grave splashes half Sneak Attack necrotic damage to a second foe.', featureName: 'Wails from the Grave', featureSummary: 'Deal half your Sneak Attack dice as necrotic damage to a second creature within 30 ft.' },
  { id: 'sub-5e14-soulknife', classId: '5e14-rogue', name: 'Soulknife', unlockLevel: 3, ...TCOE, summary: 'Manifest psychic blades (1d6 + 1d4 Bonus Action) and Psionic Bolstered Knack skill boosts.', featureName: 'Psychic Blades & Psionic Power', featureSummary: 'Attack with zero-trace psychic blades and add Psionic Energy dice to failed skill checks.' },

  // --- SORCERER ORIGINS (PHB '14, SCAG, XGtE, TCoE, DSotDQ) ---
  { id: 'sub-5e14-draconic', classId: '5e14-sorcerer', name: 'Draconic Bloodline', unlockLevel: 1, ...PHB14, summary: 'Natural 13 + DEX scales, +1 HP per level, and CHA bonus to elemental affinity spells.', featureName: 'Draconic Resilience', featureSummary: '+1 max HP per Sorcerer level and base AC 13 + DEX while unarmored.' },
  { id: 'sub-5e14-wild-magic-sorc', classId: '5e14-sorcerer', name: 'Wild Magic', unlockLevel: 1, ...PHB14, summary: 'Tides of Chaos on-demand Advantage paired with explosive Wild Magic Surges.', featureName: 'Wild Magic Surge & Tides of Chaos', featureSummary: 'Gain Advantage on one d20 roll and unleash chaotic magical surges.' },
  { id: 'sub-5e14-storm-sorc', classId: '5e14-sorcerer', name: 'Storm Sorcery', unlockLevel: 1, ...SCAG, summary: 'Tempestuous Magic grants 10-ft no-OA flight before or after casting any leveled spell.', featureName: 'Tempestuous Magic', featureSummary: 'Bonus Action fly 10 ft without provoking opportunity attacks when casting a leveled spell.' },
  { id: 'sub-5e14-divine-soul', classId: '5e14-sorcerer', name: 'Divine Soul', unlockLevel: 1, ...XGTE, summary: 'Access the entire Cleric spell list with Metamagic and add +2d4 Favored by the Gods.', featureName: 'Divine Magic & Favored by the Gods', featureSummary: 'Learn Cleric spells as Sorcerer spells and add +2d4 to a failed save or missed attack.' },
  { id: 'sub-5e14-shadow-magic', classId: '5e14-sorcerer', name: 'Shadow Magic', unlockLevel: 1, ...XGTE, summary: '120-ft Darkvision, Strength of the Grave death-defiance, and Hound of Ill Omen.', featureName: 'Eyes of the Dark & Strength of the Grave', featureSummary: '120-ft Darkvision and CHA save to drop to 1 HP instead of 0 HP.' },
  { id: 'sub-5e14-aberrant-mind', classId: '5e14-sorcerer', name: 'Aberrant Mind', unlockLevel: 1, ...TCOE, summary: '10 bonus Psionic Spells, telepathic speech, and subtle sorcery-point casting.', featureName: 'Psionic Spells & Telepathic Speech', featureSummary: 'Expanded psychic spell list plus silent telepathy up to CHA mod miles.' },
  { id: 'sub-5e14-clockwork-soul', classId: '5e14-sorcerer', name: 'Clockwork Soul', unlockLevel: 1, ...TCOE, summary: '10 bonus Clockwork spells (Armor of Agathys, Wall of Force) and Restore Balance cancel.', featureName: 'Restore Balance', featureSummary: 'Reaction cancels Advantage or Disadvantage on any visible d20 roll within 60 ft.' },
  { id: 'sub-5e14-lunar', classId: '5e14-sorcerer', name: 'Lunar Sorcery', unlockLevel: 1, ...DSOTDQ, summary: 'Shift between Full, New, and Crescent Moon phases for 15 bonus Krynn spells and twinned Sacred Flame.', featureName: 'Lunar Embodiment', featureSummary: 'Gain 15 extra moon-phase spells and cast one 1st-level phase spell free per Long Rest.' },

  // --- WARLOCK PATRONS (PHB '14, SCAG, XGtE, TCoE, VRGtR) ---
  { id: 'sub-5e14-archfey', classId: '5e14-warlock', name: 'The Archfey', unlockLevel: 1, ...PHB14, summary: 'Charm or frighten foes in a 10-ft cube and vanish with Misty Escape.', featureName: 'Fey Presence', featureSummary: 'Action charms or frightens creatures in a 10-ft cube (Short Rest recharge).' },
  { id: 'sub-5e14-fiend', classId: '5e14-warlock', name: 'The Fiend', unlockLevel: 1, ...PHB14, summary: 'Harvest CHA + Warlock level temp HP on every kill and unlock Fireball & Dark One’s Own Luck.', featureName: 'Dark One’s Blessing', featureSummary: 'Gain CHA mod + Warlock level temporary HP whenever you reduce a hostile creature to 0 HP.' },
  { id: 'sub-5e14-goo', classId: '5e14-warlock', name: 'The Great Old One', unlockLevel: 1, ...PHB14, summary: 'Awakened Mind 30-ft telepathy, psychic Ward, and eldritch mind control.', featureName: 'Awakened Mind', featureSummary: 'Telepathically speak to any creature within 30 ft regardless of shared language.' },
  { id: 'sub-5e14-undying', classId: '5e14-warlock', name: 'The Undying', unlockLevel: 1, ...SCAG, summary: 'Spare the Dying, disease immunity, and Among the Dead sanctuary against undead.', featureName: 'Among the Dead', featureSummary: 'Undead must pass a WIS save to target you; Advantage on saves vs disease.' },
  { id: 'sub-5e14-celestial', classId: '5e14-warlock', name: 'The Celestial', unlockLevel: 1, ...XGTE, summary: 'Bonus Action Healing Light d6 pool (non-spell), Sacred Flame, and Radiant Soul.', featureName: 'Healing Light', featureSummary: 'Pool of 1 + Warlock level d6s to heal allies within 60 ft as a Bonus Action.' },
  { id: 'sub-5e14-hexblade', classId: '5e14-warlock', name: 'The Hexblade', unlockLevel: 1, ...XGTE, summary: 'Medium armor, shields, CHA weapon attacks, and Hexblade’s Curse (19–20 crit + PB damage).', featureName: 'Hex Warrior & Hexblade’s Curse', featureSummary: 'Attack with CHA using martial weapons; curse one foe for +PB damage and 19–20 crits.' },
  { id: 'sub-5e14-fathomless', classId: '5e14-warlock', name: 'The Fathomless', unlockLevel: 1, ...TCOE, summary: 'Summon a Bonus Action Tentacle of the Deeps (1d8 cold + 10-ft slow) and swim speed.', featureName: 'Tentacle of the Deeps', featureSummary: 'Summon a spectral tentacle that attacks and slows enemies as a Bonus Action.' },
  { id: 'sub-5e14-genie', classId: '5e14-warlock', name: 'The Genie', unlockLevel: 1, ...TCOE, summary: 'Dao, Djinni, Efreeti, or Marid pact with portable Genie’s Vessel sanctuary and +PB elemental damage.', featureName: 'Genie’s Vessel & Genie’s Wrath', featureSummary: 'Enter an extradimensional vessel and add +PB elemental damage once per turn.' },
  { id: 'sub-5e14-undead', classId: '5e14-warlock', name: 'The Undead', unlockLevel: 1, ...VRGTR, summary: 'Transform into Form of Dread for temp HP, fear immunity, and once-per-turn frightened rider.', featureName: 'Form of Dread', featureSummary: 'Bonus Action grants 1d10 + Warlock level temp HP and forces WIS saves vs Frightened on hit.' },

  // --- WIZARD TRADITIONS (PHB '14, SCAG, XGtE, EGtW, TCoE) ---
  { id: 'sub-5e14-evocation', classId: '5e14-wizard', name: 'School of Evocation', unlockLevel: 2, ...PHB14, summary: 'Sculpt Spells protects allies inside elemental AoEs.', featureName: 'Sculpt Spells', featureSummary: 'Protect 1 + spell level allies from Evocation spells; they auto-succeed.' },
  { id: 'sub-5e14-divination', classId: '5e14-wizard', name: 'School of Divination', unlockLevel: 2, ...PHB14, summary: 'Portent lets you replace two d20 rolls per Long Rest.', featureName: 'Portent', featureSummary: 'Roll two d20s after a Long Rest and substitute either roll for any visible d20.' },
  { id: 'sub-5e14-abjuration', classId: '5e14-wizard', name: 'School of Abjuration', unlockLevel: 2, ...PHB14, summary: 'Project an Arcane Ward shield that absorbs damage and recharges on Abjuration spells.', featureName: 'Arcane Ward', featureSummary: 'Protective ward with HP = 2 × Wizard level + INT mod absorbs damage before your HP.' },
  { id: 'sub-5e14-conjuration', classId: '5e14-wizard', name: 'School of Conjuration', unlockLevel: 2, ...PHB14, summary: 'Minor Conjuration object creation, Benign Transposition swaps, and unbreakable summon concentration.', featureName: 'Minor Conjuration', featureSummary: 'Conjure any small nonmagical object you have seen into your hand or within 10 ft.' },
  { id: 'sub-5e14-enchantment', classId: '5e14-wizard', name: 'School of Enchantment', unlockLevel: 2, ...PHB14, summary: 'Incapacitate foes with Hypnotic Gaze and twin single-target Enchantments.', featureName: 'Hypnotic Gaze', featureSummary: 'Charm and incapacitate an adjacent creature with 0 speed without spending a spell slot.' },
  { id: 'sub-5e14-illusion', classId: '5e14-wizard', name: 'School of Illusion', unlockLevel: 2, ...PHB14, summary: 'Dual sound+image Minor Illusion, Malleable Illusions, and Illusory Reality.', featureName: 'Improved Minor Illusion', featureSummary: 'Minor Illusion creates both a sound and an image simultaneously.' },
  { id: 'sub-5e14-necromancy', classId: '5e14-wizard', name: 'School of Necromancy', unlockLevel: 2, ...PHB14, summary: 'Grim Harvest lifesteal on spell kills and empowered Undead Thralls.', featureName: 'Grim Harvest', featureSummary: 'Regain HP equal to 2× (or 3× Necromancy) spell level when slaying foes with spells.' },
  { id: 'sub-5e14-transmutation', classId: '5e14-wizard', name: 'School of Transmutation', unlockLevel: 2, ...PHB14, summary: 'Minor Alchemy material shifts and a versatile Transmuter’s Stone (CON save / Darkvision / speed).', featureName: 'Minor Alchemy', featureSummary: 'Temporarily transmute wood, stone, iron, copper, or silver into another material.' },
  { id: 'sub-5e14-bladesinging', classId: '5e14-wizard', name: 'Bladesinging', unlockLevel: 2, ...SCAG, summary: 'Bladesong adds INT to AC & Concentration, +10 ft speed, and cantrip-weaving Extra Attack.', featureName: 'Bladesong', featureSummary: 'Bonus Action adds INT to AC & Concentration saves and +10 ft speed for 1 minute.' },
  { id: 'sub-5e14-war-magic', classId: '5e14-wizard', name: 'War Magic', unlockLevel: 2, ...XGTE, summary: 'Arcane Deflection (+2 AC / +4 save reaction) and Tactical Wit (+INT to Initiative).', featureName: 'Arcane Deflection & Tactical Wit', featureSummary: 'Add INT to Initiative and use Reaction for +2 AC or +4 to a failed saving throw.' },
  { id: 'sub-5e14-chronurgy', classId: '5e14-wizard', name: 'Chronurgy Magic', unlockLevel: 2, ...EGTW, summary: 'Chronal Shift rerolls, Temporal Awareness (+INT Initiative), and Arcane Abeyance spell beads.', featureName: 'Chronal Shift & Temporal Awareness', featureSummary: 'Add INT to Initiative and force a d20 reroll as a Reaction (2/Long Rest).' },
  { id: 'sub-5e14-graviturgy', classId: '5e14-wizard', name: 'Graviturgy Magic', unlockLevel: 2, ...EGTW, summary: 'Manipulate weight with Adjust Density and pull/push foes with Gravity Well.', featureName: 'Adjust Density', featureSummary: 'Halve or double a creature’s weight for +10 ft speed or Advantage on STR checks.' },
  { id: 'sub-5e14-scribes', classId: '5e14-wizard', name: 'Order of Scribes', unlockLevel: 2, ...TCOE, summary: 'Awakened Spellbook swaps spell damage types on the fly and manifests a spellcasting mind.', featureName: 'Awakened Spellbook', featureSummary: 'Replace any Wizard spell’s damage type with another damage type from your spellbook.' },
]);

// ============================================================================
// D&D 5.5 (2024) — All 48 PHB '24 + 8 FRHoF + 5 EFotA = 61 Native Subclasses
// ============================================================================
export const SUBCLASSES_5E_2024_NATIVE: SubclassOption[] = buildSubs('5e-2024', [
  // --- ARTIFICER (EFotA — 5 Official 2024 Subclasses) ---
  { id: 'sub-5e24-alchemist', classId: '5e24-artificer', name: 'Alchemist (2024)', unlockLevel: 3, ...EFOTA, summary: 'Revised 2024 elixir scaling, Alchemical Savant, and Restorative Reagents.', featureName: 'Experimental Elixir (2024)', featureSummary: 'Brew scalable elixirs granting healing, AC, flight, or speed without slowing action economy.' },
  { id: 'sub-5e24-armorer', classId: '5e24-artificer', name: 'Armorer (2024)', unlockLevel: 3, ...EFOTA, summary: 'Updated Guardian, Infiltrator, and Dreadnaught Arcane Armor models.', featureName: 'Arcane Armor Models (2024)', featureSummary: 'Switch armor models on rest with INT-based gauntlets, lightning launchers, or reach flails.' },
  { id: 'sub-5e24-artillerist', classId: '5e24-artificer', name: 'Artillerist (2024)', unlockLevel: 3, ...EFOTA, summary: 'Flexible Eldritch Cannon switching between Flamethrower, Force Ballista, and Protector on activation.', featureName: 'Eldritch Cannon (2024)', featureSummary: 'Choose cannon firing mode dynamically each turn as a Bonus Action.' },
  { id: 'sub-5e24-battlesmith', classId: '5e24-artificer', name: 'Battle Smith (2024)', unlockLevel: 3, ...EFOTA, summary: 'Weapon Mastery + INT weapon strikes paired with a revised Steel Defender.', featureName: 'Battle Ready & Steel Defender (2024)', featureSummary: 'Wield martial weapons with INT and coordinate strikes with your Steel Defender.' },
  { id: 'sub-5e24-cartographer', classId: '5e24-artificer', name: 'Cartographer (2024)', unlockLevel: 3, ...EFOTA, summary: 'Brand-new EFotA specialist weaving Adventurer’s Atlas tactical maps, teleportation, and Faerie Fire.', featureName: 'Adventurer’s Atlas', featureSummary: 'Link allies on a magical map granting Initiative boosts, position awareness, and emergency teleports.' },

  // --- BARBARIAN PATHS (4 PHB '24) ---
  { id: 'sub-5e24-berserker', classId: '5e24-barbarian', name: 'Path of the Berserker (2024)', unlockLevel: 3, ...PHB24, summary: 'Exhaustion-free Frenzy adding 2d6–4d6 bonus damage on Reckless hits and Retaliation.', featureName: 'Frenzy (2024)', featureSummary: 'First Reckless Attack hit each turn deals extra d6s equal to your Rage Damage bonus.' },
  { id: 'sub-5e24-wild-heart', classId: '5e24-barbarian', name: 'Path of the Wild Heart', unlockLevel: 3, ...PHB24, summary: 'Revised Totem Barbarian switching Bear, Eagle, or Wolf animal rage aspects dynamically.', featureName: 'Rage of the Wilds', featureSummary: 'Choose Bear (resist non-Force/Psychic), Eagle (Bonus Disengage/Dash), or Wolf (ally Advantage) on every Rage.' },
  { id: 'sub-5e24-world-tree', classId: '5e24-barbarian', name: 'Path of the World Tree', unlockLevel: 3, ...PHB24, summary: 'New 2024 Yggdrasil warden granting party temp HP, 30-ft branch teleports, and 10-ft reach.', featureName: 'Vitality of the Tree', featureSummary: 'Gain temp HP on Rage and hand out 2d6+ temp HP every turn to allies within 10 ft.' },
  { id: 'sub-5e24-zealot', classId: '5e24-barbarian', name: 'Path of the Zealot (2024)', unlockLevel: 3, ...PHB24, summary: 'Divine Fury radiant/necrotic burst plus self-healing Warrior of the Gods d12 pool.', featureName: 'Divine Fury & Warrior of the Gods (2024)', featureSummary: '+1d6 + half level radiant/necrotic damage once per turn and a pool of 4d12 self-healing dice.' },

  // --- BARD COLLEGES (4 PHB '24 + 1 FRHoF) ---
  { id: 'sub-5e24-dance', classId: '5e24-bard', name: 'College of Dance', unlockLevel: 3, ...PHB24, summary: 'New 2024 unarmored acrobatic bard with CHA+DEX AC, Inspiration strikes, and party Initiative.', featureName: 'Dazzling Footwork', featureSummary: 'Unarmored AC = 10 + DEX + CHA and make an Agile Strike whenever spending Bardic Inspiration.' },
  { id: 'sub-5e24-glamour', classId: '5e24-bard', name: 'College of Glamour (2024)', unlockLevel: 3, ...PHB24, summary: 'Beguiling Magic free Charm/Fear riders and Mantle of Inspiration temp HP repositioning.', featureName: 'Beguiling Magic & Mantle of Inspiration', featureSummary: 'Always have Charm Person & Mirror Image prepared; reposition allies with temp HP.' },
  { id: 'sub-5e24-lore', classId: '5e24-bard', name: 'College of Lore (2024)', unlockLevel: 3, ...PHB24, summary: '3 bonus proficiencies, Cutting Words reaction penalty, and Magical Discoveries at Lvl 6.', featureName: 'Cutting Words (2024)', featureSummary: 'Subtract Bardic Inspiration from an enemy’s attack, ability check, or damage roll.' },
  { id: 'sub-5e24-valor', classId: '5e24-bard', name: 'College of Valor (2024)', unlockLevel: 3, ...PHB24, summary: 'Medium armor, shields, martial weapons, and cantrip-weaving Extra Attack at Lvl 6.', featureName: 'Combat Inspiration & Martial Training', featureSummary: 'Allies add Inspiration to damage or AC; cast a cantrip in place of one Extra Attack.' },
  { id: 'sub-5e24-moon-bard', classId: '5e24-bard', name: 'College of the Moon', unlockLevel: 3, ...FRHOF, summary: 'Moonshae fey-touched storyteller weaving invisible Moon’s Inspiration and Primal Lore.', featureName: 'Moon’s Inspiration', featureSummary: 'Inspire allies with brief invisibility or teleportation and tap into Druid folklore spells.' },

  // --- CLERIC DOMAINS (4 PHB '24 + 1 FRHoF) ---
  { id: 'sub-5e24-life', classId: '5e24-cleric', name: 'Life Domain (2024)', unlockLevel: 3, ...PHB24, summary: 'Disciple of Life bonus healing paired with buffed 2024 healing spells and Preserve Life.', featureName: 'Disciple of Life (2024)', featureSummary: 'Restore an extra 2 + spell slot level HP whenever healing with a spell slot.' },
  { id: 'sub-5e24-light', classId: '5e24-cleric', name: 'Light Domain (2024)', unlockLevel: 3, ...PHB24, summary: 'Short-rest Warding Flare, Radiance of the Dawn AoE, and Fireball domain list.', featureName: 'Warding Flare & Radiance of the Dawn', featureSummary: 'Impose Disadvantage on attacks within 30 ft and dispel darkness with radiant bursts.' },
  { id: 'sub-5e24-trickery', classId: '5e24-cleric', name: 'Trickery Domain (2024)', unlockLevel: 3, ...PHB24, summary: 'Concentration-free Bonus Action Invoke Duplicity illusion with teleport swap.', featureName: 'Invoke Duplicity (2024)', featureSummary: 'Summon a concentration-free illusory duplicate for Advantage, spell casting, and swaps.' },
  { id: 'sub-5e24-war', classId: '5e24-cleric', name: 'War Domain (2024)', unlockLevel: 3, ...PHB24, summary: 'Short-rest War Priest bonus attacks (no Attack action required) and concentration-free Shield of Faith.', featureName: 'War Priest & Guided Strike (2024)', featureSummary: 'Bonus Action weapon attack anytime (WIS mod/Short Rest) and +10 hit for yourself or an ally.' },
  { id: 'sub-5e24-knowledge', classId: '5e24-cleric', name: 'Knowledge Domain (2024)', unlockLevel: 3, ...FRHOF, summary: 'Faerûn lorekeeper with Mind Magic telepathy, Expertise in two lore skills, and Divine Foreknowledge.', featureName: 'Blessings of Knowledge (2024)', featureSummary: 'Gain Expertise in two scholarly skills and Channel Divinity Mind Magic insight.' },

  // --- DRUID CIRCLES (4 PHB '24) ---
  { id: 'sub-5e24-land', classId: '5e24-druid', name: 'Circle of the Land (2024)', unlockLevel: 3, ...PHB24, summary: 'Switch Arid, Polar, Temperate, or Tropical Circle Spells daily plus Land’s Aid AoE heal/blast.', featureName: 'Land’s Aid', featureSummary: 'Expend Wild Shape to blast foes for 2d6 necrotic and heal an ally 2d6 in a 10-ft sphere.' },
  { id: 'sub-5e24-moon', classId: '5e24-druid', name: 'Circle of the Moon (2024)', unlockLevel: 3, ...PHB24, summary: 'AC 13 + WIS in Wild Shape, 3× Druid level temp HP, and radiant Lunar Form strikes.', featureName: 'Circle Forms (2024)', featureSummary: 'Gain 3 × Druid level temp HP and AC 13 + WIS while Wild Shaped into CR = level/3 beasts.' },
  { id: 'sub-5e24-sea', classId: '5e24-druid', name: 'Circle of the Sea', unlockLevel: 3, ...PHB24, summary: 'New 2024 storm-caller radiating Wrath of the Sea cold damage and 15-ft knockback aura.', featureName: 'Wrath of the Sea', featureSummary: 'Expend Wild Shape for a 10-minute emanation dealing WIS-mod d6 cold and 15-ft push.' },
  { id: 'sub-5e24-stars', classId: '5e24-druid', name: 'Circle of Stars (2024)', unlockLevel: 3, ...PHB24, summary: 'Free Guiding Bolts and Starry Form (Archer, Chalice, or Dragon Concentration floor).', featureName: 'Starry Form (2024)', featureSummary: 'Assume Archer, Chalice, or Dragon constellation form as a Bonus Action.' },

  // --- FIGHTER SUBCLASSES (4 PHB '24 + 1 FRHoF) ---
  { id: 'sub-5e24-battlemaster', classId: '5e24-fighter', name: 'Battle Master (2024)', unlockLevel: 3, ...PHB24, summary: 'Refined maneuvers and Tactical Assessment.', featureName: 'Combat Superiority (2024)', featureSummary: '4× d8 Superiority Dice and 3 maneuvers refreshed on Short Rest.' },
  { id: 'sub-5e24-champion', classId: '5e24-fighter', name: 'Champion (2024)', unlockLevel: 3, ...PHB24, summary: '19–20 Crits, Advantage on Initiative & Athletics, and Heroic Inspiration every turn at Lvl 10.', featureName: 'Improved Critical & Remarkable Athlete (2024)', featureSummary: 'Crit on 19–20, Advantage on Initiative & Athletics, and free half-speed move on Crits.' },
  { id: 'sub-5e24-eldritch-knight', classId: '5e24-fighter', name: 'Eldritch Knight (2024)', unlockLevel: 3, ...PHB24, summary: 'School-unrestricted Wizard spellcasting, War Bond, and Level 7 cantrip-weaving War Magic.', featureName: 'Spellcasting & War Bond', featureSummary: 'Prepare any Wizard spells (no school restriction) alongside Extra Attack.' },
  { id: 'sub-5e24-psi-warrior', classId: '5e24-fighter', name: 'Psi Warrior (2024)', unlockLevel: 3, ...PHB24, summary: 'Psionic Energy dice powering Protective Field, Psionic Strike, and Telekinetic Movement.', featureName: 'Psionic Power (2024)', featureSummary: 'Shield allies, add INT + Energy die force damage, and reposition creatures telekinetically.' },
  { id: 'sub-5e24-banneret', classId: '5e24-fighter', name: 'Banneret (2024)', unlockLevel: 3, ...FRHOF, summary: 'Revised Faerûn commander sharing Second Wind healing, Group Recovery, and Knightly Envoy.', featureName: 'Group Recovery (2024)', featureSummary: 'Second Wind restores 1d4 + Fighter level HP to allies within 30 ft.' },

  // --- MONK SUBCLASSES (4 PHB '24) ---
  { id: 'sub-5e24-mercy', classId: '5e24-monk', name: 'Warrior of Mercy', unlockLevel: 3, ...PHB24, summary: 'Hand of Healing, Hand of Harm necrotic burst, and automatic Poisoned condition at Lvl 6.', featureName: 'Hands of Healing & Harm', featureSummary: 'Weave healing and extra necrotic damage seamlessly into Flurry of Blows.' },
  { id: 'sub-5e24-shadow', classId: '5e24-monk', name: 'Warrior of Shadow', unlockLevel: 3, ...PHB24, summary: '1-Focus movable Darkness you can see through, plus Shadow Step teleports.', featureName: 'Shadow Arts (2024)', featureSummary: 'Cast Darkness for 1 Focus Point, see through your own magical darkness, and move it free.' },
  { id: 'sub-5e24-elements', classId: '5e24-monk', name: 'Warrior of the Elements', unlockLevel: 3, ...PHB24, summary: '15-ft reach elemental strikes with 10-ft push/pull and Elemental Burst AoEs.', featureName: 'Elemental Attunement', featureSummary: 'Spend 1 Focus for 10 minutes: +10 ft Unarmed reach, elemental damage, and 10-ft push/pull.' },
  { id: 'sub-5e24-open-hand', classId: '5e24-monk', name: 'Warrior of the Open Hand', unlockLevel: 3, ...PHB24, summary: 'Addle, Push, or Topple on Flurry of Blows and Bonus Action Wholeness of Body healing.', featureName: 'Open Hand Technique (2024)', featureSummary: 'Strip Opportunity Attacks, push 15 ft, or knock Prone on every Flurry hit.' },

  // --- PALADIN OATHS (4 PHB '24 + 1 FRHoF) ---
  { id: 'sub-5e24-vengeance', classId: '5e24-paladin', name: 'Oath of Vengeance', unlockLevel: 3, ...PHB24, summary: 'Vow of Enmity as a Bonus Action with no action-economy friction.', featureName: 'Vow of Enmity (2024)', featureSummary: 'Spend Channel Divinity when attacking to gain Advantage for 1 minute.' },
  { id: 'sub-5e24-devotion', classId: '5e24-paladin', name: 'Oath of Devotion', unlockLevel: 3, ...PHB24, summary: 'Sacred Weapon adds CHA modifier to weapon attack rolls with zero action cost.', featureName: 'Sacred Weapon (2024)', featureSummary: 'Activate when taking Attack action to add CHA mod to attacks and deal radiant damage.' },
  { id: 'sub-5e24-glory', classId: '5e24-paladin', name: 'Oath of Glory (2024)', unlockLevel: 3, ...PHB24, summary: 'Inspiring Smite temp HP distribution, Peerless Athlete, and +10 ft Aura of Alacrity.', featureName: 'Inspiring Smite (2024)', featureSummary: 'Distribute 2d8 + Paladin level temp HP to allies within 30 ft after Divine Smite.' },
  { id: 'sub-5e24-ancients', classId: '5e24-paladin', name: 'Oath of the Ancients (2024)', unlockLevel: 3, ...PHB24, summary: '15-ft AoE Nature’s Wrath vines and Aura of Warding resistance to necrotic, psychic, and radiant.', featureName: 'Nature’s Wrath (2024)', featureSummary: 'Restrain all enemies of choice within 15 ft with spectral vines.' },
  { id: 'sub-5e24-noble-genies', classId: '5e24-paladin', name: 'Oath of the Noble Genies', unlockLevel: 3, ...FRHOF, summary: 'Calimshan planar paladin channeling Elemental Smite (Djinni/Efreeti/Dao/Marid) and Genie’s Splendor AC.', featureName: 'Elemental Smite & Genie’s Splendor', featureSummary: 'Add CHA to unarmored/light AC and attach elemental genie effects to every Divine Smite.' },

  // --- RANGER SUBCLASSES (4 PHB '24 + 1 FRHoF) ---
  { id: 'sub-5e24-beast-master', classId: '5e24-ranger', name: 'Beast Master (2024)', unlockLevel: 3, ...PHB24, summary: 'Primal Companion (Land, Sea, Sky) scaling seamlessly with Bonus Action or sacrificed attack.', featureName: 'Primal Companion (2024)', featureSummary: 'Command Beast of the Land, Sea, or Sky as a Bonus Action with shared Hunter’s Mark benefits.' },
  { id: 'sub-5e24-fey-wanderer', classId: '5e24-ranger', name: 'Fey Wanderer (2024)', unlockLevel: 3, ...PHB24, summary: 'Dreadful Strikes psychic damage (+1d4/+1d6) and WIS added to all Charisma checks.', featureName: 'Dreadful Strikes & Otherworldly Glamour', featureSummary: 'Bonus psychic damage per target and WIS bonus to every CHA skill check.' },
  { id: 'sub-5e24-gloom-stalker', classId: '5e24-ranger', name: 'Gloom Stalker (2024)', unlockLevel: 3, ...PHB24, summary: '+WIS Initiative, Dreadful Strike (+2d6 psychic, WIS mod/Long Rest), and Umbral Sight.', featureName: 'Dread Ambusher & Umbral Sight (2024)', featureSummary: '+WIS Initiative, +10 ft Turn-1 speed, +2d6 Dreadful Strike, and invisible to Darkvision.' },
  { id: 'sub-5e24-hunter', classId: '5e24-ranger', name: 'Hunter (2024)', unlockLevel: 3, ...PHB24, summary: 'Switch Colossus Slayer / Horde Breaker after rests and learn monster traits via Hunter’s Mark.', featureName: 'Hunter’s Lore & Hunter’s Prey', featureSummary: 'Reveal immunities/resistances/vulnerabilities of your Hunter’s Mark target + 1d8 Colossus Slayer.' },
  { id: 'sub-5e24-winter-walker', classId: '5e24-ranger', name: 'Winter Walker', unlockLevel: 3, ...FRHOF, summary: 'Icewind Dale frost ranger adding Frigid Explorer cold damage, cold resistance, and chilling Hunter’s Mark.', featureName: 'Frigid Explorer & Hunter’s Rime', featureSummary: 'Deal extra 1d4 cold damage ignoring resistance and gain temp HP when casting Hunter’s Mark.' },

  // --- ROGUE SUBCLASSES (4 PHB '24 + 1 FRHoF) ---
  { id: 'sub-5e24-thief', classId: '5e24-rogue', name: 'Thief (2024)', unlockLevel: 3, ...PHB24, summary: 'Fast Hands activates Magic items as a Bonus Action.', featureName: 'Fast Hands (2024)', featureSummary: 'Take Utilize or Use a Magic Action as a Cunning Action Bonus Action.' },
  { id: 'sub-5e24-soulknife', classId: '5e24-rogue', name: 'Soulknife (2024)', unlockLevel: 3, ...PHB24, summary: 'Psionic Energy Dice and Psychic Blades (1d6 psychic with Vex Mastery).', featureName: 'Psychic Blades', featureSummary: 'Manifest Vex-enabled psychic blades dealing 1d6 + DEX psychic damage.' },
  { id: 'sub-5e24-arcane-trickster', classId: '5e24-rogue', name: 'Arcane Trickster (2024)', unlockLevel: 3, ...PHB24, summary: 'School-unrestricted Wizard spellcasting and invisible Mage Hand Legerdemain.', featureName: 'Mage Hand Legerdemain (2024)', featureSummary: 'Cast any Wizard spell and manipulate locks/traps via invisible Bonus Action Mage Hand.' },
  { id: 'sub-5e24-assassin', classId: '5e24-rogue', name: 'Assassin (2024)', unlockLevel: 3, ...PHB24, summary: 'Advantage on Initiative, Turn-1 Advantage + Rogue-level bonus damage, and Roving Aim.', featureName: 'Assassinate (2024)', featureSummary: 'Advantage on Initiative and +Rogue level damage on Turn 1 vs slower foes.' },
  { id: 'sub-5e24-scion-three', classId: '5e24-rogue', name: 'Scion of the Three', unlockLevel: 3, ...FRHOF, summary: 'Baldur’s Gate rogue tapping Bhaal, Bane, or Myrkul’s Bloodthirst teleports and Dread Allegiance.', featureName: 'Bloodthirst & Dread Allegiance', featureSummary: 'Teleport adjacent to a newly bloodied foe and make an immediate Reaction strike.' },

  // --- SORCERER SUBCLASSES (4 PHB '24 + 1 FRHoF) ---
  { id: 'sub-5e24-aberrant', classId: '5e24-sorcerer', name: 'Aberrant Sorcery', unlockLevel: 3, ...PHB24, summary: '10 Psionic Spells, Telepathic Speech, and subtle Sorcery Point casting.', featureName: 'Psionic Spells & Telepathic Speech', featureSummary: 'Expanded psychic spell list plus silent telepathy and Psionic Sorcery.' },
  { id: 'sub-5e24-clockwork', classId: '5e24-sorcerer', name: 'Clockwork Sorcery', unlockLevel: 3, ...PHB24, summary: '10 Clockwork Spells, Restore Balance reaction, and Bastion of Law wards.', featureName: 'Restore Balance (2024)', featureSummary: 'Cancel Advantage or Disadvantage within 60 ft as a Reaction.' },
  { id: 'sub-5e24-draconic', classId: '5e24-sorcerer', name: 'Draconic Sorcery', unlockLevel: 3, ...PHB24, summary: 'AC 10 + DEX + CHA Draconic Resilience, +1 HP/lvl, and bonus Dragon Spells.', featureName: 'Draconic Resilience (2024)', featureSummary: '+1 max HP/level and unarmored AC equal to 10 + DEX + CHA.' },
  { id: 'sub-5e24-wild-magic', classId: '5e24-sorcerer', name: 'Wild Magic Sorcery', unlockLevel: 3, ...PHB24, summary: 'Player-controlled Tides of Chaos surges and streamlined Wild Magic table.', featureName: 'Wild Magic Surge & Tides of Chaos (2024)', featureSummary: 'Trigger Wild Magic Surges reliably to refresh Tides of Chaos Advantage.' },
  { id: 'sub-5e24-spellfire', classId: '5e24-sorcerer', name: 'Spellfire Sorcery', unlockLevel: 3, ...FRHOF, summary: 'Faerûn raw Weave channeler unleashing Spellfire Burst radiant blasts, healing, and Counterspell mastery.', featureName: 'Spellfire Burst', featureSummary: 'Whenever spending Sorcery Points, heal an ally or blast a foe with radiant Spellfire.' },

  // --- WARLOCK PATRONS (4 PHB '24) ---
  { id: 'sub-5e24-archfey', classId: '5e24-warlock', name: 'Archfey Patron (2024)', unlockLevel: 3, ...PHB24, summary: 'Steps of the Fey grants CHA-mod free Misty Steps with taunt, temp HP, or invisibility riders.', featureName: 'Steps of the Fey', featureSummary: 'Cast Misty Step free (CHA mod/Long Rest) with Refreshing, Taunting, or Vanishing effects.' },
  { id: 'sub-5e24-celestial', classId: '5e24-warlock', name: 'Celestial Patron (2024)', unlockLevel: 3, ...PHB24, summary: 'Bonus Action Healing Light d6 pool, Radiant Soul (+CHA radiant/fire), and Revivify.', featureName: 'Healing Light (2024)', featureSummary: 'Pool of 1 + Warlock level d6s for non-spell Bonus Action healing at 60 ft.' },
  { id: 'sub-5e24-fiend', classId: '5e24-warlock', name: 'Fiend Patron (2024)', unlockLevel: 3, ...PHB24, summary: 'Dark One’s Blessing triggers whenever ANY enemy dies within 10 ft, plus Fireball.', featureName: 'Dark One’s Blessing (2024)', featureSummary: 'Gain CHA + Warlock level temp HP when you slay a foe or one dies within 10 ft.' },
  { id: 'sub-5e24-goo', classId: '5e24-warlock', name: 'Great Old One Patron (2024)', unlockLevel: 3, ...PHB24, summary: 'Subtle Psychic Spells (no V/S components), Awakened Mind, and Hex save disadvantage.', featureName: 'Psychic Spells & Awakened Mind', featureSummary: 'Cast Illusion/Enchantment spells silently and convert spell damage to Psychic.' },

  // --- WIZARD SUBCLASSES (4 PHB '24 + 1 FRHoF) ---
  { id: 'sub-5e24-evoker', classId: '5e24-wizard', name: 'Evoker (2024)', unlockLevel: 3, ...PHB24, summary: 'Potent Cantrip and Sculpt Spells for battlefield blasting.', featureName: 'Potent Cantrip & Sculpt Spells', featureSummary: 'Creatures succeeding on cantrip saves still take half damage; shield allies in AoEs.' },
  { id: 'sub-5e24-illusionist', classId: '5e24-wizard', name: 'Illusionist (2024)', unlockLevel: 3, ...PHB24, summary: 'Improved Illusions cast Minor Illusion as a Bonus Action without Verbal components.', featureName: 'Improved Illusions', featureSummary: 'Cast Illusion spells without Verbal components and Minor Illusion as a Bonus Action.' },
  { id: 'sub-5e24-abjurer', classId: '5e24-wizard', name: 'Abjurer (2024)', unlockLevel: 3, ...PHB24, summary: 'Arcane Ward damage barrier, Abjuration Savant free spells, and Spell Breaker.', featureName: 'Arcane Ward (2024)', featureSummary: 'Protective barrier with HP = 2 × Wizard level + INT mod recharged by Abjuration spells.' },
  { id: 'sub-5e24-diviner', classId: '5e24-wizard', name: 'Diviner (2024)', unlockLevel: 3, ...PHB24, summary: 'Portent d20 fate replacement and Divination Savant free spells.', featureName: 'Portent (2024)', featureSummary: 'Roll two d20s after Long Rest and replace any visible d20 test.' },
  { id: 'sub-5e24-bladesinger', classId: '5e24-wizard', name: 'Bladesinger (2024)', unlockLevel: 3, ...FRHOF, summary: '2024-updated Bladesong adding INT to melee attacks, AC, & Concentration plus cantrip Extra Attack.', featureName: 'Bladesong (2024)', featureSummary: 'Use INT for melee weapon attacks during Bladesong with +INT AC & Concentration.' },
]);

// ============================================================================
// D&D 5.5 (2024) Backward-Compatible 2014 Subclasses (Aligned to Level 3)
// Excludes subclasses already superseded by a native 2024 print above.
// ============================================================================
const SUPERSEDED_2014_SUBCLASS_IDS = new Set([
  // Artificer (reprinted in EFotA)
  'sub-5e14-alchemist',
  'sub-5e14-armorer',
  'sub-5e14-artillerist',
  'sub-5e14-battlesmith',
  // Barbarian (reprinted in PHB '24)
  'sub-5e14-berserker',
  'sub-5e14-totem',
  'sub-5e14-zealot',
  // Bard (reprinted in PHB '24)
  'sub-5e14-lore',
  'sub-5e14-valor',
  'sub-5e14-glamour',
  // Cleric (reprinted in PHB '24 / FRHoF)
  'sub-5e14-life',
  'sub-5e14-light',
  'sub-5e14-trickery',
  'sub-5e14-war',
  'sub-5e14-knowledge',
  // Druid (reprinted in PHB '24)
  'sub-5e14-land',
  'sub-5e14-moon',
  'sub-5e14-stars',
  // Fighter (reprinted in PHB '24 / FRHoF)
  'sub-5e14-champion',
  'sub-5e14-battlemaster',
  'sub-5e14-eldritch-knight',
  'sub-5e14-psi-warrior',
  'sub-5e14-pdk',
  // Monk (reprinted in PHB '24)
  'sub-5e14-open-hand',
  'sub-5e14-shadow',
  'sub-5e14-four-elements',
  'sub-5e14-mercy',
  // Paladin (reprinted in PHB '24)
  'sub-5e14-devotion',
  'sub-5e14-ancients',
  'sub-5e14-vengeance',
  'sub-5e14-glory',
  // Ranger (reprinted in PHB '24)
  'sub-5e14-hunter',
  'sub-5e14-beast-master',
  'sub-5e14-gloom-stalker',
  'sub-5e14-fey-wanderer',
  // Rogue (reprinted in PHB '24)
  'sub-5e14-thief',
  'sub-5e14-assassin',
  'sub-5e14-arcane-trickster',
  'sub-5e14-soulknife',
  // Sorcerer (reprinted in PHB '24)
  'sub-5e14-draconic',
  'sub-5e14-wild-magic-sorc',
  'sub-5e14-aberrant-mind',
  'sub-5e14-clockwork-soul',
  // Warlock (reprinted in PHB '24)
  'sub-5e14-archfey',
  'sub-5e14-fiend',
  'sub-5e14-goo',
  'sub-5e14-celestial',
  // Wizard (reprinted in PHB '24 / FRHoF)
  'sub-5e14-abjuration',
  'sub-5e14-divination',
  'sub-5e14-evocation',
  'sub-5e14-illusion',
  'sub-5e14-bladesinging',
]);

export const SUBCLASSES_5E_2024_COMPAT: SubclassOption[] = SUBCLASSES_5E_2014.filter(
  (s) => !SUPERSEDED_2014_SUBCLASS_IDS.has(s.id)
).map((s) => ({
  ...s,
  id: s.id.replace('sub-5e14-', 'sub-5e24-compat-'),
  classId: s.classId.replace('5e14-', '5e24-'),
  system: '5e-2024',
  name: `${s.name} (${s.sourceCode} Compat)`,
  unlockLevel: 3, // Official 2024 Backward-Compatibility aligns all subclasses to Level 3
  bookId: 'rb-55e-compat',
  sourceBook: `${s.sourceBook} (2024 Compat)`,
  sourceCode: `${s.sourceCode} → '24`,
  isLegacyCompat: true,
  features: s.features.map((f) => ({
    ...f,
    source: `${s.name} · ${s.sourceCode} Compat (Lvl 3)`,
  })),
}));

// ============================================================================
// Pathfinder 1e — PF1e does not use subclasses (intentionally empty)
// ============================================================================
export const SUBCLASSES_PF1E: SubclassOption[] = [];

// ============================================================================
// Pathfinder 2e (Remaster) — Instincts, Causes, Schools, Hybrid Studies, Gates
// ============================================================================
export const SUBCLASSES_PF2E: SubclassOption[] = buildSubs('pf2e', [
  // Fighter
  { id: 'sub-pf2e-shield', classId: 'pf2e-fighter', name: 'Shield & Bastion Style', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Shield Block reaction reduces incoming physical damage.', featureName: 'Shield Block (↺)', featureSummary: 'Use your reaction to reduce physical damage by your Shield Hardness.' },
  { id: 'sub-pf2e-dual-weapon', classId: 'pf2e-fighter', name: 'Dual-Weapon Warrior (Double Slice)', unlockLevel: 1, bookId: 'rb-pf2e-apg', sourceBook: "Advanced Player's Guide (PF2e)", sourceCode: 'PF2e APG', summary: 'Double Slice makes two Strikes at full attack bonus and combines damage before resistances.', featureName: 'Double Slice (◆◆)', featureSummary: 'Strike once with each wielded weapon at your current MAP and combine damage.' },
  { id: 'sub-pf2e-mauler', classId: 'pf2e-fighter', name: 'Two-Handed Mauler', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Vicious Swing heavy two-handed Strikes and Knockdown athletics mastery.', featureName: 'Vicious Swing (◆◆)', featureSummary: 'Deliver a crushing two-handed Strike dealing an extra weapon damage die.' },
  // Cleric
  { id: 'sub-pf2e-healing', classId: 'pf2e-cleric', name: 'Healing Doctrine (Cloistered)', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Healing Hands upgrades Heal dice from d8s to d10s and accelerates spell proficiency.', featureName: 'Healing Hands', featureSummary: 'Your Heal spells roll d10s instead of d8s and scale Master/Legendary DC.' },
  { id: 'sub-pf2e-warpriest', classId: 'pf2e-cleric', name: 'Warpriest Doctrine', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Medium armor, Shield Block, martial deity weapons, and Channel Smite.', featureName: 'Warpriest Training', featureSummary: 'Gain Medium Armor, Shield Block, and Expert Fortitude right at Level 1.' },
  // Wizard
  { id: 'sub-pf2e-battle-magic', classId: 'pf2e-wizard', name: 'School of Battle Magic', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Force Bolt focus spell auto-hits for 1d4+1 force damage with blaster curriculum.', featureName: 'Force Bolt (◆)', featureSummary: '1-Action Focus Spell dealing automatic force damage.' },
  { id: 'sub-pf2e-ars-grammatica', classId: 'pf2e-wizard', name: 'School of Ars Grammatica', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Rune-warding scholar with Protective Wards (+1 AC emanation) and Dispel curriculum.', featureName: 'Protective Wards', featureSummary: 'Project an expanding magical ward granting +1 status bonus to AC.' },
  { id: 'sub-pf2e-unified-magic', classId: 'pf2e-wizard', name: 'School of Unified Magical Theory', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Universal generalist gaining Hand of the Apprentice and Drain Bonded Item once per spell rank.', featureName: 'Hand of the Apprentice', featureSummary: 'Hurl a melee weapon up to 500 ft using your Spell Attack roll.' },
  // Barbarian Instincts (PC2)
  { id: 'sub-pf2e-dragon-instinct', classId: 'pf2e-barbarian', name: 'Dragon Instinct', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Infuse Rage with draconic energy (+4 elemental damage) and unlock Dragon’s Breath.', featureName: 'Draconic Rage', featureSummary: 'Convert Rage damage to your chosen dragon type (+4 at Lvl 1, scaling to +16).' },
  { id: 'sub-pf2e-giant-instinct', classId: 'pf2e-barbarian', name: 'Giant Instinct', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Wield oversized giant weapons for massive +6 Rage damage and Giant’s Stature reach.', featureName: 'Titan Mauler', featureSummary: 'Wield a Large weapon for +6 bonus Rage damage (+18 at high levels).' },
  { id: 'sub-pf2e-spirit-instinct', classId: 'pf2e-barbarian', name: 'Spirit Instinct', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Channel ancestral spirits to deal Spirit damage and strike incorporeal ghosts freely.', featureName: 'Spirit Rage', featureSummary: 'Deal +3 Spirit damage while raging and bypass ghost resistance to physical strikes.' },
  { id: 'sub-pf2e-animal-instinct', classId: 'pf2e-barbarian', name: 'Animal Instinct', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Bestial jaws/claws/antlers scaling to d12 unarmed strikes with free Grapple.', featureName: 'Bestial Rage', featureSummary: 'Grow d10/d12 natural animal weapons while raging, freeing both hands.' },
  // Champion Causes (PC2 Remaster)
  { id: 'sub-pf2e-justice', classId: 'pf2e-champion', name: 'Justice Cause (Retributive Strike)', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Reduce damage to an ally in your aura and punish the attacker with a free melee Strike.', featureName: 'Retributive Strike (↺)', featureSummary: 'Grant ally resistance 2 + level and make an immediate Strike against the attacker.' },
  { id: 'sub-pf2e-redemption-pf2', classId: 'pf2e-champion', name: 'Redemption Cause (Glimpse of Redemption)', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Force an attacker to either cancel its damage completely or suffer Enfeebled 2.', featureName: 'Glimpse of Redemption (↺)', featureSummary: 'Attacker must negate all damage or deal reduced damage while becoming Enfeebled 2.' },
  { id: 'sub-pf2e-grandeur', classId: 'pf2e-champion', name: 'Grandeur Cause (Flash of Grandeur)', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'New Remaster cause reducing ally damage while dazzling the attacker in brilliant light.', featureName: 'Flash of Grandeur (↺)', featureSummary: 'Grant ally damage resistance and reveal/off-guard the attacker in blazing radiance.' },
  { id: 'sub-pf2e-liberation', classId: 'pf2e-champion', name: 'Liberation Cause (Liberating Step)', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Break grabs/restraints on an ally and grant them a free Step out of danger.', featureName: 'Liberating Step (↺)', featureSummary: 'Grant resistance, allow a free Escape check, and let your ally Step away.' },
  // Magus Hybrid Studies (SoM)
  { id: 'sub-pf2e-inexorable-iron', classId: 'pf2e-magus', name: 'Inexorable Iron', unlockLevel: 1, bookId: 'rb-pf2e-som', sourceBook: 'Secrets of Magic', sourceCode: 'PF2e SoM', summary: 'Two-handed polearm/greatsword Magus regenerating temp HP every turn in Arcane Cascade.', featureName: 'Thunderous Strike', featureSummary: 'Regain temp HP each turn while wielding a two-handed weapon in Arcane Cascade.' },
  { id: 'sub-pf2e-starlit-span', classId: 'pf2e-magus', name: 'Starlit Span', unlockLevel: 1, bookId: 'rb-pf2e-som', sourceBook: 'Secrets of Magic', sourceCode: 'PF2e SoM', summary: 'Deliver Spellstrike through bows and ranged weapons up to 100+ feet away.', featureName: 'Ranged Spellstrike', featureSummary: 'Unleash melee touch spells like Gouging Claw and Shocking Grasp through ranged arrows.' },
  { id: 'sub-pf2e-laughing-shadow', classId: 'pf2e-magus', name: 'Laughing Shadow', unlockLevel: 1, bookId: 'rb-pf2e-som', sourceBook: 'Secrets of Magic', sourceCode: 'PF2e SoM', summary: 'Fast, free-hand skulker teleporting with Dimensional Assault and bonus cascade damage.', featureName: 'Dimensional Assault', featureSummary: '1-Action Focus teleport + Strike and bonus Cascade damage vs Off-Guard targets.' },
  // Kineticist Gates (RoE)
  { id: 'sub-pf2e-fire-gate', classId: 'pf2e-kineticist', name: 'Single Gate: Fire (Thermal Nimbus)', unlockLevel: 1, bookId: 'rb-pf2e-roe', sourceBook: 'Rage of Elements', sourceCode: 'PF2e RoE', summary: 'High-DPS blazing aura impulses (Flying Flame, Burning Jet) with Fire Impulse Junction.', featureName: 'Fire Impulse Junction', featureSummary: 'Upgrade all 2-action Fire impulse damage dice by one step (d6 → d8).' },
  { id: 'sub-pf2e-wood-water', classId: 'pf2e-kineticist', name: 'Dual Gate: Wood & Water', unlockLevel: 1, bookId: 'rb-pf2e-roe', sourceBook: 'Rage of Elements', sourceCode: 'PF2e RoE', summary: 'Unmatched sustain combining Timber Sentinel tree shields and Ocean’s Balm healing.', featureName: 'Timber Sentinel & Ocean’s Balm', featureSummary: 'Conjure protective trees and heal allies at will every 10 minutes.' },
  { id: 'sub-pf2e-earth-metal', classId: 'pf2e-kineticist', name: 'Dual Gate: Earth & Metal', unlockLevel: 1, bookId: 'rb-pf2e-roe', sourceBook: 'Rage of Elements', sourceCode: 'PF2e RoE', summary: 'Armored frontline juggernaut conjuring Armor in Earth and Razor Shards.', featureName: 'Armor in Earth', featureSummary: 'Manifest heavy stone plate armor at will with Bulwark Reflex protection.' },
  // Bard Muses (PC1)
  { id: 'sub-pf2e-maestro-muse', classId: 'pf2e-bard', name: 'Maestro Muse', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Extends Courageous Anthem duration via Lingering Composition and adds Soothe.', featureName: 'Lingering Composition (Free)', featureSummary: 'Roll Performance to extend a composition cantrip for 3 or 4 rounds without spending actions.' },
  { id: 'sub-pf2e-enigma-muse', classId: 'pf2e-bard', name: 'Enigma Muse', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Esoteric lore master gaining Bardic Lore and Sure Strike.', featureName: 'Bardic Lore', featureSummary: 'Recall Knowledge on any subject using your scaling Bardic Lore skill.' },
  { id: 'sub-pf2e-warrior-muse', classId: 'pf2e-bard', name: 'Warrior Muse', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Battlefield skirmisher gaining Martial Performance to extend compositions via Strikes.', featureName: 'Martial Performance', featureSummary: 'Extend Courageous Anthem by 1 round whenever you damage a foe with a Strike.' },
  // Druid Orders (PC1)
  { id: 'sub-pf2e-storm-order', classId: 'pf2e-druid', name: 'Storm Order', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Blaster druid starting with 2 Focus Points and Tempest Surge lightning focus spell.', featureName: 'Tempest Surge (◆◆)', featureSummary: 'Deal 1d12 electricity damage per spell rank (Basic Reflex) plus Clumsy 2 on a failed save.' },
  { id: 'sub-pf2e-untamed-order', classId: 'pf2e-druid', name: 'Untamed Order', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Shapeshifting primal warrior gaining Untamed Shift and Untamed Form.', featureName: 'Untamed Form (◆◆)', featureSummary: 'Morph into fierce animal, elemental, and dragon battle forms using Focus Points.' },
  { id: 'sub-pf2e-animal-order', classId: 'pf2e-druid', name: 'Animal Order', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Bond with a loyal Animal Companion and Heal Animal focus spell.', featureName: 'Animal Companion & Heal Animal', featureSummary: 'Command a scaling bear, wolf, or bird companion in combat.' },
  // Ranger Hunter's Edges (PC1)
  { id: 'sub-pf2e-flurry-edge', classId: 'pf2e-ranger', name: 'Flurry Edge', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Reduces Multiple Attack Penalty against Hunted Prey to -3/-6 (-2/-4 with Agile weapons).', featureName: 'Flurry MAP Reduction', featureSummary: 'Unleash rapid Twin Takedown or Hunted Shot volleys with drastically reduced MAP.' },
  { id: 'sub-pf2e-precision-edge', classId: 'pf2e-ranger', name: 'Precision Edge', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Adds +1d8 precision damage (+2d8 at Lvl 11, +3d8 at Lvl 19) to your first hit on Hunted Prey each round.', featureName: 'Precision Strike (+1d8)', featureSummary: 'Deal +1d8 extra precision damage on your first successful Strike against your Hunted Prey.' },
  { id: 'sub-pf2e-outwit-edge', classId: 'pf2e-ranger', name: 'Outwit Edge', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: '+2 circumstance to Deception, Intimidation, Stealth, Recall Knowledge & +1 AC vs Hunted Prey.', featureName: 'Outwit Tactics', featureSummary: 'Outmaneuver your quarry with +1 AC and +2 circumstance bonuses to tactical skills.' },
  // Rogue Rackets (PC1)
  { id: 'sub-pf2e-thief-racket', classId: 'pf2e-rogue', name: 'Thief Racket', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Adds full Dexterity modifier directly to finesse melee weapon damage rolls.', featureName: 'Dexterity to Melee Damage', featureSummary: 'Add DEX instead of STR to damage rolls with finesse melee weapons.' },
  { id: 'sub-pf2e-ruffian-racket', classId: 'pf2e-rogue', name: 'Ruffian Racket', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Medium armor proficiency, STR key ability option, and Sneak Attack with d8 simple weapons.', featureName: 'Brutal Sneak Attack', featureSummary: 'Sneak Attack with d8 simple weapons like spears and morningstars in Medium armor.' },
  { id: 'sub-pf2e-scoundrel-racket', classId: 'pf2e-rogue', name: 'Scoundrel Racket', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Charisma trickster whose Feints make foes Off-Guard until end of next turn.', featureName: 'Master Feint', featureSummary: 'Successful Feint renders target Off-Guard to all melee attacks through your next turn.' },
  // Witch Patrons (PC1)
  { id: 'sub-pf2e-starless-shadow', classId: 'pf2e-witch', name: 'Starless Shadow (Occult)', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Occult patron granting Shroud of Night hex and Frightened familiar aura.', featureName: 'Shroud of Night & Shadow Familiar', featureSummary: 'Impose darkness on foes while your familiar inflicts Frightened 1 when you Sustain a Hex.' },
  { id: 'sub-pf2e-spinner-of-threads', classId: 'pf2e-witch', name: 'Spinner of Threads (Occult)', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Fate-weaver granting Nudge Fate hex and +1/-1 AC familiar threads.', featureName: 'Nudge Fate (◆)', featureSummary: 'Tip a crucial check over the DC threshold and weave AC buffs/penalties through your familiar.' },
  { id: 'sub-pf2e-silence-in-snow', classId: 'pf2e-witch', name: 'Silence in Snow (Primal)', unlockLevel: 1, bookId: 'rb-pf2e-pc1', sourceBook: 'Pathfinder 2e Player Core', sourceCode: 'PF2e PC1', summary: 'Primal frost patron granting Clinging Ice hex and icy difficult terrain familiar aura.', featureName: 'Clinging Ice (◆)', featureSummary: 'Deal scaling cold damage and slow enemies by 5–10 ft on a failed Reflex save.' },
  // Alchemist Research Fields (PC2)
  { id: 'sub-pf2e-bomber-field', classId: 'pf2e-alchemist', name: 'Bomber Research Field', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Controls Splash damage to protect allies and swaps bomb damage types on the fly.', featureName: 'Controlled Splash & Field Vials', featureSummary: 'Exclude allies from splash damage and hurl unlimited Acid Versatile Vials.' },
  { id: 'sub-pf2e-chirurgeon-field', classId: 'pf2e-alchemist', name: 'Chirurgeon Research Field', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Uses Crafting for Medicine checks and restores HP with Versatile Vial coagulants.', featureName: 'Alchemical Field Medicine', featureSummary: 'Substitute Crafting for Medicine and craft potent Elixirs of Life.' },
  { id: 'sub-pf2e-mutagenist-field', classId: 'pf2e-alchemist', name: 'Mutagenist Research Field', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Transforms body with Bestial, Drakeheart, or Juggernaut mutagens while mitigating drawbacks.', featureName: 'Mutagenic Flashback', featureSummary: 'Suppress your mutagen’s drawback for 1 round when consuming a Versatile Vial.' },
  // Investigator Methodologies (PC2)
  { id: 'sub-pf2e-forensic-medicine', classId: 'pf2e-investigator', name: 'Forensic Medicine', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Gains Battle Medicine with 1-hour cooldown and bonus HP equal to Investigator level.', featureName: 'Forensic Battle Medicine', featureSummary: 'Battle Medicine heals +Level HP and can affect the same ally once per hour instead of once per day.' },
  { id: 'sub-pf2e-empiricism', classId: 'pf2e-investigator', name: 'Empiricism', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Free-action Expeditious Inspection once per 10 minutes to Recall Knowledge or Seek.', featureName: 'Expeditious Inspection (Free)', featureSummary: 'Instantly Recall Knowledge, Seek, or Sense Motive for free every 10 minutes.' },
  { id: 'sub-pf2e-alchemical-sciences', classId: 'pf2e-investigator', name: 'Alchemical Sciences', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Quick Tincture synthesizes INT-mod daily alchemical elixirs and tools on demand.', featureName: 'Quick Tincture (◆)', featureSummary: 'Create an alchemical elixir or tool on the spot to solve any tactical obstacle.' },
  // Monk Traditions (PC2)
  { id: 'sub-pf2e-mountain-stance', classId: 'pf2e-monk', name: 'Mountain Stance (STR Fortress)', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Grants +4 item bonus to AC (+2 vs Shove/Trip) and 1d8 Falling Stone strikes.', featureName: 'Mountain Stance (◆)', featureSummary: 'Anchor yourself like stone for heavy-armor-equivalent unarmored AC and 1d8 bludgeoning strikes.' },
  { id: 'sub-pf2e-dragon-stance', classId: 'pf2e-monk', name: 'Dragon Stance (Power Striker)', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Unleashes 1d10 Backswing Dragon Tail kicks and ignores difficult terrain on Strides.', featureName: 'Dragon Stance (◆)', featureSummary: 'Strike with 1d10 Dragon Tail unarmed attacks gaining +1 circumstance bonus after misses.' },
  { id: 'sub-pf2e-qi-mystic', classId: 'pf2e-monk', name: 'Qi Mystic (Qi Spells)', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Channels Focus Points into Inner Upheaval (+1d6 force/spirit on Flurry) or Qi Rush.', featureName: 'Inner Upheaval (◆)', featureSummary: 'Spend 1 Focus Point to empower Flurry of Blows with +1 status to hit and +1d6 spirit/force damage.' },
  // Oracle Mysteries (PC2)
  { id: 'sub-pf2e-cosmos-mystery', classId: 'pf2e-oracle', name: 'Cosmos Mystery', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Starlight caster granting Spray of Stars dazzle focus spell and physical resistance options.', featureName: 'Spray of Stars (◆◆)', featureSummary: '15-ft cone of fire damage that Dazzles enemies failing a Reflex save.' },
  { id: 'sub-pf2e-life-mystery', classId: 'pf2e-oracle', name: 'Life Mystery', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: '10 HP/level premier healer channeling Life Link and overflowing Vitality magic.', featureName: 'Life Link (◆)', featureSummary: 'Absorb damage taken by linked allies while casting boosted d12 Heal spells.' },
  { id: 'sub-pf2e-tempest-mystery', classId: 'pf2e-oracle', name: 'Tempest Mystery', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Storm-touched blaster wielding Tempest Touch and lightning/wind domain spells.', featureName: 'Tempest Touch (◆◆)', featureSummary: 'Deal scaling cold and bludgeoning damage while imposing Clumsy and speed penalties.' },
  // Sorcerer Bloodlines (PC2)
  { id: 'sub-pf2e-imperial-bloodline', classId: 'pf2e-sorcerer', name: 'Imperial Bloodline (Arcane)', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Arcane 4-slot powerhouse with Ancestral Memories focus spell and Blood Magic save debuffs.', featureName: 'Ancestral Memories (◆)', featureSummary: 'Gain Trained/Expert skill proficiency on demand and reduce enemy saves with Blood Magic.' },
  { id: 'sub-pf2e-draconic-bloodline', classId: 'pf2e-sorcerer', name: 'Draconic Bloodline (Arcane/Primal)', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Dragon-born caster granting Flurry of Claws, Dragon Breath, and +1 AC Blood Magic scales.', featureName: 'Dragon Scales & Flurry of Claws', featureSummary: 'Unleash multi-target draconic claw slashes and armor yourself with Blood Magic scales.' },
  { id: 'sub-pf2e-angelic-bloodline', classId: 'pf2e-sorcerer', name: 'Angelic Bloodline (Divine)', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Radiant Divine healer with Angelic Halo (+2/rank Heal aura) and 4-slot spontaneous casting.', featureName: 'Angelic Halo (◆)', featureSummary: 'Project a 15-ft aura adding +2 per spell rank to all Heal spells cast inside it.' },
  // Swashbuckler Styles (PC2)
  { id: 'sub-pf2e-braggart-style', classId: 'pf2e-swashbuckler', name: 'Braggart Style', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Gains Panache via Intimidation (Demoralize) and debuffs foes before striking.', featureName: 'Bravado Demoralize', featureSummary: 'Gain Panache whenever you Demoralize an enemy (even on failure under Remaster Bravado!).' },
  { id: 'sub-pf2e-fencer-style', classId: 'pf2e-swashbuckler', name: 'Fencer Style', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Gains Panache through Feint and Create a Diversion, pairing Off-Guard with deadly rapier finishers.', featureName: 'Bravado Feint', featureSummary: 'Gain Panache on Feint or Diversion to set up Off-Guard Confident Finishers.' },
  { id: 'sub-pf2e-gymnast-style', classId: 'pf2e-swashbuckler', name: 'Gymnast Style', unlockLevel: 1, bookId: 'rb-pf2e-pc2', sourceBook: 'Pathfinder 2e Player Core 2', sourceCode: 'PF2e PC2', summary: 'Gains Panache from Grapple, Reposition, Shove, and Trip maneuvers.', featureName: 'Bravado Athletics', featureSummary: 'Control the battlefield with Trip/Grapple while charging Panache for Finishers.' },
  // Summoner Eidolons (SoM)
  { id: 'sub-pf2e-dragon-eidolon', classId: 'pf2e-summoner', name: 'Dragon Eidolon (Arcane)', unlockLevel: 1, bookId: 'rb-pf2e-som', sourceBook: 'Secrets of Magic', sourceCode: 'PF2e SoM', summary: 'Arcane draconic partner featuring Breath Weapon and high-damage jaws/claws.', featureName: 'Draconic Breath Weapon (◆◆)', featureSummary: 'Unleash a 30-ft cone or 60-ft line of elemental dragon fire every 1d4 rounds.' },
  { id: 'sub-pf2e-beast-eidolon', classId: 'pf2e-summoner', name: 'Beast Eidolon (Primal)', unlockLevel: 1, bookId: 'rb-pf2e-som', sourceBook: 'Secrets of Magic', sourceCode: 'PF2e SoM', summary: 'Primal apex predator with Beast’s Charge (Stride twice + Strike with +1 bonus).', featureName: 'Beast’s Charge (◆◆)', featureSummary: 'Stride twice and deliver a ferocious melee Strike with a +1 circumstance bonus.' },
  { id: 'sub-pf2e-angel-eidolon', classId: 'pf2e-summoner', name: 'Angel Eidolon (Divine)', unlockLevel: 1, bookId: 'rb-pf2e-som', sourceBook: 'Secrets of Magic', sourceCode: 'PF2e SoM', summary: 'Celestial defender with Hallowed Strikes and Divine Heal support.', featureName: 'Hallowed Strikes', featureSummary: 'Infuse Eidolon attacks with Holy Spirit energy to trigger fiend/undead weaknesses.' },
  // Gunslinger Ways (G&G)
  { id: 'sub-pf2e-way-of-sniper', classId: 'pf2e-gunslinger', name: 'Way of the Sniper', unlockLevel: 1, bookId: 'rb-pf2e-gg', sourceBook: 'Guns & Gears', sourceCode: 'PF2e G&G', summary: 'Long-range sharpshooter with One Shot, One Kill (+1d6 precision) and Covered Reload.', featureName: 'Covered Reload (◆)', featureSummary: 'Take Cover or Hide and Reload your firearm in a single action.' },
  { id: 'sub-pf2e-way-of-pistolero', classId: 'pf2e-gunslinger', name: 'Way of the Pistolero', unlockLevel: 1, bookId: 'rb-pf2e-gg', sourceBook: 'Guns & Gears', sourceCode: 'PF2e G&G', summary: 'Charismatic duelist combining Raconteur’s Reload (Demoralize/Diversion + Reload) with pistols.', featureName: 'Raconteur’s Reload (◆)', featureSummary: 'Demoralize or Create a Diversion and Reload your pistol in one stylish action.' },
  { id: 'sub-pf2e-way-of-drifter', classId: 'pf2e-gunslinger', name: 'Way of the Drifter', unlockLevel: 1, bookId: 'rb-pf2e-gg', sourceBook: 'Guns & Gears', sourceCode: 'PF2e G&G', summary: 'Sword-and-pistol skirmisher using Reloading Strike to reload while slashing in melee.', featureName: 'Reloading Strike (◆)', featureSummary: 'Make a melee Strike and Reload your one-handed firearm simultaneously.' },
  // Inventor Innovations (G&G)
  { id: 'sub-pf2e-weapon-innovation', classId: 'pf2e-inventor', name: 'Weapon Innovation', unlockLevel: 1, bookId: 'rb-pf2e-gg', sourceBook: 'Guns & Gears', sourceCode: 'PF2e G&G', summary: 'Custom-engineered martial weapon upgraded with Reach, Trip, Modular, or Elemental mods.', featureName: 'Initial Weapon Modification', featureSummary: 'Customize your signature weapon with custom traits and Overdrive scaling.' },
  { id: 'sub-pf2e-armor-innovation', classId: 'pf2e-inventor', name: 'Armor Innovation (Power Suit)', unlockLevel: 1, bookId: 'rb-pf2e-gg', sourceBook: 'Guns & Gears', sourceCode: 'PF2e G&G', summary: 'Custom Power Suit or Subterfuge Suit with modular elemental resistances and speed boosts.', featureName: 'Power Suit Innovation', featureSummary: 'Medium/heavy powered armor granting built-in resistances and athletic enhancements.' },
  { id: 'sub-pf2e-construct-innovation', classId: 'pf2e-inventor', name: 'Construct Innovation', unlockLevel: 1, bookId: 'rb-pf2e-gg', sourceBook: 'Guns & Gears', sourceCode: 'PF2e G&G', summary: 'Clockwork Construct Companion sharing your Overdrive bonus and Explode bursts.', featureName: 'Prototype Construct Companion', featureSummary: 'Command a durable mechanical ally that benefits from your Overdrive damage bonus.' },
  // Psychic Conscious Minds (DA)
  { id: 'sub-pf2e-tangible-dream', classId: 'pf2e-psychic', name: 'The Tangible Dream', unlockLevel: 1, bookId: 'rb-pf2e-da', sourceBook: 'Dark Archive', sourceCode: 'PF2e DA', summary: 'Hard-light force construct specialist with Amped Shield (3 blocks!) and Imaginary Weapon.', featureName: 'Amped Shield & Force Constructs', featureSummary: 'Protect allies with multi-layered force shields and conjure high-damage psychic blades.' },
  { id: 'sub-pf2e-oscillating-wave', classId: 'pf2e-psychic', name: 'The Oscillating Wave', unlockLevel: 1, bookId: 'rb-pf2e-da', sourceBook: 'Dark Archive', sourceCode: 'PF2e DA', summary: 'Thermodynamic blaster alternating blazing Fire and freezing Cold amped spells.', featureName: 'Conservation of Energy', featureSummary: 'Cycle between Add Energy (Fire) and Remove Energy (Cold) for boosted thermal cantrips.' },
  { id: 'sub-pf2e-distant-grasp', classId: 'pf2e-psychic', name: 'The Distant Grasp', unlockLevel: 1, bookId: 'rb-pf2e-da', sourceBook: 'Dark Archive', sourceCode: 'PF2e DA', summary: 'Telekinetic master upgrading Telekinetic Projectile and Telekinetic Rend.', featureName: 'Amped Telekinetic Projectile', featureSummary: 'Deal upgraded d6 telekinetic blasts and hurl enemies backward across the map.' },
  // Thaumaturge First Implements (DA)
  { id: 'sub-pf2e-weapon-implement', classId: 'pf2e-thaumaturge', name: 'Weapon Implement', unlockLevel: 1, bookId: 'rb-pf2e-da', sourceBook: 'Dark Archive', sourceCode: 'PF2e DA', summary: 'Unlocks Implement’s Interruption reaction to disrupt your Exploit Vulnerability target.', featureName: 'Implement’s Interruption (↺)', featureSummary: 'Strike your Exploited target when it uses Manipulate, Move, or Concentrate actions — disrupting on a crit!' },
  { id: 'sub-pf2e-amulet-implement', classId: 'pf2e-thaumaturge', name: 'Amulet Implement', unlockLevel: 1, bookId: 'rb-pf2e-da', sourceBook: 'Dark Archive', sourceCode: 'PF2e DA', summary: 'Protective ward reaction reducing damage dealt by your Exploited target to you or an ally.', featureName: 'Amulet’s Abeyance (↺)', featureSummary: 'Grant resistance equal to 2 + level against a strike from your Exploited foe.' },
  { id: 'sub-pf2e-tome-implement', classId: 'pf2e-thaumaturge', name: 'Tome Implement', unlockLevel: 1, bookId: 'rb-pf2e-da', sourceBook: 'Dark Archive', sourceCode: 'PF2e DA', summary: 'Living mystic grimoire granting two flexible daily trained skills and +1 Recall Knowledge.', featureName: 'Daily Study (2 Flexible Skills)', featureSummary: 'Reassign two trained/expert skill proficiencies every morning during daily preparations.' },
  // Animist Practices (WoI)
  { id: 'sub-pf2e-liturgist', classId: 'pf2e-animist', name: 'Liturgist Practice', unlockLevel: 1, bookId: 'rb-pf2e-woi', sourceBook: 'War of Immortals', sourceCode: 'PF2e WoI', summary: 'Dancing spirit channeler who Sustains Vessel Spells automatically while Stepping or Tumbling.', featureName: 'Dancing Invocation', featureSummary: 'Effortlessly Sustain powerful Apparition Vessel Spells while staying mobile.' },
  { id: 'sub-pf2e-seer', classId: 'pf2e-animist', name: 'Seer Practice', unlockLevel: 1, bookId: 'rb-pf2e-woi', sourceBook: 'War of Immortals', sourceCode: 'PF2e WoI', summary: 'Spirit-sighted oracle detecting invisible spirits, haunts, and undead with enhanced Apparition Lore.', featureName: 'Spirit Sight', featureSummary: 'Automatically sense haunts and incorporeal creatures and gain +1 vs spirit effects.' },
  // Exemplar Epithets / Ikons (WoI)
  { id: 'sub-pf2e-gleaming-blade', classId: 'pf2e-exemplar', name: 'Gleaming Blade & Scar of the Survivor', unlockLevel: 1, bookId: 'rb-pf2e-woi', sourceBook: 'War of Immortals', sourceCode: 'PF2e WoI', summary: 'Heroic slayer combining double-strike Flow of Spirit with instant self-healing.', featureName: 'Flow of Spirit (◆◆)', featureSummary: 'Make two Strikes at your current MAP and shift your Divine Spark into your healing Scar Ikon.' },
  { id: 'sub-pf2e-titan-breaker', classId: 'pf2e-exemplar', name: 'Titan’s Breaker & Victor’s Wreath', unlockLevel: 1, bookId: 'rb-pf2e-woi', sourceBook: 'War of Immortals', sourceCode: 'PF2e WoI', summary: 'Two-handed mythic colossus granting allies a +1 status attack aura and earth-shattering strikes.', featureName: 'Fracture Mountains (◆◆)', featureSummary: 'Deal extra spirit damage per die and inspire allies with Victor’s Wreath.' },
  // Commander Doctrines (BC)
  { id: 'sub-pf2e-vanguard-doctrine', classId: 'pf2e-commander', name: 'Vanguard Tactics (Strike Hard!)', unlockLevel: 1, bookId: 'rb-pf2e-bc', sourceBook: 'Battlecry!', sourceCode: 'PF2e BC', summary: 'Commands allies to make immediate reaction Strikes and tactical flanks.', featureName: 'Strike Hard! (◆◆)', featureSummary: 'Direct an ally within your banner aura to immediately make a free Reaction Strike.' },
  { id: 'sub-pf2e-maneuver-doctrine', classId: 'pf2e-commander', name: 'Maneuver Tactics (Form Up!)', unlockLevel: 1, bookId: 'rb-pf2e-bc', sourceBook: 'Battlecry!', sourceCode: 'PF2e BC', summary: 'Repositions the entire squad with synchronized reaction Strides and defensive formations.', featureName: 'Form Up! (◆)', featureSummary: 'Signal your squadmates to Stride into optimal flanking or defensive positions.' },
  // Guardian Styles (BC)
  { id: 'sub-pf2e-steel-bastion', classId: 'pf2e-guardian', name: 'Steel Bastion (Intercept & Shield)', unlockLevel: 1, bookId: 'rb-pf2e-bc', sourceBook: 'Battlecry!', sourceCode: 'PF2e BC', summary: 'Absorbs hits meant for adjacent allies using armor resistance and Shield Block.', featureName: 'Intercept Attack (↺)', featureSummary: 'Step in front of a strike targeting an adjacent ally and take the hit with armor resistance.' },
  { id: 'sub-pf2e-iron-vanguard', classId: 'pf2e-guardian', name: 'Iron Vanguard (Taunt & Bodyguard)', unlockLevel: 1, bookId: 'rb-pf2e-bc', sourceBook: 'Battlecry!', sourceCode: 'PF2e BC', summary: 'Locks down boss monsters with Taunt (-1/-2 vs allies) and heavy armor Shoves.', featureName: 'Battlefield Taunt (◆)', featureSummary: 'Force an enemy to suffer Off-Guard and -1/-2 attacks unless it focuses its attacks on you.' },
]);

export const ALL_SUBCLASS_OPTIONS: SubclassOption[] = [
  ...SUBCLASSES_5E_2014,
  ...SUBCLASSES_5E_2024_NATIVE,
  ...SUBCLASSES_5E_2024_COMPAT,
  ...SUBCLASSES_PF2E,
];
