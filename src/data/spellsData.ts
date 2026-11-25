import type { GameSystem, SpellEntry } from '../types/ttrpg.ts';

export type CatalogSpellEntry = Omit<SpellEntry, 'id'> & {
  sourceBook: string;
  bookId: string;
};

type SaveKind = SpellEntry['saveType'];
type AreaKind = SpellEntry['areaType'];

interface CompactSpellRow {
  n: string; // name
  l: number; // baseLevel (0 = cantrip)
  sc: string; // school / tradition
  ct: string; // castingTime
  r: string; // range
  d: string; // description
  sb: string; // sourceBook
  bid: string; // bookId
  sv?: SaveKind;
  dmg?: string;
  dt?: string;
  heal?: string;
  up?: string; // scalingDicePerLevel
  st?: number; // scalingStep
  at?: AreaKind;
  asz?: number;
  c?: boolean; // concentration
  su?: boolean; // sustained
  rit?: boolean; // ritual
}

function mapSpells(
  system: GameSystem,
  rows: CompactSpellRow[]
): CatalogSpellEntry[] {
  return rows.map((row) => ({
    name: row.n,
    baseLevel: row.l,
    school: row.sc,
    castingTime: row.ct,
    range: row.r,
    areaType: row.at ?? 'single',
    areaSizeFt: row.asz,
    saveType: row.sv,
    damageDice: row.dmg,
    damageType: row.dt,
    healingDice: row.heal,
    scalingDicePerLevel: row.up,
    scalingStep: row.st,
    concentration: row.c,
    sustained: row.su,
    ritual: row.rit,
    sourceBook: row.sb,
    bookId: row.bid,
    description: row.d,
    system,
  }));
}

const PHB14 = "Player's Handbook (2014)";
const XGTE = "Xanathar's Guide to Everything";
const TCOE = "Tasha's Cauldron of Everything";
const SCAG = "Sword Coast Adventurer's Guide";
const EEPC = "Elemental Evil Player's Companion";
const FTOD = "Fizban's Treasury of Dragons";
const SCC = 'Strixhaven: A Curriculum of Chaos';
const EGTW = "Explorer's Guide to Wildemount";
const IDROTF = 'Icewind Dale: Rime of the Frostmaiden';
const BMT = 'The Book of Many Things';
const AI14 = 'Acquisitions Incorporated';

const PHB24 = "Player's Handbook (2024)";
const FRHOF = 'Forgotten Realms: Heroes of Faerûn';
const EFOTA = 'Eberron: Forge of the Artificer';
const COMPAT24 = '5e (2014 → 2024) Compatibility';

const PF1_CRB = 'Pathfinder 1e Core Rulebook';
const PF1_APG = "Advanced Player's Guide (PF1e)";
const PF1_UM = 'Ultimate Magic';
const PF1_UC = 'Ultimate Combat';
const PF1_ACG = 'Advanced Class Guide';
const PF1_OA = 'Occult Adventures';
const PF1_HA = 'Horror Adventures';
const PF1_PA = 'Planar Adventures';
const PF1_UW = 'Ultimate Wilderness';
const PF1_UI = 'Ultimate Intrigue';
const PF1_ISWG = 'Inner Sea World Guide';

const PF2_PC1 = 'Pathfinder 2e Player Core';
const PF2_PC2 = 'Pathfinder 2e Player Core 2';
const PF2_APG = "Advanced Player's Guide (PF2e)";
const PF2_SOM = 'Secrets of Magic';
const PF2_DA = 'Dark Archive';
const PF2_ROE = 'Rage of Elements';
const PF2_HOTW = 'Howl of the Wild';
const PF2_WOI = 'War of Immortals';
const PF2_BOTD = 'Book of the Dead';
const PF2_LODM = 'Lost Omens: Divine Mysteries';

