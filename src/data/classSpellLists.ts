import type { GameSystem } from '../types/ttrpg';
import { ALL_SPELLS_CATALOG, type CatalogSpellEntry } from './spellsData';

export const CLASSES_BY_EDITION: Record<GameSystem, string[]> = {
  '5e-2014': [
    'Artificer',
    'Barbarian',
    'Bard',
    'Cleric',
    'Druid',
    'Fighter',
    'Monk',
    'Paladin',
    'Ranger',
    'Rogue',
    'Sorcerer',
    'Warlock',
    'Wizard',
  ],
  '5e-2024': [
    'Artificer',
    'Barbarian',
    'Bard',
    'Cleric',
    'Druid',
    'Fighter',
    'Monk',
    'Paladin',
    'Ranger',
    'Rogue',
    'Sorcerer',
    'Warlock',
    'Wizard',
  ],
  pf1e: [
    'Alchemist',
    'Barbarian',
    'Bard',
    'Cleric',
    'Druid',
    'Fighter',
    'Inquisitor',
    'Magus',
    'Monk',
    'Oracle',
    'Paladin',
    'Ranger',
    'Rogue',
    'Sorcerer',
    'Summoner',
    'Witch',
    'Wizard',
  ],
  pf2e: [
    'Alchemist',
    'Barbarian',
    'Bard',
    'Champion',
    'Cleric',
    'Druid',
    'Fighter',
    'Magus',
    'Monk',
    'Oracle',
    'Psychic',
    'Ranger',
    'Rogue',
    'Sorcerer (Arcane)',
    'Sorcerer (Divine)',
    'Sorcerer (Occult)',
    'Sorcerer (Primal)',
    'Summoner',
    'Witch',
    'Wizard',
  ],
};

/**
 * Official D&D 5e (2014) & 5.5e (2024) spell-to-class ruleset mapping.
 * Ensures e.g. Sorcerer never sees Cleric/Paladin spells and vice versa.
 */
