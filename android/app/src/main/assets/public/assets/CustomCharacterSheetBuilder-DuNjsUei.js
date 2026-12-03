import { A as useAuth, F as saveUserCustomSheet, M as deleteUserCustomSheet, N as loadUserCustomSheets, at as X, ct as require_react, j as require_jsx_runtime, n as SYSTEM_LABELS, ot as Download, r as SYSTEM_SHORT_LABELS, st as createLucideIcon, ut as __toESM } from "./rulesMath-BP-sNQAG.js";
import { c as Copy, l as ArrowUp, o as Grid2x2, s as Eraser, t as HOMEBREW_EDITION_ORDER, u as ArrowDown } from "./homebrewEditionSchemas-DXnQCAfP.js";
import { a as Maximize2, c as Check, i as Save, n as ZoomIn, o as ChevronUp, r as Sparkles, s as ChevronLeft, t as ZoomOut } from "./zoom-out-qhy31ATh.js";
import { t as Eye } from "./eye-C06wb8Nk.js";
import { Yt as Plus, _t as ALL_SPELLS_CATALOG, cn as BookOpen, en as LayoutGrid, n as loadOfflineCustomSheets, on as ChevronRight, r as saveOfflineCustomSheets, sn as ChevronDown, t as getOfflineScope, tn as Flame } from "./index-C-6JmyQP.js";
import { t as Printer } from "./printer-Ws51WR7f.js";
import { n as Search, t as Trash2 } from "./trash-2-CuiQ1Vh_.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileDown = createLucideIcon("file-down", [
	["path", {
		d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
		key: "1rqfz7"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "M12 18v-6",
		key: "17g6i2"
	}],
	["path", {
		d: "m9 15 3 3 3-3",
		key: "1npd3o"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FilePlus2 = createLucideIcon("file-plus-2", [
	["path", {
		d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",
		key: "1pf5j1"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "M3 15h6",
		key: "4e2qda"
	}],
	["path", {
		d: "M6 12v6",
		key: "1u72j0"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var GripVertical = createLucideIcon("grip-vertical", [
	["circle", {
		cx: "9",
		cy: "12",
		r: "1",
		key: "1vctgf"
	}],
	["circle", {
		cx: "9",
		cy: "5",
		r: "1",
		key: "hp0tcf"
	}],
	["circle", {
		cx: "9",
		cy: "19",
		r: "1",
		key: "fkjjf6"
	}],
	["circle", {
		cx: "15",
		cy: "12",
		r: "1",
		key: "1tmaij"
	}],
	["circle", {
		cx: "15",
		cy: "5",
		r: "1",
		key: "19l28e"
	}],
	["circle", {
		cx: "15",
		cy: "19",
		r: "1",
		key: "f4zoj3"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var PanelTopClose = createLucideIcon("panel-top-close", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}],
	["path", {
		d: "M3 9h18",
		key: "1pudct"
	}],
	["path", {
		d: "m9 16 3-3 3 3",
		key: "1idcnm"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var PanelTopOpen = createLucideIcon("panel-top-open", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}],
	["path", {
		d: "M3 9h18",
		key: "1pudct"
	}],
	["path", {
		d: "m15 14-3 3-3-3",
		key: "g215vf"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Pencil = createLucideIcon("pencil", [["path", {
	d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
	key: "1a8usu"
}], ["path", {
	d: "m15 5 4 4",
	key: "1mk7zo"
}]]);
// src/data/classSpellLists.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var CLASSES_BY_EDITION = {
	"5e-2014": [
		"Artificer",
		"Barbarian",
		"Bard",
		"Cleric",
		"Druid",
		"Fighter",
		"Monk",
		"Paladin",
		"Ranger",
		"Rogue",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"5e-2024": [
		"Artificer",
		"Barbarian",
		"Bard",
		"Cleric",
		"Druid",
		"Fighter",
		"Monk",
		"Paladin",
		"Ranger",
		"Rogue",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	pf1e: [
		"Alchemist",
		"Barbarian",
		"Bard",
		"Cleric",
		"Druid",
		"Fighter",
		"Inquisitor",
		"Magus",
		"Monk",
		"Oracle",
		"Paladin",
		"Ranger",
		"Rogue",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	pf2e: [
		"Alchemist",
		"Barbarian",
		"Bard",
		"Champion",
		"Cleric",
		"Druid",
		"Fighter",
		"Magus",
		"Monk",
		"Oracle",
		"Psychic",
		"Ranger",
		"Rogue",
		"Sorcerer (Arcane)",
		"Sorcerer (Divine)",
		"Sorcerer (Occult)",
		"Sorcerer (Primal)",
		"Summoner",
		"Witch",
		"Wizard"
	]
};
/**
* Official D&D 5e (2014) & 5.5e (2024) spell-to-class ruleset mapping.
* Ensures e.g. Sorcerer never sees Cleric/Paladin spells and vice versa.
*/
var DND5E_SPELL_CLASSES = {
	"Fire Bolt": [
		"Artificer",
		"Sorcerer",
		"Wizard"
	],
	"Mage Hand": [
		"Artificer",
		"Bard",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Sacred Flame": ["Cleric"],
	"Eldritch Blast": ["Warlock"],
	Guidance: [
		"Artificer",
		"Cleric",
		"Druid"
	],
	"Minor Illusion": [
		"Bard",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	Prestidigitation: [
		"Artificer",
		"Bard",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Ray of Frost": [
		"Artificer",
		"Sorcerer",
		"Wizard"
	],
	"Chill Touch": [
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Shocking Grasp": [
		"Artificer",
		"Sorcerer",
		"Wizard"
	],
	"Vicious Mockery": ["Bard"],
	Shillelagh: ["Druid"],
	"Thorn Whip": ["Artificer", "Druid"],
	"Toll the Dead": [
		"Cleric",
		"Warlock",
		"Wizard"
	],
	"Booming Blade": [
		"Artificer",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Green-Flame Blade": [
		"Artificer",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Mind Sliver": [
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	Frostbite: [
		"Artificer",
		"Druid",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"True Strike (2024)": [
		"Bard",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Starry Wisp": ["Bard", "Druid"],
	"Sorcerous Burst": ["Sorcerer"],
	Elementalism: [
		"Druid",
		"Sorcerer",
		"Wizard"
	],
	"Magic Missile": ["Sorcerer", "Wizard"],
	Shield: ["Sorcerer", "Wizard"],
	"Guiding Bolt": ["Cleric"],
	"Healing Word": [
		"Bard",
		"Cleric",
		"Druid"
	],
	"Healing Word (2024)": [
		"Bard",
		"Cleric",
		"Druid"
	],
	"Cure Wounds": [
		"Artificer",
		"Bard",
		"Cleric",
		"Druid",
		"Paladin",
		"Ranger"
	],
	"Cure Wounds (2024)": [
		"Artificer",
		"Bard",
		"Cleric",
		"Druid",
		"Paladin",
		"Ranger"
	],
	Bless: ["Cleric", "Paladin"],
	Bane: [
		"Bard",
		"Cleric",
		"Warlock"
	],
	"Burning Hands": ["Sorcerer", "Wizard"],
	Thunderwave: [
		"Bard",
		"Druid",
		"Sorcerer",
		"Wizard"
	],
	"Faerie Fire": [
		"Artificer",
		"Bard",
		"Druid"
	],
	Entangle: ["Druid", "Ranger"],
	"Find Familiar": ["Wizard"],
	"Detect Magic": [
		"Artificer",
		"Bard",
		"Cleric",
		"Druid",
		"Paladin",
		"Ranger",
		"Sorcerer",
		"Wizard"
	],
	Identify: [
		"Artificer",
		"Bard",
		"Wizard"
	],
	"Mage Armor": ["Sorcerer", "Wizard"],
	Hex: ["Warlock"],
	"Hunter's Mark": ["Ranger"],
	"Armor of Agathys": ["Warlock"],
	Command: [
		"Bard",
		"Cleric",
		"Paladin"
	],
	"Inflict Wounds": ["Cleric"],
	Sleep: [
		"Bard",
		"Sorcerer",
		"Wizard"
	],
	"Sleep (2024)": [
		"Bard",
		"Sorcerer",
		"Wizard"
	],
	Goodberry: ["Druid", "Ranger"],
	"Absorb Elements": [
		"Artificer",
		"Druid",
		"Ranger",
		"Sorcerer",
		"Wizard"
	],
	"Ice Knife": [
		"Druid",
		"Sorcerer",
		"Wizard"
	],
	"Zephyr Strike": ["Ranger"],
	"Silvery Barbs": [
		"Bard",
		"Sorcerer",
		"Wizard"
	],
	"Silvery Barbs (Compat)": [
		"Bard",
		"Sorcerer",
		"Wizard"
	],
	"Gift of Alacrity": ["Wizard"],
	"Frost Fingers": ["Wizard"],
	"Jim's Magic Missile": ["Wizard"],
	"Searing Smite (2024)": ["Paladin"],
	"Divine Smite (2024)": ["Paladin"],
	"Chromatic Orb (2024)": ["Sorcerer", "Wizard"],
	"Witch Bolt (2024)": [
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Spellfire Flare": ["Sorcerer", "Wizard"],
	"Misty Step": [
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Hold Person": [
		"Bard",
		"Cleric",
		"Druid",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Spiritual Weapon": ["Cleric"],
	"Spiritual Weapon (2024)": ["Cleric"],
	Web: [
		"Artificer",
		"Sorcerer",
		"Wizard"
	],
	"Scorching Ray": ["Sorcerer", "Wizard"],
	Shatter: [
		"Bard",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	Invisibility: [
		"Artificer",
		"Bard",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Mirror Image": [
		"Bard",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Pass without Trace": ["Druid", "Ranger"],
	"Spike Growth": ["Druid", "Ranger"],
	"Heat Metal": [
		"Artificer",
		"Bard",
		"Druid"
	],
	Aid: [
		"Artificer",
		"Bard",
		"Cleric",
		"Druid",
		"Paladin",
		"Ranger"
	],
	"Lesser Restoration": [
		"Artificer",
		"Bard",
		"Cleric",
		"Druid",
		"Paladin",
		"Ranger"
	],
	Moonbeam: ["Druid"],
	"Shadow Blade": [
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Tasha's Mind Whip": ["Sorcerer", "Wizard"],
	"Vortex Warp": [
		"Artificer",
		"Sorcerer",
		"Wizard"
	],
	"Rime's Binding Ice": ["Sorcerer", "Wizard"],
	"Spray of Cards": [
		"Bard",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Shining Smite": ["Paladin"],
	"Prayer of Healing (2024)": ["Cleric", "Paladin"],
	"Homunculus Servant (2024)": ["Artificer"],
	Fireball: ["Sorcerer", "Wizard"],
	Counterspell: [
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Counterspell (2024)": [
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Dispel Magic": [
		"Artificer",
		"Bard",
		"Cleric",
		"Druid",
		"Paladin",
		"Ranger",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Spirit Guardians": ["Cleric"],
	Haste: [
		"Artificer",
		"Sorcerer",
		"Wizard"
	],
	Fly: [
		"Artificer",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	Revivify: [
		"Artificer",
		"Cleric",
		"Druid",
		"Paladin",
		"Ranger"
	],
	"Hypnotic Pattern": [
		"Bard",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	Slow: [
		"Bard",
		"Sorcerer",
		"Wizard"
	],
	"Lightning Bolt": ["Sorcerer", "Wizard"],
	"Leomund's Tiny Hut": ["Bard", "Wizard"],
	"Mass Healing Word": ["Bard", "Cleric"],
	"Hunger of Hadar": ["Warlock"],
	"Summon Fey": [
		"Druid",
		"Ranger",
		"Warlock",
		"Wizard"
	],
	"Ashardalon's Stride": [
		"Artificer",
		"Ranger",
		"Sorcerer",
		"Wizard"
	],
	"Conjure Animals (2024)": ["Druid", "Ranger"],
	Polymorph: [
		"Bard",
		"Druid",
		"Sorcerer",
		"Wizard"
	],
	"Dimension Door": [
		"Bard",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Greater Invisibility": [
		"Bard",
		"Sorcerer",
		"Wizard"
	],
	Banishment: [
		"Cleric",
		"Paladin",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Wall of Fire": [
		"Druid",
		"Sorcerer",
		"Wizard"
	],
	"Death Ward": ["Cleric", "Paladin"],
	Blight: [
		"Druid",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Sickening Radiance": [
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Find Greater Steed": ["Paladin"],
	"Raulothim's Psychic Lance": [
		"Bard",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Summon Aberration": ["Warlock", "Wizard"],
	"Conjure Minor Elementals (2024)": ["Druid", "Wizard"],
	"Fount of Moonlight": ["Bard", "Druid"],
	"Wall of Force": ["Wizard"],
	"Cone of Cold": [
		"Druid",
		"Sorcerer",
		"Wizard"
	],
	"Animate Objects": [
		"Artificer",
		"Bard",
		"Sorcerer",
		"Wizard"
	],
	"Greater Restoration": [
		"Artificer",
		"Bard",
		"Cleric",
		"Druid",
		"Paladin",
		"Ranger"
	],
	"Mass Cure Wounds": [
		"Bard",
		"Cleric",
		"Druid"
	],
	"Mass Cure Wounds (2024)": [
		"Bard",
		"Cleric",
		"Druid"
	],
	"Hold Monster": [
		"Bard",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Destructive Wave": ["Paladin"],
	"Raise Dead": [
		"Bard",
		"Cleric",
		"Paladin"
	],
	"Synaptic Static": [
		"Bard",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Steel Wind Strike": ["Ranger", "Wizard"],
	"Summon Draconic Spirit": [
		"Druid",
		"Sorcerer",
		"Wizard"
	],
	"Jallarzi's Storm of Radiance": ["Warlock", "Wizard"],
	"Yolande's Regal Presence": ["Bard", "Wizard"],
	"Songal’s Elemental Suffusion": [
		"Druid",
		"Sorcerer",
		"Wizard"
	],
	Disintegrate: ["Sorcerer", "Wizard"],
	"Chain Lightning": ["Sorcerer", "Wizard"],
	Heal: ["Cleric", "Druid"],
	"Globe of Invulnerability": ["Sorcerer", "Wizard"],
	"Heroes' Feast": [
		"Bard",
		"Cleric",
		"Druid"
	],
	"Tasha's Bubbling Cauldron": ["Warlock", "Wizard"],
	Forcecage: [
		"Bard",
		"Warlock",
		"Wizard"
	],
	"Forcecage (2024)": [
		"Bard",
		"Warlock",
		"Wizard"
	],
	Teleport: [
		"Bard",
		"Sorcerer",
		"Wizard"
	],
	"Plane Shift": [
		"Cleric",
		"Druid",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	Simulacrum: ["Wizard"],
	"Crown of Stars": [
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	Maze: ["Wizard"],
	"Mind Blank": ["Bard", "Wizard"],
	Sunburst: [
		"Cleric",
		"Druid",
		"Sorcerer",
		"Wizard"
	],
	"Holy Aura": ["Cleric"],
	"Dark Star": ["Wizard"],
	Befuddlement: [
		"Bard",
		"Druid",
		"Warlock",
		"Wizard"
	],
	Wish: ["Sorcerer", "Wizard"],
	"Meteor Swarm": ["Sorcerer", "Wizard"],
	"True Polymorph": [
		"Bard",
		"Warlock",
		"Wizard"
	],
	Foresight: [
		"Bard",
		"Druid",
		"Warlock",
		"Wizard"
	],
	"Mass Heal": ["Cleric"],
	"Power Word Kill": [
		"Bard",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Psychic Scream": [
		"Bard",
		"Sorcerer",
		"Warlock",
		"Wizard"
	],
	"Blade of Disaster": [
		"Sorcerer",
		"Warlock",
		"Wizard"
	]
};
/**
* Official Pathfinder 1e class spell lists.
*/
var PF1E_SPELL_CLASSES = {
	"Acid Splash": [
		"Inquisitor",
		"Magus",
		"Sorcerer",
		"Summoner",
		"Wizard"
	],
	"Detect Magic": [
		"Bard",
		"Cleric",
		"Druid",
		"Inquisitor",
		"Magus",
		"Oracle",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	Guidance: [
		"Cleric",
		"Druid",
		"Inquisitor",
		"Oracle",
		"Summoner",
		"Witch"
	],
	Light: [
		"Bard",
		"Cleric",
		"Druid",
		"Inquisitor",
		"Magus",
		"Oracle",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	"Ray of Frost": [
		"Magus",
		"Sorcerer",
		"Wizard"
	],
	Stabilize: [
		"Cleric",
		"Druid",
		"Inquisitor",
		"Oracle",
		"Witch"
	],
	Daze: [
		"Bard",
		"Inquisitor",
		"Magus",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	Prestidigitation: [
		"Bard",
		"Magus",
		"Sorcerer",
		"Wizard"
	],
	"Shocking Grasp": [
		"Magus",
		"Sorcerer",
		"Wizard"
	],
	"Magic Missile": [
		"Magus",
		"Sorcerer",
		"Wizard"
	],
	"Shield (PF1e)": [
		"Alchemist",
		"Magus",
		"Sorcerer",
		"Summoner",
		"Wizard"
	],
	Grease: [
		"Bard",
		"Magus",
		"Sorcerer",
		"Summoner",
		"Wizard"
	],
	"Mage Armor": [
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	"Cure Light Wounds": [
		"Alchemist",
		"Bard",
		"Cleric",
		"Druid",
		"Inquisitor",
		"Oracle",
		"Paladin",
		"Ranger",
		"Witch"
	],
	"Color Spray": [
		"Magus",
		"Sorcerer",
		"Wizard"
	],
	"Enlarge Person": [
		"Alchemist",
		"Magus",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	Bless: [
		"Cleric",
		"Inquisitor",
		"Oracle",
		"Paladin"
	],
	"Divine Favor": [
		"Cleric",
		"Inquisitor",
		"Oracle",
		"Paladin"
	],
	Entangle: ["Druid", "Ranger"],
	"Shield of Faith": [
		"Cleric",
		"Inquisitor",
		"Oracle"
	],
	Snowball: [
		"Druid",
		"Magus",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	Vanish: [
		"Bard",
		"Magus",
		"Sorcerer",
		"Wizard"
	],
	"Lead Blades": ["Ranger"],
	"Gravity Bow": [
		"Ranger",
		"Sorcerer",
		"Wizard"
	],
	"Infernal Healing": [
		"Cleric",
		"Magus",
		"Oracle",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	"Ill Omen": ["Witch"],
	Glitterdust: [
		"Bard",
		"Magus",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	"Mirror Image": [
		"Bard",
		"Magus",
		"Sorcerer",
		"Wizard"
	],
	Invisibility: [
		"Alchemist",
		"Bard",
		"Inquisitor",
		"Magus",
		"Sorcerer",
		"Summoner",
		"Wizard"
	],
	"Scorching Ray": [
		"Magus",
		"Sorcerer",
		"Wizard"
	],
	Web: [
		"Magus",
		"Sorcerer",
		"Witch",
		"Wizard"
	],
	"Resist Energy": [
		"Alchemist",
		"Cleric",
		"Druid",
		"Inquisitor",
		"Oracle",
		"Paladin",
		"Ranger",
		"Sorcerer",
		"Summoner",
		"Wizard"
	],
	Barkskin: [
		"Alchemist",
		"Druid",
		"Ranger",
		"Summoner"
	],
	"See Invisibility": [
		"Alchemist",
		"Bard",
		"Inquisitor",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	Silence: [
		"Bard",
		"Cleric",
		"Inquisitor",
		"Oracle"
	],
	"Create Pit": [
		"Sorcerer",
		"Summoner",
		"Wizard"
	],
	"Bladed Dash": ["Bard", "Magus"],
	"Frigid Touch": [
		"Druid",
		"Magus",
		"Sorcerer",
		"Wizard"
	],
	Fireball: [
		"Magus",
		"Sorcerer",
		"Wizard"
	],
	Haste: [
		"Alchemist",
		"Bard",
		"Magus",
		"Sorcerer",
		"Summoner",
		"Wizard"
	],
	Fly: [
		"Alchemist",
		"Magus",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	"Dispel Magic": [
		"Bard",
		"Cleric",
		"Druid",
		"Inquisitor",
		"Magus",
		"Oracle",
		"Paladin",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	"Stinking Cloud": [
		"Magus",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	Heroism: [
		"Alchemist",
		"Bard",
		"Inquisitor",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	Slow: [
		"Bard",
		"Magus",
		"Sorcerer",
		"Summoner",
		"Wizard"
	],
	"Lightning Bolt": [
		"Magus",
		"Sorcerer",
		"Witch",
		"Wizard"
	],
	"Battering Blast": ["Sorcerer", "Wizard"],
	"Paragon Surge": [
		"Alchemist",
		"Bard",
		"Cleric",
		"Oracle",
		"Sorcerer",
		"Witch",
		"Wizard"
	],
	"Synaptic Pulse": [
		"Bard",
		"Sorcerer",
		"Wizard"
	],
	"Dimension Door": [
		"Bard",
		"Magus",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	"Greater Invisibility": [
		"Alchemist",
		"Bard",
		"Inquisitor",
		"Magus",
		"Sorcerer",
		"Summoner",
		"Wizard"
	],
	"Black Tentacles": [
		"Magus",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	Enervation: [
		"Sorcerer",
		"Witch",
		"Wizard"
	],
	"Freedom of Movement": [
		"Alchemist",
		"Bard",
		"Cleric",
		"Druid",
		"Inquisitor",
		"Oracle",
		"Ranger"
	],
	"Death Ward": [
		"Alchemist",
		"Cleric",
		"Druid",
		"Inquisitor",
		"Oracle",
		"Paladin",
		"Witch"
	],
	"Blessing of Fervor": ["Cleric", "Oracle"],
	"Emergency Force Sphere": ["Sorcerer", "Wizard"],
	"Create Mindscape": [
		"Bard",
		"Sorcerer",
		"Witch",
		"Wizard"
	],
	"Wall of Force": [
		"Magus",
		"Sorcerer",
		"Wizard"
	],
	Teleport: [
		"Magus",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	"Cone of Cold": [
		"Magus",
		"Sorcerer",
		"Witch",
		"Wizard"
	],
	"Overland Flight": [
		"Alchemist",
		"Magus",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	"Breath of Life": ["Cleric", "Oracle"],
	"Raise Dead": [
		"Cleric",
		"Oracle",
		"Witch"
	],
	"Icy Prison": ["Sorcerer", "Wizard"],
	Suffocation: [
		"Sorcerer",
		"Witch",
		"Wizard"
	],
	Heal: [
		"Alchemist",
		"Cleric",
		"Druid",
		"Inquisitor",
		"Oracle",
		"Witch"
	],
	Disintegrate: [
		"Magus",
		"Sorcerer",
		"Wizard"
	],
	"Chain Lightning": [
		"Magus",
		"Sorcerer",
		"Witch",
		"Wizard"
	],
	"Greater Dispel Magic": [
		"Bard",
		"Cleric",
		"Druid",
		"Inquisitor",
		"Magus",
		"Oracle",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	Sirocco: [
		"Druid",
		"Magus",
		"Sorcerer",
		"Wizard"
	],
	Contingency: ["Sorcerer", "Wizard"],
	"Greater Teleport": [
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	"Limited Wish": ["Sorcerer", "Wizard"],
	"Plane Shift": [
		"Cleric",
		"Oracle",
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	Maze: [
		"Sorcerer",
		"Summoner",
		"Witch",
		"Wizard"
	],
	"Mind Blank": [
		"Sorcerer",
		"Witch",
		"Wizard"
	],
	Sunburst: [
		"Druid",
		"Sorcerer",
		"Wizard"
	],
	Wish: ["Sorcerer", "Wizard"],
	Miracle: ["Cleric", "Oracle"],
	"Time Stop": ["Sorcerer", "Wizard"],
	"Meteor Swarm": ["Sorcerer", "Wizard"],
	"Overwhelming Presence": [
		"Bard",
		"Cleric",
		"Oracle",
		"Sorcerer",
		"Wizard"
	]
};
var PF2E_CLASS_TRADITIONS = {
	Wizard: ["arcane"],
	Magus: ["arcane"],
	"Sorcerer (Arcane)": ["arcane"],
	Cleric: ["divine"],
	Oracle: ["divine"],
	Champion: ["divine"],
	"Sorcerer (Divine)": ["divine"],
	Bard: ["occult"],
	Psychic: ["occult"],
	"Sorcerer (Occult)": ["occult"],
	Druid: ["primal"],
	"Sorcerer (Primal)": ["primal"],
	Witch: [
		"arcane",
		"divine",
		"occult",
		"primal"
	],
	Summoner: [
		"arcane",
		"divine",
		"occult",
		"primal"
	]
};
/**
* Official Pathfinder 2e (Remaster) Tradition mapping for every PF2e spell in catalog.
*/
var PF2E_SPELL_TRADITIONS = {
	"Divine Lance": ["divine"],
	"Electric Arc": ["arcane", "primal"],
	"Guidance (PF2e)": [
		"divine",
		"occult",
		"primal"
	],
	Ignition: ["arcane", "primal"],
	Frostbite: ["arcane", "primal"],
	"Telekinetic Projectile": ["arcane", "occult"],
	"Void Warp": [
		"arcane",
		"divine",
		"occult"
	],
	"Shield (PF2e)": [
		"arcane",
		"divine",
		"occult"
	],
	"Needle Darts": [
		"arcane",
		"divine",
		"occult",
		"primal"
	],
	"Gouging Claw": ["arcane", "primal"],
	"Caustic Blast": ["arcane", "primal"],
	"Live Wire": ["arcane", "primal"],
	"Heal (2-Action Font)": ["divine", "primal"],
	Harm: ["divine"],
	"Force Barrage": ["arcane", "occult"],
	"Bless (PF2e)": ["divine", "occult"],
	Fear: [
		"arcane",
		"divine",
		"occult",
		"primal"
	],
	"Runic Weapon": [
		"arcane",
		"divine",
		"occult"
	],
	"Sure Strike": ["arcane", "occult"],
	Soothe: ["occult"],
	"Mystic Armor": [
		"arcane",
		"divine",
		"occult",
		"primal"
	],
	Grease: ["arcane", "primal"],
	"Breathe Fire": ["arcane", "primal"],
	Tailwind: ["arcane", "primal"],
	"Command (PF2e)": [
		"arcane",
		"divine",
		"occult"
	],
	"Hydraulic Push": ["arcane", "primal"],
	"Horizon Thunder Sphere": ["arcane", "primal"],
	"Laughing Fit": ["arcane", "occult"],
	"Loose Time’s Arrow": ["arcane", "occult"],
	"Dispel Magic (PF2e)": [
		"arcane",
		"divine",
		"occult",
		"primal"
	],
	"Revealing Light": [
		"arcane",
		"divine",
		"occult",
		"primal"
	],
	"Invisibility (PF2e)": ["arcane", "occult"],
	Blur: ["arcane", "occult"],
	Enlarge: ["arcane", "primal"],
	"Floating Flame": ["arcane", "primal"],
	"Blazing Bolt": ["arcane", "primal"],
	"Sound Body": [
		"divine",
		"occult",
		"primal"
	],
	"Fireball (PF2e)": ["arcane", "primal"],
	"Slow (PF2e)": [
		"arcane",
		"occult",
		"primal"
	],
	"Haste (PF2e)": [
		"arcane",
		"occult",
		"primal"
	],
	"Heroism (PF2e)": ["divine", "occult"],
	"Lightning Bolt (PF2e)": ["arcane", "primal"],
	"Roaring Applause": [
		"arcane",
		"divine",
		"occult"
	],
	"Vampiric Feast": [
		"arcane",
		"divine",
		"occult"
	],
	Earthbind: ["arcane", "primal"],
	"Organ Sight": [
		"arcane",
		"divine",
		"occult",
		"primal"
	],
	"Fly (PF2e)": [
		"arcane",
		"occult",
		"primal"
	],
	Translocate: ["arcane", "occult"],
	"Wall of Fire (PF2e)": ["arcane", "primal"],
	"Vision of Death": ["occult"],
	"Vital Beacon": ["divine", "primal"],
	Synesthesia: ["occult"],
	"Wall of Stone": ["arcane", "primal"],
	"Cone of Cold (PF2e)": ["arcane", "primal"],
	"Breath of Life (PF2e)": ["divine"],
	"Cinder Swarm": ["arcane", "primal"],
	"Shadow Siphon": ["arcane", "occult"],
	"Awaken Entropy": [
		"arcane",
		"divine",
		"occult"
	],
	"Chain Lightning (PF2e)": ["arcane", "primal"],
	"Disintegrate (PF2e)": ["arcane"],
	Truesight: [
		"arcane",
		"divine",
		"occult",
		"primal"
	],
	"Dragon Form": ["arcane", "primal"],
	"Eclipse Burst": [
		"arcane",
		"divine",
		"primal"
	],
	"True Target": ["arcane", "occult"],
	"Sunburst (PF2e)": ["divine", "primal"],
	"Divine Decree (Remaster)": ["divine"],
	Quandary: ["arcane", "occult"],
	"Hidden Mind": ["arcane", "occult"],
	"Falling Stars": ["arcane", "primal"],
	"Foresight (PF2e)": [
		"arcane",
		"divine",
		"occult"
	],
	Massacre: [
		"arcane",
		"divine",
		"primal"
	],
	Manifestation: [
		"arcane",
		"divine",
		"occult",
		"primal"
	],
	Revival: ["divine", "primal"],
	Cataclysm: ["arcane", "primal"],
	"Primal Herd": ["primal"],
	"Avatar of Immortals": ["divine"]
};
var MAX_SPELL_LEVEL_BY_CLASS = {
	"5e-2014": {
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
		Wizard: 9
	},
	"5e-2024": {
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
		Wizard: 9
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
		Wizard: 9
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
		"Sorcerer (Arcane)": 10,
		"Sorcerer (Divine)": 10,
		"Sorcerer (Occult)": 10,
		"Sorcerer (Primal)": 10,
		Summoner: 9,
		Witch: 10,
		Wizard: 10
	}
};
function getClassesForEdition(system) {
	return CLASSES_BY_EDITION[system] ?? CLASSES_BY_EDITION["5e-2024"];
}
function getDefaultClassForEdition(system) {
	return system === "pf2e" ? "Sorcerer (Arcane)" : "Sorcerer";
}
function getMaxSpellLevelForEdition(system) {
	return system === "pf2e" ? 10 : 9;
}
function getMaxSpellLevelForClass(system, className) {
	const table = MAX_SPELL_LEVEL_BY_CLASS[system];
	if (!table) return -1;
	return table[className] ?? -1;
}
function isSpellcastingClass(system, className) {
	return getMaxSpellLevelForClass(system, className) >= 0;
}
/**
* Returns ONLY the catalog spells strictly legal for the given edition, class, and single spell level.
* If no class is selected or the class is not a spellcaster, returns an empty array.
*/
function getAllowedSpellsForClass(system, className, spellLevel) {
	const trimmedClass = className.trim();
	if (!trimmedClass) return [];
	const maxLvl = getMaxSpellLevelForClass(system, trimmedClass);
	if (maxLvl < 0 || spellLevel > maxLvl || spellLevel < 0) return [];
	const levelSpells = ALL_SPELLS_CATALOG.filter((sp) => sp.system === system && sp.baseLevel === spellLevel);
	if (system === "5e-2014" || system === "5e-2024") return levelSpells.filter((sp) => {
		const allowed = DND5E_SPELL_CLASSES[sp.name];
		return Array.isArray(allowed) && allowed.includes(trimmedClass);
	});
	if (system === "pf1e") return levelSpells.filter((sp) => {
		const allowed = PF1E_SPELL_CLASSES[sp.name];
		return Array.isArray(allowed) && allowed.includes(trimmedClass);
	});
	const classTraditions = PF2E_CLASS_TRADITIONS[trimmedClass] ?? [];
	if (classTraditions.length === 0) return [];
	return levelSpells.filter((sp) => {
		const spellTraditions = PF2E_SPELL_TRADITIONS[sp.name];
		return Array.isArray(spellTraditions) && spellTraditions.some((t) => classTraditions.includes(t));
	});
}
function formatSpellLevelTitle(level, system) {
	if (level <= 0) return system === "pf1e" ? "0-Level / Cantrips & Orisons" : "0-Level / Cantrips";
	if (system === "pf2e") return `Rank ${level} Spells`;
	return `${level}${level === 1 ? "st" : level === 2 ? "nd" : level === 3 ? "rd" : "th"}-Level Spells`;
}
function formatSpellDamageSummary(spell) {
	if (spell.damageDice && spell.damageType) return `${spell.damageDice} ${spell.damageType}`;
	if (spell.damageDice) return spell.damageDice;
	if (spell.healingDice) return `${spell.healingDice} healing`;
	return "";
}
// src/utils/customSheetBlocks.ts
/**
* Widget sizes on the 4-column sheet grid with ½-unit half-snap precision.
*/
var WIDGET_SIZE_PRESETS = [
	{
		label: "0.5×1",
		colSpan: .5,
		rowSpan: 1
	},
	{
		label: "1×0.5",
		colSpan: 1,
		rowSpan: .5
	},
	{
		label: "1×1",
		colSpan: 1,
		rowSpan: 1
	},
	{
		label: "1.5×1",
		colSpan: 1.5,
		rowSpan: 1
	},
	{
		label: "1.5×1.5",
		colSpan: 1.5,
		rowSpan: 1.5
	},
	{
		label: "1.5×2",
		colSpan: 1.5,
		rowSpan: 2
	},
	{
		label: "2×0.5",
		colSpan: 2,
		rowSpan: .5
	},
	{
		label: "2×1",
		colSpan: 2,
		rowSpan: 1
	},
	{
		label: "2×1.5",
		colSpan: 2,
		rowSpan: 1.5
	},
	{
		label: "2×2",
		colSpan: 2,
		rowSpan: 2
	},
	{
		label: "2×2.5",
		colSpan: 2,
		rowSpan: 2.5
	},
	{
		label: "2×3",
		colSpan: 2,
		rowSpan: 3
	},
	{
		label: "2×4",
		colSpan: 2,
		rowSpan: 4
	},
	{
		label: "2.5×1.5",
		colSpan: 2.5,
		rowSpan: 1.5
	},
	{
		label: "2.5×2",
		colSpan: 2.5,
		rowSpan: 2
	},
	{
		label: "3×1.5",
		colSpan: 3,
		rowSpan: 1.5
	},
	{
		label: "3×2",
		colSpan: 3,
		rowSpan: 2
	},
	{
		label: "3.5×2",
		colSpan: 3.5,
		rowSpan: 2
	},
	{
		label: "4×0.5",
		colSpan: 4,
		rowSpan: .5
	},
	{
		label: "4×1",
		colSpan: 4,
		rowSpan: 1
	},
	{
		label: "4×1.5",
		colSpan: 4,
		rowSpan: 1.5
	},
	{
		label: "4×2",
		colSpan: 4,
		rowSpan: 2
	},
	{
		label: "4×2.5",
		colSpan: 4,
		rowSpan: 2.5
	},
	{
		label: "4×3",
		colSpan: 4,
		rowSpan: 3
	},
	{
		label: "4×4",
		colSpan: 4,
		rowSpan: 4
	}
];
/**
* Modular bubble sizes on the internal 4-column grid (with ½-unit half-snaps) inside every sheet block.
*/
var BUBBLE_SIZE_PRESETS = [
	{
		label: "0.5×1",
		colSpan: .5,
		rowSpan: 1
	},
	{
		label: "1×1",
		colSpan: 1,
		rowSpan: 1
	},
	{
		label: "1.5×1",
		colSpan: 1.5,
		rowSpan: 1
	},
	{
		label: "2×1",
		colSpan: 2,
		rowSpan: 1
	},
	{
		label: "2.5×1",
		colSpan: 2.5,
		rowSpan: 1
	},
	{
		label: "3×1",
		colSpan: 3,
		rowSpan: 1
	},
	{
		label: "3.5×1",
		colSpan: 3.5,
		rowSpan: 1
	},
	{
		label: "4×1",
		colSpan: 4,
		rowSpan: 1
	},
	{
		label: "1.5×1.5",
		colSpan: 1.5,
		rowSpan: 1.5
	},
	{
		label: "2×1.5",
		colSpan: 2,
		rowSpan: 1.5
	},
	{
		label: "2×2",
		colSpan: 2,
		rowSpan: 2
	},
	{
		label: "4×2",
		colSpan: 4,
		rowSpan: 2
	}
];
var CURRENCY_WRITEIN_BUBBLE_ID = "__currency_writein__";
var SHEET_BLOCK_CATALOG = [
	{
		type: "identity",
		title: "Identity & Biography",
		description: "Name, ancestry/species, class, level, background, and alignment.",
		defaultWidth: "full",
		defaultColSpan: 4,
		defaultRowSpan: 2
	},
	{
		type: "abilities",
		title: "Ability Scores & Modifiers",
		description: "STR, DEX, CON, INT, WIS, CHA modular bubbles with automatic modifiers.",
		defaultWidth: "half",
		defaultColSpan: 2,
		defaultRowSpan: 2
	},
	{
		type: "vitals",
		title: "Combat Vitals",
		description: "Armor Class, Hit Points, Temp HP, Initiative, Speed, and Hero Points.",
		defaultWidth: "half",
		defaultColSpan: 2,
		defaultRowSpan: 2
	},
	{
		type: "saves",
		title: "Saving Throws",
		description: "Edition-matched saves (Fort/Ref/Will or 6-Ability Saves).",
		defaultWidth: "half",
		defaultColSpan: 2,
		defaultRowSpan: 2
	},
	{
		type: "skills",
		title: "Skills & Proficiencies",
		description: "Key skills, proficiency ranks, and total modifiers.",
		defaultWidth: "half",
		defaultColSpan: 2,
		defaultRowSpan: 3
	},
	{
		type: "attacks",
		title: "Attacks & Weapons",
		description: "Weapon attacks, hit bonuses, damage dice, and properties/masteries.",
		defaultWidth: "full",
		defaultColSpan: 4,
		defaultRowSpan: 2
	},
	{
		type: "spell-level",
		title: "Spell Level Block",
		description: "Holds 1 spell level at a time (0-Level/Cantrips, 1st-Level, 2nd-Level...) with class-filtered spells or blank print lines.",
		defaultWidth: "half",
		defaultColSpan: 2,
		defaultRowSpan: 3
	},
	{
		type: "spells",
		title: "Spellcasting Stats",
		description: "Spell Save DC, spell attack bonus, casting ability, and focus.",
		defaultWidth: "half",
		defaultColSpan: 2,
		defaultRowSpan: 2
	},
	{
		type: "features",
		title: "Features, Feats & Traits",
		description: "Class features, ancestry abilities, feats, and homebrew traits.",
		defaultWidth: "half",
		defaultColSpan: 2,
		defaultRowSpan: 2
	},
	{
		type: "inventory",
		title: "Equipment & Inventory",
		description: "Carried gear, adventuring packs, weight/bulk, and attuned items.",
		defaultWidth: "half",
		defaultColSpan: 2,
		defaultRowSpan: 2
	},
	{
		type: "currency",
		title: "Currency & Coins",
		description: "Fixed coin denominations (PP, GP, EP, SP, CP) with an open write-in space beside them.",
		defaultWidth: "half",
		defaultColSpan: 2,
		defaultRowSpan: 2
	},
	{
		type: "conditions",
		title: "Conditions & Defenses",
		description: "Active conditions, resistances, immunities, and status counters.",
		defaultWidth: "half",
		defaultColSpan: 2,
		defaultRowSpan: 2
	},
	{
		type: "proficiencies",
		title: "Proficiencies & Languages",
		description: "Armor training, weapon groups, tools, and spoken languages.",
		defaultWidth: "half",
		defaultColSpan: 2,
		defaultRowSpan: 2
	},
	{
		type: "notes",
		title: "Campaign Notes & Backstory",
		description: "Freeform session journal, NPCs, ideals, bonds, and flaws.",
		defaultWidth: "full",
		defaultColSpan: 4,
		defaultRowSpan: 2
	},
	{
		type: "custom",
		title: "Custom Block",
		description: "Create any custom stat block (Companion, Bastion, Sanity, Reputation, etc.).",
		defaultWidth: "half",
		defaultColSpan: 2,
		defaultRowSpan: 2
	}
];
function spanToHalfTracks(span) {
	return Math.max(1, Math.round(span * 2));
}
function startToHalfTrack(start) {
	return Math.max(1, Math.round((start - 1) * 2) + 1);
}
function halfTrackToStart(track) {
	return 1 + (Math.max(1, Math.round(track)) - 1) / 2;
}
function clampGridSpan(value, snapMode = "half") {
	const step = snapMode === "full" ? 1 : .5;
	const snapped = Math.round((Number.isFinite(value) ? value : step) / step) * step;
	return Math.round(Math.max(step, Math.min(4, snapped)) * 2) / 2;
}
function clampBubbleRowSpan(value, snapMode = "half") {
	const step = snapMode === "full" ? 1 : .5;
	const snapped = Math.round((Number.isFinite(value) ? value : 1) / step) * step;
	return Math.round(Math.max(step, Math.min(2, snapped)) * 2) / 2;
}
function clampRowStart(value, maxRow = 24, snapMode = "half") {
	if (!Number.isFinite(value) || value < 1) return 1;
	const step = snapMode === "full" ? 1 : .5;
	const snapped = 1 + Math.round((value - 1) / step) * step;
	return Math.round(Math.max(1, Math.min(maxRow, snapped)) * 2) / 2;
}
function clampColStartForSpan(colStart, colSpan, totalCols = 4, snapMode = "half") {
	const totalTracks = totalCols * 2;
	const spanTracks = spanToHalfTracks(colSpan);
	const maxStartTrack = Math.max(1, totalTracks - spanTracks + 1);
	if (!Number.isFinite(colStart) || colStart < 1) return 1;
	const step = snapMode === "full" ? 1 : .5;
	const rawTrack = startToHalfTrack(1 + Math.round((colStart - 1) / step) * step);
	return halfTrackToStart(Math.max(1, Math.min(maxStartTrack, rawTrack)));
}
function toTrackRect(item) {
	return {
		colTrack: startToHalfTrack(item.colStart),
		rowTrack: startToHalfTrack(item.rowStart),
		colTracks: spanToHalfTracks(item.colSpan),
		rowTracks: spanToHalfTracks(item.rowSpan)
	};
}
function rectsOverlap(a, b) {
	const ar = toTrackRect(a);
	const br = toTrackRect(b);
	const aColEnd = ar.colTrack + ar.colTracks - 1;
	const aRowEnd = ar.rowTrack + ar.rowTracks - 1;
	const bColEnd = br.colTrack + br.colTracks - 1;
	const bRowEnd = br.rowTrack + br.rowTracks - 1;
	return !(aColEnd < br.colTrack || bColEnd < ar.colTrack || aRowEnd < br.rowTrack || bRowEnd < ar.rowTrack);
}
function canFitTracks(occupied, colTrack, rowTrack, colTracks, rowTracks, totalColTracks) {
	if (colTrack < 1 || rowTrack < 1 || colTrack + colTracks - 1 > totalColTracks) return false;
	for (let r = rowTrack; r < rowTrack + rowTracks; r++) for (let c = colTrack; c < colTrack + colTracks; c++) if (occupied.has(`${c},${r}`)) return false;
	return true;
}
function markOccupiedTracks(occupied, colTrack, rowTrack, colTracks, rowTracks) {
	for (let r = rowTrack; r < rowTrack + rowTracks; r++) for (let c = colTrack; c < colTrack + colTracks; c++) occupied.add(`${c},${r}`);
}
function findFirstOpenTrackSlot(occupied, colTracks, rowTracks, totalColTracks, startRowTrack = 1, maxRowTrack = 48, colTrackStep = 1, rowTrackStep = 1) {
	const maxStartCol = Math.max(1, totalColTracks - colTracks + 1);
	const safeStartRow = Math.max(1, startRowTrack);
	for (let r = safeStartRow; r <= maxRowTrack; r += rowTrackStep) for (let c = 1; c <= maxStartCol; c += colTrackStep) if (canFitTracks(occupied, c, r, colTracks, rowTracks, totalColTracks)) return {
		colTrack: c,
		rowTrack: r
	};
	if (safeStartRow > 1) {
		for (let r = 1; r < safeStartRow; r += 1) for (let c = 1; c <= maxStartCol; c += 1) if (canFitTracks(occupied, c, r, colTracks, rowTracks, totalColTracks)) return {
			colTrack: c,
			rowTrack: r
		};
	}
	return {
		colTrack: 1,
		rowTrack: maxRowTrack
	};
}
/**
* Resolves a collision-free 2D snap-and-play layout for outer sheet blocks on a 4-column
* (8 half-snap track) board. Preserves explicit (colStart, rowStart) slots and exact sizes.
*/
function resolveSheetBlockGridLayout(items, totalCols = 4) {
	const totalColTracks = totalCols * 2;
	const maxRowTrack = 96;
	const occupied = /* @__PURE__ */ new Set();
	const placements = {};
	const deferred = [];
	for (const item of items) {
		const colSpan = clampGridSpan(item.colSpan, "half");
		const rowSpan = clampGridSpan(item.rowSpan, "half");
		if (typeof item.colStart === "number" && typeof item.rowStart === "number") {
			const colStart = clampColStartForSpan(item.colStart, colSpan, totalCols, "half");
			const rowStart = clampRowStart(item.rowStart, 48, "half");
			const rect = toTrackRect({
				colStart,
				rowStart,
				colSpan,
				rowSpan
			});
			if (canFitTracks(occupied, rect.colTrack, rect.rowTrack, rect.colTracks, rect.rowTracks, totalColTracks)) {
				markOccupiedTracks(occupied, rect.colTrack, rect.rowTrack, rect.colTracks, rect.rowTracks);
				placements[item.id] = {
					id: item.id,
					colStart,
					rowStart,
					colSpan,
					rowSpan
				};
				continue;
			}
		}
		deferred.push({
			...item,
			colSpan,
			rowSpan
		});
	}
	for (const item of deferred) {
		const colTracks = spanToHalfTracks(item.colSpan);
		const rowTracks = spanToHalfTracks(item.rowSpan);
		const isWholeSpan = colTracks % 2 === 0 && rowTracks % 2 === 0;
		let slot = findFirstOpenTrackSlot(occupied, colTracks, rowTracks, totalColTracks, 1, maxRowTrack, isWholeSpan ? 2 : 1, isWholeSpan ? 2 : 1);
		if (!canFitTracks(occupied, slot.colTrack, slot.rowTrack, colTracks, rowTracks, totalColTracks)) slot = findFirstOpenTrackSlot(occupied, colTracks, rowTracks, totalColTracks, 1, maxRowTrack, 1, 1);
		markOccupiedTracks(occupied, slot.colTrack, slot.rowTrack, colTracks, rowTracks);
		placements[item.id] = {
			id: item.id,
			colStart: halfTrackToStart(slot.colTrack),
			rowStart: halfTrackToStart(slot.rowTrack),
			colSpan: item.colSpan,
			rowSpan: item.rowSpan
		};
	}
	const ordered = Object.values(placements).sort((a, b) => a.rowStart !== b.rowStart ? a.rowStart - b.rowStart : a.colStart - b.colStart);
	const totalRows = ordered.reduce((max, p) => Math.max(max, Math.ceil(p.rowStart + p.rowSpan - 1)), 1);
	const compactOccupied = /* @__PURE__ */ new Set();
	let hasGaps = false;
	for (const p of ordered) {
		const colTracks = spanToHalfTracks(p.colSpan);
		const rowTracks = spanToHalfTracks(p.rowSpan);
		const best = findFirstOpenTrackSlot(compactOccupied, colTracks, rowTracks, totalColTracks, 1, maxRowTrack, 1, 1);
		markOccupiedTracks(compactOccupied, best.colTrack, best.rowTrack, colTracks, rowTracks);
		const bestRow = halfTrackToStart(best.rowTrack);
		const bestCol = halfTrackToStart(best.colTrack);
		if (bestRow < p.rowStart || bestRow === p.rowStart && bestCol < p.colStart) hasGaps = true;
	}
	return {
		placements,
		ordered,
		totalRows,
		hasGaps
	};
}
/**
* Maps a pointer drag over the 4-column (8 half-track) printable sheet grid to the nearest valid
* block snap slot, supporting both ½-unit half-snaps and 1-unit full snaps.
*/
function computeBlockSnapTargetCell(params) {
	const totalCols = params.totalCols ?? 4;
	const snapMode = params.snapMode ?? "half";
	const fullColStep = (Math.max(160, params.gridWidth) + params.gapPx) / totalCols;
	const fullRowStep = Math.max(60, params.rowUnitPx + params.gapPx);
	const relX = params.pointerX - params.gridLeft - (params.grabOffsetX ?? 0);
	const relY = params.pointerY - params.gridTop - (params.grabOffsetY ?? 0);
	const maxRow = Math.min(48, Math.max(1, params.maxRows + 1));
	if (snapMode === "half") {
		const halfColStep = fullColStep / 2;
		const halfRowStep = fullRowStep / 2;
		const rawColTrack = Math.round(relX / halfColStep) + 1;
		const rawRowTrack = Math.round(relY / halfRowStep) + 1;
		return {
			colStart: clampColStartForSpan(halfTrackToStart(Math.max(1, rawColTrack)), params.colSpan, totalCols, "half"),
			rowStart: clampRowStart(halfTrackToStart(Math.max(1, rawRowTrack)), maxRow, "half")
		};
	}
	const rawCol = Math.round(relX / fullColStep) + 1;
	const rawRow = Math.round(relY / fullRowStep) + 1;
	return {
		colStart: clampColStartForSpan(rawCol, params.colSpan, totalCols, "full"),
		rowStart: clampRowStart(rawRow, maxRow, "full")
	};
}
/**
* Snaps a dragged sheet block into (targetColStart, targetRowStart) on the 4-column (8 half-track)
* printable board without ever mutating any block's size. Smart-swaps on single compatible collisions
* or nudges colliding blocks smoothly downward while keeping non-colliding blocks pinned in place.
*/
function snapSheetBlockToCell(items, draggedId, targetColStart, targetRowStart, totalCols = 4) {
	const totalColTracks = totalCols * 2;
	const maxRowTrack = 96;
	const current = resolveSheetBlockGridLayout(items, totalCols);
	const orig = current.placements[draggedId];
	if (!orig) return current.placements;
	const targetCol = clampColStartForSpan(targetColStart, orig.colSpan, totalCols, "half");
	const targetRow = clampRowStart(targetRowStart, 48, "half");
	if (targetCol === orig.colStart && targetRow === orig.rowStart) return current.placements;
	const nextDragged = {
		...orig,
		colStart: targetCol,
		rowStart: targetRow
	};
	const others = current.ordered.filter((p) => p.id !== draggedId);
	const colliding = others.filter((p) => rectsOverlap(nextDragged, p));
	const nonColliding = others.filter((p) => !rectsOverlap(nextDragged, p));
	const occupied = /* @__PURE__ */ new Set();
	const nextPlacements = { [draggedId]: nextDragged };
	const draggedRect = toTrackRect(nextDragged);
	markOccupiedTracks(occupied, draggedRect.colTrack, draggedRect.rowTrack, draggedRect.colTracks, draggedRect.rowTracks);
	for (const p of nonColliding) {
		const r = toTrackRect(p);
		markOccupiedTracks(occupied, r.colTrack, r.rowTrack, r.colTracks, r.rowTracks);
		nextPlacements[p.id] = { ...p };
	}
	if (colliding.length === 1) {
		const neighbor = colliding[0];
		const swapCol = clampColStartForSpan(orig.colStart, neighbor.colSpan, totalCols, "half");
		const swapRow = orig.rowStart;
		const swapRect = toTrackRect({
			colStart: swapCol,
			rowStart: swapRow,
			colSpan: neighbor.colSpan,
			rowSpan: neighbor.rowSpan
		});
		if (canFitTracks(occupied, swapRect.colTrack, swapRect.rowTrack, swapRect.colTracks, swapRect.rowTracks, totalColTracks)) {
			markOccupiedTracks(occupied, swapRect.colTrack, swapRect.rowTrack, swapRect.colTracks, swapRect.rowTracks);
			nextPlacements[neighbor.id] = {
				...neighbor,
				colStart: swapCol,
				rowStart: swapRow
			};
			return nextPlacements;
		}
	}
	for (const neighbor of colliding) {
		const colTracks = spanToHalfTracks(neighbor.colSpan);
		const rowTracks = spanToHalfTracks(neighbor.rowSpan);
		const slot = findFirstOpenTrackSlot(occupied, colTracks, rowTracks, totalColTracks, Math.max(startToHalfTrack(neighbor.rowStart), draggedRect.rowTrack), maxRowTrack, 1, 1);
		markOccupiedTracks(occupied, slot.colTrack, slot.rowTrack, colTracks, rowTracks);
		nextPlacements[neighbor.id] = {
			...neighbor,
			colStart: halfTrackToStart(slot.colTrack),
			rowStart: halfTrackToStart(slot.rowTrack)
		};
	}
	return nextPlacements;
}
/**
* Compacts all sheet blocks to remove empty snap-slot gaps while preserving visual reading order
* and keeping every block's exact size locked.
*/
function packSheetBlocksCompact(items, totalCols = 4) {
	const totalColTracks = totalCols * 2;
	const maxRowTrack = 96;
	const current = resolveSheetBlockGridLayout(items, totalCols);
	const occupied = /* @__PURE__ */ new Set();
	const packed = {};
	for (const p of current.ordered) {
		const colTracks = spanToHalfTracks(p.colSpan);
		const rowTracks = spanToHalfTracks(p.rowSpan);
		const slot = findFirstOpenTrackSlot(occupied, colTracks, rowTracks, totalColTracks, 1, maxRowTrack, 1, 1);
		markOccupiedTracks(occupied, slot.colTrack, slot.rowTrack, colTracks, rowTracks);
		packed[p.id] = {
			...p,
			colStart: halfTrackToStart(slot.colTrack),
			rowStart: halfTrackToStart(slot.rowTrack)
		};
	}
	return packed;
}
/**
* Resolves a collision-free 2D snap-and-play layout on a 4-column (8 half-track) bubble grid.
* Preserves explicit (colStart, rowStart) slots and auto-packs unplaced bubbles.
*/
function resolveBubbleGridLayout(items, totalCols = 4) {
	const totalColTracks = totalCols * 2;
	const maxRowTrack = 48;
	const occupied = /* @__PURE__ */ new Set();
	const placements = {};
	const deferred = [];
	for (const item of items) {
		const colSpan = clampGridSpan(item.colSpan, "half");
		const rowSpan = clampBubbleRowSpan(item.rowSpan, "half");
		if (typeof item.colStart === "number" && typeof item.rowStart === "number") {
			const colStart = clampColStartForSpan(item.colStart, colSpan, totalCols, "half");
			const rowStart = clampRowStart(item.rowStart, 24, "half");
			const rect = toTrackRect({
				colStart,
				rowStart,
				colSpan,
				rowSpan
			});
			if (canFitTracks(occupied, rect.colTrack, rect.rowTrack, rect.colTracks, rect.rowTracks, totalColTracks)) {
				markOccupiedTracks(occupied, rect.colTrack, rect.rowTrack, rect.colTracks, rect.rowTracks);
				placements[item.id] = {
					id: item.id,
					colStart,
					rowStart,
					colSpan,
					rowSpan
				};
				continue;
			}
		}
		deferred.push({
			...item,
			colSpan,
			rowSpan
		});
	}
	for (const item of deferred) {
		const colTracks = spanToHalfTracks(item.colSpan);
		const rowTracks = spanToHalfTracks(item.rowSpan);
		const isWholeSpan = colTracks % 2 === 0 && rowTracks % 2 === 0;
		let slot = findFirstOpenTrackSlot(occupied, colTracks, rowTracks, totalColTracks, 1, maxRowTrack, isWholeSpan ? 2 : 1, isWholeSpan ? 2 : 1);
		if (!canFitTracks(occupied, slot.colTrack, slot.rowTrack, colTracks, rowTracks, totalColTracks)) slot = findFirstOpenTrackSlot(occupied, colTracks, rowTracks, totalColTracks, 1, maxRowTrack, 1, 1);
		markOccupiedTracks(occupied, slot.colTrack, slot.rowTrack, colTracks, rowTracks);
		placements[item.id] = {
			id: item.id,
			colStart: halfTrackToStart(slot.colTrack),
			rowStart: halfTrackToStart(slot.rowTrack),
			colSpan: item.colSpan,
			rowSpan: item.rowSpan
		};
	}
	const ordered = Object.values(placements).sort((a, b) => a.rowStart !== b.rowStart ? a.rowStart - b.rowStart : a.colStart - b.colStart);
	const totalRows = ordered.reduce((max, p) => Math.max(max, Math.ceil(p.rowStart + p.rowSpan - 1)), 1);
	const compactOccupied = /* @__PURE__ */ new Set();
	let hasGaps = false;
	for (const p of ordered) {
		const colTracks = spanToHalfTracks(p.colSpan);
		const rowTracks = spanToHalfTracks(p.rowSpan);
		const best = findFirstOpenTrackSlot(compactOccupied, colTracks, rowTracks, totalColTracks, 1, maxRowTrack, 1, 1);
		markOccupiedTracks(compactOccupied, best.colTrack, best.rowTrack, colTracks, rowTracks);
		const bestRow = halfTrackToStart(best.rowTrack);
		const bestCol = halfTrackToStart(best.colTrack);
		if (bestRow < p.rowStart || bestRow === p.rowStart && bestCol < p.colStart) hasGaps = true;
	}
	return {
		placements,
		ordered,
		totalRows,
		hasGaps
	};
}
/**
* Maps a pointer drag position over the internal 4-column (8 half-track) snap board
* to the nearest valid grid cell.
*/
function computeSnapTargetCell(params) {
	const totalCols = params.totalCols ?? 4;
	const snapMode = params.snapMode ?? "half";
	const fullColStep = (Math.max(120, params.gridWidth) + params.gapPx) / totalCols;
	const fullRowStep = Math.max(40, params.rowUnitPx + params.gapPx);
	const relX = params.pointerX - params.gridLeft - (params.grabOffsetX ?? 0);
	const relY = params.pointerY - params.gridTop - (params.grabOffsetY ?? 0);
	const maxRow = Math.min(24, Math.max(1, params.maxRows + 1));
	if (snapMode === "half") {
		const halfColStep = fullColStep / 2;
		const halfRowStep = fullRowStep / 2;
		const rawColTrack = Math.round(relX / halfColStep) + 1;
		const rawRowTrack = Math.round(relY / halfRowStep) + 1;
		return {
			colStart: clampColStartForSpan(halfTrackToStart(Math.max(1, rawColTrack)), params.colSpan, totalCols, "half"),
			rowStart: clampRowStart(halfTrackToStart(Math.max(1, rawRowTrack)), maxRow, "half")
		};
	}
	const rawCol = Math.round(relX / fullColStep) + 1;
	const rawRow = Math.round(relY / fullRowStep) + 1;
	return {
		colStart: clampColStartForSpan(rawCol, params.colSpan, totalCols, "full"),
		rowStart: clampRowStart(rawRow, maxRow, "full")
	};
}
/**
* Snaps a dragged bubble directly into (targetColStart, targetRowStart) on the 4-column (8 half-track)
* snap board. Performs an instant swap on single compatible collisions or nudges colliding neighbors down.
*/
function snapBubbleToCell(items, draggedId, targetColStart, targetRowStart, totalCols = 4) {
	const totalColTracks = totalCols * 2;
	const maxRowTrack = 48;
	const current = resolveBubbleGridLayout(items, totalCols);
	const orig = current.placements[draggedId];
	if (!orig) return current.placements;
	const targetCol = clampColStartForSpan(targetColStart, orig.colSpan, totalCols, "half");
	const targetRow = clampRowStart(targetRowStart, 24, "half");
	if (targetCol === orig.colStart && targetRow === orig.rowStart) return current.placements;
	const nextDragged = {
		...orig,
		colStart: targetCol,
		rowStart: targetRow
	};
	const others = current.ordered.filter((p) => p.id !== draggedId);
	const colliding = others.filter((p) => rectsOverlap(nextDragged, p));
	const nonColliding = others.filter((p) => !rectsOverlap(nextDragged, p));
	const occupied = /* @__PURE__ */ new Set();
	const nextPlacements = { [draggedId]: nextDragged };
	const draggedRect = toTrackRect(nextDragged);
	markOccupiedTracks(occupied, draggedRect.colTrack, draggedRect.rowTrack, draggedRect.colTracks, draggedRect.rowTracks);
	for (const p of nonColliding) {
		const r = toTrackRect(p);
		markOccupiedTracks(occupied, r.colTrack, r.rowTrack, r.colTracks, r.rowTracks);
		nextPlacements[p.id] = { ...p };
	}
	if (colliding.length === 1) {
		const neighbor = colliding[0];
		const swapCol = clampColStartForSpan(orig.colStart, neighbor.colSpan, totalCols, "half");
		const swapRow = orig.rowStart;
		const swapRect = toTrackRect({
			colStart: swapCol,
			rowStart: swapRow,
			colSpan: neighbor.colSpan,
			rowSpan: neighbor.rowSpan
		});
		if (canFitTracks(occupied, swapRect.colTrack, swapRect.rowTrack, swapRect.colTracks, swapRect.rowTracks, totalColTracks)) {
			markOccupiedTracks(occupied, swapRect.colTrack, swapRect.rowTrack, swapRect.colTracks, swapRect.rowTracks);
			nextPlacements[neighbor.id] = {
				...neighbor,
				colStart: swapCol,
				rowStart: swapRow
			};
			return nextPlacements;
		}
	}
	for (const neighbor of colliding) {
		const colTracks = spanToHalfTracks(neighbor.colSpan);
		const rowTracks = spanToHalfTracks(neighbor.rowSpan);
		const slot = findFirstOpenTrackSlot(occupied, colTracks, rowTracks, totalColTracks, Math.max(startToHalfTrack(neighbor.rowStart), draggedRect.rowTrack), maxRowTrack, 1, 1);
		markOccupiedTracks(occupied, slot.colTrack, slot.rowTrack, colTracks, rowTracks);
		nextPlacements[neighbor.id] = {
			...neighbor,
			colStart: halfTrackToStart(slot.colTrack),
			rowStart: halfTrackToStart(slot.rowTrack)
		};
	}
	return nextPlacements;
}
/**
* Compacts all bubbles on a snap board to remove empty whitespace gaps while preserving reading order.
*/
function packBubblesCompact(items, totalCols = 4) {
	const totalColTracks = totalCols * 2;
	const maxRowTrack = 48;
	const current = resolveBubbleGridLayout(items, totalCols);
	const occupied = /* @__PURE__ */ new Set();
	const packed = {};
	for (const p of current.ordered) {
		const colTracks = spanToHalfTracks(p.colSpan);
		const rowTracks = spanToHalfTracks(p.rowSpan);
		const slot = findFirstOpenTrackSlot(occupied, colTracks, rowTracks, totalColTracks, 1, maxRowTrack, 1, 1);
		markOccupiedTracks(occupied, slot.colTrack, slot.rowTrack, colTracks, rowTracks);
		packed[p.id] = {
			...p,
			colStart: halfTrackToStart(slot.colTrack),
			rowStart: halfTrackToStart(slot.rowTrack)
		};
	}
	return packed;
}
function formatWidgetSize(colSpan, rowSpan) {
	return `${colSpan}×${rowSpan}`;
}
/**
* Computes TTRPG ability modifier. Returns empty string when left blank or non-numeric
* so blank printable sheets never auto-fill zeros.
*/
function computeAbilityModifier(scoreStr) {
	if (!scoreStr || !scoreStr.trim()) return "";
	const num = Number.parseInt(scoreStr.trim(), 10);
	if (Number.isNaN(num)) return "";
	const mod = Math.floor((num - 10) / 2);
	return mod >= 0 ? `+${mod}` : `${mod}`;
}
function getDefaultBubbleSizeForBlock(type) {
	switch (type) {
		case "attacks":
		case "spell-level":
		case "features": return {
			colSpan: 4,
			rowSpan: 1
		};
		default: return {
			colSpan: 2,
			rowSpan: 1
		};
	}
}
/**
* Returns the next sequential spell level for a newly added dedicated Spell Level block:
* 1st block -> 0 (Cantrips / 0-Level), 2nd -> 1 (1st-Level), 3rd -> 2 (2nd-Level), etc.
*/
function getNextSpellBlockLevel(blocks, system) {
	const maxLevel = getMaxSpellLevelForEdition(system);
	const usedLevels = /* @__PURE__ */ new Set();
	for (const b of blocks) if (b.type === "spell-level" && typeof b.spellLevel === "number") usedLevels.add(b.spellLevel);
	for (let lvl = 0; lvl <= maxLevel; lvl++) if (!usedLevels.has(lvl)) return lvl;
	return maxLevel;
}
/**
* Computes new snapped home-screen grid spans from a photo-style corner drag gesture.
* Supports ½-unit half-snap precision or 1-unit full-grid stepping.
*/
function computeResizedGridSpan(params) {
	const snapMode = params.snapMode ?? "half";
	const step = snapMode === "full" ? 1 : .5;
	const safeColPx = Math.max(40, params.colUnitPx);
	const safeRowPx = Math.max(40, params.rowUnitPx);
	const colDelta = Math.round(params.deltaX / (safeColPx * step)) * step;
	const rowDelta = Math.round(params.deltaY / (safeRowPx * step)) * step;
	return {
		colSpan: clampGridSpan(params.startColSpan + colDelta, snapMode),
		rowSpan: clampGridSpan(params.startRowSpan + rowDelta, snapMode)
	};
}
/**
* Computes new snapped internal modular bubble spans (0.5..4 cols × 0.5..2 rows)
* from a photo-style corner drag gesture inside any block.
*/
function computeResizedBubbleSpan(params) {
	const snapMode = params.snapMode ?? "half";
	const step = snapMode === "full" ? 1 : .5;
	const safeColPx = Math.max(36, params.colUnitPx);
	const safeRowPx = Math.max(36, params.rowUnitPx);
	const colDelta = Math.round(params.deltaX / (safeColPx * step)) * step;
	const rowDelta = Math.round(params.deltaY / (safeRowPx * step)) * step;
	return {
		colSpan: clampGridSpan(params.startColSpan + colDelta, snapMode),
		rowSpan: clampBubbleRowSpan(params.startRowSpan + rowDelta, snapMode)
	};
}
/**
* Ensures any persisted block (including older half/full blocks) has valid colSpan, rowSpan, and bubble spans.
*/
function normalizeCustomSheetBlock(block) {
	const catalogMatch = SHEET_BLOCK_CATALOG.find((c) => c.type === block.type);
	const fallbackCol = block.width === "full" ? 4 : block.width === "half" ? 2 : catalogMatch?.defaultColSpan ?? 2;
	const fallbackRow = catalogMatch?.defaultRowSpan ?? 2;
	const colSpan = typeof block.colSpan === "number" ? clampGridSpan(block.colSpan) : fallbackCol;
	const rowSpan = typeof block.rowSpan === "number" ? clampGridSpan(block.rowSpan) : fallbackRow;
	const defaultBubble = getDefaultBubbleSizeForBlock(block.type);
	const normalizedRows = Array.isArray(block.rows) ? block.rows.map((r) => {
		const rColSpan = typeof r.colSpan === "number" ? clampGridSpan(r.colSpan) : defaultBubble.colSpan;
		const rRowSpan = typeof r.rowSpan === "number" ? clampBubbleRowSpan(r.rowSpan) : defaultBubble.rowSpan;
		return {
			...r,
			colSpan: rColSpan,
			rowSpan: rRowSpan,
			colStart: typeof r.colStart === "number" ? clampColStartForSpan(r.colStart, rColSpan) : void 0,
			rowStart: typeof r.rowStart === "number" ? clampRowStart(r.rowStart) : void 0
		};
	}) : [];
	const normalizedSpells = block.type === "spell-level" ? Array.isArray(block.spells) ? block.spells.map((sp) => {
		const spColSpan = typeof sp.colSpan === "number" ? clampGridSpan(sp.colSpan) : 4;
		const spRowSpan = typeof sp.rowSpan === "number" ? clampBubbleRowSpan(sp.rowSpan) : 1;
		return {
			...sp,
			colSpan: spColSpan,
			rowSpan: spRowSpan,
			colStart: typeof sp.colStart === "number" ? clampColStartForSpan(sp.colStart, spColSpan) : void 0,
			rowStart: typeof sp.rowStart === "number" ? clampRowStart(sp.rowStart) : void 0
		};
	}) : [] : block.spells;
	const notesColSpan = typeof block.notesColSpan === "number" ? clampGridSpan(block.notesColSpan) : block.type === "currency" ? 2 : void 0;
	const notesRowSpan = typeof block.notesRowSpan === "number" ? clampBubbleRowSpan(block.notesRowSpan) : block.type === "currency" ? 2 : void 0;
	return {
		id: block.id,
		type: block.type,
		title: block.title,
		width: colSpan >= 3 ? "full" : "half",
		colSpan,
		rowSpan,
		colStart: typeof block.colStart === "number" ? clampColStartForSpan(block.colStart, colSpan) : void 0,
		rowStart: typeof block.rowStart === "number" ? clampRowStart(block.rowStart, 48) : void 0,
		rows: normalizedRows,
		notesText: block.notesText,
		notesTitle: block.notesTitle ?? (block.type === "currency" ? "Gems, Trade Bars & Write-In Space" : void 0),
		notesColSpan,
		notesRowSpan,
		notesColStart: typeof block.notesColStart === "number" && notesColSpan ? clampColStartForSpan(block.notesColStart, notesColSpan) : block.type === "currency" && (notesColSpan ?? 2) <= 2 ? 3 : void 0,
		notesRowStart: typeof block.notesRowStart === "number" ? clampRowStart(block.notesRowStart) : block.type === "currency" && (notesColSpan ?? 2) <= 2 ? 1 : void 0,
		spellLevel: block.type === "spell-level" ? typeof block.spellLevel === "number" ? block.spellLevel : 0 : block.spellLevel,
		spellSlotsTotal: block.type === "spell-level" ? block.spellSlotsTotal ?? "" : block.spellSlotsTotal,
		spells: normalizedSpells
	};
}
function normalizeCustomSheetTemplate(sheet) {
	const normalizedBlocks = Array.isArray(sheet.blocks) ? sheet.blocks.map((b) => normalizeCustomSheetBlock(b)) : [];
	const characterClass = sheet.characterClass ?? getDefaultClassForEdition(sheet.system);
	if (!normalizedBlocks.some((b) => b.type === "currency")) {
		const migrated = [];
		for (const block of normalizedBlocks) if (block.type === "inventory" && (block.title.toLowerCase().includes("currency") || block.rows.some((r) => r.label.trim().toLowerCase() === "currency"))) {
			const cleanedRows = block.rows.filter((r) => r.label.trim().toLowerCase() !== "currency");
			migrated.push({
				...block,
				title: "Equipment & Inventory",
				rows: cleanedRows
			});
			migrated.push(createBlockByType("currency", sheet.system, "migrated"));
		} else migrated.push(block);
		return {
			...sheet,
			characterClass,
			blocks: migrated
		};
	}
	return {
		...sheet,
		characterClass,
		blocks: normalizedBlocks
	};
}
function createSpellLevelBlock(system, level, idSuffix) {
	const safeLevel = Math.max(0, Math.min(getMaxSpellLevelForEdition(system), Math.round(level)));
	return {
		id: `blk-spell-level-${safeLevel}-${idSuffix ?? `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`}`,
		type: "spell-level",
		title: formatSpellLevelTitle(safeLevel, system),
		width: "half",
		colSpan: 2,
		rowSpan: 3,
		rows: [],
		spellLevel: safeLevel,
		spellSlotsTotal: "",
		spells: []
	};
}
function createBlockByType(type, system, idSuffix, options) {
	if (type === "spell-level") return createSpellLevelBlock(system, options?.spellLevel ?? 0, idSuffix);
	const id = `blk-${type}-${idSuffix ?? `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`}`;
	const isPathfinder = system === "pf1e" || system === "pf2e";
	switch (type) {
		case "identity": return {
			id,
			type,
			title: "Identity & Biography",
			width: "full",
			colSpan: 4,
			rowSpan: 2,
			rows: [
				{
					id: `${id}-r1`,
					label: "Character Name",
					value: "",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-r2`,
					label: isPathfinder ? "Ancestry / Heritage" : "Species / Race",
					value: "",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-r3`,
					label: "Class & Subclass",
					value: "",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-r4`,
					label: "Level",
					value: "",
					colSpan: 1,
					rowSpan: 1
				},
				{
					id: `${id}-r5`,
					label: "Background",
					value: "",
					colSpan: 1,
					rowSpan: 1
				},
				{
					id: `${id}-r6`,
					label: "Alignment / Edicts",
					value: "",
					colSpan: 2,
					rowSpan: 1
				}
			]
		};
		case "abilities": return {
			id,
			type,
			title: "Ability Scores & Modifiers",
			width: "half",
			colSpan: 2,
			rowSpan: 2,
			rows: [
				{
					id: `${id}-str`,
					label: "STR",
					value: "16",
					meta: "Strength",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-dex`,
					label: "DEX",
					value: "14",
					meta: "Dexterity",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-con`,
					label: "CON",
					value: "14",
					meta: "Constitution",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-int`,
					label: "INT",
					value: "10",
					meta: "Intelligence",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-wis`,
					label: "WIS",
					value: "12",
					meta: "Wisdom",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-cha`,
					label: "CHA",
					value: "10",
					meta: "Charisma",
					colSpan: 2,
					rowSpan: 1
				}
			]
		};
		case "vitals": return {
			id,
			type,
			title: "Combat Vitals",
			width: "half",
			colSpan: 2,
			rowSpan: 2,
			rows: [
				{
					id: `${id}-ac`,
					label: "Armor Class (AC)",
					value: "16",
					meta: isPathfinder ? "Flat-Footed / Touch" : "Standard",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-hp`,
					label: "Hit Points (Cur / Max)",
					value: "12 / 12",
					meta: "Temp HP",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-init`,
					label: isPathfinder ? "Perception / Init" : "Initiative",
					value: "+2",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-spd`,
					label: "Speed",
					value: system === "pf2e" ? "25 ft." : "30 ft.",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-hd`,
					label: system === "pf2e" ? "Hero Points" : "Hit Dice",
					value: system === "pf2e" ? "1 / 3" : "1d10",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-pb`,
					label: system === "pf1e" ? "Base Attack Bonus" : "Proficiency",
					value: system === "pf1e" ? "+1" : "+2",
					colSpan: 2,
					rowSpan: 1
				}
			]
		};
		case "saves": return {
			id,
			type,
			title: "Saving Throws",
			width: "half",
			colSpan: 2,
			rowSpan: 2,
			rows: isPathfinder ? [
				{
					id: `${id}-fort`,
					label: "Fortitude",
					value: "+5",
					meta: "CON · Expert",
					colSpan: 4,
					rowSpan: 1
				},
				{
					id: `${id}-ref`,
					label: "Reflex",
					value: "+4",
					meta: "DEX · Trained",
					colSpan: 4,
					rowSpan: 1
				},
				{
					id: `${id}-will`,
					label: "Will",
					value: "+3",
					meta: "WIS · Trained",
					colSpan: 4,
					rowSpan: 1
				}
			] : [
				{
					id: `${id}-str`,
					label: "Strength Save",
					value: "+5",
					meta: "Proficient",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-dex`,
					label: "Dexterity Save",
					value: "+2",
					meta: "",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-con`,
					label: "Constitution Save",
					value: "+4",
					meta: "Proficient",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-int`,
					label: "Intelligence Save",
					value: "",
					meta: "",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-wis`,
					label: "Wisdom Save",
					value: "+1",
					meta: "",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-cha`,
					label: "Charisma Save",
					value: "",
					meta: "",
					colSpan: 2,
					rowSpan: 1
				}
			]
		};
		case "skills": return {
			id,
			type,
			title: "Skills & Proficiencies",
			width: "half",
			colSpan: 2,
			rowSpan: 3,
			rows: [
				{
					id: `${id}-s1`,
					label: "Athletics (STR)",
					value: "+5",
					meta: "Trained",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-s2`,
					label: "Perception (WIS)",
					value: "+3",
					meta: "Trained",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-s3`,
					label: "Stealth (DEX)",
					value: "+2",
					meta: "",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-s4`,
					label: "Arcana (INT)",
					value: "",
					meta: "",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-s5`,
					label: isPathfinder ? "Diplomacy (CHA)" : "Persuasion (CHA)",
					value: "+2",
					meta: "Trained",
					colSpan: 2,
					rowSpan: 1
				}
			]
		};
		case "attacks": return {
			id,
			type,
			title: "Attacks & Weapons",
			width: "full",
			colSpan: 4,
			rowSpan: 2,
			rows: [{
				id: `${id}-a1`,
				label: "Longsword",
				value: "+5 to hit · 1d8+3 slashing",
				meta: system === "5e-2024" ? "Versatile (1d10) · Sap" : system === "pf2e" ? "Versatile P · Sword" : system === "pf1e" ? "19-20/×2" : "Versatile (1d10)",
				colSpan: 4,
				rowSpan: 1
			}, {
				id: `${id}-a2`,
				label: "Shortbow",
				value: "+4 to hit · 1d6+2 piercing",
				meta: system === "5e-2024" ? "Range 80/320 · Vex" : "Range 60/80 ft.",
				colSpan: 4,
				rowSpan: 1
			}]
		};
		case "spells": return {
			id,
			type,
			title: "Spellcasting Stats",
			width: "half",
			colSpan: 2,
			rowSpan: 2,
			rows: [
				{
					id: `${id}-ab`,
					label: "Spellcasting Ability",
					value: "",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-dc`,
					label: "Spell Save DC",
					value: "",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-atk`,
					label: "Spell Attack Bonus",
					value: "",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-focus`,
					label: "Arcane / Divine Focus",
					value: "",
					colSpan: 2,
					rowSpan: 1
				}
			]
		};
		case "features": return {
			id,
			type,
			title: "Features, Feats & Traits",
			width: "half",
			colSpan: 2,
			rowSpan: 2,
			rows: [
				{
					id: `${id}-f1`,
					label: "Core Class Feature",
					value: "",
					colSpan: 4,
					rowSpan: 1
				},
				{
					id: `${id}-f2`,
					label: "Ancestry / Species Trait",
					value: "",
					colSpan: 4,
					rowSpan: 1
				},
				{
					id: `${id}-f3`,
					label: "Feat",
					value: "",
					colSpan: 4,
					rowSpan: 1
				}
			]
		};
		case "inventory": return {
			id,
			type,
			title: "Equipment & Inventory",
			width: "half",
			colSpan: 2,
			rowSpan: 2,
			rows: [
				{
					id: `${id}-i1`,
					label: "Explorer’s Pack",
					value: "1",
					meta: system === "pf2e" ? "Bulk 2" : "10 lb.",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-i2`,
					label: "Healing Potion",
					value: "2",
					meta: "Consumable",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-i3`,
					label: "Torch / Rations",
					value: "5 days",
					meta: system === "pf2e" ? "Bulk L" : "5 lb.",
					colSpan: 4,
					rowSpan: 1
				}
			]
		};
		case "currency": return {
			id,
			type,
			title: "Currency & Coins",
			width: "half",
			colSpan: 2,
			rowSpan: 2,
			rows: isPathfinder ? [
				{
					id: `${id}-pp`,
					label: "PP",
					value: "",
					meta: "Platinum",
					colSpan: 2,
					rowSpan: 1,
					colStart: 1,
					rowStart: 1
				},
				{
					id: `${id}-gp`,
					label: "GP",
					value: "15",
					meta: "Gold",
					colSpan: 2,
					rowSpan: 1,
					colStart: 1,
					rowStart: 2
				},
				{
					id: `${id}-sp`,
					label: "SP",
					value: "",
					meta: "Silver",
					colSpan: 2,
					rowSpan: 1,
					colStart: 1,
					rowStart: 3
				},
				{
					id: `${id}-cp`,
					label: "CP",
					value: "",
					meta: "Copper",
					colSpan: 2,
					rowSpan: 1,
					colStart: 1,
					rowStart: 4
				}
			] : [
				{
					id: `${id}-pp`,
					label: "PP",
					value: "",
					meta: "Platinum",
					colSpan: 2,
					rowSpan: 1,
					colStart: 1,
					rowStart: 1
				},
				{
					id: `${id}-gp`,
					label: "GP",
					value: "15",
					meta: "Gold",
					colSpan: 2,
					rowSpan: 1,
					colStart: 1,
					rowStart: 2
				},
				{
					id: `${id}-ep`,
					label: "EP",
					value: "",
					meta: "Electrum",
					colSpan: 2,
					rowSpan: 1,
					colStart: 1,
					rowStart: 3
				},
				{
					id: `${id}-sp`,
					label: "SP",
					value: "",
					meta: "Silver",
					colSpan: 2,
					rowSpan: 1,
					colStart: 1,
					rowStart: 4
				},
				{
					id: `${id}-cp`,
					label: "CP",
					value: "",
					meta: "Copper",
					colSpan: 2,
					rowSpan: 1,
					colStart: 1,
					rowStart: 5
				}
			],
			notesText: "",
			notesTitle: "Gems, Trade Bars & Write-In Space",
			notesColSpan: 2,
			notesRowSpan: 2,
			notesColStart: 3,
			notesRowStart: 1
		};
		case "conditions": return {
			id,
			type,
			title: "Conditions & Defenses",
			width: "half",
			colSpan: 2,
			rowSpan: 2,
			rows: [
				{
					id: `${id}-c1`,
					label: "Active Conditions",
					value: "",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-c2`,
					label: "Resistances / Immunities",
					value: "",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-c3`,
					label: system === "pf2e" ? "Dying / Wounded" : "Exhaustion / Death Saves",
					value: "",
					colSpan: 4,
					rowSpan: 1
				}
			]
		};
		case "proficiencies": return {
			id,
			type,
			title: "Proficiencies & Languages",
			width: "half",
			colSpan: 2,
			rowSpan: 2,
			rows: [
				{
					id: `${id}-p1`,
					label: "Armor & Shields",
					value: "",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-p2`,
					label: "Weapons",
					value: "",
					colSpan: 2,
					rowSpan: 1
				},
				{
					id: `${id}-p3`,
					label: "Languages",
					value: "",
					colSpan: 4,
					rowSpan: 1
				}
			]
		};
		case "notes": return {
			id,
			type,
			title: "Campaign Notes & Backstory",
			width: "full",
			colSpan: 4,
			rowSpan: 2,
			rows: [],
			notesText: ""
		};
		default: return {
			id,
			type: "custom",
			title: "Custom Block",
			width: "half",
			colSpan: 2,
			rowSpan: 2,
			rows: [{
				id: `${id}-c1`,
				label: "Field 1",
				value: "",
				colSpan: 2,
				rowSpan: 1
			}, {
				id: `${id}-c2`,
				label: "Field 2",
				value: "",
				colSpan: 2,
				rowSpan: 1
			}],
			notesText: ""
		};
	}
}
function createBlocksForPreset(preset, system) {
	if (preset === "caster") return [
		createBlockByType("identity", system, "caster-0"),
		createBlockByType("abilities", system, "caster-1"),
		createBlockByType("vitals", system, "caster-2"),
		createBlockByType("saves", system, "caster-3"),
		createBlockByType("spells", system, "caster-4"),
		createSpellLevelBlock(system, 0, "caster-5"),
		createSpellLevelBlock(system, 1, "caster-6"),
		createBlockByType("features", system, "caster-7"),
		createBlockByType("notes", system, "caster-8")
	];
	return {
		full: [
			"identity",
			"abilities",
			"vitals",
			"saves",
			"skills",
			"attacks",
			"spells",
			"features",
			"inventory",
			"currency",
			"conditions",
			"proficiencies",
			"notes"
		],
		combat: [
			"identity",
			"abilities",
			"vitals",
			"saves",
			"attacks",
			"conditions"
		],
		blank: ["identity"]
	}[preset].map((t, i) => createBlockByType(t, system, `${preset}-${i}`));
}
function applySheetBlockPlacements(blocks, placements, sortByVisualOrder = true) {
	const updated = blocks.map((b) => {
		const p = placements[b.id];
		return p ? {
			...b,
			colSpan: p.colSpan,
			rowSpan: p.rowSpan,
			width: p.colSpan >= 3 ? "full" : "half",
			colStart: p.colStart,
			rowStart: p.rowStart
		} : b;
	});
	if (!sortByVisualOrder) return updated;
	return updated.sort((a, b) => {
		const aRow = a.rowStart ?? 999;
		const bRow = b.rowStart ?? 999;
		if (aRow !== bRow) return aRow - bRow;
		return (a.colStart ?? 999) - (b.colStart ?? 999);
	});
}
function snapSheetBlockPosition(blocks, blockId, targetColStart, targetRowStart) {
	return applySheetBlockPlacements(blocks, snapSheetBlockToCell(blocks.map((b) => ({
		id: b.id,
		colSpan: b.colSpan,
		rowSpan: b.rowSpan,
		colStart: b.colStart,
		rowStart: b.rowStart
	})), blockId, targetColStart, targetRowStart), true);
}
function packSheetBlocks(blocks) {
	return applySheetBlockPlacements(blocks, packSheetBlocksCompact(blocks.map((b) => ({
		id: b.id,
		colSpan: b.colSpan,
		rowSpan: b.rowSpan,
		colStart: b.colStart,
		rowStart: b.rowStart
	}))), true);
}
function reorderSheetBlocks(blocks, fromIndex, toIndex) {
	if (fromIndex < 0 || toIndex < 0 || fromIndex >= blocks.length || toIndex >= blocks.length || fromIndex === toIndex) return blocks;
	const next = [...blocks];
	const [moved] = next.splice(fromIndex, 1);
	next.splice(toIndex, 0, moved);
	return applySheetBlockPlacements(next, resolveSheetBlockGridLayout(next.map((b) => ({
		id: b.id,
		colSpan: b.colSpan,
		rowSpan: b.rowSpan
	}))).placements, false);
}
function setBlockGridSize(blocks, blockId, colSpan, rowSpan) {
	const nextCol = clampGridSpan(colSpan);
	const nextRow = clampGridSpan(rowSpan);
	const beforeLayout = resolveSheetBlockGridLayout(blocks.map((b) => ({
		id: b.id,
		colSpan: b.colSpan,
		rowSpan: b.rowSpan,
		colStart: b.colStart,
		rowStart: b.rowStart
	})));
	const resized = blocks.map((b) => {
		const cur = beforeLayout.placements[b.id];
		const anchorCol = cur?.colStart ?? b.colStart;
		const anchorRow = cur?.rowStart ?? b.rowStart;
		if (b.id === blockId) return {
			...b,
			colSpan: nextCol,
			rowSpan: nextRow,
			width: nextCol >= 3 ? "full" : "half",
			colStart: typeof anchorCol === "number" ? clampColStartForSpan(anchorCol, nextCol) : void 0,
			rowStart: anchorRow
		};
		return {
			...b,
			colStart: anchorCol,
			rowStart: anchorRow
		};
	});
	const target = resized.find((b) => b.id === blockId);
	if (!target) return resized;
	return applySheetBlockPlacements(resized, resolveSheetBlockGridLayout([{
		id: target.id,
		colSpan: target.colSpan,
		rowSpan: target.rowSpan,
		colStart: target.colStart,
		rowStart: target.rowStart
	}, ...resized.filter((b) => b.id !== blockId).map((b) => ({
		id: b.id,
		colSpan: b.colSpan,
		rowSpan: b.rowSpan,
		colStart: b.colStart,
		rowStart: b.rowStart
	}))]).placements, false);
}
function getCurrencyBoardItems(block) {
	const coinItems = block.rows.map((r) => ({
		id: r.id,
		colSpan: r.colSpan ?? 2,
		rowSpan: r.rowSpan ?? 1,
		colStart: r.colStart,
		rowStart: r.rowStart
	}));
	const notesColSpan = block.notesColSpan ?? 2;
	const notesRowSpan = block.notesRowSpan ?? 2;
	coinItems.push({
		id: CURRENCY_WRITEIN_BUBBLE_ID,
		colSpan: notesColSpan,
		rowSpan: notesRowSpan,
		colStart: block.notesColStart ?? (notesColSpan <= 2 ? 3 : void 0),
		rowStart: block.notesRowStart ?? (notesColSpan <= 2 ? 1 : void 0)
	});
	return coinItems;
}
function applyRowPlacements(rows, placements) {
	return rows.map((r) => {
		const p = placements[r.id];
		return p ? {
			...r,
			colSpan: p.colSpan,
			rowSpan: p.rowSpan,
			colStart: p.colStart,
			rowStart: p.rowStart
		} : r;
	}).sort((a, b) => {
		const aRow = a.rowStart ?? 999;
		const bRow = b.rowStart ?? 999;
		if (aRow !== bRow) return aRow - bRow;
		return (a.colStart ?? 999) - (b.colStart ?? 999);
	});
}
function applySpellPlacements(spells, placements) {
	return spells.map((sp) => {
		const p = placements[sp.id];
		return p ? {
			...sp,
			colSpan: p.colSpan,
			rowSpan: p.rowSpan,
			colStart: p.colStart,
			rowStart: p.rowStart
		} : sp;
	}).sort((a, b) => {
		const aRow = a.rowStart ?? 999;
		const bRow = b.rowStart ?? 999;
		if (aRow !== bRow) return aRow - bRow;
		return (a.colStart ?? 999) - (b.colStart ?? 999);
	});
}
function snapBlockBubblePosition(blocks, blockId, bubbleId, targetColStart, targetRowStart) {
	return blocks.map((b) => {
		if (b.id !== blockId) return b;
		if (b.type === "currency") {
			const nextPlacements = snapBubbleToCell(getCurrencyBoardItems(b), bubbleId, targetColStart, targetRowStart);
			const writeInPlacement = nextPlacements[CURRENCY_WRITEIN_BUBBLE_ID];
			return {
				...b,
				rows: applyRowPlacements(b.rows, nextPlacements),
				notesColStart: writeInPlacement?.colStart ?? b.notesColStart,
				notesRowStart: writeInPlacement?.rowStart ?? b.notesRowStart
			};
		}
		const nextPlacements = snapBubbleToCell(b.rows.map((r) => ({
			id: r.id,
			colSpan: r.colSpan ?? 2,
			rowSpan: r.rowSpan ?? 1,
			colStart: r.colStart,
			rowStart: r.rowStart
		})), bubbleId, targetColStart, targetRowStart);
		return {
			...b,
			rows: applyRowPlacements(b.rows, nextPlacements)
		};
	});
}
function snapSpellBubblePosition(blocks, blockId, spellId, targetColStart, targetRowStart) {
	return blocks.map((b) => {
		if (b.id !== blockId || !Array.isArray(b.spells)) return b;
		const nextPlacements = snapBubbleToCell(b.spells.map((sp) => ({
			id: sp.id,
			colSpan: sp.colSpan ?? 4,
			rowSpan: sp.rowSpan ?? 1,
			colStart: sp.colStart,
			rowStart: sp.rowStart
		})), spellId, targetColStart, targetRowStart);
		return {
			...b,
			spells: applySpellPlacements(b.spells, nextPlacements)
		};
	});
}
function packBlockBubbles(blocks, blockId) {
	return blocks.map((b) => {
		if (b.id !== blockId) return b;
		if (b.type === "spell-level" && Array.isArray(b.spells)) {
			const packed = packBubblesCompact(b.spells.map((sp) => ({
				id: sp.id,
				colSpan: sp.colSpan ?? 4,
				rowSpan: sp.rowSpan ?? 1,
				colStart: sp.colStart,
				rowStart: sp.rowStart
			})));
			return {
				...b,
				spells: applySpellPlacements(b.spells, packed)
			};
		}
		if (b.type === "currency") {
			const packed = packBubblesCompact(getCurrencyBoardItems(b));
			const writeInPlacement = packed[CURRENCY_WRITEIN_BUBBLE_ID];
			return {
				...b,
				rows: applyRowPlacements(b.rows, packed),
				notesColStart: writeInPlacement?.colStart ?? b.notesColStart,
				notesRowStart: writeInPlacement?.rowStart ?? b.notesRowStart
			};
		}
		const packed = packBubblesCompact(b.rows.map((r) => ({
			id: r.id,
			colSpan: r.colSpan ?? 2,
			rowSpan: r.rowSpan ?? 1,
			colStart: r.colStart,
			rowStart: r.rowStart
		})));
		return {
			...b,
			rows: applyRowPlacements(b.rows, packed)
		};
	});
}
function reorderBlockBubbles(blocks, blockId, fromIndex, toIndex) {
	return blocks.map((b) => {
		if (b.id !== blockId) return b;
		if (fromIndex < 0 || toIndex < 0 || fromIndex >= b.rows.length || toIndex >= b.rows.length || fromIndex === toIndex) return b;
		const nextRows = [...b.rows];
		const [moved] = nextRows.splice(fromIndex, 1);
		nextRows.splice(toIndex, 0, moved);
		if (b.type === "currency") {
			const cleanedCoins = nextRows.map((r) => ({
				...r,
				colStart: void 0,
				rowStart: void 0
			}));
			const layout = resolveBubbleGridLayout([{
				id: CURRENCY_WRITEIN_BUBBLE_ID,
				colSpan: b.notesColSpan ?? 2,
				rowSpan: b.notesRowSpan ?? 2,
				colStart: b.notesColStart ?? ((b.notesColSpan ?? 2) <= 2 ? 3 : void 0),
				rowStart: b.notesRowStart ?? ((b.notesColSpan ?? 2) <= 2 ? 1 : void 0)
			}, ...cleanedCoins.map((r) => ({
				id: r.id,
				colSpan: r.colSpan ?? 2,
				rowSpan: r.rowSpan ?? 1
			}))]);
			return {
				...b,
				rows: cleanedCoins.map((r) => ({
					...r,
					colStart: layout.placements[r.id]?.colStart,
					rowStart: layout.placements[r.id]?.rowStart
				}))
			};
		}
		const layout = resolveBubbleGridLayout(nextRows.map((r) => ({
			id: r.id,
			colSpan: r.colSpan ?? 2,
			rowSpan: r.rowSpan ?? 1
		})));
		return {
			...b,
			rows: nextRows.map((r) => ({
				...r,
				colStart: layout.placements[r.id]?.colStart,
				rowStart: layout.placements[r.id]?.rowStart
			}))
		};
	});
}
function setBubbleGridSize(blocks, blockId, bubbleId, colSpan, rowSpan) {
	const nextCol = clampGridSpan(colSpan);
	const nextRow = clampBubbleRowSpan(rowSpan);
	return blocks.map((b) => {
		if (b.id !== blockId) return b;
		const resizedRows = b.rows.map((r) => r.id === bubbleId ? {
			...r,
			colSpan: nextCol,
			rowSpan: nextRow,
			colStart: typeof r.colStart === "number" ? clampColStartForSpan(r.colStart, nextCol) : void 0
		} : r);
		const targetRow = resizedRows.find((r) => r.id === bubbleId);
		if (!targetRow) return {
			...b,
			rows: resizedRows
		};
		if (b.type === "currency") {
			const updatedBlock = {
				...b,
				rows: resizedRows
			};
			const layout = resolveBubbleGridLayout(getCurrencyBoardItems(updatedBlock));
			const writeIn = layout.placements[CURRENCY_WRITEIN_BUBBLE_ID];
			return {
				...updatedBlock,
				rows: resizedRows.map((r) => ({
					...r,
					colStart: layout.placements[r.id]?.colStart,
					rowStart: layout.placements[r.id]?.rowStart
				})),
				notesColStart: writeIn?.colStart ?? b.notesColStart,
				notesRowStart: writeIn?.rowStart ?? b.notesRowStart
			};
		}
		const layout = resolveBubbleGridLayout([{
			id: targetRow.id,
			colSpan: targetRow.colSpan ?? 2,
			rowSpan: targetRow.rowSpan ?? 1,
			colStart: targetRow.colStart,
			rowStart: targetRow.rowStart
		}, ...resizedRows.filter((r) => r.id !== bubbleId).map((r) => ({
			id: r.id,
			colSpan: r.colSpan ?? 2,
			rowSpan: r.rowSpan ?? 1,
			colStart: r.colStart,
			rowStart: r.rowStart
		}))]);
		return {
			...b,
			rows: applyRowPlacements(resizedRows, layout.placements)
		};
	});
}
function reorderSpellBubbles(blocks, blockId, fromIndex, toIndex) {
	return blocks.map((b) => {
		if (b.id !== blockId || !Array.isArray(b.spells)) return b;
		if (fromIndex < 0 || toIndex < 0 || fromIndex >= b.spells.length || toIndex >= b.spells.length || fromIndex === toIndex) return b;
		const nextSpells = [...b.spells];
		const [moved] = nextSpells.splice(fromIndex, 1);
		nextSpells.splice(toIndex, 0, moved);
		const layout = resolveBubbleGridLayout(nextSpells.map((sp) => ({
			id: sp.id,
			colSpan: sp.colSpan ?? 4,
			rowSpan: sp.rowSpan ?? 1
		})));
		return {
			...b,
			spells: nextSpells.map((sp) => ({
				...sp,
				colStart: layout.placements[sp.id]?.colStart,
				rowStart: layout.placements[sp.id]?.rowStart
			}))
		};
	});
}
function setSpellBubbleGridSize(blocks, blockId, spellId, colSpan, rowSpan) {
	const nextCol = clampGridSpan(colSpan);
	const nextRow = clampBubbleRowSpan(rowSpan);
	return blocks.map((b) => {
		if (b.id !== blockId || !Array.isArray(b.spells)) return b;
		const resizedSpells = b.spells.map((sp) => sp.id === spellId ? {
			...sp,
			colSpan: nextCol,
			rowSpan: nextRow,
			colStart: typeof sp.colStart === "number" ? clampColStartForSpan(sp.colStart, nextCol) : void 0
		} : sp);
		const target = resizedSpells.find((sp) => sp.id === spellId);
		if (!target) return {
			...b,
			spells: resizedSpells
		};
		const layout = resolveBubbleGridLayout([{
			id: target.id,
			colSpan: target.colSpan ?? 4,
			rowSpan: target.rowSpan ?? 1,
			colStart: target.colStart,
			rowStart: target.rowStart
		}, ...resizedSpells.filter((sp) => sp.id !== spellId).map((sp) => ({
			id: sp.id,
			colSpan: sp.colSpan ?? 4,
			rowSpan: sp.rowSpan ?? 1,
			colStart: sp.colStart,
			rowStart: sp.rowStart
		}))]);
		return {
			...b,
			spells: applySpellPlacements(resizedSpells, layout.placements)
		};
	});
}
function updateSpellBubble(blocks, blockId, spellId, patch) {
	return blocks.map((b) => b.id === blockId && Array.isArray(b.spells) ? {
		...b,
		spells: b.spells.map((sp) => sp.id === spellId ? {
			...sp,
			...patch
		} : sp)
	} : b);
}
/**
* Clears all editable field values across every block to empty strings
* so the player gets a spotless blank printable character sheet with write-in lines.
*/
function clearAllBlockValues(blocks) {
	return blocks.map((b) => ({
		...b,
		rows: b.rows.map((r) => ({
			...r,
			value: "",
			meta: ""
		})),
		notesText: "",
		spellSlotsTotal: b.type === "spell-level" ? "" : b.spellSlotsTotal,
		spells: b.type === "spell-level" ? [] : b.spells
	}));
}
function removeBlockFromSheet(blocks, blockId) {
	return blocks.filter((b) => b.id !== blockId);
}
function createCustomSheetFromPreset(name, system, author, preset = "full", characterClass) {
	return {
		id: `csheet-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
		name: name.trim() || "Custom Character Sheet",
		system,
		characterClass: characterClass ?? getDefaultClassForEdition(system),
		author: author.trim() || "Community Creator",
		updatedAt: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
		blocks: createBlocksForPreset(preset, system)
	};
}
// src/utils/customSheetPrint.ts
var LETTER_PAGE_HEIGHT_PX = 1056;
/**
* Splits placed blocks cleanly into physical 8.5" × 11" US-Letter pages (8 full rows / 16 half-rows per page).
* Never slices a block across a page boundary and never alters any block's size or column alignment.
*/
function paginateSheetBlocksForLetter(blocks, placements, rowsPerPage = 8) {
	const halfRowsPerPage = Math.max(2, Math.round(rowsPerPage * 2));
	const blockById = new Map(blocks.map((b) => [b.id, b]));
	const orderedPlacements = blocks.map((b) => placements[b.id]).filter((p) => Boolean(p)).sort((a, b) => a.rowStart !== b.rowStart ? a.rowStart - b.rowStart : a.colStart - b.colStart);
	if (orderedPlacements.length === 0) return [{
		pageNumber: 1,
		totalPages: 1,
		blocks: []
	}];
	const pageBuckets = /* @__PURE__ */ new Map();
	const pageOccupied = /* @__PURE__ */ new Map();
	let maxPageIdx = 0;
	const canFitOnPage = (occ, colTrack, colTracks, rowOffset0, rowTracks) => {
		if (rowOffset0 + rowTracks > halfRowsPerPage) return false;
		for (let r = rowOffset0; r < rowOffset0 + rowTracks; r++) for (let c = colTrack; c < colTrack + colTracks; c++) if (occ.has(`${c},${r}`)) return false;
		return true;
	};
	const markOnPage = (occ, colTrack, colTracks, rowOffset0, rowTracks) => {
		for (let r = rowOffset0; r < rowOffset0 + rowTracks; r++) for (let c = colTrack; c < colTrack + colTracks; c++) occ.add(`${c},${r}`);
	};
	for (const placement of orderedPlacements) {
		const block = blockById.get(placement.id);
		if (!block) continue;
		const colTrack = startToHalfTrack(placement.colStart);
		const colTracks = spanToHalfTracks(placement.colSpan);
		const startHalfTrack0 = startToHalfTrack(placement.rowStart) - 1;
		const spanHalfTracks = Math.min(halfRowsPerPage, spanToHalfTracks(placement.rowSpan));
		let pageIdx = Math.floor(startHalfTrack0 / halfRowsPerPage);
		let offsetInPage = startHalfTrack0 - pageIdx * halfRowsPerPage;
		if (offsetInPage > 0 && offsetInPage + spanHalfTracks > halfRowsPerPage) {
			pageIdx += 1;
			offsetInPage = 0;
		}
		let placed = false;
		while (!placed) {
			let occ = pageOccupied.get(pageIdx);
			if (!occ) {
				occ = /* @__PURE__ */ new Set();
				pageOccupied.set(pageIdx, occ);
			}
			let candidateRow = offsetInPage;
			while (candidateRow + spanHalfTracks <= halfRowsPerPage) {
				if (canFitOnPage(occ, colTrack, colTracks, candidateRow, spanHalfTracks)) {
					markOnPage(occ, colTrack, colTracks, candidateRow, spanHalfTracks);
					offsetInPage = candidateRow;
					placed = true;
					break;
				}
				candidateRow += 1;
			}
			if (!placed) {
				pageIdx += 1;
				offsetInPage = 0;
			}
		}
		maxPageIdx = Math.max(maxPageIdx, pageIdx);
		const list = pageBuckets.get(pageIdx) ?? [];
		list.push({
			block,
			placement,
			pageRowStart: 1 + offsetInPage / 2
		});
		pageBuckets.set(pageIdx, list);
	}
	const totalPages = maxPageIdx + 1;
	const pages = [];
	for (let i = 0; i < totalPages; i++) pages.push({
		pageNumber: i + 1,
		totalPages,
		blocks: pageBuckets.get(i) ?? []
	});
	return pages;
}
function escapeHtml(raw) {
	return String(raw ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function renderBubbleTrackStyle(colStart, colSpan, rowStart, rowSpan) {
	return `grid-column:${startToHalfTrack(colStart)} / span ${spanToHalfTracks(colSpan)};grid-row:${startToHalfTrack(rowStart)} / span ${spanToHalfTracks(rowSpan)};`;
}
function renderBlockBodyHtml(block, system) {
	if (block.type === "notes") {
		const text = (block.notesText ?? "").trim();
		return `<div class="block-stack">${text ? `<div class="notes-text">${escapeHtml(text)}</div>` : block.rows.length === 0 ? `<div class="writein-lines">${Array.from({ length: 5 }).map(() => "<div class=\"writein-rule\"></div>").join("")}</div>` : ""}${block.rows.length > 0 ? renderRowBubblesHtml(block) : ""}</div>`;
	}
	if (block.type === "spell-level") {
		const level = typeof block.spellLevel === "number" ? block.spellLevel : 0;
		const spells = Array.isArray(block.spells) ? block.spells : [];
		const slotsHtml = level > 0 ? `<span class="spell-slots">Slots: ${block.spellSlotsTotal?.trim() ? `<strong>${escapeHtml(block.spellSlotsTotal)}</strong>` : "<span class=\"inline-rule short\"></span>"}</span>` : "";
		const subBar = `<div class="spell-subbar"><span>${escapeHtml(formatSpellLevelTitle(level, system))}</span>${slotsHtml}</div>`;
		if (spells.length === 0) return `<div class="block-stack">${subBar}<div class="writein-lines">${Array.from({ length: 5 }).map((_, idx) => `<div class="spell-blank-row"><span>${idx + 1}.</span><span class="inline-rule wide"></span><span class="inline-rule med"></span></div>`).join("")}</div></div>`;
		const layout = resolveBubbleGridLayout(spells.map((sp) => ({
			id: sp.id,
			colSpan: sp.colSpan ?? 4,
			rowSpan: sp.rowSpan ?? 1,
			colStart: sp.colStart,
			rowStart: sp.rowStart
		})));
		return `<div class="block-stack">${subBar}<div class="bubble-grid">${spells.map((sp) => {
			const p = layout.placements[sp.id];
			const style = p ? renderBubbleTrackStyle(p.colStart, p.colSpan, p.rowStart, p.rowSpan) : "";
			const dmg = formatSpellDamageSummary(sp);
			return `<div class="bubble-card" style="${style}">
          <div class="spell-head">
            <span class="spell-name">${escapeHtml(sp.name)}</span>
            ${dmg ? `<span class="spell-dmg">${escapeHtml(dmg)}</span>` : ""}
          </div>
          <div class="spell-meta">${escapeHtml(sp.school)} · ${escapeHtml(sp.castingTime)} · ${escapeHtml(sp.range)}</div>
        </div>`;
		}).join("")}</div></div>`;
	}
	if (block.type === "abilities") {
		const layout = resolveBubbleGridLayout(block.rows.map((r) => ({
			id: r.id,
			colSpan: r.colSpan ?? 2,
			rowSpan: r.rowSpan ?? 1,
			colStart: r.colStart,
			rowStart: r.rowStart
		})));
		return `<div class="bubble-grid">${block.rows.map((r) => {
			const p = layout.placements[r.id];
			const style = p ? renderBubbleTrackStyle(p.colStart, p.colSpan, p.rowStart, p.rowSpan) : "";
			const mod = computeAbilityModifier(r.value);
			const valHtml = r.value.trim() ? `<div class="ability-score">${escapeHtml(r.value)}</div>` : "<div class=\"ability-blank\"><span class=\"inline-rule short\"></span></div>";
			const modHtml = mod ? `<div class="ability-mod">${escapeHtml(mod)}</div>` : "<div class=\"ability-blank\"><span class=\"inline-rule tiny dashed\"></span></div>";
			return `<div class="bubble-card ability-card" style="${style}">
          <div class="ability-label">${escapeHtml(r.label)}</div>
          ${valHtml}
          ${modHtml}
        </div>`;
		}).join("")}</div>`;
	}
	if (block.type === "currency") {
		const notesColSpan = block.notesColSpan ?? 2;
		const notesRowSpan = block.notesRowSpan ?? 2;
		const layout = resolveBubbleGridLayout([...block.rows.map((coin) => ({
			id: coin.id,
			colSpan: coin.colSpan ?? 2,
			rowSpan: coin.rowSpan ?? 1,
			colStart: coin.colStart,
			rowStart: coin.rowStart
		})), {
			id: CURRENCY_WRITEIN_BUBBLE_ID,
			colSpan: notesColSpan,
			rowSpan: notesRowSpan,
			colStart: block.notesColStart ?? (notesColSpan <= 2 ? 3 : 1),
			rowStart: block.notesRowStart ?? (notesColSpan <= 2 ? 1 : void 0)
		}]);
		const coinHtml = block.rows.map((coin) => {
			const p = layout.placements[coin.id];
			const style = p ? renderBubbleTrackStyle(p.colStart, p.colSpan, p.rowStart, p.rowSpan) : "";
			const val = coin.value.trim() ? `<span class="coin-val">${escapeHtml(coin.value)}</span>` : "<span class=\"inline-rule\"></span>";
			return `<div class="bubble-card coin-card" style="${style}">
          <span class="coin-pill">${escapeHtml(coin.label)}</span>
          ${val}
        </div>`;
		}).join("");
		const notesPlacement = layout.placements[CURRENCY_WRITEIN_BUBBLE_ID];
		const notesStyle = notesPlacement ? renderBubbleTrackStyle(notesPlacement.colStart, notesPlacement.colSpan, notesPlacement.rowStart, notesPlacement.rowSpan) : "";
		const notesTitle = block.notesTitle ?? "Gems, Trade Bars & Write-In Space";
		const notesBody = block.notesText?.trim() ? `<div class="notes-text">${escapeHtml(block.notesText)}</div>` : `<div class="writein-lines">${Array.from({ length: 4 }).map(() => "<div class=\"writein-rule dashed\"></div>").join("")}</div>`;
		return `<div class="bubble-grid">${coinHtml}${`<div class="bubble-card currency-notes" style="${notesStyle}">
      <div class="currency-notes-title">${escapeHtml(notesTitle)}</div>
      ${notesBody}
    </div>`}</div>`;
	}
	return `<div class="block-stack">${renderRowBubblesHtml(block)}${block.type === "custom" && block.notesText?.trim() ? `<div class="notes-text">${escapeHtml(block.notesText)}</div>` : ""}</div>`;
}
function renderRowBubblesHtml(block) {
	if (!block.rows.length) return "";
	const layout = resolveBubbleGridLayout(block.rows.map((r) => ({
		id: r.id,
		colSpan: r.colSpan ?? 2,
		rowSpan: r.rowSpan ?? 1,
		colStart: r.colStart,
		rowStart: r.rowStart
	})));
	return `<div class="bubble-grid">${block.rows.map((r) => {
		const p = layout.placements[r.id];
		const style = p ? renderBubbleTrackStyle(p.colStart, p.colSpan, p.rowStart, p.rowSpan) : "";
		const val = r.value.trim() ? `<span class="row-value">${escapeHtml(r.value)}</span>` : "<span class=\"inline-rule\"></span>";
		const meta = r.meta?.trim() ? `<span class="row-meta">${escapeHtml(r.meta)}</span>` : "";
		return `<div class="bubble-card row-card" style="${style}">
        <span class="row-label">${escapeHtml(r.label)}:</span>
        ${val}
        ${meta}
      </div>`;
	}).join("")}</div>`;
}
/**
* Generates a complete, self-contained 8.5" × 11" US-Letter printable HTML document
* with exact 8-sub-column × 16-half-row CSS Grid geometry and clean page breaks.
*/
function buildPrintableCustomSheetHtml(sheet, activeClass, pages) {
	const systemLabel = SYSTEM_LABELS[sheet.system] ?? sheet.system;
	const pagesHtml = pages.map((page) => {
		const blocksHtml = page.blocks.map(({ block, placement, pageRowStart }) => {
			return `<section class="sheet-block" style="grid-column:${startToHalfTrack(placement.colStart)} / span ${spanToHalfTracks(placement.colSpan)};grid-row:${startToHalfTrack(pageRowStart)} / span ${spanToHalfTracks(placement.rowSpan)};">
            <div class="block-header">${escapeHtml(block.title)}</div>
            <div class="block-body">${renderBlockBodyHtml(block, sheet.system)}</div>
          </section>`;
		}).join("\n");
		const mastheadHtml = page.pageNumber === 1 ? `<header class="letterhead-banner">
              <div class="lh-left">
                <div class="lh-kicker">${escapeHtml(systemLabel)} · ${escapeHtml(activeClass)} · Custom Character Sheet</div>
                <h1 class="lh-title">${escapeHtml(sheet.name)}</h1>
              </div>
              <div class="lh-right">
                <div>US Letter (8.5&quot; × 11&quot;)</div>
                <div>Updated ${escapeHtml(sheet.updatedAt)}</div>
              </div>
            </header>` : `<header class="letterhead-continuation">
              <span class="lh-cont-title">${escapeHtml(sheet.name)}</span>
              <span class="lh-cont-meta">${escapeHtml(systemLabel)} · ${escapeHtml(activeClass)} · Page ${page.pageNumber} of ${page.totalPages}</span>
            </header>`;
		return `<article class="letter-page${page.pageNumber > 1 ? " page-break" : ""}">
        ${mastheadHtml}
        <div class="sheet-grid">
          ${blocksHtml}
        </div>
        <footer class="letter-footer">
          <span>MythosForge · ${escapeHtml(sheet.name)}</span>
          <span>Page ${page.pageNumber} of ${page.totalPages}</span>
        </footer>
      </article>`;
	}).join("\n");
	return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(sheet.name)} — Printable Character Sheet</title>
  <style>
    @page {
      size: letter portrait;
      margin: 0.25in;
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #0f172a;
      font-family: "Manrope", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .letter-page {
      width: 8in;
      height: 10.5in;
      margin: 0 auto;
      padding: 18px 20px 14px;
      background: #ffffff;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .page-break {
      break-before: page;
      page-break-before: always;
    }
    .letterhead-banner {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 14px;
      margin-bottom: 10px;
      border: 1.5px solid #0f172a;
      border-bottom: 3px solid #b45309;
      border-radius: 6px;
      background: #f8fafc;
    }
    .lh-kicker {
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #475569;
    }
    .lh-title {
      margin: 2px 0 0;
      font-family: Georgia, "Times New Roman", serif;
      font-size: 18px;
      font-weight: 700;
      color: #0f172a;
    }
    .lh-right {
      text-align: right;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 9px;
      color: #475569;
      line-height: 1.4;
    }
    .letterhead-continuation {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 6px;
      margin-bottom: 10px;
      border-bottom: 1.5px solid #334155;
      font-size: 10px;
    }
    .lh-cont-title {
      font-family: Georgia, "Times New Roman", serif;
      font-weight: 700;
      color: #0f172a;
    }
    .lh-cont-meta {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 9px;
      color: #475569;
    }
    .sheet-grid {
      flex: 1;
      min-height: 0;
      display: grid;
      grid-template-columns: repeat(8, minmax(0, 1fr));
      grid-template-rows: repeat(16, 48px);
      gap: 8px;
    }
    .sheet-block {
      display: flex;
      flex-direction: column;
      min-width: 0;
      min-height: 0;
      background: #ffffff;
      border: 1.5px solid #1e293b;
      border-radius: 6px;
      overflow: hidden;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .block-header {
      flex-shrink: 0;
      padding: 4px 8px;
      background: #f1f5f9;
      border-bottom: 1px solid #cbd5e1;
      font-family: Georgia, "Times New Roman", serif;
      font-size: 10.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #0f172a;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .block-body {
      flex: 1;
      min-height: 0;
      padding: 6px;
      overflow: hidden;
    }
    .block-stack {
      display: flex;
      flex-direction: column;
      gap: 6px;
      height: 100%;
    }
    .bubble-grid {
      display: grid;
      grid-template-columns: repeat(8, minmax(0, 1fr));
      grid-auto-rows: minmax(14px, auto);
      gap: 4px;
    }
    .bubble-card {
      border: 1px solid #cbd5e1;
      border-radius: 4px;
      background: #f8fafc;
      padding: 3px 6px;
      min-width: 0;
      overflow: hidden;
    }
    .row-card {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 2px 5px;
      font-size: 9.5px;
      line-height: 1.25;
    }
    .row-label {
      font-weight: 700;
      color: #334155;
      white-space: nowrap;
    }
    .row-value {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-weight: 700;
      color: #0f172a;
      white-space: nowrap;
    }
    .row-meta {
      font-size: 8px;
      color: #64748b;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 80px;
    }
    .ability-card {
      text-align: center;
      padding: 4px;
    }
    .ability-label {
      font-size: 8.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #475569;
    }
    .ability-score {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 13px;
      font-weight: 700;
      color: #0f172a;
    }
    .ability-mod {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10px;
      font-weight: 700;
      color: #9f1239;
    }
    .ability-blank {
      display: flex;
      justify-content: center;
      padding: 3px 6px;
    }
    .coin-card {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 9.5px;
    }
    .coin-pill {
      display: inline-block;
      min-width: 24px;
      text-align: center;
      padding: 1px 4px;
      border-radius: 3px;
      background: #e2e8f0;
      color: #0f172a;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 9px;
      font-weight: 700;
    }
    .coin-val {
      flex: 1;
      text-align: right;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-weight: 700;
    }
    .currency-notes {
      background: #fdfbf7;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .currency-notes-title {
      font-size: 8.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #64748b;
    }
    .spell-subbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 9px;
      font-weight: 700;
      text-transform: uppercase;
      color: #475569;
      padding-bottom: 3px;
      border-bottom: 1px solid #e2e8f0;
    }
    .spell-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 4px;
    }
    .spell-name {
      font-size: 9.5px;
      font-weight: 700;
      color: #0f172a;
    }
    .spell-dmg {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 8.5px;
      font-weight: 700;
      color: #9f1239;
    }
    .spell-meta {
      font-size: 8px;
      color: #64748b;
      margin-top: 1px;
    }
    .spell-blank-row {
      display: flex;
      align-items: flex-end;
      gap: 6px;
      font-size: 8.5px;
      color: #64748b;
    }
    .notes-text {
      font-size: 9.5px;
      line-height: 1.45;
      white-space: pre-wrap;
      color: #1e293b;
    }
    .writein-lines {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 10px;
      flex: 1;
      padding: 4px 0;
    }
    .writein-rule {
      border-bottom: 1px solid #94a3b8;
      height: 12px;
    }
    .writein-rule.dashed {
      border-bottom-style: dashed;
    }
    .inline-rule {
      display: inline-block;
      flex: 1;
      min-width: 32px;
      height: 11px;
      border-bottom: 1px solid #64748b;
    }
    .inline-rule.short { flex: 0 0 40px; min-width: 40px; }
    .inline-rule.tiny { flex: 0 0 28px; min-width: 28px; }
    .inline-rule.wide { flex: 2; }
    .inline-rule.med { flex: 1; max-width: 96px; }
    .inline-rule.dashed { border-bottom-style: dashed; }
    .letter-footer {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 8px;
      padding-top: 5px;
      border-top: 1px solid #cbd5e1;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 8.5px;
      color: #64748b;
    }
  </style>
</head>
<body>
  ${pagesHtml}
</body>
</html>`;
}
/**
* Triggers native browser printing via a dedicated isolated same-origin hidden <iframe>
* so the custom 8.5" × 11" character sheet prints cleanly from any mode (Edit or Preview)
* without app chrome, scroll clipping, or flex-container distortion.
*/
function triggerCustomSheetPrint(sheet, activeClass, pages, fallbackWindowPrint) {
	return new Promise((resolve) => {
		const html = buildPrintableCustomSheetHtml(sheet, activeClass, pages);
		try {
			const existing = document.getElementById("mythosforge-custom-sheet-print-frame");
			if (existing) existing.remove();
			const iframe = document.createElement("iframe");
			iframe.id = "mythosforge-custom-sheet-print-frame";
			iframe.setAttribute("aria-hidden", "true");
			iframe.style.position = "fixed";
			iframe.style.right = "0";
			iframe.style.bottom = "0";
			iframe.style.width = "1px";
			iframe.style.height = "1px";
			iframe.style.border = "0";
			iframe.style.opacity = "0";
			iframe.style.pointerEvents = "none";
			let cleanedUp = false;
			const cleanup = () => {
				if (cleanedUp) return;
				cleanedUp = true;
				window.setTimeout(() => {
					iframe.remove();
				}, 600);
			};
			const runIframePrint = () => {
				try {
					const win = iframe.contentWindow;
					if (!win) throw new Error("Print frame unavailable");
					win.addEventListener("afterprint", cleanup, { once: true });
					win.focus();
					win.print();
					window.setTimeout(cleanup, 3e4);
					resolve({
						ok: true,
						method: "iframe"
					});
				} catch {
					cleanup();
					if (fallbackWindowPrint) fallbackWindowPrint();
					else window.print();
					resolve({
						ok: true,
						method: "window"
					});
				}
			};
			iframe.onload = () => {
				window.requestAnimationFrame(() => {
					window.setTimeout(runIframePrint, 60);
				});
			};
			iframe.srcdoc = html;
			document.body.appendChild(iframe);
		} catch {
			if (fallbackWindowPrint) fallbackWindowPrint();
			else window.print();
			resolve({
				ok: true,
				method: "window"
			});
		}
	});
}
function downloadPrintableSheetHtml(sheet, activeClass, pages) {
	const html = buildPrintableCustomSheetHtml(sheet, activeClass, pages);
	const blob = new Blob([html], { type: "text/html;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = `${sheet.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "custom-sheet"}-letter.html`;
	a.click();
	URL.revokeObjectURL(url);
}
// src/components/CustomSheetBlockBody.tsx
var import_jsx_runtime = require_jsx_runtime();
var BUBBLE_TRACK_COL_START_CLASSES = {
	1: "col-start-1",
	2: "col-start-2",
	3: "col-start-3",
	4: "col-start-4",
	5: "col-start-5",
	6: "col-start-6",
	7: "col-start-7",
	8: "col-start-8"
};
var BUBBLE_TRACK_COL_SPAN_CLASSES = {
	1: "col-span-1",
	2: "col-span-2",
	3: "col-span-3",
	4: "col-span-4",
	5: "col-span-5",
	6: "col-span-6",
	7: "col-span-7",
	8: "col-span-8"
};
var BUBBLE_TRACK_ROW_START_CLASSES = {
	1: "row-start-1",
	2: "row-start-2",
	3: "row-start-3",
	4: "row-start-4",
	5: "row-start-5",
	6: "row-start-6",
	7: "row-start-7",
	8: "row-start-8",
	9: "row-start-9",
	10: "row-start-10",
	11: "row-start-11",
	12: "row-start-12",
	13: "row-start-[13]",
	14: "row-start-[14]",
	15: "row-start-[15]",
	16: "row-start-[16]",
	17: "row-start-[17]",
	18: "row-start-[18]",
	19: "row-start-[19]",
	20: "row-start-[20]",
	21: "row-start-[21]",
	22: "row-start-[22]",
	23: "row-start-[23]",
	24: "row-start-[24]",
	25: "row-start-[25]",
	26: "row-start-[26]",
	27: "row-start-[27]",
	28: "row-start-[28]",
	29: "row-start-[29]",
	30: "row-start-[30]",
	31: "row-start-[31]",
	32: "row-start-[32]",
	33: "row-start-[33]",
	34: "row-start-[34]",
	35: "row-start-[35]",
	36: "row-start-[36]",
	37: "row-start-[37]",
	38: "row-start-[38]",
	39: "row-start-[39]",
	40: "row-start-[40]",
	41: "row-start-[41]",
	42: "row-start-[42]",
	43: "row-start-[43]",
	44: "row-start-[44]",
	45: "row-start-[45]",
	46: "row-start-[46]",
	47: "row-start-[47]",
	48: "row-start-[48]"
};
var BUBBLE_TRACK_ROW_SPAN_CLASSES = {
	1: "row-span-1",
	2: "row-span-2",
	3: "row-span-3",
	4: "row-span-4"
};
var BUBBLE_ROW_UNIT_PX = 68;
var BUBBLE_GAP_PX = 6;
function getBubblePlacementClasses(placement) {
	const cStart = startToHalfTrack(placement.colStart);
	const cSpan = spanToHalfTracks(placement.colSpan);
	const rStart = startToHalfTrack(placement.rowStart);
	const rSpan = spanToHalfTracks(placement.rowSpan);
	return `${BUBBLE_TRACK_COL_START_CLASSES[cStart] ?? "col-start-1"} ${BUBBLE_TRACK_COL_SPAN_CLASSES[cSpan] ?? "col-span-4"} ${BUBBLE_TRACK_ROW_START_CLASSES[rStart] ?? "row-start-auto"} ${BUBBLE_TRACK_ROW_SPAN_CLASSES[rSpan] ?? "row-span-2"}`;
}
var WriteInLine = ({ label, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
	"data-testid": "writein-line",
	"aria-label": `Blank write-in line for ${label}`,
	className: `inline-block flex-1 min-w-[44px] h-4 border-b border-slate-500/80 ${className}`
});
var CustomSheetBlockBody = ({ block, system, characterClass, viewMode, snapMode = "half", onUpdateBlock, onUpdateRow, onAddRow, onDeleteRow, onMoveBubble, onResizeBubble, onSnapBubble, onPackBubbles, onOpenSpellPicker, onUpdateSpellBubble, onDeleteSpell, onMoveSpellBubble, onResizeSpellBubble, onSnapSpellBubble, onBubbleResizeActiveChange }) => {
	const [expandedSpellIds, setExpandedSpellIds] = (0, import_react.useState)({});
	const [editingSpellIds, setEditingSpellIds] = (0, import_react.useState)({});
	const [bubbleResize, setBubbleResize] = (0, import_react.useState)(null);
	const [bubbleSnapDrag, setBubbleSnapDrag] = (0, import_react.useState)(null);
	const bubbleGridRef = (0, import_react.useRef)(null);
	function toggleSpellDesc(spellId) {
		setExpandedSpellIds((prev) => ({
			...prev,
			[spellId]: !prev[spellId]
		}));
	}
	function toggleSpellEdit(spellId) {
		setEditingSpellIds((prev) => ({
			...prev,
			[spellId]: !prev[spellId]
		}));
	}
	function startBubbleCornerResize(e, targetKind, targetId, startColSpan, startRowSpan) {
		e.preventDefault();
		e.stopPropagation();
		const gridWidth = bubbleGridRef.current?.clientWidth ?? 400;
		const colUnitPx = Math.max(40, (gridWidth + BUBBLE_GAP_PX) / 4);
		try {
			e.currentTarget.setPointerCapture(e.pointerId);
		} catch {}
		onBubbleResizeActiveChange?.(true);
		setBubbleResize({
			targetKind,
			targetId,
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			startColSpan,
			startRowSpan,
			previewColSpan: startColSpan,
			previewRowSpan: startRowSpan,
			colUnitPx
		});
	}
	function moveBubbleCornerResize(e) {
		if (!bubbleResize || e.pointerId !== bubbleResize.pointerId) return;
		e.preventDefault();
		e.stopPropagation();
		const next = computeResizedBubbleSpan({
			startColSpan: bubbleResize.startColSpan,
			startRowSpan: bubbleResize.startRowSpan,
			deltaX: e.clientX - bubbleResize.startX,
			deltaY: e.clientY - bubbleResize.startY,
			colUnitPx: bubbleResize.colUnitPx,
			rowUnitPx: 74,
			snapMode
		});
		if (next.colSpan !== bubbleResize.previewColSpan || next.rowSpan !== bubbleResize.previewRowSpan) setBubbleResize((prev) => prev ? {
			...prev,
			previewColSpan: next.colSpan,
			previewRowSpan: next.rowSpan
		} : null);
	}
	function endBubbleCornerResize(e) {
		if (!bubbleResize || e.pointerId !== bubbleResize.pointerId) return;
		e.preventDefault();
		e.stopPropagation();
		try {
			e.currentTarget.releasePointerCapture(e.pointerId);
		} catch {}
		if (bubbleResize.targetKind === "row") onResizeBubble(block.id, bubbleResize.targetId, bubbleResize.previewColSpan, bubbleResize.previewRowSpan);
		else if (bubbleResize.targetKind === "spell") onResizeSpellBubble(block.id, bubbleResize.targetId, bubbleResize.previewColSpan, bubbleResize.previewRowSpan);
		else {
			const nextCol = bubbleResize.previewColSpan;
			const clampedStart = typeof block.notesColStart === "number" ? clampColStartForSpan(block.notesColStart, nextCol) : nextCol <= 2 ? 3 : 1;
			onUpdateBlock(block.id, {
				notesColSpan: nextCol,
				notesRowSpan: bubbleResize.previewRowSpan,
				notesColStart: clampedStart
			});
		}
		setBubbleResize(null);
		onBubbleResizeActiveChange?.(false);
	}
	function startBubbleSnapDrag(e, boardKind, placement, totalRows) {
		if (viewMode !== "edit" || bubbleResize) return;
		e.preventDefault();
		e.stopPropagation();
		const gridRect = bubbleGridRef.current?.getBoundingClientRect();
		const bubbleRect = e.currentTarget.closest("[data-bubble-id]")?.getBoundingClientRect();
		const grabOffsetX = bubbleRect ? Math.max(0, e.clientX - bubbleRect.left) : 16;
		const grabOffsetY = bubbleRect ? Math.max(0, e.clientY - bubbleRect.top) : 12;
		const safeRows = Math.max(1, totalRows);
		const estimatedRowUnit = gridRect ? Math.max(52, (gridRect.height - BUBBLE_GAP_PX * (safeRows - 1)) / safeRows) : BUBBLE_ROW_UNIT_PX;
		try {
			e.currentTarget.setPointerCapture(e.pointerId);
		} catch {}
		onBubbleResizeActiveChange?.(true);
		setBubbleSnapDrag({
			boardKind,
			bubbleId: placement.id,
			pointerId: e.pointerId,
			colSpan: placement.colSpan,
			rowSpan: placement.rowSpan,
			origColStart: placement.colStart,
			origRowStart: placement.rowStart,
			previewColStart: placement.colStart,
			previewRowStart: placement.rowStart,
			grabOffsetX,
			grabOffsetY,
			rowUnitPx: estimatedRowUnit,
			maxRows: safeRows
		});
	}
	function moveBubbleSnapDrag(e) {
		if (!bubbleSnapDrag || e.pointerId !== bubbleSnapDrag.pointerId) return;
		e.preventDefault();
		e.stopPropagation();
		const gridRect = bubbleGridRef.current?.getBoundingClientRect();
		if (!gridRect) return;
		const target = computeSnapTargetCell({
			pointerX: e.clientX,
			pointerY: e.clientY,
			gridLeft: gridRect.left,
			gridTop: gridRect.top,
			gridWidth: gridRect.width,
			colSpan: bubbleSnapDrag.colSpan,
			rowSpan: bubbleSnapDrag.rowSpan,
			rowUnitPx: bubbleSnapDrag.rowUnitPx,
			gapPx: BUBBLE_GAP_PX,
			maxRows: bubbleSnapDrag.maxRows,
			grabOffsetX: bubbleSnapDrag.grabOffsetX,
			grabOffsetY: bubbleSnapDrag.grabOffsetY,
			snapMode
		});
		if (target.colStart !== bubbleSnapDrag.previewColStart || target.rowStart !== bubbleSnapDrag.previewRowStart) setBubbleSnapDrag((prev) => prev ? {
			...prev,
			previewColStart: target.colStart,
			previewRowStart: target.rowStart
		} : null);
	}
	function endBubbleSnapDrag(e) {
		if (!bubbleSnapDrag || e.pointerId !== bubbleSnapDrag.pointerId) return;
		e.preventDefault();
		e.stopPropagation();
		try {
			e.currentTarget.releasePointerCapture(e.pointerId);
		} catch {}
		const { boardKind, bubbleId, previewColStart, previewRowStart, origColStart, origRowStart } = bubbleSnapDrag;
		if (previewColStart !== origColStart || previewRowStart !== origRowStart) {
			if (boardKind === "spell") onSnapSpellBubble(block.id, bubbleId, previewColStart, previewRowStart);
			else onSnapBubble(block.id, bubbleId, previewColStart, previewRowStart);
		}
		setBubbleSnapDrag(null);
		onBubbleResizeActiveChange?.(false);
	}
	function renderBubbleDragHandle(boardKind, label, placement, totalRows, isDraggingThis, customTestId) {
		if (viewMode !== "edit") return null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"data-testid": customTestId ?? `bubble-drag-handle-${placement.id}`,
			"aria-label": `Drag ${label} bubble to snap anywhere in box`,
			title: "Drag to snap this bubble into any grid slot",
			onPointerDown: (e) => startBubbleSnapDrag(e, boardKind, placement, totalRows),
			onPointerMove: moveBubbleSnapDrag,
			onPointerUp: endBubbleSnapDrag,
			onPointerCancel: endBubbleSnapDrag,
			className: `no-print touch-none w-5 h-5 inline-flex items-center justify-center rounded border transition-colors shrink-0 ${isDraggingThis ? "cursor-grabbing border-[#6A32A8] bg-[#6A32A8] hover:bg-[#7D42BF] text-[#F1E8D8]" : "cursor-grab border-slate-200 bg-white text-slate-500 hover:border-[#6A32A8] hover:text-[#6A32A8]"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripVertical, { className: "w-3 h-3" })
		});
	}
	function renderSnapLiveBadge(placement, isDraggingThis) {
		if (!isDraggingThis || viewMode !== "edit") return null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-testid": "bubble-snap-live-badge",
			className: "no-print pointer-events-none absolute -top-2.5 right-2 px-1.5 py-0.5 rounded bg-[#6A32A8] hover:bg-[#7D42BF] text-[#F1E8D8] font-mono-tabular text-[9px] font-bold shadow z-30 whitespace-nowrap",
			children: [
				"Snap C",
				placement.colStart,
				"·R",
				placement.rowStart
			]
		});
	}
	function renderSnapGridGuides(boardKind, totalRows) {
		if (viewMode !== "edit" || !bubbleSnapDrag || bubbleSnapDrag.boardKind !== boardKind) return null;
		const maxGuideRow = Math.min(24, Math.max(totalRows + 1, Math.ceil(bubbleSnapDrag.previewRowStart + bubbleSnapDrag.rowSpan - 1)));
		const targetCStart = startToHalfTrack(bubbleSnapDrag.previewColStart);
		const targetCSpan = spanToHalfTracks(bubbleSnapDrag.colSpan);
		const targetRStart = startToHalfTrack(bubbleSnapDrag.previewRowStart);
		const targetRSpan = spanToHalfTracks(bubbleSnapDrag.rowSpan);
		const cells = [];
		const trackStep = snapMode === "half" ? 1 : 2;
		const maxRowTracks = Math.min(48, maxGuideRow * 2);
		for (let rt = 1; rt <= maxRowTracks; rt += trackStep) for (let ct = 1; ct <= 8; ct += trackStep) {
			const isTargetCell = ct >= targetCStart && ct < targetCStart + targetCSpan && rt >= targetRStart && rt < targetRStart + targetRSpan;
			const isFullBoundary = ct % 2 === 1 && rt % 2 === 1;
			cells.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				"data-testid": "snap-grid-guide-cell",
				"data-guide-slot": `${1 + (ct - 1) / 2},${1 + (rt - 1) / 2}`,
				"data-guide-active": isTargetCell ? "true" : "false",
				className: `no-print pointer-events-none rounded border transition-colors ${BUBBLE_TRACK_COL_START_CLASSES[ct] ?? "col-start-1"} ${trackStep === 1 ? "col-span-1" : "col-span-2"} ${BUBBLE_TRACK_ROW_START_CLASSES[rt] ?? "row-start-auto"} ${trackStep === 1 ? "row-span-1 min-h-[26px]" : "row-span-2 min-h-[56px]"} ${isTargetCell ? "border-2 border-dashed border-[#6A32A8] bg-[#6A32A8]/15 z-0" : isFullBoundary ? "border-dashed border-slate-300/80 bg-slate-100/45 z-0" : "border-dotted border-slate-300/55 bg-slate-50/35 z-0"}`
			}, `guide-${ct}-${rt}`));
		}
		return cells;
	}
	function renderBubbleCornerHandle(targetKind, targetId, label, liveCol, liveRow, isResizingThis) {
		if (viewMode !== "edit") return null;
		const sizeText = formatWidgetSize(liveCol, liveRow);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [isResizingThis && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-testid": "bubble-resize-live-badge",
			className: "no-print pointer-events-none absolute bottom-6 right-1.5 px-1.5 py-0.5 rounded bg-[#6A32A8] hover:bg-[#7D42BF] text-[#F1E8D8] font-mono-tabular text-[10px] font-bold shadow z-20",
			children: sizeText
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"data-testid": `bubble-resize-handle-${targetId}`,
			"aria-label": `Drag corner to resize ${label} bubble (${sizeText})`,
			title: "Drag corner to resize bubble",
			onPointerDown: (e) => startBubbleCornerResize(e, targetKind, targetId, liveCol, liveRow),
			onPointerMove: moveBubbleCornerResize,
			onPointerUp: endBubbleCornerResize,
			onPointerCancel: endBubbleCornerResize,
			className: "no-print touch-none cursor-nwse-resize absolute bottom-0 right-0 w-6 h-6 flex items-end justify-end p-1 text-slate-400 hover:text-[#6A32A8] focus:outline-none",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				className: "w-3 h-3 border-r-2 border-b-2 border-current rounded-br-[2px] flex items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-2 h-2 opacity-60 rotate-90" })
			})
		})] });
	}
	function computeLiveBoardLayout(boardKind, items) {
		const base = resolveBubbleGridLayout(items);
		if (bubbleSnapDrag && bubbleSnapDrag.boardKind === boardKind) {
			const snappedPlacements = snapBubbleToCell(items, bubbleSnapDrag.bubbleId, bubbleSnapDrag.previewColStart, bubbleSnapDrag.previewRowStart);
			return {
				placements: snappedPlacements,
				totalRows: Object.values(snappedPlacements).reduce((max, p) => Math.max(max, p.rowStart + p.rowSpan - 1), base.totalRows),
				hasGaps: base.hasGaps
			};
		}
		return {
			placements: base.placements,
			totalRows: base.totalRows,
			hasGaps: base.hasGaps
		};
	}
	function renderModularRowBubbles(rows, options) {
		const layout = computeLiveBoardLayout("row", rows.map((row) => {
			const isResizingThis = bubbleResize?.targetKind === "row" && bubbleResize.targetId === row.id;
			return {
				id: row.id,
				colSpan: isResizingThis ? bubbleResize.previewColSpan : row.colSpan ?? 2,
				rowSpan: isResizingThis ? bubbleResize.previewRowSpan : row.rowSpan ?? 1,
				colStart: row.colStart,
				rowStart: row.rowStart
			};
		}));
		const isBoardDragging = bubbleSnapDrag?.boardKind === "row";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2",
			children: [rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: bubbleGridRef,
				"data-testid": `bubbles-grid-${block.id}`,
				"data-snap-board": "true",
				"data-snap-dragging": isBoardDragging ? "true" : "false",
				className: `grid grid-cols-8 rounded-lg transition-colors ${viewMode === "preview" ? "auto-rows-[minmax(14px,auto)] gap-1" : "auto-rows-[minmax(28px,auto)] gap-1.5"} ${isBoardDragging ? "p-1 bg-purple-50/40 ring-1 ring-[#6A32A8]/30" : ""}`,
				children: [renderSnapGridGuides("row", layout.totalRows), rows.map((row, rIdx) => {
					const isResizingThis = bubbleResize?.targetKind === "row" && bubbleResize.targetId === row.id;
					const isDraggingThis = bubbleSnapDrag?.boardKind === "row" && bubbleSnapDrag.bubbleId === row.id;
					const placement = layout.placements[row.id] ?? {
						id: row.id,
						colStart: 1,
						rowStart: rIdx + 1,
						colSpan: row.colSpan ?? 2,
						rowSpan: row.rowSpan ?? 1
					};
					const isBlank = !row.value.trim();
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": "sheet-bubble",
						"data-bubble-id": row.id,
						"data-bubble-size": `${placement.colSpan}x${placement.rowSpan}`,
						"data-bubble-slot": `${placement.colStart},${placement.rowStart}`,
						className: `relative z-10 overflow-hidden rounded-md border bg-slate-50/95 flex flex-col justify-center gap-1 transition-all ${viewMode === "preview" ? "px-2 py-1 text-[10.5px]" : "px-2 py-1.5 pb-2.5 justify-between text-xs"} ${getBubblePlacementClasses(placement)} ${isDraggingThis ? "border-[#6A32A8] ring-2 ring-[#6A32A8]/40 shadow-lg bg-white z-20" : isResizingThis ? "border-[#6A32A8] ring-2 ring-[#6A32A8]/25 z-20" : "border-slate-300"}`,
						children: [
							renderSnapLiveBadge(placement, isDraggingThis),
							viewMode === "edit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "no-print flex flex-wrap items-center justify-between gap-1 pb-1 border-b border-slate-200/80",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 min-w-0",
									children: [renderBubbleDragHandle("row", row.label || "field", placement, layout.totalRows, isDraggingThis), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": `Bubble size for ${row.label}`,
										"data-testid": `bubble-size-${row.id}`,
										value: `${placement.colSpan}x${placement.rowSpan}`,
										title: `Resize bubble (${formatWidgetSize(placement.colSpan, placement.rowSpan)})`,
										onChange: (e) => {
											const [c, r] = e.target.value.split("x").map((n) => Number.parseFloat(n));
											onResizeBubble(block.id, row.id, c || 2, r || 1);
										},
										className: "h-5 px-1 rounded border border-slate-300 bg-white font-mono-tabular text-[10px] font-semibold text-slate-700",
										children: [BUBBLE_SIZE_PRESETS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: `${p.colSpan}x${p.rowSpan}`,
											children: p.label
										}, p.label)), !BUBBLE_SIZE_PRESETS.some((p) => p.colSpan === placement.colSpan && p.rowSpan === placement.rowSpan) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: `${placement.colSpan}x${placement.rowSpan}`,
											children: formatWidgetSize(placement.colSpan, placement.rowSpan)
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-0.5 shrink-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Move ${row.label} bubble earlier`,
											disabled: rIdx === 0,
											onClick: () => onMoveBubble(block.id, rIdx, rIdx - 1),
											className: "w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-35",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-3 h-3" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Move ${row.label} bubble later`,
											disabled: rIdx === rows.length - 1,
											onClick: () => onMoveBubble(block.id, rIdx, rIdx + 1),
											className: "w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-35",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3 h-3" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Delete bubble ${row.label}`,
											onClick: () => onDeleteRow(block.id, row.id),
											className: "w-5 h-5 inline-flex items-center justify-center rounded text-slate-400 hover:text-rose-600",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3 h-3" })
										})
									]
								})]
							}),
							viewMode === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-1 pr-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										"aria-label": `Bubble label for ${row.label}`,
										value: row.label,
										onChange: (e) => onUpdateRow(block.id, row.id, "label", e.target.value),
										placeholder: "Label",
										className: "w-full min-w-0 px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[11px] font-semibold text-slate-700"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										"aria-label": row.label || "Bubble value",
										value: row.value,
										onChange: (e) => onUpdateRow(block.id, row.id, "value", e.target.value),
										placeholder: "Blank = write-in line",
										className: "w-full min-w-0 px-1.5 py-0.5 rounded border border-slate-300 bg-white text-xs font-mono-tabular text-slate-900 placeholder:text-slate-400 placeholder:text-[10px]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										"aria-label": `Subtext for ${row.label}`,
										value: row.meta ?? "",
										onChange: (e) => onUpdateRow(block.id, row.id, "meta", e.target.value),
										placeholder: "Optional tag / note...",
										className: "w-full min-w-0 px-1.5 py-0.5 rounded border border-dashed border-slate-200 bg-white/80 text-[10px] text-slate-600 placeholder:text-slate-400"
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-baseline justify-between gap-x-1.5 gap-y-0.5 min-w-0 leading-tight",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: isBlank ? "flex items-baseline gap-1.5 min-w-0 flex-1" : "flex items-baseline gap-1.5 shrink-0 max-w-full",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold text-[10px] text-slate-600 shrink-0",
										children: [row.label, ":"]
									}), isBlank ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WriteInLine, {
										label: row.label,
										className: "min-w-[28px] h-3"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular text-[11px] font-bold text-slate-900 whitespace-nowrap",
										children: row.value
									})]
								}), row.meta && row.meta.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] text-slate-500 shrink-0 ml-auto truncate max-w-[90px]",
									children: row.meta
								})]
							}),
							renderBubbleCornerHandle("row", row.id, row.label || "field", placement.colSpan, placement.rowSpan, isResizingThis)
						]
					}, row.id);
				})]
			}), viewMode === "edit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print flex flex-wrap items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": `add-bubble-${block.id}`,
					onClick: () => onAddRow(block.id, options?.addPreset),
					className: "min-h-[28px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border border-dashed border-slate-400 text-[11px] font-medium text-slate-600 hover:border-slate-900 hover:text-slate-900 transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" }), options?.addButtonLabel ?? "Add Bubble"]
				}), layout.hasGaps && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": `pack-bubbles-${block.id}`,
					onClick: () => onPackBubbles(block.id),
					title: "Close empty snap slots and pack bubbles neatly",
					className: "min-h-[28px] inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-slate-300 bg-white text-[11px] font-medium text-slate-700 hover:border-[#6A32A8] hover:text-[#6A32A8] transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-3 h-3" }), "Auto-Pack"]
				})]
			})]
		});
	}
	if (block.type === "notes") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2.5 h-full flex flex-col",
		children: [viewMode === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			"aria-label": `${block.title} content`,
			value: block.notesText ?? "",
			onChange: (e) => onUpdateBlock(block.id, { notesText: e.target.value }),
			placeholder: "Leave blank for ruled printable write-in lines, or type notes here...",
			className: "w-full flex-1 min-h-[76px] px-2.5 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs text-slate-900 leading-relaxed resize-none"
		}) : block.notesText && block.notesText.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-slate-800 whitespace-pre-wrap leading-relaxed",
			children: block.notesText
		}) : block.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-testid": "blank-notes-writein-lines",
			"aria-label": `Blank printable write-in lines for ${block.title}`,
			className: "flex-1 min-h-[84px] flex flex-col justify-between py-2 gap-3",
			children: [
				0,
				1,
				2,
				3,
				4
			].map((lineIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-testid": "writein-line",
				className: "border-b border-slate-400/80 h-3"
			}, lineIdx))
		}) : null, (block.rows.length > 0 || viewMode === "edit") && renderModularRowBubbles(block.rows, {
			addButtonLabel: "Add Note Bubble",
			addPreset: {
				label: "Note",
				colSpan: 2
			}
		})]
	});
	if (block.type === "spell-level") {
		const level = typeof block.spellLevel === "number" ? block.spellLevel : 0;
		const maxLevel = getMaxSpellLevelForEdition(system);
		const spells = Array.isArray(block.spells) ? block.spells : [];
		const spellLayout = computeLiveBoardLayout("spell", spells.map((sp) => {
			const isResizingThis = bubbleResize?.targetKind === "spell" && bubbleResize.targetId === sp.id;
			return {
				id: sp.id,
				colSpan: isResizingThis ? bubbleResize.previewColSpan : sp.colSpan ?? 4,
				rowSpan: isResizingThis ? bubbleResize.previewRowSpan : sp.rowSpan ?? 1,
				colStart: sp.colStart,
				rowStart: sp.rowStart
			};
		}));
		const isSpellBoardDragging = bubbleSnapDrag?.boardKind === "spell";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2 h-full flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shrink-0 flex flex-wrap items-center justify-between gap-1.5 pb-1.5 border-b border-slate-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [viewMode === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Level:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							"aria-label": `Spell level for ${block.title}`,
							"data-testid": `spell-level-select-${block.id}`,
							value: level,
							onChange: (e) => {
								const nextLvl = Number.parseInt(e.target.value, 10) || 0;
								const prevDefault = formatSpellLevelTitle(level, system);
								const nextDefault = formatSpellLevelTitle(nextLvl, system);
								onUpdateBlock(block.id, {
									spellLevel: nextLvl,
									title: block.title === prevDefault ? nextDefault : block.title
								});
							},
							className: "h-6 px-1.5 rounded border border-slate-300 bg-white text-[11px] font-semibold text-slate-900",
							children: Array.from({ length: maxLevel + 1 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: i,
								children: formatSpellLevelTitle(i, system)
							}, i))
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-semibold text-slate-600 uppercase tracking-wider",
						children: formatSpellLevelTitle(level, system)
					}), level > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1 text-[11px] text-slate-700",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-slate-600",
							children: "Slots:"
						}), viewMode === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							"aria-label": `Spell slots for ${block.title}`,
							value: block.spellSlotsTotal ?? "",
							onChange: (e) => onUpdateBlock(block.id, { spellSlotsTotal: e.target.value }),
							placeholder: "Blank",
							className: "w-14 h-6 px-1.5 rounded border border-slate-300 bg-white font-mono-tabular text-[11px] text-center text-slate-900"
						}) : block.spellSlotsTotal?.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono-tabular font-bold text-slate-900",
							children: block.spellSlotsTotal
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WriteInLine, {
							label: "Spell Slots",
							className: "w-12 min-w-[40px]"
						})]
					})]
				}), viewMode === "edit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "no-print flex items-center gap-1.5",
					children: [spellLayout.hasGaps && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"data-testid": `pack-bubbles-${block.id}`,
						onClick: () => onPackBubbles(block.id),
						title: "Close empty snap slots",
						className: "min-h-[28px] inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-slate-300 bg-white text-[11px] font-medium text-slate-700 hover:border-[#6A32A8] hover:text-[#6A32A8]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-3 h-3" }), "Auto-Pack"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"data-testid": `open-spell-picker-${block.id}`,
						onClick: () => onOpenSpellPicker(block.id),
						className: "min-h-[28px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-900 hover:bg-slate-800 text-[#E8B95C] text-[11px] font-semibold transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" }), "Add Spell"]
					})]
				})]
			}), spells.length === 0 ? viewMode === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 min-h-[110px] rounded-lg border border-dashed border-slate-300 bg-slate-50/80 p-3 flex flex-col items-center justify-center text-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-slate-400" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-slate-700 font-medium",
						children: [
							"Blank ",
							formatSpellLevelTitle(level, system),
							" Block"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-slate-500 max-w-[260px]",
						children: [
							"Leave blank for clean handwritten print lines, or add spells filtered strictly to",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: characterClass }),
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpenSpellPicker(block.id),
						className: "no-print min-h-[30px] inline-flex items-center gap-1 px-3 py-1 rounded-md border border-slate-400 bg-white text-slate-800 hover:border-slate-900 text-[11px] font-semibold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" }),
							"Browse ",
							characterClass,
							" Spells"
						]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-testid": "blank-spell-writein-lines",
				"aria-label": `Blank printable spell lines for ${block.title}`,
				className: "flex-1 flex flex-col justify-between gap-2.5 py-1",
				children: [
					0,
					1,
					2,
					3,
					4
				].map((idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end gap-2 text-[10px] text-slate-500",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "shrink-0 font-mono-tabular",
							children: [idx + 1, "."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WriteInLine, {
							label: `Spell ${idx + 1} Name`,
							className: "flex-[2]"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WriteInLine, {
							label: `Spell ${idx + 1} Damage and Type`,
							className: "flex-1 max-w-[110px]"
						})
					]
				}, idx))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: bubbleGridRef,
				"data-testid": `spell-bubbles-grid-${block.id}`,
				"data-snap-board": "true",
				"data-snap-dragging": isSpellBoardDragging ? "true" : "false",
				className: `grid grid-cols-8 auto-rows-[minmax(28px,auto)] gap-1.5 rounded-lg transition-colors ${isSpellBoardDragging ? "p-1 bg-purple-50/40 ring-1 ring-[#6A32A8]/30" : ""}`,
				children: [renderSnapGridGuides("spell", spellLayout.totalRows), spells.map((spell, spIdx) => {
					const isResizingThis = bubbleResize?.targetKind === "spell" && bubbleResize.targetId === spell.id;
					const isDraggingThis = bubbleSnapDrag?.boardKind === "spell" && bubbleSnapDrag.bubbleId === spell.id;
					const placement = spellLayout.placements[spell.id] ?? {
						id: spell.id,
						colStart: 1,
						rowStart: spIdx + 1,
						colSpan: spell.colSpan ?? 4,
						rowSpan: spell.rowSpan ?? 1
					};
					const dmgSummary = formatSpellDamageSummary(spell);
					const isExpanded = !!expandedSpellIds[spell.id];
					const isEditingSpell = viewMode === "edit" && !!editingSpellIds[spell.id];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": "sheet-spell-bubble",
						"data-bubble-id": spell.id,
						"data-bubble-size": `${placement.colSpan}x${placement.rowSpan}`,
						"data-bubble-slot": `${placement.colStart},${placement.rowStart}`,
						className: `relative z-10 rounded-lg border bg-slate-50/95 px-2.5 py-1.5 pb-2.5 transition-all ${getBubblePlacementClasses(placement)} ${isDraggingThis ? "border-[#6A32A8] ring-2 ring-[#6A32A8]/40 shadow-lg bg-white z-20" : isResizingThis ? "border-[#6A32A8] ring-2 ring-[#6A32A8]/25 z-20" : "border-slate-300"}`,
						children: [
							renderSnapLiveBadge(placement, isDraggingThis),
							viewMode === "edit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "no-print flex items-center justify-between gap-1 mb-1 pb-1 border-b border-slate-200/80",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 text-[10px] text-slate-500",
									children: [renderBubbleDragHandle("spell", spell.name, placement, spellLayout.totalRows, isDraggingThis), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": `Bubble size for ${spell.name}`,
										"data-testid": `bubble-size-${spell.id}`,
										value: `${placement.colSpan}x${placement.rowSpan}`,
										onChange: (e) => {
											const [c, r] = e.target.value.split("x").map((n) => Number.parseFloat(n));
											onResizeSpellBubble(block.id, spell.id, c || 4, r || 1);
										},
										className: "h-5 px-1 rounded border border-slate-300 bg-white font-mono-tabular text-[10px] font-semibold text-slate-700",
										children: [BUBBLE_SIZE_PRESETS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: `${p.colSpan}x${p.rowSpan}`,
											children: p.label
										}, p.label)), !BUBBLE_SIZE_PRESETS.some((p) => p.colSpan === placement.colSpan && p.rowSpan === placement.rowSpan) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: `${placement.colSpan}x${placement.rowSpan}`,
											children: formatWidgetSize(placement.colSpan, placement.rowSpan)
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Edit ${spell.name} bubble`,
											"data-testid": `edit-spell-bubble-${spell.id}`,
											onClick: () => toggleSpellEdit(spell.id),
											className: `w-5 h-5 inline-flex items-center justify-center rounded border text-slate-600 ${isEditingSpell ? "border-[#6A32A8] bg-blue-50 text-[#6A32A8]" : "border-slate-200 bg-white hover:text-slate-900"}`,
											title: "Edit spell name, damage, or notes",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-2.5 h-2.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Move ${spell.name} bubble earlier`,
											disabled: spIdx === 0,
											onClick: () => onMoveSpellBubble(block.id, spIdx, spIdx - 1),
											className: "w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-35",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-3 h-3" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Move ${spell.name} bubble later`,
											disabled: spIdx === spells.length - 1,
											onClick: () => onMoveSpellBubble(block.id, spIdx, spIdx + 1),
											className: "w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-35",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3 h-3" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Remove ${spell.name}`,
											onClick: () => onDeleteSpell(block.id, spell.id),
											className: "w-5 h-5 inline-flex items-center justify-center rounded text-slate-400 hover:text-rose-600",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3 h-3" })
										})
									]
								})]
							}),
							isEditingSpell ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5 pr-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										"aria-label": "Spell bubble name",
										value: spell.name,
										onChange: (e) => onUpdateSpellBubble(block.id, spell.id, { name: e.target.value }),
										placeholder: "Spell Name",
										className: "w-full px-1.5 py-0.5 rounded border border-slate-300 bg-white text-xs font-semibold text-slate-900"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											"aria-label": "Spell damage dice",
											value: spell.damageDice ?? "",
											onChange: (e) => onUpdateSpellBubble(block.id, spell.id, { damageDice: e.target.value }),
											placeholder: "Damage (e.g. 1d10)",
											className: "w-full px-1.5 py-0.5 rounded border border-slate-300 bg-white font-mono-tabular text-[11px] text-slate-900"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											"aria-label": "Spell damage type",
											value: spell.damageType ?? "",
											onChange: (e) => onUpdateSpellBubble(block.id, spell.id, { damageType: e.target.value }),
											placeholder: "Type (e.g. fire)",
											className: "w-full px-1.5 py-0.5 rounded border border-slate-300 bg-white text-[11px] text-slate-900"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 2,
										"aria-label": "Spell description",
										value: spell.description,
										onChange: (e) => onUpdateSpellBubble(block.id, spell.id, { description: e.target.value }),
										placeholder: "Spell description & notes...",
										className: "w-full px-1.5 py-1 rounded border border-slate-300 bg-white text-[11px] text-slate-800 resize-none"
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 pr-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-xs text-slate-900 truncate",
										children: spell.name
									}), dmgSummary && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 font-mono-tabular text-[11px] font-bold text-rose-700 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3 h-3 shrink-0" }), dmgSummary]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-expanded": isExpanded,
									"aria-label": `Toggle description for ${spell.name}`,
									"data-testid": `toggle-spell-desc-${spell.id}`,
									onClick: () => toggleSpellDesc(spell.id),
									className: "no-print shrink-0 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-slate-300 bg-white text-[10px] font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isExpanded ? "Hide" : "Details" }), isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3 h-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3 h-3" })]
								})]
							}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-testid": `spell-desc-panel-${spell.id}`,
								className: "mt-2 pt-2 border-t border-slate-200 space-y-1.5 text-[11px] text-slate-700",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-600",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "School:" }),
												" ",
												spell.school
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cast:" }),
												" ",
												spell.castingTime
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Range:" }),
												" ",
												spell.range
											] }),
											spell.saveType && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Save/Atk:" }),
												" ",
												spell.saveType
											] }),
											spell.scalingDicePerLevel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Upcast:" }),
												" +",
												spell.scalingDicePerLevel
											] }),
											spell.concentration && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-amber-800",
												children: "Concentration"
											}),
											spell.sustained && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-amber-800",
												children: "Sustained"
											}),
											spell.ritual && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-indigo-800",
												children: "Ritual"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-800 leading-relaxed",
										children: spell.description
									}),
									spell.sourceBook && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] text-slate-500",
										children: ["Source: ", spell.sourceBook]
									})
								]
							})] }),
							renderBubbleCornerHandle("spell", spell.id, spell.name, placement.colSpan, placement.rowSpan, isResizingThis)
						]
					}, spell.id);
				})]
			})]
		});
	}
	if (block.type === "abilities") {
		const layout = computeLiveBoardLayout("row", block.rows.map((row) => {
			const isResizingThis = bubbleResize?.targetKind === "row" && bubbleResize.targetId === row.id;
			return {
				id: row.id,
				colSpan: isResizingThis ? bubbleResize.previewColSpan : row.colSpan ?? 2,
				rowSpan: isResizingThis ? bubbleResize.previewRowSpan : row.rowSpan ?? 1,
				colStart: row.colStart,
				rowStart: row.rowStart
			};
		}));
		const isBoardDragging = bubbleSnapDrag?.boardKind === "row";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: bubbleGridRef,
				"data-testid": `bubbles-grid-${block.id}`,
				"data-snap-board": "true",
				"data-snap-dragging": isBoardDragging ? "true" : "false",
				className: `grid grid-cols-8 rounded-lg transition-colors ${viewMode === "preview" ? "auto-rows-[minmax(19px,auto)] gap-1" : "auto-rows-[minmax(34px,auto)] gap-1.5"} ${isBoardDragging ? "p-1 bg-purple-50/40 ring-1 ring-[#6A32A8]/30" : ""}`,
				children: [renderSnapGridGuides("row", layout.totalRows), block.rows.map((row, rIdx) => {
					const isResizingThis = bubbleResize?.targetKind === "row" && bubbleResize.targetId === row.id;
					const isDraggingThis = bubbleSnapDrag?.boardKind === "row" && bubbleSnapDrag.bubbleId === row.id;
					const placement = layout.placements[row.id] ?? {
						id: row.id,
						colStart: 1,
						rowStart: rIdx + 1,
						colSpan: row.colSpan ?? 2,
						rowSpan: row.rowSpan ?? 1
					};
					const modifier = computeAbilityModifier(row.value);
					const isBlank = !row.value.trim();
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": "sheet-bubble",
						"data-bubble-id": row.id,
						"data-bubble-size": `${placement.colSpan}x${placement.rowSpan}`,
						"data-bubble-slot": `${placement.colStart},${placement.rowStart}`,
						className: `relative z-10 overflow-hidden rounded-md border bg-slate-50 flex flex-col justify-between gap-0.5 transition-all ${viewMode === "preview" ? "p-1" : "p-1.5 pb-2.5 gap-1"} ${getBubblePlacementClasses(placement)} ${isDraggingThis ? "border-[#6A32A8] ring-2 ring-[#6A32A8]/40 shadow-lg bg-white z-20" : isResizingThis ? "border-[#6A32A8] ring-2 ring-[#6A32A8]/25 z-20" : "border-slate-300"}`,
						children: [
							renderSnapLiveBadge(placement, isDraggingThis),
							viewMode === "edit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "no-print flex flex-wrap items-center justify-between gap-0.5 pb-0.5 border-b border-slate-200/80",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-0.5",
									children: [renderBubbleDragHandle("row", row.label || "ability", placement, layout.totalRows, isDraggingThis), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": `Bubble size for ${row.label}`,
										"data-testid": `bubble-size-${row.id}`,
										value: `${placement.colSpan}x${placement.rowSpan}`,
										onChange: (e) => {
											const [c, r] = e.target.value.split("x").map((n) => Number.parseFloat(n));
											onResizeBubble(block.id, row.id, c || 2, r || 1);
										},
										className: "h-5 px-1 rounded border border-slate-300 bg-white font-mono-tabular text-[10px] font-semibold text-slate-700",
										children: [BUBBLE_SIZE_PRESETS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: `${p.colSpan}x${p.rowSpan}`,
											children: p.label
										}, p.label)), !BUBBLE_SIZE_PRESETS.some((p) => p.colSpan === placement.colSpan && p.rowSpan === placement.rowSpan) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: `${placement.colSpan}x${placement.rowSpan}`,
											children: formatWidgetSize(placement.colSpan, placement.rowSpan)
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Move ${row.label} bubble earlier`,
											disabled: rIdx === 0,
											onClick: () => onMoveBubble(block.id, rIdx, rIdx - 1),
											className: "w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 disabled:opacity-35",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-3 h-3" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Move ${row.label} bubble later`,
											disabled: rIdx === block.rows.length - 1,
											onClick: () => onMoveBubble(block.id, rIdx, rIdx + 1),
											className: "w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 disabled:opacity-35",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3 h-3" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Delete bubble ${row.label}`,
											onClick: () => onDeleteRow(block.id, row.id),
											className: "w-5 h-5 inline-flex items-center justify-center rounded text-slate-400 hover:text-rose-600",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3 h-3" })
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center space-y-1",
								children: [
									viewMode === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										"aria-label": `Ability label for ${row.label}`,
										value: row.label,
										onChange: (e) => onUpdateRow(block.id, row.id, "label", e.target.value),
										className: "w-full text-center text-[10px] font-bold tracking-wider uppercase text-slate-700 bg-white border border-slate-200 rounded py-0.5"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-bold tracking-wider uppercase text-slate-600",
										children: row.label
									}),
									viewMode === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										"aria-label": `${row.label} score`,
										value: row.value,
										onChange: (e) => onUpdateRow(block.id, row.id, "value", e.target.value),
										placeholder: "Blank",
										className: "w-full text-center font-mono-tabular text-sm font-bold bg-white border border-slate-300 rounded py-0.5 text-slate-900 placeholder:text-slate-300 placeholder:text-[10px]"
									}) : isBlank ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "px-2 py-0.5 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WriteInLine, {
											label: `${row.label} score`,
											className: "max-w-[56px]"
										})
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-base font-bold text-slate-900",
										children: row.value
									}),
									modifier ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-xs font-bold text-rose-700",
										children: modifier
									}) : viewMode === "preview" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "px-4 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WriteInLine, {
											label: `${row.label} modifier`,
											className: "max-w-[36px] border-dashed border-slate-400"
										})
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4" })
								]
							}),
							renderBubbleCornerHandle("row", row.id, row.label || "ability", placement.colSpan, placement.rowSpan, isResizingThis)
						]
					}, row.id);
				})]
			}), viewMode === "edit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print flex flex-wrap items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": `add-bubble-${block.id}`,
					onClick: () => onAddRow(block.id, {
						label: "STAT",
						colSpan: 2
					}),
					className: "min-h-[28px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border border-dashed border-slate-400 text-[11px] font-medium text-slate-600 hover:border-slate-900 hover:text-slate-900 transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" }), "Add Ability Bubble"]
				}), layout.hasGaps && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": `pack-bubbles-${block.id}`,
					onClick: () => onPackBubbles(block.id),
					title: "Close empty snap slots and pack bubbles neatly",
					className: "min-h-[28px] inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-slate-300 bg-white text-[11px] font-medium text-slate-700 hover:border-[#6A32A8] hover:text-[#6A32A8] transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-3 h-3" }), "Auto-Pack"]
				})]
			})]
		});
	}
	if (block.type === "currency") {
		const isResizingNotes = bubbleResize?.targetKind === "currency-notes" && bubbleResize.targetId === `${block.id}-notes`;
		const liveNotesColSpan = isResizingNotes ? bubbleResize.previewColSpan : block.notesColSpan ?? 2;
		const liveNotesRowSpan = isResizingNotes ? bubbleResize.previewRowSpan : block.notesRowSpan ?? 2;
		const notesTitle = block.notesTitle ?? "Gems, Trade Bars & Write-In Space";
		const layout = computeLiveBoardLayout("currency", [...block.rows.map((coin) => {
			const isResizingThis = bubbleResize?.targetKind === "row" && bubbleResize.targetId === coin.id;
			return {
				id: coin.id,
				colSpan: isResizingThis ? bubbleResize.previewColSpan : coin.colSpan ?? 2,
				rowSpan: isResizingThis ? bubbleResize.previewRowSpan : coin.rowSpan ?? 1,
				colStart: coin.colStart,
				rowStart: coin.rowStart
			};
		}), {
			id: CURRENCY_WRITEIN_BUBBLE_ID,
			colSpan: liveNotesColSpan,
			rowSpan: liveNotesRowSpan,
			colStart: block.notesColStart ?? (liveNotesColSpan <= 2 ? 3 : 1),
			rowStart: block.notesRowStart ?? (liveNotesColSpan <= 2 ? 1 : void 0)
		}]);
		const isBoardDragging = bubbleSnapDrag?.boardKind === "currency";
		const notesPlacement = layout.placements["__currency_writein__"] ?? {
			id: "__currency_writein__",
			colStart: liveNotesColSpan <= 2 ? 3 : 1,
			rowStart: 1,
			colSpan: liveNotesColSpan,
			rowSpan: liveNotesRowSpan
		};
		const isDraggingNotes = bubbleSnapDrag?.boardKind === "currency" && bubbleSnapDrag.bubbleId === "__currency_writein__";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2 h-full flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: bubbleGridRef,
				"data-testid": `bubbles-grid-${block.id}`,
				"data-snap-board": "true",
				"data-snap-dragging": isBoardDragging ? "true" : "false",
				className: `grid grid-cols-8 flex-1 content-start rounded-lg transition-colors ${viewMode === "preview" ? "auto-rows-[minmax(14px,auto)] gap-1" : "auto-rows-[minmax(26px,auto)] gap-1.5"} ${isBoardDragging ? "p-1 bg-purple-50/40 ring-1 ring-[#6A32A8]/30" : ""}`,
				children: [
					renderSnapGridGuides("currency", layout.totalRows),
					block.rows.map((coin, cIdx) => {
						const isResizingThis = bubbleResize?.targetKind === "row" && bubbleResize.targetId === coin.id;
						const isDraggingThis = bubbleSnapDrag?.boardKind === "currency" && bubbleSnapDrag.bubbleId === coin.id;
						const placement = layout.placements[coin.id] ?? {
							id: coin.id,
							colStart: 1,
							rowStart: cIdx + 1,
							colSpan: coin.colSpan ?? 2,
							rowSpan: coin.rowSpan ?? 1
						};
						const isBlank = !coin.value.trim();
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-testid": "sheet-bubble",
							"data-bubble-id": coin.id,
							"data-bubble-size": `${placement.colSpan}x${placement.rowSpan}`,
							"data-bubble-slot": `${placement.colStart},${placement.rowStart}`,
							className: `relative z-10 overflow-hidden rounded-md border bg-slate-50 space-y-1 transition-all ${viewMode === "preview" ? "px-1.5 py-0.5" : "px-2 py-1 pb-2"} ${getBubblePlacementClasses(placement)} ${isDraggingThis ? "border-[#6A32A8] ring-2 ring-[#6A32A8]/40 shadow-lg bg-white z-20" : isResizingThis ? "border-[#6A32A8] ring-2 ring-[#6A32A8]/25 z-20" : "border-slate-300"}`,
							children: [
								renderSnapLiveBadge(placement, isDraggingThis),
								viewMode === "edit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "no-print flex flex-wrap items-center justify-between gap-0.5 pb-0.5 border-b border-slate-200/80",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-0.5",
										children: [renderBubbleDragHandle("currency", coin.meta || coin.label, placement, layout.totalRows, isDraggingThis), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											"aria-label": `Bubble size for ${coin.label}`,
											"data-testid": `bubble-size-${coin.id}`,
											value: `${placement.colSpan}x${placement.rowSpan}`,
											onChange: (e) => {
												const [c, r] = e.target.value.split("x").map((n) => Number.parseFloat(n));
												onResizeBubble(block.id, coin.id, c || 2, r || 1);
											},
											className: "h-5 px-1 rounded border border-slate-300 bg-white font-mono-tabular text-[10px] font-semibold text-slate-700",
											children: [BUBBLE_SIZE_PRESETS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: `${p.colSpan}x${p.rowSpan}`,
												children: p.label
											}, p.label)), !BUBBLE_SIZE_PRESETS.some((p) => p.colSpan === placement.colSpan && p.rowSpan === placement.rowSpan) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: `${placement.colSpan}x${placement.rowSpan}`,
												children: formatWidgetSize(placement.colSpan, placement.rowSpan)
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": `Move ${coin.label} bubble earlier`,
												disabled: cIdx === 0,
												onClick: () => onMoveBubble(block.id, cIdx, cIdx - 1),
												className: "w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 disabled:opacity-35",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-3 h-3" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": `Move ${coin.label} bubble later`,
												disabled: cIdx === block.rows.length - 1,
												onClick: () => onMoveBubble(block.id, cIdx, cIdx + 1),
												className: "w-5 h-5 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 disabled:opacity-35",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3 h-3" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": `Delete bubble ${coin.label}`,
												onClick: () => onDeleteRow(block.id, coin.id),
												className: "w-5 h-5 inline-flex items-center justify-center rounded text-slate-400 hover:text-rose-600",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3 h-3" })
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 pr-3",
									children: [viewMode === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										"aria-label": `Coin label for ${coin.meta || coin.label}`,
										value: coin.label,
										onChange: (e) => onUpdateRow(block.id, coin.id, "label", e.target.value),
										className: "w-10 text-center py-0.5 rounded bg-slate-900 text-[#E8B95C] font-mono-tabular text-[11px] font-bold tracking-wider uppercase shrink-0"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										title: coin.meta || coin.label,
										className: "w-8 text-center py-0.5 rounded bg-slate-900 text-[#E8B95C] font-mono-tabular text-[11px] font-bold tracking-wider shrink-0 print:bg-slate-200 print:text-slate-900",
										children: coin.label
									}), viewMode === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										"aria-label": `${coin.meta || coin.label} coins`,
										value: coin.value,
										onChange: (e) => onUpdateRow(block.id, coin.id, "value", e.target.value),
										placeholder: "",
										className: "flex-1 min-w-0 px-1.5 py-0.5 rounded border border-slate-300 bg-white font-mono-tabular text-xs font-bold text-right text-slate-900"
									}) : isBlank ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WriteInLine, { label: `${coin.meta || coin.label} coins` }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex-1 min-w-0 font-mono-tabular text-xs font-bold text-right text-slate-900",
										children: coin.value
									})]
								}),
								renderBubbleCornerHandle("row", coin.id, coin.label || "coin", placement.colSpan, placement.rowSpan, isResizingThis)
							]
						}, coin.id);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": "currency-writein-space",
						"data-bubble-id": CURRENCY_WRITEIN_BUBBLE_ID,
						"data-bubble-size": `${notesPlacement.colSpan}x${notesPlacement.rowSpan}`,
						"data-bubble-slot": `${notesPlacement.colStart},${notesPlacement.rowStart}`,
						className: `relative z-10 flex flex-col min-h-[120px] rounded-lg border bg-[#FAF7F0] p-2 pb-3 transition-all ${getBubblePlacementClasses(notesPlacement)} ${isDraggingNotes ? "border-[#6A32A8] ring-2 ring-[#6A32A8]/40 shadow-lg bg-white z-20" : isResizingNotes ? "border-[#6A32A8] ring-2 ring-[#6A32A8]/25 z-20" : "border-slate-300"}`,
						children: [
							renderSnapLiveBadge(notesPlacement, isDraggingNotes),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-1 mb-1 shrink-0",
								children: [
									viewMode === "edit" && renderBubbleDragHandle("currency", "Write-In Space", notesPlacement, layout.totalRows, isDraggingNotes, `bubble-drag-handle-${block.id}-notes`),
									viewMode === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										"aria-label": "Currency write-in bubble title",
										value: notesTitle,
										onChange: (e) => onUpdateBlock(block.id, { notesTitle: e.target.value }),
										className: "flex-1 min-w-0 bg-white/80 border border-slate-200 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-700"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-bold uppercase tracking-wider text-slate-500",
										children: notesTitle
									}),
									viewMode === "edit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": "Write-in space bubble size",
										"data-testid": `bubble-size-${block.id}-notes`,
										value: `${notesPlacement.colSpan}x${notesPlacement.rowSpan}`,
										onChange: (e) => {
											const [c, r] = e.target.value.split("x").map((n) => Number.parseFloat(n));
											const nextCol = c || 2;
											onUpdateBlock(block.id, {
												notesColSpan: nextCol,
												notesRowSpan: r || 2,
												notesColStart: clampColStartForSpan(notesPlacement.colStart, nextCol)
											});
										},
										className: "no-print h-5 px-1 rounded border border-slate-300 bg-white font-mono-tabular text-[10px] font-semibold text-slate-700",
										children: [BUBBLE_SIZE_PRESETS.filter((p) => p.colSpan >= 1.5).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: `${p.colSpan}x${p.rowSpan}`,
											children: p.label
										}, p.label)), !BUBBLE_SIZE_PRESETS.some((p) => p.colSpan >= 1.5 && p.colSpan === notesPlacement.colSpan && p.rowSpan === notesPlacement.rowSpan) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: `${notesPlacement.colSpan}x${notesPlacement.rowSpan}`,
											children: formatWidgetSize(notesPlacement.colSpan, notesPlacement.rowSpan)
										})]
									})
								]
							}),
							viewMode === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								"aria-label": "Currency write-in notes",
								value: block.notesText ?? "",
								onChange: (e) => onUpdateBlock(block.id, { notesText: e.target.value }),
								placeholder: "Open space for gems, art objects, bank notes, or handwritten entries...",
								className: "flex-1 w-full min-h-[88px] bg-white px-2 py-1.5 rounded border border-slate-200 text-xs text-slate-900 leading-relaxed resize-none"
							}) : block.notesText?.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "flex-1 text-xs text-slate-800 whitespace-pre-wrap leading-relaxed",
								children: block.notesText
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"aria-label": "Blank printable write-in space",
								className: "flex-1 flex flex-col justify-between pt-2 pb-1 gap-3",
								children: [
									0,
									1,
									2,
									3
								].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"data-testid": "writein-line",
									className: "border-b border-dashed border-slate-400"
								}, i))
							}),
							renderBubbleCornerHandle("currency-notes", `${block.id}-notes`, "Write-In Space", notesPlacement.colSpan, notesPlacement.rowSpan, isResizingNotes)
						]
					})
				]
			}), viewMode === "edit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print flex flex-wrap items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": `add-bubble-${block.id}`,
					onClick: () => onAddRow(block.id, {
						label: "GEM",
						colSpan: 2
					}),
					className: "min-h-[28px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border border-dashed border-slate-400 text-[11px] font-medium text-slate-600 hover:border-slate-900 hover:text-slate-900 transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" }), "Add Currency Bubble"]
				}), layout.hasGaps && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": `pack-bubbles-${block.id}`,
					onClick: () => onPackBubbles(block.id),
					title: "Close empty snap slots and pack bubbles neatly",
					className: "min-h-[28px] inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-slate-300 bg-white text-[11px] font-medium text-slate-700 hover:border-[#6A32A8] hover:text-[#6A32A8] transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-3 h-3" }), "Auto-Pack"]
				})]
			})]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [renderModularRowBubbles(block.rows), block.type === "custom" && (viewMode === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			rows: 2,
			"aria-label": `${block.title} notes`,
			value: block.notesText ?? "",
			onChange: (e) => onUpdateBlock(block.id, { notesText: e.target.value }),
			placeholder: "Optional rules text or leave blank...",
			className: "w-full px-2 py-1 rounded-lg border border-slate-300 bg-slate-50 text-xs text-slate-800"
		}) : block.notesText?.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-slate-700 whitespace-pre-wrap pt-1",
			children: block.notesText
		}) : null)]
	});
};
// src/components/CustomSheetSpellPickerModal.tsx
var CustomSheetSpellPickerModal = ({ system, characterClass, spellLevel, existingSpellNames, onChangeClass, onAddSpell, onClose }) => {
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [selectedSpellName, setSelectedSpellName] = (0, import_react.useState)(null);
	const allowedSpells = (0, import_react.useMemo)(() => getAllowedSpellsForClass(system, characterClass, spellLevel), [
		system,
		characterClass,
		spellLevel
	]);
	const filteredSpells = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		if (!q) return allowedSpells;
		return allowedSpells.filter((sp) => sp.name.toLowerCase().includes(q) || sp.school.toLowerCase().includes(q) || (sp.damageType ?? "").toLowerCase().includes(q) || sp.description.toLowerCase().includes(q));
	}, [allowedSpells, searchQuery]);
	const selectedSpell = (0, import_react.useMemo)(() => {
		if (filteredSpells.length === 0) return null;
		if (selectedSpellName) {
			const match = filteredSpells.find((sp) => sp.name === selectedSpellName);
			if (match) return match;
		}
		return filteredSpells[0] ?? null;
	}, [filteredSpells, selectedSpellName]);
	(0, import_react.useEffect)(() => {
		function handleKey(e) {
			if (e.key === "Escape") {
				e.stopPropagation();
				onClose();
			}
		}
		window.addEventListener("keydown", handleKey, true);
		return () => window.removeEventListener("keydown", handleKey, true);
	}, [onClose]);
	const classesForEdition = getClassesForEdition(system);
	const existingSet = (0, import_react.useMemo)(() => new Set(existingSpellNames.map((n) => n.toLowerCase())), [existingSpellNames]);
	const casterEligible = isSpellcastingClass(system, characterClass);
	const maxSpellLvl = getMaxSpellLevelForClass(system, characterClass);
	const levelTitle = formatSpellLevelTitle(spellLevel, system);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": `Add ${levelTitle} for ${characterClass}`,
		"data-testid": "custom-sheet-spell-picker-modal",
		className: "no-print fixed inset-0 z-[60] bg-[#060B14]/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5",
		onClick: (e) => {
			if (e.target === e.currentTarget) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-4xl max-h-[88dvh] flex flex-col bg-[#1A1820] text-[#F1E8D8] border border-[#2C456E] rounded-xl shadow-2xl overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shrink-0 px-4 sm:px-5 py-3.5 bg-[#111014] border-b border-[#363140] flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-9 h-9 rounded-lg bg-[#2F2A37] border border-[#D99A32]/50 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-[#E8B95C]" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-base sm:text-lg font-bold text-white truncate",
							children: ["Select ", levelTitle]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-[#A99E8D] truncate",
							children: [
								SYSTEM_LABELS[system],
								" · Filtered strictly to",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-[#E8B95C]",
									children: characterClass
								}),
								" spell list"
							]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-1.5 text-xs text-[#A99E8D]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: "Class:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							"aria-label": "Spell Picker Character Class",
							value: characterClass,
							onChange: (e) => {
								onChangeClass(e.target.value);
								setSelectedSpellName(null);
							},
							className: "min-h-[34px] px-2.5 py-1 rounded-lg border border-[#363140] bg-[#242129] text-xs font-semibold text-[#F1E8D8]",
							children: classesForEdition.map((cls) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: cls,
								children: cls
							}, cls))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Close Spell Picker",
						onClick: onClose,
						className: "w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-5 flex flex-col min-h-0 border-b md:border-b-0 md:border-r border-[#363140] bg-[#0B1424]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 border-b border-[#363140]/80 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-[#A99E8D] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								"aria-label": "Search class spells",
								value: searchQuery,
								onChange: (e) => setSearchQuery(e.target.value),
								placeholder: `Search ${characterClass} ${levelTitle.toLowerCase()}...`,
								className: "w-full min-h-[36px] pl-8 pr-3 py-1 rounded-lg border border-[#363140] bg-[#132036] text-xs text-white placeholder:text-[#7A90B0]"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1.5 text-[11px] text-[#A99E8D] flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								filteredSpells.length,
								" ",
								filteredSpells.length === 1 ? "spell" : "spells",
								" available"
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[#E8B95C] font-medium",
								children: characterClass
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-testid": "spell-picker-list",
						className: "flex-1 min-h-0 overflow-y-auto p-2 space-y-1.5",
						children: filteredSpells.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 text-center space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#D4C8B4] font-medium",
								children: !casterEligible ? `${characterClass} does not have a standard class spell list in ${SYSTEM_LABELS[system]}.` : spellLevel > maxSpellLvl ? `${characterClass} spells in ${SYSTEM_LABELS[system]} go up to level ${maxSpellLvl}.` : `No ${characterClass} spells found for ${levelTitle}.`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[#A99E8D]",
								children: "Switch Character Class above or leave this block blank for handwritten printable spell lines."
							})]
						}) : filteredSpells.map((spell) => {
							const isSelected = selectedSpell?.name === spell.name;
							const alreadyAdded = existingSet.has(spell.name.toLowerCase());
							const dmgSummary = formatSpellDamageSummary(spell);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": `spell-option-${spell.name}`,
								onClick: () => setSelectedSpellName(spell.name),
								className: `w-full text-left px-3 py-2 rounded-lg border transition-colors flex items-center justify-between gap-2 ${isSelected ? "bg-[#1C3357] border-[#D99A32] text-white" : "bg-[#1A1820] border-[#223554] text-[#CBD5E1] hover:border-[#3A5A8C]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-semibold truncate",
										children: spell.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-[#A99E8D] truncate",
										children: [spell.school, dmgSummary ? ` · ${dmgSummary}` : ""]
									})]
								}), alreadyAdded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "shrink-0 inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-300 bg-emerald-950/60 border border-emerald-700/60 px-1.5 py-0.5 rounded",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3" }), "Added"]
								})]
							}, spell.name);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-testid": "spell-picker-preview",
					className: "md:col-span-7 flex flex-col min-h-0 bg-[#1A1820]",
					children: selectedSpell ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-b border-[#363140] pb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-lg sm:text-xl font-bold text-white",
										children: selectedSpell.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-[#E8B95C] font-medium mt-0.5",
										children: [
											levelTitle,
											" · ",
											selectedSpell.school
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 text-[11px] text-[#A99E8D] bg-[#242129] border border-[#363140] px-2 py-1 rounded",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3 h-3 text-[#E8B95C]" }), selectedSpell.sourceBook]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-1.5 mt-2.5",
									children: [
										selectedSpell.concentration && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-950/60 border border-amber-700/60 text-amber-200",
											children: "Concentration"
										}),
										selectedSpell.sustained && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-950/60 border border-amber-700/60 text-amber-200",
											children: "Sustained"
										}),
										selectedSpell.ritual && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-semibold px-2 py-0.5 rounded bg-indigo-950/60 border border-indigo-700/60 text-indigo-200",
											children: "Ritual"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-3 gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-lg bg-[#242129] border border-[#363140]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] uppercase tracking-wider text-[#A99E8D]",
											children: "Casting Time"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-semibold text-white mt-0.5",
											children: selectedSpell.castingTime
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-lg bg-[#242129] border border-[#363140]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] uppercase tracking-wider text-[#A99E8D]",
											children: "Range"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-semibold text-white mt-0.5",
											children: selectedSpell.range
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-lg bg-[#242129] border border-[#363140]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] uppercase tracking-wider text-[#A99E8D]",
											children: "Save / Attack"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-semibold text-white mt-0.5",
											children: selectedSpell.saveType ?? "None / Auto"
										})]
									}),
									selectedSpell.damageDice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-lg bg-rose-950/40 border border-rose-700/50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] uppercase tracking-wider text-rose-200 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3 h-3" }), "Damage & Type"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-bold font-mono-tabular text-white mt-0.5",
											children: formatSpellDamageSummary(selectedSpell)
										})]
									}),
									selectedSpell.healingDice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-700/50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] uppercase tracking-wider text-emerald-200",
											children: "Healing"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-bold font-mono-tabular text-white mt-0.5",
											children: selectedSpell.healingDice
										})]
									}),
									selectedSpell.areaType && selectedSpell.areaType !== "single" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-lg bg-[#242129] border border-[#363140]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] uppercase tracking-wider text-[#A99E8D]",
											children: "Area"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-semibold text-white mt-0.5 capitalize",
											children: selectedSpell.areaSizeFt ? `${selectedSpell.areaSizeFt}-ft ${selectedSpell.areaType}` : selectedSpell.areaType
										})]
									}),
									selectedSpell.scalingDicePerLevel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-lg bg-[#242129] border border-[#363140]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] uppercase tracking-wider text-[#A99E8D]",
											children: "Upcast / Heighten"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-semibold text-white mt-0.5 font-mono-tabular",
											children: [
												"+",
												selectedSpell.scalingDicePerLevel,
												" / lvl"
											]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 rounded-lg bg-[#111014] border border-[#363140] space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] font-semibold uppercase tracking-wider text-[#E8B95C]",
									children: "Full Spell Description"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs sm:text-sm text-[#E2E8F0] leading-relaxed",
									children: selectedSpell.description
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-[#A99E8D]",
								children: [
									"Once added, your sheet shows ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-white",
										children: selectedSpell.name
									}),
									formatSpellDamageSummary(selectedSpell) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										" ",
										"and ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-white",
											children: formatSpellDamageSummary(selectedSpell)
										})
									] }) : null,
									" ",
									"with a built-in drop-down to expand this full description anytime."
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shrink-0 px-4 sm:px-5 py-3 bg-[#111014] border-t border-[#363140] flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#363140] bg-[#242129] text-xs font-medium text-[#D4C8B4] hover:text-white",
							children: "Done"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"data-testid": "confirm-add-spell-btn",
							disabled: existingSet.has(selectedSpell.name.toLowerCase()),
							onClick: () => onAddSpell(selectedSpell),
							className: "min-h-[38px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs font-semibold",
							children: existingSet.has(selectedSpell.name.toLowerCase()) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), "Already in Block"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Add Spell to Block"] })
						})]
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 flex items-center justify-center p-6 text-center text-xs text-[#A99E8D]",
						children: "Select an allowed class spell on the left to inspect all stats and description."
					})
				})]
			})]
		})
	});
};
// src/components/CustomCharacterSheetBuilder.tsx
var STORAGE_KEY = "tome_custom_character_sheets";
var GRID_GAP_PX = 8;
var GRID_FULL_ROW_UNIT_PX = 104;
var TRACK_COL_START_CLASSES = {
	1: "col-start-1",
	2: "col-start-2",
	3: "col-start-3",
	4: "col-start-4",
	5: "col-start-5",
	6: "col-start-6",
	7: "col-start-7",
	8: "col-start-8"
};
var TRACK_COL_SPAN_CLASSES = {
	1: "col-span-1",
	2: "col-span-2",
	3: "col-span-3",
	4: "col-span-4",
	5: "col-span-5",
	6: "col-span-6",
	7: "col-span-7",
	8: "col-span-8"
};
var TRACK_ROW_SPAN_CLASSES = {
	1: "row-span-1",
	2: "row-span-2",
	3: "row-span-3",
	4: "row-span-4",
	5: "row-span-5",
	6: "row-span-6",
	7: "row-span-7",
	8: "row-span-8"
};
var TRACK_ROW_START_CLASSES = {
	1: "row-start-1",
	2: "row-start-2",
	3: "row-start-3",
	4: "row-start-4",
	5: "row-start-5",
	6: "row-start-6",
	7: "row-start-7",
	8: "row-start-8",
	9: "row-start-9",
	10: "row-start-10",
	11: "row-start-11",
	12: "row-start-12",
	13: "row-start-[13]",
	14: "row-start-[14]",
	15: "row-start-[15]",
	16: "row-start-[16]",
	17: "row-start-[17]",
	18: "row-start-[18]",
	19: "row-start-[19]",
	20: "row-start-[20]",
	21: "row-start-[21]",
	22: "row-start-[22]",
	23: "row-start-[23]",
	24: "row-start-[24]",
	25: "row-start-[25]",
	26: "row-start-[26]",
	27: "row-start-[27]",
	28: "row-start-[28]",
	29: "row-start-[29]",
	30: "row-start-[30]",
	31: "row-start-[31]",
	32: "row-start-[32]",
	33: "row-start-[33]",
	34: "row-start-[34]",
	35: "row-start-[35]",
	36: "row-start-[36]",
	37: "row-start-[37]",
	38: "row-start-[38]",
	39: "row-start-[39]",
	40: "row-start-[40]",
	41: "row-start-[41]",
	42: "row-start-[42]",
	43: "row-start-[43]",
	44: "row-start-[44]",
	45: "row-start-[45]",
	46: "row-start-[46]",
	47: "row-start-[47]",
	48: "row-start-[48]",
	49: "row-start-[49]",
	50: "row-start-[50]",
	51: "row-start-[51]",
	52: "row-start-[52]",
	53: "row-start-[53]",
	54: "row-start-[54]",
	55: "row-start-[55]",
	56: "row-start-[56]",
	57: "row-start-[57]",
	58: "row-start-[58]",
	59: "row-start-[59]",
	60: "row-start-[60]",
	61: "row-start-[61]",
	62: "row-start-[62]",
	63: "row-start-[63]",
	64: "row-start-[64]",
	65: "row-start-[65]",
	66: "row-start-[66]",
	67: "row-start-[67]",
	68: "row-start-[68]",
	69: "row-start-[69]",
	70: "row-start-[70]",
	71: "row-start-[71]",
	72: "row-start-[72]",
	73: "row-start-[73]",
	74: "row-start-[74]",
	75: "row-start-[75]",
	76: "row-start-[76]",
	77: "row-start-[77]",
	78: "row-start-[78]",
	79: "row-start-[79]",
	80: "row-start-[80]",
	81: "row-start-[81]",
	82: "row-start-[82]",
	83: "row-start-[83]",
	84: "row-start-[84]",
	85: "row-start-[85]",
	86: "row-start-[86]",
	87: "row-start-[87]",
	88: "row-start-[88]",
	89: "row-start-[89]",
	90: "row-start-[90]",
	91: "row-start-[91]",
	92: "row-start-[92]",
	93: "row-start-[93]",
	94: "row-start-[94]",
	95: "row-start-[95]",
	96: "row-start-[96]"
};
function getBlockTrackClasses(colStart, colSpan, rowStart, rowSpan) {
	const cStart = startToHalfTrack(colStart);
	const cSpan = spanToHalfTracks(colSpan);
	const rStart = startToHalfTrack(rowStart);
	const rSpan = spanToHalfTracks(rowSpan);
	return `${TRACK_COL_START_CLASSES[cStart] ?? "col-start-1"} ${TRACK_COL_SPAN_CLASSES[cSpan] ?? "col-span-4"} ${TRACK_ROW_START_CLASSES[rStart] ?? "row-start-1"} ${TRACK_ROW_SPAN_CLASSES[rSpan] ?? "row-span-4"}`;
}
function loadSavedSheets(defaultSystem, defaultAuthor) {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (raw) {
			const parsed = JSON.parse(raw);
			if (Array.isArray(parsed) && parsed.length > 0) return parsed.map(normalizeCustomSheetTemplate);
		}
	} catch {}
	return [createCustomSheetFromPreset("My Custom Character Sheet", defaultSystem, defaultAuthor || "Adventurer", "full")];
}
var CustomCharacterSheetBuilder = ({ defaultSystem, defaultAuthor, onClose }) => {
	const { user, isSignedIn } = useAuth();
	const [savedSheets, setSavedSheets] = (0, import_react.useState)(() => loadSavedSheets(defaultSystem, defaultAuthor));
	const [activeSheetId, setActiveSheetId] = (0, import_react.useState)(() => savedSheets[0]?.id ?? "");
	const [viewMode, setViewMode] = (0, import_react.useState)("edit");
	const [snapMode, setSnapMode] = (0, import_react.useState)("half");
	const [paletteOpen, setPaletteOpen] = (0, import_react.useState)(true);
	const [blockSnapDrag, setBlockSnapDrag] = (0, import_react.useState)(null);
	const [resizeState, setResizeState] = (0, import_react.useState)(null);
	const [bubbleResizeActive, setBubbleResizeActive] = (0, import_react.useState)(false);
	const [spellPickerBlockId, setSpellPickerBlockId] = (0, import_react.useState)(null);
	const [notice, setNotice] = (0, import_react.useState)("");
	const [zoomMode, setZoomMode] = (0, import_react.useState)("fit");
	const [customZoom, setCustomZoom] = (0, import_react.useState)(1);
	const [fitScale, setFitScale] = (0, import_react.useState)(1);
	const [previewContentHeight, setPreviewContentHeight] = (0, import_react.useState)(LETTER_PAGE_HEIGHT_PX);
	const gridRef = (0, import_react.useRef)(null);
	const scrollStageRef = (0, import_react.useRef)(null);
	const previewInnerRef = (0, import_react.useRef)(null);
	const firestoreHydratedRef = (0, import_react.useRef)(false);
	const activeSheet = savedSheets.find((s) => s.id === activeSheetId) ?? savedSheets[0];
	(0, import_react.useEffect)(() => {
		const scope = getOfflineScope(isSignedIn ? user?.uid : null);
		let active = true;
		loadOfflineCustomSheets(scope).then((record) => {
			if (!active || !record || record.sheets.length === 0) return;
			const normalized = record.sheets.map(normalizeCustomSheetTemplate);
			setSavedSheets((prev) => firestoreHydratedRef.current && prev.length > 0 ? prev : normalized);
			setActiveSheetId((prev) => normalized.some((s) => s.id === prev) ? prev : normalized[0].id);
		}).catch(() => {});
		return () => {
			active = false;
		};
	}, [isSignedIn, user?.uid]);
	(0, import_react.useEffect)(() => {
		if (!isSignedIn || !user) {
			firestoreHydratedRef.current = false;
			return;
		}
		let active = true;
		loadUserCustomSheets(user.uid).then((remoteSheets) => {
			if (!active) return;
			firestoreHydratedRef.current = true;
			if (remoteSheets.length > 0) {
				const normalized = remoteSheets.map(normalizeCustomSheetTemplate);
				setSavedSheets(normalized);
				setActiveSheetId((prev) => normalized.some((s) => s.id === prev) ? prev : normalized[0].id);
			}
		}).catch(() => {
			firestoreHydratedRef.current = true;
		});
		return () => {
			active = false;
		};
	}, [isSignedIn, user?.uid]);
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSheets));
		} catch {}
		const scope = getOfflineScope(isSignedIn ? user?.uid : null);
		saveOfflineCustomSheets(scope, savedSheets);
	}, [
		savedSheets,
		isSignedIn,
		user?.uid
	]);
	(0, import_react.useEffect)(() => {
		if (!isSignedIn || !user || !activeSheet || !firestoreHydratedRef.current) return;
		const timer = window.setTimeout(() => {
			saveUserCustomSheet(user.uid, activeSheet).catch(() => {});
		}, 900);
		return () => window.clearTimeout(timer);
	}, [
		isSignedIn,
		user?.uid,
		activeSheet
	]);
	(0, import_react.useEffect)(() => {
		function handleKeyDown(e) {
			if (e.key === "Escape" && !spellPickerBlockId) onClose();
		}
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [onClose, spellPickerBlockId]);
	(0, import_react.useEffect)(() => {
		if (viewMode !== "preview") return;
		const stage = scrollStageRef.current;
		const inner = previewInnerRef.current;
		const updateMetrics = () => {
			if (stage) {
				const available = Math.max(300, stage.clientWidth - 40);
				const nextFit = Math.min(1, Math.max(.36, available / 816));
				setFitScale(nextFit);
			}
			if (inner) setPreviewContentHeight(Math.max(LETTER_PAGE_HEIGHT_PX, inner.scrollHeight));
		};
		updateMetrics();
		const ro = new ResizeObserver(updateMetrics);
		if (stage) ro.observe(stage);
		if (inner) ro.observe(inner);
		return () => ro.disconnect();
	}, [viewMode, activeSheet?.blocks.length]);
	function flashNotice(msg) {
		setNotice(msg);
		window.setTimeout(() => setNotice(""), 3e3);
	}
	function updateActiveSheet(updater) {
		if (!activeSheet) return;
		setSavedSheets((prev) => prev.map((s) => s.id === activeSheet.id ? {
			...updater(s),
			updatedAt: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
		} : s));
	}
	function handleAddBlock(type) {
		if (!activeSheet) return;
		const nextSpellLevel = type === "spell-level" ? getNextSpellBlockLevel(activeSheet.blocks, activeSheet.system) : void 0;
		const newBlock = createBlockByType(type, activeSheet.system, void 0, { spellLevel: nextSpellLevel });
		updateActiveSheet((s) => ({
			...s,
			blocks: [...s.blocks, newBlock]
		}));
		flashNotice(`Added "${newBlock.title}" (${formatWidgetSize(newBlock.colSpan, newBlock.rowSpan)}) to sheet.`);
	}
	function handleApplyPreset(preset) {
		if (!activeSheet) return;
		const nextBlocks = createBlocksForPreset(preset, activeSheet.system);
		updateActiveSheet((s) => ({
			...s,
			blocks: nextBlocks
		}));
		flashNotice(`Loaded ${preset} layout (${nextBlocks.length} blocks).`);
	}
	function handleClearAllForBlankPrint() {
		if (!activeSheet) return;
		updateActiveSheet((s) => ({
			...s,
			blocks: clearAllBlockValues(s.blocks)
		}));
		flashNotice("Cleared all field values for a blank printable sheet with write-in lines.");
	}
	function handleChangeEdition(nextSystem) {
		if (!activeSheet) return;
		const nextClasses = getClassesForEdition(nextSystem);
		const currentClass = activeSheet.characterClass ?? "";
		const nextClass = nextClasses.includes(currentClass) ? currentClass : getDefaultClassForEdition(nextSystem);
		updateActiveSheet((s) => ({
			...s,
			system: nextSystem,
			characterClass: nextClass
		}));
	}
	function handleChangeClass(nextClass) {
		if (!activeSheet) return;
		updateActiveSheet((s) => ({
			...s,
			characterClass: nextClass
		}));
	}
	function handleMoveBlock(fromIdx, toIdx) {
		updateActiveSheet((s) => ({
			...s,
			blocks: reorderSheetBlocks(s.blocks, fromIdx, toIdx)
		}));
	}
	function handleSnapBlock(blockId, colStart, rowStart) {
		updateActiveSheet((s) => ({
			...s,
			blocks: snapSheetBlockPosition(s.blocks, blockId, colStart, rowStart)
		}));
	}
	function handlePackSheetBlocks() {
		updateActiveSheet((s) => ({
			...s,
			blocks: packSheetBlocks(s.blocks)
		}));
		flashNotice("Compacted sheet blocks to close empty grid gaps.");
	}
	function handleSetBlockSize(blockId, colSpan, rowSpan) {
		updateActiveSheet((s) => ({
			...s,
			blocks: setBlockGridSize(s.blocks, blockId, colSpan, rowSpan)
		}));
	}
	function handleRemoveBlock(blockId) {
		updateActiveSheet((s) => ({
			...s,
			blocks: removeBlockFromSheet(s.blocks, blockId)
		}));
	}
	function handleUpdateBlock(blockId, patch) {
		updateActiveSheet((s) => ({
			...s,
			blocks: s.blocks.map((b) => b.id === blockId ? {
				...b,
				...patch
			} : b)
		}));
	}
	function handleUpdateRow(blockId, rowId, field, nextVal) {
		updateActiveSheet((s) => ({
			...s,
			blocks: s.blocks.map((b) => b.id === blockId ? {
				...b,
				rows: b.rows.map((r) => r.id === rowId ? {
					...r,
					[field]: nextVal
				} : r)
			} : b)
		}));
	}
	function handleAddRow(blockId, preset) {
		updateActiveSheet((s) => ({
			...s,
			blocks: s.blocks.map((b) => b.id === blockId ? {
				...b,
				rows: [...b.rows, {
					id: `${blockId}-r-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
					label: preset?.label ?? "New Field",
					value: "",
					meta: "",
					colSpan: preset?.colSpan ?? 2,
					rowSpan: 1
				}]
			} : b)
		}));
	}
	function handleDeleteRow(blockId, rowId) {
		updateActiveSheet((s) => ({
			...s,
			blocks: s.blocks.map((b) => b.id === blockId ? {
				...b,
				rows: b.rows.filter((r) => r.id !== rowId)
			} : b)
		}));
	}
	function handleMoveBubble(blockId, fromIdx, toIdx) {
		updateActiveSheet((s) => ({
			...s,
			blocks: reorderBlockBubbles(s.blocks, blockId, fromIdx, toIdx)
		}));
	}
	function handleResizeBubble(blockId, bubbleId, colSpan, rowSpan) {
		updateActiveSheet((s) => ({
			...s,
			blocks: setBubbleGridSize(s.blocks, blockId, bubbleId, colSpan, rowSpan)
		}));
	}
	function handleSnapBubble(blockId, bubbleId, colStart, rowStart) {
		updateActiveSheet((s) => ({
			...s,
			blocks: snapBlockBubblePosition(s.blocks, blockId, bubbleId, colStart, rowStart)
		}));
	}
	function handleSnapSpellBubble(blockId, spellId, colStart, rowStart) {
		updateActiveSheet((s) => ({
			...s,
			blocks: snapSpellBubblePosition(s.blocks, blockId, spellId, colStart, rowStart)
		}));
	}
	function handlePackBubbles(blockId) {
		updateActiveSheet((s) => ({
			...s,
			blocks: packBlockBubbles(s.blocks, blockId)
		}));
	}
	function handleAddSpellToBlock(blockId, spell) {
		const newSpellItem = {
			id: `sp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
			name: spell.name,
			baseLevel: spell.baseLevel,
			school: spell.school,
			castingTime: spell.castingTime,
			range: spell.range,
			areaType: spell.areaType,
			areaSizeFt: spell.areaSizeFt,
			saveType: spell.saveType,
			damageDice: spell.damageDice,
			damageType: spell.damageType,
			healingDice: spell.healingDice,
			scalingDicePerLevel: spell.scalingDicePerLevel,
			concentration: spell.concentration,
			sustained: spell.sustained,
			ritual: spell.ritual,
			sourceBook: spell.sourceBook,
			description: spell.description,
			colSpan: 4,
			rowSpan: 1
		};
		updateActiveSheet((s) => ({
			...s,
			blocks: s.blocks.map((b) => b.id === blockId ? {
				...b,
				spells: [...b.spells ?? [], newSpellItem]
			} : b)
		}));
		flashNotice(`Added "${spell.name}" to spell block.`);
	}
	function handleUpdateSpellBubble(blockId, spellId, patch) {
		updateActiveSheet((s) => ({
			...s,
			blocks: updateSpellBubble(s.blocks, blockId, spellId, patch)
		}));
	}
	function handleDeleteSpell(blockId, spellId) {
		updateActiveSheet((s) => ({
			...s,
			blocks: s.blocks.map((b) => b.id === blockId ? {
				...b,
				spells: (b.spells ?? []).filter((sp) => sp.id !== spellId)
			} : b)
		}));
	}
	function handleMoveSpellBubble(blockId, fromIdx, toIdx) {
		updateActiveSheet((s) => ({
			...s,
			blocks: reorderSpellBubbles(s.blocks, blockId, fromIdx, toIdx)
		}));
	}
	function handleResizeSpellBubble(blockId, spellId, colSpan, rowSpan) {
		updateActiveSheet((s) => ({
			...s,
			blocks: setSpellBubbleGridSize(s.blocks, blockId, spellId, colSpan, rowSpan)
		}));
	}
	function handleCreateNewSheet() {
		const created = createCustomSheetFromPreset(`Custom Sheet ${savedSheets.length + 1}`, activeSheet?.system ?? defaultSystem, defaultAuthor || "Adventurer", "full", activeSheet?.characterClass);
		setSavedSheets((prev) => [created, ...prev]);
		setActiveSheetId(created.id);
		flashNotice(`Created "${created.name}".`);
	}
	function handleDuplicateSheet() {
		if (!activeSheet) return;
		const copy = {
			...activeSheet,
			id: `csheet-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
			name: `${activeSheet.name} (Copy)`,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
			blocks: activeSheet.blocks.map((b) => ({
				...b,
				id: `${b.id}-cp-${Math.random().toString(36).slice(2, 5)}`,
				rows: b.rows.map((r) => ({ ...r })),
				spells: b.spells ? b.spells.map((sp) => ({ ...sp })) : void 0
			}))
		};
		setSavedSheets((prev) => [copy, ...prev]);
		setActiveSheetId(copy.id);
		flashNotice(`Duplicated "${activeSheet.name}".`);
	}
	function handleDeleteSheet(id) {
		if (savedSheets.length <= 1) {
			flashNotice("Keep at least one custom character sheet in the workspace.");
			return;
		}
		const next = savedSheets.filter((s) => s.id !== id);
		setSavedSheets(next);
		if (activeSheetId === id && next[0]) setActiveSheetId(next[0].id);
		if (isSignedIn && user) deleteUserCustomSheet(user.uid, id).catch(() => {});
		flashNotice("Deleted custom character sheet.");
	}
	function handleExportJson() {
		if (!activeSheet) return;
		const blob = new Blob([JSON.stringify(activeSheet, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `${activeSheet.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "custom-sheet"}.json`;
		a.click();
		URL.revokeObjectURL(url);
		flashNotice(`Exported "${activeSheet.name}" JSON.`);
	}
	function handleResizePointerDown(e, block) {
		e.preventDefault();
		e.stopPropagation();
		const gridWidth = gridRef.current?.clientWidth ?? 776;
		const colUnitPx = Math.max(60, (gridWidth + GRID_GAP_PX) / 4);
		try {
			e.currentTarget.setPointerCapture(e.pointerId);
		} catch {}
		setResizeState({
			blockId: block.id,
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			startColSpan: block.colSpan,
			startRowSpan: block.rowSpan,
			previewColSpan: block.colSpan,
			previewRowSpan: block.rowSpan,
			colUnitPx
		});
	}
	function handleResizePointerMove(e) {
		if (!resizeState || e.pointerId !== resizeState.pointerId) return;
		e.preventDefault();
		e.stopPropagation();
		const next = computeResizedGridSpan({
			startColSpan: resizeState.startColSpan,
			startRowSpan: resizeState.startRowSpan,
			deltaX: e.clientX - resizeState.startX,
			deltaY: e.clientY - resizeState.startY,
			colUnitPx: resizeState.colUnitPx,
			rowUnitPx: 112,
			snapMode
		});
		if (next.colSpan !== resizeState.previewColSpan || next.rowSpan !== resizeState.previewRowSpan) setResizeState((prev) => prev ? {
			...prev,
			previewColSpan: next.colSpan,
			previewRowSpan: next.rowSpan
		} : null);
	}
	function handleResizePointerUp(e) {
		if (!resizeState || e.pointerId !== resizeState.pointerId) return;
		e.preventDefault();
		e.stopPropagation();
		try {
			e.currentTarget.releasePointerCapture(e.pointerId);
		} catch {}
		handleSetBlockSize(resizeState.blockId, resizeState.previewColSpan, resizeState.previewRowSpan);
		setResizeState(null);
	}
	function handleBlockSnapPointerDown(e, block, placement, currentTotalRows) {
		if (viewMode !== "edit" || resizeState || bubbleResizeActive) return;
		e.preventDefault();
		e.stopPropagation();
		const blockRect = e.currentTarget.closest("section")?.getBoundingClientRect();
		const grabOffsetX = blockRect ? Math.max(0, e.clientX - blockRect.left) : 20;
		const grabOffsetY = blockRect ? Math.max(0, e.clientY - blockRect.top) : 16;
		try {
			e.currentTarget.setPointerCapture(e.pointerId);
		} catch {}
		setBlockSnapDrag({
			blockId: block.id,
			pointerId: e.pointerId,
			colSpan: placement.colSpan,
			rowSpan: placement.rowSpan,
			origColStart: placement.colStart,
			origRowStart: placement.rowStart,
			previewColStart: placement.colStart,
			previewRowStart: placement.rowStart,
			grabOffsetX,
			grabOffsetY,
			maxRows: currentTotalRows
		});
	}
	function handleBlockSnapPointerMove(e) {
		if (!blockSnapDrag || e.pointerId !== blockSnapDrag.pointerId) return;
		e.preventDefault();
		e.stopPropagation();
		const gridRect = gridRef.current?.getBoundingClientRect();
		if (!gridRect) return;
		const target = computeBlockSnapTargetCell({
			pointerX: e.clientX,
			pointerY: e.clientY,
			gridLeft: gridRect.left,
			gridTop: gridRect.top,
			gridWidth: gridRect.width,
			colSpan: blockSnapDrag.colSpan,
			rowSpan: blockSnapDrag.rowSpan,
			rowUnitPx: GRID_FULL_ROW_UNIT_PX,
			gapPx: GRID_GAP_PX,
			maxRows: blockSnapDrag.maxRows,
			grabOffsetX: blockSnapDrag.grabOffsetX,
			grabOffsetY: blockSnapDrag.grabOffsetY,
			snapMode
		});
		if (target.colStart !== blockSnapDrag.previewColStart || target.rowStart !== blockSnapDrag.previewRowStart) setBlockSnapDrag((prev) => prev ? {
			...prev,
			previewColStart: target.colStart,
			previewRowStart: target.rowStart
		} : null);
	}
	function handleBlockSnapPointerUp(e) {
		if (!blockSnapDrag || e.pointerId !== blockSnapDrag.pointerId) return;
		e.preventDefault();
		e.stopPropagation();
		try {
			e.currentTarget.releasePointerCapture(e.pointerId);
		} catch {}
		const { blockId, origColStart, origRowStart, previewColStart, previewRowStart } = blockSnapDrag;
		setBlockSnapDrag(null);
		if (previewColStart !== origColStart || previewRowStart !== origRowStart) handleSnapBlock(blockId, previewColStart, previewRowStart);
	}
	const activeClass = activeSheet ? activeSheet.characterClass ?? getDefaultClassForEdition(activeSheet.system) : "";
	const blockBoardItems = (0, import_react.useMemo)(() => (activeSheet?.blocks ?? []).map((b) => ({
		id: b.id,
		colSpan: b.colSpan,
		rowSpan: b.rowSpan,
		colStart: b.colStart,
		rowStart: b.rowStart
	})), [activeSheet?.blocks]);
	const baseBlockLayout = (0, import_react.useMemo)(() => resolveSheetBlockGridLayout(blockBoardItems), [blockBoardItems]);
	const letterPages = (0, import_react.useMemo)(() => activeSheet ? paginateSheetBlocksForLetter(activeSheet.blocks, baseBlockLayout.placements, 8) : [], [activeSheet, baseBlockLayout.placements]);
	if (!activeSheet) return null;
	const activeBlockTypes = new Set(activeSheet.blocks.map((b) => b.type));
	const editionClasses = getClassesForEdition(activeSheet.system);
	const activeSpellPickerBlock = spellPickerBlockId ? activeSheet.blocks.find((b) => b.id === spellPickerBlockId) ?? null : null;
	const nextAutoSpellLevel = getNextSpellBlockLevel(activeSheet.blocks, activeSheet.system);
	const liveBlockPlacements = blockSnapDrag ? snapSheetBlockToCell(blockBoardItems, blockSnapDrag.blockId, blockSnapDrag.previewColStart, blockSnapDrag.previewRowStart) : baseBlockLayout.placements;
	const liveTotalBlockRows = Object.values(liveBlockPlacements).reduce((max, p) => Math.max(max, Math.ceil(p.rowStart + p.rowSpan - 1)), baseBlockLayout.totalRows);
	const blockGuideRows = blockSnapDrag ? Math.min(48, Math.max(liveTotalBlockRows, blockSnapDrag.maxRows + 1)) : 0;
	const activePreviewScale = zoomMode === "fit" ? fitScale : customZoom;
	const zoomPercent = Math.round(activePreviewScale * 100);
	function adjustPreviewZoom(delta) {
		const next = Math.min(1.35, Math.max(.4, Math.round(((zoomMode === "fit" ? fitScale : customZoom) + delta) * 20) / 20));
		setZoomMode("custom");
		setCustomZoom(next);
	}
	function scrollToLetterPage(pageIndex) {
		const inner = previewInnerRef.current;
		const stage = scrollStageRef.current;
		if (!inner || !stage) return;
		const target = inner.querySelectorAll("[data-testid=\"letterhead-sheet-page\"]")[pageIndex];
		if (!target) return;
		stage.scrollTo({
			top: Math.max(0, target.offsetTop * activePreviewScale),
			behavior: "smooth"
		});
	}
	async function handlePrintSheet() {
		if (!activeSheet) return;
		const pagesToPrint = letterPages.length > 0 ? letterPages : paginateSheetBlocksForLetter(activeSheet.blocks, baseBlockLayout.placements);
		await triggerCustomSheetPrint(activeSheet, activeClass, pagesToPrint, () => {
			setViewMode("preview");
			window.setTimeout(() => window.print(), 120);
		});
		flashNotice(`Prepared ${pagesToPrint.length} US-Letter (8.5" × 11") ${pagesToPrint.length === 1 ? "page" : "pages"} for printing.`);
	}
	function handleDownloadPrintableHtml() {
		if (!activeSheet) return;
		const pagesToSave = letterPages.length > 0 ? letterPages : paginateSheetBlocksForLetter(activeSheet.blocks, baseBlockLayout.placements);
		downloadPrintableSheetHtml(activeSheet, activeClass, pagesToSave);
		flashNotice(`Downloaded printable 8.5" × 11" HTML sheet for "${activeSheet.name}".`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Custom Character Sheet Window",
		"data-testid": "custom-character-sheet-window",
		className: "print-reset-container fixed inset-0 z-50 flex flex-col bg-[#111014]/95 backdrop-blur-xs overflow-hidden print:static print:inset-auto print:bg-white print:overflow-visible",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "no-print shrink-0 px-3 sm:px-5 py-3 bg-[#1A1820] border-b border-[#363140] flex flex-wrap items-center justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-9 h-9 rounded-lg bg-[#2F2A37] border border-[#D99A32]/50 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-4 h-4 text-[#E8B95C]" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-base sm:text-lg font-bold text-[#F1E8D8] truncate",
							children: "Custom Character Sheet"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-[#A99E8D] truncate",
							children: [
								"Modular Blocks & Bubbles · ",
								activeClass,
								" ·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono-tabular text-[#E8B95C]",
									children: [
										activeSheet.blocks.length,
										" ",
										activeSheet.blocks.length === 1 ? "block" : "blocks"
									]
								})
							]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5 sm:gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "tablist",
							"aria-label": "Custom sheet preview mode",
							className: "inline-flex items-center gap-1 p-1 rounded-lg bg-[#111014] border border-[#363140]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "tab",
								"aria-selected": viewMode === "edit",
								onClick: () => setViewMode("edit"),
								className: `min-h-[36px] sm:min-h-[32px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${viewMode === "edit" ? "bg-[#D99A32] text-[#111014]" : "text-[#A99E8D] hover:text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-3.5 h-3.5" }), "Edit & Resize"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "tab",
								"aria-selected": viewMode === "preview",
								onClick: () => setViewMode("preview"),
								className: `min-h-[36px] sm:min-h-[32px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${viewMode === "preview" ? "bg-[#D99A32] text-[#111014] font-semibold" : "text-[#A99E8D] hover:text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), "Print Preview"]
							})]
						}),
						viewMode === "edit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setPaletteOpen((v) => !v),
							className: "min-h-[38px] sm:min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:text-white text-xs font-medium whitespace-nowrap",
							title: paletteOpen ? "Collapse block dock" : "Expand block dock",
							children: [paletteOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTopClose, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTopOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden md:inline",
								children: paletteOpen ? "Hide Dock" : "Add Blocks"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								try {
									localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSheets));
									flashNotice(`Saved "${activeSheet.name}" to your device.`);
								} catch {
									flashNotice("Unable to save to browser storage.");
								}
							},
							className: "min-h-[38px] sm:min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), "Save Sheet"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleExportJson,
							className: "min-h-[38px] sm:min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:text-white text-xs font-medium whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Export"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "print-custom-sheet-btn",
							onClick: () => {
								handlePrintSheet();
							},
							className: "min-h-[38px] sm:min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[#D99A32]/70 bg-[#D99A32] text-[#111014] hover:bg-[#E8B95C] text-xs font-bold whitespace-nowrap transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3.5 h-3.5" }), "Print"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Close Custom Character Sheet window",
							"data-testid": "close-custom-sheet-window-btn",
							onClick: onClose,
							className: "w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:text-white hover:bg-[#2F2A37] shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})
					]
				})]
			}),
			viewMode === "edit" && paletteOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print shrink-0 bg-[#1A1820] border-b border-[#363140] px-3 sm:px-5 py-3 space-y-3 max-h-[44dvh] overflow-y-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-12 gap-2.5 items-end max-w-[1160px] mx-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "md:col-span-3 block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-medium text-[#A99E8D]",
								children: "Custom Sheet Title"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								"aria-label": "Custom Sheet Title",
								value: activeSheet.name,
								onChange: (e) => updateActiveSheet((s) => ({
									...s,
									name: e.target.value
								})),
								className: "mt-1 w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-[#363140] bg-[#111014] text-sm font-semibold text-[#F1E8D8]"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "md:col-span-3 block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-medium text-[#A99E8D]",
								children: "Rules Edition"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								"aria-label": "Custom Sheet Rules Edition",
								value: activeSheet.system,
								onChange: (e) => handleChangeEdition(e.target.value),
								className: "mt-1 w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-[#363140] bg-[#111014] text-xs font-medium text-[#F1E8D8]",
								children: HOMEBREW_EDITION_ORDER.map((sys) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: sys,
									children: SYSTEM_LABELS[sys]
								}, sys))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "md:col-span-2 block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-medium text-[#E8B95C]",
								children: "Class (Spell Ruleset)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								"aria-label": "Custom Sheet Character Class",
								"data-testid": "custom-sheet-class-select",
								value: activeClass,
								onChange: (e) => handleChangeClass(e.target.value),
								className: "mt-1 w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-[#D99A32]/60 bg-[#111014] text-xs font-semibold text-[#F1E8D8]",
								children: editionClasses.map((cls) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: cls,
									children: cls
								}, cls))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "md:col-span-2 block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-medium text-[#A99E8D]",
								children: [
									"Saved Sheets (",
									savedSheets.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								"aria-label": "Select Saved Custom Sheet",
								value: activeSheet.id,
								onChange: (e) => setActiveSheetId(e.target.value),
								className: "mt-1 w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-[#363140] bg-[#111014] text-xs font-medium text-[#F1E8D8]",
								children: savedSheets.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: s.id,
									children: [
										s.name,
										" (",
										SYSTEM_SHORT_LABELS[s.system],
										")"
									]
								}, s.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-2 flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									title: "New Custom Sheet",
									"aria-label": "New Custom Sheet",
									onClick: handleCreateNewSheet,
									className: "flex-1 min-h-[38px] inline-flex items-center justify-center gap-1 px-2 py-1 rounded-lg border border-[#363140] bg-[#242129] text-xs font-medium text-[#E2E8F0] hover:bg-[#2F2A37]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePlus2, { className: "w-3.5 h-3.5" }), "New"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									title: "Duplicate Sheet",
									"aria-label": "Duplicate Custom Sheet",
									onClick: handleDuplicateSheet,
									className: "min-h-[38px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:bg-[#2F2A37]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									title: "Delete Sheet",
									"aria-label": "Delete Custom Sheet",
									onClick: () => handleDeleteSheet(activeSheet.id),
									className: "min-h-[38px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-[#363140] bg-[#242129] text-rose-400 hover:bg-rose-950/40",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-[1160px] mx-auto space-y-2 pt-2 border-t border-[#363140]/70",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-semibold text-[#E2E8F0]",
							children: "Add Modular Blocks to Printable Sheet"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#A99E8D]",
									children: "Presets:"
								}),
								[
									["full", "All 13 Areas"],
									["combat", "Combat Compact"],
									["caster", "Spellcaster"],
									["blank", "Blank Start"]
								].map(([presetId, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleApplyPreset(presetId),
									className: "min-h-[30px] px-2.5 py-0.5 rounded-md border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:border-[#D99A32] hover:text-[#E8B95C] transition-colors whitespace-nowrap",
									children: label
								}, presetId)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": "clear-all-values-btn",
									onClick: handleClearAllForBlankPrint,
									title: "Clear all filled values so every blank field prints with a clean write-in line",
									className: "min-h-[30px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border border-amber-600/60 bg-amber-950/40 text-amber-200 hover:bg-amber-900/50 transition-colors whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eraser, { className: "w-3 h-3" }), "Clear for Blank Print"]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-testid": "sheet-block-palette",
						className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-1.5",
						children: SHEET_BLOCK_CATALOG.map((item) => {
							const onSheet = activeBlockTypes.has(item.type);
							const isSpellLevel = item.type === "spell-level";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": `add-sheet-block-${item.type}`,
								onClick: () => handleAddBlock(item.type),
								className: `min-h-[38px] px-2.5 py-1.5 rounded-lg border text-left transition-colors flex items-center justify-between gap-1.5 ${isSpellLevel ? "border-indigo-400/70 bg-indigo-950/50 text-indigo-100 hover:border-[#D99A32]" : item.type === "custom" ? "border-[#D99A32]/80 bg-[#2F2A37] text-[#E8B95C] hover:bg-[#2F2A37]" : onSheet ? "border-emerald-600/50 bg-emerald-950/30 text-[#F1E8D8] hover:border-[#D99A32]" : "border-[#363140] bg-[#111014] text-[#D4C8B4] hover:border-rose-500"}`,
								title: isSpellLevel ? `Add next Spell Level Block (Level ${nextAutoSpellLevel}) — ${item.description}` : `${item.title} (${formatWidgetSize(item.defaultColSpan, item.defaultRowSpan)}) — ${item.description}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-medium truncate flex items-center gap-1",
									children: [isSpellLevel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 text-[#E8B95C] shrink-0" }), isSpellLevel ? `Spell Block (Lvl ${nextAutoSpellLevel})` : item.title]
								}), isSpellLevel || item.type === "custom" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5 shrink-0" }) : onSheet ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-400 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5 text-[#A99E8D] shrink-0" })]
							}, item.type);
						})
					})]
				})]
			}),
			viewMode === "preview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print shrink-0 bg-[#1A1820] border-b border-[#363140] px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 text-xs text-[#D4C8B4]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-[#E8B95C]",
							children: "8.5\" × 11\" US Letter Preview"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[#A99E8D]",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono-tabular text-[11px] text-[#A99E8D]",
							children: [
								letterPages.length,
								" ",
								letterPages.length === 1 ? "Sheet" : "Sheets"
							]
						}),
						letterPages.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-flex items-center gap-1 ml-1",
							children: letterPages.map((pg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => scrollToLetterPage(idx),
								className: "min-h-[28px] px-2 rounded border border-[#363140] bg-[#242129] text-[11px] font-mono-tabular text-[#E8B95C] hover:border-[#D99A32]",
								children: ["P", pg.pageNumber]
							}, pg.pageNumber))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center rounded-lg border border-[#363140] bg-[#111014] p-0.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Zoom out print preview",
								onClick: () => adjustPreviewZoom(-.1),
								className: "w-7 h-7 inline-flex items-center justify-center rounded text-[#D4C8B4] hover:text-white hover:bg-[#242129]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { className: "w-3.5 h-3.5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Toggle fit-to-width or 100 percent zoom",
								onClick: () => {
									if (zoomMode === "fit") {
										setZoomMode("custom");
										setCustomZoom(1);
									} else setZoomMode("fit");
								},
								className: "min-w-[78px] h-7 px-2 rounded text-[11px] font-mono-tabular font-semibold text-[#E8B95C] hover:bg-[#242129]",
								children: zoomMode === "fit" ? `Fit (${zoomPercent}%)` : `${zoomPercent}%`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Zoom in print preview",
								onClick: () => adjustPreviewZoom(.1),
								className: "w-7 h-7 inline-flex items-center justify-center rounded text-[#D4C8B4] hover:text-white hover:bg-[#242129]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-3.5 h-3.5" })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"data-testid": "download-letter-html-btn",
						onClick: handleDownloadPrintableHtml,
						className: "min-h-[30px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:border-[#D99A32] hover:text-[#E8B95C] text-[11px] font-medium whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "w-3.5 h-3.5" }), "Save Printable HTML"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: scrollStageRef,
				className: "print-reset-container flex-1 min-h-0 overflow-auto overscroll-contain px-3 sm:px-6 py-4 sm:py-6 bg-[#131118] print:p-0 print:bg-white print:overflow-visible",
				children: [notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "status",
					className: "no-print max-w-[816px] mx-auto mb-3 px-4 py-2 rounded-lg bg-emerald-950/80 border border-emerald-700 text-xs sm:text-sm font-medium text-emerald-200",
					children: notice
				}), viewMode === "preview" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-testid": "letterhead-print-preview-stage",
					className: "print-unscale-outer mx-auto",
					style: {
						width: `${Math.round(816 * activePreviewScale)}px`,
						height: `${Math.round(previewContentHeight * activePreviewScale)}px`
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: previewInnerRef,
						className: "print-unscale-inner origin-top-left flex flex-col gap-7 print:gap-0",
						style: {
							width: `816px`,
							transform: `scale(${activePreviewScale})`
						},
						children: letterPages.map((page) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							"data-testid": "letterhead-sheet-page",
							"data-page-number": page.pageNumber,
							className: `print-sheet-page ${page.pageNumber > 1 ? "print-page-break" : ""} w-[816px] h-[1056px] bg-white text-slate-900 border border-slate-300 shadow-[0_18px_50px_rgba(0,0,0,0.6)] rounded-[2px] px-5 pt-4 pb-3.5 flex flex-col overflow-hidden print:shadow-none print:border-0 print:rounded-none`,
							children: [
								page.pageNumber === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
									className: "shrink-0 mb-2.5 px-3.5 py-2.5 bg-[#FAF8F4] border border-slate-900 border-b-[3px] border-b-[#B47A1E] rounded-md flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[9.5px] font-bold uppercase tracking-[0.14em] text-slate-600",
											children: [
												SYSTEM_LABELS[activeSheet.system],
												" · ",
												activeClass,
												" · Custom Character Sheet"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-[20px] leading-tight font-bold text-slate-950 truncate mt-0.5",
											children: activeSheet.name
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "shrink-0 text-right font-mono-tabular text-[9.5px] text-slate-600 leading-snug",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-semibold text-slate-800",
											children: "US Letter · 8.5\" × 11\""
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Updated ", activeSheet.updatedAt] })]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
									className: "shrink-0 mb-2.5 pb-1.5 border-b-2 border-slate-800 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-sm font-bold text-slate-900 truncate",
										children: activeSheet.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-[10px] text-slate-600 shrink-0",
										children: [
											SYSTEM_LABELS[activeSheet.system],
											" · ",
											activeClass,
											" · Page",
											" ",
											page.pageNumber,
											" of ",
											page.totalPages
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"data-testid": `letterhead-page-grid-${page.pageNumber}`,
									className: "flex-1 min-h-0 grid grid-cols-8 grid-rows-[repeat(16,48px)] gap-2 overflow-hidden",
									children: page.blocks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "col-span-8 row-span-4 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center text-xs text-slate-500",
										children: "Empty sheet page — switch to Edit & Resize to add blocks."
									}) : page.blocks.map(({ block, placement, pageRowStart }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
										"data-testid": `preview-sheet-block-${block.type}`,
										"data-block-id": block.id,
										"data-col-span": placement.colSpan,
										"data-row-span": placement.rowSpan,
										"data-block-slot": `${placement.colStart},${pageRowStart}`,
										className: `flex flex-col min-w-0 min-h-0 bg-white border-[1.5px] border-slate-800 rounded-md overflow-hidden ${getBlockTrackClasses(placement.colStart, placement.colSpan, pageRowStart, placement.rowSpan)}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "shrink-0 px-2.5 py-1 bg-slate-100 border-b border-slate-300 flex items-center justify-between gap-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-[11px] font-bold tracking-wide uppercase text-slate-900 truncate",
												children: block.title
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex-1 min-h-0 overflow-hidden p-1.5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSheetBlockBody, {
												block,
												system: activeSheet.system,
												characterClass: activeClass,
												viewMode: "preview",
												snapMode,
												onUpdateBlock: handleUpdateBlock,
												onUpdateRow: handleUpdateRow,
												onAddRow: handleAddRow,
												onDeleteRow: handleDeleteRow,
												onMoveBubble: handleMoveBubble,
												onResizeBubble: handleResizeBubble,
												onSnapBubble: handleSnapBubble,
												onPackBubbles: handlePackBubbles,
												onOpenSpellPicker: (blkId) => setSpellPickerBlockId(blkId),
												onUpdateSpellBubble: handleUpdateSpellBubble,
												onDeleteSpell: handleDeleteSpell,
												onMoveSpellBubble: handleMoveSpellBubble,
												onResizeSpellBubble: handleResizeSpellBubble,
												onSnapSpellBubble: handleSnapSpellBubble,
												onBubbleResizeActiveChange: setBubbleResizeActive
											})
										})]
									}, block.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
									className: "shrink-0 mt-2 pt-1.5 border-t border-slate-300 flex items-center justify-between text-[9.5px] font-mono-tabular text-slate-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["MythosForge · ", activeSheet.name] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Page ",
										page.pageNumber,
										" of ",
										page.totalPages
									] })]
								})
							]
						}, page.pageNumber))
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-full overflow-x-auto pb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						"data-testid": "printable-sheet-canvas",
						className: "w-[816px] mx-auto bg-[#FDFBF7] text-slate-900 border border-slate-300 rounded-lg shadow-2xl overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-5 py-3.5 bg-slate-900 text-white border-b-4 border-[#D99A32] flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[10.5px] font-semibold uppercase tracking-widest text-[#E8B95C]",
									children: [
										SYSTEM_LABELS[activeSheet.system],
										" · ",
										activeClass,
										" · US Letter (8.5\" × 11\") Sheet Builder"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-bold tracking-tight truncate mt-0.5",
									children: activeSheet.name
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right text-[10.5px] font-mono-tabular text-slate-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									"4-Col Grid (",
									snapMode === "half" ? "½ Half-Snap" : "1× Full-Snap",
									") ·",
									" ",
									letterPages.length,
									" ",
									letterPages.length === 1 ? "Page" : "Pages"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Updated ", activeSheet.updatedAt] })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "no-print mb-3 px-3 py-2 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "leading-snug",
									children: [
										"2D Snap-and-Play Board: drag grip handles to place anywhere (sizes stay locked), drag corners to resize in",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: snapMode === "half" ? "½-cell" : "full-cell" }),
										" steps."
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										role: "group",
										"aria-label": "Grid snap precision",
										"data-testid": "snap-mode-toggle",
										className: "inline-flex items-center rounded-md border border-amber-300 bg-white p-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"data-testid": "snap-mode-half-btn",
											"aria-pressed": snapMode === "half",
											onClick: () => setSnapMode("half"),
											className: `min-h-[26px] inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${snapMode === "half" ? "bg-slate-900 text-[#E8B95C]" : "text-slate-600 hover:text-slate-900"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid2x2, { className: "w-3 h-3" }), "½ Half-Snap"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"data-testid": "snap-mode-full-btn",
											"aria-pressed": snapMode === "full",
											onClick: () => setSnapMode("full"),
											className: `min-h-[26px] inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${snapMode === "full" ? "bg-slate-900 text-[#E8B95C]" : "text-slate-600 hover:text-slate-900"}`,
											children: "1× Full-Snap"
										})]
									}), baseBlockLayout.hasGaps && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "pack-sheet-blocks-btn",
										onClick: handlePackSheetBlocks,
										className: "min-h-[28px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border border-[#D99A32] bg-[#D99A32] text-[#111014] text-[11px] font-semibold hover:bg-[#E8B95C] transition-colors whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-3 h-3" }), "Auto-Pack Blocks"]
									})]
								})]
							}), activeSheet.blocks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-2 border-dashed border-slate-300 rounded-xl p-10 text-center space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-slate-700",
									children: "Your printable sheet is empty. Add any block from the dock above or load a preset."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleApplyPreset("full"),
									className: "no-print min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), "Load All 13 Character Sheet Blocks"]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								ref: gridRef,
								"data-testid": "custom-sheet-blocks-grid",
								"data-snap-mode": snapMode,
								className: "relative grid grid-cols-8 auto-rows-[48px] gap-2",
								children: [
									Array.from({ length: Math.max(0, Math.ceil(liveTotalBlockRows / 8) - 1) }, (_, idx) => {
										const breakTopPx = (idx + 1) * 16 * 56 - GRID_GAP_PX / 2;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"aria-hidden": "true",
											"data-testid": "letter-page-break-guide",
											style: { top: `${breakTopPx}px` },
											className: "no-print pointer-events-none absolute left-0 right-0 z-30 flex items-center gap-2 -translate-y-1/2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 border-t-2 border-dashed border-amber-500/60" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "px-2 py-0.5 rounded bg-amber-100 border border-amber-400/70 text-[9.5px] font-mono-tabular font-bold text-amber-900 shadow-xs",
													children: [
														"Page ",
														idx + 1,
														" / Page ",
														idx + 2,
														" (8.5\" × 11\")"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 border-t-2 border-dashed border-amber-500/60" })
											]
										}, `page-break-${idx + 1}`);
									}),
									blockSnapDrag && (() => {
										const trackStep = snapMode === "half" ? 1 : 2;
										const maxRowTracks = Math.min(96, Math.max(blockGuideRows * 2, 16));
										const targetCStart = startToHalfTrack(blockSnapDrag.previewColStart);
										const targetCSpan = spanToHalfTracks(blockSnapDrag.colSpan);
										const targetRStart = startToHalfTrack(blockSnapDrag.previewRowStart);
										const targetRSpan = spanToHalfTracks(blockSnapDrag.rowSpan);
										const guideCells = [];
										for (let rt = 1; rt <= maxRowTracks; rt += trackStep) for (let ct = 1; ct <= 8; ct += trackStep) {
											const isActiveTarget = ct >= targetCStart && ct < targetCStart + targetCSpan && rt >= targetRStart && rt < targetRStart + targetRSpan;
											const isFullCellBoundary = ct % 2 === 1 && rt % 2 === 1;
											guideCells.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"aria-hidden": "true",
												"data-testid": "block-snap-guide-cell",
												"data-guide-active": isActiveTarget ? "true" : "false",
												className: `no-print pointer-events-none rounded transition-colors z-0 ${TRACK_COL_START_CLASSES[ct] ?? "col-start-1"} ${trackStep === 1 ? "col-span-1" : "col-span-2"} ${TRACK_ROW_START_CLASSES[rt] ?? "row-start-1"} ${trackStep === 1 ? "row-span-1" : "row-span-2"} ${isActiveTarget ? "border-2 border-dashed border-[#D99A32] bg-[#D99A32]/20" : isFullCellBoundary ? "border border-dashed border-slate-400/70 bg-slate-100/55" : "border border-dotted border-slate-300/65 bg-slate-50/40"}`
											}, `blk-guide-${rt}-${ct}`));
										}
										return guideCells;
									})(),
									activeSheet.blocks.map((block, index) => {
										const placement = liveBlockPlacements[block.id] ?? {
											id: block.id,
											colStart: 1,
											rowStart: index + 1,
											colSpan: block.colSpan,
											rowSpan: block.rowSpan
										};
										const isResizingThis = resizeState?.blockId === block.id;
										const isSnappingThis = blockSnapDrag?.blockId === block.id;
										const liveColSpan = isResizingThis ? resizeState.previewColSpan : placement.colSpan;
										const liveRowSpan = isResizingThis ? resizeState.previewRowSpan : placement.rowSpan;
										const liveColStart = clampColStartForSpan(placement.colStart, liveColSpan, 4, "half");
										const liveRowStart = Math.max(1, Math.min(48, placement.rowStart));
										const sizeLabel = formatWidgetSize(liveColSpan, liveRowSpan);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
											"data-testid": `sheet-block-${block.type}`,
											"data-block-id": block.id,
											"data-spell-level": block.type === "spell-level" ? String(block.spellLevel ?? 0) : void 0,
											"data-col-span": liveColSpan,
											"data-row-span": liveRowSpan,
											"data-block-slot": `${liveColStart},${liveRowStart}`,
											"data-widget-size": sizeLabel,
											className: `relative flex flex-col min-w-0 min-h-0 h-full bg-white border-2 rounded-lg overflow-hidden transition-shadow ${getBlockTrackClasses(liveColStart, liveColSpan, liveRowStart, liveRowSpan)} ${isSnappingThis ? "border-[#D99A32] ring-2 ring-[#D99A32]/50 shadow-2xl z-20" : isResizingThis ? "border-[#D99A32] ring-2 ring-[#D99A32]/35 shadow-lg z-20" : "border-slate-800/80 z-10"}`,
											children: [
												isSnappingThis && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													"data-testid": "block-snap-live-badge",
													className: "no-print pointer-events-none absolute top-9 right-2 z-30 px-2 py-0.5 rounded bg-[#D99A32] text-[#111014] font-mono-tabular text-[11px] font-bold shadow-md",
													children: [
														"Snap C",
														liveColStart,
														"·R",
														liveRowStart,
														" · ",
														sizeLabel
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "shrink-0 px-2 py-1 bg-slate-900 text-white border-b border-slate-800 flex items-center justify-between gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1 min-w-0 flex-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"data-testid": `block-drag-handle-${block.id}`,
															"aria-label": `Drag ${block.title} block to snap anywhere on sheet`,
															title: "Drag to snap this block into any half-grid or full-grid slot",
															onPointerDown: (e) => handleBlockSnapPointerDown(e, block, placement, baseBlockLayout.totalRows),
															onPointerMove: handleBlockSnapPointerMove,
															onPointerUp: handleBlockSnapPointerUp,
															onPointerCancel: handleBlockSnapPointerUp,
															className: "no-print touch-none cursor-grab active:cursor-grabbing w-6 h-6 -ml-0.5 inline-flex items-center justify-center rounded text-slate-300 hover:text-[#E8B95C] hover:bg-slate-800 shrink-0 focus:outline-none focus:ring-1 focus:ring-[#D99A32]",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripVertical, {
																"aria-hidden": "true",
																className: "w-3.5 h-3.5"
															})
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															"aria-label": `Block title for ${block.title}`,
															value: block.title,
															onChange: (e) => handleUpdateBlock(block.id, { title: e.target.value }),
															className: "w-full min-w-0 bg-transparent font-display text-xs font-semibold text-white focus:outline-none focus:ring-1 focus:ring-[#D99A32] rounded px-1 -ml-0.5"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "no-print flex items-center gap-0.5 shrink-0",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
																"aria-label": `Widget size for ${block.title}`,
																"data-testid": `size-select-${block.type}`,
																value: `${block.colSpan}x${block.rowSpan}`,
																onChange: (e) => {
																	const [c, r] = e.target.value.split("x").map((n) => Number.parseFloat(n));
																	handleSetBlockSize(block.id, c || 2, r || 2);
																},
																title: "Pick locked widget size (Columns × Rows, supports ½-snaps)",
																className: "h-6 px-1 rounded bg-[#2F2A37] border border-[#363140] text-[10.5px] font-mono-tabular font-semibold text-[#E8B95C] focus:outline-none focus:border-[#D99A32]",
																children: [WIDGET_SIZE_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																	value: `${preset.colSpan}x${preset.rowSpan}`,
																	children: preset.label
																}, preset.label)), !WIDGET_SIZE_PRESETS.some((p) => p.colSpan === block.colSpan && p.rowSpan === block.rowSpan) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																	value: `${block.colSpan}x${block.rowSpan}`,
																	children: formatWidgetSize(block.colSpan, block.rowSpan)
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"aria-label": `Move ${block.title} up`,
																disabled: index === 0,
																onClick: () => handleMoveBlock(index, index - 1),
																className: "w-6 h-6 inline-flex items-center justify-center rounded border border-slate-700 text-slate-200 hover:bg-slate-800 disabled:opacity-35",
																title: "Move block earlier",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "w-3 h-3" })
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"aria-label": `Move ${block.title} down`,
																disabled: index === activeSheet.blocks.length - 1,
																onClick: () => handleMoveBlock(index, index + 1),
																className: "w-6 h-6 inline-flex items-center justify-center rounded border border-slate-700 text-slate-200 hover:bg-slate-800 disabled:opacity-35",
																title: "Move block later",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "w-3 h-3" })
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"aria-label": `Remove ${block.title} block`,
																onClick: () => handleRemoveBlock(block.id),
																className: "w-6 h-6 inline-flex items-center justify-center rounded border border-slate-700 text-rose-300 hover:bg-rose-950/60",
																title: "Remove block",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3 h-3" })
															})
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex-1 min-h-0 overflow-y-auto p-2",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSheetBlockBody, {
														block,
														system: activeSheet.system,
														characterClass: activeClass,
														viewMode: "edit",
														snapMode,
														onUpdateBlock: handleUpdateBlock,
														onUpdateRow: handleUpdateRow,
														onAddRow: handleAddRow,
														onDeleteRow: handleDeleteRow,
														onMoveBubble: handleMoveBubble,
														onResizeBubble: handleResizeBubble,
														onSnapBubble: handleSnapBubble,
														onPackBubbles: handlePackBubbles,
														onOpenSpellPicker: (blkId) => setSpellPickerBlockId(blkId),
														onUpdateSpellBubble: handleUpdateSpellBubble,
														onDeleteSpell: handleDeleteSpell,
														onMoveSpellBubble: handleMoveSpellBubble,
														onResizeSpellBubble: handleResizeSpellBubble,
														onSnapSpellBubble: handleSnapSpellBubble,
														onBubbleResizeActiveChange: setBubbleResizeActive
													})
												}),
												isResizingThis && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													"data-testid": "resize-live-badge",
													className: "no-print pointer-events-none absolute bottom-8 right-2 px-2 py-0.5 rounded bg-[#D99A32] text-[#111014] font-mono-tabular text-xs font-bold shadow",
													children: sizeLabel
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"data-testid": `resize-handle-${block.type}`,
													"aria-label": `Drag corner to resize ${block.title} (${sizeLabel})`,
													title: "Drag corner to resize block (supports ½-snaps)",
													onPointerDown: (e) => handleResizePointerDown(e, block),
													onPointerMove: handleResizePointerMove,
													onPointerUp: handleResizePointerUp,
													onPointerCancel: handleResizePointerUp,
													className: "no-print touch-none cursor-nwse-resize absolute bottom-0 right-0 w-8 h-8 flex items-end justify-end p-1 text-slate-500 hover:text-[#D99A32] focus:outline-none",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														className: "w-3.5 h-3.5 border-r-[3px] border-b-[3px] border-current rounded-br-[3px] flex items-center justify-center",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-2.5 h-2.5 opacity-60 rotate-90" })
													})
												})
											]
										}, block.id);
									})
								]
							})]
						})]
					})
				})]
			}),
			activeSpellPickerBlock && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSheetSpellPickerModal, {
				system: activeSheet.system,
				characterClass: activeClass,
				spellLevel: activeSpellPickerBlock.spellLevel ?? 0,
				existingSpellNames: (activeSpellPickerBlock.spells ?? []).map((sp) => sp.name),
				onChangeClass: handleChangeClass,
				onAddSpell: (spell) => handleAddSpellToBlock(activeSpellPickerBlock.id, spell),
				onClose: () => setSpellPickerBlockId(null)
			})
		]
	});
};
export { CustomCharacterSheetBuilder };