// ============================================================================
// D&D 5e (2014) — Complete Official Spell Catalog (Cantrips through 9th Level)
// ============================================================================
const SPELLS_5E_2014 = mapSpells('5e-2014', [
  // Cantrips (0)
  { n: 'Fire Bolt', l: 0, sc: 'Evocation', ct: '1 Action', r: '120 ft', sv: 'Attack', dmg: '1d10', dt: 'fire', d: 'Hurl a mote of fire at a creature or object; scales at levels 5, 11, and 17.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Mage Hand', l: 0, sc: 'Conjuration', ct: '1 Action', r: '30 ft', d: 'Spectral floating hand manipulates objects up to 10 lbs.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Sacred Flame', l: 0, sc: 'Evocation', ct: '1 Action', r: '60 ft', sv: 'DEX', dmg: '1d8', dt: 'radiant', d: 'Flame-like radiance descends; target makes a DEX save and gains no cover benefit.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Eldritch Blast', l: 0, sc: 'Evocation', ct: '1 Action', r: '120 ft', sv: 'Attack', dmg: '1d10', dt: 'force', d: 'Beam of crackling energy; creates additional beams at levels 5, 11, and 17.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Guidance', l: 0, sc: 'Divination', ct: '1 Action', r: 'Touch', c: true, d: 'Touched willing creature can add 1d4 to one ability check within 1 minute.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Minor Illusion', l: 0, sc: 'Illusion', ct: '1 Action', r: '30 ft', d: 'Create a sound or a 5-foot static visual image for 1 minute.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Prestidigitation', l: 0, sc: 'Transmutation', ct: '1 Action', r: '10 ft', d: 'Perform minor sensory tricks, clean/soil objects, warm food, or light small flames.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Ray of Frost', l: 0, sc: 'Evocation', ct: '1 Action', r: '60 ft', sv: 'Attack', dmg: '1d8', dt: 'cold', d: 'Frigid beam deals cold damage and reduces target Speed by 10 feet until your next turn.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Chill Touch', l: 0, sc: 'Necromancy', ct: '1 Action', r: '120 ft', sv: 'Attack', dmg: '1d8', dt: 'necrotic', d: 'Skeletal hand prevents target from regaining HP until your next turn.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Shocking Grasp', l: 0, sc: 'Evocation', ct: '1 Action', r: 'Touch', sv: 'Attack', dmg: '1d8', dt: 'lightning', d: 'Advantage against metal armor; target cannot take reactions until its next turn.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Vicious Mockery', l: 0, sc: 'Enchantment', ct: '1 Action', r: '60 ft', sv: 'WIS', dmg: '1d4', dt: 'psychic', d: 'Target takes psychic damage and has Disadvantage on its next attack roll.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Shillelagh', l: 0, sc: 'Transmutation', ct: '1 Bonus Action', r: 'Touch', d: 'Club or quarterstaff uses spellcasting ability for attacks and deals 1d8 magical damage.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Thorn Whip', l: 0, sc: 'Transmutation', ct: '1 Action', r: '30 ft', sv: 'Attack', dmg: '1d6', dt: 'piercing', d: 'Melee spell attack pulls Large or smaller creatures up to 10 feet closer.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Toll the Dead', l: 0, sc: 'Necromancy', ct: '1 Action', r: '60 ft', sv: 'WIS', dmg: '1d12', dt: 'necrotic', d: 'Dolorous bell deals 1d8 necrotic, or 1d12 if target is missing any HP.', sb: XGTE, bid: 'rb-5e14-xgte' },
  { n: 'Booming Blade', l: 0, sc: 'Evocation', ct: '1 Action', r: 'Self (5-ft)', sv: 'Attack', dmg: '1d8', dt: 'thunder', d: 'Make a melee weapon attack; target takes extra thunder damage if it willingly moves.', sb: SCAG, bid: 'rb-5e14-scag' },
  { n: 'Green-Flame Blade', l: 0, sc: 'Evocation', ct: '1 Action', r: 'Self (5-ft)', sv: 'Attack', dmg: '1d8', dt: 'fire', d: 'Melee weapon strike leaps emerald fire to a second creature within 5 feet.', sb: SCAG, bid: 'rb-5e14-scag' },
  { n: 'Mind Sliver', l: 0, sc: 'Enchantment', ct: '1 Action', r: '60 ft', sv: 'INT', dmg: '1d6', dt: 'psychic', d: 'Psychic spike subtracts 1d4 from the target’s next saving throw.', sb: TCOE, bid: 'rb-5e14-tcoe' },
  { n: 'Frostbite', l: 0, sc: 'Evocation', ct: '1 Action', r: '60 ft', sv: 'CON', dmg: '1d6', dt: 'cold', d: 'Numbing frost imposes Disadvantage on target’s next weapon attack.', sb: EEPC, bid: 'rb-5e14-eepc' },

  // 1st Level
  { n: 'Magic Missile', l: 1, sc: 'Evocation', ct: '1 Action', r: '120 ft', dmg: '3d4+3', up: '1d4+1', st: 1, dt: 'force', d: 'Three unerring darts of magical force automatically strike chosen targets.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Shield', l: 1, sc: 'Abjuration', ct: '1 Reaction', r: 'Self', d: '+5 bonus to AC until the start of your next turn and blocks Magic Missile.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Guiding Bolt', l: 1, sc: 'Evocation', ct: '1 Action', r: '120 ft', sv: 'Attack', dmg: '4d6', up: '1d6', st: 1, dt: 'radiant', d: 'Flash of light deals 4d6 radiant and grants Advantage to the next attack against the target.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Healing Word', l: 1, sc: 'Evocation', ct: '1 Bonus Action', r: '60 ft', heal: '1d4', up: '1d4', st: 1, dt: 'healing', d: 'Restore 1d4 + Spell Mod HP at range as a Bonus Action.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Cure Wounds', l: 1, sc: 'Evocation', ct: '1 Action', r: 'Touch', heal: '1d8', up: '1d8', st: 1, dt: 'healing', d: 'Restore 1d8 + Spell Mod HP to a creature you touch.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Bless', l: 1, sc: 'Enchantment', ct: '1 Action', r: '30 ft', c: true, d: 'Up to three creatures add 1d4 to attack rolls and saving throws for 1 minute.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Bane', l: 1, sc: 'Enchantment', ct: '1 Action', r: '30 ft', sv: 'CHA', c: true, d: 'Up to three creatures subtract 1d4 from attack rolls and saving throws on failed CHA save.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Burning Hands', l: 1, sc: 'Evocation', ct: '1 Action', r: 'Self (15-ft cone)', at: 'cone', asz: 15, sv: 'DEX', dmg: '3d6', up: '1d6', st: 1, dt: 'fire', d: 'Thin sheet of flames scorches creatures in a 15-foot cone.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Thunderwave', l: 1, sc: 'Evocation', ct: '1 Action', r: 'Self (15-ft cube)', at: 'cube', asz: 15, sv: 'CON', dmg: '2d8', up: '1d8', st: 1, dt: 'thunder', d: 'Wave of thunderous force deals 2d8 thunder and pushes creatures 10 feet away.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Faerie Fire', l: 1, sc: 'Evocation', ct: '1 Action', r: '60 ft', at: 'cube', asz: 20, sv: 'DEX', c: true, d: 'Outlines targets in light; attacks against them have Advantage and invisibility fails.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Entangle', l: 1, sc: 'Conjuration', ct: '1 Action', r: '90 ft', at: 'cube', asz: 20, sv: 'STR', c: true, d: 'Grasping weeds create difficult terrain and Restrain creatures failing a STR save.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Find Familiar', l: 1, sc: 'Conjuration', ct: '1 Hour', r: '10 ft', rit: true, d: 'Summon a loyal fey, fiend, or celestial spirit taking an animal form.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Detect Magic', l: 1, sc: 'Divination', ct: '1 Action', r: 'Self (30-ft)', c: true, rit: true, d: 'Sense presence and school of magic within 30 feet.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Identify', l: 1, sc: 'Divination', ct: '1 Minute', r: 'Touch', rit: true, d: 'Learn properties, attunement, charges, and active spells on a magic item or creature.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Mage Armor', l: 1, sc: 'Abjuration', ct: '1 Action', r: 'Touch', d: 'Unarmored target’s base AC becomes 13 + DEX modifier for 8 hours.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Hex', l: 1, sc: 'Enchantment', ct: '1 Bonus Action', r: '90 ft', dmg: '1d6', dt: 'necrotic', c: true, d: 'Deal +1d6 necrotic on your hits and impose Disadvantage on one ability’s checks.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: "Hunter's Mark", l: 1, sc: 'Divination', ct: '1 Bonus Action', r: '90 ft', dmg: '1d6', dt: 'piercing', c: true, d: 'Deal +1d6 weapon damage to quarry and gain Advantage on Survival/Perception checks to track it.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Armor of Agathys', l: 1, sc: 'Abjuration', ct: '1 Action', r: 'Self', dmg: '5', up: '5', st: 1, dt: 'cold', d: 'Gain 5 temporary HP; melee attackers take 5 cold damage while temp HP remain.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Command', l: 1, sc: 'Enchantment', ct: '1 Action', r: '60 ft', sv: 'WIS', d: 'Speak a one-word command (Approach, Drop, Flee, Grovel, Halt) on failed WIS save.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Inflict Wounds', l: 1, sc: 'Necromancy', ct: '1 Action', r: 'Touch', sv: 'Attack', dmg: '3d10', up: '1d10', st: 1, dt: 'necrotic', d: 'Melee spell attack deals 3d10 necrotic damage (+1d10 per slot above 1st).', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Sleep', l: 1, sc: 'Enchantment', ct: '1 Action', r: '90 ft', at: 'sphere', asz: 20, dmg: '5d8', up: '2d8', st: 1, dt: 'sleep HP', d: 'Roll 5d8 HP; creatures in 20-ft radius fall Unconscious in ascending HP order.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Goodberry', l: 1, sc: 'Transmutation', ct: '1 Action', r: 'Touch', heal: '10', dt: 'healing', d: 'Conjure 10 berries restoring 1 HP each and providing a full day’s nourishment.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Absorb Elements', l: 1, sc: 'Abjuration', ct: '1 Reaction', r: 'Self', dmg: '1d6', up: '1d6', st: 1, dt: 'elemental', d: 'Gain resistance to triggering acid/cold/fire/lightning/thunder damage and add 1d6 to next melee hit.', sb: EEPC, bid: 'rb-5e14-eepc' },
  { n: 'Ice Knife', l: 1, sc: 'Conjuration', ct: '1 Action', r: '60 ft', at: 'sphere', asz: 5, sv: 'DEX', dmg: '1d10+2d6', up: '1d6', st: 1, dt: 'cold', d: 'Ranged spell attack deals 1d10 piercing then explodes for 2d6 cold (DEX save).', sb: EEPC, bid: 'rb-5e14-eepc' },
  { n: 'Zephyr Strike', l: 1, sc: 'Transmutation', ct: '1 Bonus Action', r: 'Self', dmg: '1d8', dt: 'force', c: true, d: 'Ignore opportunity attacks; once gain Advantage, +1d8 force damage, and +30 ft speed.', sb: XGTE, bid: 'rb-5e14-xgte' },
  { n: 'Silvery Barbs', l: 1, sc: 'Enchantment', ct: '1 Reaction', r: '60 ft', d: 'Force a creature within 60 ft to reroll a succeeded d20 roll and grant an ally Advantage.', sb: SCC, bid: 'rb-5e14-scc' },
  { n: 'Gift of Alacrity', l: 1, sc: 'Divination', ct: '1 Minute', r: 'Touch', d: 'Willing creature adds 1d8 to its Initiative rolls for 8 hours.', sb: EGTW, bid: 'rb-5e14-egtw' },
  { n: 'Frost Fingers', l: 1, sc: 'Evocation', ct: '1 Action', r: 'Self (15-ft cone)', at: 'cone', asz: 15, sv: 'CON', dmg: '2d8', up: '1d8', st: 1, dt: 'cold', d: 'Freezing cold erupts in a 15-foot cone and freezes nonmagical liquids.', sb: IDROTF, bid: 'rb-5e14-idrotf' },
  { n: "Jim's Magic Missile", l: 1, sc: 'Evocation', ct: '1 Action', r: '120 ft', sv: 'Attack', dmg: '6d4', up: '2d4', st: 1, dt: 'force', d: 'Three attack-roll force darts dealing 2d4 each (5d4 on crit; backfire on natural 1).', sb: AI14, bid: 'rb-5e14-ai' },

  // 2nd Level
  { n: 'Misty Step', l: 2, sc: 'Conjuration', ct: '1 Bonus Action', r: 'Self (30-ft)', d: 'Briefly surrounded by silvery mist, teleport up to 30 feet to an unoccupied space you can see.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Hold Person', l: 2, sc: 'Enchantment', ct: '1 Action', r: '60 ft', sv: 'WIS', c: true, d: 'Paralyze a humanoid on a failed WIS save (+1 target per slot above 2nd).', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Spiritual Weapon', l: 2, sc: 'Evocation', ct: '1 Bonus Action', r: '60 ft', sv: 'Attack', dmg: '1d8', up: '1d8', st: 2, dt: 'force', d: 'Floating spectral weapon strikes as a Bonus Action without requiring Concentration.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Web', l: 2, sc: 'Conjuration', ct: '1 Action', r: '60 ft', at: 'cube', asz: 20, sv: 'DEX', c: true, d: '20-foot cube of sticky webs Restrains creatures failing a DEX save.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Scorching Ray', l: 2, sc: 'Evocation', ct: '1 Action', r: '120 ft', sv: 'Attack', dmg: '6d6', up: '2d6', st: 1, dt: 'fire', d: 'Create three rays of fire (2d6 each; +1 ray per slot above 2nd).', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Shatter', l: 2, sc: 'Evocation', ct: '1 Action', r: '60 ft', at: 'sphere', asz: 10, sv: 'CON', dmg: '3d8', up: '1d8', st: 1, dt: 'thunder', d: 'Ringing noise deals 3d8 thunder in 10-ft radius (Disadvantage for inorganic creatures).', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Invisibility', l: 2, sc: 'Illusion', ct: '1 Action', r: 'Touch', c: true, d: 'Touched creature becomes Invisible for up to 1 hour until it attacks or casts a spell.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Mirror Image', l: 2, sc: 'Illusion', ct: '1 Action', r: 'Self', d: 'Create three illusory duplicates that deflect incoming attacks.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Pass without Trace', l: 2, sc: 'Abjuration', ct: '1 Action', r: 'Self (30-ft)', c: true, d: 'Allies within 30 feet gain +10 to Stealth checks and leave no tracks.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Spike Growth', l: 2, sc: 'Transmutation', ct: '1 Action', r: '150 ft', at: 'sphere', asz: 20, dmg: '2d4', dt: 'piercing', c: true, d: 'Camouflaged spikes deal 2d4 piercing per 5 feet moved through the 20-ft radius.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Heat Metal', l: 2, sc: 'Transmutation', ct: '1 Action', r: '60 ft', sv: 'CON', dmg: '2d8', up: '1d8', st: 1, dt: 'fire', c: true, d: 'Metal object glows red-hot, dealing 2d8 fire and forcing drop or Disadvantage.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Aid', l: 2, sc: 'Abjuration', ct: '1 Action', r: '30 ft', heal: '5', up: '5', st: 1, dt: 'healing', d: 'Up to three allies increase current and maximum HP by 5 (+5/slot) for 8 hours.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Lesser Restoration', l: 2, sc: 'Abjuration', ct: '1 Action', r: 'Touch', d: 'End one disease or Blinded, Deafened, Paralyzed, or Poisoned condition.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Moonbeam', l: 2, sc: 'Evocation', ct: '1 Action', r: '120 ft', at: 'sphere', asz: 5, sv: 'CON', dmg: '2d10', up: '1d10', st: 1, dt: 'radiant', c: true, d: 'Silvery beam deals 2d10 radiant and reverts shapechangers.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Shadow Blade', l: 2, sc: 'Illusion', ct: '1 Bonus Action', r: 'Self', dmg: '2d8', up: '1d8', st: 2, dt: 'psychic', c: true, d: 'Weave a finesse, light, thrown blade of gloom dealing 2d8 psychic with Advantage in dim light.', sb: XGTE, bid: 'rb-5e14-xgte' },
  { n: "Tasha's Mind Whip", l: 2, sc: 'Enchantment', ct: '1 Action', r: '90 ft', sv: 'INT', dmg: '3d6', dt: 'psychic', d: 'Target takes 3d6 psychic, loses reactions, and may only Move, Act, or Bonus Act.', sb: TCOE, bid: 'rb-5e14-tcoe' },
  { n: 'Vortex Warp', l: 2, sc: 'Conjuration', ct: '1 Action', r: '90 ft', sv: 'CON', d: 'Teleport a willing ally or unwilling foe (CON save) up to 90 feet to a visible surface.', sb: SCC, bid: 'rb-5e14-scc' },
  { n: "Rime's Binding Ice", l: 2, sc: 'Evocation', ct: '1 Action', r: 'Self (30-ft cone)', at: 'cone', asz: 30, sv: 'CON', dmg: '3d8', up: '1d8', st: 1, dt: 'cold', d: '30-ft cone deals 3d8 cold and encases targets in ice (Speed 0 until broken).', sb: FTOD, bid: 'rb-5e14-ftod' },
  { n: 'Spray of Cards', l: 2, sc: 'Conjuration', ct: '1 Action', r: 'Self (15-ft cone)', at: 'cone', asz: 15, sv: 'DEX', dmg: '2d10', up: '1d10', st: 1, dt: 'force', d: 'Spectral cards deal 2d10 force and Blind targets on failed DEX save.', sb: BMT, bid: 'rb-5e14-bmt' },

  // 3rd Level
  { n: 'Fireball', l: 3, sc: 'Evocation', ct: '1 Action', r: '150 ft', at: 'sphere', asz: 20, sv: 'DEX', dmg: '8d6', up: '1d6', st: 1, dt: 'fire', d: 'Bright streak blossoms into a 20-foot-radius explosion dealing 8d6 fire damage.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Counterspell', l: 3, sc: 'Abjuration', ct: '1 Reaction', r: '60 ft', d: 'Interrupt a creature casting a spell; automatically cancels 3rd-level or lower spells.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Dispel Magic', l: 3, sc: 'Abjuration', ct: '1 Action', r: '120 ft', d: 'End spells of 3rd level or lower on a target, or roll ability check vs higher-level spells.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Spirit Guardians', l: 3, sc: 'Conjuration', ct: '1 Action', r: 'Self (15-ft)', at: 'sphere', asz: 15, sv: 'WIS', dmg: '3d8', up: '1d8', st: 1, dt: 'radiant', c: true, d: 'Spectral spirits halve enemy Speed and deal 3d8 radiant/necrotic in 15-ft aura.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Haste', l: 3, sc: 'Transmutation', ct: '1 Action', r: '30 ft', c: true, d: 'Doubles target Speed, grants +2 AC, DEX save Advantage, and an extra limited action.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Fly', l: 3, sc: 'Transmutation', ct: '1 Action', r: 'Touch', c: true, d: 'Grant a willing creature a 60-foot flying speed for up to 10 minutes.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Revivify', l: 3, sc: 'Necromancy', ct: '1 Action', r: 'Touch', heal: '1', dt: 'healing', d: 'Return a creature that died within the last minute to life with 1 HP (300 gp diamond).', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Hypnotic Pattern', l: 3, sc: 'Illusion', ct: '1 Action', r: '120 ft', at: 'cube', asz: 30, sv: 'WIS', c: true, d: 'Twisting colors Charm and Incapacitate creatures failing a WIS save in a 30-ft cube.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Slow', l: 3, sc: 'Transmutation', ct: '1 Action', r: '120 ft', at: 'cube', asz: 40, sv: 'WIS', c: true, d: 'Up to 6 creatures suffer halved Speed, -2 AC/DEX saves, no reactions, and limited actions.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Lightning Bolt', l: 3, sc: 'Evocation', ct: '1 Action', r: 'Self (100-ft line)', at: 'line', asz: 100, sv: 'DEX', dmg: '8d6', up: '1d6', st: 1, dt: 'lightning', d: '100-foot-long, 5-foot-wide bolt of lightning deals 8d6 lightning damage.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: "Leomund's Tiny Hut", l: 3, sc: 'Evocation', ct: '1 Minute', r: 'Self (10-ft dome)', rit: true, d: 'Immobile 10-ft force dome shelters up to 9 creatures for 8 hours.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Mass Healing Word', l: 3, sc: 'Evocation', ct: '1 Bonus Action', r: '60 ft', heal: '1d4', up: '1d4', st: 1, dt: 'healing', d: 'Restore 1d4 + Spell Mod HP to up to six creatures as a Bonus Action.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Hunger of Hadar', l: 3, sc: 'Conjuration', ct: '1 Action', r: '150 ft', at: 'sphere', asz: 20, sv: 'DEX', dmg: '2d6', dt: 'cold', c: true, d: 'Pitch-black void deals 2d6 cold on start and 2d6 acid on end of turns.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Summon Fey', l: 3, sc: 'Conjuration', ct: '1 Action', r: '90 ft', c: true, d: 'Call forth a Fuming, Mirthful, or Tricksy Fey Spirit scaling with spell slot level.', sb: TCOE, bid: 'rb-5e14-tcoe' },
  { n: "Ashardalon's Stride", l: 3, sc: 'Transmutation', ct: '1 Bonus Action', r: 'Self', dmg: '1d6', up: '1d6', st: 1, dt: 'fire', c: true, d: '+20 ft Speed, no opportunity attacks, and burn nearby foes for 1d6 fire automatically.', sb: FTOD, bid: 'rb-5e14-ftod' },

  // 4th Level
  { n: 'Polymorph', l: 4, sc: 'Transmutation', ct: '1 Action', r: '60 ft', sv: 'WIS', c: true, d: 'Transform a creature into a Beast of CR <= target’s level/CR (e.g., Giant Ape, T-Rex).', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Dimension Door', l: 4, sc: 'Conjuration', ct: '1 Action', r: '500 ft', d: 'Teleport yourself and one willing creature up to 500 feet without needing line of sight.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Greater Invisibility', l: 4, sc: 'Illusion', ct: '1 Action', r: 'Touch', c: true, d: 'Target stays Invisible for 1 minute even while attacking or casting spells.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Banishment', l: 4, sc: 'Abjuration', ct: '1 Action', r: '60 ft', sv: 'CHA', c: true, d: 'Send a creature to a harmless demiplane or permanently back to its native plane.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Wall of Fire', l: 4, sc: 'Evocation', ct: '1 Action', r: '120 ft', at: 'line', asz: 60, sv: 'DEX', dmg: '5d8', up: '1d8', st: 1, dt: 'fire', c: true, d: 'Opaque wall of roaring flame deals 5d8 fire to nearby creatures.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Death Ward', l: 4, sc: 'Abjuration', ct: '1 Action', r: 'Touch', d: 'For 8 hours, the first time target drops to 0 HP it instead drops to 1 HP.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Blight', l: 4, sc: 'Necromancy', ct: '1 Action', r: '30 ft', sv: 'CON', dmg: '8d8', up: '1d8', st: 1, dt: 'necrotic', d: 'Drain moisture and vitality for 8d8 necrotic (max damage against plants).', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Sickening Radiance', l: 4, sc: 'Evocation', ct: '1 Action', r: '120 ft', at: 'sphere', asz: 30, sv: 'CON', dmg: '4d10', dt: 'radiant', c: true, d: '30-ft aura deals 4d10 radiant and inflicts 1 level of Exhaustion on failed CON saves.', sb: XGTE, bid: 'rb-5e14-xgte' },
  { n: 'Find Greater Steed', l: 4, sc: 'Conjuration', ct: '10 Minutes', r: '30 ft', d: 'Summon a loyal Griffon, Pegasus, Peryton, Dire Wolf, Rhinoceros, or Saber-Toothed Tiger.', sb: XGTE, bid: 'rb-5e14-xgte' },
  { n: "Raulothim's Psychic Lance", l: 4, sc: 'Enchantment', ct: '1 Action', r: '120 ft', sv: 'INT', dmg: '7d6', up: '1d6', st: 1, dt: 'psychic', d: 'Shimmering lance deals 7d6 psychic and Incapacitates target until your next turn.', sb: FTOD, bid: 'rb-5e14-ftod' },
  { n: 'Summon Aberration', l: 4, sc: 'Conjuration', ct: '1 Action', r: '90 ft', c: true, d: 'Call forth a Beholderkin, Slaad, or Star Spawn spirit.', sb: TCOE, bid: 'rb-5e14-tcoe' },

  // 5th Level
  { n: 'Wall of Force', l: 5, sc: 'Evocation', ct: '1 Action', r: '120 ft', at: 'sphere', asz: 10, c: true, d: 'Invisible, indestructible force panels or 10-ft dome trapping foes without a save.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Cone of Cold', l: 5, sc: 'Evocation', ct: '1 Action', r: 'Self (60-ft cone)', at: 'cone', asz: 60, sv: 'CON', dmg: '8d8', up: '1d8', st: 1, dt: 'cold', d: 'Blast of freezing air deals 8d8 cold in a 60-foot cone.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Animate Objects', l: 5, sc: 'Transmutation', ct: '1 Action', r: '120 ft', c: true, d: 'Bring up to 10 Tiny objects to life to attack on your Bonus Action.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Greater Restoration', l: 5, sc: 'Abjuration', ct: '1 Action', r: 'Touch', d: 'Remove Exhaustion, Charmed, Petrified, Curses, or ability/HP max reductions (100 gp).', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Mass Cure Wounds', l: 5, sc: 'Evocation', ct: '1 Action', r: '60 ft', at: 'sphere', asz: 30, heal: '3d8', up: '1d8', st: 1, dt: 'healing', d: 'Restore 3d8 + Spell Mod HP to up to six creatures in a 30-ft sphere.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Hold Monster', l: 5, sc: 'Enchantment', ct: '1 Action', r: '90 ft', sv: 'WIS', c: true, d: 'Paralyze any creature type on a failed WIS save.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Destructive Wave', l: 5, sc: 'Evocation', ct: '1 Action', r: 'Self (30-ft)', at: 'sphere', asz: 30, sv: 'CON', dmg: '10d6', dt: 'thunder/radiant', d: 'Enemies within 30 ft take 5d6 thunder + 5d6 radiant/necrotic and fall Prone.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Raise Dead', l: 5, sc: 'Necromancy', ct: '1 Hour', r: 'Touch', d: 'Restore a creature dead no longer than 10 days to life (500 gp diamond).', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Synaptic Static', l: 5, sc: 'Enchantment', ct: '1 Action', r: '120 ft', at: 'sphere', asz: 20, sv: 'INT', dmg: '8d6', dt: 'psychic', d: '8d6 psychic burst muddles thoughts (-1d6 to attacks, checks, and concentration saves).', sb: XGTE, bid: 'rb-5e14-xgte' },
  { n: 'Steel Wind Strike', l: 5, sc: 'Conjuration', ct: '1 Action', r: '30 ft', sv: 'Attack', dmg: '6d10', dt: 'force', d: 'Make melee spell attacks against up to five creatures for 6d10 force each and teleport.', sb: XGTE, bid: 'rb-5e14-xgte' },
  { n: 'Summon Draconic Spirit', l: 5, sc: 'Conjuration', ct: '1 Action', r: '60 ft', c: true, d: 'Summon a Large Chromatic, Metallic, or Gem dragon spirit granting shared resistance.', sb: FTOD, bid: 'rb-5e14-ftod' },

  // 6th–9th Level
  { n: 'Disintegrate', l: 6, sc: 'Transmutation', ct: '1 Action', r: '60 ft', sv: 'DEX', dmg: '10d6+40', up: '3d6', st: 1, dt: 'force', d: 'Thin green ray deals 10d6+40 force; turns target to dust at 0 HP and destroys Force walls.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Chain Lightning', l: 6, sc: 'Evocation', ct: '1 Action', r: '150 ft', sv: 'DEX', dmg: '10d8', dt: 'lightning', d: 'Arcs to primary target and up to 3 secondary targets within 30 ft for 10d8 lightning.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Heal', l: 6, sc: 'Evocation', ct: '1 Action', r: '60 ft', heal: '70', up: '10', st: 1, dt: 'healing', d: 'Surge of positive energy restores 70 HP and ends blindness, deafness, and diseases.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Globe of Invulnerability', l: 6, sc: 'Abjuration', ct: '1 Action', r: 'Self (10-ft)', c: true, d: '10-ft barrier blocks all spells of 5th level or lower from outside.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: "Heroes' Feast", l: 6, sc: 'Conjuration', ct: '10 Minutes', r: '30 ft', d: '12 creatures gain poison/frightened immunity, WIS save Advantage, and +2d10 max HP for 24h.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Forcecage', l: 7, sc: 'Evocation', ct: '1 Action', r: '100 ft', at: 'cube', asz: 20, d: 'Immobile invisible prison or cage of magical force lasting 1 hour without Concentration.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Teleport', l: 7, sc: 'Conjuration', ct: '1 Action', r: '10 ft', d: 'Instantly transport yourself and up to eight willing creatures anywhere on the same plane.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Plane Shift', l: 7, sc: 'Conjuration', ct: '1 Action', r: 'Touch', sv: 'CHA', d: 'Transport up to 8 willing creatures to another plane or banish an unwilling foe.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Simulacrum', l: 7, sc: 'Illusion', ct: '12 Hours', r: 'Touch', d: 'Shape an illusory snow duplicate with half HP and all statistics of a beast or humanoid.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Crown of Stars', l: 7, sc: 'Evocation', ct: '1 Action', r: 'Self', sv: 'Attack', dmg: '4d12', dt: 'radiant', d: 'Seven star-like motes orbit you; fling one as a Bonus Action for 4d12 radiant.', sb: XGTE, bid: 'rb-5e14-xgte' },
  { n: 'Maze', l: 8, sc: 'Conjuration', ct: '1 Action', r: '60 ft', c: true, d: 'Banish a creature into a labyrinthine demiplane with no initial saving throw (DC 20 INT check).', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Mind Blank', l: 8, sc: 'Abjuration', ct: '1 Action', r: 'Touch', d: 'For 24 hours, immune to psychic damage, mind reading, divination, and Charmed.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Sunburst', l: 8, sc: 'Evocation', ct: '1 Action', r: '150 ft', at: 'sphere', asz: 60, sv: 'CON', dmg: '12d6', dt: 'radiant', d: '60-ft sunlight burst deals 12d6 radiant, Blinds targets, and dispels magical darkness.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Holy Aura', l: 8, sc: 'Abjuration', ct: '1 Action', r: 'Self (30-ft)', c: true, d: 'Allies within 30 ft gain Advantage on all saves and impose Disadvantage on enemy attacks.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Dark Star', l: 8, sc: 'Evocation', ct: '1 Action', r: '150 ft', at: 'sphere', asz: 40, sv: 'CON', dmg: '8d10', dt: 'force', c: true, d: 'Crushing 40-ft sphere of gravity, silence, and darkness dealing 8d10 force.', sb: EGTW, bid: 'rb-5e14-egtw' },
  { n: 'Wish', l: 9, sc: 'Conjuration', ct: '1 Action', r: 'Self', d: 'Mightiest mortal spell: duplicate any 8th-level or lower spell instantaneously or reshape reality.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Meteor Swarm', l: 9, sc: 'Evocation', ct: '1 Action', r: '1 Mile', at: 'sphere', asz: 40, sv: 'DEX', dmg: '40d6', dt: 'fire/bludgeoning', d: 'Four 40-foot-radius meteor impacts deal 20d6 fire + 20d6 bludgeoning damage.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'True Polymorph', l: 9, sc: 'Transmutation', ct: '1 Action', r: '30 ft', sv: 'WIS', c: true, d: 'Transform creature into any creature of CR <= level, or permanently if concentrated 1 hour.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Foresight', l: 9, sc: 'Divination', ct: '1 Minute', r: 'Touch', d: 'For 8 hours, cannot be surprised; Advantage on all attacks, checks, and saves; foes have Disadvantage.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Mass Heal', l: 9, sc: 'Evocation', ct: '1 Action', r: '60 ft', heal: '700', dt: 'healing', d: 'Restore up to 700 Hit Points divided as you choose among creatures within 60 feet.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Power Word Kill', l: 9, sc: 'Enchantment', ct: '1 Action', r: '60 ft', d: 'Utter a word of power that instantly slays a creature with 100 or fewer current HP.', sb: PHB14, bid: 'rb-5e14-phb' },
  { n: 'Psychic Scream', l: 9, sc: 'Enchantment', ct: '1 Action', r: '90 ft', sv: 'INT', dmg: '14d6', dt: 'psychic', d: 'Up to 10 creatures take 14d6 psychic and are Stunned on a failed INT save.', sb: XGTE, bid: 'rb-5e14-xgte' },
  { n: 'Blade of Disaster', l: 9, sc: 'Conjuration', ct: '1 Bonus Action', r: '60 ft', sv: 'Attack', dmg: '4d12', dt: 'force', c: true, d: 'Planar rift blade makes two Bonus Action attacks (18–20 crit deals 12d12 force).', sb: TCOE, bid: 'rb-5e14-tcoe' },
]);

// ============================================================================
// D&D 5.5 (2024) — Complete Revised 2024 & 2025 Official Spell Catalog
// ============================================================================
const SPELLS_5E_2024 = mapSpells('5e-2024', [
  // Cantrips (0)
  { n: 'Fire Bolt', l: 0, sc: 'Evocation', ct: '1 Action', r: '120 ft', sv: 'Attack', dmg: '1d10', dt: 'fire', d: 'Hurl a mote of fire at a target within 120 ft; scales at levels 5, 11, and 17.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'True Strike (2024)', l: 0, sc: 'Divination', ct: '1 Action', r: 'Self', sv: 'Attack', dmg: '1d8', dt: 'radiant', d: 'Make one weapon attack using your spellcasting ability modifier; deals radiant damage (+1d6 at 5/11/17).', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Starry Wisp', l: 0, sc: 'Evocation', ct: '1 Action', r: '60 ft', sv: 'Attack', dmg: '1d8', dt: 'radiant', d: '2024 Cantrip: Deals 1d8 radiant and prevents target from benefiting from Invisible.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Sorcerous Burst', l: 0, sc: 'Evocation', ct: '1 Action', r: '120 ft', sv: 'Attack', dmg: '1d8', dt: 'elemental', d: '2024 Sorcerer Cantrip: Choose damage type; rolling an 8 explodes for extra d8s (up to mod).', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Elementalism', l: 0, sc: 'Transmutation', ct: '1 Action', r: '30 ft', d: '2024 Cantrip: Command minor Beckon Air, Earth, Fire, Water, or Sculpt Element effects.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Eldritch Blast', l: 0, sc: 'Evocation', ct: '1 Action', r: '120 ft', sv: 'Attack', dmg: '1d10', dt: 'force', d: 'Crackling force beam gaining additional beams at levels 5, 11, and 17.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Guidance', l: 0, sc: 'Divination', ct: '1 Action', r: 'Touch', c: true, d: '2024 Revised: Choose a skill; target adds 1d4 to checks with that skill for 1 minute.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Sacred Flame', l: 0, sc: 'Evocation', ct: '1 Action', r: '60 ft', sv: 'DEX', dmg: '1d8', dt: 'radiant', d: 'Radiant flame ignores half and three-quarters cover.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Toll the Dead', l: 0, sc: 'Necromancy', ct: '1 Action', r: '60 ft', sv: 'WIS', dmg: '1d12', dt: 'necrotic', d: 'Deals 1d8 necrotic, or 1d12 if target is missing any HP.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Mind Sliver', l: 0, sc: 'Enchantment', ct: '1 Action', r: '60 ft', sv: 'INT', dmg: '1d6', dt: 'psychic', d: 'Deals 1d6 psychic and imposes -1d4 on the target’s next saving throw.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Vicious Mockery', l: 0, sc: 'Enchantment', ct: '1 Action', r: '60 ft', sv: 'WIS', dmg: '1d6', dt: 'psychic', d: '2024 Buffed: Deals 1d6 psychic (up from 1d4) and imposes Disadvantage on next attack.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Shillelagh', l: 0, sc: 'Transmutation', ct: '1 Bonus Action', r: 'Self', d: '2024 Scaling: Weapon uses spellcasting mod and scales 1d8 -> 1d10 -> 1d12 -> 2d6 force.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Mage Hand', l: 0, sc: 'Conjuration', ct: '1 Action', r: '30 ft', d: 'Spectral hand manipulates objects up to 10 lbs within 30 feet.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Ray of Frost', l: 0, sc: 'Evocation', ct: '1 Action', r: '60 ft', sv: 'Attack', dmg: '1d8', dt: 'cold', d: 'Frigid beam reduces target Speed by 10 feet until your next turn.', sb: PHB24, bid: 'rb-55e-phb24' },

  // 1st Level
  { n: 'Bless', l: 1, sc: 'Enchantment', ct: '1 Action', r: '30 ft', c: true, d: 'Up to 3 creatures add 1d4 to attacks and saving throws.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Searing Smite (2024)', l: 1, sc: 'Evocation', ct: 'Bonus Action', r: 'Self', sv: 'CON', dmg: '1d6', up: '1d6', st: 1, dt: 'fire', d: 'Bonus action after hitting; deals 1d6 fire now and ongoing fire each turn without Concentration.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Divine Smite (2024)', l: 1, sc: 'Evocation', ct: 'Bonus Action', r: 'Self', dmg: '2d8', up: '1d8', st: 1, dt: 'radiant', d: 'Bonus action upon melee hit for +2d8 radiant (+1d8 vs Undead/Fiends).', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Chromatic Orb (2024)', l: 1, sc: 'Evocation', ct: '1 Action', r: '90 ft', sv: 'Attack', dmg: '3d8', up: '1d8', st: 1, dt: 'elemental', d: 'Leaps to another target within 30 ft whenever two damage dice roll the same number.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Cure Wounds (2024)', l: 1, sc: 'Abjuration', ct: '1 Action', r: 'Touch', heal: '2d8', up: '2d8', st: 1, dt: 'healing', d: 'Updated 2024 healing restoring 2d8 + Spell Mod HP (+2d8 per higher slot).', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Healing Word (2024)', l: 1, sc: 'Abjuration', ct: '1 Bonus Action', r: '60 ft', heal: '2d4', up: '2d4', st: 1, dt: 'healing', d: 'Updated 2024 healing restoring 2d4 + Spell Mod HP as a Bonus Action.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Shield', l: 1, sc: 'Abjuration', ct: '1 Reaction', r: 'Self', d: '+5 AC until the start of your next turn and blocks Magic Missile.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Magic Missile', l: 1, sc: 'Evocation', ct: '1 Action', r: '120 ft', dmg: '3d4+3', up: '1d4+1', st: 1, dt: 'force', d: 'Three unerring force darts strike automatically.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Witch Bolt (2024)', l: 1, sc: 'Evocation', ct: '1 Action', r: '60 ft', sv: 'Attack', dmg: '2d12', up: '1d12', st: 1, dt: 'lightning', c: true, d: '2024 Buffed: Deals 2d12 lightning on hit and 1d12 automatically as a Bonus Action each turn.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Guiding Bolt', l: 1, sc: 'Evocation', ct: '1 Action', r: '120 ft', sv: 'Attack', dmg: '4d6', up: '1d6', st: 1, dt: 'radiant', d: '4d6 radiant and grants Advantage on the next attack roll against the target.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Sleep (2024)', l: 1, sc: 'Enchantment', ct: '1 Action', r: '60 ft', at: 'sphere', asz: 5, sv: 'WIS', c: true, d: '2024 Revised: WIS save or Incapacitated, then Unconscious on a second failed save.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Find Familiar', l: 1, sc: 'Conjuration', ct: '1 Hour', r: '10 ft', rit: true, d: 'Summon any CR 0 Beast spirit as your telepathic companion.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: "Hunter's Mark", l: 1, sc: 'Divination', ct: '1 Bonus Action', r: '90 ft', dmg: '1d6', dt: 'force', c: true, d: '2024 Ranger Core: Deals +1d6 Force damage on hits and Advantage on Perception/Survival.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Hex', l: 1, sc: 'Enchantment', ct: '1 Bonus Action', r: '90 ft', dmg: '1d6', dt: 'necrotic', c: true, d: '+1d6 necrotic damage on hits and Disadvantage on chosen ability checks.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Armor of Agathys', l: 1, sc: 'Abjuration', ct: '1 Bonus Action', r: 'Self', dmg: '5', up: '5', st: 1, dt: 'cold', d: '2024 Buffed: Bonus Action; lasts as long as you have ANY temporary HP.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Thunderwave', l: 1, sc: 'Evocation', ct: '1 Action', r: 'Self (15-ft cube)', at: 'cube', asz: 15, sv: 'CON', dmg: '2d8', up: '1d8', st: 1, dt: 'thunder', d: 'Deals 2d8 thunder and pushes creatures 10 feet away.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Command', l: 1, sc: 'Enchantment', ct: '1 Action', r: '60 ft', sv: 'WIS', d: 'Issue Approach, Drop, Flee, Grovel, or Halt without language restrictions.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Spellfire Flare', l: 1, sc: 'Evocation', ct: '1 Action', r: '60 ft', sv: 'Attack', dmg: '2d10', up: '1d10', st: 1, dt: 'radiant', d: 'Realms Spellfire blast deals radiant damage and ignores Half Cover.', sb: FRHOF, bid: 'rb-55e-frhof' },

  // 2nd Level
  { n: 'Misty Step', l: 2, sc: 'Conjuration', ct: '1 Bonus Action', r: 'Self (30-ft)', d: 'Teleport up to 30 feet to an unoccupied space you can see.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Hold Person', l: 2, sc: 'Enchantment', ct: '1 Action', r: '60 ft', sv: 'WIS', c: true, d: 'Paralyze a humanoid on a failed WIS save.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Shining Smite', l: 2, sc: 'Transmutation', ct: '1 Bonus Action', r: 'Self', dmg: '2d6', up: '1d6', st: 1, dt: 'radiant', c: true, d: '2024 Paladin Smite: +2d6 radiant, sheds light, grants Advantage on all attacks vs target.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Prayer of Healing (2024)', l: 2, sc: 'Abjuration', ct: '10 Minutes', r: '30 ft', heal: '2d8', up: '1d8', st: 1, dt: 'healing', d: '2024 Revised: Up to 5 creatures gain the benefits of a Short Rest plus 2d8 healing.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Spiritual Weapon (2024)', l: 2, sc: 'Evocation', ct: '1 Bonus Action', r: '60 ft', sv: 'Attack', dmg: '1d8', up: '1d8', st: 1, dt: 'force', c: true, d: '2024 Revised: Scales +1d8 per slot level (now requires Concentration).', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Web', l: 2, sc: 'Conjuration', ct: '1 Action', r: '60 ft', at: 'cube', asz: 20, sv: 'DEX', c: true, d: '20-ft cube of webs Restrains creatures on failed DEX save.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Mirror Image', l: 2, sc: 'Illusion', ct: '1 Action', r: 'Self', d: '2024 Revised: Duplicates intercept hits on a 3+ on a d6 before damage is dealt.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Pass without Trace', l: 2, sc: 'Abjuration', ct: '1 Action', r: 'Self (30-ft)', c: true, d: 'Allies within 30 ft gain +10 Stealth.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Spike Growth', l: 2, sc: 'Transmutation', ct: '1 Action', r: '150 ft', at: 'sphere', asz: 20, dmg: '2d4', dt: 'piercing', c: true, d: '20-ft radius deals 2d4 piercing for every 5 feet traversed.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Scorching Ray', l: 2, sc: 'Evocation', ct: '1 Action', r: '120 ft', sv: 'Attack', dmg: '6d6', up: '2d6', st: 1, dt: 'fire', d: 'Three fire rays dealing 2d6 each.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Invisibility', l: 2, sc: 'Illusion', ct: '1 Action', r: 'Touch', c: true, d: 'Target gains the Invisible condition (Advantage on Initiative & attacks).', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Aid', l: 2, sc: 'Abjuration', ct: '1 Action', r: '30 ft', heal: '5', up: '5', st: 1, dt: 'healing', d: 'Increase max and current HP of up to 3 allies by 5 for 8 hours.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Lesser Restoration', l: 2, sc: 'Abjuration', ct: '1 Bonus Action', r: 'Touch', d: '2024 Buffed: Bonus Action to end Blinded, Deafened, Paralyzed, or Poisoned.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Silvery Barbs (Compat)', l: 1, sc: 'Enchantment', ct: '1 Reaction', r: '60 ft', d: 'Legacy 5e Compat: Force reroll of a succeeded d20 roll and grant an ally Advantage.', sb: COMPAT24, bid: 'rb-55e-compat' },

  // 3rd Level
  { n: 'Fireball', l: 3, sc: 'Evocation', ct: '1 Action', r: '150 ft', at: 'sphere', asz: 20, sv: 'DEX', dmg: '8d6', up: '1d6', st: 1, dt: 'fire', d: '20-foot-radius fiery explosion dealing 8d6 fire damage.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Counterspell (2024)', l: 3, sc: 'Abjuration', ct: '1 Reaction', r: '60 ft', sv: 'CON', d: '2024 Revised: Target makes a CON save; on failure the spell dissipates without expending its slot.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Spirit Guardians', l: 3, sc: 'Conjuration', ct: '1 Action', r: 'Self (15-ft)', at: 'sphere', asz: 15, sv: 'WIS', dmg: '3d8', up: '1d8', st: 1, dt: 'radiant', c: true, d: '15-ft Emanation halves enemy Speed and deals 3d8 radiant/necrotic.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Dispel Magic', l: 3, sc: 'Abjuration', ct: '1 Action', r: '120 ft', d: 'End magical effects on a creature, object, or area.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Haste', l: 3, sc: 'Transmutation', ct: '1 Action', r: '30 ft', c: true, d: 'Doubles Speed, +2 AC, DEX save Advantage, and extra Haste action.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Fly', l: 3, sc: 'Transmutation', ct: '1 Action', r: 'Touch', c: true, d: 'Grants 60-ft Fly Speed for 10 minutes.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Revivify', l: 3, sc: 'Necromancy', ct: '1 Action', r: 'Touch', heal: '1', dt: 'healing', d: 'Return a creature dead within 1 minute to life with 1 HP.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Hypnotic Pattern', l: 3, sc: 'Illusion', ct: '1 Action', r: '120 ft', at: 'cube', asz: 30, sv: 'WIS', c: true, d: 'Charm and Incapacitate creatures failing a WIS save in a 30-ft cube.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Conjure Animals (2024)', l: 3, sc: 'Conjuration', ct: '1 Action', r: '60 ft', sv: 'DEX', dmg: '3d10', up: '1d10', st: 1, dt: 'slashing', c: true, d: '2024 Redesign: Spectral pack moves 30 ft and slashes nearby foes for 3d10 slashing.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Lightning Bolt', l: 3, sc: 'Evocation', ct: '1 Action', r: 'Self (100-ft line)', at: 'line', asz: 100, sv: 'DEX', dmg: '8d6', up: '1d6', st: 1, dt: 'lightning', d: '100-ft line deals 8d6 lightning.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Slow', l: 3, sc: 'Transmutation', ct: '1 Action', r: '120 ft', at: 'cube', asz: 40, sv: 'WIS', c: true, d: 'Up to 6 creatures lose reactions, suffer -2 AC, and halve Speed.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Homunculus Servant (2024)', l: 2, sc: 'Conjuration', ct: '1 Hour', r: '10 ft', d: 'Artificer construct ally that acts on your Bonus Action and delivers touch spells.', sb: EFOTA, bid: 'rb-55e-efota' },

  // 4th–5th Level
  { n: 'Conjure Minor Elementals (2024)', l: 4, sc: 'Conjuration', ct: '1 Action', r: 'Self (15-ft)', dmg: '2d8', up: '2d8', st: 1, dt: 'elemental', c: true, d: '2024 Redesign: 15-ft Emanation adds +2d8 elemental damage to all your attacks within range.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Fount of Moonlight', l: 4, sc: 'Evocation', ct: '1 Action', r: 'Self', dmg: '2d6', dt: 'radiant', c: true, d: '2024 New Spell: Radiant resistance, +2d6 radiant on melee hits, and Reaction to Blind attackers.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Polymorph', l: 4, sc: 'Transmutation', ct: '1 Action', r: '60 ft', sv: 'WIS', c: true, d: '2024 Revised: Transform into a Beast granting Temporary HP equal to the Beast’s HP.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Dimension Door', l: 4, sc: 'Conjuration', ct: '1 Action', r: '500 ft', d: 'Teleport yourself and one willing ally up to 500 feet.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Banishment', l: 4, sc: 'Abjuration', ct: '1 Action', r: '30 ft', sv: 'CHA', c: true, d: 'Banish a creature to a harmless demiplane or its native plane.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Wall of Fire', l: 4, sc: 'Evocation', ct: '1 Action', r: '120 ft', at: 'line', asz: 60, sv: 'DEX', dmg: '5d8', up: '1d8', st: 1, dt: 'fire', c: true, d: 'Blazing wall deals 5d8 fire damage.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Greater Invisibility', l: 4, sc: 'Illusion', ct: '1 Action', r: 'Touch', c: true, d: 'Remain Invisible even while attacking or casting.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Death Ward', l: 4, sc: 'Abjuration', ct: '1 Action', r: 'Touch', d: 'Prevents dropping to 0 HP once within 8 hours.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Wall of Force', l: 5, sc: 'Evocation', ct: '1 Action', r: '120 ft', at: 'sphere', asz: 10, c: true, d: 'Invisible indestructible barrier or hemisphere of force.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: "Jallarzi's Storm of Radiance", l: 5, sc: 'Evocation', ct: '1 Action', r: '120 ft', at: 'sphere', asz: 10, sv: 'CON', dmg: '4d10', up: '2d10', st: 1, dt: 'radiant/thunder', c: true, d: '2024 New Spell: Blinds, Deafens, prevents Verbal casting, and deals 2d10 radiant + 2d10 thunder.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: "Yolande's Regal Presence", l: 5, sc: 'Enchantment', ct: '1 Action', r: 'Self (10-ft)', sv: 'WIS', dmg: '4d6', dt: 'psychic', c: true, d: '2024 New Spell: 10-ft Emanation deals 4d6 psychic and knocks enemies Prone.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Cone of Cold', l: 5, sc: 'Evocation', ct: '1 Action', r: 'Self (60-ft cone)', at: 'cone', asz: 60, sv: 'CON', dmg: '8d8', up: '1d8', st: 1, dt: 'cold', d: '60-ft cone of freezing air deals 8d8 cold.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Synaptic Static', l: 5, sc: 'Enchantment', ct: '1 Action', r: '120 ft', at: 'sphere', asz: 20, sv: 'INT', dmg: '8d6', dt: 'psychic', d: '8d6 psychic burst muddles attacks and checks (-1d6).', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Steel Wind Strike', l: 5, sc: 'Conjuration', ct: '1 Action', r: '30 ft', sv: 'Attack', dmg: '6d10', dt: 'force', d: 'Strike up to 5 targets for 6d10 force each and teleport.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Mass Cure Wounds (2024)', l: 5, sc: 'Abjuration', ct: '1 Action', r: '60 ft', at: 'sphere', asz: 30, heal: '5d8', up: '1d8', st: 1, dt: 'healing', d: '2024 Buffed: Restores 5d8 + Spell Mod HP to up to six creatures.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Greater Restoration', l: 5, sc: 'Abjuration', ct: '1 Action', r: 'Touch', d: 'Removes Exhaustion, Curses, Petrified, and Charmed.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Hold Monster', l: 5, sc: 'Enchantment', ct: '1 Action', r: '90 ft', sv: 'WIS', c: true, d: 'Paralyze any creature on a failed WIS save.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Destructive Wave', l: 5, sc: 'Evocation', ct: '1 Action', r: 'Self (30-ft)', at: 'sphere', asz: 30, sv: 'CON', dmg: '10d6', dt: 'thunder/radiant', d: 'Deals 5d6 thunder + 5d6 radiant/necrotic and knocks Prone.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Songal’s Elemental Suffusion', l: 5, sc: 'Transmutation', ct: '1 Action', r: 'Self', dmg: '4d6', dt: 'elemental', c: true, d: 'Realms Circle/Elemental spell granting Fly Speed, elemental resistance, and AoE pulse.', sb: FRHOF, bid: 'rb-55e-frhof' },

  // 6th–9th Level
  { n: "Tasha's Bubbling Cauldron", l: 6, sc: 'Conjuration', ct: '1 Action', r: '5 ft', d: '2024 New Spell: Conjures a cauldron holding Common/Uncommon potions equal to spellcasting mod.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Disintegrate', l: 6, sc: 'Transmutation', ct: '1 Action', r: '60 ft', sv: 'DEX', dmg: '10d6+40', up: '3d6', st: 1, dt: 'force', d: 'Deals 10d6+40 force damage and shatters force barriers.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Chain Lightning', l: 6, sc: 'Evocation', ct: '1 Action', r: '150 ft', sv: 'DEX', dmg: '10d8', dt: 'lightning', d: '10d8 lightning arcs to up to 4 total targets.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Heal', l: 6, sc: 'Abjuration', ct: '1 Action', r: '60 ft', heal: '70', up: '10', st: 1, dt: 'healing', d: 'Restores 70 HP and cures Blinded, Deafened, and Poisoned.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Forcecage (2024)', l: 7, sc: 'Evocation', ct: '1 Action', r: '100 ft', at: 'cube', asz: 20, c: true, d: '2024 Revised: Now requires Concentration and consumes 1,500 gp ruby dust.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Teleport', l: 7, sc: 'Conjuration', ct: '1 Action', r: '10 ft', d: 'Instant travel across the same plane for up to 8 willing allies.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Plane Shift', l: 7, sc: 'Conjuration', ct: '1 Action', r: 'Touch', sv: 'CHA', d: 'Planar travel or banishment.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Simulacrum', l: 7, sc: 'Illusion', ct: '12 Hours', r: 'Touch', d: 'Create a snow-and-ice duplicate (2024: duplicate cannot cast Simulacrum).', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Befuddlement', l: 8, sc: 'Enchantment', ct: '1 Action', r: '150 ft', sv: 'INT', dmg: '10d12', dt: 'psychic', d: '2024 Revision of Feeblemind: 10d12 psychic and target cannot cast spells or take Magic actions.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Maze', l: 8, sc: 'Conjuration', ct: '1 Action', r: '60 ft', c: true, d: 'Banish target into a labyrinthine demiplane with no initial save.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Mind Blank', l: 8, sc: 'Abjuration', ct: '1 Action', r: 'Touch', d: '24-hour immunity to psychic damage, Charmed, and divination.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Sunburst', l: 8, sc: 'Evocation', ct: '1 Action', r: '150 ft', at: 'sphere', asz: 60, sv: 'CON', dmg: '12d6', dt: 'radiant', d: '60-ft radiant explosion dealing 12d6 radiant and Blinding foes.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Wish', l: 9, sc: 'Conjuration', ct: '1 Action', r: 'Self', d: 'Duplicate any 8th-level or lower spell or rewrite reality.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Meteor Swarm', l: 9, sc: 'Evocation', ct: '1 Action', r: '1 Mile', at: 'sphere', asz: 40, sv: 'DEX', dmg: '40d6', dt: 'fire/bludgeoning', d: 'Four 40-ft spheres deal 20d6 fire + 20d6 bludgeoning.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Mass Heal', l: 9, sc: 'Abjuration', ct: '1 Action', r: '60 ft', heal: '700', dt: 'healing', d: 'Distribute 700 HP of healing among creatures within 60 feet.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Foresight', l: 9, sc: 'Divination', ct: '1 Minute', r: 'Touch', d: '8 hours of Advantage on all d20 Tests and enemy attack Disadvantage.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'Power Word Kill', l: 9, sc: 'Enchantment', ct: '1 Action', r: '60 ft', dmg: '12d12', dt: 'psychic', d: '2024 Buffed: Kills target at <= 100 HP, or deals 12d12 psychic damage otherwise.', sb: PHB24, bid: 'rb-55e-phb24' },
  { n: 'True Polymorph', l: 9, sc: 'Transmutation', ct: '1 Action', r: '30 ft', sv: 'WIS', c: true, d: 'Transform into any creature of CR <= level.', sb: PHB24, bid: 'rb-55e-phb24' },
]);

// ============================================================================
// PATHFINDER 1e — Complete Official Spell Catalog (0th through 9th Level)
// ============================================================================
const SPELLS_PF1E = mapSpells('pf1e', [
  // 0th Level (Cantrips / Orisons)
  { n: 'Acid Splash', l: 0, sc: 'Conjuration', ct: '1 Standard Action', r: 'Close', sv: 'Attack', dmg: '1d3', dt: 'acid', d: 'Ranged touch attack deals 1d3 acid damage (ignores Spell Resistance).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Detect Magic', l: 0, sc: 'Divination', ct: '1 Standard Action', r: '60 ft', at: 'cone', asz: 60, c: true, d: 'Detect magical auras, strength, and schools in a 60-ft cone.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Guidance', l: 0, sc: 'Divination', ct: '1 Standard Action', r: 'Touch', d: '+1 competence bonus on one attack roll, saving throw, or skill check.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Light', l: 0, sc: 'Evocation', ct: '1 Standard Action', r: 'Touch', d: 'Object shines like a torch (20-ft normal light) for 10 min/level.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Ray of Frost', l: 0, sc: 'Evocation', ct: '1 Standard Action', r: 'Close', sv: 'Attack', dmg: '1d3', dt: 'cold', d: 'Ranged touch attack deals 1d3 cold damage.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Stabilize', l: 0, sc: 'Conjuration', ct: '1 Standard Action', r: 'Close', d: 'Automatically stabilize a dying creature so it stops losing HP.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Daze', l: 0, sc: 'Enchantment', ct: '1 Standard Action', r: 'Close', sv: 'Will', d: 'Humanoid of 4 HD or less loses its next action on a failed Will save.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Prestidigitation', l: 0, sc: 'Universal', ct: '1 Standard Action', r: '10 ft', d: 'Perform minor tricks for 1 hour.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },

  // 1st Level
  { n: 'Shocking Grasp', l: 1, sc: 'Evocation', ct: '1 Standard Action', r: 'Touch', sv: 'Attack', dmg: '1d6', dt: 'electricity', d: '1d6/CL electricity damage (max 5d6); +3 to hit vs metal armor.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Magic Missile', l: 1, sc: 'Evocation', ct: '1 Standard Action', r: '100 ft + 10 ft/CL', dmg: '1d4+1', dt: 'force', d: 'Auto-hit dart of force (+1 missile at CL 3, 5, 7, 9; max 5 missiles).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Shield (PF1e)', l: 1, sc: 'Abjuration', ct: '1 Standard Action', r: 'Personal', d: '+4 Shield bonus to AC (applies vs incorporeal touch) and negates Magic Missiles.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Grease', l: 1, sc: 'Conjuration', ct: '1 Standard Action', r: 'Close', at: 'cube', asz: 10, sv: 'Reflex', d: '10-ft square becomes slippery; Reflex save or fall Prone.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Mage Armor', l: 1, sc: 'Conjuration', ct: '1 Standard Action', r: 'Touch', d: '+4 Armor bonus to AC for 1 hour/CL (works against incorporeal touch).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Cure Light Wounds', l: 1, sc: 'Conjuration', ct: '1 Standard Action', r: 'Touch', heal: '1d8+1', dt: 'healing', d: 'Restores 1d8 + 1/CL HP (max +5).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Color Spray', l: 1, sc: 'Illusion', ct: '1 Standard Action', r: '15 ft', at: 'cone', asz: 15, sv: 'Will', d: '15-ft cone knocks 2 HD creatures unconscious, blinds/stuns 3–4 HD.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Enlarge Person', l: 1, sc: 'Transmutation', ct: '1 Round', r: 'Close', d: 'Humanoid grows one size category (+2 STR, -2 DEX, 10-ft reach, larger weapon dice).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Bless', l: 1, sc: 'Enchantment', ct: '1 Standard Action', r: '50 ft', at: 'sphere', asz: 50, d: 'Allies gain +1 morale bonus on attacks and fear saves (1 min/CL).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Divine Favor', l: 1, sc: 'Evocation', ct: '1 Standard Action', r: 'Personal', d: '+1 luck bonus to attack and weapon damage per 3 CL (max +3).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Entangle', l: 1, sc: 'Transmutation', ct: '1 Standard Action', r: 'Long', at: 'sphere', asz: 40, sv: 'Reflex', d: '40-ft radius of plants entangles creatures on failed Reflex save.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Shield of Faith', l: 1, sc: 'Abjuration', ct: '1 Standard Action', r: 'Touch', d: '+2 deflection bonus to AC (+1 per 6 CL, max +5).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Snowball', l: 1, sc: 'Conjuration', ct: '1 Standard Action', r: 'Close', sv: 'Attack', dmg: '1d6', dt: 'cold', d: 'Ranged touch attack deals 1d6/CL cold (max 5d6) and can Stagger target.', sb: PF1_UW, bid: 'rb-pf1e-uw' },
  { n: 'Vanish', l: 1, sc: 'Illusion', ct: '1 Standard Action', r: 'Touch', d: 'Become Invisible for 1 round/CL (max 5 rounds).', sb: PF1_APG, bid: 'rb-pf1e-apg' },
  { n: 'Lead Blades', l: 1, sc: 'Transmutation', ct: '1 Standard Action', r: 'Personal', d: 'Melee weapons deal damage as if one size category larger for 1 min/CL.', sb: PF1_APG, bid: 'rb-pf1e-apg' },
  { n: 'Gravity Bow', l: 1, sc: 'Transmutation', ct: '1 Standard Action', r: 'Personal', d: 'Arrows deal damage as if fired from a bow one size category larger.', sb: PF1_APG, bid: 'rb-pf1e-apg' },
  { n: 'Infernal Healing', l: 1, sc: 'Conjuration', ct: '1 Round', r: 'Touch', heal: '10', dt: 'healing', d: 'Grants Fast Healing 1 for 1 minute (10 HP total).', sb: PF1_ISWG, bid: 'rb-pf1e-iswg' },
  { n: 'Ill Omen', l: 1, sc: 'Enchantment', ct: '1 Standard Action', r: 'Close', d: 'No save: Target must roll twice and take the worse result on its next d20 roll.', sb: PF1_APG, bid: 'rb-pf1e-apg' },

  // 2nd Level
  { n: 'Glitterdust', l: 2, sc: 'Conjuration', ct: '1 Standard Action', r: 'Medium', at: 'sphere', asz: 10, sv: 'Will', d: 'Blinds creatures in 10-ft spread (Will) and outlines invisible foes (-40 Stealth).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Mirror Image', l: 2, sc: 'Illusion', ct: '1 Standard Action', r: 'Personal', d: '1d4 + 1 per 3 CL figments (max 8) intercept incoming attacks.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Invisibility', l: 2, sc: 'Illusion', ct: '1 Standard Action', r: 'Touch', d: 'Target becomes Invisible for 1 min/CL (+20/+40 Stealth).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Scorching Ray', l: 2, sc: 'Evocation', ct: '1 Standard Action', r: 'Close', sv: 'Attack', dmg: '4d6', dt: 'fire', d: 'Ranged touch fire rays dealing 4d6 each (2 rays at CL 7, 3 rays at CL 11).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Web', l: 2, sc: 'Conjuration', ct: '1 Standard Action', r: 'Medium', at: 'sphere', asz: 20, sv: 'Reflex', d: '20-ft spread grapples and entangles creatures.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Resist Energy', l: 2, sc: 'Abjuration', ct: '1 Standard Action', r: 'Touch', d: 'Grants Energy Resistance 10 (20 at CL 7, 30 at CL 11) for 10 min/CL.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Barkskin', l: 2, sc: 'Transmutation', ct: '1 Standard Action', r: 'Touch', d: '+2 enhancement bonus to Natural Armor (+1 per 3 CL above 3rd, max +5).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'See Invisibility', l: 2, sc: 'Divination', ct: '1 Standard Action', r: 'Personal', d: 'See invisible and ethereal creatures for 10 min/CL.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Silence', l: 2, sc: 'Illusion', ct: '1 Round', r: 'Long', at: 'sphere', asz: 20, sv: 'Will', d: '20-ft emanation blocks all sound and Verbal spellcasting.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Create Pit', l: 2, sc: 'Conjuration', ct: '1 Standard Action', r: 'Medium', at: 'cube', asz: 10, sv: 'Reflex', dmg: '1d6', dt: 'falling', d: 'Extradimensional 10-ft pit (10 ft deep per 2 CL) traps foes.', sb: PF1_APG, bid: 'rb-pf1e-apg' },
  { n: 'Bladed Dash', l: 2, sc: 'Transmutation', ct: '1 Standard Action', r: 'Personal', d: 'Move up to 30 ft without provoking AoOs and make a melee attack with +INT/CHA to hit.', sb: PF1_UM, bid: 'rb-pf1e-um' },
  { n: 'Frigid Touch', l: 2, sc: 'Evocation', ct: '1 Standard Action', r: 'Touch', sv: 'Attack', dmg: '4d6', dt: 'cold', d: 'Melee touch deals 4d6 cold and Staggers target for 1 round (no save!).', sb: PF1_UM, bid: 'rb-pf1e-um' },

  // 3rd Level
  { n: 'Fireball', l: 3, sc: 'Evocation', ct: '1 Standard Action', r: 'Long', at: 'sphere', asz: 20, sv: 'Reflex', dmg: '1d6/CL', dt: 'fire', d: '20-ft spread deals 1d6/CL fire (max 10d6; Reflex half).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Haste', l: 3, sc: 'Transmutation', ct: '1 Standard Action', r: 'Close', d: '1 ally/CL gains +1 full-attack strike, +1 attack/AC/Reflex, and +30 ft Speed.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Fly', l: 3, sc: 'Transmutation', ct: '1 Standard Action', r: 'Touch', d: 'Grants 60-ft Fly Speed (Good maneuverability) for 1 min/CL.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Dispel Magic', l: 3, sc: 'Abjuration', ct: '1 Standard Action', r: 'Medium', d: 'Targeted dispel or counterspell (d20 + CL vs DC 11 + spell CL).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Stinking Cloud', l: 3, sc: 'Conjuration', ct: '1 Standard Action', r: 'Medium', at: 'sphere', asz: 20, sv: 'Fortitude', d: '20-ft fog bank Nauseates creatures on a failed Fortitude save.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Heroism', l: 3, sc: 'Enchantment', ct: '1 Standard Action', r: 'Touch', d: '+2 morale bonus on attacks, saves, and skill checks for 10 min/CL.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Slow', l: 3, sc: 'Transmutation', ct: '1 Standard Action', r: 'Close', sv: 'Will', d: '1 foe/CL becomes Staggered with halved Speed and -1 attack/AC/Reflex.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Lightning Bolt', l: 3, sc: 'Evocation', ct: '1 Standard Action', r: '120 ft', at: 'line', asz: 120, sv: 'Reflex', dmg: '1d6/CL', dt: 'lightning', d: '120-ft line deals 1d6/CL electricity (max 10d6).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Battering Blast', l: 3, sc: 'Evocation', ct: '1 Standard Action', r: 'Close', sv: 'Attack', dmg: '5d6', dt: 'force', d: 'Uncapped 1d6/2 CL force spheres (+1 sphere per 5 CL) that Bull Rush targets.', sb: PF1_UM, bid: 'rb-pf1e-um' },
  { n: 'Paragon Surge', l: 3, sc: 'Transmutation', ct: '1 Standard Action', r: 'Personal', d: 'Half-Elf spell granting +2 DEX/INT and any single feat you qualify for.', sb: PF1_ACG, bid: 'rb-pf1e-acg' },
  { n: 'Synaptic Pulse', l: 3, sc: 'Enchantment', ct: '1 Standard Action', r: '30 ft', at: 'sphere', asz: 30, sv: 'Will', d: 'Psychic pulse Stuns all creatures within 30 feet for 1 round.', sb: PF1_OA, bid: 'rb-pf1e-oa' },

  // 4th–5th Level
  { n: 'Dimension Door', l: 4, sc: 'Conjuration', ct: '1 Standard Action', r: 'Long', d: 'Teleport 400 ft + 40 ft/CL with willing companions.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Greater Invisibility', l: 4, sc: 'Illusion', ct: '1 Standard Action', r: 'Touch', d: 'Stay Invisible while attacking for 1 round/CL.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Black Tentacles', l: 4, sc: 'Conjuration', ct: '1 Standard Action', r: 'Medium', at: 'sphere', asz: 20, dmg: '1d6+4', dt: 'bludgeoning', d: '20-ft spread grapples foes using CMB = CL + 5.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Enervation', l: 4, sc: 'Necromancy', ct: '1 Standard Action', r: 'Close', sv: 'Attack', dmg: '1d4', dt: 'negative levels', d: 'Ranged touch ray inflicts 1d4 negative levels (no save).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Freedom of Movement', l: 4, sc: 'Abjuration', ct: '1 Standard Action', r: 'Touch', d: 'Immune to paralysis, solid fog, web, and grapples for 10 min/CL.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Death Ward', l: 4, sc: 'Necromancy', ct: '1 Standard Action', r: 'Touch', d: '+4 morale vs death effects and immunity to energy drain/negative energy.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Blessing of Fervor', l: 4, sc: 'Transmutation', ct: '1 Standard Action', r: 'Close', d: 'Each round allies choose: +30 ft speed, stand free, extra attack, +2 attack/AC/Reflex, or free Extend/Enlarge/Silent/Still.', sb: PF1_APG, bid: 'rb-pf1e-apg' },
  { n: 'Emergency Force Sphere', l: 4, sc: 'Evocation', ct: '1 Immediate Action', r: '5 ft', d: 'Immediate Action 5-ft radius dome of force (Hardness 20) blocking incoming attacks.', sb: PF1_UC, bid: 'rb-pf1e-uc' },
  { n: 'Wall of Force', l: 5, sc: 'Evocation', ct: '1 Standard Action', r: 'Close', d: 'Invisible force wall immune to damage (20 HP/CL, Hardness 30).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Teleport', l: 5, sc: 'Conjuration', ct: '1 Standard Action', r: 'Touch', d: 'Instantly travel 100 miles/CL with companions.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Cone of Cold', l: 5, sc: 'Evocation', ct: '1 Standard Action', r: '60 ft', at: 'cone', asz: 60, sv: 'Reflex', dmg: '1d6/CL', dt: 'cold', d: '60-ft cone deals 1d6/CL cold (max 15d6).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Overland Flight', l: 5, sc: 'Transmutation', ct: '1 Standard Action', r: 'Personal', d: '40-ft Fly Speed lasting 1 hour/CL for all-day aerial travel.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Breath of Life', l: 5, sc: 'Conjuration', ct: '1 Standard Action', r: 'Touch', heal: '5d8+9', dt: 'healing', d: 'Revive a creature slain within 1 round and heal 5d8 + CL HP.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Raise Dead', l: 5, sc: 'Conjuration', ct: '1 Minute', r: 'Touch', d: 'Return a creature dead up to 1 day/CL to life (5,000 gp diamond).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Icy Prison', l: 5, sc: 'Evocation', ct: '1 Standard Action', r: 'Medium', sv: 'Reflex', dmg: '1/CL', dt: 'cold', d: 'Encases target in solid ice (Helpless) or Entangles on successful Reflex save.', sb: PF1_UM, bid: 'rb-pf1e-um' },
  { n: 'Suffocation', l: 5, sc: 'Necromancy', ct: '1 Standard Action', r: 'Close', sv: 'Fortitude', d: 'Three failed Fortitude saves drop target straight to 0 HP then dying.', sb: PF1_APG, bid: 'rb-pf1e-apg' },

  // 6th–9th Level
  { n: 'Heal', l: 6, sc: 'Conjuration', ct: '1 Standard Action', r: 'Touch', heal: '110', dt: 'healing', d: 'Restores 10 HP/CL (max 150 HP) and removes almost all conditions.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Disintegrate', l: 6, sc: 'Transmutation', ct: '1 Standard Action', r: 'Medium', sv: 'Fortitude', dmg: '2d6/CL', dt: 'untyped', d: 'Ranged touch ray deals 2d6/CL (max 40d6) or 5d6 on successful Fort save.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Chain Lightning', l: 6, sc: 'Evocation', ct: '1 Standard Action', r: 'Long', sv: 'Reflex', dmg: '1d6/CL', dt: 'lightning', d: 'Deals 1d6/CL (max 20d6) to primary and 1 secondary target/CL.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Greater Dispel Magic', l: 6, sc: 'Abjuration', ct: '1 Standard Action', r: 'Medium', d: 'Area, targeted, or counterspell dispel up to +20 CL.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Sirocco', l: 6, sc: 'Evocation', ct: '1 Standard Action', r: 'Medium', at: 'sphere', asz: 20, sv: 'Fortitude', dmg: '4d6', dt: 'fire', d: '20-ft cylinder deals 4d6+CL fire, Fatigues/Exhausts, and knocks Prone.', sb: PF1_APG, bid: 'rb-pf1e-apg' },
  { n: 'Contingency', l: 6, sc: 'Evocation', ct: '10 Minutes', r: 'Personal', d: 'Bind a companion spell to trigger automatically upon a specified condition.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Greater Teleport', l: 7, sc: 'Conjuration', ct: '1 Standard Action', r: 'Touch', d: 'Unlimited range teleport with zero mishap chance.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Limited Wish', l: 7, sc: 'Universal', ct: '1 Standard Action', r: 'See text', d: 'Duplicate nearly any 6th-level wizard or 5th-level non-wizard spell.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Plane Shift', l: 7, sc: 'Conjuration', ct: '1 Standard Action', r: 'Touch', sv: 'Will', d: 'Travel to another plane of existence.', sb: PF1_PA, bid: 'rb-pf1e-pa' },
  { n: 'Maze', l: 8, sc: 'Conjuration', ct: '1 Standard Action', r: 'Close', d: 'Traps creature in an extradimensional maze with no saving throw.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Mind Blank', l: 8, sc: 'Abjuration', ct: '1 Standard Action', r: 'Close', d: '+8 resistance vs mind-affecting and total immunity to divination for 24 hours.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Sunburst', l: 8, sc: 'Evocation', ct: '1 Standard Action', r: 'Long', at: 'sphere', asz: 80, sv: 'Reflex', dmg: '6d6', dt: 'radiant', d: '80-ft burst blinds creatures and deals 1d6/CL to undead (destroying vampires).', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Wish', l: 9, sc: 'Universal', ct: '1 Standard Action', r: 'See text', d: 'Duplicate 8th-level spells, grant inherent +1 ability bonuses, or reshape reality.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Miracle', l: 9, sc: 'Evocation', ct: '1 Standard Action', r: 'See text', d: 'Petition your deity to duplicate any 8th-level cleric or 7th-level other spell.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Time Stop', l: 9, sc: 'Transmutation', ct: '1 Standard Action', r: 'Personal', d: 'Gain 1d4+1 apparent rounds of uninterrupted actions.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Meteor Swarm', l: 9, sc: 'Evocation', ct: '1 Standard Action', r: 'Long', at: 'sphere', asz: 40, sv: 'Reflex', dmg: '24d6', dt: 'fire', d: 'Four exploding spheres deal 2d6 bludgeoning + 6d6 fire each.', sb: PF1_CRB, bid: 'rb-pf1e-crb' },
  { n: 'Create Mindscape', l: 4, sc: 'Illusion', ct: '1 Round', r: 'Long', sv: 'Will', d: 'Pull a creature’s consciousness into a mental arena you control.', sb: PF1_HA, bid: 'rb-pf1e-ha' },
  { n: 'Overwhelming Presence', l: 9, sc: 'Enchantment', ct: '1 Standard Action', r: 'Medium', sv: 'Will', d: 'Creatures fall prostrate in awe before your divine majesty.', sb: PF1_UI, bid: 'rb-pf1e-ui' },
]);

// ============================================================================
// PATHFINDER 2e (Remaster & Legacy) — Complete Official Spell Catalog (Cantrip–Rank 10)
// ============================================================================
const SPELLS_PF2E = mapSpells('pf2e', [
  // Cantrips (0)
  { n: 'Divine Lance', l: 0, sc: 'Spirit', ct: '2 Actions', r: '60 ft', sv: 'Attack', dmg: '2d4', up: '1d4', st: 1, dt: 'spirit', d: 'Remaster cantrip: 2d4 + 1d4/rank above 1st spirit damage.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Electric Arc', l: 0, sc: 'Electricity', ct: '2 Actions', r: '30 ft', sv: 'Reflex', dmg: '2d4', up: '1d4', st: 1, dt: 'electricity', d: 'Arcs lightning between up to 2 targets (Basic Reflex save).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Guidance (PF2e)', l: 0, sc: 'Divination', ct: '1 Action', r: '30 ft', d: '+1 status bonus to one attack, Perception, save, or skill check (1 hr immunity).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Ignition', l: 0, sc: 'Fire', ct: '2 Actions', r: '30 ft', sv: 'Attack', dmg: '2d4', up: '1d4', st: 1, dt: 'fire', d: 'Remaster fire cantrip: 2d4 ranged or 2d6 melee, persistent fire on Critical Success.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Frostbite', l: 0, sc: 'Cold', ct: '2 Actions', r: '60 ft', sv: 'Fortitude', dmg: '2d4', up: '1d4', st: 1, dt: 'cold', d: 'Remaster cold cantrip (Basic Fortitude); adds weakness to bludgeoning on Crit Fail.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Telekinetic Projectile', l: 0, sc: 'Attack', ct: '2 Actions', r: '30 ft', sv: 'Attack', dmg: '2d6', up: '1d6', st: 1, dt: 'bludgeoning/piercing/slashing', d: 'Hurl a nearby object for 2d6 physical damage (+1d6 per rank).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Void Warp', l: 0, sc: 'Void', ct: '2 Actions', r: '30 ft', sv: 'Fortitude', dmg: '2d4', up: '1d4', st: 1, dt: 'void', d: 'Remaster Chill Touch: Basic Fortitude save; Enfeebled 1 on Critical Failure.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Shield (PF2e)', l: 0, sc: 'Force', ct: '1 Action', r: 'Self', d: '+1 circumstance bonus to AC and access to Shield Block (Hardness 5, scales).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Needle Darts', l: 0, sc: 'Metal', ct: '2 Actions', r: '60 ft', sv: 'Attack', dmg: '3d4', up: '1d4', st: 1, dt: 'piercing', d: 'Three metal needles trigger silver/cold iron weaknesses and bleed on Crit.', sb: PF2_ROE, bid: 'rb-pf2e-roe' },
  { n: 'Gouging Claw', l: 0, sc: 'Morph', ct: '2 Actions', r: 'Touch', sv: 'Attack', dmg: '2d6', up: '1d6', st: 1, dt: 'slashing', d: 'Melee spell attack dealing 2d6 + 2 persistent bleed on Critical Success.', sb: PF2_SOM, bid: 'rb-pf2e-som' },
  { n: 'Caustic Blast', l: 0, sc: 'Acid', ct: '2 Actions', r: '30 ft', at: 'sphere', asz: 5, sv: 'Reflex', dmg: '1d8', up: '1d8', st: 2, dt: 'acid', d: '5-ft burst of acid (Basic Reflex) dealing persistent acid on Crit Fail.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Live Wire', l: 0, sc: 'Electricity', ct: '2 Actions', r: '30 ft', sv: 'Attack', dmg: '1d4', up: '1d4', st: 2, dt: 'electricity', d: 'Copper wire lashes foe dealing slashing + electricity even on a normal failure.', sb: PF2_PC2, bid: 'rb-pf2e-pc2' },

  // Rank 1
  { n: 'Heal (2-Action Font)', l: 1, sc: 'Vitality', ct: '2 Actions', r: '30 ft', sv: 'Fortitude', heal: '1d8+8', up: '1d8+8', st: 1, dt: 'vitality', d: 'Restores 1d8+8 HP (1-action touch, 2-action ranged +8, 3-action 30-ft burst).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Harm', l: 1, sc: 'Void', ct: '1–3 Actions', r: '30 ft', sv: 'Fortitude', dmg: '1d8', up: '1d8', st: 1, dt: 'void', d: 'Channels void energy to damage living creatures or heal undead.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Force Barrage', l: 1, sc: 'Force', ct: '1–3 Actions', r: '120 ft', dmg: '1d4+1', up: '1d4+1', st: 2, dt: 'force', d: 'Fires 1 force shard per action spent; automatically hits (+1 shard per 2 ranks).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Bless (PF2e)', l: 1, sc: 'Aura', ct: '2 Actions', r: '15-ft emanation', at: 'sphere', asz: 15, d: 'Allies within aura gain +1 status bonus to attack rolls; Sustain to expand +10 ft.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Fear', l: 1, sc: 'Emotion', ct: '2 Actions', r: '30 ft', sv: 'Will', d: 'Frightened 1 on Success, Frightened 2 on Fail, Frightened 3 + Fleeing on Crit Fail (Rank 3: 5 targets).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Runic Weapon', l: 1, sc: 'Transmutation', ct: '2 Actions', r: 'Touch', d: 'Remaster Magic Weapon: Makes weapon +1 Striking (2 weapon dice) for 1 minute.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Sure Strike', l: 1, sc: 'Fortune', ct: '1 Action', r: 'Self', d: 'Remaster True Strike: Roll your next attack twice and take the higher result, ignoring circumstance penalties.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Soothe', l: 1, sc: 'Mental', ct: '2 Actions', r: '30 ft', heal: '1d10+4', up: '1d10+4', st: 1, dt: 'healing', d: 'Occult healing restores 1d10+4 HP and grants +2 status bonus vs mental effects.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Mystic Armor', l: 1, sc: 'Abjuration', ct: '2 Actions', r: 'Self', d: 'Remaster Mage Armor: +1 item bonus to AC all day until next daily preparations.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Grease', l: 1, sc: 'Conjuration', ct: '2 Actions', r: '30 ft', sv: 'Reflex', d: 'Four 5-ft squares become slick; Reflex save or fall Prone.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Breathe Fire', l: 1, sc: 'Fire', ct: '2 Actions', r: '15-ft cone', at: 'cone', asz: 15, sv: 'Reflex', dmg: '2d6', up: '2d6', st: 1, dt: 'fire', d: 'Remaster Burning Hands: 15-ft cone deals 2d6 fire (Basic Reflex).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Tailwind', l: 1, sc: 'Air', ct: '2 Actions', r: 'Self', d: 'Remaster Longstrider: +10-ft status bonus to Speed (1 hour; 8 hours at Rank 2).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Command (PF2e)', l: 1, sc: 'Mental', ct: '2 Actions', r: '30 ft', sv: 'Will', d: 'Target must spend actions to Approach, Drop Prone, Release, Run Away, or Stand.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Hydraulic Push', l: 1, sc: 'Water', ct: '2 Actions', r: '60 ft', sv: 'Attack', dmg: '3d6', up: '2d6', st: 1, dt: 'bludgeoning', d: 'High-pressure blast deals 3d6 bludgeoning and pushes target 5 ft (10 ft on Crit).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Horizon Thunder Sphere', l: 1, sc: 'Electricity', ct: '2–6 Actions', r: '30 ft', sv: 'Attack', dmg: '3d6', up: '2d6', st: 1, dt: 'electricity', d: 'Chargeable lightning sphere dealing up to 5d6 + splash with 2-round cast.', sb: PF2_SOM, bid: 'rb-pf2e-som' },

  // Rank 2
  { n: 'Laughing Fit', l: 2, sc: 'Emotion', ct: '2 Actions', r: '30 ft', sv: 'Will', su: true, d: 'Remaster Hideous Laughter: Blocks Reactions even on a Success; Slowed 1 on Failure.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Loose Time’s Arrow', l: 2, sc: 'Time', ct: '2 Actions', r: '30 ft', d: 'Up to 6 allies become Quickened 1 for 1 round (Stride or Step).', sb: PF2_DA, bid: 'rb-pf2e-da' },
  { n: 'Dispel Magic (PF2e)', l: 2, sc: 'Abjuration', ct: '2 Actions', r: '120 ft', d: 'Attempt a counteract check against a spell effect or unattended magic item.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Revealing Light', l: 2, sc: 'Light', ct: '2 Actions', r: '120 ft', at: 'sphere', asz: 10, sv: 'Reflex', d: 'Dazzles creatures and reveals invisible foes in a 10-ft burst.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Invisibility (PF2e)', l: 2, sc: 'Illusion', ct: '2 Actions', r: 'Touch', d: 'Target becomes Invisible for 10 min (Rank 4: lasts 1 minute through hostile actions).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Blur', l: 2, sc: 'Illusion', ct: '2 Actions', r: 'Touch', d: 'Target becomes Concealed (DC 5 flat check to hit) for 1 minute.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Enlarge', l: 2, sc: 'Polymorph', ct: '2 Actions', r: '30 ft', d: 'Target grows to Large (+5 ft reach, +2 melee damage, Clumsy 1).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Floating Flame', l: 2, sc: 'Fire', ct: '2 Actions', r: '30 ft', sv: 'Reflex', dmg: '3d6', up: '1d6', st: 1, dt: 'fire', su: true, d: 'Remaster Flaming Sphere: Sustain to move 10 ft and burn creatures in path.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Blazing Bolt', l: 2, sc: 'Fire', ct: '1–3 Actions', r: '60 ft', sv: 'Attack', dmg: '4d6', up: '2d6', st: 1, dt: 'fire', d: 'Remaster Scorching Ray: Fire 1 ray per action spent (2d6/4d6) without MAP increase until finished.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Sound Body', l: 2, sc: 'Healing', ct: '2 Actions', r: 'Touch', d: 'Remaster Restoration: Counteracts Blinded, Dazzled, Deafened, Enfeebled, or Sickened.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },

  // Rank 3
  { n: 'Fireball (PF2e)', l: 3, sc: 'Fire', ct: '2 Actions', r: '500 ft', at: 'sphere', asz: 20, sv: 'Reflex', dmg: '6d6', up: '2d6', st: 1, dt: 'fire', d: '20-ft burst deals 6d6 fire (Basic Reflex; +2d6 per heightened rank).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Slow (PF2e)', l: 3, sc: 'Transmutation', ct: '2 Actions', r: '30 ft', sv: 'Fortitude', d: 'Slowed 1 for 1 round even on Success; Slowed 1 for 1 min on Fail; Slowed 2 on Crit Fail (Rank 6: 10 targets).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Haste (PF2e)', l: 3, sc: 'Transmutation', ct: '2 Actions', r: '30 ft', d: 'Target becomes Quickened 1 for 1 minute (extra Stride or Strike action).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Heroism (PF2e)', l: 3, sc: 'Mental', ct: '2 Actions', r: 'Touch', d: '+1 status bonus to attacks, Perception, saves, and skills for 10 min (+2 at Rank 6, +3 at Rank 9).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Lightning Bolt (PF2e)', l: 3, sc: 'Electricity', ct: '2 Actions', r: '120-ft line', at: 'line', asz: 120, sv: 'Reflex', dmg: '4d12', up: '1d12', st: 1, dt: 'electricity', d: '120-ft line deals 4d12 electricity (Basic Reflex).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Roaring Applause', l: 3, sc: 'Emotion', ct: '2 Actions', r: '60 ft', sv: 'Will', su: true, d: 'Target cannot use Reactions and triggers Reactive Strikes by applauding.', sb: PF2_SOM, bid: 'rb-pf2e-som' },
  { n: 'Vampiric Feast', l: 3, sc: 'Void', ct: '2 Actions', r: 'Touch', sv: 'Fortitude', dmg: '6d6', up: '2d6', st: 1, dt: 'void', d: 'Remaster Vampiric Touch: Deals 6d6 void and grants half as Temporary HP.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Earthbind', l: 3, sc: 'Earth', ct: '2 Actions', r: '120 ft', sv: 'Fortitude', d: 'Pulls flying creature safely to the ground and prevents flight.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Organ Sight', l: 3, sc: 'Divination', ct: '2 Actions', r: '30 ft', dmg: '4d6', up: '1d6', st: 1, dt: 'precision', d: 'Recall Knowledge lets your next Strike deal +4d6 precision damage.', sb: PF2_SOM, bid: 'rb-pf2e-som' },

  // Rank 4–5
  { n: 'Fly (PF2e)', l: 4, sc: 'Air', ct: '2 Actions', r: 'Touch', d: 'Grants Fly Speed equal to Land Speed for 5 minutes (1 hour at Rank 7).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Translocate', l: 4, sc: 'Teleportation', ct: '2 Actions', r: '120 ft', d: 'Remaster Dimension Door: Teleport up to 120 feet (1 mile at Rank 5).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Wall of Fire (PF2e)', l: 4, sc: 'Fire', ct: '3 Actions', r: '120 ft', at: 'line', asz: 60, dmg: '4d6', up: '1d6', st: 1, dt: 'fire', d: '60-ft wall deals 4d6 fire automatically with no saving throw on crossing.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Vision of Death', l: 4, sc: 'Death', ct: '2 Actions', r: '120 ft', sv: 'Will', dmg: '8d6', up: '2d6', st: 1, dt: 'mental', d: 'Remaster Phantasmal Killer: 8d6 mental + Frightened 2 (instant death on Crit Fail if <= level).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Vital Beacon', l: 4, sc: 'Vitality', ct: '1 Minute', r: 'Self', heal: '4d10', up: '1d10', st: 1, dt: 'healing', d: 'All-day healing reserve allies can tap with 1 Action.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Synesthesia', l: 5, sc: 'Mental', ct: '2 Actions', r: '30 ft', sv: 'Will', d: 'Signature Occult debuff: Clumsy 3, Concealed foes, and -10 ft Speed (1 round even on Success!).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Wall of Stone', l: 5, sc: 'Earth', ct: '3 Actions', r: '120 ft', d: 'Shape 120 ft of solid stone (Hardness 14, 50 HP/section) to divide encounters.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Cone of Cold (PF2e)', l: 5, sc: 'Cold', ct: '2 Actions', r: '60-ft cone', at: 'cone', asz: 60, sv: 'Reflex', dmg: '12d6', up: '2d6', st: 1, dt: 'cold', d: '60-ft cone deals 12d6 cold (Basic Reflex).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Breath of Life (PF2e)', l: 5, sc: 'Vitality', ct: '1 Reaction', r: '60 ft', heal: '4d8', dt: 'healing', d: 'Reaction when an ally would die: prevent death and restore 4d8 HP.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Cinder Swarm', l: 4, sc: 'Fire', ct: '2 Actions', r: '120 ft', at: 'sphere', asz: 10, sv: 'Reflex', dmg: '8d6', up: '2d6', st: 1, dt: 'fire', d: 'Swarming embers deal 8d6 fire + persistent fire or dazzled.', sb: PF2_ROE, bid: 'rb-pf2e-roe' },
  { n: 'Awaken Entropy', l: 6, sc: 'Void', ct: '2 Actions', r: '120 ft', at: 'sphere', asz: 10, sv: 'Fortitude', dmg: '8d6', up: '2d6', st: 1, dt: 'void', su: true, d: 'Expanding necrotic storm grows larger and deadlier each round you Sustain.', sb: PF2_BOTD, bid: 'rb-pf2e-botd' },

  // Rank 6–10
  { n: 'Chain Lightning (PF2e)', l: 6, sc: 'Electricity', ct: '2 Actions', r: '500 ft', sv: 'Reflex', dmg: '8d12', up: '1d12', st: 1, dt: 'electricity', d: 'Leaps indefinitely across enemies within 30 ft until one Critically Succeeds.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Disintegrate (PF2e)', l: 6, sc: 'Force', ct: '2 Actions', r: '120 ft', sv: 'Fortitude', dmg: '12d10', up: '2d10', st: 1, dt: 'force', d: 'Spell attack + Basic Fortitude save dealing 12d10 untyped damage.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Truesight', l: 6, sc: 'Revelation', ct: '2 Actions', r: 'Self', d: 'Remaster True Seeing: Counteract illusions and invisible effects automatically.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Dragon Form', l: 6, sc: 'Polymorph', ct: '2 Actions', r: 'Self', d: 'Battle Form transforming you into a Large dragon with breath weapon and Fly Speed.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Eclipse Burst', l: 7, sc: 'Cold', ct: '2 Actions', r: '500 ft', at: 'sphere', asz: 60, sv: 'Reflex', dmg: '8d10+8d4', dt: 'cold/void', d: '60-ft burst deals 8d10 cold + 8d4 void and plunges area into magical darkness.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'True Target', l: 7, sc: 'Fortune', ct: '1 Action', r: '60 ft', d: 'Up to 4 allies roll their first attack against target twice and take the higher result.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Sunburst (PF2e)', l: 7, sc: 'Fire', ct: '2 Actions', r: '500 ft', at: 'sphere', asz: 60, sv: 'Reflex', dmg: '8d10', up: '1d10', st: 1, dt: 'fire', d: '60-ft burst deals 8d10 fire (+8d10 vitality vs undead).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Quandary', l: 8, sc: 'Teleportation', ct: '2 Actions', r: '30 ft', d: 'Remaster Maze: Banishes target to an extradimensional puzzle with no initial saving throw.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Hidden Mind', l: 8, sc: 'Abjuration', ct: '2 Actions', r: 'Touch', d: 'Remaster Mind Blank: +4 status bonus vs mental and blocks divination for 24 hours.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Falling Stars', l: 9, sc: 'Fire', ct: '2 Actions', r: '500 ft', at: 'sphere', asz: 40, sv: 'Reflex', dmg: '14d6+6d10', dt: 'fire/bludgeoning', d: 'Remaster Meteor Swarm: Four 40-ft bursts of comets, asteroids, or meteors.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Foresight (PF2e)', l: 9, sc: 'Fortune', ct: '2 Actions', r: 'Touch', d: 'Reaction lets ally roll a save twice or force an attacker to roll twice.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Massacre', l: 9, sc: 'Death', ct: '2 Actions', r: '60-ft line', at: 'line', asz: 60, sv: 'Fortitude', dmg: '9d6', dt: 'void', d: '60-ft wave of death deals 9d6 void (100+ void on Fail; instant death on Crit Fail).', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Manifestation', l: 10, sc: 'Universal', ct: '3 Actions', r: 'See text', d: 'Rank 10 Remaster Wish/Miracle: Duplicate any common spell of Rank 9 or lower.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Revival', l: 10, sc: 'Vitality', ct: '2 Actions', r: '30 ft', heal: '10d8+40', dt: 'vitality', d: 'Restore 10d8+40 HP to all allies in 30 ft and temporarily return slain allies to battle.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Cataclysm', l: 10, sc: 'Elemental', ct: '2 Actions', r: '1,000 ft', at: 'sphere', asz: 60, sv: 'Reflex', dmg: '21d10', dt: 'multi-elemental', d: 'Calls acid, cold, electricity, fire, bludgeoning, and slashing disasters simultaneously.', sb: PF2_PC1, bid: 'rb-pf2e-pc1' },
  { n: 'Primal Herd', l: 10, sc: 'Polymorph', ct: '2 Actions', r: '30 ft', d: 'Transform yourself and up to 5 allies into Huge battle-form mammoths.', sb: PF2_HOTW, bid: 'rb-pf2e-hotw' },
  { n: 'Avatar of Immortals', l: 10, sc: 'Divine', ct: '2 Actions', r: 'Self', d: 'Channel mythic divine form granting deity-specific strikes, resistances, and Fly Speed.', sb: PF2_WOI, bid: 'rb-pf2e-woi' },
  { n: 'Divine Decree (Remaster)', l: 7, sc: 'Sanctified', ct: '2 Actions', r: '40 ft', at: 'sphere', asz: 40, sv: 'Fortitude', dmg: '7d10', dt: 'spirit', d: '40-ft burst of holy or unholy spirit damage that enfeebles or banishes opposing foes.', sb: PF2_LODM, bid: 'rb-pf2e-lodm' },
  { n: 'Shadow Siphon', l: 5, sc: 'Shadow', ct: '1 Reaction', r: '60 ft', d: 'Reaction halves the damage of an enemy’s spell by turning it partially illusory.', sb: PF2_APG, bid: 'rb-pf2e-apg' },
]);

export const ALL_SPELLS_CATALOG: CatalogSpellEntry[] = [
  ...SPELLS_5E_2014,
  ...SPELLS_5E_2024,
  ...SPELLS_PF1E,
  ...SPELLS_PF2E,
];