const DND5E_SPELL_CLASSES: Record<string, string[]> = {
  // Cantrips (0-Level)
  'Fire Bolt': ['Artificer', 'Sorcerer', 'Wizard'],
  'Mage Hand': ['Artificer', 'Bard', 'Sorcerer', 'Warlock', 'Wizard'],
  'Sacred Flame': ['Cleric'],
  'Eldritch Blast': ['Warlock'],
  Guidance: ['Artificer', 'Cleric', 'Druid'],
  'Minor Illusion': ['Bard', 'Sorcerer', 'Warlock', 'Wizard'],
  Prestidigitation: ['Artificer', 'Bard', 'Sorcerer', 'Warlock', 'Wizard'],
  'Ray of Frost': ['Artificer', 'Sorcerer', 'Wizard'],
  'Chill Touch': ['Sorcerer', 'Warlock', 'Wizard'],
  'Shocking Grasp': ['Artificer', 'Sorcerer', 'Wizard'],
  'Vicious Mockery': ['Bard'],
  Shillelagh: ['Druid'],
  'Thorn Whip': ['Artificer', 'Druid'],
  'Toll the Dead': ['Cleric', 'Warlock', 'Wizard'],
  'Booming Blade': ['Artificer', 'Sorcerer', 'Warlock', 'Wizard'],
  'Green-Flame Blade': ['Artificer', 'Sorcerer', 'Warlock', 'Wizard'],
  'Mind Sliver': ['Sorcerer', 'Warlock', 'Wizard'],
  Frostbite: ['Artificer', 'Druid', 'Sorcerer', 'Warlock', 'Wizard'],
  'True Strike (2024)': ['Bard', 'Sorcerer', 'Warlock', 'Wizard'],
  'Starry Wisp': ['Bard', 'Druid'],
  'Sorcerous Burst': ['Sorcerer'],
  Elementalism: ['Druid', 'Sorcerer', 'Wizard'],

  // 1st-Level
  'Magic Missile': ['Sorcerer', 'Wizard'],
  Shield: ['Sorcerer', 'Wizard'],
  'Guiding Bolt': ['Cleric'],
  'Healing Word': ['Bard', 'Cleric', 'Druid'],
  'Healing Word (2024)': ['Bard', 'Cleric', 'Druid'],
  'Cure Wounds': ['Artificer', 'Bard', 'Cleric', 'Druid', 'Paladin', 'Ranger'],
  'Cure Wounds (2024)': ['Artificer', 'Bard', 'Cleric', 'Druid', 'Paladin', 'Ranger'],
  Bless: ['Cleric', 'Paladin'],
  Bane: ['Bard', 'Cleric', 'Warlock'],
  'Burning Hands': ['Sorcerer', 'Wizard'],
  Thunderwave: ['Bard', 'Druid', 'Sorcerer', 'Wizard'],
  'Faerie Fire': ['Artificer', 'Bard', 'Druid'],
  Entangle: ['Druid', 'Ranger'],
  'Find Familiar': ['Wizard'],
  'Detect Magic': [
    'Artificer',
    'Bard',
    'Cleric',
    'Druid',
    'Paladin',
    'Ranger',
    'Sorcerer',
    'Wizard',
  ],
  Identify: ['Artificer', 'Bard', 'Wizard'],
  'Mage Armor': ['Sorcerer', 'Wizard'],
  Hex: ['Warlock'],
  "Hunter's Mark": ['Ranger'],
  'Armor of Agathys': ['Warlock'],
  Command: ['Bard', 'Cleric', 'Paladin'],
  'Inflict Wounds': ['Cleric'],
  Sleep: ['Bard', 'Sorcerer', 'Wizard'],
  'Sleep (2024)': ['Bard', 'Sorcerer', 'Wizard'],
  Goodberry: ['Druid', 'Ranger'],
  'Absorb Elements': ['Artificer', 'Druid', 'Ranger', 'Sorcerer', 'Wizard'],
  'Ice Knife': ['Druid', 'Sorcerer', 'Wizard'],
  'Zephyr Strike': ['Ranger'],
  'Silvery Barbs': ['Bard', 'Sorcerer', 'Wizard'],
  'Silvery Barbs (Compat)': ['Bard', 'Sorcerer', 'Wizard'],
  'Gift of Alacrity': ['Wizard'],
  'Frost Fingers': ['Wizard'],
  "Jim's Magic Missile": ['Wizard'],
  'Searing Smite (2024)': ['Paladin'],
  'Divine Smite (2024)': ['Paladin'],
  'Chromatic Orb (2024)': ['Sorcerer', 'Wizard'],
  'Witch Bolt (2024)': ['Sorcerer', 'Warlock', 'Wizard'],
  'Spellfire Flare': ['Sorcerer', 'Wizard'],

  // 2nd-Level
  'Misty Step': ['Sorcerer', 'Warlock', 'Wizard'],
  'Hold Person': ['Bard', 'Cleric', 'Druid', 'Sorcerer', 'Warlock', 'Wizard'],
  'Spiritual Weapon': ['Cleric'],
  'Spiritual Weapon (2024)': ['Cleric'],
  Web: ['Artificer', 'Sorcerer', 'Wizard'],
  'Scorching Ray': ['Sorcerer', 'Wizard'],
  Shatter: ['Bard', 'Sorcerer', 'Warlock', 'Wizard'],
  Invisibility: ['Artificer', 'Bard', 'Sorcerer', 'Warlock', 'Wizard'],
  'Mirror Image': ['Bard', 'Sorcerer', 'Warlock', 'Wizard'],
  'Pass without Trace': ['Druid', 'Ranger'],
  'Spike Growth': ['Druid', 'Ranger'],
  'Heat Metal': ['Artificer', 'Bard', 'Druid'],
  Aid: ['Artificer', 'Bard', 'Cleric', 'Druid', 'Paladin', 'Ranger'],
  'Lesser Restoration': ['Artificer', 'Bard', 'Cleric', 'Druid', 'Paladin', 'Ranger'],
  Moonbeam: ['Druid'],
  'Shadow Blade': ['Sorcerer', 'Warlock', 'Wizard'],
  "Tasha's Mind Whip": ['Sorcerer', 'Wizard'],
  'Vortex Warp': ['Artificer', 'Sorcerer', 'Wizard'],
  "Rime's Binding Ice": ['Sorcerer', 'Wizard'],
  'Spray of Cards': ['Bard', 'Sorcerer', 'Warlock', 'Wizard'],
  'Shining Smite': ['Paladin'],
  'Prayer of Healing (2024)': ['Cleric', 'Paladin'],
  'Homunculus Servant (2024)': ['Artificer'],

  // 3rd-Level
  Fireball: ['Sorcerer', 'Wizard'],
  Counterspell: ['Sorcerer', 'Warlock', 'Wizard'],
  'Counterspell (2024)': ['Sorcerer', 'Warlock', 'Wizard'],
  'Dispel Magic': [
    'Artificer',
    'Bard',
    'Cleric',
    'Druid',
    'Paladin',
    'Ranger',
    'Sorcerer',
    'Warlock',
    'Wizard',
  ],
  'Spirit Guardians': ['Cleric'],
  Haste: ['Artificer', 'Sorcerer', 'Wizard'],
  Fly: ['Artificer', 'Sorcerer', 'Warlock', 'Wizard'],
  Revivify: ['Artificer', 'Cleric', 'Druid', 'Paladin', 'Ranger'],
  'Hypnotic Pattern': ['Bard', 'Sorcerer', 'Warlock', 'Wizard'],
  Slow: ['Bard', 'Sorcerer', 'Wizard'],
  'Lightning Bolt': ['Sorcerer', 'Wizard'],
  "Leomund's Tiny Hut": ['Bard', 'Wizard'],
  'Mass Healing Word': ['Bard', 'Cleric'],
  'Hunger of Hadar': ['Warlock'],
  'Summon Fey': ['Druid', 'Ranger', 'Warlock', 'Wizard'],
  "Ashardalon's Stride": ['Artificer', 'Ranger', 'Sorcerer', 'Wizard'],
  'Conjure Animals (2024)': ['Druid', 'Ranger'],

  // 4th-Level
  Polymorph: ['Bard', 'Druid', 'Sorcerer', 'Wizard'],
  'Dimension Door': ['Bard', 'Sorcerer', 'Warlock', 'Wizard'],
  'Greater Invisibility': ['Bard', 'Sorcerer', 'Wizard'],
  Banishment: ['Cleric', 'Paladin', 'Sorcerer', 'Warlock', 'Wizard'],
  'Wall of Fire': ['Druid', 'Sorcerer', 'Wizard'],
  'Death Ward': ['Cleric', 'Paladin'],
  Blight: ['Druid', 'Sorcerer', 'Warlock', 'Wizard'],
  'Sickening Radiance': ['Sorcerer', 'Warlock', 'Wizard'],
  'Find Greater Steed': ['Paladin'],
  "Raulothim's Psychic Lance": ['Bard', 'Sorcerer', 'Warlock', 'Wizard'],
  'Summon Aberration': ['Warlock', 'Wizard'],
  'Conjure Minor Elementals (2024)': ['Druid', 'Wizard'],
  'Fount of Moonlight': ['Bard', 'Druid'],

  // 5th-Level
  'Wall of Force': ['Wizard'],
  'Cone of Cold': ['Druid', 'Sorcerer', 'Wizard'],
  'Animate Objects': ['Artificer', 'Bard', 'Sorcerer', 'Wizard'],
  'Greater Restoration': ['Artificer', 'Bard', 'Cleric', 'Druid', 'Paladin', 'Ranger'],
  'Mass Cure Wounds': ['Bard', 'Cleric', 'Druid'],
  'Mass Cure Wounds (2024)': ['Bard', 'Cleric', 'Druid'],
  'Hold Monster': ['Bard', 'Sorcerer', 'Warlock', 'Wizard'],
  'Destructive Wave': ['Paladin'],
  'Raise Dead': ['Bard', 'Cleric', 'Paladin'],
  'Synaptic Static': ['Bard', 'Sorcerer', 'Warlock', 'Wizard'],
  'Steel Wind Strike': ['Ranger', 'Wizard'],
  'Summon Draconic Spirit': ['Druid', 'Sorcerer', 'Wizard'],
  "Jallarzi's Storm of Radiance": ['Warlock', 'Wizard'],
  "Yolande's Regal Presence": ['Bard', 'Wizard'],
  'Songal’s Elemental Suffusion': ['Druid', 'Sorcerer', 'Wizard'],

  // 6th-Level
  Disintegrate: ['Sorcerer', 'Wizard'],
  'Chain Lightning': ['Sorcerer', 'Wizard'],
  Heal: ['Cleric', 'Druid'],
  'Globe of Invulnerability': ['Sorcerer', 'Wizard'],
  "Heroes' Feast": ['Bard', 'Cleric', 'Druid'],
  "Tasha's Bubbling Cauldron": ['Warlock', 'Wizard'],

  // 7th-Level
  Forcecage: ['Bard', 'Warlock', 'Wizard'],
  'Forcecage (2024)': ['Bard', 'Warlock', 'Wizard'],
  Teleport: ['Bard', 'Sorcerer', 'Wizard'],
  'Plane Shift': ['Cleric', 'Druid', 'Sorcerer', 'Warlock', 'Wizard'],
  Simulacrum: ['Wizard'],
  'Crown of Stars': ['Sorcerer', 'Warlock', 'Wizard'],

  // 8th-Level
  Maze: ['Wizard'],
  'Mind Blank': ['Bard', 'Wizard'],
  Sunburst: ['Cleric', 'Druid', 'Sorcerer', 'Wizard'],
  'Holy Aura': ['Cleric'],
  'Dark Star': ['Wizard'],
  Befuddlement: ['Bard', 'Druid', 'Warlock', 'Wizard'],

  // 9th-Level
  Wish: ['Sorcerer', 'Wizard'],
  'Meteor Swarm': ['Sorcerer', 'Wizard'],
  'True Polymorph': ['Bard', 'Warlock', 'Wizard'],
  Foresight: ['Bard', 'Druid', 'Warlock', 'Wizard'],
  'Mass Heal': ['Cleric'],
  'Power Word Kill': ['Bard', 'Sorcerer', 'Warlock', 'Wizard'],
  'Psychic Scream': ['Bard', 'Sorcerer', 'Warlock', 'Wizard'],
  'Blade of Disaster': ['Sorcerer', 'Warlock', 'Wizard'],
};

/**
 * Official Pathfinder 1e class spell lists.
 */
const PF1E_SPELL_CLASSES: Record<string, string[]> = {
  // 0th Level
  'Acid Splash': ['Inquisitor', 'Magus', 'Sorcerer', 'Summoner', 'Wizard'],
  'Detect Magic': [
    'Bard',
    'Cleric',
    'Druid',
    'Inquisitor',
    'Magus',
    'Oracle',
    'Sorcerer',
    'Summoner',
    'Witch',
    'Wizard',
  ],
  Guidance: ['Cleric', 'Druid', 'Inquisitor', 'Oracle', 'Summoner', 'Witch'],
  Light: [
    'Bard',
    'Cleric',
    'Druid',
    'Inquisitor',
    'Magus',
    'Oracle',
    'Sorcerer',
    'Summoner',
    'Witch',
    'Wizard',
  ],
  'Ray of Frost': ['Magus', 'Sorcerer', 'Wizard'],
  Stabilize: ['Cleric', 'Druid', 'Inquisitor', 'Oracle', 'Witch'],
  Daze: ['Bard', 'Inquisitor', 'Magus', 'Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  Prestidigitation: ['Bard', 'Magus', 'Sorcerer', 'Wizard'],

  // 1st Level
  'Shocking Grasp': ['Magus', 'Sorcerer', 'Wizard'],
  'Magic Missile': ['Magus', 'Sorcerer', 'Wizard'],
  'Shield (PF1e)': ['Alchemist', 'Magus', 'Sorcerer', 'Summoner', 'Wizard'],
  Grease: ['Bard', 'Magus', 'Sorcerer', 'Summoner', 'Wizard'],
  'Mage Armor': ['Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  'Cure Light Wounds': [
    'Alchemist',
    'Bard',
    'Cleric',
    'Druid',
    'Inquisitor',
    'Oracle',
    'Paladin',
    'Ranger',
    'Witch',
  ],
  'Color Spray': ['Magus', 'Sorcerer', 'Wizard'],
  'Enlarge Person': ['Alchemist', 'Magus', 'Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  Bless: ['Cleric', 'Inquisitor', 'Oracle', 'Paladin'],
  'Divine Favor': ['Cleric', 'Inquisitor', 'Oracle', 'Paladin'],
  Entangle: ['Druid', 'Ranger'],
  'Shield of Faith': ['Cleric', 'Inquisitor', 'Oracle'],
  Snowball: ['Druid', 'Magus', 'Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  Vanish: ['Bard', 'Magus', 'Sorcerer', 'Wizard'],
  'Lead Blades': ['Ranger'],
  'Gravity Bow': ['Ranger', 'Sorcerer', 'Wizard'],
  'Infernal Healing': ['Cleric', 'Magus', 'Oracle', 'Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  'Ill Omen': ['Witch'],

  // 2nd Level
  Glitterdust: ['Bard', 'Magus', 'Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  'Mirror Image': ['Bard', 'Magus', 'Sorcerer', 'Wizard'],
  Invisibility: ['Alchemist', 'Bard', 'Inquisitor', 'Magus', 'Sorcerer', 'Summoner', 'Wizard'],
  'Scorching Ray': ['Magus', 'Sorcerer', 'Wizard'],
  Web: ['Magus', 'Sorcerer', 'Witch', 'Wizard'],
  'Resist Energy': [
    'Alchemist',
    'Cleric',
    'Druid',
    'Inquisitor',
    'Oracle',
    'Paladin',
    'Ranger',
    'Sorcerer',
    'Summoner',
    'Wizard',
  ],
  Barkskin: ['Alchemist', 'Druid', 'Ranger', 'Summoner'],
  'See Invisibility': ['Alchemist', 'Bard', 'Inquisitor', 'Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  Silence: ['Bard', 'Cleric', 'Inquisitor', 'Oracle'],
  'Create Pit': ['Sorcerer', 'Summoner', 'Wizard'],
  'Bladed Dash': ['Bard', 'Magus'],
  'Frigid Touch': ['Druid', 'Magus', 'Sorcerer', 'Wizard'],

  // 3rd Level
  Fireball: ['Magus', 'Sorcerer', 'Wizard'],
  Haste: ['Alchemist', 'Bard', 'Magus', 'Sorcerer', 'Summoner', 'Wizard'],
  Fly: ['Alchemist', 'Magus', 'Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  'Dispel Magic': [
    'Bard',
    'Cleric',
    'Druid',
    'Inquisitor',
    'Magus',
    'Oracle',
    'Paladin',
    'Sorcerer',
    'Summoner',
    'Witch',
    'Wizard',
  ],
  'Stinking Cloud': ['Magus', 'Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  Heroism: ['Alchemist', 'Bard', 'Inquisitor', 'Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  Slow: ['Bard', 'Magus', 'Sorcerer', 'Summoner', 'Wizard'],
  'Lightning Bolt': ['Magus', 'Sorcerer', 'Witch', 'Wizard'],
  'Battering Blast': ['Sorcerer', 'Wizard'],
  'Paragon Surge': ['Alchemist', 'Bard', 'Cleric', 'Oracle', 'Sorcerer', 'Witch', 'Wizard'],
  'Synaptic Pulse': ['Bard', 'Sorcerer', 'Wizard'],

  // 4th Level
  'Dimension Door': ['Bard', 'Magus', 'Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  'Greater Invisibility': ['Alchemist', 'Bard', 'Inquisitor', 'Magus', 'Sorcerer', 'Summoner', 'Wizard'],
  'Black Tentacles': ['Magus', 'Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  Enervation: ['Sorcerer', 'Witch', 'Wizard'],
  'Freedom of Movement': [
    'Alchemist',
    'Bard',
    'Cleric',
    'Druid',
    'Inquisitor',
    'Oracle',
    'Ranger',
  ],
  'Death Ward': ['Alchemist', 'Cleric', 'Druid', 'Inquisitor', 'Oracle', 'Paladin', 'Witch'],
  'Blessing of Fervor': ['Cleric', 'Oracle'],
  'Emergency Force Sphere': ['Sorcerer', 'Wizard'],
  'Create Mindscape': ['Bard', 'Sorcerer', 'Witch', 'Wizard'],

  // 5th Level
  'Wall of Force': ['Magus', 'Sorcerer', 'Wizard'],
  Teleport: ['Magus', 'Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  'Cone of Cold': ['Magus', 'Sorcerer', 'Witch', 'Wizard'],
  'Overland Flight': ['Alchemist', 'Magus', 'Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  'Breath of Life': ['Cleric', 'Oracle'],
  'Raise Dead': ['Cleric', 'Oracle', 'Witch'],
  'Icy Prison': ['Sorcerer', 'Wizard'],
  Suffocation: ['Sorcerer', 'Witch', 'Wizard'],

  // 6th Level
  Heal: ['Alchemist', 'Cleric', 'Druid', 'Inquisitor', 'Oracle', 'Witch'],
  Disintegrate: ['Magus', 'Sorcerer', 'Wizard'],
  'Chain Lightning': ['Magus', 'Sorcerer', 'Witch', 'Wizard'],
  'Greater Dispel Magic': [
    'Bard',
    'Cleric',
    'Druid',
    'Inquisitor',
    'Magus',
    'Oracle',
    'Sorcerer',
    'Summoner',
    'Witch',
    'Wizard',
  ],
  Sirocco: ['Druid', 'Magus', 'Sorcerer', 'Wizard'],
  Contingency: ['Sorcerer', 'Wizard'],

  // 7th–9th Level
  'Greater Teleport': ['Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  'Limited Wish': ['Sorcerer', 'Wizard'],
  'Plane Shift': ['Cleric', 'Oracle', 'Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  Maze: ['Sorcerer', 'Summoner', 'Witch', 'Wizard'],
  'Mind Blank': ['Sorcerer', 'Witch', 'Wizard'],
  Sunburst: ['Druid', 'Sorcerer', 'Wizard'],
  Wish: ['Sorcerer', 'Wizard'],
  Miracle: ['Cleric', 'Oracle'],
  'Time Stop': ['Sorcerer', 'Wizard'],
  'Meteor Swarm': ['Sorcerer', 'Wizard'],
  'Overwhelming Presence': ['Bard', 'Cleric', 'Oracle', 'Sorcerer', 'Wizard'],
};

type Pf2eTradition = 'arcane' | 'divine' | 'occult' | 'primal';

const PF2E_CLASS_TRADITIONS: Record<string, Pf2eTradition[]> = {
  Wizard: ['arcane'],
  Magus: ['arcane'],
  'Sorcerer (Arcane)': ['arcane'],
  Cleric: ['divine'],
  Oracle: ['divine'],
  Champion: ['divine'],
  'Sorcerer (Divine)': ['divine'],
  Bard: ['occult'],
  Psychic: ['occult'],
  'Sorcerer (Occult)': ['occult'],
  Druid: ['primal'],
  'Sorcerer (Primal)': ['primal'],
  Witch: ['arcane', 'divine', 'occult', 'primal'],
  Summoner: ['arcane', 'divine', 'occult', 'primal'],
};

/**
 * Official Pathfinder 2e (Remaster) Tradition mapping for every PF2e spell in catalog.
 */
const PF2E_SPELL_TRADITIONS: Record<string, Pf2eTradition[]> = {
  // Cantrips
  'Divine Lance': ['divine'],
  'Electric Arc': ['arcane', 'primal'],
  'Guidance (PF2e)': ['divine', 'occult', 'primal'],
  Ignition: ['arcane', 'primal'],
  Frostbite: ['arcane', 'primal'],
  'Telekinetic Projectile': ['arcane', 'occult'],
  'Void Warp': ['arcane', 'divine', 'occult'],
  'Shield (PF2e)': ['arcane', 'divine', 'occult'],
  'Needle Darts': ['arcane', 'divine', 'occult', 'primal'],
  'Gouging Claw': ['arcane', 'primal'],
  'Caustic Blast': ['arcane', 'primal'],
  'Live Wire': ['arcane', 'primal'],

  // Rank 1
  'Heal (2-Action Font)': ['divine', 'primal'],
  Harm: ['divine'],
  'Force Barrage': ['arcane', 'occult'],
  'Bless (PF2e)': ['divine', 'occult'],
  Fear: ['arcane', 'divine', 'occult', 'primal'],
  'Runic Weapon': ['arcane', 'divine', 'occult'],
  'Sure Strike': ['arcane', 'occult'],
  Soothe: ['occult'],
  'Mystic Armor': ['arcane', 'divine', 'occult', 'primal'],
  Grease: ['arcane', 'primal'],
  'Breathe Fire': ['arcane', 'primal'],
  Tailwind: ['arcane', 'primal'],
  'Command (PF2e)': ['arcane', 'divine', 'occult'],
  'Hydraulic Push': ['arcane', 'primal'],
  'Horizon Thunder Sphere': ['arcane', 'primal'],

  // Rank 2
  'Laughing Fit': ['arcane', 'occult'],
  'Loose Time’s Arrow': ['arcane', 'occult'],
  'Dispel Magic (PF2e)': ['arcane', 'divine', 'occult', 'primal'],
  'Revealing Light': ['arcane', 'divine', 'occult', 'primal'],
  'Invisibility (PF2e)': ['arcane', 'occult'],
  Blur: ['arcane', 'occult'],
  Enlarge: ['arcane', 'primal'],
  'Floating Flame': ['arcane', 'primal'],
  'Blazing Bolt': ['arcane', 'primal'],
  'Sound Body': ['divine', 'occult', 'primal'],

  // Rank 3
  'Fireball (PF2e)': ['arcane', 'primal'],
  'Slow (PF2e)': ['arcane', 'occult', 'primal'],
  'Haste (PF2e)': ['arcane', 'occult', 'primal'],
  'Heroism (PF2e)': ['divine', 'occult'],
  'Lightning Bolt (PF2e)': ['arcane', 'primal'],
  'Roaring Applause': ['arcane', 'divine', 'occult'],
  'Vampiric Feast': ['arcane', 'divine', 'occult'],
  Earthbind: ['arcane', 'primal'],
  'Organ Sight': ['arcane', 'divine', 'occult', 'primal'],

  // Rank 4–5
  'Fly (PF2e)': ['arcane', 'occult', 'primal'],
  Translocate: ['arcane', 'occult'],
  'Wall of Fire (PF2e)': ['arcane', 'primal'],
  'Vision of Death': ['occult'],
  'Vital Beacon': ['divine', 'primal'],
  Synesthesia: ['occult'],
  'Wall of Stone': ['arcane', 'primal'],
  'Cone of Cold (PF2e)': ['arcane', 'primal'],
  'Breath of Life (PF2e)': ['divine'],
  'Cinder Swarm': ['arcane', 'primal'],
  'Shadow Siphon': ['arcane', 'occult'],

  // Rank 6–10
  'Awaken Entropy': ['arcane', 'divine', 'occult'],
  'Chain Lightning (PF2e)': ['arcane', 'primal'],
  'Disintegrate (PF2e)': ['arcane'],
  Truesight: ['arcane', 'divine', 'occult', 'primal'],
  'Dragon Form': ['arcane', 'primal'],
  'Eclipse Burst': ['arcane', 'divine', 'primal'],
  'True Target': ['arcane', 'occult'],
  'Sunburst (PF2e)': ['divine', 'primal'],
  'Divine Decree (Remaster)': ['divine'],
  Quandary: ['arcane', 'occult'],
  'Hidden Mind': ['arcane', 'occult'],
  'Falling Stars': ['arcane', 'primal'],
  'Foresight (PF2e)': ['arcane', 'divine', 'occult'],
  Massacre: ['arcane', 'divine', 'primal'],
  Manifestation: ['arcane', 'divine', 'occult', 'primal'],
  Revival: ['divine', 'primal'],
  Cataclysm: ['arcane', 'primal'],
  'Primal Herd': ['primal'],
  'Avatar of Immortals': ['divine'],
};

const MAX_SPELL_LEVEL_BY_CLASS: Record<GameSystem, Record<string, number>> = {
  '5e-2014': {
    Artificer: 5,
    Barbarian: -1,
    Bard: 9,
    Cleric: 9,
    Druid: 9,
    Fighter: -1,
    Monk: -1,
    Paladin: 5,
    Ranger: 5,
    Rogue: -1,
    Sorcerer: 9,
    Warlock: 9,
    Wizard: 9,
  },
  '5e-2024': {
    Artificer: 5,
    Barbarian: -1,
    Bard: 9,
    Cleric: 9,
    Druid: 9,
    Fighter: -1,
    Monk: -1,
    Paladin: 5,
    Ranger: 5,
    Rogue: -1,
    Sorcerer: 9,
    Warlock: 9,
    Wizard: 9,
  },
  pf1e: {
    Alchemist: 6,
    Barbarian: -1,
    Bard: 6,
    Cleric: 9,
    Druid: 9,
    Fighter: -1,
    Inquisitor: 6,
    Magus: 6,
    Monk: -1,
    Oracle: 9,
    Paladin: 4,
    Ranger: 4,
    Rogue: -1,
    Sorcerer: 9,
    Summoner: 6,
    Witch: 9,
    Wizard: 9,
  },
  pf2e: {
    Alchemist: -1,
    Barbarian: -1,
    Bard: 10,
    Champion: 10,
    Cleric: 10,
    Druid: 10,
    Fighter: -1,
    Magus: 9,
    Monk: -1,
    Oracle: 10,
    Psychic: 10,
    Ranger: -1,
    Rogue: -1,
    'Sorcerer (Arcane)': 10,
    'Sorcerer (Divine)': 10,
    'Sorcerer (Occult)': 10,
    'Sorcerer (Primal)': 10,
    Summoner: 9,
    Witch: 10,
    Wizard: 10,
  },
};

export function getClassesForEdition(system: GameSystem): string[] {
  return CLASSES_BY_EDITION[system] ?? CLASSES_BY_EDITION['5e-2024'];
}

export function getDefaultClassForEdition(system: GameSystem): string {
  return system === 'pf2e' ? 'Sorcerer (Arcane)' : 'Sorcerer';
}

export function getMaxSpellLevelForEdition(system: GameSystem): number {
  return system === 'pf2e' ? 10 : 9;
}

export function getMaxSpellLevelForClass(
  system: GameSystem,
  className: string
): number {
  const table = MAX_SPELL_LEVEL_BY_CLASS[system];
  if (!table) return -1;
  return table[className] ?? -1;
}

export function isSpellcastingClass(
  system: GameSystem,
  className: string
): boolean {
  return getMaxSpellLevelForClass(system, className) >= 0;
}

/**
 * Returns ONLY the catalog spells strictly legal for the given edition, class, and single spell level.
 * If no class is selected or the class is not a spellcaster, returns an empty array.
 */
export function getAllowedSpellsForClass(
  system: GameSystem,
  className: string,
  spellLevel: number
): CatalogSpellEntry[] {
  const trimmedClass = className.trim();
  if (!trimmedClass) return [];
  const maxLvl = getMaxSpellLevelForClass(system, trimmedClass);
  if (maxLvl < 0 || spellLevel > maxLvl || spellLevel < 0) return [];

  const levelSpells = ALL_SPELLS_CATALOG.filter(
    (sp) => sp.system === system && sp.baseLevel === spellLevel
  );

  if (system === '5e-2014' || system === '5e-2024') {
    return levelSpells.filter((sp) => {
      const allowed = DND5E_SPELL_CLASSES[sp.name];
      return Array.isArray(allowed) && allowed.includes(trimmedClass);
    });
  }

  if (system === 'pf1e') {
    return levelSpells.filter((sp) => {
      const allowed = PF1E_SPELL_CLASSES[sp.name];
      return Array.isArray(allowed) && allowed.includes(trimmedClass);
    });
  }

  // PF2e uses Magic Traditions (Arcane / Divine / Occult / Primal)
  const classTraditions = PF2E_CLASS_TRADITIONS[trimmedClass] ?? [];
  if (classTraditions.length === 0) return [];
  return levelSpells.filter((sp) => {
    const spellTraditions = PF2E_SPELL_TRADITIONS[sp.name];
    return (
      Array.isArray(spellTraditions) &&
      spellTraditions.some((t) => classTraditions.includes(t))
    );
  });
}

export function formatSpellLevelTitle(level: number, system: GameSystem): string {
  if (level <= 0) {
    return system === 'pf1e'
      ? '0-Level / Cantrips & Orisons'
      : '0-Level / Cantrips';
  }
  if (system === 'pf2e') {
    return `Rank ${level} Spells`;
  }
  const suffix =
    level === 1 ? 'st' : level === 2 ? 'nd' : level === 3 ? 'rd' : 'th';
  return `${level}${suffix}-Level Spells`;
}

export function formatSpellDamageSummary(spell: {
  damageDice?: string;
  damageType?: string;
  healingDice?: string;
}): string {
  if (spell.damageDice && spell.damageType) {
    return `${spell.damageDice} ${spell.damageType}`;
  }
  if (spell.damageDice) {
    return spell.damageDice;
  }
  if (spell.healingDice) {
    return `${spell.healingDice} healing`;
  }
  return '';
}
