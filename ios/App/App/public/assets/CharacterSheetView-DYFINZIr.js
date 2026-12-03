import { C as rollWeaponDamage, D as maxProficiencyRank, E as getPf2eProgressionProfile, O as resolvePf2eRankAtLevel, S as rollDamageFormula, _ as evaluatePf2eDegreeOfSuccess, a as calculate5e2024CombatStats, at as X, b as getAbilityMod, c as calculateEffectiveSpeed, ct as require_react, d as calculatePf1eCombatStats, f as calculatePf2eCombatStats, g as calculateWeaponAttack, h as calculateSpellcastingStats, i as calculate5e2014CombatStats, it as rollUnbiasedDie, j as require_jsx_runtime, m as calculateSkillBonus, n as SYSTEM_LABELS, nt as cryptoRandomFloat, o as calculateArmorClass, p as calculateSaveBonus, r as SYSTEM_SHORT_LABELS, rt as rollCryptoD20, s as calculateAutomatedSpellCast, st as createLucideIcon, t as SYSTEM_ABILITY_LABELS, tt as cryptoIdSuffix, u as calculateInitiativeBonus, ut as __toESM, v as formatSigned, y as get5eProficiencyBonus } from "./rulesMath-BP-sNQAG.js";
import { a as Backpack, i as Heart, n as Minus, o as ArrowLeft, r as Lock, t as RotateCcw } from "./rotate-ccw-DqaAB1kZ.js";
import { $ as isCharacterSpellcaster, At as ALL_RACE_OPTIONS, Bt as RealmBannerBackdrop, Ct as ALL_CLASS_OPTIONS, G as computeEditionSkillPreview, Gt as Shield, Ht as Users, J as getEligibleFeatsForSlot, K as computeFeatAllocation, Q as groupSpellsByLevel, Rt as GildedCorners, Ut as Swords, W as ensureCompleteEditionSkills, X as getRaceAbilityModifierSummary, Y as getLevelGatedClassFeatures, Yt as Plus, Z as getVisibleBuilderTabs, _t as ALL_SPELLS_CATALOG, an as CircleCheck, at as ALL_FIGHTING_STYLES, cn as BookOpen, ct as CLASS_BY_ID, dt as PORTRAIT_OPTIONS, et as MULTICLASS_RULES, ft as RACE_BY_ID, gt as getLanguageCatalogForSystem, ht as SYSTEM_DESCRIPTIONS, it as ALL_FEAT_OPTIONS, kt as ORIGIN_FEATS_2024, l as fetchHomebrewOnceFromFirestore, lt as EQUIPMENT_BY_ID, mt as SUBCLASS_BY_ID, nn as FileText, nt as getClassProgressionFeatures, on as ChevronRight, ot as ALL_WEAPON_MASTERIES, pt as STARTING_GOLD_BY_CLASS, q as getEditionSkillCatalog, qt as Settings, rt as getHigherLevelFeatures, s as shouldYieldTouchSwipe, sn as ChevronDown, st as BACKGROUND_BY_ID, tn as Flame, tt as MULTICLASS_SKILL_OPTIONS, ut as EQUIPMENT_CATALOG, vt as ALL_SUBCLASS_OPTIONS, wt as ALL_BACKGROUND_OPTIONS, zt as MYTHOS_REALM_ART } from "./index-C-6JmyQP.js";
import { a as Maximize2, c as Check, i as Save, n as ZoomIn, o as ChevronUp, r as Sparkles, s as ChevronLeft, t as ZoomOut } from "./zoom-out-qhy31ATh.js";
import { t as Eye } from "./eye-C06wb8Nk.js";
import { t as Printer } from "./printer-Ws51WR7f.js";
import { n as Search, t as Trash2 } from "./trash-2-CuiQ1Vh_.js";
import { a as PF2E_VALUED_CONDITION_NAMES, c as authFetch, i as PF2E_QUICK_CONDITION_NAMES, n as OFFICIAL_RULEBOOKS, o as PF1E_CONDITIONS_CATALOG, r as PF2E_CONDITIONS_CATALOG, s as PF1E_QUICK_CONDITION_NAMES, t as SourcebookPdfModal } from "./SourcebookPdfModal-SU-CiH8J.js";
import { t as UserCheck } from "./user-check-B8QvRNTR.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Award = createLucideIcon("award", [["path", {
	d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
	key: "1yiouv"
}], ["circle", {
	cx: "12",
	cy: "8",
	r: "6",
	key: "1vp47v"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleAlert = createLucideIcon("circle-alert", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "8",
		y2: "12",
		key: "1pkeuh"
	}],
	["line", {
		x1: "12",
		x2: "12.01",
		y1: "16",
		y2: "16",
		key: "4dfq90"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleArrowUp = createLucideIcon("circle-arrow-up", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "m16 12-4-4-4 4",
		key: "177agl"
	}],
	["path", {
		d: "M12 16V8",
		key: "1sbj14"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Coins = createLucideIcon("coins", [
	["circle", {
		cx: "8",
		cy: "8",
		r: "6",
		key: "3yglwk"
	}],
	["path", {
		d: "M18.09 10.37A6 6 0 1 1 10.34 18",
		key: "t5s6rm"
	}],
	["path", {
		d: "M7 6h1v4",
		key: "1obek4"
	}],
	["path", {
		d: "m16.71 13.88.7.71-2.82 2.82",
		key: "1rbuyh"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Dices = createLucideIcon("dices", [
	["rect", {
		width: "12",
		height: "12",
		x: "2",
		y: "10",
		rx: "2",
		ry: "2",
		key: "6agr2n"
	}],
	["path", {
		d: "m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6",
		key: "1o487t"
	}],
	["path", {
		d: "M6 18h.01",
		key: "uhywen"
	}],
	["path", {
		d: "M10 14h.01",
		key: "ssrbsk"
	}],
	["path", {
		d: "M15 6h.01",
		key: "cblpky"
	}],
	["path", {
		d: "M18 9h.01",
		key: "2061c0"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Globe = createLucideIcon("globe", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
		key: "13o1zl"
	}],
	["path", {
		d: "M2 12h20",
		key: "9i4pu4"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Moon = createLucideIcon("moon", [["path", {
	d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
	key: "kfwtm"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Package = createLucideIcon("package", [
	["path", {
		d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
		key: "1a0edw"
	}],
	["path", {
		d: "M12 22V12",
		key: "d0xqtd"
	}],
	["polyline", {
		points: "3.29 7 12 12 20.71 7",
		key: "ousv84"
	}],
	["path", {
		d: "m7.5 4.27 9 5.15",
		key: "1c824w"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var PenLine = createLucideIcon("pen-line", [["path", {
	d: "M13 21h8",
	key: "1jsn5i"
}], ["path", {
	d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
	key: "1a8usu"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RefreshCw = createLucideIcon("refresh-cw", [
	["path", {
		d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
		key: "v9h5vc"
	}],
	["path", {
		d: "M21 3v5h-5",
		key: "1q7to0"
	}],
	["path", {
		d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
		key: "3uifl3"
	}],
	["path", {
		d: "M8 16H3v5",
		key: "1cv678"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var SlidersHorizontal = createLucideIcon("sliders-horizontal", [
	["path", {
		d: "M10 5H3",
		key: "1qgfaw"
	}],
	["path", {
		d: "M12 19H3",
		key: "yhmn1j"
	}],
	["path", {
		d: "M14 3v4",
		key: "1sua03"
	}],
	["path", {
		d: "M16 17v4",
		key: "1q0r14"
	}],
	["path", {
		d: "M21 12h-9",
		key: "1o4lsq"
	}],
	["path", {
		d: "M21 19h-5",
		key: "1rlt1p"
	}],
	["path", {
		d: "M21 5h-7",
		key: "1oszz2"
	}],
	["path", {
		d: "M8 10v4",
		key: "tgpxqk"
	}],
	["path", {
		d: "M8 12H3",
		key: "a7s4jb"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Star = createLucideIcon("star", [["path", {
	d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
	key: "r04s7s"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Sun = createLucideIcon("sun", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "4",
		key: "4exip2"
	}],
	["path", {
		d: "M12 2v2",
		key: "tus03m"
	}],
	["path", {
		d: "M12 20v2",
		key: "1lh1kg"
	}],
	["path", {
		d: "m4.93 4.93 1.41 1.41",
		key: "149t6j"
	}],
	["path", {
		d: "m17.66 17.66 1.41 1.41",
		key: "ptbguv"
	}],
	["path", {
		d: "M2 12h2",
		key: "1t8f8n"
	}],
	["path", {
		d: "M20 12h2",
		key: "1q8mjw"
	}],
	["path", {
		d: "m6.34 17.66-1.41 1.41",
		key: "1m8zz5"
	}],
	["path", {
		d: "m19.07 4.93-1.41 1.41",
		key: "1shlcs"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Zap = createLucideIcon("zap", [["path", {
	d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
	key: "1xq2db"
}]]);
// src/engine/inventoryManager.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function createInventoryId(prefix = "inv") {
	return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
/**
* Converts a catalog entry into an editable CharacterInventoryItem with full
* armor, shield, and weapon stats preserved so equipping/editing updates AC & Strikes.
*/
function catalogItemToInventoryItem(item, options) {
	const defaultEquipped = options?.equipped ?? (item.category === "weapon" || item.category === "armor" || item.category === "shield");
	return {
		id: options?.id ?? createInventoryId(item.id),
		name: item.name,
		category: item.category,
		costGp: item.costGp,
		quantity: Math.max(1, options?.quantity ?? 1),
		weightLb: item.weightLb ?? 1,
		equipped: defaultEquipped,
		summary: item.summary,
		source: options?.source ?? "catalog",
		armorStats: item.armorStats ? { ...item.armorStats } : void 0,
		shieldBonus: item.shieldBonus,
		weaponStats: item.weaponTemplate ? {
			ability: item.weaponTemplate.ability,
			damageDice: item.weaponTemplate.damageDice,
			damageType: item.weaponTemplate.damageType,
			magicBonus: item.weaponTemplate.magicBonus,
			isFinesse: item.weaponTemplate.isFinesse,
			isAgile: item.weaponTemplate.isAgile,
			isRanged: item.weaponTemplate.isRanged,
			mastery: item.weaponTemplate.mastery,
			critRange: item.weaponTemplate.critRange,
			critMult: item.weaponTemplate.critMult
		} : void 0
	};
}
/**
* Builds rich, fully editable starting package inventory items from a ClassOption.
* Separates Armor and Shield when the class kit grants both, so players can
* independently edit, unequip, or swap either piece in Character Creation or later.
*/
function buildStartingPackageInventory(cls) {
	const items = [];
	if (cls.armorSetup.category !== "unarmored" || cls.armorSetup.baseAc > 10 || cls.armorSetup.itemBonus > 0) {
		const cleanArmorName = cls.armorSetup.label.replace(/\s*\+\s*Shield/i, "").trim();
		items.push({
			id: `pkg-armor-${cls.id}`,
			name: cleanArmorName || cls.armorSetup.label,
			category: "armor",
			costGp: 0,
			quantity: 1,
			weightLb: cls.armorSetup.category === "heavy" ? 55 : cls.armorSetup.category === "medium" ? 25 : 10,
			equipped: true,
			summary: `Starting ${cls.armorSetup.category} armor (AC ${cls.armorSetup.baseAc}${cls.armorSetup.maxDex === 0 ? "" : cls.armorSetup.maxDex !== null ? ` + DEX max ${cls.armorSetup.maxDex}` : " + DEX"})`,
			source: "creation",
			armorStats: {
				baseAc: cls.armorSetup.baseAc,
				maxDex: cls.armorSetup.maxDex,
				itemBonus: cls.armorSetup.itemBonus,
				armorCategory: cls.armorSetup.category
			}
		});
	}
	if (cls.armorSetup.shieldBonus > 0) items.push({
		id: `pkg-shield-${cls.id}`,
		name: "Steel Shield",
		category: "shield",
		costGp: 10,
		quantity: 1,
		weightLb: 6,
		equipped: true,
		summary: `+${cls.armorSetup.shieldBonus} AC Shield (Starting class kit)`,
		source: "creation",
		shieldBonus: cls.armorSetup.shieldBonus
	});
	for (const w of cls.startingWeapons) items.push({
		id: `pkg-wpn-${w.id}`,
		name: w.name,
		category: "weapon",
		costGp: 0,
		quantity: 1,
		weightLb: w.isRanged ? 2 : 3,
		equipped: true,
		summary: `${w.damageDice} ${w.damageType}${w.mastery ? ` · ${w.mastery}` : ""}`,
		source: "creation",
		weaponStats: {
			ability: w.ability,
			damageDice: w.damageDice,
			damageType: w.damageType,
			magicBonus: w.magicBonus,
			isFinesse: w.isFinesse,
			isAgile: w.isAgile,
			isRanged: w.isRanged,
			mastery: w.mastery,
			critRange: w.critRange,
			critMult: w.critMult
		}
	});
	items.push({
		id: `pkg-pack-${cls.id}`,
		name: "Explorer's Pack",
		category: "gear",
		costGp: 10,
		quantity: 1,
		weightLb: 55,
		equipped: false,
		summary: "Backpack, bedroll, rations (10 days), torches, 50 ft rope.",
		source: "creation"
	});
	return items;
}
/**
* Guarantees any made character (including pre-seeded sheets without an explicit
* inventory array or with legacy items lacking structured combat stats) yields
* a complete, editable CharacterInventoryItem list reflecting their armor, shield,
* weapons, and gear.
*/
function ensureSheetInventory(char) {
	const existing = (char.inventory ?? []).map((item) => {
		if (item.category === "armor" && !item.armorStats) {
			const catMatch = EQUIPMENT_CATALOG.find((c) => c.category === "armor" && item.name.toLowerCase().includes(c.name.toLowerCase()));
			return {
				...item,
				armorStats: catMatch?.armorStats ? { ...catMatch.armorStats } : {
					baseAc: char.armor.baseAc,
					maxDex: char.armor.maxDex,
					itemBonus: char.armor.itemBonus,
					armorCategory: char.armor.category
				}
			};
		}
		if (item.category === "shield" && typeof item.shieldBonus !== "number") return {
			...item,
			shieldBonus: Math.max(1, char.armor.shieldBonus || 2)
		};
		if (item.category === "weapon" && !item.weaponStats) {
			const wMatch = char.weapons.find((w) => w.id === item.id || w.name.toLowerCase() === item.name.toLowerCase());
			const catMatch = EQUIPMENT_CATALOG.find((c) => c.category === "weapon" && c.name.toLowerCase() === item.name.toLowerCase());
			if (wMatch) return {
				...item,
				weaponStats: {
					ability: wMatch.ability,
					damageDice: wMatch.damageDice,
					damageType: wMatch.damageType,
					magicBonus: wMatch.magicBonus,
					isFinesse: wMatch.isFinesse,
					isAgile: wMatch.isAgile,
					isRanged: wMatch.isRanged,
					mastery: wMatch.mastery,
					critRange: wMatch.critRange,
					critMult: wMatch.critMult
				}
			};
			if (catMatch?.weaponTemplate) return {
				...item,
				weaponStats: {
					ability: catMatch.weaponTemplate.ability,
					damageDice: catMatch.weaponTemplate.damageDice,
					damageType: catMatch.weaponTemplate.damageType,
					magicBonus: catMatch.weaponTemplate.magicBonus,
					isFinesse: catMatch.weaponTemplate.isFinesse,
					isAgile: catMatch.weaponTemplate.isAgile,
					isRanged: catMatch.weaponTemplate.isRanged,
					mastery: catMatch.weaponTemplate.mastery,
					critRange: catMatch.weaponTemplate.critRange,
					critMult: catMatch.weaponTemplate.critMult
				}
			};
		}
		return { ...item };
	});
	if (existing.length > 0) {
		if (!existing.some((i) => i.category === "shield") && char.armor.shieldBonus > 0) existing.push({
			id: `seed-shield-${char.id}`,
			name: "Steel Shield",
			category: "shield",
			costGp: 10,
			quantity: 1,
			weightLb: 6,
			equipped: true,
			summary: `+${char.armor.shieldBonus} AC Shield`,
			source: "creation",
			shieldBonus: char.armor.shieldBonus
		});
		return existing;
	}
	const derived = [];
	if (char.armor.category !== "unarmored" || char.armor.baseAc > 10 || char.armor.itemBonus > 0) {
		const labelMap = {
			unarmored: "Traveler’s Clothes",
			light: "Light Armor",
			medium: "Medium Armor",
			heavy: "Heavy Armor"
		};
		const catGuess = EQUIPMENT_CATALOG.find((c) => c.category === "armor" && c.armorStats?.armorCategory === char.armor.category && c.armorStats?.baseAc === char.armor.baseAc);
		derived.push({
			id: `seed-armor-${char.id}`,
			name: catGuess?.name ?? labelMap[char.armor.category],
			category: "armor",
			costGp: catGuess?.costGp ?? 0,
			quantity: 1,
			weightLb: catGuess?.weightLb ?? 20,
			equipped: true,
			summary: catGuess?.summary ?? `AC ${char.armor.baseAc}${char.armor.maxDex === 0 ? "" : char.armor.maxDex !== null ? ` + DEX max ${char.armor.maxDex}` : " + DEX"}`,
			source: "creation",
			armorStats: {
				baseAc: char.armor.baseAc,
				maxDex: char.armor.maxDex,
				itemBonus: char.armor.itemBonus,
				armorCategory: char.armor.category
			}
		});
	}
	if (char.armor.shieldBonus > 0) derived.push({
		id: `seed-shield-${char.id}`,
		name: "Steel Shield",
		category: "shield",
		costGp: 10,
		quantity: 1,
		weightLb: 6,
		equipped: true,
		summary: `+${char.armor.shieldBonus} AC Shield`,
		source: "creation",
		shieldBonus: char.armor.shieldBonus
	});
	for (const w of char.weapons) derived.push({
		id: w.id,
		name: w.name,
		category: "weapon",
		costGp: 0,
		quantity: 1,
		weightLb: w.isRanged ? 2 : 3,
		equipped: true,
		summary: `${w.damageDice} ${w.damageType}${w.magicBonus ? ` (+${w.magicBonus})` : ""}`,
		source: "creation",
		weaponStats: {
			ability: w.ability,
			damageDice: w.damageDice,
			damageType: w.damageType,
			magicBonus: w.magicBonus,
			isFinesse: w.isFinesse,
			isAgile: w.isAgile,
			isRanged: w.isRanged,
			mastery: w.mastery,
			critRange: w.critRange,
			critMult: w.critMult
		}
	});
	derived.push({
		id: `seed-pack-${char.id}`,
		name: "Explorer's Pack",
		category: "gear",
		costGp: 10,
		quantity: 1,
		weightLb: 55,
		equipped: false,
		summary: "Backpack, bedroll, rations (10 days), torches, 50 ft rope.",
		source: "creation"
	});
	return derived;
}
/**
* Adds a catalog item to inventory.
* - Stackable gear increments quantity if an identical unedited gear item already exists.
* - Armor/Shield added as equipped automatically unequips any previous item of the same slot (D&D Beyond rule).
*/
function addCatalogItemToInventory(items, catalogItem, options) {
	if (catalogItem.category === "gear") {
		const existingIdx = items.findIndex((i) => i.category === "gear" && i.name.toLowerCase() === catalogItem.name.toLowerCase());
		if (existingIdx !== -1) return items.map((item, idx) => idx === existingIdx ? {
			...item,
			quantity: item.quantity + 1
		} : item);
	}
	const equipOnAdd = options?.equipOnAdd ?? (catalogItem.category === "weapon" || catalogItem.category === "armor" && !items.some((i) => i.category === "armor" && i.equipped) || catalogItem.category === "shield" && !items.some((i) => i.category === "shield" && i.equipped));
	const newItem = catalogItemToInventoryItem(catalogItem, {
		source: options?.source ?? "catalog",
		equipped: equipOnAdd
	});
	return [...items.map((item) => {
		if (equipOnAdd && catalogItem.category === "armor" && item.category === "armor") return {
			...item,
			equipped: false
		};
		if (equipOnAdd && catalogItem.category === "shield" && item.category === "shield") return {
			...item,
			equipped: false
		};
		return item;
	}), newItem];
}
function addCustomItemToInventory(items, payload) {
	const trimmedName = payload.name.trim();
	if (!trimmedName) return items;
	const equipped = payload.equipped ?? (payload.category === "weapon" || payload.category === "armor" && !items.some((i) => i.category === "armor" && i.equipped) || payload.category === "shield" && !items.some((i) => i.category === "shield" && i.equipped));
	const newItem = {
		id: createInventoryId("custom"),
		name: trimmedName,
		category: payload.category,
		costGp: Math.max(0, Number(payload.costGp) || 0),
		quantity: Math.max(1, Math.floor(Number(payload.quantity) || 1)),
		weightLb: Math.max(0, Number(payload.weightLb) || 0),
		equipped,
		summary: payload.summary?.trim() || "Custom item",
		source: "custom",
		armorStats: payload.category === "armor" ? payload.armorStats ?? {
			baseAc: 12,
			maxDex: null,
			itemBonus: 2,
			armorCategory: "light"
		} : void 0,
		shieldBonus: payload.category === "shield" ? Math.max(1, Number(payload.shieldBonus) || 2) : void 0,
		weaponStats: payload.category === "weapon" ? payload.weaponStats ?? {
			ability: "str",
			damageDice: "1d8",
			damageType: "slashing"
		} : void 0
	};
	return [...items.map((item) => {
		if (equipped && payload.category === "armor" && item.category === "armor") return {
			...item,
			equipped: false
		};
		if (equipped && payload.category === "shield" && item.category === "shield") return {
			...item,
			equipped: false
		};
		return item;
	}), newItem];
}
function updateInventoryItem(items, itemId, patch) {
	const target = items.find((i) => i.id === itemId);
	if (!target) return items;
	const nextCategory = patch.category ?? target.category;
	const nextEquipped = patch.equipped ?? target.equipped;
	return items.map((item) => {
		if (item.id === itemId) return {
			...item,
			...patch,
			name: patch.name !== void 0 ? patch.name.trim() || item.name : item.name,
			costGp: patch.costGp !== void 0 ? Math.max(0, Number(patch.costGp) || 0) : item.costGp,
			quantity: patch.quantity !== void 0 ? Math.max(1, Math.floor(Number(patch.quantity) || 1)) : item.quantity,
			weightLb: patch.weightLb !== void 0 ? Math.max(0, Number(patch.weightLb) || 0) : item.weightLb
		};
		if (nextEquipped && nextCategory === "armor" && item.category === "armor") return {
			...item,
			equipped: false
		};
		if (nextEquipped && nextCategory === "shield" && item.category === "shield") return {
			...item,
			equipped: false
		};
		return item;
	});
}
function removeInventoryItem(items, itemId) {
	return items.filter((item) => item.id !== itemId);
}
function adjustInventoryQuantity(items, itemId, delta) {
	return items.flatMap((item) => {
		if (item.id !== itemId) return [item];
		const nextQty = item.quantity + delta;
		if (nextQty <= 0) return [];
		return [{
			...item,
			quantity: nextQty
		}];
	});
}
function toggleEquipInventoryItem(items, itemId) {
	const target = items.find((i) => i.id === itemId);
	if (!target) return items;
	const nextEquipped = !target.equipped;
	return items.map((item) => {
		if (item.id === itemId) return {
			...item,
			equipped: nextEquipped
		};
		if (nextEquipped && target.category === "armor" && item.category === "armor") return {
			...item,
			equipped: false
		};
		if (nextEquipped && target.category === "shield" && item.category === "shield") return {
			...item,
			equipped: false
		};
		return item;
	});
}
function computeTotalWeightLb(items) {
	const raw = items.reduce((sum, item) => sum + (item.weightLb ?? 0) * Math.max(1, item.quantity), 0);
	return Math.round(raw * 10) / 10;
}
/**
* Derives live ArmorSetup, Armor Label, and WeaponEntry[] from an editable
* inventory list according to the character's game system.
*/
function deriveCombatLoadoutFromInventory(params) {
	const { inventory, system, defaultArmorProficiency, defaultWeaponProficiency, previousShieldRaised = false } = params;
	const equippedArmor = inventory.find((item) => item.category === "armor" && item.equipped);
	const equippedShield = inventory.find((item) => item.category === "shield" && item.equipped);
	const shieldBonus = equippedShield ? Math.max(1, equippedShield.shieldBonus ?? 2) : 0;
	let armor;
	let armorLabel;
	if (equippedArmor?.armorStats) {
		armor = {
			baseAc: system === "pf2e" ? 10 : equippedArmor.armorStats.baseAc,
			maxDex: equippedArmor.armorStats.maxDex,
			shieldBonus,
			shieldRaised: shieldBonus > 0 ? previousShieldRaised : false,
			itemBonus: system === "pf2e" ? equippedArmor.armorStats.itemBonus : 0,
			armorProficiency: defaultArmorProficiency,
			category: equippedArmor.armorStats.armorCategory
		};
		armorLabel = `${equippedArmor.name}${equippedShield ? ` + ${equippedShield.name}` : ""}`;
	} else {
		armor = {
			baseAc: 10,
			maxDex: system === "pf2e" ? 5 : null,
			shieldBonus,
			shieldRaised: shieldBonus > 0 ? previousShieldRaised : false,
			itemBonus: 0,
			armorProficiency: defaultArmorProficiency,
			category: "unarmored"
		};
		armorLabel = equippedShield ? `Unarmored + ${equippedShield.name}` : "Unarmored";
	}
	const equippedWeaponItems = inventory.filter((item) => item.category === "weapon" && item.equipped);
	const weapons = equippedWeaponItems.length > 0 ? equippedWeaponItems.map((item) => {
		const stats = item.weaponStats ?? {
			ability: "str",
			damageDice: "1d6",
			damageType: "bludgeoning"
		};
		return {
			id: item.id,
			name: item.name,
			ability: stats.ability,
			damageDice: stats.damageDice,
			damageType: stats.damageType,
			magicBonus: stats.magicBonus,
			isFinesse: stats.isFinesse,
			isAgile: stats.isAgile,
			isRanged: stats.isRanged,
			mastery: system === "5e-2024" ? stats.mastery : void 0,
			critRange: system === "pf1e" ? stats.critRange ?? "20" : void 0,
			critMult: system === "pf1e" ? stats.critMult ?? 2 : void 0,
			proficiencyRank: defaultWeaponProficiency
		};
	}) : [{
		id: "w-unarmed",
		name: "Unarmed Strike",
		ability: "str",
		damageDice: "1d4",
		damageType: "bludgeoning",
		proficiencyRank: defaultWeaponProficiency
	}];
	return {
		armor,
		armorLabel,
		weapons
	};
}
/**
* Updates a made CharacterSheet's inventory, gold, equipped armor, and Weapons & Strikes
* in a single atomic pure operation (persisted via PUT /api/characters/:id).
*/
function syncCharacterSheetFromInventory(char, nextInventory, nextGoldPieces) {
	const defaultWeaponProficiency = char.weapons[0]?.proficiencyRank ?? "trained";
	const { armor, weapons } = deriveCombatLoadoutFromInventory({
		inventory: nextInventory,
		system: char.system,
		defaultArmorProficiency: char.armor.armorProficiency,
		defaultWeaponProficiency,
		previousShieldRaised: char.armor.shieldRaised
	});
	return {
		...char,
		inventory: nextInventory,
		goldPieces: typeof nextGoldPieces === "number" ? Math.max(0, Math.round(nextGoldPieces)) : char.goldPieces ?? 0,
		armor,
		weapons,
		builderConfig: char.builderConfig ? {
			...char.builderConfig,
			customInventory: nextInventory
		} : void 0
	};
}
// src/engine/spellSlotTables.ts
var FULL_CASTER_5E_TABLE = {
	1: [2],
	2: [3],
	3: [4, 2],
	4: [4, 3],
	5: [
		4,
		3,
		2
	],
	6: [
		4,
		3,
		3
	],
	7: [
		4,
		3,
		3,
		1
	],
	8: [
		4,
		3,
		3,
		2
	],
	9: [
		4,
		3,
		3,
		3,
		1
	],
	10: [
		4,
		3,
		3,
		3,
		2
	],
	11: [
		4,
		3,
		3,
		3,
		2,
		1
	],
	12: [
		4,
		3,
		3,
		3,
		2,
		1
	],
	13: [
		4,
		3,
		3,
		3,
		2,
		1,
		1
	],
	14: [
		4,
		3,
		3,
		3,
		2,
		1,
		1
	],
	15: [
		4,
		3,
		3,
		3,
		2,
		1,
		1,
		1
	],
	16: [
		4,
		3,
		3,
		3,
		2,
		1,
		1,
		1
	],
	17: [
		4,
		3,
		3,
		3,
		2,
		1,
		1,
		1,
		1
	],
	18: [
		4,
		3,
		3,
		3,
		3,
		1,
		1,
		1,
		1
	],
	19: [
		4,
		3,
		3,
		3,
		3,
		2,
		1,
		1,
		1
	],
	20: [
		4,
		3,
		3,
		3,
		3,
		2,
		2,
		1,
		1
	]
};
var WARLOCK_PACT_TABLE = {
	1: [1, 1],
	2: [1, 2],
	3: [2, 2],
	4: [2, 2],
	5: [3, 2],
	6: [3, 2],
	7: [4, 2],
	8: [4, 2],
	9: [5, 2],
	10: [5, 2],
	11: [5, 3],
	12: [5, 3],
	13: [5, 3],
	14: [5, 3],
	15: [5, 3],
	16: [5, 3],
	17: [5, 4],
	18: [5, 4],
	19: [5, 4],
	20: [5, 4]
};
var PF1E_FULL_CASTER_TABLE = {
	1: [1],
	2: [2],
	3: [2, 1],
	4: [3, 2],
	5: [
		3,
		2,
		1
	],
	6: [
		3,
		3,
		2
	],
	7: [
		4,
		3,
		2,
		1
	],
	8: [
		4,
		3,
		3,
		2
	],
	9: [
		4,
		4,
		3,
		2,
		1
	],
	10: [
		4,
		4,
		3,
		3,
		2
	],
	11: [
		4,
		4,
		4,
		3,
		2,
		1
	],
	12: [
		4,
		4,
		4,
		3,
		3,
		2
	],
	13: [
		4,
		4,
		4,
		4,
		3,
		2,
		1
	],
	14: [
		4,
		4,
		4,
		4,
		3,
		3,
		2
	],
	15: [
		4,
		4,
		4,
		4,
		4,
		3,
		2,
		1
	],
	16: [
		4,
		4,
		4,
		4,
		4,
		3,
		3,
		2
	],
	17: [
		4,
		4,
		4,
		4,
		4,
		4,
		3,
		2,
		1
	],
	18: [
		4,
		4,
		4,
		4,
		4,
		4,
		3,
		3,
		2
	],
	19: [
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		3,
		3
	],
	20: [
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4
	]
};
var PF1E_SIX_LEVEL_CASTER_TABLE = {
	1: [1],
	2: [2],
	3: [3],
	4: [3, 1],
	5: [4, 2],
	6: [4, 3],
	7: [
		4,
		3,
		1
	],
	8: [
		4,
		4,
		2
	],
	9: [
		5,
		4,
		3
	],
	10: [
		5,
		4,
		3,
		1
	],
	11: [
		5,
		4,
		4,
		2
	],
	12: [
		5,
		5,
		4,
		3
	],
	13: [
		5,
		5,
		4,
		3,
		1
	],
	14: [
		5,
		5,
		4,
		4,
		2
	],
	15: [
		5,
		5,
		5,
		4,
		3
	],
	16: [
		5,
		5,
		5,
		4,
		3,
		1
	],
	17: [
		5,
		5,
		5,
		4,
		4,
		2
	],
	18: [
		5,
		5,
		5,
		5,
		4,
		3
	],
	19: [
		5,
		5,
		5,
		5,
		5,
		4
	],
	20: [
		5,
		5,
		5,
		5,
		5,
		5
	]
};
var PF1E_FOUR_LEVEL_CASTER_TABLE = {
	1: [],
	2: [],
	3: [],
	4: [1],
	5: [1],
	6: [1],
	7: [1, 1],
	8: [1, 1],
	9: [2, 1],
	10: [
		2,
		1,
		1
	],
	11: [
		2,
		1,
		1
	],
	12: [
		2,
		2,
		1
	],
	13: [
		3,
		2,
		1,
		1
	],
	14: [
		3,
		2,
		1,
		1
	],
	15: [
		3,
		2,
		2,
		1
	],
	16: [
		3,
		3,
		2,
		1
	],
	17: [
		4,
		3,
		2,
		1
	],
	18: [
		4,
		3,
		2,
		2
	],
	19: [
		4,
		3,
		3,
		2
	],
	20: [
		4,
		4,
		3,
		3
	]
};
var PF2E_FULL_CASTER_TABLE = {
	1: [2],
	2: [3],
	3: [3, 2],
	4: [3, 3],
	5: [
		3,
		3,
		2
	],
	6: [
		3,
		3,
		3
	],
	7: [
		3,
		3,
		3,
		2
	],
	8: [
		3,
		3,
		3,
		3
	],
	9: [
		3,
		3,
		3,
		3,
		2
	],
	10: [
		3,
		3,
		3,
		3,
		3
	],
	11: [
		3,
		3,
		3,
		3,
		3,
		2
	],
	12: [
		3,
		3,
		3,
		3,
		3,
		3
	],
	13: [
		3,
		3,
		3,
		3,
		3,
		3,
		2
	],
	14: [
		3,
		3,
		3,
		3,
		3,
		3,
		3
	],
	15: [
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		2
	],
	16: [
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3
	],
	17: [
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		2
	],
	18: [
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3
	],
	19: [
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		1
	],
	20: [
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		1
	]
};
var PF2E_FOUR_SLOT_CASTER_TABLE = {
	1: [3],
	2: [4],
	3: [4, 3],
	4: [4, 4],
	5: [
		4,
		4,
		3
	],
	6: [
		4,
		4,
		4
	],
	7: [
		4,
		4,
		4,
		3
	],
	8: [
		4,
		4,
		4,
		4
	],
	9: [
		4,
		4,
		4,
		4,
		3
	],
	10: [
		4,
		4,
		4,
		4,
		4
	],
	11: [
		4,
		4,
		4,
		4,
		4,
		3
	],
	12: [
		4,
		4,
		4,
		4,
		4,
		4
	],
	13: [
		4,
		4,
		4,
		4,
		4,
		4,
		3
	],
	14: [
		4,
		4,
		4,
		4,
		4,
		4,
		4
	],
	15: [
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		3
	],
	16: [
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4
	],
	17: [
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		3
	],
	18: [
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4
	],
	19: [
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		1
	],
	20: [
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		1
	]
};
var PF2E_PSYCHIC_CASTER_TABLE = {
	1: [1],
	2: [2],
	3: [2, 1],
	4: [2, 2],
	5: [
		2,
		2,
		1
	],
	6: [
		2,
		2,
		2
	],
	7: [
		2,
		2,
		2,
		1
	],
	8: [
		2,
		2,
		2,
		2
	],
	9: [
		2,
		2,
		2,
		2,
		1
	],
	10: [
		2,
		2,
		2,
		2,
		2
	],
	11: [
		2,
		2,
		2,
		2,
		2,
		1
	],
	12: [
		2,
		2,
		2,
		2,
		2,
		2
	],
	13: [
		2,
		2,
		2,
		2,
		2,
		2,
		1
	],
	14: [
		2,
		2,
		2,
		2,
		2,
		2,
		2
	],
	15: [
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		1
	],
	16: [
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2
	],
	17: [
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		1
	],
	18: [
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2
	],
	19: [
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		1
	],
	20: [
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		1
	]
};
function getPf2eBoundedSlots(level) {
	const map = /* @__PURE__ */ new Map();
	const lvl = Math.max(1, Math.min(20, level));
	if (lvl === 1) map.set(1, 1);
	else if (lvl === 2) map.set(1, 2);
	else if (lvl === 3) {
		map.set(1, 2);
		map.set(2, 1);
	} else if (lvl === 4) {
		map.set(1, 2);
		map.set(2, 2);
	} else {
		const highestRank = Math.min(9, Math.ceil(lvl / 2));
		map.set(highestRank - 1, 2);
		map.set(highestRank, 2);
	}
	return map;
}
var THIRD_CASTER_SUBCLASS_PATTERNS = ["eldritch knight", "arcane trickster"];
function isThirdCasterSubclassName(subclassName) {
	if (!subclassName) return false;
	const lower = subclassName.toLowerCase();
	return THIRD_CASTER_SUBCLASS_PATTERNS.some((p) => lower.includes(p));
}
function mergeSlotMap(target, counts) {
	counts.forEach((count, idx) => {
		if (count > 0) {
			const spellLevel = idx + 1;
			target.set(spellLevel, (target.get(spellLevel) ?? 0) + count);
		}
	});
}
/**
* Authoritative edition-aware spell slot calculator shared by Character Builder
* and Level-Up Engine across all 4 editions (Levels 1–20).
*/
function computeEditionSpellSlots(system, classLevels, existingSlots = []) {
	const slotTotals = /* @__PURE__ */ new Map();
	if (system === "5e-2014" || system === "5e-2024") {
		let effectiveStandardCasterLevel = 0;
		let warlockLevel = 0;
		const isMulticlassStandardCaster = classLevels.filter((cl) => {
			const clsOpt = CLASS_BY_ID.get(cl.classId);
			if (!clsOpt || cl.classId.endsWith("-warlock")) return false;
			const clampedLvl = Math.max(0, Math.min(20, cl.level));
			if (clsOpt.isFullCaster && clampedLvl >= 1) return true;
			if (clsOpt.isHalfCaster && clampedLvl >= (clsOpt.spellUnlockLevel ?? 1)) return true;
			if (isThirdCasterSubclassName(cl.subclassName) && clampedLvl >= 3) return true;
			return false;
		}).length > 1;
		for (const cl of classLevels) {
			const clsOpt = CLASS_BY_ID.get(cl.classId);
			if (!clsOpt) continue;
			const clampedLvl = Math.max(0, Math.min(20, cl.level));
			if (cl.classId.endsWith("-warlock")) warlockLevel += clampedLvl;
			else if (clsOpt.isFullCaster) effectiveStandardCasterLevel += clampedLvl;
			else if (clsOpt.isHalfCaster) {
				if (clampedLvl >= (clsOpt.spellUnlockLevel ?? 1)) {
					const roundsUp = !isMulticlassStandardCaster || system === "5e-2024" || cl.classId === "5e14-artificer";
					effectiveStandardCasterLevel += roundsUp ? Math.ceil(clampedLvl / 2) : Math.floor(clampedLvl / 2);
				}
			} else if (isThirdCasterSubclassName(cl.subclassName) && clampedLvl >= 3) effectiveStandardCasterLevel += isMulticlassStandardCaster ? Math.floor(clampedLvl / 3) : Math.ceil(clampedLvl / 3);
		}
		if (effectiveStandardCasterLevel > 0) mergeSlotMap(slotTotals, FULL_CASTER_5E_TABLE[Math.max(1, Math.min(20, effectiveStandardCasterLevel))] ?? [2]);
		if (warlockLevel > 0) {
			const [pactLvl, pactCount] = WARLOCK_PACT_TABLE[Math.max(1, Math.min(20, warlockLevel))] ?? [1, 1];
			slotTotals.set(pactLvl, (slotTotals.get(pactLvl) ?? 0) + pactCount);
		}
	} else if (system === "pf1e") for (const cl of classLevels) {
		const clsOpt = CLASS_BY_ID.get(cl.classId);
		if (!clsOpt) continue;
		const clampedLvl = Math.max(1, Math.min(20, cl.level));
		if (clsOpt.isFullCaster) mergeSlotMap(slotTotals, PF1E_FULL_CASTER_TABLE[clampedLvl] ?? [1]);
		else if (clsOpt.isHalfCaster) {
			if ((clsOpt.spellUnlockLevel ?? 1) >= 4) mergeSlotMap(slotTotals, PF1E_FOUR_LEVEL_CASTER_TABLE[clampedLvl] ?? []);
			else mergeSlotMap(slotTotals, PF1E_SIX_LEVEL_CASTER_TABLE[clampedLvl] ?? [1]);
		}
	}
	else if (system === "pf2e") for (const cl of classLevels) {
		if (!CLASS_BY_ID.get(cl.classId)) continue;
		const clampedLvl = Math.max(1, Math.min(20, cl.level));
		const profile = getPf2eProgressionProfile(cl.classId);
		if (profile.spellcastingMode === "full-4") mergeSlotMap(slotTotals, PF2E_FOUR_SLOT_CASTER_TABLE[clampedLvl] ?? [3]);
		else if (profile.spellcastingMode === "psychic-2") mergeSlotMap(slotTotals, PF2E_PSYCHIC_CASTER_TABLE[clampedLvl] ?? [1]);
		else if (profile.spellcastingMode === "full-3") mergeSlotMap(slotTotals, PF2E_FULL_CASTER_TABLE[clampedLvl] ?? [2]);
		else if (profile.spellcastingMode === "bounded") {
			const bounded = getPf2eBoundedSlots(clampedLvl);
			for (const [rank, count] of bounded.entries()) slotTotals.set(rank, (slotTotals.get(rank) ?? 0) + count);
		}
	}
	return Array.from(slotTotals.entries()).sort((a, b) => a[0] - b[0]).map(([level, max]) => {
		const prev = existingSlots.find((s) => s.level === level);
		return {
			level,
			max,
			used: prev ? Math.min(max, prev.used) : 0
		};
	});
}
// src/engine/characterBuilder.ts
var STANDARD_ARRAY = [
	15,
	14,
	13,
	12,
	10,
	8
];
var ABILITY_ORDER$1 = [
	"str",
	"dex",
	"con",
	"int",
	"wis",
	"cha"
];
var PORTRAIT_BY_SYSTEM = {
	"5e-2014": "/images/portrait_wizard_5e_1794526317942.jpg",
	"5e-2024": "/images/portrait_paladin_55e_1794526319610.jpg",
	pf1e: "/images/portrait_magus_pf1e_1794526318900.jpg",
	pf2e: "/images/portrait_cleric_pf2e_1794526319422.jpg"
};
var DEFAULT_PREFERENCES = {
	hpMode: "fixed",
	advancement: "milestone",
	encumbrance: "standard",
	allowHomebrew: true
};
function rollD6(rng) {
	return rng ? rollUnbiasedDie(6, rng) : rollUnbiasedDie(6);
}
function rollDie(sides, rng) {
	return rng ? rollUnbiasedDie(sides, rng) : rollUnbiasedDie(sides);
}
function rollStartingGold(classId, rng) {
	const cfg = STARTING_GOLD_BY_CLASS[classId];
	if (!cfg || cfg.diceCount <= 0) return cfg?.defaultGp ?? 100;
	let total = 0;
	const dieSize = classId.startsWith("pf1e") ? 6 : 4;
	for (let i = 0; i < cfg.diceCount; i++) total += rollDie(dieSize, rng);
	return total * cfg.multiplier;
}
/**
* Rolls 4d6, re-rolls any 1s until all dice are >= 2, and drops the lowest die.
*/
function roll4d6RerollOnesDropLowest(rng = cryptoRandomFloat, id = `roll-${cryptoIdSuffix(5)}`) {
	const initialDice = [];
	const finalDice = [];
	const rerolledIndices = [];
	for (let i = 0; i < 4; i++) {
		const first = rollD6(rng);
		initialDice.push(first);
		let current = first;
		if (current === 1) {
			rerolledIndices.push(i);
			let guard = 0;
			while (current === 1 && guard < 20) {
				current = rollD6(rng);
				guard++;
			}
			if (current === 1) current = 2;
		}
		finalDice.push(current);
	}
	let droppedIndex = 0;
	let minVal = finalDice[0];
	for (let i = 1; i < finalDice.length; i++) if (finalDice[i] < minVal) {
		minVal = finalDice[i];
		droppedIndex = i;
	}
	const total = finalDice.reduce((sum, val, idx) => idx === droppedIndex ? sum : sum + val, 0);
	return {
		id,
		initialDice,
		finalDice,
		rerolledIndices,
		droppedIndex,
		total
	};
}
function rollAbilityPool(rng = cryptoRandomFloat) {
	return Array.from({ length: 6 }, (_, i) => roll4d6RerollOnesDropLowest(rng, `set-${i + 1}`));
}
var POINT_BUY_5E = {
	8: 0,
	9: 1,
	10: 2,
	11: 3,
	12: 4,
	13: 5,
	14: 7,
	15: 9
};
var POINT_BUY_PF1E = {
	7: -4,
	8: -2,
	9: -1,
	10: 0,
	11: 1,
	12: 2,
	13: 3,
	14: 5,
	15: 7,
	16: 10,
	17: 13,
	18: 17
};
function getPointBuyBudget(system) {
	if (system === "pf1e") return {
		budget: 20,
		min: 7,
		max: 18
	};
	return {
		budget: 27,
		min: 8,
		max: 15
	};
}
function getPointBuyCost(score, system) {
	if (system === "pf1e") return POINT_BUY_PF1E[score] ?? 0;
	return POINT_BUY_5E[score] ?? 0;
}
function getTotalPointBuySpent(scores, system) {
	return ABILITY_ORDER$1.reduce((sum, k) => sum + getPointBuyCost(scores[k], system), 0);
}
function computeEditionAbilityBonuses(draft) {
	const bonuses = {
		str: 0,
		dex: 0,
		con: 0,
		int: 0,
		wis: 0,
		cha: 0
	};
	const raceMatch = RACE_BY_ID.get(draft.raceId);
	const race = raceMatch && raceMatch.system === draft.system ? raceMatch : void 0;
	const bgMatch = BACKGROUND_BY_ID.get(draft.backgroundId);
	const bg = bgMatch && bgMatch.system === draft.system ? bgMatch : void 0;
	const clsMatch = CLASS_BY_ID.get(draft.classId);
	const cls = clsMatch && clsMatch.system === draft.system ? clsMatch : void 0;
	if (draft.system === "5e-2014") {
		if (race) {
			if (race.id === "5e14-custom-lineage" && draft.humanBonusAbility) bonuses[draft.humanBonusAbility] += 2;
			else if (race.id === "5e14-variant-human" && draft.bgPrimaryAbility && draft.bgSecondaryAbility && draft.bgPrimaryAbility !== draft.bgSecondaryAbility) {
				bonuses[draft.bgPrimaryAbility] += 1;
				bonuses[draft.bgSecondaryAbility] += 1;
			} else for (const k of ABILITY_ORDER$1) bonuses[k] += race.abilityBonuses[k] ?? 0;
		}
	} else if (draft.system === "5e-2024") {
		const allowed = bg?.abilityOptions.length ? bg.abilityOptions : ABILITY_ORDER$1;
		const primary = draft.bgPrimaryAbility && allowed.includes(draft.bgPrimaryAbility) ? draft.bgPrimaryAbility : allowed[0] ?? cls?.keyAbility ?? "str";
		const secondary = draft.bgSecondaryAbility && draft.bgSecondaryAbility !== primary && allowed.includes(draft.bgSecondaryAbility) ? draft.bgSecondaryAbility : allowed.find((a) => a !== primary) ?? "con";
		if (draft.bgAbilitySpread === "1-1-1") {
			if (allowed.length === 3) for (const ab of allowed) bonuses[ab] += 1;
			else {
				const tertiary = draft.bgTertiaryAbility && draft.bgTertiaryAbility !== primary && draft.bgTertiaryAbility !== secondary && allowed.includes(draft.bgTertiaryAbility) ? draft.bgTertiaryAbility : allowed.find((a) => a !== primary && a !== secondary) ?? "wis";
				bonuses[primary] += 1;
				bonuses[secondary] += 1;
				bonuses[tertiary] += 1;
			}
		} else {
			bonuses[primary] += 2;
			bonuses[secondary] += 1;
		}
	} else if (draft.system === "pf1e") {
		if (race?.flexibleAbilityBonus || race?.id === "pf1e-human" || race?.id === "pf1e-half-orc") {
			const target = draft.humanBonusAbility ?? cls?.keyAbility ?? "str";
			bonuses[target] += 2;
		} else if (race) for (const k of ABILITY_ORDER$1) bonuses[k] += race.abilityBonuses[k] ?? 0;
	} else if (draft.system === "pf2e") {
		if (race) for (const k of ABILITY_ORDER$1) bonuses[k] += race.abilityBonuses[k] ?? 0;
		if (bg && bg.abilityOptions.length > 0) {
			const bgBoost = bg.abilityOptions[0];
			bonuses[bgBoost] += 2;
		}
		if (cls) bonuses[cls.keyAbility] += 2;
	}
	return bonuses;
}
/**
* Computes the exact Level-1 selectable class skill cap (and Expertise cap)
* according to the character's edition, class, background, and Intelligence.
*/
function computeLevel1SkillCap(params) {
	const clsCandidate = CLASS_BY_ID.get(params.classId);
	const cls = (clsCandidate && clsCandidate.system === params.system ? clsCandidate : void 0) ?? ALL_CLASS_OPTIONS.find((c) => c.system === params.system);
	const bgCandidate = params.backgroundId ? BACKGROUND_BY_ID.get(params.backgroundId) : void 0;
	const bg = bgCandidate && bgCandidate.system === params.system ? bgCandidate : void 0;
	const backgroundSkillIds = Array.from(new Set(bg?.trainedSkills ?? []));
	const autoClassSkillIds = Array.from(new Set(cls.autoTrainedSkillIds ?? []));
	const lockedSkillIds = Array.from(/* @__PURE__ */ new Set([...backgroundSkillIds, ...autoClassSkillIds]));
	const intMod = getAbilityMod(params.intScore);
	const classBasePicks = cls.skillChoicesCount ?? 2;
	const maxExpertise = cls.expertiseCount ?? 0;
	const effectiveOriginFeat = bg?.originFeat === "Choose Any Origin Feat" ? params.customOriginFeat || "Alert" : bg?.originFeat;
	if (params.system === "pf1e") {
		const raceCandidate = params.raceId ? RACE_BY_ID.get(params.raceId) : void 0;
		const humanSkilled = (raceCandidate && raceCandidate.system === "pf1e" ? raceCandidate : void 0)?.extraSkillPerLevel || params.raceId === "pf1e-human" ? 1 : 0;
		const fcbSkill = params.favoredClassBonus === "skill" ? 1 : 0;
		const raceOrFcbBonusPicks = humanSkilled + fcbSkill;
		const baseWithInt = Math.max(1, classBasePicks + intMod);
		const intBonusPicks = baseWithInt - classBasePicks;
		const maxClassSkillPicks = baseWithInt + raceOrFcbBonusPicks;
		const parts = [`${classBasePicks} base`, `${intMod >= 0 ? "+" : "-"} ${Math.abs(intMod)} INT`];
		if (humanSkilled) parts.push("+ 1 Human");
		if (fcbSkill) parts.push("+ 1 FCB");
		return {
			maxClassSkillPicks,
			maxExpertise: 0,
			lockedSkillIds,
			backgroundSkillIds,
			autoClassSkillIds,
			classBasePicks,
			intBonusPicks,
			raceOrFcbBonusPicks,
			featBonusPicks: 0,
			formulaLabel: `PF1e Level-1 Ranks: ${parts.join(" ")} = ${maxClassSkillPicks} (min 1)`
		};
	}
	if (params.system === "pf2e") {
		const intBonusPicks = Math.max(0, intMod);
		const maxClassSkillPicks = classBasePicks + intBonusPicks;
		return {
			maxClassSkillPicks,
			maxExpertise: 0,
			lockedSkillIds,
			backgroundSkillIds,
			autoClassSkillIds,
			classBasePicks,
			intBonusPicks,
			raceOrFcbBonusPicks: 0,
			featBonusPicks: 0,
			formulaLabel: `PF2e Level-1 Trained: ${classBasePicks} class + ${intBonusPicks} INT (${intMod >= 0 ? `+${intMod}` : intMod}) = ${maxClassSkillPicks}`
		};
	}
	const featBonusPicks = effectiveOriginFeat === "Skilled" ? 3 : 0;
	const maxClassSkillPicks = classBasePicks + featBonusPicks;
	const shortClass = cls.name.split(" ")[0];
	return {
		maxClassSkillPicks,
		maxExpertise,
		lockedSkillIds,
		backgroundSkillIds,
		autoClassSkillIds,
		classBasePicks,
		intBonusPicks: 0,
		raceOrFcbBonusPicks: 0,
		featBonusPicks,
		formulaLabel: featBonusPicks > 0 ? `${shortClass}: ${classBasePicks} class + ${featBonusPicks} Skilled Feat = ${maxClassSkillPicks} picks` : `${shortClass}: Choose ${classBasePicks} class skills${backgroundSkillIds.length > 0 ? ` (+${backgroundSkillIds.length} auto from Background)` : ""}`
	};
}
/**
* Enforces the Level-1 selectable class skill cap while preserving locked
* background and automatic class skills.
*/
function enforceLevel1SkillCap(selectedSkillIds, lockedSkillIds, maxClassSkillPicks) {
	const lockedSet = new Set(lockedSkillIds);
	const clampedPicks = [];
	for (const id of selectedSkillIds) {
		if (lockedSet.has(id)) continue;
		if (clampedPicks.includes(id)) continue;
		if (clampedPicks.length >= Math.max(0, maxClassSkillPicks)) break;
		clampedPicks.push(id);
	}
	return Array.from(/* @__PURE__ */ new Set([...lockedSkillIds, ...clampedPicks]));
}
function enforceExpertiseCap(expertiseSkillIds, trainedSkillIds, maxExpertise) {
	if (maxExpertise <= 0) return [];
	const trainedSet = new Set(trainedSkillIds);
	const result = [];
	for (const id of expertiseSkillIds) {
		if (!trainedSet.has(id) || result.includes(id)) continue;
		if (result.length >= maxExpertise) break;
		result.push(id);
	}
	return result;
}
var LEGACY_LANGUAGE_PLACEHOLDERS = /* @__PURE__ */ new Set(["One Extra Language", "Two Extra Languages"]);
/**
* Computes edition-accurate maximum languages known, dynamically incorporating
* the character's Intelligence modifier for real-time updates during creation and level up.
*/
function computeLanguageCap(params) {
	const systemRaces = ALL_RACE_OPTIONS.filter((r) => r.system === params.system);
	const race = (params.raceId ? systemRaces.find((r) => r.id === params.raceId) : void 0) ?? (params.raceName ? systemRaces.find((r) => params.raceName.toLowerCase().includes(r.name.split(" ")[0].toLowerCase())) : void 0) ?? systemRaces[0];
	const systemBgs = ALL_BACKGROUND_OPTIONS.filter((b) => b.system === params.system);
	const bg = (params.backgroundId ? systemBgs.find((b) => b.id === params.backgroundId) : void 0) ?? (params.backgroundName ? systemBgs.find((b) => b.name.toLowerCase() === params.backgroundName.toLowerCase()) : void 0);
	const fixedLanguages = Array.from(new Set((race?.languages ?? ["Common"]).filter((lang) => !LEGACY_LANGUAGE_PLACEHOLDERS.has(lang))));
	if (fixedLanguages.length === 0) fixedLanguages.push("Common");
	const intMod = getAbilityMod(params.intScore);
	const intBonusSlots = Math.max(0, intMod);
	const signedInt = intMod >= 0 ? `+${intMod}` : `${intMod}`;
	if (params.system === "pf1e") {
		const totalMaxLanguages = fixedLanguages.length + intBonusSlots;
		return {
			fixedLanguages,
			racialBonusSlots: 0,
			backgroundBonusSlots: 0,
			intBonusSlots,
			selectableBonusSlots: intBonusSlots,
			totalMaxLanguages,
			intMod,
			formulaLabel: `PF1e: ${fixedLanguages.length} Racial + ${intBonusSlots} INT (${signedInt}) = ${totalMaxLanguages} max`
		};
	}
	if (params.system === "pf2e") {
		const totalMaxLanguages = fixedLanguages.length + intBonusSlots;
		return {
			fixedLanguages,
			racialBonusSlots: 0,
			backgroundBonusSlots: 0,
			intBonusSlots,
			selectableBonusSlots: intBonusSlots,
			totalMaxLanguages,
			intMod,
			formulaLabel: `PF2e: ${fixedLanguages.length} Ancestry + ${intBonusSlots} INT (${signedInt}) = ${totalMaxLanguages} max`
		};
	}
	if (params.system === "5e-2024") {
		const racialBonusSlots = race?.extraLanguageChoices ?? Math.max(0, 3 - fixedLanguages.length);
		const baseTotal = fixedLanguages.length + racialBonusSlots;
		const selectableBonusSlots = racialBonusSlots + intBonusSlots;
		const totalMaxLanguages = fixedLanguages.length + selectableBonusSlots;
		return {
			fixedLanguages,
			racialBonusSlots,
			backgroundBonusSlots: 0,
			intBonusSlots,
			selectableBonusSlots,
			totalMaxLanguages,
			intMod,
			formulaLabel: `5.5e: ${baseTotal} Base (Common + 2 Std) + ${intBonusSlots} INT (${signedInt}) = ${totalMaxLanguages} max`
		};
	}
	function parseBackgroundLanguagesCount(val) {
		if (typeof val === "number" && Number.isFinite(val)) return Math.max(0, val);
		if (typeof val !== "string") return 0;
		const lower = val.toLowerCase();
		const digitMatch = lower.match(/\d+/);
		if (digitMatch) return Number(digitMatch[0]);
		if (lower.includes("three")) return 3;
		if (lower.includes("two")) return 2;
		if (lower.includes("one") || lower.includes("a language")) return 1;
		return 0;
	}
	const racialBonusSlots = race?.extraLanguageChoices ?? 0;
	const backgroundBonusSlots = parseBackgroundLanguagesCount(bg?.languagesGranted);
	const selectableBonusSlots = racialBonusSlots + backgroundBonusSlots + intBonusSlots;
	const totalMaxLanguages = fixedLanguages.length + selectableBonusSlots;
	const parts = [`${fixedLanguages.length} Racial`];
	if (racialBonusSlots > 0) parts.push(`${racialBonusSlots} Extra`);
	if (backgroundBonusSlots > 0) parts.push(`${backgroundBonusSlots} Bg`);
	parts.push(`${intBonusSlots} INT (${signedInt})`);
	return {
		fixedLanguages,
		racialBonusSlots,
		backgroundBonusSlots,
		intBonusSlots,
		selectableBonusSlots,
		totalMaxLanguages,
		intMod,
		formulaLabel: `5e: ${parts.join(" + ")} = ${totalMaxLanguages} max`
	};
}
/**
* Enforces the language cap, always preserving automatic racial/ancestry languages
* and trimming trailing optional languages if Intelligence drops.
*/
function enforceLanguageCap(selectedLanguages, fixedLanguages, totalMaxLanguages) {
	const cap = Math.max(fixedLanguages.length, totalMaxLanguages);
	const result = [];
	for (const lang of fixedLanguages) if (!LEGACY_LANGUAGE_PLACEHOLDERS.has(lang) && !result.includes(lang)) result.push(lang);
	for (const lang of selectedLanguages) {
		if (LEGACY_LANGUAGE_PLACEHOLDERS.has(lang)) continue;
		if (result.includes(lang)) continue;
		if (result.length >= cap) break;
		result.push(lang);
	}
	return result;
}
function createInitialBuilderDraft(system = "5e-2024") {
	const firstRace = ALL_RACE_OPTIONS.find((r) => r.system === system);
	const firstClass = ALL_CLASS_OPTIONS.find((c) => c.system === system);
	const firstBg = ALL_BACKGROUND_OPTIONS.find((b) => b.system === system);
	const firstSub = ALL_SUBCLASS_OPTIONS.find((s) => s.classId === firstClass.id);
	const goldCfg = STARTING_GOLD_BY_CLASS[firstClass.id];
	const baseAbilities = {
		str: 15,
		dex: 14,
		con: 13,
		int: 12,
		wis: 10,
		cha: 8
	};
	const bgPrimaryAbility = firstBg?.abilityOptions[0] ?? firstClass.keyAbility;
	const bgSecondaryAbility = firstBg?.abilityOptions[1] ?? firstBg?.abilityOptions.find((a) => a !== firstClass.keyAbility) ?? "con";
	const bgTertiaryAbility = firstBg?.abilityOptions[2] ?? "wis";
	const initBonuses = computeEditionAbilityBonuses({
		system,
		raceId: firstRace.id,
		classId: firstClass.id,
		backgroundId: firstBg?.id ?? "",
		bgPrimaryAbility,
		bgSecondaryAbility,
		bgTertiaryAbility,
		bgAbilitySpread: "2-1",
		humanBonusAbility: firstClass.keyAbility
	});
	const initInt = baseAbilities.int + initBonuses.int;
	const initSkillCap = computeLevel1SkillCap({
		system,
		classId: firstClass.id,
		raceId: firstRace.id,
		backgroundId: firstBg?.id ?? "",
		intScore: initInt,
		favoredClassBonus: "hp",
		customOriginFeat: "Alert"
	});
	const initialSelectedSkills = enforceLevel1SkillCap(firstClass.classSkills.filter((s) => s.rank !== "untrained").map((s) => s.id), initSkillCap.lockedSkillIds, initSkillCap.maxClassSkillPicks);
	const initialExpertise = enforceExpertiseCap(firstClass.classSkills.filter((s) => s.rank === "expert").map((s) => s.id), initialSelectedSkills, initSkillCap.maxExpertise);
	const initLangCap = computeLanguageCap({
		system,
		intScore: initInt,
		raceId: firstRace.id,
		backgroundId: firstBg?.id ?? ""
	});
	const initialLanguages = enforceLanguageCap([...firstRace.languages], initLangCap.fixedLanguages, initLangCap.totalMaxLanguages);
	return {
		system,
		name: "",
		portraitUrl: PORTRAIT_BY_SYSTEM[system],
		age: "24",
		height: "5 ft 10 in",
		weight: "165 lbs",
		alignment: "Neutral Good",
		backgroundId: firstBg?.id ?? "",
		deity: system === "pf2e" ? "Sarenrae" : system === "pf1e" ? "Iomedae" : "",
		homeland: system === "pf1e" ? "Varisia" : "",
		favoredClassBonus: "hp",
		raceId: firstRace.id,
		classId: firstClass.id,
		subclassId: system === "pf1e" ? "" : firstSub?.id ?? "",
		level: 1,
		abilityMethod: "standard-array",
		baseAbilities,
		bgPrimaryAbility,
		bgSecondaryAbility,
		bgTertiaryAbility,
		bgAbilitySpread: "2-1",
		customOriginFeat: "Alert",
		humanBonusAbility: firstClass.keyAbility,
		preferences: { ...DEFAULT_PREFERENCES },
		selectedSkillIds: initialSelectedSkills,
		expertiseSkillIds: initialExpertise,
		selectedLanguages: initialLanguages,
		equipmentMode: "package",
		startingGoldBudget: goldCfg?.defaultGp ?? 125,
		purchasedItemIds: ["eq-explorers-pack"],
		equippedArmorId: void 0,
		equippedShield: false,
		selectedSpellNames: firstClass.startingSpells.map((s) => s.name),
		selectedFeats: [],
		selectedClassChoices: {},
		customHpByLevel: {}
	};
}
function hydrateDraftFromCharacter(char) {
	if (char.builderConfig) {
		const cfg = char.builderConfig;
		return {
			editingCharacterId: char.id,
			system: char.system,
			name: char.name,
			portraitUrl: char.portraitUrl,
			age: char.biographical?.age ?? "25",
			height: char.biographical?.height ?? "5 ft 10 in",
			weight: char.biographical?.weight ?? "165 lbs",
			alignment: char.biographical?.alignment ?? "Neutral Good",
			backgroundId: cfg.backgroundId,
			deity: char.biographical?.deity ?? "",
			homeland: char.biographical?.homeland ?? "",
			favoredClassBonus: char.biographical?.favoredClassBonus ?? "hp",
			raceId: cfg.raceId,
			classId: cfg.classId,
			subclassId: char.system === "pf1e" ? "" : cfg.subclassId ?? "",
			level: char.level,
			abilityMethod: cfg.abilityMethod,
			baseAbilities: { ...cfg.baseAbilities },
			bgPrimaryAbility: cfg.bgPrimaryAbility,
			bgSecondaryAbility: cfg.bgSecondaryAbility,
			bgTertiaryAbility: cfg.bgTertiaryAbility,
			bgAbilitySpread: cfg.bgAbilitySpread ?? "2-1",
			customOriginFeat: cfg.customOriginFeat,
			humanBonusAbility: cfg.humanBonusAbility,
			preferences: { ...cfg.preferences },
			selectedSkillIds: [...cfg.selectedSkillIds],
			expertiseSkillIds: [...cfg.expertiseSkillIds],
			selectedLanguages: [...cfg.selectedLanguages],
			equipmentMode: cfg.equipmentMode,
			startingGoldBudget: cfg.startingGoldBudget,
			purchasedItemIds: [...cfg.purchasedItemIds],
			equippedArmorId: cfg.equippedArmorId,
			equippedShield: cfg.equippedShield,
			customInventory: cfg.customInventory && cfg.customInventory.length > 0 ? cfg.customInventory.map((i) => ({ ...i })) : ensureSheetInventory(char),
			customGoldPieces: char.goldPieces,
			selectedSpellNames: [...cfg.selectedSpellNames],
			selectedFeats: [...cfg.selectedFeats ?? []],
			selectedClassChoices: { ...cfg.selectedClassChoices ?? {} },
			customHpByLevel: { ...cfg.customHpByLevel ?? {} }
		};
	}
	const systemRaces = ALL_RACE_OPTIONS.filter((r) => r.system === char.system);
	const systemClasses = ALL_CLASS_OPTIONS.filter((c) => c.system === char.system);
	const systemBgs = ALL_BACKGROUND_OPTIONS.filter((b) => b.system === char.system);
	const matchedRace = systemRaces.find((r) => char.ancestry.toLowerCase().includes(r.name.split(" ")[0].toLowerCase())) ?? systemRaces[0];
	const matchedClass = systemClasses.find((c) => char.className.toLowerCase().includes(c.name.split(" ")[0].toLowerCase())) ?? systemClasses[0];
	const matchedSub = char.system === "pf1e" ? void 0 : ALL_SUBCLASS_OPTIONS.find((s) => s.classId === matchedClass.id && (char.className.toLowerCase().includes(s.name.split(" ")[0].toLowerCase()) || char.subclassName && char.subclassName.toLowerCase().includes(s.name.toLowerCase()))) ?? ALL_SUBCLASS_OPTIONS.find((s) => s.classId === matchedClass.id);
	const matchedBg = systemBgs.find((b) => (char.biographical?.background ?? "").toLowerCase().includes(b.name.toLowerCase())) ?? systemBgs[0];
	const tempDraft = {
		system: char.system,
		raceId: matchedRace.id,
		classId: matchedClass.id,
		backgroundId: matchedBg?.id ?? "",
		bgPrimaryAbility: matchedBg?.abilityOptions[0] ?? matchedClass.keyAbility,
		bgSecondaryAbility: matchedBg?.abilityOptions[1] ?? matchedBg?.abilityOptions.find((a) => a !== matchedClass.keyAbility) ?? "con",
		humanBonusAbility: matchedClass.keyAbility
	};
	const bonuses = computeEditionAbilityBonuses(tempDraft);
	const baseAbilities = {
		str: Math.max(3, char.abilities.str - bonuses.str),
		dex: Math.max(3, char.abilities.dex - bonuses.dex),
		con: Math.max(3, char.abilities.con - bonuses.con),
		int: Math.max(3, char.abilities.int - bonuses.int),
		wis: Math.max(3, char.abilities.wis - bonuses.wis),
		cha: Math.max(3, char.abilities.cha - bonuses.cha)
	};
	return {
		editingCharacterId: char.id,
		system: char.system,
		name: char.name,
		portraitUrl: char.portraitUrl,
		age: char.biographical?.age ?? "28",
		height: char.biographical?.height ?? "5 ft 10 in",
		weight: char.biographical?.weight ?? "165 lbs",
		alignment: char.biographical?.alignment ?? "Neutral Good",
		backgroundId: matchedBg?.id ?? "",
		deity: char.biographical?.deity ?? "",
		homeland: char.biographical?.homeland ?? "",
		favoredClassBonus: char.biographical?.favoredClassBonus ?? "hp",
		raceId: matchedRace.id,
		classId: matchedClass.id,
		subclassId: matchedSub?.id ?? "",
		level: char.level,
		abilityMethod: "manual",
		baseAbilities,
		bgPrimaryAbility: tempDraft.bgPrimaryAbility,
		bgSecondaryAbility: tempDraft.bgSecondaryAbility,
		humanBonusAbility: tempDraft.humanBonusAbility,
		preferences: { ...DEFAULT_PREFERENCES },
		selectedSkillIds: char.skills.filter((s) => s.rank !== "untrained").map((s) => s.id),
		expertiseSkillIds: char.skills.filter((s) => s.rank === "expert").map((s) => s.id),
		selectedLanguages: char.languages?.length ? [...char.languages] : [...matchedRace.languages],
		equipmentMode: "package",
		startingGoldBudget: STARTING_GOLD_BY_CLASS[matchedClass.id]?.defaultGp ?? 125,
		purchasedItemIds: ["eq-explorers-pack"],
		equippedArmorId: void 0,
		equippedShield: char.armor.shieldBonus > 0,
		customInventory: ensureSheetInventory(char),
		customGoldPieces: char.goldPieces ?? 15,
		selectedSpellNames: char.spells.map((s) => s.name),
		selectedFeats: char.feats ? [...char.feats] : [],
		selectedClassChoices: {},
		customHpByLevel: {}
	};
}
function buildCharacterFromWizard(draft, options) {
	const raceCandidate = RACE_BY_ID.get(draft.raceId);
	const race = (raceCandidate && raceCandidate.system === draft.system ? raceCandidate : void 0) ?? ALL_RACE_OPTIONS.find((r) => r.system === draft.system);
	const clsCandidate = CLASS_BY_ID.get(draft.classId);
	const cls = (clsCandidate && clsCandidate.system === draft.system ? clsCandidate : void 0) ?? ALL_CLASS_OPTIONS.find((c) => c.system === draft.system);
	const bgCandidate = BACKGROUND_BY_ID.get(draft.backgroundId);
	const bg = bgCandidate && bgCandidate.system === draft.system ? bgCandidate : void 0;
	const subCandidate = draft.subclassId ? SUBCLASS_BY_ID.get(draft.subclassId) : void 0;
	const subclass = draft.system === "pf1e" ? void 0 : subCandidate && subCandidate.classId === cls.id ? subCandidate : void 0;
	const prefs = {
		...DEFAULT_PREFERENCES,
		...draft.preferences ?? {}
	};
	const level = Math.max(1, Math.min(20, Math.floor(draft.level || 1)));
	const bonuses = computeEditionAbilityBonuses(draft);
	const finalAbilities = {
		str: draft.baseAbilities.str + bonuses.str,
		dex: draft.baseAbilities.dex + bonuses.dex,
		con: draft.baseAbilities.con + bonuses.con,
		int: draft.baseAbilities.int + bonuses.int,
		wis: draft.baseAbilities.wis + bonuses.wis,
		cha: draft.baseAbilities.cha + bonuses.cha
	};
	const gatedClass = getLevelGatedClassFeatures({
		cls,
		subclass,
		level
	});
	const featAlloc = computeFeatAllocation({
		system: draft.system,
		race,
		cls,
		level
	});
	const resolvedFeatOptions = [];
	const classChoiceFeatures = [];
	const applyBuilderAbilityIncrease = (ak, delta, maxCap = 20) => {
		const curr = finalAbilities[ak];
		if (draft.system === "pf1e" || draft.system === "pf2e") finalAbilities[ak] = Math.min(36, curr + delta);
		else finalAbilities[ak] = Math.min(Math.max(maxCap, curr), curr + delta);
	};
	for (const choice of gatedClass.unlockedChoices) {
		const val = draft.selectedClassChoices?.[choice.key];
		if (!val) continue;
		if (choice.kind === "asi-feat") {
			if (val === "ASI:+2-primary") {
				const gain = draft.system === "pf1e" ? 1 : 2;
				applyBuilderAbilityIncrease(cls.keyAbility, gain);
				classChoiceFeatures.push({
					name: `Ability Score Improvement (Lvl ${choice.unlockLevel})`,
					source: `${cls.name} · Lvl ${choice.unlockLevel}`,
					summary: `+${gain} ${cls.keyAbility.toUpperCase()}.`
				});
			} else if (val === "ASI:+1-con-primary") {
				applyBuilderAbilityIncrease(cls.keyAbility, 1);
				if (draft.system !== "pf1e") applyBuilderAbilityIncrease("con", 1);
				classChoiceFeatures.push({
					name: `Ability Score Improvement (Lvl ${choice.unlockLevel})`,
					source: `${cls.name} · Lvl ${choice.unlockLevel}`,
					summary: draft.system === "pf1e" ? `+1 ${cls.keyAbility.toUpperCase()}.` : `+1 ${cls.keyAbility.toUpperCase()}, +1 CON.`
				});
			} else if (val.startsWith("FEAT:")) {
				const featId = val.slice(5);
				const fOpt = ALL_FEAT_OPTIONS.find((f) => f.id === featId);
				if (fOpt) {
					resolvedFeatOptions.push(fOpt);
					if (fOpt.abilityBonus) {
						const featCap = fOpt.name.toLowerCase().includes("epic boon") || fOpt.category.toLowerCase().includes("epic boon") ? 30 : 20;
						for (const [k, v] of Object.entries(fOpt.abilityBonus)) applyBuilderAbilityIncrease(k, v ?? 0, featCap);
					}
				}
			}
		} else if (choice.kind === "fighting-style") {
			const opt = choice.options.find((o) => o.value === val);
			classChoiceFeatures.push({
				name: `Fighting Style: ${val}`,
				source: `${cls.name} · Lvl ${choice.unlockLevel}`,
				summary: opt?.summary ?? val
			});
		} else if (choice.kind === "weapon-mastery") {
			const opt = choice.options.find((o) => o.value === val);
			classChoiceFeatures.push({
				name: `Weapon Mastery: ${val}`,
				source: `${cls.name} · Lvl ${choice.unlockLevel}`,
				summary: opt?.summary ?? val
			});
		}
	}
	const allowedStandaloneCount = featAlloc.standaloneSlots.length;
	const standaloneSelectedIds = (draft.selectedFeats ?? []).filter(Boolean).slice(0, allowedStandaloneCount);
	for (const featIdOrName of standaloneSelectedIds) {
		const fOpt = ALL_FEAT_OPTIONS.find((f) => f.id === featIdOrName || f.name === featIdOrName);
		if (fOpt) {
			resolvedFeatOptions.push(fOpt);
			if (fOpt.abilityBonus) {
				const featCap = fOpt.name.toLowerCase().includes("epic boon") || fOpt.category.toLowerCase().includes("epic boon") ? 30 : 20;
				for (const [k, v] of Object.entries(fOpt.abilityBonus)) applyBuilderAbilityIncrease(k, v ?? 0, featCap);
			}
		}
	}
	if (draft.system === "5e-2014" && cls.id === "5e14-barbarian" && level >= 20) {
		finalAbilities.str = Math.min(24, finalAbilities.str + 4);
		finalAbilities.con = Math.min(24, finalAbilities.con + 4);
	}
	if (draft.system === "5e-2024" && cls.id === "5e24-barbarian" && level >= 20) {
		finalAbilities.str = Math.min(25, finalAbilities.str + 4);
		finalAbilities.con = Math.min(25, finalAbilities.con + 4);
	}
	if (draft.system === "5e-2024" && cls.id === "5e24-monk" && level >= 20) {
		finalAbilities.dex = Math.min(25, finalAbilities.dex + 4);
		finalAbilities.wis = Math.min(25, finalAbilities.wis + 4);
	}
	const conMod = getAbilityMod(finalAbilities.con);
	const avgPerLvl = Math.floor(cls.hitDie / 2) + 1;
	const effectiveOriginFeat = bg?.originFeat === "Choose Any Origin Feat" ? draft.customOriginFeat || "Alert" : bg?.originFeat;
	const featHpPerLevel = resolvedFeatOptions.reduce((sum, f) => sum + (f.hpPerLevelBonus ?? 0), 0);
	let maxHp;
	if (draft.system === "pf2e") {
		const perLevelHp = Math.max(1, cls.hitDie + conMod);
		maxHp = (race.ancestryHp ?? 8) + perLevelHp * level + featHpPerLevel * level;
	} else {
		const lvl1Hp = Math.max(1, cls.hitDie + conMod);
		let higherHp = 0;
		for (let lvl = 2; lvl <= level; lvl++) {
			const dieVal = prefs.hpMode === "rolled" && draft.customHpByLevel?.[lvl] ? draft.customHpByLevel[lvl] : avgPerLvl;
			higherHp += Math.max(1, dieVal + conMod);
		}
		const dwarfBonus = (race.hpBonusPerLevel ?? (race.id === "5e14-hill-dwarf" || race.id === "5e24-dwarf" ? 1 : 0)) * level;
		const draconicBonus = (draft.system === "5e-2014" || draft.system === "5e-2024") && subclass && level >= subclass.unlockLevel && subclass.id.toLowerCase().includes("draconic") ? level : 0;
		const toughBonus = effectiveOriginFeat === "Tough" ? level * 2 : 0;
		const fcbHp = draft.system === "pf1e" && draft.favoredClassBonus === "hp" ? level : 0;
		maxHp = lvl1Hp + higherHp + dwarfBonus + draconicBonus + toughBonus + featHpPerLevel * level + fcbHp;
	}
	let saves;
	if (draft.system === "pf1e") {
		const goodBase = 2 + Math.floor(level / 2);
		const poorBase = Math.floor(level / 3);
		const good = cls.goodSavesPf1 ?? ["fort"];
		saves = [
			{
				id: "fort",
				name: "Fortitude",
				ability: "con",
				rank: good.includes("fort") ? "trained" : "untrained",
				baseSave: good.includes("fort") ? goodBase : poorBase
			},
			{
				id: "ref",
				name: "Reflex",
				ability: "dex",
				rank: good.includes("ref") ? "trained" : "untrained",
				baseSave: good.includes("ref") ? goodBase : poorBase
			},
			{
				id: "will",
				name: "Will",
				ability: "wis",
				rank: good.includes("will") ? "trained" : "untrained",
				baseSave: good.includes("will") ? goodBase : poorBase
			}
		];
	} else if (draft.system === "pf2e") saves = [
		{
			id: "fort",
			name: "Fortitude",
			ability: "con",
			rank: cls.saveProficiencies.fort ?? "trained"
		},
		{
			id: "ref",
			name: "Reflex",
			ability: "dex",
			rank: cls.saveProficiencies.ref ?? "trained"
		},
		{
			id: "will",
			name: "Will",
			ability: "wis",
			rank: cls.saveProficiencies.will ?? "trained"
		}
	];
	else {
		const labels = [
			["str", "Strength"],
			["dex", "Dexterity"],
			["con", "Constitution"],
			["int", "Intelligence"],
			["wis", "Wisdom"],
			["cha", "Charisma"]
		];
		const hasAllSixSaves = draft.system === "5e-2014" && cls.id === "5e14-monk" && level >= 14 || draft.system === "5e-2024" && cls.id === "5e24-monk" && level >= 14;
		const hasSlipperyMind2014 = draft.system === "5e-2014" && cls.id === "5e14-rogue" && level >= 15;
		const hasSlipperyMind2024 = draft.system === "5e-2024" && cls.id === "5e24-rogue" && level >= 15;
		const hasResilientCon = resolvedFeatOptions.some((f) => f.id === "feat-resilient-con");
		const hasResilientWis = resolvedFeatOptions.some((f) => f.id === "feat-resilient-wis");
		saves = labels.map(([k, name]) => {
			let rank = cls.saveProficiencies[k] ?? "untrained";
			if (hasAllSixSaves) rank = "trained";
			if (k === "wis" && (hasSlipperyMind2014 || hasSlipperyMind2024 || hasResilientWis)) rank = "trained";
			if (k === "cha" && hasSlipperyMind2024) rank = "trained";
			if (k === "con" && hasResilientCon) rank = "trained";
			return {
				id: k,
				name,
				ability: k,
				rank
			};
		});
	}
	const skillCap = computeLevel1SkillCap({
		system: draft.system,
		classId: cls.id,
		raceId: race.id,
		backgroundId: bg?.id ?? "",
		intScore: finalAbilities.int,
		favoredClassBonus: draft.favoredClassBonus,
		customOriginFeat: draft.customOriginFeat
	});
	const bgTrained = new Set(skillCap.backgroundSkillIds);
	const hasExplicitSkills = Array.isArray(draft.selectedSkillIds);
	const enforcedSkillIds = enforceLevel1SkillCap(hasExplicitSkills ? draft.selectedSkillIds : cls.classSkills.filter((s) => s.rank !== "untrained").map((s) => s.id), skillCap.lockedSkillIds, skillCap.maxClassSkillPicks);
	const pickedSkills = new Set(enforcedSkillIds);
	const enforcedExpertiseIds = enforceExpertiseCap(hasExplicitSkills ? draft.expertiseSkillIds ?? [] : cls.classSkills.filter((s) => s.rank === "expert").map((s) => s.id), enforcedSkillIds, skillCap.maxExpertise);
	const pickedExpertise = new Set(enforcedExpertiseIds);
	const skills = cls.classSkills.map((sk) => {
		const isPicked = pickedSkills.has(sk.id) || bgTrained.has(sk.id);
		const isExpert = draft.system === "pf2e" && skillCap.autoClassSkillIds.includes(sk.id) && sk.rank === "expert" || pickedExpertise.has(sk.id);
		if (draft.system === "pf1e") return {
			id: sk.id,
			name: sk.name,
			ability: sk.ability,
			rank: isPicked ? "trained" : "untrained",
			isClassSkill: true,
			pf1Ranks: isPicked ? level : 0
		};
		return {
			id: sk.id,
			name: sk.name,
			ability: sk.ability,
			rank: isExpert ? "expert" : isPicked ? "trained" : "untrained"
		};
	});
	const editionSkills = getEditionSkillCatalog(draft.system);
	for (const edSk of editionSkills) if (!skills.some((s) => s.id === edSk.id)) {
		const isPicked = pickedSkills.has(edSk.id) || bgTrained.has(edSk.id);
		const isExpert = pickedExpertise.has(edSk.id);
		skills.push({
			id: edSk.id,
			name: edSk.name,
			ability: edSk.ability,
			rank: isExpert ? "expert" : isPicked ? "trained" : "untrained",
			pf1Ranks: draft.system === "pf1e" ? isPicked ? level : 0 : void 0,
			isClassSkill: draft.system === "pf1e" ? false : void 0
		});
	}
	const extraSkillIds = /* @__PURE__ */ new Set([...bgTrained, ...enforcedSkillIds]);
	for (const extraId of extraSkillIds) if (!skills.some((s) => s.id === extraId)) {
		const niceName = extraId.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
		skills.push({
			id: extraId,
			name: niceName,
			ability: "int",
			rank: pickedExpertise.has(extraId) ? "expert" : "trained",
			pf1Ranks: draft.system === "pf1e" ? level : void 0,
			isClassSkill: draft.system === "pf1e" ? false : void 0
		});
	}
	skills.sort((a, b) => a.name.localeCompare(b.name));
	let bab;
	if (draft.system === "pf1e") bab = cls.babProgression === "full" ? level : cls.babProgression === "3/4" ? Math.floor(level * .75) : Math.floor(level * .5);
	const activeSubclassNameForSlots = draft.system !== "pf1e" && subclass && level >= subclass.unlockLevel ? subclass.name : void 0;
	const spellSlots = computeEditionSpellSlots(draft.system, [{
		classId: cls.id,
		className: cls.name,
		subclassId: activeSubclassNameForSlots ? subclass?.id : void 0,
		subclassName: activeSubclassNameForSlots,
		level,
		hitDie: cls.hitDie,
		isPrimary: true
	}]);
	const equipmentMode = draft.equipmentMode ?? "package";
	const defaultGold = STARTING_GOLD_BY_CLASS[cls.id]?.defaultGp ?? 125;
	let goldPieces = typeof draft.customGoldPieces === "number" ? Math.max(0, Math.round(draft.customGoldPieces)) : options?.previousSheet?.goldPieces ?? 15;
	const keepPreSeededGear = equipmentMode === "package" && !draft.customInventory && Boolean(options?.previousSheet) && !options?.previousSheet?.builderConfig && options.previousSheet.className.toLowerCase().includes(cls.name.toLowerCase());
	let armor = keepPreSeededGear ? { ...options.previousSheet.armor } : {
		baseAc: cls.armorSetup.baseAc,
		maxDex: cls.armorSetup.maxDex,
		shieldBonus: cls.armorSetup.shieldBonus,
		shieldRaised: false,
		itemBonus: cls.armorSetup.itemBonus,
		armorProficiency: cls.armorSetup.armorProficiency,
		category: cls.armorSetup.category
	};
	let armorLabel = cls.armorSetup.label;
	let weapons = keepPreSeededGear ? options.previousSheet.weapons.map((w) => ({ ...w })) : cls.startingWeapons.map((w) => ({ ...w }));
	let inventory = [];
	if (Array.isArray(draft.customInventory)) {
		const derived = deriveCombatLoadoutFromInventory({
			inventory: draft.customInventory,
			system: draft.system,
			defaultArmorProficiency: cls.armorSetup.armorProficiency,
			defaultWeaponProficiency: cls.startingWeapons[0]?.proficiencyRank ?? "trained",
			previousShieldRaised: options?.previousSheet?.armor.shieldRaised ?? false
		});
		armor = derived.armor;
		armorLabel = derived.armorLabel;
		weapons = derived.weapons;
		inventory = draft.customInventory.map((item) => ({ ...item }));
		if (equipmentMode === "gold" && typeof draft.customGoldPieces !== "number") {
			const budget = draft.startingGoldBudget ?? defaultGold;
			const totalCost = inventory.reduce((sum, item) => sum + item.costGp * Math.max(1, item.quantity), 0);
			goldPieces = Math.max(0, budget - totalCost);
		}
	} else if (equipmentMode === "gold") {
		const budget = draft.startingGoldBudget ?? defaultGold;
		const purchasedCatalogItems = (draft.purchasedItemIds ?? []).map((pid) => EQUIPMENT_BY_ID.get(pid)).filter((x) => Boolean(x));
		const totalCost = purchasedCatalogItems.reduce((sum, item) => sum + item.costGp, 0);
		goldPieces = Math.max(0, budget - totalCost);
		const chosenArmorItem = purchasedCatalogItems.find((item) => item.category === "armor" && item.id === draft.equippedArmorId) ?? purchasedCatalogItems.find((item) => item.category === "armor");
		const chosenShieldItem = purchasedCatalogItems.find((item) => item.category === "shield");
		const shieldEquipped = chosenShieldItem && draft.equippedShield !== false ? chosenShieldItem.shieldBonus ?? 2 : 0;
		if (chosenArmorItem?.armorStats) {
			armor = {
				baseAc: draft.system === "pf2e" ? 10 : chosenArmorItem.armorStats.baseAc,
				maxDex: chosenArmorItem.armorStats.maxDex,
				shieldBonus: shieldEquipped,
				shieldRaised: false,
				itemBonus: draft.system === "pf2e" ? chosenArmorItem.armorStats.itemBonus : 0,
				armorProficiency: cls.armorSetup.armorProficiency,
				category: chosenArmorItem.armorStats.armorCategory
			};
			armorLabel = `${chosenArmorItem.name}${shieldEquipped ? " + Shield" : ""}`;
		} else {
			armor = {
				baseAc: 10,
				maxDex: draft.system === "pf2e" ? 5 : null,
				shieldBonus: shieldEquipped,
				shieldRaised: false,
				itemBonus: 0,
				armorProficiency: cls.armorSetup.armorProficiency,
				category: "unarmored"
			};
			armorLabel = shieldEquipped ? "Unarmored + Shield" : "Unarmored";
		}
		const purchasedWeapons = purchasedCatalogItems.filter((item) => item.category === "weapon" && item.weaponTemplate);
		weapons = purchasedWeapons.length > 0 ? purchasedWeapons.map((item, idx) => ({
			id: `w-shop-${item.id}-${idx}`,
			...item.weaponTemplate,
			mastery: draft.system === "5e-2024" ? item.weaponTemplate.mastery : void 0,
			critRange: draft.system === "pf1e" ? item.weaponTemplate.critRange : void 0,
			critMult: draft.system === "pf1e" ? item.weaponTemplate.critMult : void 0,
			isAgile: draft.system === "pf2e" ? item.weaponTemplate.isAgile : void 0,
			proficiencyRank: cls.startingWeapons[0]?.proficiencyRank ?? "trained"
		})) : [{
			id: "w-unarmed",
			name: "Unarmed Strike",
			ability: "str",
			damageDice: "1d4",
			damageType: "bludgeoning",
			proficiencyRank: "trained"
		}];
		inventory = purchasedCatalogItems.map((item) => ({
			id: item.id,
			name: item.name,
			category: item.category,
			costGp: item.costGp,
			quantity: 1,
			weightLb: item.weightLb ?? 1,
			equipped: item.id === chosenArmorItem?.id || item.id === chosenShieldItem?.id && shieldEquipped > 0 || item.category === "weapon",
			summary: item.summary,
			source: "catalog",
			armorStats: item.armorStats ? { ...item.armorStats } : void 0,
			shieldBonus: item.shieldBonus,
			weaponStats: item.weaponTemplate ? {
				ability: item.weaponTemplate.ability,
				damageDice: item.weaponTemplate.damageDice,
				damageType: item.weaponTemplate.damageType,
				magicBonus: item.weaponTemplate.magicBonus,
				isFinesse: item.weaponTemplate.isFinesse,
				isAgile: item.weaponTemplate.isAgile,
				isRanged: item.weaponTemplate.isRanged,
				mastery: item.weaponTemplate.mastery,
				critRange: item.weaponTemplate.critRange,
				critMult: item.weaponTemplate.critMult
			} : void 0
		}));
	} else if (keepPreSeededGear && options?.previousSheet) inventory = ensureSheetInventory(options.previousSheet);
	else inventory = buildStartingPackageInventory(cls);
	const canCastAtLevel = isCharacterSpellcaster({
		cls,
		subclass,
		level,
		resolvedOriginFeat: effectiveOriginFeat
	});
	let spells = [];
	if (Array.isArray(draft.selectedSpellNames)) {
		const availablePool = [
			...options?.previousSheet?.spells ?? [],
			...cls.startingSpells,
			...ALL_SPELLS_CATALOG.filter((s) => s.system === draft.system),
			...prefs.allowHomebrew ? (options?.homebrewSpells ?? []).filter((s) => s.system === draft.system) : []
		];
		const seen = /* @__PURE__ */ new Set();
		draft.selectedSpellNames.forEach((spName, idx) => {
			if (seen.has(spName)) return;
			const match = availablePool.find((s) => s.name === spName);
			if (match) {
				seen.add(spName);
				spells.push({
					...match,
					id: `sp-init-${Date.now()}-${idx}`
				});
			}
		});
	} else if (canCastAtLevel) spells = cls.startingSpells.map((s, idx) => ({
		...s,
		id: `sp-init-${Date.now()}-${idx}`
	}));
	const features = [
		...gatedClass.unlockedFeatures.map((f) => ({
			name: f.name,
			source: f.source,
			summary: f.summary
		})),
		...classChoiceFeatures,
		...resolvedFeatOptions.map((f) => ({
			name: f.name,
			source: `Feat · ${f.sourceBook ?? "Core"}`,
			summary: f.summary
		})),
		...race.traits.map((t) => ({
			name: t.name,
			source: race.name,
			summary: t.summary
		}))
	];
	const sheetFeatNames = Array.from(/* @__PURE__ */ new Set([...effectiveOriginFeat ? [effectiveOriginFeat] : [], ...resolvedFeatOptions.map((f) => f.name)]));
	if (bg) {
		const bgExtras = [];
		if (bg.toolProficiencies?.length) bgExtras.push(`Tools: ${bg.toolProficiencies.join(", ")}`);
		if (bg.featureName) bgExtras.push(`Feature: ${bg.featureName}`);
		features.push({
			name: effectiveOriginFeat ? `${bg.name} (${effectiveOriginFeat})` : bg.name,
			source: `Background · ${bg.sourceCode}`,
			summary: bgExtras.length ? `${bg.summary} ${bgExtras.join(" · ")}.` : bg.summary
		});
	}
	const langCap = computeLanguageCap({
		system: draft.system,
		intScore: finalAbilities.int,
		raceId: race.id,
		backgroundId: bg?.id ?? ""
	});
	const languages = enforceLanguageCap(draft.selectedLanguages?.length ? draft.selectedLanguages : race.languages, langCap.fixedLanguages, langCap.totalMaxLanguages);
	const bioParts = [
		draft.age ? `Age ${draft.age}` : "",
		draft.height ? `Height ${draft.height}` : "",
		draft.weight ? `Weight ${draft.weight}` : "",
		draft.alignment || "",
		draft.deity ? `Deity: ${draft.deity}` : "",
		draft.homeland ? `Homeland: ${draft.homeland}` : ""
	].filter(Boolean);
	let currentHp = maxHp;
	if (options?.previousSheet) {
		const deltaMax = maxHp - options.previousSheet.hp.max;
		currentHp = Math.max(0, Math.min(maxHp, options.previousSheet.hp.current + deltaMax));
	}
	const builderConfig = {
		preferences: prefs,
		raceId: race.id,
		classId: cls.id,
		subclassId: subclass?.id,
		backgroundId: bg?.id ?? "",
		abilityMethod: draft.abilityMethod,
		baseAbilities: { ...draft.baseAbilities },
		bgPrimaryAbility: draft.bgPrimaryAbility,
		bgSecondaryAbility: draft.bgSecondaryAbility,
		bgTertiaryAbility: draft.bgTertiaryAbility,
		bgAbilitySpread: draft.bgAbilitySpread ?? "2-1",
		customOriginFeat: draft.customOriginFeat,
		humanBonusAbility: draft.humanBonusAbility,
		selectedSkillIds: skills.filter((s) => s.rank !== "untrained").map((s) => s.id),
		expertiseSkillIds: skills.filter((s) => s.rank === "expert").map((s) => s.id),
		selectedLanguages: languages,
		equipmentMode,
		startingGoldBudget: draft.startingGoldBudget ?? defaultGold,
		purchasedItemIds: draft.purchasedItemIds ?? [],
		equippedArmorId: draft.equippedArmorId,
		equippedShield: draft.equippedShield,
		customInventory: inventory.map((i) => ({ ...i })),
		selectedSpellNames: spells.map((s) => s.name),
		selectedFeats: standaloneSelectedIds,
		selectedClassChoices: draft.selectedClassChoices ? { ...draft.selectedClassChoices } : {},
		customHpByLevel: draft.customHpByLevel
	};
	const activeSubclassName = draft.system !== "pf1e" && subclass && level >= subclass.unlockLevel ? subclass.name : void 0;
	let finalArmor = armor;
	let finalWeapons = weapons;
	let finalSaves = saves;
	let finalSkills = skills;
	let finalCastingProficiency = cls.castingProficiency;
	if (draft.system === "pf2e") {
		const synced = syncPf2eProficienciesForLevel({
			armor: finalArmor,
			weapons: finalWeapons,
			saves: finalSaves,
			skills: finalSkills,
			castingProficiency: finalCastingProficiency
		}, cls.id, level);
		finalArmor = synced.armor;
		finalWeapons = synced.weapons;
		finalSaves = synced.saves;
		finalSkills = synced.skills;
		finalCastingProficiency = synced.castingProficiency;
	}
	return {
		id: draft.editingCharacterId || `char-${Date.now()}-${cryptoIdSuffix(6)}`,
		name: draft.name.trim(),
		system: draft.system,
		ancestry: race.name,
		className: activeSubclassName ? `${cls.name} (${activeSubclassName})` : cls.name,
		subclassName: activeSubclassName,
		classLevels: [{
			classId: cls.id,
			className: cls.name,
			subclassId: activeSubclassName ? subclass?.id : void 0,
			subclassName: activeSubclassName,
			level,
			hitDie: cls.hitDie,
			isPrimary: true
		}],
		feats: sheetFeatNames.length > 0 ? sheetFeatNames : void 0,
		level,
		portraitUrl: draft.portraitUrl || PORTRAIT_BY_SYSTEM[draft.system],
		abilities: finalAbilities,
		hp: {
			current: currentHp,
			max: maxHp,
			temp: options?.previousSheet?.hp.temp ?? 0
		},
		armor: finalArmor,
		speed: race.speed,
		bab,
		castingAbility: cls.castingAbility ?? cls.keyAbility,
		castingProficiency: finalCastingProficiency,
		spellSlots: options?.previousSheet && options.previousSheet.spellSlots.length === spellSlots.length ? spellSlots.map((slot, idx) => ({
			...slot,
			used: Math.min(slot.max, options.previousSheet.spellSlots[idx]?.used ?? 0)
		})) : spellSlots,
		focusPoints: cls.focusPointsMax ? {
			current: cls.focusPointsMax,
			max: cls.focusPointsMax
		} : void 0,
		heroPoints: options?.previousSheet?.heroPoints ?? 1,
		conditions: options?.previousSheet?.conditions ?? [],
		saves: finalSaves,
		skills: finalSkills,
		weapons: finalWeapons,
		spells,
		features,
		notes: `${armorLabel}${bioParts.length ? ` · ${bioParts.join(" · ")}` : ""}`,
		languages,
		goldPieces,
		inventory,
		builderConfig,
		biographical: {
			age: draft.age.trim() || void 0,
			height: draft.height.trim() || void 0,
			weight: draft.weight.trim() || void 0,
			alignment: draft.alignment.trim() || void 0,
			background: bg?.name,
			originFeat: effectiveOriginFeat,
			deity: draft.deity.trim() || void 0,
			homeland: draft.homeland.trim() || void 0,
			size: race.size,
			favoredClassBonus: draft.system === "pf1e" ? draft.favoredClassBonus : void 0
		}
	};
}
/**
* Synchronizes a PF2e character's Armor, Weapon, Save, Perception, and Spellcasting TEML ranks
* to at least their official class schedule at `level` (never downgrading manual/feat upgrades).
*/
function syncPf2eProficienciesForLevel(parts, primaryClassId, level) {
	const profile = getPf2eProgressionProfile(primaryClassId);
	const targetArmor = resolvePf2eRankAtLevel(profile.armor, level, "trained");
	const targetWeapon = resolvePf2eRankAtLevel(profile.weapon, level, "trained");
	const targetFort = resolvePf2eRankAtLevel(profile.saves.fort, level, "trained");
	const targetRef = resolvePf2eRankAtLevel(profile.saves.ref, level, "trained");
	const targetWill = resolvePf2eRankAtLevel(profile.saves.will, level, "trained");
	const targetPerc = resolvePf2eRankAtLevel(profile.perception, level, "trained");
	const targetCast = resolvePf2eRankAtLevel(profile.casting, level, "untrained");
	return {
		armor: {
			...parts.armor,
			armorProficiency: maxProficiencyRank(parts.armor.armorProficiency, targetArmor)
		},
		weapons: parts.weapons.map((w) => ({
			...w,
			proficiencyRank: maxProficiencyRank(w.proficiencyRank, targetWeapon)
		})),
		saves: parts.saves.map((sv) => {
			if (sv.id === "fort") return {
				...sv,
				rank: maxProficiencyRank(sv.rank, targetFort)
			};
			if (sv.id === "ref") return {
				...sv,
				rank: maxProficiencyRank(sv.rank, targetRef)
			};
			if (sv.id === "will") return {
				...sv,
				rank: maxProficiencyRank(sv.rank, targetWill)
			};
			return sv;
		}),
		skills: parts.skills.map((sk) => sk.id === "perception" ? {
			...sk,
			rank: maxProficiencyRank(sk.rank, targetPerc)
		} : sk),
		castingProficiency: profile.spellcastingMode !== "none" ? maxProficiencyRank(parts.castingProficiency, targetCast) : parts.castingProficiency
	};
}
// src/components/BuilderLiveSummaryBar.tsx
var import_jsx_runtime = require_jsx_runtime();
var BuilderLiveSummaryBar = ({ draft, previewSheet, selectedClass, selectedRace, activeTab, completedTabs, visibleTabIds, onJumpToTab }) => {
	const totalTabs = Math.max(1, visibleTabIds.length);
	const completedCount = visibleTabIds.filter((id) => Boolean(completedTabs[id])).length;
	const allComplete = completedCount >= totalTabs;
	const pct = Math.min(100, Math.round(completedCount / totalTabs * 100));
	const progressWidthClass = pct >= 100 ? "w-full" : pct >= 84 ? "w-5/6" : pct >= 66 ? "w-2/3" : pct >= 50 ? "w-1/2" : pct >= 33 ? "w-1/3" : pct >= 16 ? "w-1/6" : "w-0";
	const isKeyOrCasting = (ab) => ab === selectedClass.keyAbility || ab === selectedClass.castingAbility;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"aria-label": "Live Character Summary",
		className: "bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-[1440px] mx-auto px-3 sm:px-6 py-2 sm:py-2.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 lg:gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between lg:justify-start gap-x-4 sm:gap-x-5 gap-y-1 min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onJumpToTab("species-class"),
						title: "Jump to Race & Class",
						className: `group text-left rounded-md px-1.5 sm:px-2 py-1 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800/70 focus-visible:outline-2 focus-visible:outline-[#D99A32] min-w-0 cursor-pointer ${activeTab === "species-class" ? "bg-sky-50/70 dark:bg-sky-950/30" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 flex-wrap",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-semibold text-slate-900 dark:text-slate-100 truncate",
									children: previewSheet.className
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "text-slate-300 dark:text-slate-600",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono-tabular text-sm font-semibold text-[#D99A32] whitespace-nowrap",
									children: ["Level ", draft.level]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "whitespace-nowrap",
									children: SYSTEM_SHORT_LABELS[draft.system]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: selectedRace.name
								}),
								draft.name.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate text-slate-700 dark:text-slate-300 font-medium",
									children: draft.name.trim()
								})] })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "hidden lg:block h-7 w-px bg-slate-200 dark:bg-slate-800 shrink-0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onJumpToTab("review"),
						title: "Jump to Review & Sheet",
						className: "flex flex-col items-start gap-1 rounded-md px-1.5 sm:px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors focus-visible:outline-2 focus-visible:outline-[#D99A32] shrink-0 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 text-xs whitespace-nowrap",
							children: [
								allComplete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-500 shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `font-mono-tabular font-semibold ${allComplete ? "text-emerald-600 dark:text-emerald-400" : "text-slate-700 dark:text-slate-200"}`,
									children: [
										completedCount,
										"/",
										totalTabs
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-500 dark:text-slate-400",
									children: allComplete ? "Steps Ready" : "Steps Completed"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "progressbar",
							"aria-label": "Builder step completion",
							"aria-valuenow": completedCount,
							"aria-valuemin": 0,
							"aria-valuemax": totalTabs,
							className: "w-28 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-full transition-all duration-200 ${progressWidthClass} ${allComplete ? "bg-emerald-500" : "bg-[#D99A32]"}` })
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "group",
				"aria-label": "Live Ability Score Modifiers",
				className: `w-full lg:w-auto grid grid-cols-6 divide-x divide-slate-200 dark:divide-slate-800 rounded-lg border overflow-hidden shrink-0 ${activeTab === "abilities" ? "border-emerald-500/70 bg-emerald-50/30 dark:bg-emerald-950/20" : "border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1A1820]"}`,
				children: ABILITY_ORDER$1.map((ab) => {
					const score = previewSheet.abilities[ab];
					const mod = getAbilityMod(score);
					const signedMod = formatSigned(mod);
					const label = SYSTEM_ABILITY_LABELS[ab];
					const emphasized = isKeyOrCasting(ab);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onJumpToTab("abilities"),
						"aria-label": `${label} modifier ${signedMod}, total score ${score}`,
						title: `Edit ${label} (${score} / ${signedMod})`,
						className: "min-h-[44px] min-w-0 px-1 sm:min-w-[66px] sm:px-2 py-1 flex flex-col items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-emerald-500 cursor-pointer",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `text-[10px] font-semibold tracking-wider leading-none ${emphasized ? "text-amber-600 dark:text-amber-400" : "text-slate-500 dark:text-slate-400"}`,
								children: [label, emphasized ? "★" : ""]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono-tabular text-sm sm:text-[15px] font-extrabold leading-tight mt-0.5 text-[#16A34A] dark:text-[#4ADE80]",
								children: signedMod
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono-tabular text-[10px] text-slate-500 dark:text-slate-400 leading-none",
								children: score
							})
						]
					}, ab);
				})
			})]
		})
	});
};
// src/components/builder/BuilderSpeciesClassStep.tsx
var BuilderSpeciesClassStep = ({ draft, racesForSystem, classesForSystem, subclassesForClass, selectedRace, selectedClass, selectedSubclass, languageCap, finalIntScore, onSelectRace, onSelectClass, onSelectSubclass, onChangeLevel, onChangeHumanBonusAbility, onChangeVariantHumanAbilities, onToggleLanguage, onChangeClassChoice }) => {
	const [showUpcomingFeatures, setShowUpcomingFeatures] = (0, import_react.useState)(false);
	const gatedClass = (0, import_react.useMemo)(() => getLevelGatedClassFeatures({
		cls: selectedClass,
		subclass: selectedSubclass,
		level: draft.level
	}), [
		selectedClass,
		selectedSubclass,
		draft.level
	]);
	const minSubclassLevel = (0, import_react.useMemo)(() => {
		if (subclassesForClass.length === 0) return null;
		return Math.min(...subclassesForClass.map((s) => s.unlockLevel));
	}, [subclassesForClass]);
	const isSubclassUnlocked = minSubclassLevel !== null && draft.level >= minSubclassLevel;
	const languageCatalog = (0, import_react.useMemo)(() => getLanguageCatalogForSystem(draft.system), [draft.system]);
	const currentLanguages = draft.selectedLanguages ?? languageCap.fixedLanguages;
	const fixedLangSet = (0, import_react.useMemo)(() => new Set(languageCap.fixedLanguages), [languageCap.fixedLanguages]);
	const optionalRemaining = Math.max(0, languageCap.totalMaxLanguages - currentLanguages.length);
	const isVariantHuman5e14 = draft.system === "5e-2014" && selectedRace.id === "5e14-variant-human";
	const needsFlexibleRacialBonus = draft.system === "pf1e" && (selectedRace.id === "pf1e-human" || selectedRace.id === "pf1e-half-elf" || selectedRace.id === "pf1e-half-orc") || draft.system === "5e-2014" && selectedRace.id === "5e14-custom-lineage";
	const vhPrimary = draft.bgPrimaryAbility ?? selectedClass.keyAbility;
	const vhSecondary = draft.bgSecondaryAbility && draft.bgSecondaryAbility !== vhPrimary ? draft.bgSecondaryAbility : ABILITY_ORDER$1.find((a) => a !== vhPrimary) ?? "con";
	const selectedRaceModifierSummary = (0, import_react.useMemo)(() => getRaceAbilityModifierSummary(selectedRace, draft.system), [selectedRace, draft.system]);
	const systemLabel = draft.system === "pf2e" ? "Ancestry" : draft.system === "5e-2024" ? "Species" : "Race";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		"data-testid": "builder-species-class-step",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden",
			"data-testid": "race-dropdown-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start sm:items-center gap-3.5 min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-11 h-11 rounded-xl bg-[#D99A32]/10 border border-[#D99A32]/30 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5 text-[#D99A32]" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								htmlFor: "builder-race-select",
								className: "block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
								children: ["Choose ", systemLabel]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "builder-race-select",
								"data-testid": "race-select-dropdown",
								value: selectedRace.id,
								onChange: (e) => onSelectRace(e.target.value),
								className: "mt-1 w-full max-w-xl min-h-[44px] sm:min-h-0 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-display text-sm sm:text-lg font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#D99A32]/40 cursor-pointer",
								children: racesForSystem.map((r) => {
									const modSummary = getRaceAbilityModifierSummary(r, draft.system);
									const suffix = modSummary.isBackgroundDriven ? "" : ` — ${modSummary.inlineText}`;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: r.id,
										children: [
											r.name,
											" (",
											r.sourceCode,
											")",
											suffix
										]
									}, r.id);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400 mt-1.5",
								children: [
									selectedRace.sourceBook,
									" · Size ",
									selectedRace.size,
									" · Speed",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular font-semibold text-slate-900 dark:text-slate-100",
										children: [selectedRace.speed, " ft"]
									}),
									selectedRace.ancestryHp ? ` · Ancestry HP ${selectedRace.ancestryHp}` : ""
								]
							})
						]
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-slate-700 dark:text-slate-300 leading-relaxed",
						children: [
							selectedRace.creatureType ? `${selectedRace.creatureType} · ` : "",
							"Size ",
							selectedRace.size,
							" · Base Speed ",
							selectedRace.speed,
							" ft",
							selectedRace.darkvisionFt ? ` · Darkvision ${selectedRace.darkvisionFt} ft` : "",
							selectedRace.languages.length > 0 ? ` · Base Languages: ${selectedRace.languages.join(", ")}` : "",
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3.5 space-y-2",
						"data-testid": "race-ability-modifiers",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200",
									children: [systemLabel, " Ability Score Modifiers"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500 dark:text-slate-400",
									children: selectedRaceModifierSummary.isBackgroundDriven ? "5e (2024) Rules" : "Applied Automatically"
								})]
							}),
							selectedRaceModifierSummary.items.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: selectedRaceModifierSummary.items.map((mod, idx) => {
									const badgeKind = mod.isPenalty ? "negative" : mod.isFlexible ? "flexible" : "positive";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-testid": `race-mod-badge-${badgeKind}`,
										className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-bold font-mono-tabular ${badgeKind === "positive" ? "border-emerald-300 dark:border-emerald-700/60 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300" : badgeKind === "negative" ? "border-rose-300 dark:border-rose-700/60 bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300" : "border-sky-300 dark:border-sky-700/60 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300"}`,
										children: mod.label
									}, `${mod.key}-${idx}`);
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-slate-700 dark:text-slate-300",
								children: selectedRaceModifierSummary.inlineText
							}),
							selectedRaceModifierSummary.hintText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400",
								children: selectedRaceModifierSummary.hintText
							})
						]
					}),
					isVariantHuman5e14 && onChangeVariantHumanAbilities && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-slate-900 dark:text-slate-100",
							children: "Variant Human Ability Score Increases (+1 / +1)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: "Choose two different ability scores to each increase by +1 (PHB p. 31)."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								"aria-label": "Variant Human first +1 ability",
								"data-testid": "vh-primary-ability",
								value: vhPrimary,
								onChange: (e) => {
									const nextP = e.target.value;
									onChangeVariantHumanAbilities(nextP, vhSecondary === nextP ? ABILITY_ORDER$1.find((a) => a !== nextP) ?? "con" : vhSecondary);
								},
								className: "px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer",
								children: ABILITY_ORDER$1.map((ab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: ab,
									children: ["+1 ", SYSTEM_ABILITY_LABELS[ab]]
								}, ab))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								"aria-label": "Variant Human second +1 ability",
								"data-testid": "vh-secondary-ability",
								value: vhSecondary,
								onChange: (e) => {
									const nextS = e.target.value;
									onChangeVariantHumanAbilities(vhPrimary, nextS);
								},
								className: "px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer",
								children: ABILITY_ORDER$1.filter((ab) => ab !== vhPrimary).map((ab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: ab,
									children: ["+1 ", SYSTEM_ABILITY_LABELS[ab]]
								}, ab))
							})]
						})]
					}),
					needsFlexibleRacialBonus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-slate-900 dark:text-slate-100",
							children: [
								"Flexible ",
								systemLabel,
								" Ability Bonus (+2)"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: [
								"Choose which ability score receives your +2 ",
								systemLabel.toLowerCase(),
								" bonus."
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							"aria-label": "Flexible racial ability bonus",
							value: draft.humanBonusAbility ?? selectedClass.keyAbility,
							onChange: (e) => onChangeHumanBonusAbility(e.target.value),
							className: "px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer",
							children: ABILITY_ORDER$1.map((ab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: ab,
								children: ["+2 ", SYSTEM_ABILITY_LABELS[ab]]
							}, ab))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						"data-testid": "racial-traits-list",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
							children: [
								systemLabel,
								" Traits (",
								selectedRace.traits.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-3",
							children: selectedRace.traits.map((trait) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-bold text-slate-900 dark:text-slate-100",
									children: trait.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed",
									children: trait.summary
								})]
							}, trait.name))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-4 space-y-3",
						"data-testid": "step1-languages-panel",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-4 h-4 text-[#D99A32] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100",
									children: [
										"Languages (Auto-Assigned from ",
										systemLabel,
										" + INT Bonus)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-500 dark:text-slate-400",
									children: [
										languageCap.formulaLabel,
										" (Current INT:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular font-semibold text-slate-900 dark:text-slate-100",
											children: finalIntScore
										}),
										")"
									]
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-mono-tabular font-semibold text-slate-900 dark:text-slate-100",
								children: [
									currentLanguages.length,
									" / ",
									languageCap.totalMaxLanguages,
									" Languages"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: languageCatalog.map((lang) => {
								const isFixed = fixedLangSet.has(lang);
								const isSelected = isFixed || currentLanguages.includes(lang);
								const disabled = isFixed || !isSelected && optionalRemaining <= 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled,
									onClick: () => onToggleLanguage(lang),
									className: `px-2.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${isFixed ? "border-emerald-600/40 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 cursor-default" : isSelected ? "border-[#D99A32] bg-[#D99A32]/10 text-slate-900 dark:text-slate-100 cursor-pointer" : disabled ? "border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-[#242129] text-slate-400 dark:text-slate-600 cursor-not-allowed" : "border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500 cursor-pointer"}`,
									children: [
										isFixed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3" }) : isSelected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-[#D99A32]" }) : null,
										lang,
										isFixed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] opacity-80",
											children: "(Base)"
										})
									]
								}, lang);
							})
						})]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden",
			"data-testid": "class-dropdown-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start sm:items-center gap-3.5 min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-11 h-11 rounded-xl bg-[#D99A32]/10 border border-[#D99A32]/30 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-5 h-5 text-[#D99A32]" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "builder-class-select",
								className: "block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
								children: "Choose Class"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "builder-class-select",
								"data-testid": "class-select-dropdown",
								value: selectedClass.id,
								onChange: (e) => onSelectClass(e.target.value),
								className: "mt-1 w-full max-w-xl min-h-[44px] sm:min-h-0 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-display text-sm sm:text-lg font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#D99A32]/40 cursor-pointer",
								children: classesForSystem.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: c.id,
									children: [
										c.name,
										" (d",
										c.hitDie,
										")"
									]
								}, c.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400 mt-1.5",
								children: [
									"Hit Die d",
									selectedClass.hitDie,
									" · Primary Ability:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-slate-900 dark:text-slate-100",
										children: SYSTEM_ABILITY_LABELS[selectedClass.keyAbility]
									}),
									selectedClass.isFullCaster ? " · Full Spellcaster" : selectedClass.isHalfCaster ? " · Half Spellcaster" : " · Martial Class"
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "builder-level-select",
						className: "text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
						children: "Level"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "builder-level-select",
						"data-testid": "level-select-dropdown",
						value: draft.level,
						onChange: (e) => onChangeLevel(Number(e.target.value)),
						className: "min-h-[44px] sm:min-h-0 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono-tabular text-sm font-bold text-slate-900 dark:text-slate-100 cursor-pointer",
						children: Array.from({ length: 20 }, (_, i) => i + 1).map((lvl) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: lvl,
							children: ["Level ", lvl]
						}, lvl))
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-5 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-slate-700 dark:text-slate-300 leading-relaxed",
						children: [
							selectedClass.sourceBook,
							" (",
							selectedClass.sourceCode,
							")",
							draft.system !== "pf1e" && selectedClass.subclassLabel ? ` · ${selectedClass.subclassLabel}` : "",
							" ",
							"· Starting Armor: ",
							selectedClass.armorSetup.label,
							"."
						]
					}),
					draft.system !== "pf1e" && subclassesForClass.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-4 space-y-2",
						"data-testid": "subclass-selector-section",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								htmlFor: "builder-subclass-select",
								className: "text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 flex items-center gap-1.5",
								children: [isSubclassUnlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-[#D99A32]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-slate-400" }), "Subclass / Archetype"]
							}), !isSubclassUnlocked && minSubclassLevel !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-medium text-slate-500 dark:text-slate-400",
								children: ["Unlocks at Level ", minSubclassLevel]
							})]
						}), isSubclassUnlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							id: "builder-subclass-select",
							"data-testid": "subclass-select-dropdown",
							value: selectedSubclass?.id ?? "",
							onChange: (e) => onSelectSubclass(e.target.value),
							className: "w-full min-w-0 max-w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-900 dark:text-slate-100 cursor-pointer",
							children: subclassesForClass.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: sub.id,
								children: [
									sub.name,
									" (",
									sub.sourceCode,
									")"
								]
							}, sub.id))
						}), selectedSubclass && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-600 dark:text-slate-400 leading-relaxed",
							children: selectedSubclass.summary
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400 italic",
							children: [
								selectedClass.name,
								" chooses a subclass at Level ",
								minSubclassLevel,
								". Raise your character level to ",
								minSubclassLevel,
								"+ to unlock subclass selection and features."
							]
						})]
					}),
					gatedClass.unlockedChoices.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						"data-testid": "unlocked-class-choices",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-3.5 h-3.5 text-[#D99A32]" }),
								"Class Feature Selections (Unlocked up to Level ",
								draft.level,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: gatedClass.unlockedChoices.map((choice) => {
								const selectedVal = draft.selectedClassChoices?.[choice.key] ?? "";
								const chosenOpt = choice.options.find((o) => o.value === selectedVal);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-testid": `class-choice-${choice.key}`,
									className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3.5 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: `choice-${choice.key}`,
												className: "text-xs font-bold text-slate-900 dark:text-slate-100",
												children: choice.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400",
												children: [
													"Level ",
													choice.unlockLevel,
													" Feature"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											id: `choice-${choice.key}`,
											value: selectedVal,
											onChange: (e) => onChangeClassChoice(choice.key, e.target.value),
											className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-900 dark:text-slate-100 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "— Select Option —"
											}), choice.options.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: opt.value,
												children: opt.label
											}, opt.value))]
										}),
										chosenOpt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-slate-600 dark:text-slate-400 leading-relaxed",
											children: [chosenOpt.summary, chosenOpt.sourceCode ? ` (${chosenOpt.sourceCode})` : ""]
										})
									]
								}, choice.key);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						"data-testid": "unlocked-class-features-list",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
							children: [
								"Unlocked Class Features (Level 1–",
								draft.level,
								" ·",
								" ",
								gatedClass.unlockedFeatures.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-slate-200 dark:divide-slate-800 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900",
							children: gatedClass.unlockedFeatures.map((feat, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-bold text-slate-900 dark:text-slate-100",
										children: feat.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400",
										children: [
											"Lvl ",
											feat.level,
											" · ",
											feat.source
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed",
									children: feat.summary
								})]
							}, `${feat.name}-${feat.level}-${idx}`))
						})]
					}),
					gatedClass.lockedUpcomingFeatures.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowUpcomingFeatures((prev) => !prev),
							className: "w-full px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5" }),
									"Higher-Level Features (Locked until Level ",
									draft.level + 1,
									"+ ·",
									" ",
									gatedClass.lockedUpcomingFeatures.length,
									")"
								]
							}), showUpcomingFeatures ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4" })]
						}), showUpcomingFeatures && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-[#242129]",
							children: gatedClass.lockedUpcomingFeatures.map((f, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 py-2.5 opacity-75",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-slate-900 dark:text-slate-100",
										children: f.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-slate-500 dark:text-slate-400",
										children: ["Unlocks Lvl ", f.level]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
									children: f.summary
								})]
							}, `${f.name}-${f.level}-${idx}`))
						})]
					})
				]
			})]
		})]
	});
};
// src/components/builder/BuilderAbilitiesStep.tsx
var ABILITY_FULL_NAMES$2 = {
	str: "Strength",
	dex: "Dexterity",
	con: "Constitution",
	int: "Intelligence",
	wis: "Wisdom",
	cha: "Charisma"
};
var BuilderAbilitiesStep = ({ draft, selectedClass, editionBonuses, finalAbilities, rolledPool, slotAssignment, onChangeMethod, onAssignSlot, onRerollAll, onRerollSingleSet, onAutoAssignClassBest, onAdjustPointBuy, onSetManualAbility }) => {
	const { budget: pbBudget, min: pbMin, max: pbMax } = getPointBuyBudget(draft.system);
	const pbRemaining = pbBudget - getTotalPointBuySpent(draft.baseAbilities, draft.system);
	const isKeyAbility = (ab) => ab === selectedClass.keyAbility || ab === selectedClass.castingAbility;
	const poolValues = draft.abilityMethod === "rolled" ? rolledPool.map((r) => r.total) : STANDARD_ARRAY;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		"data-testid": "builder-abilities-step",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-4 sm:p-5 space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col md:flex-row md:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-bold text-slate-900 dark:text-slate-100",
						children: "Ability Scores"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
						children: [
							"Important abilities for",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-slate-900 dark:text-slate-100",
								children: selectedClass.name
							}),
							" are marked with",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-3 h-3 inline text-amber-500 fill-amber-500" }),
							". Choose a generation method and assign your base scores below."
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onAutoAssignClassBest,
						className: "px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5 whitespace-nowrap self-start md:self-auto cursor-pointer",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-[#D99A32]" }),
							"Optimize for ",
							selectedClass.name
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
					children: [
						[
							"standard-array",
							"Standard Array",
							"15, 14, 13, 12, 10, 8"
						],
						[
							"rolled",
							"Roll 4d6 Drop Lowest",
							"Reroll 1s automatically"
						],
						[
							"point-buy",
							"Point Buy",
							`${pbBudget} pt budget`
						],
						[
							"manual",
							"Manual Entry",
							"Enter any scores 3–20"
						]
					].map(([method, title, desc]) => {
						const active = draft.abilityMethod === method;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onChangeMethod(method),
							className: `p-3 rounded-lg border text-left transition-colors cursor-pointer ${active ? "border-[#D99A32] bg-[#D99A32]/8 dark:bg-[#D99A32]/15 text-slate-900 dark:text-slate-100" : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:border-slate-300 dark:hover:border-slate-700"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-slate-900 dark:text-slate-100",
								children: title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-500 dark:text-slate-400 mt-0.5",
								children: desc
							})]
						}, method);
					})
				}),
				draft.abilityMethod === "point-buy" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3 flex items-center justify-between text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-slate-500 dark:text-slate-400",
						children: [
							"Point Buy Budget (",
							pbMin,
							"–",
							pbMax,
							" base range)"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: `font-mono-tabular font-bold text-sm ${pbRemaining < 0 ? "text-red-500" : pbRemaining === 0 ? "text-[#16A34A] dark:text-[#4ADE80]" : "text-slate-900 dark:text-slate-100"}`,
						children: [
							pbRemaining,
							" / ",
							pbBudget,
							" points remaining"
						]
					})]
				}),
				draft.abilityMethod === "rolled" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3.5 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dices, { className: "w-4 h-4 text-[#D99A32]" }), "Rolled Pool (4d6, reroll 1s, drop lowest)"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onRerollAll,
							className: "px-3 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5" }), "Roll All 6"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 sm:grid-cols-6 gap-2",
						children: rolledPool.map((set, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono-tabular text-lg font-bold text-slate-900 dark:text-slate-100",
									children: set.total
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] font-mono-tabular text-slate-500 dark:text-slate-400",
									children: [
										"[",
										set.finalDice.join(", "),
										"]"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onRerollSingleSet(idx),
									className: "mt-1 text-[10px] font-semibold text-[#D99A32] hover:underline cursor-pointer",
									children: "Reroll"
								})
							]
						}, set.id))
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
			children: ABILITY_ORDER$1.map((ab) => {
				const base = draft.baseAbilities[ab];
				const bonus = editionBonuses[ab];
				const total = finalAbilities[ab];
				const mod = getAbilityMod(total);
				const important = isKeyAbility(ab);
				const isPrimary = ab === selectedClass.keyAbility;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": `ability-card-${ab}`,
					className: `bg-white dark:bg-slate-900 border shadow-sm rounded-xl p-4 space-y-3 ${important ? "border-amber-500/80 ring-1 ring-amber-500/40" : "border-slate-200 dark:border-slate-800"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-base font-bold text-slate-900 dark:text-slate-100",
									children: ABILITY_FULL_NAMES$2[ab]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-mono-tabular font-bold text-slate-500 dark:text-slate-400",
									children: [
										"(",
										SYSTEM_ABILITY_LABELS[ab],
										")"
									]
								})]
							}), important && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1 mt-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-3 h-3 fill-current" }), isPrimary ? `Key ${selectedClass.name} Ability` : `${selectedClass.name} Casting Ability`]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
									children: "Modifier"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									"data-testid": `ability-mod-${ab}`,
									className: "font-mono-tabular text-2xl font-extrabold text-[#16A34A] dark:text-[#4ADE80] leading-none mt-0.5",
									children: formatSigned(mod)
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: draft.abilityMethod === "standard-array" || draft.abilityMethod === "rolled" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-[11px] font-semibold text-slate-500 dark:text-slate-400",
							children: ["Base Score", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								"aria-label": `${ABILITY_FULL_NAMES$2[ab]} base score`,
								value: slotAssignment[ab],
								onChange: (e) => onAssignSlot(ab, Number(e.target.value)),
								className: "mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono-tabular text-sm font-bold text-slate-900 dark:text-slate-100 cursor-pointer",
								children: poolValues.map((val, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: idx,
									children: [
										val,
										" (Slot #",
										idx + 1,
										")"
									]
								}, `${ab}-slot-${idx}`))
							})]
						}) : draft.abilityMethod === "point-buy" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] px-3 py-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: base <= pbMin,
									onClick: () => onAdjustPointBuy(ab, -1),
									className: "w-8 h-8 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-bold text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer",
									children: "−"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono-tabular text-base font-bold text-slate-900 dark:text-slate-100",
										children: base
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] font-mono-tabular text-slate-500 dark:text-slate-400",
										children: [
											"Cost: ",
											getPointBuyCost(base, draft.system),
											" pts"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: base >= pbMax,
									onClick: () => onAdjustPointBuy(ab, 1),
									className: "w-8 h-8 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-bold text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer",
									children: "+"
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-[11px] font-semibold text-slate-500 dark:text-slate-400",
							children: ["Manual Base Score (3–20)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 3,
								max: 20,
								value: base,
								onChange: (e) => onSetManualAbility(ab, Math.max(3, Math.min(20, Number(e.target.value) || 10))),
								className: "mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono-tabular text-sm font-bold text-slate-900 dark:text-slate-100"
							})]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-mono-tabular",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: [
									"Base ",
									base,
									bonus !== 0 ? ` ${formatSigned(bonus)} bonus` : ""
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-slate-900 dark:text-slate-100",
								children: ["Total ", total]
							})]
						})
					]
				}, ab);
			})
		})]
	});
};
// src/components/builder/BuilderBasicDetailsStep.tsx
var ALIGNMENT_OPTIONS = [
	"Lawful Good",
	"Neutral Good",
	"Chaotic Good",
	"Lawful Neutral",
	"True Neutral",
	"Chaotic Neutral",
	"Lawful Evil",
	"Neutral Evil",
	"Chaotic Evil"
];
var BuilderBasicDetailsStep = ({ draft, backgroundsForSystem, selectedBg, selectedClass, onUpdateDraft, onSelectBackground, onRollLevelHp }) => {
	const showRolledHp = draft.preferences?.hpMode === "rolled" && draft.level > 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		"data-testid": "builder-details-step",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-4 sm:p-5 space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-10 h-10 rounded-xl bg-[#D99A32]/10 border border-[#D99A32]/30 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-5 h-5 text-[#D99A32]" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-bold text-slate-900 dark:text-slate-100",
						children: "Basic Details"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500 dark:text-slate-400",
						children: "Set your character’s name, portrait, physical profile, alignment, and origin."
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-12 gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "builder-character-name",
								className: "block text-xs font-bold text-slate-900 dark:text-slate-100 mb-1",
								children: "Character Name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "builder-character-name",
								"data-testid": "character-name-input",
								type: "text",
								value: draft.name,
								onChange: (e) => onUpdateDraft({ name: e.target.value }),
								placeholder: "e.g., Valeros Ironblade, Lyra Dawnstar...",
								className: "w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "builder-alignment",
								className: "block text-xs font-bold text-slate-900 dark:text-slate-100 mb-1",
								children: "Alignment"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "builder-alignment",
								value: draft.alignment,
								onChange: (e) => onUpdateDraft({ alignment: e.target.value }),
								className: "w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 cursor-pointer",
								children: ALIGNMENT_OPTIONS.map((al) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: al,
									children: al
								}, al))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-slate-900 dark:text-slate-100 mb-1",
								children: "Age"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: draft.age,
								onChange: (e) => onUpdateDraft({ age: e.target.value }),
								placeholder: "25",
								className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-slate-900 dark:text-slate-100 mb-1",
								children: "Height"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: draft.height,
								onChange: (e) => onUpdateDraft({ height: e.target.value }),
								placeholder: "5 ft 10 in",
								className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-slate-900 dark:text-slate-100 mb-1",
								children: "Weight"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: draft.weight,
								onChange: (e) => onUpdateDraft({ weight: e.target.value }),
								placeholder: "165 lbs",
								className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-slate-900 dark:text-slate-100 mb-1",
								children: "Deity / Faith (Optional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: draft.deity,
								onChange: (e) => onUpdateDraft({ deity: e.target.value }),
								placeholder: draft.system === "pf2e" ? "Sarenrae, Desna, Torag..." : "Pelor, Selûne, Tymora...",
								className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-slate-900 dark:text-slate-100 mb-1",
								children: "Homeland / Region (Optional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: draft.homeland,
								onChange: (e) => onUpdateDraft({ homeland: e.target.value }),
								placeholder: "Waterdeep, Absalom, Varisia...",
								className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
							})]
						})
					]
				}),
				draft.system === "pf1e" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-bold text-slate-900 dark:text-slate-100",
						children: [
							"PF1e Favored Class Bonus (",
							selectedClass.name,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500 dark:text-slate-400",
						children: "Gain +1 Hit Point or +1 Skill Rank at every level in your favored class."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onUpdateDraft({ favoredClassBonus: "hp" }),
							className: `px-3 py-1.5 text-xs font-semibold cursor-pointer ${draft.favoredClassBonus === "hp" ? "bg-[#1A1820] text-white" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,
							children: "+1 HP / Lvl"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onUpdateDraft({ favoredClassBonus: "skill" }),
							className: `px-3 py-1.5 text-xs font-semibold cursor-pointer ${draft.favoredClassBonus === "skill" ? "bg-[#1A1820] text-white" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,
							children: "+1 Skill Rank / Lvl"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold text-slate-900 dark:text-slate-100",
						children: "Character Portrait"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2.5",
						children: PORTRAIT_OPTIONS.map((p) => {
							const active = draft.portraitUrl === p.url;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onUpdateDraft({ portraitUrl: p.url }),
								className: `flex items-center gap-2 pr-3 pl-1 py-1 rounded-lg border transition-colors cursor-pointer ${active ? "border-[#D99A32] bg-[#D99A32]/10 text-slate-900 dark:text-slate-100" : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: p.url,
									alt: p.label,
									className: "w-8 h-8 rounded object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold",
									children: p.label
								})]
							}, p.url);
						})
					})]
				}),
				showRolledHp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-4 space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dices, { className: "w-4 h-4 text-[#D99A32]" }),
							"Rolled Hit Die per Level (d",
							selectedClass.hitDie,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2",
						children: Array.from({ length: draft.level - 1 }, (_, i) => i + 2).map((lvl) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold text-slate-500 dark:text-slate-400",
									children: ["L", lvl]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 1,
									max: selectedClass.hitDie,
									value: draft.customHpByLevel?.[lvl] ?? Math.floor(selectedClass.hitDie / 2) + 1,
									onChange: (e) => onUpdateDraft({ customHpByLevel: {
										...draft.customHpByLevel ?? {},
										[lvl]: Math.max(1, Math.min(selectedClass.hitDie, Number(e.target.value) || 1))
									} }),
									className: "w-10 text-center font-mono-tabular font-bold bg-transparent text-slate-900 dark:text-slate-100"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onRollLevelHp(lvl),
									className: "text-[10px] font-bold text-[#D99A32] hover:underline cursor-pointer",
									children: "Roll"
								})
							]
						}, lvl))
					})]
				})
			]
		}), backgroundsForSystem.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden",
			"data-testid": "background-dropdown-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start sm:items-center gap-3.5 min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-11 h-11 rounded-xl bg-[#D99A32]/10 border border-[#D99A32]/30 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5 text-[#D99A32]" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "builder-background-select",
								className: "block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
								children: "Choose Background & Origin"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "builder-background-select",
								"data-testid": "background-select-dropdown",
								value: selectedBg?.id ?? "",
								onChange: (e) => onSelectBackground(e.target.value),
								className: "mt-1 w-full max-w-xl rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-display text-lg font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#D99A32]/40 cursor-pointer",
								children: backgroundsForSystem.map((bg) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: bg.id,
									children: [
										bg.name,
										" (",
										bg.sourceCode,
										")"
									]
								}, bg.id))
							}),
							selectedBg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400 mt-1.5",
								children: [selectedBg.sourceBook, selectedBg.originFeat ? ` · Origin Feat: ${selectedBg.originFeat}` : ""]
							})
						]
					})]
				})
			}), selectedBg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-slate-700 dark:text-slate-300 leading-relaxed",
						children: selectedBg.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-3 text-xs",
						children: [
							selectedBg.trainedSkills.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
									children: "Granted Skills"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-slate-900 dark:text-slate-100 font-semibold mt-1",
									children: selectedBg.trainedSkills.map((s) => s.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ")).join(", ")
								})]
							}),
							selectedBg.toolProficiencies && selectedBg.toolProficiencies.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
									children: "Tool Proficiencies"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-slate-900 dark:text-slate-100 font-semibold mt-1",
									children: selectedBg.toolProficiencies.join(", ")
								})]
							}),
							selectedBg.languagesGranted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
									children: "Languages Granted"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-slate-900 dark:text-slate-100 font-semibold mt-1",
									children: selectedBg.languagesGranted
								})]
							}),
							selectedBg.startingEquipment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
									children: "Starting Equipment"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-slate-600 dark:text-slate-400 mt-1 leading-relaxed",
									children: selectedBg.startingEquipment
								})]
							}),
							selectedBg.featureName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "md:col-span-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
									children: ["Background Feature: ", selectedBg.featureName]
								})
							})
						]
					}),
					draft.system === "5e-2024" && selectedBg.abilityOptions.length >= 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-slate-900 dark:text-slate-100",
									children: "2024 Background Ability Score Bonuses"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onUpdateDraft({ bgAbilitySpread: "2-1" }),
										className: `px-3 py-1 text-xs font-semibold cursor-pointer ${(draft.bgAbilitySpread ?? "2-1") === "2-1" ? "bg-[#1A1820] text-white" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,
										children: "+2 / +1"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onUpdateDraft({ bgAbilitySpread: "1-1-1" }),
										className: `px-3 py-1 text-xs font-semibold cursor-pointer ${draft.bgAbilitySpread === "1-1-1" ? "bg-[#1A1820] text-white" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,
										children: "+1 / +1 / +1"
									})]
								})]
							}),
							(draft.bgAbilitySpread ?? "2-1") === "2-1" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "text-xs text-slate-500 dark:text-slate-400",
									children: ["+2 Ability", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: draft.bgPrimaryAbility ?? selectedBg.abilityOptions[0],
										onChange: (e) => onUpdateDraft({ bgPrimaryAbility: e.target.value }),
										className: "mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer",
										children: selectedBg.abilityOptions.map((ab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: ab,
											children: ["+2 ", SYSTEM_ABILITY_LABELS[ab]]
										}, ab))
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "text-xs text-slate-500 dark:text-slate-400",
									children: ["+1 Ability", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: draft.bgSecondaryAbility ?? selectedBg.abilityOptions.find((a) => a !== (draft.bgPrimaryAbility ?? selectedBg.abilityOptions[0])) ?? selectedBg.abilityOptions[1],
										onChange: (e) => onUpdateDraft({ bgSecondaryAbility: e.target.value }),
										className: "mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer",
										children: selectedBg.abilityOptions.filter((ab) => ab !== (draft.bgPrimaryAbility ?? selectedBg.abilityOptions[0])).map((ab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: ab,
											children: ["+1 ", SYSTEM_ABILITY_LABELS[ab]]
										}, ab))
									})]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400",
								children: [
									"Applies +1 to each of:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-slate-900 dark:text-slate-100",
										children: selectedBg.abilityOptions.slice(0, 3).map((a) => SYSTEM_ABILITY_LABELS[a]).join(", ")
									}),
									"."
								]
							}),
							selectedBg.originFeat === "Choose Any Origin Feat" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs text-slate-500 dark:text-slate-400 pt-1",
								children: ["Select Origin Feat (2014→2024 Compatibility)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: draft.customOriginFeat ?? "Alert",
									onChange: (e) => onUpdateDraft({ customOriginFeat: e.target.value }),
									className: "mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer",
									children: ORIGIN_FEATS_2024.map((feat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: feat.name,
										children: [
											feat.name,
											" — ",
											feat.summary
										]
									}, feat.name))
								})]
							})
						]
					}),
					draft.system === "pf2e" && selectedBg.abilityOptions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold text-slate-900 dark:text-slate-100",
							children: "PF2e Background Ability Boost (+2)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: draft.bgPrimaryAbility ?? selectedBg.abilityOptions[0],
							onChange: (e) => onUpdateDraft({ bgPrimaryAbility: e.target.value }),
							className: "px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer",
							children: selectedBg.abilityOptions.map((ab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: ab,
								children: ["+2 ", SYSTEM_ABILITY_LABELS[ab]]
							}, ab))
						})]
					})
				]
			})]
		})]
	});
};
// src/engine/equipmentTableHelpers.ts
var ARMOR_BOOK_GROUPS = [
	{
		id: "light",
		label: "Light Armor"
	},
	{
		id: "medium",
		label: "Medium Armor"
	},
	{
		id: "heavy",
		label: "Heavy Armor"
	},
	{
		id: "shield",
		label: "Shields"
	}
];
var WEAPON_BOOK_GROUPS = [
	{
		id: "simple-melee",
		label: "Simple Melee Weapons"
	},
	{
		id: "simple-ranged",
		label: "Simple Ranged Weapons"
	},
	{
		id: "martial-melee",
		label: "Martial Melee Weapons"
	},
	{
		id: "martial-ranged",
		label: "Martial Ranged Weapons"
	}
];
var GEAR_BOOK_GROUPS = [
	{
		id: "packs",
		label: "Equipment Packs"
	},
	{
		id: "tools-kits",
		label: "Tools & Kits"
	},
	{
		id: "magic-potions",
		label: "Potions & Wondrous Items"
	},
	{
		id: "gear",
		label: "Adventuring Gear"
	}
];
var SIMPLE_MELEE_KEYWORDS = [
	"club",
	"dagger",
	"greatclub",
	"handaxe",
	"javelin",
	"light hammer",
	"mace",
	"quarterstaff",
	"sickle",
	"spear",
	"unarmed",
	"gauntlet",
	"morningstar"
];
var SIMPLE_RANGED_KEYWORDS = [
	"light crossbow",
	"shortbow",
	"dart",
	"sling"
];
var MARTIAL_RANGED_KEYWORDS = [
	"longbow",
	"heavy crossbow",
	"hand crossbow",
	"blowgun",
	"net",
	"oathbow",
	"musket",
	"pistol",
	"composite",
	"repeating crossbow"
];
function formatCost(costGp) {
	if (!Number.isFinite(costGp) || costGp <= 0) return "—";
	return `${costGp.toLocaleString()} gp`;
}
function formatWeight(weightLb) {
	if (typeof weightLb !== "number" || !Number.isFinite(weightLb) || weightLb <= 0) return "—";
	return `${Math.round(weightLb * 10) / 10} lb.`;
}
/**
* Computes the total AC addition granted by currently equipped armor and shield.
*/
function computeArmorAcAddition(inventory, system) {
	const equippedArmor = inventory.find((item) => item.category === "armor" && item.equipped);
	const equippedShield = inventory.find((item) => item.category === "shield" && item.equipped);
	let armorBonus = 0;
	if (equippedArmor?.armorStats) armorBonus = system === "pf2e" ? Math.max(0, equippedArmor.armorStats.itemBonus) : Math.max(0, equippedArmor.armorStats.baseAc - 10);
	else if (equippedArmor) {
		const acMatch = (equippedArmor.summary ?? "").match(/AC\s*(\d+)/i);
		if (acMatch) armorBonus = Math.max(0, Number(acMatch[1]) - 10);
	}
	const shieldBonus = equippedShield ? Math.max(0, equippedShield.shieldBonus ?? 2) : 0;
	const totalAddition = armorBonus + shieldBonus;
	const parts = [];
	if (equippedArmor) parts.push(`${equippedArmor.name} +${armorBonus}`);
	if (equippedShield) parts.push(system === "pf2e" ? `${equippedShield.name} +${shieldBonus} (Raised)` : `${equippedShield.name} +${shieldBonus}`);
	return {
		armorBonus,
		shieldBonus,
		totalAddition,
		armorName: equippedArmor?.name ?? null,
		shieldName: equippedShield?.name ?? null,
		displayBadge: `+${totalAddition} AC`,
		breakdownText: parts.length > 0 ? parts.join(" · ") : "Unarmored (+0 from armor/shield)"
	};
}
/**
* Classifies an armor or shield item into its physical-rulebook table group.
*/
function classifyArmorSubcategory(item) {
	if (item.category === "shield") return "shield";
	const cat = item.armorStats?.armorCategory;
	if (cat === "light" || cat === "medium" || cat === "heavy") return cat;
	const hay = `${item.name} ${item.summary}`.toLowerCase();
	if (hay.includes("shield") || hay.includes("buckler")) return "shield";
	if (hay.includes("heavy") || hay.includes("plate") && !hay.includes("half plate") && !hay.includes("breastplate") || hay.includes("splint") || hay.includes("chain mail") || hay.includes("ring mail")) return "heavy";
	if (hay.includes("medium") || hay.includes("half plate") || hay.includes("breastplate") || hay.includes("scale") || hay.includes("chain shirt") || hay.includes("hide") || hay.includes("elven chain")) return "medium";
	return "light";
}
/**
* Classifies a weapon item into its physical-rulebook table group
* (Simple Melee, Simple Ranged, Martial Melee, Martial Ranged).
*/
function classifyWeaponSubcategory(item) {
	const stats = item.weaponStats ?? item.weaponTemplate;
	const lowerName = item.name.toLowerCase();
	const lowerSummary = (item.summary || "").toLowerCase();
	if (Boolean(stats?.isRanged) || lowerSummary.includes("ranged") || SIMPLE_RANGED_KEYWORDS.some((k) => lowerName.includes(k)) || MARTIAL_RANGED_KEYWORDS.some((k) => lowerName.includes(k))) {
		if (SIMPLE_RANGED_KEYWORDS.some((k) => lowerName.includes(k)) && !lowerName.includes("heavy crossbow") && !lowerName.includes("longbow")) return "simple-ranged";
		if (lowerSummary.includes("simple")) return "simple-ranged";
		return "martial-ranged";
	}
	if (SIMPLE_MELEE_KEYWORDS.some((k) => lowerName.includes(k)) || lowerSummary.includes("simple")) return "simple-melee";
	return "martial-melee";
}
function classifyGearSubcategory(item) {
	const hay = `${item.name} ${item.summary}`.toLowerCase();
	if (hay.includes("pack")) return "packs";
	if (hay.includes("kit") || hay.includes("tools") || hay.includes("supplies")) return "tools-kits";
	if (hay.includes("potion") || hay.includes("cloak") || hay.includes("ring") || hay.includes("amulet") || hay.includes("belt") || hay.includes("headband") || hay.includes("boots") || hay.includes("bag of holding") || hay.includes("attunement") || hay.includes("rare") || hay.includes("uncommon") || hay.includes("wand") || hay.includes("staff") || item.costGp >= 100) return "magic-potions";
	return "gear";
}
/**
* Formats an armor or shield item into authentic physical-rulebook table columns.
*/
function getRulebookArmorDetails(item, system) {
	const group = classifyArmorSubcategory(item);
	const groupLabel = ARMOR_BOOK_GROUPS.find((g) => g.id === group)?.label ?? "Armor";
	const lowerName = item.name.toLowerCase();
	const lowerSummary = (item.summary || "").toLowerCase();
	if (group === "shield") {
		const bonus = Math.max(1, item.shieldBonus ?? 2);
		return {
			group,
			groupLabel,
			acDisplay: system === "pf2e" ? `+${bonus} (Raise)` : `+${bonus}`,
			acAddition: bonus,
			strengthReq: "—",
			maxDexText: "—",
			stealthText: lowerName.includes("tower") ? "Check -10" : "—",
			weightText: formatWeight(item.weightLb),
			costText: formatCost(item.costGp),
			description: item.summary || `+${bonus} bonus to Armor Class.`
		};
	}
	const baseAc = item.armorStats?.baseAc ?? 11;
	const maxDex = item.armorStats?.maxDex ?? (group === "heavy" ? 0 : group === "medium" ? 2 : null);
	const itemBonus = item.armorStats?.itemBonus ?? Math.max(0, baseAc - 10);
	const acAddition = system === "pf2e" ? itemBonus : Math.max(0, baseAc - 10);
	let acDisplay;
	if (system === "pf2e") acDisplay = `+${itemBonus} AC`;
	else if (system === "pf1e") acDisplay = `+${Math.max(0, baseAc - 10)} AC`;
	else if (maxDex === 0) acDisplay = `${baseAc}`;
	else if (maxDex !== null) acDisplay = `${baseAc} + Dex (max ${maxDex})`;
	else acDisplay = `${baseAc} + Dex`;
	const maxDexText = maxDex === 0 ? "+0" : maxDex !== null ? `+${maxDex}` : "Unlimited";
	let strengthReq = "—";
	const strMatch = (item.summary ?? "").match(/STR\s*(\d+)/i);
	if (strMatch) strengthReq = `Str ${strMatch[1]}`;
	else if (!lowerName.includes("mithral")) {
		if (lowerName.includes("plate") && group === "heavy") strengthReq = "Str 15";
		else if (lowerName.includes("splint")) strengthReq = "Str 15";
		else if (lowerName.includes("chain mail")) strengthReq = "Str 13";
	}
	let stealthText = "—";
	if (!(lowerSummary.includes("no stealth") || lowerName.includes("mithral"))) {
		if (lowerSummary.includes("stealth disadvantage") || lowerName.includes("padded") || lowerName.includes("scale mail") || lowerName.includes("half plate") || group === "heavy") stealthText = system === "pf1e" || system === "pf2e" ? group === "heavy" ? "ACP -5" : "ACP -2" : "Disadvantage";
	}
	return {
		group,
		groupLabel,
		acDisplay,
		acAddition,
		strengthReq,
		maxDexText,
		stealthText,
		weightText: formatWeight(item.weightLb),
		costText: formatCost(item.costGp),
		description: item.summary || `${groupLabel} (${acDisplay})`
	};
}
/**
* Formats a weapon item into authentic physical-rulebook table columns.
*/
function getRulebookWeaponDetails(item, system) {
	const group = classifyWeaponSubcategory(item);
	const groupLabel = WEAPON_BOOK_GROUPS.find((g) => g.id === group)?.label ?? "Weapons";
	const stats = item.weaponStats ?? item.weaponTemplate;
	const damageText = `${stats?.damageDice ?? "1d6"}${stats?.magicBonus && stats.magicBonus > 0 ? `+${stats.magicBonus}` : ""} ${stats?.damageType ?? "slashing"}`;
	const lowerName = item.name.toLowerCase();
	const exactCatalogWeapon = EQUIPMENT_CATALOG.find((c) => c.category === "weapon" && c.name.toLowerCase() === lowerName);
	const rootBaseWeapon = EQUIPMENT_CATALOG.filter((c) => c.category === "weapon" && c.name.toLowerCase() !== lowerName && !c.name.startsWith("+") && c.name.length >= 4 && lowerName.endsWith(` ${c.name.toLowerCase()}`)).sort((a, b) => b.name.length - a.name.length)[0];
	const baseCatalogWeapon = exactCatalogWeapon ?? rootBaseWeapon;
	const combinedSource = `${item.summary || ""} ${exactCatalogWeapon?.summary ?? ""} ${rootBaseWeapon?.summary ?? ""}`;
	const scrubbedLower = combinedSource.toLowerCase().replace(/\b(bright|dim|sun|torch|fire|flame)\s*light\b/g, "").replace(/\bsunlight\b/g, "");
	const props = [];
	const seen = /* @__PURE__ */ new Set();
	const pushProp = (p) => {
		const key = p.toLowerCase();
		if (!seen.has(key)) {
			seen.add(key);
			props.push(p);
		}
	};
	if (stats?.isFinesse || /\bfinesse\b/.test(scrubbedLower)) pushProp("Finesse");
	if (/\blight\b/.test(scrubbedLower)) pushProp("Light");
	if (/\bheavy\b/.test(scrubbedLower)) pushProp("Heavy");
	if (/\btwo-handed\b/.test(scrubbedLower)) pushProp("Two-Handed");
	if (/\breach\b/.test(scrubbedLower)) pushProp("Reach");
	if (/\bloading\b/.test(scrubbedLower)) pushProp("Loading");
	const versatileMatch = combinedSource.match(/Versatile\s*\([^)]+\)/i);
	if (versatileMatch) pushProp(versatileMatch[0]);
	const thrownMatch = combinedSource.match(/Thrown\s*(?:\([^)]+\))?/i);
	if (thrownMatch) pushProp(thrownMatch[0].trim());
	const rangedMatch = combinedSource.match(/Ranged\s*\([^)]+\)/i);
	if (rangedMatch) pushProp(rangedMatch[0].replace(/^Ranged/i, "Ammunition"));
	else if (stats?.isRanged && !thrownMatch) pushProp("Ammunition");
	if (system === "pf2e" && stats?.isAgile) pushProp("Agile");
	if (stats?.magicBonus && stats.magicBonus > 0) pushProp(`Magic +${stats.magicBonus}`);
	if (/\battunement\b/i.test(item.summary || "")) pushProp("Attunement");
	let masteryOrCritLabel = "Mastery";
	let masteryOrCritText = "—";
	if (system === "5e-2024") {
		masteryOrCritLabel = "Mastery";
		masteryOrCritText = stats?.mastery || exactCatalogWeapon?.weaponTemplate?.mastery || rootBaseWeapon?.weaponTemplate?.mastery || "—";
	} else if (system === "pf1e") {
		masteryOrCritLabel = "Critical";
		const range = stats?.critRange ?? exactCatalogWeapon?.weaponTemplate?.critRange ?? rootBaseWeapon?.weaponTemplate?.critRange ?? "20";
		const mult = stats?.critMult ?? exactCatalogWeapon?.weaponTemplate?.critMult ?? rootBaseWeapon?.weaponTemplate?.critMult ?? 2;
		masteryOrCritText = range === "20" ? `×${mult}` : `${range}/×${mult}`;
	} else if (system === "pf2e") {
		masteryOrCritLabel = "Traits";
		masteryOrCritText = [
			stats?.isAgile ? "Agile" : "",
			stats?.isFinesse ? "Finesse" : "",
			stats?.isRanged ? "Ranged" : "Melee"
		].filter(Boolean).join(", ") || "—";
	} else {
		masteryOrCritLabel = "Ability";
		masteryOrCritText = (stats?.ability ?? "str").toUpperCase();
	}
	const effectiveCost = item.costGp > 0 ? item.costGp : baseCatalogWeapon?.costGp ?? 0;
	return {
		group,
		groupLabel,
		damageText,
		propertiesText: props.length > 0 ? props.join(", ") : "—",
		masteryOrCritLabel,
		masteryOrCritText,
		weightText: formatWeight(item.weightLb ?? baseCatalogWeapon?.weightLb),
		costText: formatCost(effectiveCost),
		description: item.summary || `${damageText} (${groupLabel})`
	};
}
function groupArmorItemsByBookCategory(items) {
	return ARMOR_BOOK_GROUPS.map((group) => ({
		id: group.id,
		label: group.label,
		items: items.filter((item) => classifyArmorSubcategory(item) === group.id)
	})).filter((g) => g.items.length > 0);
}
function groupWeaponItemsByBookCategory(items) {
	return WEAPON_BOOK_GROUPS.map((group) => ({
		id: group.id,
		label: group.label,
		items: items.filter((item) => classifyWeaponSubcategory(item) === group.id)
	})).filter((g) => g.items.length > 0);
}
function groupGearItemsByBookCategory(items) {
	return GEAR_BOOK_GROUPS.map((group) => ({
		id: group.id,
		label: group.label,
		items: items.filter((item) => classifyGearSubcategory(item) === group.id)
	})).filter((g) => g.items.length > 0);
}
// src/components/EquipmentCatalogPicker.tsx
var EquipmentCatalogPicker = ({ system, catalogItems, selectedId, onSelectId, searchQuery, onChangeSearch, pickerLabel, searchPlaceholder, addButtonLabel, onAddItem, disabledAdd = false, disabledReason, mode, selectTestId, previewTestId, addButtonTestId }) => {
	const filtered = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		if (!q) return catalogItems;
		return catalogItems.filter((item) => `${item.name} ${item.category} ${item.summary}`.toLowerCase().includes(q));
	}, [catalogItems, searchQuery]);
	const activeItem = (0, import_react.useMemo)(() => filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? null, [filtered, selectedId]);
	const groupedOptions = (0, import_react.useMemo)(() => {
		if (mode === "armor-shield") return groupArmorItemsByBookCategory(filtered).map((g) => ({
			label: g.label,
			items: g.items
		}));
		if (mode === "weapon") return groupWeaponItemsByBookCategory(filtered).map((g) => ({
			label: g.label,
			items: g.items
		}));
		if (mode === "gear") return groupGearItemsByBookCategory(filtered).map((g) => ({
			label: g.label,
			items: g.items
		}));
		const armorGroups = groupArmorItemsByBookCategory(filtered.filter((i) => i.category === "armor" || i.category === "shield")).map((g) => ({
			label: `Armor — ${g.label}`,
			items: g.items
		}));
		const weaponGroups = groupWeaponItemsByBookCategory(filtered.filter((i) => i.category === "weapon")).map((g) => ({
			label: `Weapons — ${g.label}`,
			items: g.items
		}));
		const gearGroups = groupGearItemsByBookCategory(filtered.filter((i) => i.category === "gear")).map((g) => ({
			label: `Gear — ${g.label}`,
			items: g.items
		}));
		return [
			...armorGroups,
			...weaponGroups,
			...gearGroups
		];
	}, [filtered, mode]);
	const renderIcon = (item) => {
		if (item?.category === "weapon" || mode === "weapon") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-5 h-5 text-[#D99A32]" });
		if (item?.category === "armor" || item?.category === "shield" || mode === "armor-shield") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-5 h-5 text-[#D99A32]" });
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Backpack, { className: "w-5 h-5 text-[#D99A32]" });
	};
	const armorPreview = activeItem && (activeItem.category === "armor" || activeItem.category === "shield") ? getRulebookArmorDetails(activeItem, system) : null;
	const weaponPreview = activeItem && activeItem.category === "weapon" ? getRulebookWeaponDetails(activeItem, system) : null;
	const dynamicAddLabel = (0, import_react.useMemo)(() => {
		if (!activeItem || mode !== "all") return addButtonLabel;
		if (activeItem.category === "armor" || activeItem.category === "shield") return "Add to Armor";
		if (activeItem.category === "weapon") return "Add to Weapons";
		return "Add to Backpack";
	}, [
		activeItem,
		mode,
		addButtonLabel
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-4 border-b border-slate-200 dark:border-slate-800 space-y-2.5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-10 h-10 rounded-xl bg-[#D99A32]/10 border border-[#D99A32]/30 flex items-center justify-center shrink-0 mt-0.5",
					children: renderIcon(activeItem)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1 space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
							children: pickerLabel
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full sm:w-60 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "search",
								"aria-label": `Filter ${pickerLabel}`,
								value: searchQuery,
								onChange: (e) => onChangeSearch(e.target.value),
								placeholder: searchPlaceholder,
								className: "w-full pl-8 pr-3 py-1 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						"aria-label": pickerLabel,
						"data-testid": selectTestId,
						value: activeItem?.id ?? "",
						onChange: (e) => onSelectId(e.target.value),
						disabled: filtered.length === 0,
						className: "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 font-display text-base font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#D99A32]/40 cursor-pointer disabled:opacity-50",
						children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "No matching items"
						}) : groupedOptions.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
							label: group.label,
							children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: item.id,
								children: [
									item.name,
									" — ",
									item.costGp.toLocaleString(),
									" gp",
									typeof item.weightLb === "number" && item.weightLb > 0 ? ` (${item.weightLb} lb.)` : ""
								]
							}, item.id))
						}, group.label))
					})]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-testid": previewTestId,
			className: "p-4 bg-slate-50/70 dark:bg-[#1A1820] space-y-4",
			children: !activeItem ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-slate-500 dark:text-slate-400 py-2",
				children: [
					"No catalog items match “",
					searchQuery,
					"”. Clear the search filter or create a custom item."
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-baseline justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display text-base font-bold text-slate-900 dark:text-slate-100",
							children: activeItem.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: armorPreview ? armorPreview.groupLabel : weaponPreview ? weaponPreview.groupLabel : "Adventuring Gear & Equipment"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 text-xs font-mono-tabular text-slate-600 dark:text-slate-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold text-amber-700 dark:text-amber-400",
									children: [activeItem.costGp.toLocaleString(), " gp"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: typeof activeItem.weightLb === "number" && activeItem.weightLb > 0 ? `${activeItem.weightLb} lb.` : "Negligible weight" })
							]
						})]
					}),
					armorPreview && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2.5 border-t border-slate-200 dark:border-slate-800 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
								children: "Armor Class (AC)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono-tabular font-bold text-slate-900 dark:text-slate-100 mt-0.5",
								children: armorPreview.acDisplay
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
								children: "AC Addition"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-mono-tabular font-bold text-emerald-700 dark:text-emerald-400 mt-0.5",
								children: [
									"+",
									armorPreview.acAddition,
									" AC"
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
								children: system === "pf1e" || system === "pf2e" ? "Max DEX" : "Strength"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono-tabular font-semibold text-slate-900 dark:text-slate-100 mt-0.5",
								children: system === "pf1e" || system === "pf2e" ? armorPreview.maxDexText : armorPreview.strengthReq
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
								children: system === "pf1e" || system === "pf2e" ? "Check Penalty" : "Stealth"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-semibold text-slate-900 dark:text-slate-100 mt-0.5",
								children: armorPreview.stealthText
							})] })
						]
					}),
					weaponPreview && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2.5 border-t border-slate-200 dark:border-slate-800 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
								children: "Damage"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono-tabular font-bold text-slate-900 dark:text-slate-100 mt-0.5",
								children: weaponPreview.damageText
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
									children: "Properties"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-semibold text-slate-900 dark:text-slate-100 mt-0.5",
									children: weaponPreview.propertiesText
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
								children: weaponPreview.masteryOrCritLabel
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono-tabular font-semibold text-slate-900 dark:text-slate-100 mt-0.5",
								children: weaponPreview.masteryOrCritText
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-200 dark:border-slate-800",
						children: activeItem.summary
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-slate-500 dark:text-slate-400",
					children: disabledAdd && disabledReason ? disabledReason : `Ready to add ${activeItem.name} (${activeItem.costGp.toLocaleString()} gp).`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": addButtonTestId,
					disabled: disabledAdd,
					onClick: () => onAddItem(activeItem),
					className: "min-h-[38px] px-4 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] disabled:opacity-40 text-[#111014] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), dynamicAddLabel]
				})]
			})] })
		})]
	});
};
// src/components/builder/BuilderEquipmentBlocks.tsx
var BLOCK_CONFIGS = [
	{
		id: "armor",
		title: "Armor & Shields",
		addHeaderLabel: "Add Armor / Shield",
		addConfirmLabel: "Add to Armor",
		pickerLabel: "Choose Armor or Shield",
		emptyText: "No armor or shields equipped or carried. Click \"+ Add Armor / Shield\" to select Light, Medium, Heavy Armor, or a Shield.",
		categories: ["armor", "shield"],
		pickerMode: "armor-shield",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-4 h-4 text-[#D99A32]" })
	},
	{
		id: "weapon",
		title: "Weapons",
		addHeaderLabel: "Add Weapon",
		addConfirmLabel: "Add to Weapons",
		pickerLabel: "Choose Weapon",
		emptyText: "No weapons added. Click \"+ Add Weapon\" to equip Simple or Martial Melee and Ranged weapons.",
		categories: ["weapon"],
		pickerMode: "weapon",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-4 h-4 text-[#D99A32]" })
	},
	{
		id: "backpack",
		title: "Backpack & Adventuring Gear",
		addHeaderLabel: "Add Item",
		addConfirmLabel: "Add to Backpack",
		pickerLabel: "Choose Adventuring Gear",
		emptyText: "Backpack is empty. Click \"+ Add Item\" to add packs, tools, potions, or custom gear.",
		categories: ["gear"],
		pickerMode: "gear",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Backpack, { className: "w-4 h-4 text-[#D99A32]" })
	}
];
var BuilderEquipmentBlocks = ({ system, selectedClass, equipmentMode, startingGoldBudget, goldPieces, currentAc, inventory, onChangeMode, onRollGold, onChangeGold, onResetPackage, onChangeInventory }) => {
	const [openAddBlock, setOpenAddBlock] = (0, import_react.useState)(null);
	const [addMode, setAddMode] = (0, import_react.useState)("catalog");
	const [catalogSearch, setCatalogSearch] = (0, import_react.useState)("");
	const [selectedCatalogId, setSelectedCatalogId] = (0, import_react.useState)("");
	const [customSubCategory, setCustomSubCategory] = (0, import_react.useState)("armor");
	const [customArmorWeightClass, setCustomArmorWeightClass] = (0, import_react.useState)("medium");
	const [customName, setCustomName] = (0, import_react.useState)("");
	const [customSummary, setCustomSummary] = (0, import_react.useState)("");
	const [customQty, setCustomQty] = (0, import_react.useState)(1);
	const [customWeight, setCustomWeight] = (0, import_react.useState)(2);
	const [customCost, setCustomCost] = (0, import_react.useState)(0);
	const [customDamage, setCustomDamage] = (0, import_react.useState)("1d8");
	const [customDamageType, setCustomDamageType] = (0, import_react.useState)("slashing");
	const [customAbility, setCustomAbility] = (0, import_react.useState)("str");
	const [customWeaponRanged, setCustomWeaponRanged] = (0, import_react.useState)(false);
	const [customBaseAc, setCustomBaseAc] = (0, import_react.useState)(14);
	const [customShieldBonus, setCustomShieldBonus] = (0, import_react.useState)(2);
	const totalWeight = (0, import_react.useMemo)(() => computeTotalWeightLb(inventory), [inventory]);
	const armorAcAddition = (0, import_react.useMemo)(() => computeArmorAcAddition(inventory, system), [inventory, system]);
	const isPathfinder = system === "pf1e" || system === "pf2e";
	const openBlockAdder = (block) => {
		if (openAddBlock === block.id) {
			setOpenAddBlock(null);
			return;
		}
		const matching = EQUIPMENT_CATALOG.filter((c) => block.categories.includes(c.category));
		setOpenAddBlock(block.id);
		setAddMode("catalog");
		setCatalogSearch("");
		setSelectedCatalogId(matching[0]?.id ?? "");
		setCustomSubCategory("armor");
		setCustomArmorWeightClass("medium");
		setCustomName("");
		setCustomSummary("");
		setCustomQty(1);
		setCustomWeight(block.id === "armor" ? 20 : block.id === "weapon" ? 3 : 1);
		setCustomCost(0);
		setCustomWeaponRanged(false);
	};
	const handleToggleEquip = (itemId) => {
		const target = inventory.find((i) => i.id === itemId);
		if (!target) return;
		const nextEquipped = !target.equipped;
		onChangeInventory(inventory.map((item) => {
			if (item.id === itemId) return {
				...item,
				equipped: nextEquipped
			};
			if (nextEquipped && (target.category === "armor" || target.category === "shield") && item.category === target.category) return {
				...item,
				equipped: false
			};
			return item;
		}));
	};
	const handleAdjustQty = (itemId, delta) => {
		onChangeInventory(inventory.map((item) => item.id === itemId ? {
			...item,
			quantity: Math.max(0, item.quantity + delta)
		} : item).filter((item) => item.quantity > 0));
	};
	const handleRemove = (itemId) => {
		const removed = inventory.find((i) => i.id === itemId);
		onChangeInventory(inventory.filter((i) => i.id !== itemId), equipmentMode === "gold" && removed ? goldPieces + removed.costGp * Math.max(1, removed.quantity) : void 0);
	};
	const handleAddCatalogItem = (catalogItem) => {
		const newItem = catalogItemToInventoryItem(catalogItem, { equipped: catalogItem.category === "weapon" || catalogItem.category === "armor" && !inventory.some((i) => i.category === "armor" && i.equipped) || catalogItem.category === "shield" && !inventory.some((i) => i.category === "shield" && i.equipped) });
		const nextGold = equipmentMode === "gold" ? Math.max(0, goldPieces - catalogItem.costGp) : void 0;
		onChangeInventory([...inventory, newItem], nextGold);
	};
	const handleCreateCustom = (block) => {
		const trimmed = customName.trim();
		if (!trimmed) return;
		const category = block.id === "armor" ? customSubCategory : block.id === "weapon" ? "weapon" : "gear";
		const id = `custom-${category}-${Date.now()}`;
		const maxDex = customArmorWeightClass === "heavy" ? 0 : customArmorWeightClass === "medium" ? 2 : null;
		const item = {
			id,
			name: trimmed,
			category,
			costGp: Math.max(0, customCost),
			quantity: Math.max(1, customQty),
			weightLb: Math.max(0, customWeight),
			equipped: category === "weapon" || category === "armor" || category === "shield",
			summary: customSummary.trim() || (category === "armor" ? `AC ${customBaseAc}${maxDex === 0 ? "" : maxDex === 2 ? " + DEX (max +2)" : " + DEX"} (${customArmorWeightClass} armor)` : category === "shield" ? `+${customShieldBonus} AC Shield` : category === "weapon" ? `${customDamage} ${customDamageType}${customWeaponRanged ? " · Ranged" : ""}` : "Custom adventuring gear"),
			source: "custom",
			...category === "armor" ? { armorStats: {
				baseAc: customBaseAc,
				maxDex,
				itemBonus: Math.max(0, customBaseAc - 10),
				armorCategory: customArmorWeightClass
			} } : {},
			...category === "shield" ? { shieldBonus: customShieldBonus } : {},
			...category === "weapon" ? { weaponStats: {
				ability: customAbility,
				damageDice: customDamage || "1d8",
				damageType: customDamageType || "slashing",
				isRanged: customWeaponRanged
			} } : {}
		};
		let nextList = [...inventory, item];
		if (item.equipped && (category === "armor" || category === "shield")) nextList = nextList.map((entry) => entry.id !== item.id && entry.category === category ? {
			...entry,
			equipped: false
		} : entry);
		const nextGold = equipmentMode === "gold" ? Math.max(0, goldPieces - item.costGp * item.quantity) : void 0;
		onChangeInventory(nextList, nextGold);
		setCustomName("");
		setCustomSummary("");
		setOpenAddBlock(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		"data-testid": "builder-equipment-blocks",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl font-bold text-slate-900 dark:text-slate-100",
				children: "Equipment & Loadout"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
				children: "Armor & Shields, Weapons, and Adventuring Gear formatted like the physical rulebooks. Equipping updates AC and Attacks live."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onChangeMode("package"),
							className: `px-3 py-2 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${equipmentMode === "package" ? "bg-[#1A1820] text-white" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "w-3.5 h-3.5" }), "Class Package"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onChangeMode("gold"),
							className: `px-3 py-2 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${equipmentMode === "gold" ? "bg-[#1A1820] text-white" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3.5 h-3.5" }), "Starting Gold"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#2F2A37]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 text-amber-500" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 0,
								"aria-label": "Gold pieces",
								value: goldPieces,
								onChange: (e) => onChangeGold(Math.max(0, Number(e.target.value) || 0)),
								className: "w-16 bg-transparent font-mono-tabular text-sm font-bold text-slate-900 dark:text-slate-100 focus:outline-none"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-slate-500 dark:text-slate-400",
								children: "gp"
							})
						]
					}),
					equipmentMode === "gold" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onRollGold,
						className: "px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer",
						children: [
							"Roll Gold (",
							startingGoldBudget,
							" gp)"
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onResetPackage,
						className: "px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 whitespace-nowrap cursor-pointer",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }),
							"Reset ",
							selectedClass.name,
							" Pack"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-mono-tabular text-slate-500 dark:text-slate-400 px-2",
						children: ["Weight: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
							className: "text-slate-900 dark:text-slate-100",
							children: [totalWeight, " lb."]
						})]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-5",
			children: BLOCK_CONFIGS.map((block) => {
				const items = inventory.filter((item) => block.categories.includes(item.category));
				const isAdding = openAddBlock === block.id;
				const catalogPool = EQUIPMENT_CATALOG.filter((c) => block.categories.includes(c.category));
				const armorGroups = block.id === "armor" ? groupArmorItemsByBookCategory(items) : [];
				const weaponGroups = block.id === "weapon" ? groupWeaponItemsByBookCategory(items) : [];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					"data-testid": `equipment-block-${block.id}`,
					className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden flex flex-col",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0",
									children: block.icon
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline gap-2.5 flex-wrap",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100",
												children: block.title
											}),
											block.id === "armor" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												"data-testid": "armor-ac-addition-header",
												className: "font-mono-tabular text-xs sm:text-sm font-bold text-[#16A34A] dark:text-[#4ADE80]",
												children: [
													"+",
													armorAcAddition.totalAddition,
													" to AC"
												]
											}),
											block.id === "armor" && typeof currentAc === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-mono-tabular text-slate-500 dark:text-slate-400",
												children: [
													"· Total AC",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-slate-900 dark:text-slate-100",
														children: currentAc
													})
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400",
										children: block.id === "armor" ? `${armorAcAddition.breakdownText} · ${items.length} ${items.length === 1 ? "item" : "items"}` : `${items.length} ${items.length === 1 ? "item" : "items"}`
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"data-testid": `add-btn-${block.id}`,
								onClick: () => openBlockAdder(block),
								className: `px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${isAdding ? "bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800" : "bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014]"}`,
								children: isAdding ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" }), "Close"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), block.addHeaderLabel] })
							})]
						}),
						isAdding && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setAddMode("catalog"),
									className: `px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${addMode === "catalog" ? "bg-[#1A1820] text-white" : "border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,
									children: "Official Rulebook Catalog"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setAddMode("custom"),
									className: `px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${addMode === "custom" ? "bg-[#1A1820] text-white" : "border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,
									children: ["Custom ", block.id === "armor" ? "Armor / Shield" : block.id === "weapon" ? "Weapon" : "Item"]
								})]
							}), addMode === "catalog" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentCatalogPicker, {
								system,
								catalogItems: catalogPool,
								selectedId: selectedCatalogId,
								onSelectId: setSelectedCatalogId,
								searchQuery: catalogSearch,
								onChangeSearch: setCatalogSearch,
								pickerLabel: block.pickerLabel,
								searchPlaceholder: `Filter ${block.title.toLowerCase()}...`,
								addButtonLabel: block.addConfirmLabel,
								onAddItem: handleAddCatalogItem,
								mode: block.pickerMode,
								selectTestId: `catalog-select-${block.id}`,
								previewTestId: `catalog-preview-${block.id}`,
								addButtonTestId: `catalog-add-confirm-${block.id}`
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3",
								children: [
									block.id === "armor" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-slate-600 dark:text-slate-300",
											children: "Equipment Type:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setCustomSubCategory("armor");
													setCustomWeight(20);
												},
												className: `px-3 py-1 text-xs font-semibold cursor-pointer ${customSubCategory === "armor" ? "bg-[#1A1820] text-white" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400"}`,
												children: "Armor"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setCustomSubCategory("shield");
													setCustomWeight(6);
												},
												className: `px-3 py-1 text-xs font-semibold cursor-pointer ${customSubCategory === "shield" ? "bg-[#1A1820] text-white" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400"}`,
												children: "Shield"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: customName,
											onChange: (e) => setCustomName(e.target.value),
											placeholder: "Item name...",
											className: "px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: customSummary,
											onChange: (e) => setCustomSummary(e.target.value),
											placeholder: "Properties / notes (e.g. Versatile, Stealth Disadvantage)...",
											className: "px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-3 gap-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "text-[11px] text-slate-500 dark:text-slate-400",
												children: ["Qty", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: 1,
													value: customQty,
													onChange: (e) => setCustomQty(Math.max(1, Number(e.target.value) || 1)),
													className: "mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 font-mono-tabular"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "text-[11px] text-slate-500 dark:text-slate-400",
												children: ["Weight (lb.)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: 0,
													step: .5,
													value: customWeight,
													onChange: (e) => setCustomWeight(Math.max(0, Number(e.target.value) || 0)),
													className: "mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 font-mono-tabular"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "text-[11px] text-slate-500 dark:text-slate-400",
												children: ["Cost (gp)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: 0,
													value: customCost,
													onChange: (e) => setCustomCost(Math.max(0, Number(e.target.value) || 0)),
													className: "mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 font-mono-tabular"
												})]
											})
										]
									}),
									block.id === "armor" && customSubCategory === "armor" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block text-[11px] text-slate-500 dark:text-slate-400",
											children: [
												"Base AC (",
												system === "pf2e" ? "10 + Item Bonus" : "Armor AC",
												")",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: 10,
													max: 22,
													value: customBaseAc,
													onChange: (e) => setCustomBaseAc(Number(e.target.value) || 12),
													className: "mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 font-mono-tabular"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block text-[11px] text-slate-500 dark:text-slate-400",
											children: ["Armor Category", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: customArmorWeightClass,
												onChange: (e) => setCustomArmorWeightClass(e.target.value),
												className: "mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "light",
														children: "Light Armor"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "medium",
														children: "Medium Armor"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "heavy",
														children: "Heavy Armor"
													})
												]
											})]
										})]
									}),
									block.id === "armor" && customSubCategory === "shield" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-[11px] text-slate-500 dark:text-slate-400 max-w-xs",
										children: ["Shield AC Bonus", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: 1,
											max: 6,
											value: customShieldBonus,
											onChange: (e) => setCustomShieldBonus(Number(e.target.value) || 2),
											className: "mt-0.5 w-28 px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 font-mono-tabular"
										})]
									}),
									block.id === "weapon" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5 items-end",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "text-[11px] text-slate-500 dark:text-slate-400",
												children: ["Damage Dice", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: customDamage,
													onChange: (e) => setCustomDamage(e.target.value),
													className: "mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 font-mono-tabular"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "text-[11px] text-slate-500 dark:text-slate-400",
												children: ["Damage Type", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: customDamageType,
													onChange: (e) => setCustomDamageType(e.target.value),
													className: "mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "text-[11px] text-slate-500 dark:text-slate-400",
												children: ["Ability", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													value: customAbility,
													onChange: (e) => setCustomAbility(e.target.value),
													className: "mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "str",
														children: "STR"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "dex",
														children: "DEX"
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "inline-flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 pb-1.5 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: customWeaponRanged,
													onChange: (e) => setCustomWeaponRanged(e.target.checked)
												}), "Ranged Weapon"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex justify-end pt-2 border-t border-slate-200 dark:border-slate-800",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: !customName.trim(),
											onClick: () => handleCreateCustom(block),
											className: "min-h-[36px] px-4 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] disabled:opacity-40 text-[#111014] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), block.addConfirmLabel]
										})
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-4 sm:p-5 flex-1",
							children: items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400 italic py-4 text-center",
								children: block.emptyText
							}) : block.id === "armor" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-5",
								children: armorGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-testid": `armor-group-${group.id}`,
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline justify-between border-b-2 border-slate-900/80 dark:border-slate-300/70 pb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-display text-sm font-bold text-slate-900 dark:text-slate-100",
											children: group.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400",
											children: [
												group.items.length,
												" ",
												group.items.length === 1 ? "entry" : "entries"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-x-auto",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full text-left border-collapse text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 pr-3",
														children: "Armor"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-2 text-right",
														children: "Cost"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-2",
														children: "Armor Class (AC)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-2",
														children: isPathfinder ? "Max DEX" : "Strength"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-2",
														children: isPathfinder ? "Check Penalty" : "Stealth"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-2 text-right",
														children: "Weight"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 pl-2 text-right",
														children: "Status"
													})
												]
											}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
												className: "divide-y divide-slate-100 dark:divide-slate-800/80",
												children: group.items.map((item) => {
													const details = getRulebookArmorDetails(item, system);
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
														className: "hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
																className: "py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: item.name }), item.summary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "text-[11px] font-normal text-slate-500 dark:text-slate-400 line-clamp-1",
																	children: item.summary
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap",
																children: details.costText
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2.5 px-2 font-mono-tabular font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap",
																children: details.acDisplay
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2.5 px-2 font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap",
																children: isPathfinder ? details.maxDexText : details.strengthReq
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2.5 px-2 text-slate-700 dark:text-slate-300 whitespace-nowrap",
																children: details.stealthText
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap",
																children: details.weightText
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2.5 pl-2 text-right whitespace-nowrap",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "inline-flex items-center gap-1.5",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																		type: "button",
																		onClick: () => handleToggleEquip(item.id),
																		className: `px-2 py-1 rounded border text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${item.equipped ? "border-emerald-600/40 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300" : "border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3" }), item.equipped ? "Equipped" : "Equip"]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																		type: "button",
																		"aria-label": `Remove ${item.name}`,
																		onClick: () => handleRemove(item.id),
																		className: "p-1.5 rounded text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
																		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
																	})]
																})
															})
														]
													}, item.id);
												})
											})]
										})
									})]
								}, group.id))
							}) : block.id === "weapon" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-5",
								children: weaponGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-testid": `weapon-group-${group.id}`,
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline justify-between border-b-2 border-slate-900/80 dark:border-slate-300/70 pb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-display text-sm font-bold text-slate-900 dark:text-slate-100",
											children: group.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400",
											children: [
												group.items.length,
												" ",
												group.items.length === 1 ? "weapon" : "weapons"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-x-auto",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full text-left border-collapse text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 pr-3",
														children: "Name"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-2 text-right",
														children: "Cost"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-2",
														children: "Damage"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-2 text-right",
														children: "Weight"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-2",
														children: "Properties"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-2",
														children: system === "5e-2024" ? "Mastery" : system === "pf1e" ? "Critical" : system === "pf2e" ? "Traits" : "Ability"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 pl-2 text-right",
														children: "Status"
													})
												]
											}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
												className: "divide-y divide-slate-100 dark:divide-slate-800/80",
												children: group.items.map((item) => {
													const details = getRulebookWeaponDetails(item, system);
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
														className: "hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap",
																children: item.name
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap",
																children: details.costText
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2.5 px-2 font-mono-tabular font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap",
																children: details.damageText
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap",
																children: details.weightText
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2.5 px-2 text-slate-700 dark:text-slate-300",
																children: details.propertiesText
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2.5 px-2 font-mono-tabular font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap",
																children: details.masteryOrCritText
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2.5 pl-2 text-right whitespace-nowrap",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "inline-flex items-center gap-1.5",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																		type: "button",
																		onClick: () => handleToggleEquip(item.id),
																		className: `px-2 py-1 rounded border text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${item.equipped ? "border-emerald-600/40 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300" : "border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3" }), item.equipped ? "Equipped" : "Equip"]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																		type: "button",
																		"aria-label": `Remove ${item.name}`,
																		onClick: () => handleRemove(item.id),
																		className: "p-1.5 rounded text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
																		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
																	})]
																})
															})
														]
													}, item.id);
												})
											})]
										})
									})]
								}, group.id))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-left border-collapse text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 pr-3",
												children: "Item"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 px-2 text-right",
												children: "Cost"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 px-2 text-right",
												children: "Weight"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 pl-2 text-right",
												children: "Qty / Actions"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
										className: "divide-y divide-slate-100 dark:divide-slate-800/80",
										children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 pr-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-semibold text-slate-900 dark:text-slate-100",
														children: item.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[11px] text-slate-500 dark:text-slate-400 mt-0.5",
														children: item.summary
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap",
													children: item.costGp > 0 ? `${item.costGp.toLocaleString()} gp` : "—"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap",
													children: typeof item.weightLb === "number" && item.weightLb > 0 ? `${Math.round(item.weightLb * item.quantity * 10) / 10} lb.` : "—"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 pl-2 text-right whitespace-nowrap",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "inline-flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "inline-flex items-center rounded border border-slate-300 dark:border-slate-700 overflow-hidden",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	"aria-label": `Decrease ${item.name}`,
																	onClick: () => handleAdjustQty(item.id, -1),
																	className: "px-2 py-0.5 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
																	children: "−"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "px-2 py-0.5 text-xs font-mono-tabular font-semibold text-slate-900 dark:text-slate-100",
																	children: item.quantity
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	"aria-label": `Increase ${item.name}`,
																	onClick: () => handleAdjustQty(item.id, 1),
																	className: "px-2 py-0.5 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
																	children: "+"
																})
															]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Remove ${item.name}`,
															onClick: () => handleRemove(item.id),
															className: "p-1.5 rounded text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
														})]
													})
												})
											]
										}, item.id))
									})]
								})
							})
						})
					]
				}, block.id);
			})
		})]
	});
};
// src/components/builder/BuilderSpellsStep.tsx
var BuilderSpellsStep = ({ system, selectedClass, level, selectedSpellNames, spellSaveDc, spellAttackBonus, spellSlots, allowHomebrew, homebrewSpells, onToggleSpell, onAddSpell, onRestoreDefaults, onCreateHomebrewSpell }) => {
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [levelFilter, setLevelFilter] = (0, import_react.useState)("all");
	const [pickerSpellName, setPickerSpellName] = (0, import_react.useState)("");
	const [showCustomForm, setShowCustomForm] = (0, import_react.useState)(false);
	const [customName, setCustomName] = (0, import_react.useState)("");
	const [customLevel, setCustomLevel] = (0, import_react.useState)(1);
	const [customSchool, setCustomSchool] = (0, import_react.useState)("Evocation");
	const [customRange, setCustomRange] = (0, import_react.useState)("60 ft");
	const [customDamage, setCustomDamage] = (0, import_react.useState)("2d6");
	const [customSummary, setCustomSummary] = (0, import_react.useState)("");
	const allAvailableSpells = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const sp of selectedClass.startingSpells) map.set(sp.name, sp);
		for (const sp of ALL_SPELLS_CATALOG) if (sp.system === system && !map.has(sp.name)) map.set(sp.name, sp);
		if (allowHomebrew) {
			for (const sp of homebrewSpells) if (sp.system === system && !map.has(sp.name)) map.set(sp.name, sp);
		}
		return [...map.values()].sort((a, b) => a.baseLevel - b.baseLevel || a.name.localeCompare(b.name));
	}, [
		selectedClass,
		system,
		allowHomebrew,
		homebrewSpells
	]);
	const maxAccessibleSpellLevel = (0, import_react.useMemo)(() => {
		const highestSlot = spellSlots.reduce((m, s) => Math.max(m, s.level), 0);
		return Math.max(1, highestSlot, Math.ceil(level / 2));
	}, [spellSlots, level]);
	const availableLevels = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		allAvailableSpells.forEach((s) => set.add(s.baseLevel));
		return [...set].sort((a, b) => a - b);
	}, [allAvailableSpells]);
	const filteredSelectorSpells = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return allAvailableSpells.filter((sp) => {
			if (levelFilter !== "all" && sp.baseLevel !== levelFilter) return false;
			if (!q) return true;
			return sp.name.toLowerCase().includes(q) || sp.school.toLowerCase().includes(q) || sp.description.toLowerCase().includes(q);
		});
	}, [
		allAvailableSpells,
		levelFilter,
		searchQuery
	]);
	const activePreviewSpell = (0, import_react.useMemo)(() => {
		return filteredSelectorSpells.find((s) => s.name === pickerSpellName) ?? filteredSelectorSpells[0];
	}, [filteredSelectorSpells, pickerSpellName]);
	const selectedSpellObjects = (0, import_react.useMemo)(() => {
		return selectedSpellNames.map((name) => allAvailableSpells.find((s) => s.name === name)).filter((x) => Boolean(x));
	}, [selectedSpellNames, allAvailableSpells]);
	const groupedSelectedSpells = (0, import_react.useMemo)(() => groupSpellsByLevel(selectedSpellObjects, system), [selectedSpellObjects, system]);
	const isPreviewAlreadySelected = activePreviewSpell ? selectedSpellNames.includes(activePreviewSpell.name) : false;
	const handleSaveHomebrew = () => {
		const trimmed = customName.trim();
		if (!trimmed || !onCreateHomebrewSpell) return;
		const entry = {
			id: `hb-sp-${Date.now()}`,
			name: trimmed,
			system,
			baseLevel: Math.max(0, Math.min(9, customLevel)),
			school: customSchool || "Evocation",
			castingTime: system === "pf2e" ? "2 Actions" : "1 Action",
			range: customRange || "60 ft",
			damageDice: customDamage.trim() || void 0,
			description: customSummary.trim() || "Custom homebrew spell."
		};
		onCreateHomebrewSpell(entry);
		onAddSpell(entry.name);
		setCustomName("");
		setCustomSummary("");
		setShowCustomForm(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		"data-testid": "builder-spells-step",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-5 h-5 text-[#6A32A8]" }), "Spell Selection"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
					children: "Choose spells from the selector below. Your selected spells appear in the grouped Spellbook block separated by spell level."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Spell Save DC "
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-mono-tabular text-sm text-slate-900 dark:text-slate-100",
								children: spellSaveDc
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Spell Attack "
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-mono-tabular text-sm text-[#16A34A] dark:text-[#4ADE80]",
								children: formatSigned(spellAttackBonus)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: [
									"Max ",
									system === "pf2e" ? "Rank" : "Level",
									" "
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-mono-tabular text-sm text-slate-900 dark:text-slate-100",
								children: maxAccessibleSpellLevel
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-4 sm:p-5 space-y-4",
				"data-testid": "spell-selector-block",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold text-slate-900 dark:text-slate-100",
							children: "Choose Spells to Add"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: "Filter by spell level or name, preview the spell details, and add it to your spellbook."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [selectedClass.startingSpells.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onRestoreDefaults,
								className: "px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer",
								children: [
									"Load ",
									selectedClass.name,
									" Defaults"
								]
							}), allowHomebrew && onCreateHomebrewSpell && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowCustomForm((prev) => !prev),
								className: "px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer",
								children: showCustomForm ? "Close Custom Spell" : "+ Custom Spell"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-12 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1",
									children: ["Filter by ", system === "pf2e" ? "Rank" : "Level"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									"aria-label": "Filter spells by level",
									value: levelFilter === "all" ? "all" : String(levelFilter),
									onChange: (e) => {
										const v = e.target.value;
										setLevelFilter(v === "all" ? "all" : Number(v));
									},
									className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-900 dark:text-slate-100 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: "all",
										children: [
											"All Levels (",
											allAvailableSpells.length,
											")"
										]
									}), availableLevels.map((lvl) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: lvl,
										children: lvl === 0 ? "Level 0 (Cantrips)" : `${system === "pf2e" ? "Rank" : "Level"} ${lvl}`
									}, lvl))]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1",
									children: "Search Spells"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: searchQuery,
										onChange: (e) => setSearchQuery(e.target.value),
										placeholder: "Fireball, Shield...",
										className: "w-full pl-8 pr-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1",
									children: [
										"Select Spell (",
										filteredSelectorSpells.length,
										" available)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": "Select a spell to add",
										"data-testid": "spell-picker-select",
										value: activePreviewSpell?.name ?? "",
										onChange: (e) => setPickerSpellName(e.target.value),
										className: "flex-1 min-w-0 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-900 dark:text-slate-100 cursor-pointer",
										children: [filteredSelectorSpells.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "No matching spells"
										}), filteredSelectorSpells.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: sp.name,
											children: [
												"[",
												sp.baseLevel === 0 ? "Cantrip" : `L${sp.baseLevel}`,
												"] ",
												sp.name,
												" — ",
												sp.school,
												selectedSpellNames.includes(sp.name) ? " ✓" : ""
											]
										}, sp.name))]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"data-testid": "add-selected-spell-btn",
										disabled: !activePreviewSpell,
										onClick: () => {
											if (!activePreviewSpell) return;
											if (isPreviewAlreadySelected) onToggleSpell(activePreviewSpell.name);
											else onAddSpell(activePreviewSpell.name);
										},
										className: `px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-40 ${isPreviewAlreadySelected ? "border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 hover:text-red-500" : "bg-[#6A32A8] hover:bg-[#7D42BF] text-[#F1E8D8]"}`,
										children: isPreviewAlreadySelected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), "Remove"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Add Spell"] })
									})]
								})]
							})
						]
					}),
					activePreviewSpell && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3.5 space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display font-bold text-sm text-slate-900 dark:text-slate-100",
									children: activePreviewSpell.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-slate-500 dark:text-slate-400",
									children: [
										"· ",
										activePreviewSpell.baseLevel === 0 ? "Cantrip" : `Level ${activePreviewSpell.baseLevel}`,
										" ",
										activePreviewSpell.school
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-mono-tabular text-slate-500 dark:text-slate-400",
								children: [
									activePreviewSpell.castingTime,
									" · Range ",
									activePreviewSpell.range,
									activePreviewSpell.damageDice ? ` · ${activePreviewSpell.damageDice}` : ""
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-600 dark:text-slate-400 leading-relaxed",
							children: activePreviewSpell.description
						})]
					}),
					showCustomForm && allowHomebrew && onCreateHomebrewSpell && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100",
								children: "Create Homebrew Spell"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-4 gap-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: customName,
										onChange: (e) => setCustomName(e.target.value),
										placeholder: "Spell name...",
										className: "sm:col-span-2 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: customLevel,
										onChange: (e) => setCustomLevel(Number(e.target.value)),
										className: "px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 0,
											children: "Level 0 (Cantrip)"
										}), [
											1,
											2,
											3,
											4,
											5,
											6,
											7,
											8,
											9
										].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: n,
											children: ["Level ", n]
										}, n))]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: customSchool,
										onChange: (e) => setCustomSchool(e.target.value),
										placeholder: "School",
										className: "px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-4 gap-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: customRange,
										onChange: (e) => setCustomRange(e.target.value),
										placeholder: "Range (e.g. 60 ft)",
										className: "px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: customDamage,
										onChange: (e) => setCustomDamage(e.target.value),
										placeholder: "Damage (e.g. 2d6)",
										className: "px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: customSummary,
										onChange: (e) => setCustomSummary(e.target.value),
										placeholder: "Effect description...",
										className: "sm:col-span-2 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: !customName.trim(),
								onClick: handleSaveHomebrew,
								className: "px-3.5 py-1.5 rounded-lg bg-[#6A32A8] hover:bg-[#7D42BF] disabled:opacity-40 text-white text-xs font-semibold cursor-pointer",
								children: "Add Custom Spell"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden",
				"data-testid": "selected-spells-grouped-block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 text-[#6A32A8]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold text-slate-900 dark:text-slate-100",
							children: "Selected Spells by Level"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-mono-tabular font-semibold text-slate-500 dark:text-slate-400",
						children: [selectedSpellObjects.length, " total selected"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-4 sm:p-5 space-y-5",
					children: groupedSelectedSpells.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-slate-500 dark:text-slate-400 italic text-center py-6",
						children: "No spells selected yet. Use the spell selector above to add cantrips and leveled spells."
					}) : groupedSelectedSpells.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": `selected-spell-level-${group.level}`,
						className: "rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3.5 py-2 bg-slate-50 dark:bg-[#2F2A37] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "font-display text-sm font-bold text-slate-900 dark:text-slate-100",
								children: group.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400",
								children: [
									group.spells.length,
									" ",
									group.spells.length === 1 ? "spell" : "spells"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900",
							children: group.spells.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-3.5 py-2.5 flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-x-2 gap-y-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-semibold text-slate-900 dark:text-slate-100",
												children: sp.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-slate-500 dark:text-slate-400",
												children: [
													sp.school,
													" · ",
													sp.castingTime,
													" · ",
													sp.range
												]
											}),
											sp.damageDice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-mono-tabular font-semibold text-[#6A32A8]",
												children: sp.damageDice
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed",
										children: sp.description
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": `Remove ${sp.name}`,
									onClick: () => onToggleSpell(sp.name),
									className: "p-1.5 rounded text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
								})]
							}, sp.name))
						})]
					}, group.level))
				})]
			})
		]
	});
};
// src/components/builder/BuilderSkillsStep.tsx
var BuilderSkillsStep = ({ system, selectedClass, level, abilities, skillCap, selectedSkillIds, expertiseSkillIds, onToggleSkill, onToggleExpertise }) => {
	const [filterMode, setFilterMode] = (0, import_react.useState)("all");
	const [query, setQuery] = (0, import_react.useState)("");
	const classSkillIdSet = (0, import_react.useMemo)(() => {
		const ids = /* @__PURE__ */ new Set();
		for (const sk of selectedClass.classSkills) ids.add(sk.id);
		return ids;
	}, [selectedClass]);
	const editionCatalog = (0, import_react.useMemo)(() => {
		const base = getEditionSkillCatalog(system);
		const seen = new Set(base.map((s) => s.id));
		const extras = selectedClass.classSkills.filter((s) => !seen.has(s.id)).map((s) => ({
			id: s.id,
			name: s.name,
			ability: s.ability
		}));
		return [...base, ...extras].sort((a, b) => a.name.localeCompare(b.name));
	}, [system, selectedClass]);
	const lockedSet = (0, import_react.useMemo)(() => new Set(skillCap.lockedSkillIds), [skillCap]);
	const bgSet = (0, import_react.useMemo)(() => new Set(skillCap.backgroundSkillIds), [skillCap]);
	const autoClassSet = (0, import_react.useMemo)(() => new Set(skillCap.autoClassSkillIds), [skillCap]);
	const selectedSet = (0, import_react.useMemo)(() => new Set(selectedSkillIds), [selectedSkillIds]);
	const expertiseSet = (0, import_react.useMemo)(() => new Set(expertiseSkillIds), [expertiseSkillIds]);
	const usedSelectablePicks = (0, import_react.useMemo)(() => selectedSkillIds.filter((id) => !lockedSet.has(id)).length, [selectedSkillIds, lockedSet]);
	const visibleSkills = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return editionCatalog.filter((sk) => {
			const isClassSkill = classSkillIdSet.has(sk.id);
			const isTrained = selectedSet.has(sk.id) || lockedSet.has(sk.id);
			if (filterMode === "class" && !isClassSkill) return false;
			if (filterMode === "trained" && !isTrained) return false;
			if (q && !sk.name.toLowerCase().includes(q) && !sk.ability.includes(q)) return false;
			return true;
		});
	}, [
		editionCatalog,
		classSkillIdSet,
		selectedSet,
		lockedSet,
		filterMode,
		query
	]);
	const remainingPicks = Math.max(0, skillCap.maxClassSkillPicks - usedSelectablePicks);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		"data-testid": "builder-skills-step",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-4 sm:p-5 space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col md:flex-row md:items-center md:justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-bold text-slate-900 dark:text-slate-100",
						children: "Skill Selection"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
						children: [
							"Skills marked with ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-[#D99A32]",
								children: "*"
							}),
							" are",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
								className: "text-slate-900 dark:text-slate-100",
								children: [selectedClass.name, " Class Skills"]
							}),
							system === "pf1e" ? " and automatically gain the +3 Class Skill bonus when trained." : system === "pf2e" ? " with automatic TEML proficiency scaling (Trained = 2 + Level)." : " eligible for your class proficiency picks."
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2.5 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] font-mono-tabular",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Selectable Picks: "
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
								className: remainingPicks === 0 ? "text-[#16A34A] dark:text-[#4ADE80]" : "text-slate-900 dark:text-slate-100",
								children: [
									usedSelectablePicks,
									" / ",
									skillCap.maxClassSkillPicks
								]
							})]
						}), skillCap.maxExpertise > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] font-mono-tabular",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Expertise: "
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
								className: "text-slate-900 dark:text-slate-100",
								children: [
									expertiseSkillIds.length,
									" / ",
									skillCap.maxExpertise
								]
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-2.5",
					children: skillCap.formulaLabel
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden self-start",
						children: [
							["all", `All (${editionCatalog.length})`],
							["class", `Class Skills * (${classSkillIdSet.size})`],
							["trained", "Trained"]
						].map(([mode, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setFilterMode(mode),
							className: `px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer ${filterMode === mode ? "bg-[#1A1820] text-white" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,
							children: label
						}, mode))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full sm:w-64",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: "Search skills...",
							className: "w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
						})]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 divide-y divide-slate-200 dark:divide-slate-800 md:divide-y-0 md:gap-px bg-slate-200 dark:bg-slate-800",
				children: visibleSkills.map((sk) => {
					const isClassSkill = classSkillIdSet.has(sk.id);
					const isLocked = lockedSet.has(sk.id);
					const isBg = bgSet.has(sk.id);
					const isAutoClass = autoClassSet.has(sk.id);
					const isTrained = isLocked || selectedSet.has(sk.id);
					const isExpert = expertiseSet.has(sk.id);
					const is5e = system === "5e-2014" || system === "5e-2024";
					const isBard = selectedClass.id.includes("bard");
					const canPickThisSkill = !isLocked && (isTrained || remainingPicks > 0 && (!is5e || isBard || isClassSkill));
					const preview = computeEditionSkillPreview({
						ability: sk.ability,
						isClassSkill,
						isTrained,
						isExpert,
						abilities,
						level,
						system
					});
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": `skill-row-${sk.id}`,
						className: "bg-white dark:bg-slate-900 px-4 py-3 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isLocked || !isTrained && !canPickThisSkill,
								"aria-label": `Toggle ${sk.name}`,
								onClick: () => onToggleSkill(sk.id),
								className: `w-6 h-6 rounded border flex items-center justify-center shrink-0 transition-colors ${isLocked ? "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-400 cursor-not-allowed" : isTrained ? "bg-[#D99A32] border-[#D99A32] text-[#111014] cursor-pointer" : canPickThisSkill ? "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 hover:border-[#D99A32] cursor-pointer" : "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-40 cursor-not-allowed"}`,
								children: isLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3" }) : isTrained ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }) : null
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 flex-wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-sm font-semibold text-slate-900 dark:text-slate-100 truncate",
											children: [sk.name, isClassSkill && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#D99A32] font-bold ml-1",
												title: "Class Skill",
												children: "*"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-mono-tabular uppercase text-slate-500 dark:text-slate-400",
											children: [
												"(",
												sk.ability,
												")"
											]
										}),
										isBg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-semibold text-slate-500 dark:text-slate-400",
											children: "· Background"
										}),
										isAutoClass && !isBg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-semibold text-slate-500 dark:text-slate-400",
											children: "· Class Auto"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400",
									children: preview.breakdown
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0",
							children: [skillCap.maxExpertise > 0 && isTrained && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onToggleExpertise(sk.id),
								disabled: !isExpert && expertiseSkillIds.length >= skillCap.maxExpertise,
								title: "Toggle Expertise (double proficiency)",
								className: `px-2 py-1 rounded border text-[11px] font-semibold flex items-center gap-1 cursor-pointer disabled:opacity-40 ${isExpert ? "border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300" : "border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-3 h-3" }), "Exp"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `w-11 text-right font-mono-tabular text-sm font-bold ${isTrained ? "text-[#16A34A] dark:text-[#4ADE80]" : "text-slate-500 dark:text-slate-400"}`,
								children: formatSigned(preview.total)
							})]
						})]
					}, sk.id);
				})
			})
		})]
	});
};
// src/components/builder/BuilderFeatsStep.tsx
var BuilderFeatsStep = ({ system, allocation, selectedFeats, onChangeFeatSlot }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		"data-testid": "builder-feats-step",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-4 sm:p-5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-5 h-5 text-[#D99A32]" }), "Feat Selection"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
					children: allocation.explanation
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs font-mono-tabular font-semibold text-slate-500 dark:text-slate-400",
					children: [
						selectedFeats.filter(Boolean).length,
						" / ",
						allocation.standaloneSlots.length,
						" selected"
					]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-4",
			children: allocation.standaloneSlots.map((slot, idx) => {
				const eligible = getEligibleFeatsForSlot(system, slot);
				const chosenId = selectedFeats[idx] ?? "";
				const chosenFeat = ALL_FEAT_OPTIONS.find((f) => f.id === chosenId || f.name === chosenId);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					"data-testid": `feat-slot-${idx}`,
					className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start sm:items-center gap-3 min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-lg bg-[#D99A32]/10 border border-[#D99A32]/30 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-5 h-5 text-[#D99A32]" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400",
									children: [
										slot.label,
										" · ",
										slot.sourceReason
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									"aria-label": slot.label,
									"data-testid": `feat-select-${idx}`,
									value: chosenFeat?.id ?? "",
									onChange: (e) => onChangeFeatSlot(idx, e.target.value),
									className: "mt-1 w-full max-w-xl rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#D99A32]/40 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "— Choose a Feat —"
									}), eligible.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: f.id,
										children: [
											f.name,
											" (",
											f.category,
											")"
										]
									}, f.id))]
								})]
							})]
						}), chosenFeat && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-semibold text-slate-900 dark:text-slate-100",
								children: [chosenFeat.category, " Feat"]
							}), chosenFeat.sourceBook && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-500 dark:text-slate-400",
								children: chosenFeat.sourceBook
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-4 sm:p-5 bg-slate-50/70 dark:bg-slate-800/40",
						children: chosenFeat ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-slate-700 dark:text-slate-300 leading-relaxed",
								children: chosenFeat.summary
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400",
								children: [
									chosenFeat.prerequisites && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-slate-900 dark:text-slate-100",
											children: "Prerequisites:"
										}),
										" ",
										chosenFeat.prerequisites
									] }),
									chosenFeat.hpPerLevelBonus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-[#16A34A] dark:text-[#4ADE80] font-semibold",
										children: [
											"+",
											chosenFeat.hpPerLevelBonus,
											" HP / level"
										]
									}),
									chosenFeat.acBonus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-[#16A34A] dark:text-[#4ADE80] font-semibold",
										children: [
											"+",
											chosenFeat.acBonus,
											" AC"
										]
									}),
									chosenFeat.initiativeBonus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-[#16A34A] dark:text-[#4ADE80] font-semibold",
										children: [
											"+",
											chosenFeat.initiativeBonus,
											" Initiative"
										]
									}),
									chosenFeat.abilityBonus && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular text-[#16A34A] dark:text-[#4ADE80] font-semibold",
										children: Object.entries(chosenFeat.abilityBonus).map(([k, v]) => `+${v} ${k.toUpperCase()}`).join(", ")
									})
								]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400 italic",
							children: "Select a feat from the dropdown above to inspect its rules, prerequisites, and mechanical bonuses."
						})
					})]
				}, slot.slotKey);
			})
		})]
	});
};
// src/components/builder/BuilderReviewTabs.tsx
var BuilderReviewTabs = ({ previewSheet, selectedRace, selectedClass, selectedSubclass, selectedBg, isSpellcaster, showFeatsTab, isEditing, onJumpToStep, onSaveCharacter }) => {
	const [activeReviewTab, setActiveReviewTab] = (0, import_react.useState)("overview");
	const ac = (0, import_react.useMemo)(() => calculateArmorClass(previewSheet), [previewSheet]);
	const spellStats = (0, import_react.useMemo)(() => calculateSpellcastingStats(previewSheet), [previewSheet]);
	const initMod = getAbilityMod(previewSheet.abilities.dex);
	const classSkillIds = (0, import_react.useMemo)(() => new Set(selectedClass.classSkills.map((s) => s.id)), [selectedClass]);
	const groupedSpells = (0, import_react.useMemo)(() => groupSpellsByLevel(previewSheet.spells, previewSheet.system), [previewSheet.spells, previewSheet.system]);
	const reviewTabs = (0, import_react.useMemo)(() => {
		const items = [
			{
				id: "overview",
				label: "Overview"
			},
			{
				id: "race-class",
				label: "Race & Class"
			},
			{
				id: "abilities",
				label: "Ability Scores"
			},
			{
				id: "details",
				label: "Basic Details"
			},
			{
				id: "equipment",
				label: "Equipment"
			}
		];
		if (isSpellcaster) items.push({
			id: "spells",
			label: `Spells (${previewSheet.spells.length})`
		});
		items.push({
			id: "skills",
			label: "Skills & Languages"
		});
		items.push({
			id: "feats",
			label: "Feats & Features"
		});
		return items;
	}, [isSpellcaster, previewSheet.spells.length]);
	const inventory = previewSheet.inventory ?? [];
	const armorItems = inventory.filter((i) => i.category === "armor");
	const shieldItems = inventory.filter((i) => i.category === "shield");
	const weaponItems = inventory.filter((i) => i.category === "weapon");
	const backpackItems = inventory.filter((i) => i.category !== "armor" && i.category !== "shield" && i.category !== "weapon");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		"data-testid": "builder-review-tabs",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4 min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: previewSheet.portraitUrl,
					alt: previewSheet.name || "Character portrait",
					className: "w-16 h-16 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400",
							children: [
								SYSTEM_LABELS[previewSheet.system],
								" · Level ",
								previewSheet.level
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-bold text-slate-900 dark:text-slate-100 truncate",
							children: previewSheet.name || "Unnamed Hero"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-slate-500 dark:text-slate-400 truncate",
							children: [
								previewSheet.ancestry,
								" · ",
								previewSheet.className,
								selectedBg ? ` · ${selectedBg.name}` : ""
							]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] text-center min-w-[74px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3 h-3 text-[#D99A32]" }), " HP"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono-tabular text-lg font-bold text-slate-900 dark:text-slate-100",
							children: previewSheet.hp.max
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] text-center min-w-[74px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-3 h-3 text-sky-500" }), " AC"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono-tabular text-lg font-bold text-slate-900 dark:text-slate-100",
							children: ac.standard
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] text-center min-w-[74px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-3 h-3 text-amber-500" }), " Init"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono-tabular text-lg font-bold text-[#16A34A] dark:text-[#4ADE80]",
							children: formatSigned(initMod)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"data-testid": "review-save-character-btn",
						onClick: onSaveCharacter,
						className: "px-5 py-3 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] font-semibold text-sm flex items-center gap-2 whitespace-nowrap cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), isEditing ? "Save Changes & Open Sheet" : "Create & Open Sheet"]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "tablist",
				"aria-label": "Review character sections",
				className: "flex items-center gap-1 px-3 pt-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50 dark:bg-[#2F2A37]",
				children: reviewTabs.map((tab) => {
					const active = activeReviewTab === tab.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						role: "tab",
						type: "button",
						"aria-selected": active,
						"data-testid": `review-tab-${tab.id}`,
						onClick: () => setActiveReviewTab(tab.id),
						className: `px-3.5 py-2.5 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${active ? "border-[#D99A32] text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 rounded-t-lg" : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"}`,
						children: tab.label
					}, tab.id);
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5",
				children: [
					activeReviewTab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 sm:grid-cols-6 gap-3",
							children: ABILITY_ORDER$1.map((ab) => {
								const score = previewSheet.abilities[ab];
								const mod = getAbilityMod(score);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3 text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
											children: ab
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono-tabular text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5",
											children: score
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono-tabular text-sm font-extrabold text-[#16A34A] dark:text-[#4ADE80]",
											children: formatSigned(mod)
										})
									]
								}, ab);
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
											children: "Combat Vitals"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-slate-900 dark:text-slate-100",
											children: ["Speed: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "font-mono-tabular",
												children: [previewSheet.speed, " ft"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-slate-900 dark:text-slate-100",
											children: ["AC Breakdown: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-500 dark:text-slate-400",
												children: ac.breakdown
											})]
										}),
										previewSheet.bab !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-slate-900 dark:text-slate-100",
											children: [
												"Base Attack Bonus:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "font-mono-tabular",
													children: formatSigned(previewSheet.bab)
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
											children: "Languages & Wealth"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-slate-900 dark:text-slate-100",
											children: [
												"Languages:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-slate-500 dark:text-slate-400",
													children: (previewSheet.languages ?? []).join(", ") || "Common"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-slate-900 dark:text-slate-100",
											children: [
												"Gold:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "font-mono-tabular",
													children: [previewSheet.goldPieces ?? 0, " gp"]
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
										children: isSpellcaster ? "Spellcasting" : "Martial Focus"
									}), isSpellcaster ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-slate-900 dark:text-slate-100",
										children: [
											"Save DC:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-mono-tabular",
												children: spellStats.spellSaveDc
											}),
											" · ",
											"Attack:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-mono-tabular text-[#16A34A] dark:text-[#4ADE80]",
												children: formatSigned(spellStats.spellAttackBonus)
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-slate-500 dark:text-slate-400",
										children: [previewSheet.spells.length, " spells prepared/known"]
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-slate-500 dark:text-slate-400",
										children: [
											"Non-spellcasting martial build · ",
											previewSheet.weapons.length,
											" ready strike(s)."
										]
									})]
								})
							]
						})]
					}),
					activeReviewTab === "race-class" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-base font-bold text-slate-900 dark:text-slate-100",
								children: "Race / Species & Class Selections"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onJumpToStep("species-class"),
								className: "text-xs font-semibold text-[#D99A32] hover:underline flex items-center gap-1 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" }), " Edit Step 1"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs uppercase font-bold text-slate-500 dark:text-slate-400",
										children: "Race / Species"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-lg font-bold text-slate-900 dark:text-slate-100",
										children: selectedRace.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-500 dark:text-slate-400",
										children: [
											"Size ",
											selectedRace.size,
											" · Speed ",
											selectedRace.speed,
											" ft",
											selectedRace.darkvisionFt ? ` · Darkvision ${selectedRace.darkvisionFt} ft` : ""
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-1 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs",
										children: selectedRace.traits.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "text-slate-900 dark:text-slate-100",
												children: [t.name, ":"]
											}),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-600 dark:text-slate-400",
												children: t.summary
											})
										] }, t.name))
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs uppercase font-bold text-slate-500 dark:text-slate-400",
										children: previewSheet.system === "pf1e" ? "Class" : "Class & Subclass"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-display text-lg font-bold text-slate-900 dark:text-slate-100",
										children: [
											selectedClass.name,
											" (Level ",
											previewSheet.level,
											")"
										]
									}),
									previewSheet.system !== "pf1e" && selectedSubclass && previewSheet.level >= selectedSubclass.unlockLevel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-semibold text-[#D99A32]",
										children: ["Subclass: ", selectedSubclass.name]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-500 dark:text-slate-400",
										children: [selectedClass.sourceBook, previewSheet.system !== "pf1e" && selectedClass.subclassLabel ? ` · ${selectedClass.subclassLabel}` : ""]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-500 dark:text-slate-400 pt-1",
										children: [
											"Hit Die: d",
											selectedClass.hitDie,
											" · Key Ability:",
											" ",
											selectedClass.keyAbility.toUpperCase()
										]
									})
								]
							})]
						})]
					}),
					activeReviewTab === "abilities" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-base font-bold text-slate-900 dark:text-slate-100",
								children: "Final Ability Scores & Modifiers"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onJumpToStep("abilities"),
								className: "text-xs font-semibold text-[#D99A32] hover:underline flex items-center gap-1 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" }), " Edit Ability Scores"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3",
							children: ABILITY_ORDER$1.map((ab) => {
								const total = previewSheet.abilities[ab];
								const mod = getAbilityMod(total);
								const isKey = ab === selectedClass.keyAbility;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `rounded-lg border p-3.5 text-center ${isKey ? "border-amber-500/70 bg-amber-50/40 dark:bg-amber-950/20" : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37]"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-bold uppercase text-slate-500 dark:text-slate-400",
											children: [
												ab,
												" ",
												isKey ? "★" : ""
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono-tabular text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1",
											children: total
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono-tabular text-base font-extrabold text-[#16A34A] dark:text-[#4ADE80]",
											children: formatSigned(mod)
										})
									]
								}, ab);
							})
						})]
					}),
					activeReviewTab === "details" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-base font-bold text-slate-900 dark:text-slate-100",
								children: "Basic Details & Background"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onJumpToStep("details"),
								className: "text-xs font-semibold text-[#D99A32] hover:underline flex items-center gap-1 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" }), " Edit Basic Details"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-500 dark:text-slate-400",
											children: "Name:"
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-slate-900 dark:text-slate-100",
											children: previewSheet.name || "—"
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-500 dark:text-slate-400",
											children: "Alignment:"
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-slate-900 dark:text-slate-100",
											children: previewSheet.biographical?.alignment || "—"
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-500 dark:text-slate-400",
											children: "Age / Height / Weight:"
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-slate-900 dark:text-slate-100",
											children: [
												previewSheet.biographical?.age,
												previewSheet.biographical?.height,
												previewSheet.biographical?.weight
											].filter(Boolean).join(" · ") || "—"
										})
									] }),
									previewSheet.biographical?.deity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-500 dark:text-slate-400",
											children: "Deity:"
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-slate-900 dark:text-slate-100",
											children: previewSheet.biographical.deity
										})
									] }),
									previewSheet.biographical?.homeland && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-500 dark:text-slate-400",
											children: "Homeland:"
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-slate-900 dark:text-slate-100",
											children: previewSheet.biographical.homeland
										})
									] })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs uppercase font-bold text-slate-500 dark:text-slate-400",
										children: "Background & Origin"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-base font-bold text-slate-900 dark:text-slate-100",
										children: selectedBg?.name ?? "None selected"
									}),
									selectedBg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-600 dark:text-slate-400",
										children: selectedBg.summary
									}),
									previewSheet.biographical?.originFeat && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-900 dark:text-slate-100 pt-1",
										children: ["Origin Feat: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: previewSheet.biographical.originFeat })]
									})
								]
							})]
						})]
					}),
					activeReviewTab === "equipment" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-4 h-4 text-[#D99A32]" }),
									"Equipment & Gold (",
									previewSheet.goldPieces ?? 0,
									" gp)"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onJumpToStep("equipment"),
								className: "text-xs font-semibold text-[#D99A32] hover:underline flex items-center gap-1 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" }), " Edit Equipment"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",
							children: [
								{
									label: "Armor",
									list: armorItems
								},
								{
									label: "Shields",
									list: shieldItems
								},
								{
									label: "Weapons",
									list: weaponItems
								},
								{
									label: "Backpack & Gear",
									list: backpackItems
								}
							].map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-3.5 space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",
									children: [
										group.label,
										" (",
										group.list.length,
										")"
									]
								}), group.list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-slate-500 dark:text-slate-400 italic",
									children: "None"
								}) : group.list.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-slate-900 dark:text-slate-100 font-medium",
										children: [
											item.name,
											item.quantity > 1 ? ` ×${item.quantity}` : "",
											item.equipped ? " (Equipped)" : ""
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-slate-500 dark:text-slate-400",
										children: [item.weightLb, " lb"]
									})]
								}, item.id))]
							}, group.label))
						})]
					}),
					activeReviewTab === "spells" && isSpellcaster && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-[#D99A32]" }), "Selected Spells by Level"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onJumpToStep("spells"),
								className: "text-xs font-semibold text-[#D99A32] hover:underline flex items-center gap-1 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" }), " Edit Spells"]
							})]
						}), groupedSpells.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-slate-500 dark:text-slate-400 italic",
							children: "No spells selected."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: groupedSpells.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-3.5 space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-sm font-bold text-slate-900 dark:text-slate-100",
									children: g.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-slate-200 dark:divide-slate-800",
									children: g.spells.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-1.5 flex items-center justify-between gap-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-slate-900 dark:text-slate-100",
											children: sp.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-slate-500 dark:text-slate-400",
											children: [
												sp.school,
												" · ",
												sp.castingTime,
												" · ",
												sp.range
											]
										})]
									}, sp.id))
								})]
							}, g.level))
						})]
					}),
					activeReviewTab === "skills" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-base font-bold text-slate-900 dark:text-slate-100",
									children: "Trained Skills & Languages"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onJumpToStep("skills"),
									className: "text-xs font-semibold text-[#D99A32] hover:underline flex items-center gap-1 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" }), " Edit Skills"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2",
								children: previewSheet.skills.filter((s) => s.rank !== "untrained").map((sk) => {
									const total = calculateSkillBonus(previewSheet, sk);
									const isClass = sk.isClassSkill || classSkillIds.has(sk.id);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] px-3 py-2 flex items-center justify-between text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-semibold text-slate-900 dark:text-slate-100",
											children: [sk.name, isClass && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#D99A32] ml-0.5",
												children: "*"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular font-bold text-[#16A34A] dark:text-[#4ADE80]",
											children: formatSigned(total)
										})]
									}, sk.id);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-3 border-t border-slate-200 dark:border-slate-800 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-slate-900 dark:text-slate-100",
										children: "Languages:"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-500 dark:text-slate-400",
										children: (previewSheet.languages ?? []).join(", ") || "Common"
									})
								]
							})
						]
					}),
					activeReviewTab === "feats" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-base font-bold text-slate-900 dark:text-slate-100",
									children: "Feats & Unlocked Features"
								}), showFeatsTab && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onJumpToStep("feats"),
									className: "text-xs font-semibold text-[#D99A32] hover:underline flex items-center gap-1 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" }), " Edit Feats"]
								})]
							}),
							previewSheet.feats && previewSheet.feats.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3.5 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs uppercase font-bold text-slate-500 dark:text-slate-400",
									children: "Selected Feats"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-slate-900 dark:text-slate-100",
									children: previewSheet.feats.join(" · ")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-slate-200 dark:divide-slate-800 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900",
								children: previewSheet.features.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-semibold text-slate-900 dark:text-slate-100",
											children: f.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-slate-500 dark:text-slate-400",
											children: f.source
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-600 dark:text-slate-400 mt-0.5",
										children: f.summary
									})]
								}, `${f.name}-${i}`))
							})
						]
					})
				]
			})]
		})]
	});
};
// src/components/CharacterBuilderWorkspace.tsx
var SYSTEM_ORDER = [
	"5e-2024",
	"5e-2014",
	"pf2e",
	"pf1e"
];
var DEFAULT_SLOT_ASSIGNMENT = {
	str: 0,
	dex: 1,
	con: 2,
	int: 3,
	wis: 4,
	cha: 5
};
function getPoolValues(method, rolledPool) {
	if (method === "rolled") return rolledPool.map((r) => r.total);
	return STANDARD_ARRAY;
}
function mapSlotsToAbilities(assignment, pool) {
	return {
		str: pool[assignment.str] ?? 10,
		dex: pool[assignment.dex] ?? 10,
		con: pool[assignment.con] ?? 10,
		int: pool[assignment.int] ?? 10,
		wis: pool[assignment.wis] ?? 10,
		cha: pool[assignment.cha] ?? 10
	};
}
function computeRecommendedAssignment(keyAbility, castingAbility, pool) {
	const sortedIndices = pool.map((v, i) => ({
		v,
		i
	})).sort((a, b) => b.v - a.v).map((x) => x.i);
	const priority = [keyAbility];
	if (castingAbility && !priority.includes(castingAbility)) priority.push(castingAbility);
	for (const ab of [
		"con",
		"dex",
		"wis",
		"cha",
		"int",
		"str"
	]) if (!priority.includes(ab)) priority.push(ab);
	const assignment = { ...DEFAULT_SLOT_ASSIGNMENT };
	priority.forEach((ab, rank) => {
		assignment[ab] = sortedIndices[rank] ?? rank;
	});
	return assignment;
}
var CharacterBuilderWorkspace = ({ isOpen, mode, initialSystem = "5e-2024", initialCharacter, onClose, onSaveNew, onSaveEdited }) => {
	const [activeTab, setActiveTab] = (0, import_react.useState)("species-class");
	const [visitedTabs, setVisitedTabs] = (0, import_react.useState)(() => /* @__PURE__ */ new Set(["species-class"]));
	const [draft, setDraft] = (0, import_react.useState)(() => mode === "edit" && initialCharacter ? hydrateDraftFromCharacter(initialCharacter) : createInitialBuilderDraft(initialSystem));
	const [rolledPool, setRolledPool] = (0, import_react.useState)(() => rollAbilityPool());
	const [slotAssignment, setSlotAssignment] = (0, import_react.useState)(DEFAULT_SLOT_ASSIGNMENT);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [homebrewSpells, setHomebrewSpells] = (0, import_react.useState)([]);
	const [activePdfBook, setActivePdfBook] = (0, import_react.useState)(null);
	const [uploadedPdfs, setUploadedPdfs] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		fetchHomebrewOnceFromFirestore().then((entries) => {
			if (!Array.isArray(entries)) return;
			const parsed = entries.filter((e) => e.category === "Spell").map((e) => ({
				id: `hb-${e.id}`,
				name: e.title,
				system: e.system,
				baseLevel: 1,
				school: "Homebrew",
				castingTime: e.system === "pf2e" ? "2 Actions" : "1 Action",
				range: "60 ft",
				damageDice: e.damageDice,
				description: e.summary
			}));
			setHomebrewSpells(parsed);
		}).catch(() => {});
		authFetch("/api/sourcebooks/pdfs").then((res) => res.ok ? res.json() : null).then((data) => {
			if (data?.uploaded && typeof data.uploaded === "object") setUploadedPdfs(data.uploaded);
		}).catch(() => {});
	}, [isOpen]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		setErrorMsg(null);
		const freshPool = rollAbilityPool();
		setRolledPool(freshPool);
		if (mode === "edit" && initialCharacter) {
			const hydrated = hydrateDraftFromCharacter(initialCharacter);
			setDraft(hydrated);
			setActiveTab("species-class");
			setVisitedTabs(/* @__PURE__ */ new Set([
				"species-class",
				"abilities",
				"details",
				"equipment",
				"spells",
				"skills",
				"feats",
				"review"
			]));
		} else {
			const fresh = createInitialBuilderDraft(initialSystem);
			const cls = ALL_CLASS_OPTIONS.find((c) => c.id === fresh.classId) ?? ALL_CLASS_OPTIONS.find((c) => c.system === initialSystem);
			const rec = computeRecommendedAssignment(cls.keyAbility, cls.castingAbility, STANDARD_ARRAY);
			fresh.baseAbilities = mapSlotsToAbilities(rec, STANDARD_ARRAY);
			fresh.customInventory = buildStartingPackageInventory(cls);
			setSlotAssignment(rec);
			setDraft(fresh);
			setActiveTab("species-class");
			setVisitedTabs(/* @__PURE__ */ new Set(["species-class"]));
		}
	}, [
		isOpen,
		mode,
		initialSystem,
		initialCharacter?.id
	]);
	const racesForSystem = (0, import_react.useMemo)(() => ALL_RACE_OPTIONS.filter((r) => r.system === draft.system), [draft.system]);
	const classesForSystem = (0, import_react.useMemo)(() => ALL_CLASS_OPTIONS.filter((c) => c.system === draft.system), [draft.system]);
	const backgroundsForSystem = (0, import_react.useMemo)(() => ALL_BACKGROUND_OPTIONS.filter((b) => b.system === draft.system), [draft.system]);
	const selectedRace = (0, import_react.useMemo)(() => racesForSystem.find((r) => r.id === draft.raceId) ?? racesForSystem[0], [racesForSystem, draft.raceId]);
	const selectedClass = (0, import_react.useMemo)(() => classesForSystem.find((c) => c.id === draft.classId) ?? classesForSystem[0], [classesForSystem, draft.classId]);
	const subclassesForClass = (0, import_react.useMemo)(() => ALL_SUBCLASS_OPTIONS.filter((s) => s.classId === selectedClass.id), [selectedClass.id]);
	const selectedSubclass = (0, import_react.useMemo)(() => subclassesForClass.find((s) => s.id === draft.subclassId) ?? subclassesForClass[0], [subclassesForClass, draft.subclassId]);
	const selectedBg = (0, import_react.useMemo)(() => backgroundsForSystem.find((b) => b.id === draft.backgroundId), [backgroundsForSystem, draft.backgroundId]);
	const resolvedOriginFeat = (0, import_react.useMemo)(() => {
		if (!selectedBg?.originFeat) return void 0;
		return selectedBg.originFeat === "Choose Any Origin Feat" ? draft.customOriginFeat || "Alert" : selectedBg.originFeat;
	}, [selectedBg, draft.customOriginFeat]);
	const editionBonuses = (0, import_react.useMemo)(() => computeEditionAbilityBonuses(draft), [draft]);
	const finalAbilities = (0, import_react.useMemo)(() => ({
		str: draft.baseAbilities.str + editionBonuses.str,
		dex: draft.baseAbilities.dex + editionBonuses.dex,
		con: draft.baseAbilities.con + editionBonuses.con,
		int: draft.baseAbilities.int + editionBonuses.int,
		wis: draft.baseAbilities.wis + editionBonuses.wis,
		cha: draft.baseAbilities.cha + editionBonuses.cha
	}), [draft.baseAbilities, editionBonuses]);
	const languageCap = (0, import_react.useMemo)(() => computeLanguageCap({
		system: draft.system,
		intScore: finalAbilities.int,
		raceId: selectedRace.id,
		backgroundId: selectedBg?.id ?? ""
	}), [
		draft.system,
		finalAbilities.int,
		selectedRace.id,
		selectedBg?.id
	]);
	const skillCap = (0, import_react.useMemo)(() => computeLevel1SkillCap({
		system: draft.system,
		classId: selectedClass.id,
		raceId: selectedRace.id,
		backgroundId: selectedBg?.id ?? "",
		intScore: finalAbilities.int,
		favoredClassBonus: draft.favoredClassBonus,
		customOriginFeat: draft.customOriginFeat
	}), [
		draft.system,
		selectedClass.id,
		selectedRace.id,
		selectedBg?.id,
		finalAbilities.int,
		draft.favoredClassBonus,
		draft.customOriginFeat
	]);
	const isSpellcaster = (0, import_react.useMemo)(() => isCharacterSpellcaster({
		cls: selectedClass,
		subclass: selectedSubclass,
		level: draft.level,
		resolvedOriginFeat
	}), [
		selectedClass,
		selectedSubclass,
		draft.level,
		resolvedOriginFeat
	]);
	const featAllocation = (0, import_react.useMemo)(() => computeFeatAllocation({
		system: draft.system,
		race: selectedRace,
		cls: selectedClass,
		level: draft.level
	}), [
		draft.system,
		selectedRace,
		selectedClass,
		draft.level
	]);
	const visibleTabs = (0, import_react.useMemo)(() => getVisibleBuilderTabs({
		isSpellcaster,
		showFeatsTab: featAllocation.showFeatsTab
	}), [isSpellcaster, featAllocation.showFeatsTab]);
	(0, import_react.useEffect)(() => {
		if (activeTab === "preferences") return;
		if (!visibleTabs.some((t) => t.id === activeTab)) setActiveTab("species-class");
	}, [activeTab, visibleTabs]);
	(0, import_react.useEffect)(() => {
		setDraft((prev) => {
			const current = prev.selectedLanguages ?? languageCap.fixedLanguages;
			const enforced = enforceLanguageCap(current, languageCap.fixedLanguages, languageCap.totalMaxLanguages);
			if (enforced.length === current.length && enforced.every((l, i) => l === current[i])) return prev;
			return {
				...prev,
				selectedLanguages: enforced
			};
		});
	}, [languageCap.fixedLanguages.join("|"), languageCap.totalMaxLanguages]);
	const previewSheet = (0, import_react.useMemo)(() => buildCharacterFromWizard({
		...draft,
		name: draft.name.trim() || `New ${selectedClass.name}`
	}, {
		homebrewSpells,
		previousSheet: mode === "edit" ? initialCharacter : void 0
	}), [
		draft,
		selectedClass.name,
		homebrewSpells,
		mode,
		initialCharacter
	]);
	const spellStats = (0, import_react.useMemo)(() => calculateSpellcastingStats(previewSheet), [previewSheet]);
	const activeInventory = (0, import_react.useMemo)(() => {
		if (Array.isArray(draft.customInventory)) return draft.customInventory;
		return previewSheet.inventory ?? buildStartingPackageInventory(selectedClass);
	}, [
		draft.customInventory,
		previewSheet.inventory,
		selectedClass
	]);
	const activeGold = typeof draft.customGoldPieces === "number" ? draft.customGoldPieces : previewSheet.goldPieces ?? 15;
	const goToTab = (tab) => {
		setActiveTab(tab);
		setVisitedTabs((prev) => {
			const next = new Set(prev);
			next.add(tab);
			return next;
		});
	};
	const handleSwitchSystem = (nextSystem) => {
		if (nextSystem === draft.system) return;
		const fresh = createInitialBuilderDraft(nextSystem);
		const cls = ALL_CLASS_OPTIONS.find((c) => c.id === fresh.classId) ?? ALL_CLASS_OPTIONS.find((c) => c.system === nextSystem);
		const rec = computeRecommendedAssignment(cls.keyAbility, cls.castingAbility, STANDARD_ARRAY);
		fresh.name = draft.name;
		fresh.baseAbilities = mapSlotsToAbilities(rec, STANDARD_ARRAY);
		fresh.customInventory = buildStartingPackageInventory(cls);
		setSlotAssignment(rec);
		setDraft(fresh);
	};
	const handleSelectRace = (raceId) => {
		const nextRace = racesForSystem.find((r) => r.id === raceId);
		if (!nextRace) return;
		setDraft((prev) => {
			const nextCap = computeLanguageCap({
				system: prev.system,
				intScore: finalAbilities.int,
				raceId: nextRace.id,
				backgroundId: prev.backgroundId
			});
			const existingOptional = (prev.selectedLanguages ?? []).filter((l) => !selectedRace.languages.includes(l));
			const nextLanguages = enforceLanguageCap([...nextCap.fixedLanguages, ...existingOptional], nextCap.fixedLanguages, nextCap.totalMaxLanguages);
			return {
				...prev,
				raceId: nextRace.id,
				selectedLanguages: nextLanguages
			};
		});
	};
	const handleSelectClass = (classId) => {
		const nextCls = classesForSystem.find((c) => c.id === classId);
		if (!nextCls) return;
		const nextSubs = ALL_SUBCLASS_OPTIONS.filter((s) => s.classId === nextCls.id);
		const nextGoldCfg = STARTING_GOLD_BY_CLASS[nextCls.id];
		const nextSkillCap = computeLevel1SkillCap({
			system: draft.system,
			classId: nextCls.id,
			raceId: selectedRace.id,
			backgroundId: selectedBg?.id ?? "",
			intScore: finalAbilities.int,
			favoredClassBonus: draft.favoredClassBonus,
			customOriginFeat: draft.customOriginFeat
		});
		const defaultSkills = enforceLevel1SkillCap(nextCls.classSkills.filter((s) => s.rank !== "untrained").map((s) => s.id), nextSkillCap.lockedSkillIds, nextSkillCap.maxClassSkillPicks);
		const defaultExpertise = enforceExpertiseCap(nextCls.classSkills.filter((s) => s.rank === "expert").map((s) => s.id), defaultSkills, nextSkillCap.maxExpertise);
		let nextAbilitiesPatch = {};
		if (mode === "create" && draft.abilityMethod === "standard-array" && !visitedTabs.has("abilities")) {
			const rec = computeRecommendedAssignment(nextCls.keyAbility, nextCls.castingAbility, STANDARD_ARRAY);
			setSlotAssignment(rec);
			nextAbilitiesPatch = { baseAbilities: mapSlotsToAbilities(rec, STANDARD_ARRAY) };
		}
		setDraft((prev) => ({
			...prev,
			...nextAbilitiesPatch,
			classId: nextCls.id,
			subclassId: nextSubs[0]?.id ?? "",
			selectedSkillIds: defaultSkills,
			expertiseSkillIds: defaultExpertise,
			selectedSpellNames: nextCls.startingSpells.map((s) => s.name),
			selectedClassChoices: {},
			startingGoldBudget: nextGoldCfg?.defaultGp ?? 125,
			customInventory: buildStartingPackageInventory(nextCls),
			customGoldPieces: prev.equipmentMode === "gold" ? nextGoldCfg?.defaultGp ?? 125 : 15
		}));
	};
	const handleChangeLevel = (nextLevel) => {
		const clamped = Math.max(1, Math.min(20, Math.floor(nextLevel || 1)));
		const nextGated = getLevelGatedClassFeatures({
			cls: selectedClass,
			subclass: selectedSubclass,
			level: clamped
		});
		const allowedChoiceKeys = new Set(nextGated.unlockedChoices.map((c) => c.key));
		setDraft((prev) => {
			const prunedChoices = {};
			for (const [k, v] of Object.entries(prev.selectedClassChoices ?? {})) if (allowedChoiceKeys.has(k)) prunedChoices[k] = v;
			return {
				...prev,
				level: clamped,
				selectedClassChoices: prunedChoices
			};
		});
	};
	const handleToggleLanguage = (lang) => {
		if (languageCap.fixedLanguages.includes(lang)) return;
		setDraft((prev) => {
			const curr = prev.selectedLanguages ?? languageCap.fixedLanguages;
			const next = curr.includes(lang) ? curr.filter((l) => l !== lang) : curr.length < languageCap.totalMaxLanguages ? [...curr, lang] : curr;
			return {
				...prev,
				selectedLanguages: enforceLanguageCap(next, languageCap.fixedLanguages, languageCap.totalMaxLanguages)
			};
		});
	};
	const handleToggleSkill = (skillId) => {
		if (skillCap.lockedSkillIds.includes(skillId)) return;
		setDraft((prev) => {
			const curr = prev.selectedSkillIds ?? skillCap.lockedSkillIds;
			const isTrained = curr.includes(skillId);
			let nextSkills;
			if (isTrained) nextSkills = curr.filter((id) => id !== skillId);
			else nextSkills = enforceLevel1SkillCap([...curr, skillId], skillCap.lockedSkillIds, skillCap.maxClassSkillPicks);
			const nextExp = enforceExpertiseCap(prev.expertiseSkillIds ?? [], nextSkills, skillCap.maxExpertise);
			return {
				...prev,
				selectedSkillIds: nextSkills,
				expertiseSkillIds: nextExp
			};
		});
	};
	const handleToggleExpertise = (skillId) => {
		setDraft((prev) => {
			const currExp = prev.expertiseSkillIds ?? [];
			const nextExp = currExp.includes(skillId) ? currExp.filter((id) => id !== skillId) : enforceExpertiseCap([...currExp, skillId], prev.selectedSkillIds ?? [], skillCap.maxExpertise);
			return {
				...prev,
				expertiseSkillIds: nextExp
			};
		});
	};
	const handleSelectBackground = (bgId) => {
		const nextBg = backgroundsForSystem.find((b) => b.id === bgId);
		setDraft((prev) => ({
			...prev,
			backgroundId: bgId,
			bgPrimaryAbility: nextBg?.abilityOptions[0] ?? prev.bgPrimaryAbility,
			bgSecondaryAbility: nextBg?.abilityOptions[1] ?? prev.bgSecondaryAbility,
			bgTertiaryAbility: nextBg?.abilityOptions[2] ?? prev.bgTertiaryAbility
		}));
	};
	const handleChangeAbilityMethod = (method) => {
		if (method === "standard-array" || method === "rolled") {
			const pool = getPoolValues(method, rolledPool);
			const rec = computeRecommendedAssignment(selectedClass.keyAbility, selectedClass.castingAbility, pool);
			setSlotAssignment(rec);
			setDraft((prev) => ({
				...prev,
				abilityMethod: method,
				baseAbilities: mapSlotsToAbilities(rec, pool)
			}));
		} else if (method === "point-buy") setDraft((prev) => ({
			...prev,
			abilityMethod: "point-buy",
			baseAbilities: {
				str: 10,
				dex: 10,
				con: 10,
				int: 10,
				wis: 10,
				cha: 10
			}
		}));
		else setDraft((prev) => ({
			...prev,
			abilityMethod: "manual"
		}));
	};
	const handleAssignSlot = (ab, targetSlot) => {
		const pool = getPoolValues(draft.abilityMethod, rolledPool);
		const next = { ...slotAssignment };
		const existingOwner = ABILITY_ORDER$1.find((k) => k !== ab && next[k] === targetSlot);
		if (existingOwner) next[existingOwner] = next[ab];
		next[ab] = targetSlot;
		setSlotAssignment(next);
		setDraft((prev) => ({
			...prev,
			baseAbilities: mapSlotsToAbilities(next, pool)
		}));
	};
	const handleRerollAll = () => {
		const nextPool = rollAbilityPool();
		setRolledPool(nextPool);
		const vals = nextPool.map((r) => r.total);
		const rec = computeRecommendedAssignment(selectedClass.keyAbility, selectedClass.castingAbility, vals);
		setSlotAssignment(rec);
		setDraft((prev) => ({
			...prev,
			abilityMethod: "rolled",
			baseAbilities: mapSlotsToAbilities(rec, vals)
		}));
	};
	const handleRerollSingleSet = (idx) => {
		const nextPool = rolledPool.map((item, i) => i === idx ? roll4d6RerollOnesDropLowest(cryptoRandomFloat, item.id) : item);
		setRolledPool(nextPool);
		const vals = nextPool.map((r) => r.total);
		setDraft((prev) => ({
			...prev,
			baseAbilities: mapSlotsToAbilities(slotAssignment, vals)
		}));
	};
	const handleAutoAssignClassBest = () => {
		if (draft.abilityMethod === "standard-array" || draft.abilityMethod === "rolled") {
			const pool = getPoolValues(draft.abilityMethod, rolledPool);
			const rec = computeRecommendedAssignment(selectedClass.keyAbility, selectedClass.castingAbility, pool);
			setSlotAssignment(rec);
			setDraft((prev) => ({
				...prev,
				baseAbilities: mapSlotsToAbilities(rec, pool)
			}));
		} else {
			const rec = computeRecommendedAssignment(selectedClass.keyAbility, selectedClass.castingAbility, STANDARD_ARRAY);
			setDraft((prev) => ({
				...prev,
				baseAbilities: mapSlotsToAbilities(rec, STANDARD_ARRAY)
			}));
		}
	};
	const handleAdjustPointBuy = (ab, delta) => {
		const min = draft.system === "pf1e" ? 7 : 8;
		const max = draft.system === "pf1e" ? 18 : 15;
		setDraft((prev) => {
			const nextVal = Math.max(min, Math.min(max, prev.baseAbilities[ab] + delta));
			return {
				...prev,
				baseAbilities: {
					...prev.baseAbilities,
					[ab]: nextVal
				}
			};
		});
	};
	const handleSetManualAbility = (ab, score) => {
		setDraft((prev) => ({
			...prev,
			baseAbilities: {
				...prev.baseAbilities,
				[ab]: score
			}
		}));
	};
	const handleSave = async () => {
		setErrorMsg(null);
		const finalName = draft.name.trim() || `New ${selectedClass.name}`;
		setSaving(true);
		try {
			const finalSheet = buildCharacterFromWizard({
				...draft,
				name: finalName,
				customInventory: activeInventory,
				customGoldPieces: activeGold
			}, {
				homebrewSpells,
				previousSheet: mode === "edit" ? initialCharacter : void 0
			});
			if (mode === "edit") await onSaveEdited(finalSheet);
			else await onSaveNew(finalSheet);
			onClose();
		} catch (err) {
			setErrorMsg(err instanceof Error ? err.message : "Unable to save character.");
		} finally {
			setSaving(false);
		}
	};
	if (!isOpen) return null;
	const completedTabs = {
		"species-class": Boolean(selectedRace && selectedClass),
		abilities: visitedTabs.has("abilities"),
		details: Boolean(draft.name.trim()) || visitedTabs.has("details"),
		equipment: activeInventory.length > 0 && visitedTabs.has("equipment"),
		spells: !isSpellcaster || (draft.selectedSpellNames?.length ?? 0) > 0 || visitedTabs.has("spells"),
		skills: (draft.selectedSkillIds?.length ?? 0) > 0 && visitedTabs.has("skills"),
		feats: !featAllocation.showFeatsTab || (draft.selectedFeats?.filter(Boolean).length ?? 0) >= featAllocation.standaloneSlots.length || visitedTabs.has("feats"),
		review: visitedTabs.has("review")
	};
	const currentVisibleIdx = visibleTabs.findIndex((t) => t.id === activeTab);
	const prevTab = currentVisibleIdx > 0 ? visibleTabs[currentVisibleIdx - 1] : null;
	const nextTab = currentVisibleIdx >= 0 && currentVisibleIdx < visibleTabs.length - 1 ? visibleTabs[currentVisibleIdx + 1] : null;
	const editionRulebooks = OFFICIAL_RULEBOOKS.filter((b) => b.system === draft.system);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[60] bg-[#111014]/78 backdrop-blur-[2px] text-slate-900 dark:text-slate-100 flex flex-col overflow-hidden",
		"data-testid": "character-builder-workspace",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "bg-[#1A1820] text-white border-b border-black/30 shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-[1440px] mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-label": "Back to Character Sheet",
								onClick: onClose,
								className: "px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-200 hover:bg-white/10 flex items-center gap-1.5 whitespace-nowrap cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Back"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Character Preferences",
								title: "Edition, HP Mode & Sourcebook Preferences",
								"data-testid": "builder-preferences-btn",
								onClick: () => goToTab(activeTab === "preferences" ? "species-class" : "preferences"),
								className: `p-2 rounded-lg transition-colors cursor-pointer ${activeTab === "preferences" ? "bg-[#D99A32] text-[#111014]" : "text-slate-300 hover:text-white hover:bg-white/10"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							"aria-label": "Character Creation Steps",
							className: "flex-1 flex items-center justify-start md:justify-center gap-1 overflow-x-auto no-scrollbar py-1",
							children: visibleTabs.map((tab) => {
								const isActive = activeTab === tab.id;
								const isDone = Boolean(completedTabs[tab.id]) && !isActive;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": `builder-step-${tab.id}`,
									onClick: () => goToTab(tab.id),
									className: `px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${isActive ? "bg-[#D99A32] text-[#111014]" : "text-slate-300 hover:text-white hover:bg-white/10"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `w-4 h-4 rounded-full text-[10px] font-mono-tabular font-bold flex items-center justify-center ${isActive ? "bg-white text-[#D99A32]" : isDone ? "bg-emerald-500 text-white" : "bg-white/15 text-slate-200"}`,
											children: isDone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5" }) : tab.stepNumber
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden xl:inline",
											children: tab.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "xl:hidden",
											children: tab.shortLabel
										})
									]
								}, tab.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: saving,
								"data-testid": "builder-header-save-btn",
								onClick: handleSave,
								className: "px-3.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] disabled:opacity-50 text-[#111014] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: saving ? "Saving..." : mode === "edit" ? "Save Sheet" : "Finish & Open"
								})]
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuilderLiveSummaryBar, {
				draft,
				previewSheet,
				selectedClass,
				selectedRace,
				activeTab,
				completedTabs,
				visibleTabIds: visibleTabs.map((t) => t.id),
				onJumpToTab: goToTab
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1 overflow-y-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-[1160px] mx-auto px-3 sm:px-6 py-6 space-y-6",
					children: [
						errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs font-semibold text-red-600 dark:text-red-400",
							children: errorMsg
						}),
						activeTab === "preferences" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							"data-testid": "builder-preferences-view",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-5 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-xl font-bold text-slate-900 dark:text-slate-100",
											children: "Edition & Campaign Preferences"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
											children: "Switch rulesets, Hit Point calculation mode, encumbrance, or inspect official sourcebooks."
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => goToTab("species-class"),
											className: "px-3.5 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold whitespace-nowrap cursor-pointer",
											children: "Return to Step 1"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
										children: SYSTEM_ORDER.map((sys) => {
											const active = draft.system === sys;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: mode === "edit",
												onClick: () => handleSwitchSystem(sys),
												className: `p-3.5 rounded-xl border text-left transition-colors cursor-pointer disabled:opacity-60 ${active ? "border-[#D99A32] bg-[#D99A32]/8 dark:bg-[#D99A32]/15" : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] hover:border-slate-400 dark:hover:border-slate-600"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-display text-sm font-bold text-slate-900 dark:text-slate-100",
													children: SYSTEM_LABELS[sys]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2",
													children: SYSTEM_DESCRIPTIONS[sys].subtitle
												})]
											}, sys);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-200 dark:border-slate-800",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "text-xs font-bold text-slate-900 dark:text-slate-100",
													children: "Hit Point Calculation"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													value: draft.preferences?.hpMode ?? DEFAULT_PREFERENCES.hpMode,
													onChange: (e) => setDraft((prev) => ({
														...prev,
														preferences: {
															...prev.preferences ?? DEFAULT_PREFERENCES,
															hpMode: e.target.value
														}
													})),
													className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "fixed",
														children: "Fixed Average per Level"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "rolled",
														children: "Rolled Hit Die per Level"
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "text-xs font-bold text-slate-900 dark:text-slate-100",
													children: "Advancement Type"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													value: draft.preferences?.advancement ?? DEFAULT_PREFERENCES.advancement,
													onChange: (e) => setDraft((prev) => ({
														...prev,
														preferences: {
															...prev.preferences ?? DEFAULT_PREFERENCES,
															advancement: e.target.value
														}
													})),
													className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "milestone",
														children: "Milestone"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "xp",
														children: "Experience Points (XP)"
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "text-xs font-bold text-slate-900 dark:text-slate-100",
													children: "Homebrew Content"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setDraft((prev) => ({
														...prev,
														preferences: {
															...prev.preferences ?? DEFAULT_PREFERENCES,
															allowHomebrew: !(prev.preferences?.allowHomebrew ?? true)
														}
													})),
													className: "w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100 text-left cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800",
													children: draft.preferences?.allowHomebrew ?? true ? "Enabled (Custom Spells & Items Allowed)" : "Disabled (Official Sources Only)"
												})]
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-5 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-display text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 text-[#D99A32]" }),
										SYSTEM_SHORT_LABELS[draft.system],
										" Sourcebooks & Reference PDFs (",
										editionRulebooks.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto pr-1",
									children: editionRulebooks.map((book) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setActivePdfBook(book),
										className: "p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] hover:bg-slate-100 dark:hover:bg-slate-800 text-left flex items-center justify-between gap-2 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-slate-900 dark:text-slate-100 truncate",
												children: book.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-slate-500 dark:text-slate-400",
												children: [
													book.shortCode,
													" · ",
													book.editionYear
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-4 h-4 text-[#D99A32] shrink-0" })]
									}, book.id))
								})]
							})]
						}),
						activeTab === "species-class" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuilderSpeciesClassStep, {
							draft,
							racesForSystem,
							classesForSystem,
							subclassesForClass,
							selectedRace,
							selectedClass,
							selectedSubclass,
							languageCap,
							finalIntScore: finalAbilities.int,
							onSelectRace: handleSelectRace,
							onSelectClass: handleSelectClass,
							onSelectSubclass: (subclassId) => setDraft((prev) => ({
								...prev,
								subclassId
							})),
							onChangeLevel: handleChangeLevel,
							onChangeHumanBonusAbility: (ab) => setDraft((prev) => ({
								...prev,
								humanBonusAbility: ab
							})),
							onChangeVariantHumanAbilities: (primary, secondary) => setDraft((prev) => ({
								...prev,
								bgPrimaryAbility: primary,
								bgSecondaryAbility: secondary
							})),
							onToggleLanguage: handleToggleLanguage,
							onChangeClassChoice: (key, value) => setDraft((prev) => ({
								...prev,
								selectedClassChoices: {
									...prev.selectedClassChoices ?? {},
									[key]: value
								}
							}))
						}),
						activeTab === "abilities" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuilderAbilitiesStep, {
							draft,
							selectedClass,
							editionBonuses,
							finalAbilities,
							rolledPool,
							slotAssignment,
							onChangeMethod: handleChangeAbilityMethod,
							onAssignSlot: handleAssignSlot,
							onRerollAll: handleRerollAll,
							onRerollSingleSet: handleRerollSingleSet,
							onAutoAssignClassBest: handleAutoAssignClassBest,
							onAdjustPointBuy: handleAdjustPointBuy,
							onSetManualAbility: handleSetManualAbility
						}),
						activeTab === "details" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuilderBasicDetailsStep, {
							draft,
							backgroundsForSystem,
							selectedBg,
							selectedClass,
							onUpdateDraft: (patch) => setDraft((prev) => ({
								...prev,
								...patch
							})),
							onSelectBackground: handleSelectBackground,
							onRollLevelHp: (lvl) => {
								const rolled = rollDie(selectedClass.hitDie);
								setDraft((prev) => ({
									...prev,
									customHpByLevel: {
										...prev.customHpByLevel ?? {},
										[lvl]: rolled
									}
								}));
							}
						}),
						activeTab === "equipment" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuilderEquipmentBlocks, {
							system: draft.system,
							selectedClass,
							equipmentMode: draft.equipmentMode ?? "package",
							startingGoldBudget: draft.startingGoldBudget ?? STARTING_GOLD_BY_CLASS[selectedClass.id]?.defaultGp ?? 125,
							goldPieces: activeGold,
							currentAc: calculateArmorClass(previewSheet).standard,
							inventory: activeInventory,
							onChangeMode: (nextMode) => {
								const defaultGp = STARTING_GOLD_BY_CLASS[selectedClass.id]?.defaultGp ?? 125;
								setDraft((prev) => ({
									...prev,
									equipmentMode: nextMode,
									customInventory: nextMode === "package" ? buildStartingPackageInventory(selectedClass) : [],
									customGoldPieces: nextMode === "gold" ? defaultGp : 15,
									startingGoldBudget: defaultGp
								}));
							},
							onRollGold: () => {
								const rolledGp = rollStartingGold(selectedClass.id);
								setDraft((prev) => ({
									...prev,
									startingGoldBudget: rolledGp,
									customGoldPieces: rolledGp
								}));
							},
							onChangeGold: (gp) => setDraft((prev) => ({
								...prev,
								customGoldPieces: gp
							})),
							onResetPackage: () => setDraft((prev) => ({
								...prev,
								equipmentMode: "package",
								customInventory: buildStartingPackageInventory(selectedClass),
								customGoldPieces: 15
							})),
							onChangeInventory: (nextInv, nextGold) => setDraft((prev) => ({
								...prev,
								customInventory: nextInv,
								...typeof nextGold === "number" ? { customGoldPieces: nextGold } : {}
							}))
						}),
						activeTab === "spells" && isSpellcaster && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuilderSpellsStep, {
							system: draft.system,
							selectedClass,
							level: draft.level,
							selectedSpellNames: draft.selectedSpellNames ?? [],
							spellSaveDc: spellStats.spellSaveDc,
							spellAttackBonus: spellStats.spellAttackBonus,
							spellSlots: previewSheet.spellSlots,
							allowHomebrew: draft.preferences?.allowHomebrew ?? true,
							homebrewSpells,
							onToggleSpell: (spellName) => setDraft((prev) => {
								const curr = prev.selectedSpellNames ?? [];
								const exists = curr.includes(spellName);
								return {
									...prev,
									selectedSpellNames: exists ? curr.filter((n) => n !== spellName) : [...curr, spellName]
								};
							}),
							onAddSpell: (spellName) => setDraft((prev) => {
								const curr = prev.selectedSpellNames ?? [];
								if (curr.includes(spellName)) return prev;
								return {
									...prev,
									selectedSpellNames: [...curr, spellName]
								};
							}),
							onRestoreDefaults: () => setDraft((prev) => ({
								...prev,
								selectedSpellNames: selectedClass.startingSpells.map((s) => s.name)
							})),
							onCreateHomebrewSpell: (entry) => setHomebrewSpells((prev) => [...prev, entry])
						}),
						activeTab === "skills" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuilderSkillsStep, {
							system: draft.system,
							selectedClass,
							level: draft.level,
							abilities: finalAbilities,
							skillCap,
							selectedSkillIds: draft.selectedSkillIds ?? skillCap.lockedSkillIds,
							expertiseSkillIds: draft.expertiseSkillIds ?? [],
							onToggleSkill: handleToggleSkill,
							onToggleExpertise: handleToggleExpertise
						}),
						activeTab === "feats" && featAllocation.showFeatsTab && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuilderFeatsStep, {
							system: draft.system,
							allocation: featAllocation,
							selectedFeats: draft.selectedFeats ?? [],
							onChangeFeatSlot: (slotIdx, featId) => setDraft((prev) => {
								const next = [...prev.selectedFeats ?? []];
								while (next.length <= slotIdx) next.push("");
								next[slotIdx] = featId;
								return {
									...prev,
									selectedFeats: next
								};
							})
						}),
						activeTab === "review" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuilderReviewTabs, {
							previewSheet,
							selectedRace,
							selectedClass,
							selectedSubclass,
							selectedBg,
							isSpellcaster,
							showFeatsTab: featAllocation.showFeatsTab,
							isEditing: mode === "edit",
							onJumpToStep: goToTab,
							onSaveCharacter: handleSave
						}),
						activeTab !== "preferences" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3",
							children: [prevTab ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "builder-prev-step-btn",
								onClick: () => goToTab(prevTab.id),
								className: "px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5 whitespace-nowrap cursor-pointer shadow-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }),
									prevTab.stepNumber,
									". ",
									prevTab.label
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}), nextTab ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "builder-next-step-btn",
								onClick: () => goToTab(nextTab.id),
								className: "px-5 py-2.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer",
								children: [
									"Next: ",
									nextTab.stepNumber,
									". ",
									nextTab.label,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: saving,
								onClick: handleSave,
								className: "px-5 py-2.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] disabled:opacity-50 text-[#111014] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-4 h-4" }), saving ? "Saving..." : mode === "edit" ? "Save Changes & Open Sheet" : "Create & Open Sheet"]
							})]
						})
					]
				})
			}),
			activePdfBook && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourcebookPdfModal, {
				book: activePdfBook,
				uploadedPdf: uploadedPdfs[activePdfBook.id],
				onUploadedPdfChange: (bookId, info) => setUploadedPdfs((prev) => {
					const next = { ...prev };
					if (info) next[bookId] = info;
					else delete next[bookId];
					return next;
				}),
				onClose: () => setActivePdfBook(null)
			})
		]
	});
};
// src/engine/characterSheetPanels.ts
var CHARACTER_SHEET_PANELS = [
	{
		id: "abilities",
		label: "Abilities & Saves",
		shortLabel: "Abilities",
		description: "Ability scores, saving throws, senses, and proficiencies"
	},
	{
		id: "skills",
		label: "Skills",
		shortLabel: "Skills",
		description: "Skill proficiencies, passive scores, and one-tap checks"
	},
	{
		id: "actions",
		label: "Actions",
		shortLabel: "Actions",
		description: "Weapons, strikes, attacks, damage rolls, and action economy"
	},
	{
		id: "spells",
		label: "Spells",
		shortLabel: "Spells",
		description: "Spellcasting stats, spell slots, prepared spells, and scaling"
	},
	{
		id: "inventory",
		label: "Inventory",
		shortLabel: "Inventory",
		description: "Equipped gear, currency, weight, and item management"
	},
	{
		id: "features",
		label: "Features & Traits",
		shortLabel: "Features",
		description: "Class features, ancestry traits, feats, and languages"
	},
	{
		id: "description",
		label: "Description & Notes",
		shortLabel: "Notes",
		description: "Background, biography, appearance, and session notes"
	}
];
function getPanelIndexById(panelId) {
	const idx = CHARACTER_SHEET_PANELS.findIndex((p) => p.id === panelId);
	return idx >= 0 ? idx : 0;
}
function clampPanelIndex(index) {
	if (!Number.isFinite(index)) return 0;
	return Math.max(0, Math.min(CHARACTER_SHEET_PANELS.length - 1, Math.trunc(index)));
}
function stepPanelIndex(currentIndex, delta, wrap = false) {
	const count = CHARACTER_SHEET_PANELS.length;
	const next = clampPanelIndex(currentIndex) + delta;
	if (wrap) return (next % count + count) % count;
	return clampPanelIndex(next);
}
function resolveSwipeAxisLock(dx, dy, thresholdPx = 10) {
	const absX = Math.abs(dx);
	const absY = Math.abs(dy);
	if (absX < thresholdPx && absY < thresholdPx) return "undecided";
	if (absX > absY * 1.15) return "horizontal";
	return "vertical";
}
function resolveSwipeTargetIndex(currentIndex, dx, elapsedMs, options) {
	const distanceThreshold = options?.distanceThresholdPx ?? 56;
	const velocityThreshold = options?.velocityThresholdPxPerMs ?? .35;
	const minVelocityDistance = options?.minVelocityDistancePx ?? 24;
	const velocity = Math.abs(dx) / Math.max(1, elapsedMs);
	if (!(Math.abs(dx) >= distanceThreshold) && !(Math.abs(dx) >= minVelocityDistance && velocity >= velocityThreshold)) return clampPanelIndex(currentIndex);
	return stepPanelIndex(currentIndex, dx < 0 ? 1 : -1, false);
}
function applyEdgeResistance(currentIndex, dx, maxOverscrollPx = 72) {
	const isAtStart = currentIndex <= 0 && dx > 0;
	const isAtEnd = currentIndex >= CHARACTER_SHEET_PANELS.length - 1 && dx < 0;
	if (!isAtStart && !isAtEnd) return dx;
	const resisted = dx * .25;
	return Math.max(-maxOverscrollPx, Math.min(maxOverscrollPx, resisted));
}
function computePassiveSenses(char) {
	const findSkillBonus = (keywords, fallbackAbility) => {
		const match = char.skills.find((sk) => keywords.some((kw) => sk.name.toLowerCase().includes(kw)));
		if (match) return calculateSkillBonus(char, match);
		return getAbilityMod(char.abilities[fallbackAbility]);
	};
	return {
		perception: 10 + findSkillBonus(["perception"], "wis"),
		investigation: 10 + findSkillBonus([
			"investigation",
			"lore",
			"arcana"
		], "int"),
		insight: 10 + findSkillBonus(["insight", "sense motive"], "wis")
	};
}
// src/components/CharacterSheetCarousel.tsx
function isInteractiveTarget(target) {
	if (!(target instanceof HTMLElement)) return false;
	return Boolean(target.closest("input, textarea, select, option, button, a, label, [role=\"button\"], [contenteditable=\"true\"]"));
}
var CharacterSheetCarousel = ({ activeIndex, onChangeIndex, slides, persistentTopSlot }) => {
	const safeIndex = clampPanelIndex(activeIndex);
	const [dragOffsetPx, setDragOffsetPx] = (0, import_react.useState)(0);
	const [isDragging, setIsDragging] = (0, import_react.useState)(false);
	const [isTransitioning, setIsTransitioning] = (0, import_react.useState)(false);
	const [previousIndex, setPreviousIndex] = (0, import_react.useState)(safeIndex);
	const tabRefs = (0, import_react.useRef)([]);
	const transitionTimerRef = (0, import_react.useRef)(null);
	const gestureRef = (0, import_react.useRef)({
		active: false,
		source: "touch",
		startX: 0,
		startY: 0,
		startTime: 0,
		axis: "undecided",
		lastDx: 0
	});
	const prevActiveRef = (0, import_react.useRef)(safeIndex);
	(0, import_react.useEffect)(() => {
		if (prevActiveRef.current !== safeIndex) {
			setPreviousIndex(prevActiveRef.current);
			prevActiveRef.current = safeIndex;
			setIsTransitioning(true);
			if (transitionTimerRef.current !== null) window.clearTimeout(transitionTimerRef.current);
			transitionTimerRef.current = window.setTimeout(() => {
				setIsTransitioning(false);
				setPreviousIndex(safeIndex);
			}, 280);
		}
	}, [safeIndex]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (transitionTimerRef.current !== null) window.clearTimeout(transitionTimerRef.current);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const activeTabEl = tabRefs.current[safeIndex];
		if (activeTabEl && typeof activeTabEl.scrollIntoView === "function") activeTabEl.scrollIntoView({
			behavior: "smooth",
			block: "nearest",
			inline: "center"
		});
	}, [safeIndex]);
	function goToIndex(nextIndex) {
		const clamped = clampPanelIndex(nextIndex);
		if (clamped !== safeIndex) onChangeIndex(clamped);
	}
	function handleStep(delta) {
		goToIndex(stepPanelIndex(safeIndex, delta, false));
	}
	function handleTabKeyDown(e) {
		if (e.key === "ArrowRight") {
			e.preventDefault();
			handleStep(1);
		} else if (e.key === "ArrowLeft") {
			e.preventDefault();
			handleStep(-1);
		} else if (e.key === "Home") {
			e.preventDefault();
			goToIndex(0);
		} else if (e.key === "End") {
			e.preventDefault();
			goToIndex(CHARACTER_SHEET_PANELS.length - 1);
		}
	}
	function handleTouchStart(e) {
		if (e.touches.length !== 1) return;
		const t = e.touches[0];
		if (shouldYieldTouchSwipe(e.target, e.currentTarget)) return;
		gestureRef.current = {
			active: true,
			source: "touch",
			startX: t.clientX,
			startY: t.clientY,
			startTime: performance.now(),
			axis: "undecided",
			lastDx: 0
		};
	}
	function handleTouchMove(e) {
		const g = gestureRef.current;
		if (!g.active || g.source !== "touch" || e.touches.length !== 1) return;
		const t = e.touches[0];
		const dx = t.clientX - g.startX;
		const dy = t.clientY - g.startY;
		if (g.axis === "undecided") {
			const resolved = resolveSwipeAxisLock(dx, dy, 10);
			if (resolved === "undecided") return;
			g.axis = resolved;
			if (resolved === "horizontal") setIsDragging(true);
		}
		if (g.axis === "horizontal") {
			g.lastDx = dx;
			setDragOffsetPx(applyEdgeResistance(safeIndex, dx));
		}
	}
	function finishGesture() {
		const g = gestureRef.current;
		if (!g.active) return;
		const wasHorizontal = g.axis === "horizontal";
		const dx = g.lastDx;
		const elapsed = performance.now() - g.startTime;
		g.active = false;
		g.axis = "undecided";
		g.lastDx = 0;
		setIsDragging(false);
		setDragOffsetPx(0);
		if (wasHorizontal) {
			const targetIndex = resolveSwipeTargetIndex(safeIndex, dx, elapsed);
			if (targetIndex !== safeIndex) onChangeIndex(targetIndex);
		}
	}
	function handleMouseDown(e) {
		if (e.button !== 0) return;
		if (isInteractiveTarget(e.target)) return;
		if (e.target instanceof HTMLElement && e.target.closest("[data-carousel-ignore-swipe=\"true\"]")) return;
		gestureRef.current = {
			active: true,
			source: "mouse",
			startX: e.clientX,
			startY: e.clientY,
			startTime: performance.now(),
			axis: "undecided",
			lastDx: 0
		};
	}
	function handleMouseMove(e) {
		const g = gestureRef.current;
		if (!g.active || g.source !== "mouse") return;
		if ((e.buttons & 1) === 0) {
			finishGesture();
			return;
		}
		const dx = e.clientX - g.startX;
		const dy = e.clientY - g.startY;
		if (g.axis === "undecided") {
			const resolved = resolveSwipeAxisLock(dx, dy, 14);
			if (resolved === "undecided") return;
			g.axis = resolved;
			if (resolved === "horizontal") setIsDragging(true);
		}
		if (g.axis === "horizontal") {
			g.lastDx = dx;
			setDragOffsetPx(applyEdgeResistance(safeIndex, dx));
		}
	}
	const activeMeta = CHARACTER_SHEET_PANELS[safeIndex];
	const prevMeta = safeIndex > 0 ? CHARACTER_SHEET_PANELS[safeIndex - 1] : null;
	const nextMeta = safeIndex < CHARACTER_SHEET_PANELS.length - 1 ? CHARACTER_SHEET_PANELS[safeIndex + 1] : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#242129] border border-[#363140] rounded-xl overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center bg-[#1A1820] border-b border-[#363140]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": prevMeta ? `Slide left to ${prevMeta.label}` : "At first section",
							disabled: !prevMeta,
							onClick: () => handleStep(-1),
							className: "min-h-[46px] min-w-[44px] flex items-center justify-center border-r border-[#363140] text-[#D4C8B4] hover:bg-[#2F2A37] hover:text-[#E8B95C] disabled:opacity-30 disabled:pointer-events-none transition-colors shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-5 h-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "tablist",
							"aria-label": "Character sheet sections",
							onKeyDown: handleTabKeyDown,
							className: "flex-1 flex items-stretch overflow-x-auto no-scrollbar scroll-smooth",
							children: CHARACTER_SHEET_PANELS.map((panel, idx) => {
								const isActive = idx === safeIndex;
								const slideData = slides.find((s) => s.id === panel.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									ref: (el) => {
										tabRefs.current[idx] = el;
									},
									type: "button",
									role: "tab",
									id: `sheet-tab-${panel.id}`,
									"aria-selected": isActive,
									"aria-controls": `sheet-panel-${panel.id}`,
									onClick: () => goToIndex(idx),
									className: `relative min-h-[46px] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${isActive ? "text-[#E8B95C] font-semibold bg-[#242129]" : "text-[#A99E8D] hover:text-[#F1E8D8] hover:bg-[#242129]"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden sm:inline",
											children: panel.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "sm:hidden",
											children: panel.shortLabel
										}),
										slideData?.countLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular text-[11px] opacity-80",
											children: [
												"(",
												slideData.countLabel,
												")"
											]
										}),
										isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: "absolute bottom-0 left-0 right-0 h-[3px] bg-[#D99A32]"
										})
									]
								}, panel.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": nextMeta ? `Slide right to ${nextMeta.label}` : "At last section",
							disabled: !nextMeta,
							onClick: () => handleStep(1),
							className: "min-h-[46px] min-w-[44px] flex items-center justify-center border-l border-[#363140] text-[#D4C8B4] hover:bg-[#2F2A37] hover:text-[#E8B95C] disabled:opacity-30 disabled:pointer-events-none transition-colors shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5" })
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-2 bg-[#242129] flex items-center justify-between gap-3 text-xs text-[#A99E8D]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 truncate",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display font-semibold text-[#F1E8D8]",
							children: activeMeta.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "hidden sm:inline",
							children: [" · ", activeMeta.description]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden md:inline text-[11px]",
							children: "Swipe or click arrows to slide"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono-tabular font-semibold text-[#E8B95C]",
							children: [
								safeIndex + 1,
								" / ",
								CHARACTER_SHEET_PANELS.length
							]
						})]
					})]
				})]
			}),
			persistentTopSlot,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-testid": "sheet-carousel-viewport",
				onTouchStart: handleTouchStart,
				onTouchMove: handleTouchMove,
				onTouchEnd: finishGesture,
				onTouchCancel: finishGesture,
				onMouseDown: handleMouseDown,
				onMouseMove: handleMouseMove,
				onMouseUp: finishGesture,
				onMouseLeave: () => {
					if (gestureRef.current.active && gestureRef.current.source === "mouse") finishGesture();
				},
				className: `overflow-x-hidden rounded-xl touch-pan-y ${isDragging ? "select-none cursor-grabbing" : ""}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-testid": "sheet-carousel-track",
					className: `flex items-start will-change-transform ${isDragging ? "transition-none" : "transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"}`,
					style: { transform: `translate3d(calc(${-safeIndex * 100}% + ${dragOffsetPx}px), 0, 0)` },
					children: CHARACTER_SHEET_PANELS.map((panel, idx) => {
						const slideData = slides.find((s) => s.id === panel.id);
						const isActive = idx === safeIndex;
						const isVisibleDuringMotion = isActive || (isDragging || isTransitioning) && (Math.abs(idx - safeIndex) <= 1 || idx === previousIndex);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							id: `sheet-panel-${panel.id}`,
							role: "tabpanel",
							"aria-labelledby": `sheet-tab-${panel.id}`,
							"aria-hidden": !isActive,
							className: `w-full shrink-0 transition-opacity duration-200 motion-reduce:transition-none ${isActive ? "opacity-100" : isVisibleDuringMotion ? "opacity-70 max-h-[800px] overflow-hidden pointer-events-none" : "h-0 overflow-hidden opacity-0 pointer-events-none"}`,
							children: slideData?.content
						}, panel.id);
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#1A1820] border border-[#363140] rounded-xl px-2.5 py-1.5 flex items-center justify-between gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: !prevMeta,
						onClick: () => handleStep(-1),
						className: "min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-[#D4C8B4] hover:bg-[#2F2A37] hover:text-[#F1E8D8] disabled:opacity-35 disabled:pointer-events-none whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate max-w-[110px] sm:max-w-[160px]",
							children: prevMeta ? prevMeta.shortLabel : "Start"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1",
						role: "group",
						"aria-label": "Slide page indicators",
						children: CHARACTER_SHEET_PANELS.map((panel, idx) => {
							const active = idx === safeIndex;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": `Jump to ${panel.label}`,
								onClick: () => goToIndex(idx),
								className: "min-h-[36px] min-w-[20px] sm:min-w-[24px] flex items-center justify-center group",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `block rounded-full transition-all duration-200 ${active ? "w-5 h-2 bg-[#D99A32]" : "w-2 h-2 bg-[#363140] group-hover:bg-[#363140]"}` })
							}, panel.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: !nextMeta,
						onClick: () => handleStep(1),
						className: "min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-[#D4C8B4] hover:bg-[#2F2A37] hover:text-[#F1E8D8] disabled:opacity-35 disabled:pointer-events-none whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate max-w-[110px] sm:max-w-[160px]",
							children: nextMeta ? nextMeta.shortLabel : "End"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 shrink-0" })]
					})
				]
			})
		]
	});
};
// src/components/EquipmentManagerPanel.tsx
var CATEGORY_TABS = [
	{
		id: "all",
		label: "All"
	},
	{
		id: "equipped",
		label: "Equipped"
	},
	{
		id: "weapon",
		label: "Weapons"
	},
	{
		id: "armor-shield",
		label: "Armor & Shields"
	},
	{
		id: "gear",
		label: "Gear"
	}
];
var DAMAGE_TYPES = [
	"slashing",
	"piercing",
	"bludgeoning",
	"fire",
	"cold",
	"lightning",
	"radiant",
	"necrotic",
	"force",
	"acid",
	"poison",
	"psychic",
	"thunder"
];
var WEAPON_MASTERIES = [
	"",
	"Cleave",
	"Graze",
	"Nick",
	"Push",
	"Sap",
	"Slow",
	"Topple",
	"Vex"
];
function createFormFromItem(item) {
	if (!item) return {
		name: "",
		category: "gear",
		costGp: 10,
		quantity: 1,
		weightLb: 1,
		equipped: false,
		summary: "",
		baseAc: 12,
		maxDexMode: "none",
		itemBonus: 2,
		armorCategory: "light",
		shieldBonus: 2,
		weaponAbility: "str",
		damageDice: "1d8",
		damageType: "slashing",
		magicBonus: 0,
		isFinesse: false,
		isAgile: false,
		isRanged: false,
		mastery: ""
	};
	const maxDex = item.armorStats?.maxDex;
	const maxDexMode = maxDex === null || maxDex === void 0 ? "none" : maxDex <= 0 ? "0" : maxDex === 2 ? "2" : maxDex === 3 ? "3" : maxDex === 4 ? "4" : "5";
	return {
		name: item.name,
		category: item.category,
		costGp: item.costGp,
		quantity: item.quantity,
		weightLb: item.weightLb ?? 0,
		equipped: Boolean(item.equipped),
		summary: item.summary ?? "",
		baseAc: item.armorStats?.baseAc ?? 12,
		maxDexMode,
		itemBonus: item.armorStats?.itemBonus ?? 2,
		armorCategory: item.armorStats?.armorCategory ?? "light",
		shieldBonus: item.shieldBonus ?? 2,
		weaponAbility: item.weaponStats?.ability ?? "str",
		damageDice: item.weaponStats?.damageDice ?? "1d8",
		damageType: item.weaponStats?.damageType ?? "slashing",
		magicBonus: item.weaponStats?.magicBonus ?? 0,
		isFinesse: Boolean(item.weaponStats?.isFinesse),
		isAgile: Boolean(item.weaponStats?.isAgile),
		isRanged: Boolean(item.weaponStats?.isRanged),
		mastery: item.weaponStats?.mastery ?? ""
	};
}
function formToItemPatch(form) {
	const maxDex = form.maxDexMode === "none" ? null : Number(form.maxDexMode);
	const defaultSummary = form.category === "armor" ? `AC ${form.baseAc}${maxDex === 0 ? "" : maxDex !== null ? ` + DEX (max +${maxDex})` : " + DEX"} (${form.armorCategory})` : form.category === "shield" ? `+${form.shieldBonus} AC Shield` : form.category === "weapon" ? `${form.damageDice}${form.magicBonus ? `+${form.magicBonus}` : ""} ${form.damageType}${form.mastery ? ` · ${form.mastery}` : ""}` : "Adventuring item";
	return {
		name: form.name.trim(),
		category: form.category,
		costGp: Math.max(0, Number(form.costGp) || 0),
		quantity: Math.max(1, Math.floor(Number(form.quantity) || 1)),
		weightLb: Math.max(0, Number(form.weightLb) || 0),
		equipped: form.equipped,
		summary: form.summary.trim() || defaultSummary,
		armorStats: form.category === "armor" ? {
			baseAc: Math.max(10, Math.min(24, Number(form.baseAc) || 11)),
			maxDex,
			itemBonus: Math.max(0, Math.min(10, Number(form.itemBonus) || 1)),
			armorCategory: form.armorCategory
		} : void 0,
		shieldBonus: form.category === "shield" ? Math.max(1, Math.min(6, Number(form.shieldBonus) || 2)) : void 0,
		weaponStats: form.category === "weapon" ? {
			ability: form.weaponAbility,
			damageDice: form.damageDice.trim() || "1d6",
			damageType: form.damageType.trim() || "slashing",
			magicBonus: Number(form.magicBonus) || 0,
			isFinesse: form.isFinesse,
			isAgile: form.isAgile,
			isRanged: form.isRanged,
			mastery: form.mastery || void 0
		} : void 0
	};
}
var EquipmentManagerPanel = ({ system, items, goldPieces, currentAc, contextLabel, onChangeInventory, onResetToClassPackage, initialOpenAddDrawer = false }) => {
	const [filterTab, setFilterTab] = (0, import_react.useState)("all");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [showAddDrawer, setShowAddDrawer] = (0, import_react.useState)(initialOpenAddDrawer);
	const [catalogSearch, setCatalogSearch] = (0, import_react.useState)("");
	const [catalogCategory, setCatalogCategory] = (0, import_react.useState)("all");
	const [selectedCatalogId, setSelectedCatalogId] = (0, import_react.useState)(EQUIPMENT_CATALOG[0]?.id ?? "");
	const [deductGoldOnAdd, setDeductGoldOnAdd] = (0, import_react.useState)(false);
	const [editingItemId, setEditingItemId] = (0, import_react.useState)(null);
	const [showCustomForm, setShowCustomForm] = (0, import_react.useState)(false);
	const [itemForm, setItemForm] = (0, import_react.useState)(() => createFormFromItem());
	const totalWeight = (0, import_react.useMemo)(() => computeTotalWeightLb(items), [items]);
	const equippedCount = (0, import_react.useMemo)(() => items.filter((i) => i.equipped).length, [items]);
	const armorAcAddition = (0, import_react.useMemo)(() => computeArmorAcAddition(items, system), [items, system]);
	const filteredItems = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return items.filter((item) => {
			if (filterTab === "equipped" && !item.equipped) return false;
			if (filterTab === "weapon" && item.category !== "weapon") return false;
			if (filterTab === "armor-shield" && item.category !== "armor" && item.category !== "shield") return false;
			if (filterTab === "gear" && item.category !== "gear") return false;
			if (!q) return true;
			return `${item.name} ${item.category} ${item.summary}`.toLowerCase().includes(q);
		});
	}, [
		items,
		filterTab,
		searchQuery
	]);
	const catalogPoolForCategory = (0, import_react.useMemo)(() => {
		if (catalogCategory === "all") return EQUIPMENT_CATALOG;
		if (catalogCategory === "armor-shield") return EQUIPMENT_CATALOG.filter((c) => c.category === "armor" || c.category === "shield");
		return EQUIPMENT_CATALOG.filter((c) => c.category === catalogCategory);
	}, [catalogCategory]);
	const activeSelectedCatalogItem = (0, import_react.useMemo)(() => {
		const q = catalogSearch.trim().toLowerCase();
		const visible = q ? catalogPoolForCategory.filter((c) => `${c.name} ${c.category} ${c.summary}`.toLowerCase().includes(q)) : catalogPoolForCategory;
		return visible.find((c) => c.id === selectedCatalogId) ?? visible[0] ?? null;
	}, [
		catalogPoolForCategory,
		catalogSearch,
		selectedCatalogId
	]);
	function handleAddFromCatalog(catItem) {
		if (deductGoldOnAdd && goldPieces < catItem.costGp) return;
		onChangeInventory(addCatalogItemToInventory(items, catItem, { source: "catalog" }), deductGoldOnAdd ? Math.max(0, goldPieces - catItem.costGp) : goldPieces);
	}
	function openEditItem(item) {
		setShowCustomForm(false);
		setEditingItemId(item.id);
		setItemForm(createFormFromItem(item));
	}
	function openCustomItemForm() {
		setEditingItemId(null);
		setShowCustomForm(true);
		setItemForm(createFormFromItem());
	}
	function handleSaveItemForm(e) {
		e.preventDefault();
		if (!itemForm.name.trim()) return;
		const patch = formToItemPatch(itemForm);
		if (editingItemId) {
			onChangeInventory(updateInventoryItem(items, editingItemId, patch));
			setEditingItemId(null);
		} else {
			onChangeInventory(addCustomItemToInventory(items, patch));
			setShowCustomForm(false);
		}
	}
	function adjustGold(delta) {
		onChangeInventory(items, Math.max(0, goldPieces + delta));
	}
	function renderCategoryIcon(cat) {
		if (cat === "weapon") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" });
		if (cat === "armor" || cat === "shield") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-4 h-4 text-[#D99A32] shrink-0" });
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Backpack, { className: "w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1A1820] p-3.5 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-x-5 gap-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 text-amber-600 shrink-0" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium text-slate-500 dark:text-slate-400",
								children: "Gold:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 0,
								"aria-label": "Gold Pieces",
								value: goldPieces,
								onChange: (e) => onChangeInventory(items, Math.max(0, Math.round(Number(e.target.value) || 0))),
								className: "w-20 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono-tabular text-sm font-semibold text-amber-700 dark:text-amber-400"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-slate-500",
								children: "gp"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hidden sm:flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Subtract 10 gold",
									onClick: () => adjustGold(-10),
									className: "px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800",
									children: "-10"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Add 10 gold",
									onClick: () => adjustGold(10),
									className: "px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800",
									children: "+10"
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-mono-tabular text-slate-900 dark:text-slate-100",
									children: items.length
								}),
								" ",
								"items (",
								equippedCount,
								" equipped)"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Weight:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: "font-mono-tabular text-slate-900 dark:text-slate-100",
									children: [totalWeight, " lb."]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Armor:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									"data-testid": "sheet-armor-ac-addition",
									className: "font-mono-tabular text-[#16A34A] dark:text-[#4ADE80]",
									children: armorAcAddition.displayBadge
								})
							] }),
							typeof currentAc === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Total AC:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-mono-tabular text-slate-900 dark:text-slate-100",
									children: currentAc
								})
							] })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 shrink-0",
					children: [
						onResetToClassPackage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onResetToClassPackage,
							className: "min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), "Reset Class Kit"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: openCustomItemForm,
							className: "min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-rose-600 dark:text-rose-400" }), "Custom Item"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowAddDrawer((v) => !v),
							className: "min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold uppercase tracking-wide whitespace-nowrap transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), showAddDrawer ? "Close Catalog" : "Add Items"]
						})
					]
				})]
			}),
			contextLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-slate-500 dark:text-slate-400",
				children: contextLabel
			}),
			showAddDrawer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "sheet-add-equipment-drawer",
				className: "rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-[#1A1820] p-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 text-[#D99A32]" }),
								"Add Equipment from Rulebook Catalog (",
								EQUIPMENT_CATALOG.length,
								" Official Items)"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: "Select an item from the dropdown to inspect its full stats before adding it to your sheet."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: deductGoldOnAdd,
									onChange: (e) => setDeductGoldOnAdd(e.target.checked),
									className: "rounded border-slate-300 text-[#D99A32]"
								}), "Deduct Gold on Add"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Close Add Items Catalog",
								onClick: () => setShowAddDrawer(false),
								className: "p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1.5",
						children: [
							{
								id: "all",
								label: "All Equipment"
							},
							{
								id: "armor-shield",
								label: "Armor & Shields"
							},
							{
								id: "weapon",
								label: "Weapons"
							},
							{
								id: "gear",
								label: "Backpack & Gear"
							}
						].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setCatalogCategory(cat.id);
								const nextPool = cat.id === "all" ? EQUIPMENT_CATALOG : cat.id === "armor-shield" ? EQUIPMENT_CATALOG.filter((c) => c.category === "armor" || c.category === "shield") : EQUIPMENT_CATALOG.filter((c) => c.category === cat.id);
								setSelectedCatalogId(nextPool[0]?.id ?? "");
							},
							className: `px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${catalogCategory === cat.id ? "bg-[#1A1820] text-[#111014] border-[#1A1820] dark:bg-[#D99A32] dark:border-[#D99A32]" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
							children: cat.label
						}, cat.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentCatalogPicker, {
						system,
						catalogItems: catalogPoolForCategory,
						selectedId: selectedCatalogId,
						onSelectId: setSelectedCatalogId,
						searchQuery: catalogSearch,
						onChangeSearch: setCatalogSearch,
						pickerLabel: catalogCategory === "armor-shield" ? "Choose Armor or Shield" : catalogCategory === "weapon" ? "Choose Weapon" : catalogCategory === "gear" ? "Choose Adventuring Gear" : "Choose Equipment Item",
						searchPlaceholder: "Filter Plate Armor, Longbow, Healing Potion...",
						addButtonLabel: catalogCategory === "armor-shield" ? "Add to Armor" : catalogCategory === "weapon" ? "Add to Weapons" : catalogCategory === "gear" ? "Add to Backpack" : "Add to Inventory",
						onAddItem: handleAddFromCatalog,
						disabledAdd: Boolean(deductGoldOnAdd && activeSelectedCatalogItem && goldPieces < activeSelectedCatalogItem.costGp),
						disabledReason: activeSelectedCatalogItem ? `Requires ${activeSelectedCatalogItem.costGp.toLocaleString()} gp (you have ${goldPieces.toLocaleString()} gp).` : void 0,
						mode: catalogCategory,
						selectTestId: "sheet-catalog-select",
						previewTestId: "sheet-catalog-preview",
						addButtonTestId: "sheet-catalog-add-btn"
					})
				]
			}),
			(editingItemId || showCustomForm) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSaveItemForm,
				className: "rounded-xl border-2 border-rose-600/70 dark:border-rose-500/70 bg-white dark:bg-slate-900 p-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4 text-rose-600 dark:text-rose-400" }), editingItemId ? "Edit Equipment Item" : "Create Custom Item"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setEditingItemId(null);
								setShowCustomForm(false);
							},
							className: "p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-slate-600 dark:text-slate-300",
									children: "Item Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									"aria-label": "Item Name",
									value: itemForm.name,
									onChange: (e) => setItemForm((f) => ({
										...f,
										name: e.target.value
									})),
									placeholder: "e.g. Flame Tongue Longsword, Mithral Shirt",
									className: "mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-slate-600 dark:text-slate-300",
									children: "Category"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									"aria-label": "Item Category",
									value: itemForm.category,
									onChange: (e) => setItemForm((f) => ({
										...f,
										category: e.target.value
									})),
									className: "mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "weapon",
											children: "Weapon"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "armor",
											children: "Armor"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "shield",
											children: "Shield"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "gear",
											children: "Adventuring Gear / Magic Item"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-medium text-slate-600 dark:text-slate-300",
											children: "Qty"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: 1,
											"aria-label": "Item Quantity",
											value: itemForm.quantity,
											onChange: (e) => setItemForm((f) => ({
												...f,
												quantity: Math.max(1, Number(e.target.value) || 1)
											})),
											className: "mt-1 w-full px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-medium text-slate-600 dark:text-slate-300",
											children: "Cost (gp)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: 0,
											"aria-label": "Item Cost GP",
											value: itemForm.costGp,
											onChange: (e) => setItemForm((f) => ({
												...f,
												costGp: Math.max(0, Number(e.target.value) || 0)
											})),
											className: "mt-1 w-full px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-medium text-slate-600 dark:text-slate-300",
											children: "Wt (lb)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: 0,
											step: "0.5",
											"aria-label": "Item Weight",
											value: itemForm.weightLb,
											onChange: (e) => setItemForm((f) => ({
												...f,
												weightLb: Math.max(0, Number(e.target.value) || 0)
											})),
											className: "mt-1 w-full px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
										})]
									})
								]
							})
						]
					}),
					itemForm.category === "weapon" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-slate-600 dark:text-slate-300",
									children: "Damage Dice"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									"aria-label": "Weapon Damage Dice",
									value: itemForm.damageDice,
									onChange: (e) => setItemForm((f) => ({
										...f,
										damageDice: e.target.value
									})),
									placeholder: "1d8",
									className: "mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-slate-600 dark:text-slate-300",
									children: "Damage Type"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									"aria-label": "Weapon Damage Type",
									value: itemForm.damageType,
									onChange: (e) => setItemForm((f) => ({
										...f,
										damageType: e.target.value
									})),
									className: "mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm",
									children: DAMAGE_TYPES.map((dt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: dt,
										children: dt
									}, dt))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-slate-600 dark:text-slate-300",
									children: "Attack Ability"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									"aria-label": "Weapon Attack Ability",
									value: itemForm.weaponAbility,
									onChange: (e) => setItemForm((f) => ({
										...f,
										weaponAbility: e.target.value
									})),
									className: "mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm uppercase",
									children: [
										"str",
										"dex",
										"con",
										"int",
										"wis",
										"cha"
									].map((ab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: ab,
										children: ab.toUpperCase()
									}, ab))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-slate-600 dark:text-slate-300",
									children: "Magic Bonus"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 0,
									max: 5,
									"aria-label": "Weapon Magic Bonus",
									value: itemForm.magicBonus,
									onChange: (e) => setItemForm((f) => ({
										...f,
										magicBonus: Math.max(0, Math.min(5, Number(e.target.value) || 0))
									})),
									className: "mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
								})]
							}),
							system === "5e-2024" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-slate-600 dark:text-slate-300",
									children: "Mastery (2024)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									"aria-label": "Weapon Mastery",
									value: itemForm.mastery,
									onChange: (e) => setItemForm((f) => ({
										...f,
										mastery: e.target.value
									})),
									className: "mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm",
									children: WEAPON_MASTERIES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: m,
										children: m || "None"
									}, m || "none"))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-2 sm:col-span-5 flex flex-wrap items-center gap-4 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-1.5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: itemForm.isFinesse,
											onChange: (e) => setItemForm((f) => ({
												...f,
												isFinesse: e.target.checked
											}))
										}), "Finesse"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-1.5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: itemForm.isRanged,
											onChange: (e) => setItemForm((f) => ({
												...f,
												isRanged: e.target.checked
											}))
										}), "Ranged"]
									}),
									system === "pf2e" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-1.5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: itemForm.isAgile,
											onChange: (e) => setItemForm((f) => ({
												...f,
												isAgile: e.target.checked
											}))
										}), "Agile (PF2e -4/-8 MAP)"]
									})
								]
							})
						]
					}),
					itemForm.category === "armor" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-slate-600 dark:text-slate-300",
									children: "Base AC"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 10,
									max: 24,
									"aria-label": "Armor Base AC",
									value: itemForm.baseAc,
									onChange: (e) => setItemForm((f) => ({
										...f,
										baseAc: Math.max(10, Math.min(24, Number(e.target.value) || 11))
									})),
									className: "mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-slate-600 dark:text-slate-300",
									children: "Max DEX Bonus"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									"aria-label": "Armor Max Dex",
									value: itemForm.maxDexMode,
									onChange: (e) => setItemForm((f) => ({
										...f,
										maxDexMode: e.target.value
									})),
									className: "mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "none",
											children: "Unlimited (Light)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "2",
											children: "Max +2 (Medium)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "0",
											children: "+0 (Heavy)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "3",
											children: "Max +3"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "4",
											children: "Max +4"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "5",
											children: "Max +5"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-slate-600 dark:text-slate-300",
									children: "Armor Category"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									"aria-label": "Armor Category",
									value: itemForm.armorCategory,
									onChange: (e) => setItemForm((f) => ({
										...f,
										armorCategory: e.target.value
									})),
									className: "mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm capitalize",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "light",
											children: "Light"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "medium",
											children: "Medium"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "heavy",
											children: "Heavy"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "unarmored",
											children: "Unarmored"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-slate-600 dark:text-slate-300",
									children: "PF2e Item Bonus"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 0,
									max: 10,
									value: itemForm.itemBonus,
									onChange: (e) => setItemForm((f) => ({
										...f,
										itemBonus: Math.max(0, Number(e.target.value) || 0)
									})),
									className: "mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
								})]
							})
						]
					}),
					itemForm.category === "shield" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-2 border-t border-slate-100 dark:border-slate-800 max-w-xs",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium text-slate-600 dark:text-slate-300",
								children: "Shield AC Bonus"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 1,
								max: 6,
								"aria-label": "Shield AC Bonus",
								value: itemForm.shieldBonus,
								onChange: (e) => setItemForm((f) => ({
									...f,
									shieldBonus: Math.max(1, Math.min(6, Number(e.target.value) || 2))
								})),
								className: "mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium text-slate-600 dark:text-slate-300",
								children: "Properties / Notes"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								"aria-label": "Item Summary",
								value: itemForm.summary,
								onChange: (e) => setItemForm((f) => ({
									...f,
									summary: e.target.value
								})),
								placeholder: "Properties, charges, or custom description...",
								className: "mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: itemForm.equipped,
									onChange: (e) => setItemForm((f) => ({
										...f,
										equipped: e.target.checked
									})),
									className: "rounded border-slate-300 text-[#D99A32]"
								}), "Equipped"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "min-h-[38px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), editingItemId ? "Save Item" : "Add Custom Item"]
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-center gap-1",
					children: CATEGORY_TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setFilterTab(tab.id),
						className: `min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${filterTab === tab.id ? "bg-slate-900 text-white dark:bg-rose-700" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"}`,
						children: tab.label
					}, tab.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full sm:w-60",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "search",
						"aria-label": "Filter Owned Equipment",
						value: searchQuery,
						onChange: (e) => setSearchQuery(e.target.value),
						placeholder: "Filter your inventory...",
						className: "w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
					})]
				})]
			}),
			filteredItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-center space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-slate-500 dark:text-slate-400",
					children: "No items in this view."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setShowAddDrawer(true),
					className: "text-xs font-semibold text-[#D99A32] hover:underline cursor-pointer",
					children: "+ Open Equipment Catalog to Add Items"
				})]
			}) : filterTab === "armor-shield" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-5",
				children: groupArmorItemsByBookCategory(filteredItems).map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between border-b-2 border-slate-900/80 dark:border-slate-300/70 pb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display text-sm font-bold text-slate-900 dark:text-slate-100",
							children: group.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400",
							children: [
								group.items.length,
								" ",
								group.items.length === 1 ? "item" : "items"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						"data-carousel-ignore-swipe": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left border-collapse text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-3",
										children: "Armor"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2 text-right",
										children: "Cost"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2",
										children: "Armor Class (AC)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2",
										children: system === "pf1e" || system === "pf2e" ? "Max DEX" : "Strength"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2",
										children: system === "pf1e" || system === "pf2e" ? "Check Penalty" : "Stealth"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2 text-right",
										children: "Weight"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pl-2 text-right",
										children: "Actions"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-slate-100 dark:divide-slate-800/80",
								children: group.items.map((item) => {
									const details = getRulebookArmorDetails(item, system);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-slate-50/80 dark:hover:bg-slate-800/40",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100",
												children: item.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap",
												children: details.costText
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-2 font-mono-tabular font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap",
												children: details.acDisplay
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-2 font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap",
												children: system === "pf1e" || system === "pf2e" ? details.maxDexText : details.strengthReq
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-2 text-slate-700 dark:text-slate-300 whitespace-nowrap",
												children: details.stealthText
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap",
												children: details.weightText
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 pl-2 text-right whitespace-nowrap",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "inline-flex items-center gap-1.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": item.equipped ? `Unequip ${item.name}` : `Equip ${item.name}`,
															onClick: () => onChangeInventory(toggleEquipInventoryItem(items, item.id)),
															className: `min-w-[64px] h-7 px-2 rounded border text-[11px] font-semibold uppercase tracking-wide cursor-pointer ${item.equipped ? "bg-[#63A636] text-white border-[#63A636]" : "bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700 hover:border-[#D99A32]"}`,
															children: item.equipped ? "Active" : "Stowed"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Edit ${item.name}`,
															onClick: () => openEditItem(item),
															className: "p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-[#D99A32] cursor-pointer",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Remove ${item.name}`,
															onClick: () => onChangeInventory(removeInventoryItem(items, item.id)),
															className: "p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 cursor-pointer",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
														})
													]
												})
											})
										]
									}, item.id);
								})
							})]
						})
					})]
				}, group.id))
			}) : filterTab === "weapon" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-5",
				children: groupWeaponItemsByBookCategory(filteredItems).map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between border-b-2 border-slate-900/80 dark:border-slate-300/70 pb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display text-sm font-bold text-slate-900 dark:text-slate-100",
							children: group.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400",
							children: [
								group.items.length,
								" ",
								group.items.length === 1 ? "weapon" : "weapons"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						"data-carousel-ignore-swipe": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left border-collapse text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-3",
										children: "Name"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2 text-right",
										children: "Cost"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2",
										children: "Damage"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2 text-right",
										children: "Weight"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2",
										children: "Properties"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2",
										children: system === "5e-2024" ? "Mastery" : system === "pf1e" ? "Critical" : system === "pf2e" ? "Traits" : "Ability"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pl-2 text-right",
										children: "Actions"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-slate-100 dark:divide-slate-800/80",
								children: group.items.map((item) => {
									const details = getRulebookWeaponDetails(item, system);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-slate-50/80 dark:hover:bg-slate-800/40",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap",
												children: item.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap",
												children: details.costText
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-2 font-mono-tabular font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap",
												children: details.damageText
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap",
												children: details.weightText
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-2 text-slate-700 dark:text-slate-300",
												children: details.propertiesText
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-2 font-mono-tabular font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap",
												children: details.masteryOrCritText
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 pl-2 text-right whitespace-nowrap",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "inline-flex items-center gap-1.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": item.equipped ? `Unequip ${item.name}` : `Equip ${item.name}`,
															onClick: () => onChangeInventory(toggleEquipInventoryItem(items, item.id)),
															className: `min-w-[64px] h-7 px-2 rounded border text-[11px] font-semibold uppercase tracking-wide cursor-pointer ${item.equipped ? "bg-[#63A636] text-white border-[#63A636]" : "bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700 hover:border-[#D99A32]"}`,
															children: item.equipped ? "Active" : "Stowed"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Edit ${item.name}`,
															onClick: () => openEditItem(item),
															className: "p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-[#D99A32] cursor-pointer",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Remove ${item.name}`,
															onClick: () => onChangeInventory(removeInventoryItem(items, item.id)),
															className: "p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 cursor-pointer",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
														})
													]
												})
											})
										]
									}, item.id);
								})
							})]
						})
					})]
				}, group.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden",
				children: filteredItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-3.5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": item.equipped ? `Unequip ${item.name}` : `Equip ${item.name}`,
							onClick: () => onChangeInventory(toggleEquipInventoryItem(items, item.id)),
							className: `mt-0.5 min-w-[68px] h-7 px-2 rounded border text-[11px] font-semibold uppercase tracking-wide transition-colors shrink-0 cursor-pointer ${item.equipped ? "bg-[#63A636] text-white border-[#63A636]" : "bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700 hover:border-[#D99A32]"}`,
							children: item.equipped ? "Active" : "Stowed"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									renderCategoryIcon(item.category),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-sm text-slate-900 dark:text-slate-100",
										children: item.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] uppercase tracking-wide text-slate-400",
										children: item.category
									}),
									item.costGp > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-[11px] text-amber-700 dark:text-amber-400",
										children: [item.costGp.toLocaleString(), " gp"]
									}),
									typeof item.weightLb === "number" && item.weightLb > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-[11px] text-slate-400",
										children: [Math.round(item.weightLb * item.quantity * 10) / 10, " lb."]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
								children: item.summary
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-end gap-1.5 shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": `Decrease quantity of ${item.name}`,
										onClick: () => onChangeInventory(adjustInventoryQuantity(items, item.id, -1)),
										className: "w-7 h-7 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "w-3 h-3" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "min-w-[26px] text-center font-mono-tabular text-xs font-semibold",
										children: item.quantity
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": `Increase quantity of ${item.name}`,
										onClick: () => onChangeInventory(adjustInventoryQuantity(items, item.id, 1)),
										className: "w-7 h-7 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-label": `Edit ${item.name}`,
								onClick: () => openEditItem(item),
								className: "min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#D99A32] hover:text-[#D99A32] cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" }), "Edit"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": `Remove ${item.name}`,
								onClick: () => onChangeInventory(removeInventoryItem(items, item.id)),
								className: "min-h-[32px] p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 hover:border-rose-300 dark:hover:border-rose-700 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
							})
						]
					})]
				}, item.id))
			})
		]
	});
};
// src/engine/levelUp.ts
/**
* Computes live language capacity before and after any Level-Up Intelligence change.
*/
function computeLevelUpLanguageStatus(char, projectedIntScore) {
	const currentCap = computeLanguageCap({
		system: char.system,
		intScore: char.abilities.int,
		raceId: char.builderConfig?.raceId,
		raceName: char.ancestry,
		backgroundId: char.builderConfig?.backgroundId,
		backgroundName: char.biographical?.background
	});
	const projectedCap = computeLanguageCap({
		system: char.system,
		intScore: projectedIntScore,
		raceId: char.builderConfig?.raceId,
		raceName: char.ancestry,
		backgroundId: char.builderConfig?.backgroundId,
		backgroundName: char.biographical?.background
	});
	const existingLanguages = Array.from(new Set(char.languages && char.languages.length > 0 ? char.languages : currentCap.fixedLanguages));
	return {
		currentCap,
		projectedCap,
		existingLanguages,
		availableNewSlots: Math.max(0, projectedCap.totalMaxLanguages - existingLanguages.length),
		capDelta: projectedCap.totalMaxLanguages - currentCap.totalMaxLanguages
	};
}
function formatHitDiceSummary(levels) {
	const byDie = /* @__PURE__ */ new Map();
	for (const cl of levels) byDie.set(cl.hitDie, (byDie.get(cl.hitDie) ?? 0) + cl.level);
	return Array.from(byDie.entries()).sort((a, b) => b[0] - a[0]).map(([die, count]) => `${count}d${die}`).join(" + ");
}
function formatClassSummary(levels) {
	if (levels.length === 1) {
		const only = levels[0];
		return only.subclassName ? `${only.className} (${only.subclassName})` : only.className;
	}
	return levels.map((cl) => cl.subclassName ? `${cl.className} (${cl.subclassName}) ${cl.level}` : `${cl.className} ${cl.level}`).join(" / ");
}
/**
* Resolves a character's class breakdown, inferring cleanly for pre-seeded sheets
* that predate `classLevels`.
*/
function getCharacterClassLevels(char) {
	if (char.classLevels && char.classLevels.length > 0) return char.classLevels.map((cl) => ({ ...cl }));
	const systemClasses = ALL_CLASS_OPTIONS.filter((c) => c.system === char.system);
	const byBuilderId = char.builderConfig?.classId ? systemClasses.find((c) => c.id === char.builderConfig?.classId) : void 0;
	const byName = systemClasses.find((c) => char.className.toLowerCase().includes(c.name.split(" ")[0].toLowerCase()));
	const matched = byBuilderId ?? byName ?? systemClasses[0];
	const matchedSub = char.system === "pf1e" ? void 0 : ALL_SUBCLASS_OPTIONS.find((s) => s.classId === matched.id && (s.id === char.builderConfig?.subclassId || char.className.toLowerCase().includes(s.name.split(" ")[0].toLowerCase()) || char.subclassName && char.subclassName.toLowerCase().includes(s.name.toLowerCase())));
	return [{
		classId: matched.id,
		className: matched.name,
		subclassId: char.system === "pf1e" ? void 0 : matchedSub?.id,
		subclassName: char.system === "pf1e" ? void 0 : char.subclassName ?? (matchedSub && char.level >= matchedSub.unlockLevel ? matchedSub.name : void 0),
		level: char.level,
		hitDie: matched.hitDie,
		isPrimary: true
	}];
}
/**
* Evaluates official 5e (2014), 5.5e (2024), PF1e, or PF2e multiclass rules
* for adding `targetClass` to `char`.
*/
function evaluateMulticlassEligibility(char, targetClass) {
	const alreadyHasClass = getCharacterClassLevels(char).some((cl) => cl.classId === targetClass.id);
	const rule = MULTICLASS_RULES[targetClass.id] ?? {
		classId: targetClass.id,
		system: targetClass.system,
		prereqLabel: "Standard Edition Rules",
		proficienciesGained: ["Multiclass training"],
		casterWeight: targetClass.isFullCaster ? "full" : targetClass.isHalfCaster ? "half" : "none",
		notes: "Multiclassing follows active edition rules."
	};
	if (!rule.prereq) return {
		classOption: targetClass,
		rule,
		alreadyHasClass,
		prereqMet: true,
		prereqReason: rule.prereqLabel
	};
	const { abilities, mode, minScore } = rule.prereq;
	const checks = abilities.map((ab) => ({
		ab,
		score: char.abilities[ab],
		ok: char.abilities[ab] >= minScore
	}));
	const prereqMet = mode === "and" ? checks.every((c) => c.ok) : checks.some((c) => c.ok);
	const details = checks.map((c) => `${SYSTEM_ABILITY_LABELS[c.ab]} ${c.score}/${minScore}${c.ok ? " ✓" : ""}`).join(mode === "and" ? " & " : " or ");
	return {
		classOption: targetClass,
		rule,
		alreadyHasClass,
		prereqMet,
		prereqReason: prereqMet ? `Prerequisite Met (${details})` : `Needs ${rule.prereqLabel} (Current: ${details})`
	};
}
/**
* Computes combined 5e/5.5e multiclass spell slots, or single-class / Pathfinder slots.
*/
function computeCombinedSpellSlots(system, classLevels, existingSlots = []) {
	return computeEditionSpellSlots(system, classLevels, existingSlots);
}
function computePf1BabForLevels(classLevels) {
	return classLevels.reduce((total, cl) => {
		const prog = CLASS_BY_ID.get(cl.classId)?.babProgression ?? "3/4";
		return total + (prog === "full" ? cl.level : prog === "3/4" ? Math.floor(cl.level * .75) : Math.floor(cl.level * .5));
	}, 0);
}
/**
* Generates a full preview of the next level's stats, HP delta, Spell Slot delta,
* and every unlocked feature / interactive choice before confirming.
*/
function getLevelUpPreview(char, targetClassId, isNewClass) {
	const directTarget = CLASS_BY_ID.get(targetClassId);
	const targetClass = (directTarget && directTarget.system === char.system ? directTarget : void 0) ?? ALL_CLASS_OPTIONS.find((c) => c.system === char.system);
	const currentClassLevels = getCharacterClassLevels(char);
	const isPf2eDedication = char.system === "pf2e" && isNewClass;
	const primaryClass = currentClassLevels[0];
	const existingTarget = currentClassLevels.find((cl) => cl.classId === targetClass.id);
	const newTotalLevel = Math.min(20, char.level + 1);
	const newClassLevel = isPf2eDedication ? newTotalLevel : isNewClass ? 1 : (existingTarget?.level ?? char.level) + 1;
	const nextLevels = currentClassLevels.map((cl) => ({ ...cl }));
	if (isPf2eDedication) nextLevels[0] = {
		...nextLevels[0],
		level: nextLevels[0].level + 1
	};
	else if (isNewClass && !existingTarget) nextLevels.push({
		classId: targetClass.id,
		className: targetClass.name,
		level: 1,
		hitDie: targetClass.hitDie,
		isPrimary: false
	});
	else {
		const idx = nextLevels.findIndex((cl) => cl.classId === targetClass.id);
		if (idx !== -1) nextLevels[idx] = {
			...nextLevels[idx],
			level: nextLevels[idx].level + 1
		};
		else nextLevels[0] = {
			...nextLevels[0],
			level: nextLevels[0].level + 1
		};
	}
	const effectiveHitDie = isPf2eDedication ? primaryClass.hitDie : targetClass.hitDie;
	const conMod = getAbilityMod(char.abilities.con);
	const avgDie = char.system === "pf2e" ? effectiveHitDie : Math.floor(effectiveHitDie / 2) + 1;
	const hasTough = (char.feats ?? []).includes("Tough");
	const hasDwarfToughness = char.system === "5e-2024" ? char.ancestry.toLowerCase().includes("dwarf") : char.system === "5e-2014" && char.ancestry.toLowerCase().includes("hill dwarf");
	const hasDraconicResilience = char.system === "5e-2014" && targetClass.id === "5e14-sorcerer" && (existingTarget?.subclassName ?? char.subclassName ?? "").toLowerCase().includes("draconic");
	const pf1Fcb = char.system === "pf1e" && !isNewClass && char.biographical?.favoredClassBonus === "hp" ? 1 : 0;
	const fixedHpGain = Math.max(1, avgDie + conMod) + (hasTough ? 2 : 0) + (hasDwarfToughness ? 1 : 0) + (hasDraconicResilience ? 1 : 0) + pf1Fcb;
	const subclassOpt = ALL_SUBCLASS_OPTIONS.find((s) => s.classId === targetClass.id);
	const activeSubName = existingTarget?.subclassName ?? char.subclassName;
	const unlockedFeatures = getClassProgressionFeatures(targetClass.id, char.system, newClassLevel, {
		isMulticlassFirstLevel: isNewClass,
		subclassUnlockLevel: subclassOpt?.unlockLevel,
		subclassName: activeSubName
	});
	const choiceFeatures = unlockedFeatures.filter((f) => Boolean(f.choiceKind));
	const higherLevelFeatures = getHigherLevelFeatures(targetClass.id, char.system, newClassLevel, subclassOpt?.unlockLevel ?? 3);
	const oldProfLabel = char.system === "pf1e" ? `BAB +${char.bab ?? computePf1BabForLevels(currentClassLevels)}` : char.system === "pf2e" ? `Prof +${char.level}` : `PB +${get5eProficiencyBonus(char.level)}`;
	const newProfLabel = char.system === "pf1e" ? `BAB +${computePf1BabForLevels(nextLevels)}` : char.system === "pf2e" ? `Prof +${newTotalLevel}` : `PB +${get5eProficiencyBonus(newTotalLevel)}`;
	const newSpellSlots = computeCombinedSpellSlots(char.system, nextLevels, char.spellSlots);
	return {
		targetClass,
		isNewClass,
		isPf2eDedication,
		currentClassLevels,
		newTotalLevel,
		newClassLevel,
		hitDie: effectiveHitDie,
		conMod,
		fixedHpGain,
		oldMaxHp: char.hp.max,
		projectedFixedMaxHp: char.hp.max + fixedHpGain,
		hitDiceLabelBefore: formatHitDiceSummary(currentClassLevels),
		hitDiceLabelAfter: formatHitDiceSummary(nextLevels),
		oldProfLabel,
		newProfLabel,
		oldSpellSlots: char.spellSlots,
		newSpellSlots: newSpellSlots.length > 0 ? newSpellSlots : char.spellSlots,
		unlockedFeatures,
		choiceFeatures,
		higherLevelFeatures,
		multiclassRule: isNewClass ? MULTICLASS_RULES[targetClass.id] : void 0
	};
}
/**
* Pure function that applies a confirmed Level Up (either continuing an existing class
* or multiclassing into a new class) along with all chosen pop-up selections.
*/
function applyLevelUp(char, selection) {
	const preview = getLevelUpPreview(char, selection.targetClassId, selection.isNewClass);
	const targetClass = preview.targetClass;
	const newTotalLevel = preview.newTotalLevel;
	const nextAbilities = { ...char.abilities };
	const addedFeatures = [];
	const nextFeats = [...char.feats ?? []];
	let extraRetroactiveToughHp = 0;
	let speedBonus = 0;
	const applyAbilityBoost = (ab, delta, maxCap = 20) => {
		const curr = nextAbilities[ab];
		if (char.system === "pf1e") nextAbilities[ab] = Math.min(36, curr + delta);
		else if (char.system === "pf2e") nextAbilities[ab] = Math.min(36, curr + (delta >= 2 ? curr < 18 ? 2 : 1 : delta));
		else nextAbilities[ab] = Math.min(Math.max(maxCap, curr), curr + delta);
	};
	if (selection.asiOrFeatMode === "asi" && selection.asiPrimary) {
		if (char.system === "pf1e") {
			applyAbilityBoost(selection.asiPrimary, 1);
			addedFeatures.push({
				name: `Ability Score Increase (+1 ${SYSTEM_ABILITY_LABELS[selection.asiPrimary]})`,
				source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
				summary: `Permanently increased ${SYSTEM_ABILITY_LABELS[selection.asiPrimary]} by +1 upon reaching level ${newTotalLevel}.`
			});
		} else if (char.system === "pf2e") {
			const requestedBoosts = selection.pf2eAbilityBoosts && selection.pf2eAbilityBoosts.length > 0 ? Array.from(new Set(selection.pf2eAbilityBoosts)).slice(0, 4) : Array.from(new Set([selection.asiPrimary, selection.asiSecondary].filter((x) => Boolean(x))));
			const appliedLabels = [];
			for (const ab of requestedBoosts) {
				const before = nextAbilities[ab];
				applyAbilityBoost(ab, 2);
				const gain = nextAbilities[ab] - before;
				appliedLabels.push(`+${gain} ${SYSTEM_ABILITY_LABELS[ab]}`);
			}
			if (appliedLabels.length > 0) addedFeatures.push({
				name: `Ability Boosts (${appliedLabels.join(" / ")})`,
				source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
				summary: `Applied ${appliedLabels.length} PF2e Ability Boost${appliedLabels.length === 1 ? "" : "s"} upon reaching level ${newTotalLevel}.`
			});
		} else if (!selection.asiSecondary || selection.asiSecondary === selection.asiPrimary) {
			applyAbilityBoost(selection.asiPrimary, 2);
			addedFeatures.push({
				name: `Ability Score Improvement (+2 ${SYSTEM_ABILITY_LABELS[selection.asiPrimary]})`,
				source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
				summary: `Increased ${SYSTEM_ABILITY_LABELS[selection.asiPrimary]} by +2 upon reaching level ${newTotalLevel}.`
			});
		} else {
			applyAbilityBoost(selection.asiPrimary, 1);
			applyAbilityBoost(selection.asiSecondary, 1);
			addedFeatures.push({
				name: `Ability Score Improvement (+1 ${SYSTEM_ABILITY_LABELS[selection.asiPrimary]} / +1 ${SYSTEM_ABILITY_LABELS[selection.asiSecondary]})`,
				source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
				summary: `Increased ${SYSTEM_ABILITY_LABELS[selection.asiPrimary]} and ${SYSTEM_ABILITY_LABELS[selection.asiSecondary]} by +1 each.`
			});
		}
	} else if (selection.asiOrFeatMode === "feat" && selection.selectedFeatId) {
		const feat = ALL_FEAT_OPTIONS.find((f) => f.id === selection.selectedFeatId);
		if (feat) {
			if (!nextFeats.includes(feat.name)) nextFeats.push(feat.name);
			if (feat.abilityBonus) {
				const featCap = feat.name.toLowerCase().includes("epic boon") || feat.category.toLowerCase().includes("epic boon") ? 30 : 20;
				for (const [k, v] of Object.entries(feat.abilityBonus)) applyAbilityBoost(k, v ?? 0, featCap);
			}
			if (feat.hpPerLevelBonus) extraRetroactiveToughHp = feat.hpPerLevelBonus * newTotalLevel;
			if (feat.id === "feat-fleet") speedBonus += 5;
			else if (feat.id === "feat-mobile") speedBonus += 10;
			addedFeatures.push({
				name: `Feat: ${feat.name}`,
				source: `Level ${newTotalLevel} Choice`,
				summary: feat.summary
			});
		}
	}
	if (char.system === "pf2e" && selection.asiOrFeatMode !== "asi" && selection.pf2eAbilityBoosts && selection.pf2eAbilityBoosts.length > 0) {
		const distinctBoosts = Array.from(new Set(selection.pf2eAbilityBoosts)).slice(0, 4);
		const appliedLabels = [];
		for (const ab of distinctBoosts) {
			const before = nextAbilities[ab];
			applyAbilityBoost(ab, 2);
			const gain = nextAbilities[ab] - before;
			appliedLabels.push(`+${gain} ${SYSTEM_ABILITY_LABELS[ab]}`);
		}
		if (appliedLabels.length > 0) addedFeatures.push({
			name: `Level ${newTotalLevel} Ability Boosts (${appliedLabels.join(" / ")})`,
			source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
			summary: `Applied ${appliedLabels.length} distinct PF2e Ability Boosts (+2 each, or +1 if 18+) at Level ${newTotalLevel}.`
		});
	}
	if (selection.manualAbilityDeltas) for (const [k, delta] of Object.entries(selection.manualAbilityDeltas)) {
		if (!delta) continue;
		const ab = k;
		nextAbilities[ab] = Math.max(3, Math.min(36, nextAbilities[ab] + delta));
	}
	const chosenSubclass = char.system !== "pf1e" && selection.subclassId ? SUBCLASS_BY_ID.get(selection.subclassId) : void 0;
	const nextClassLevels = preview.currentClassLevels.map((cl) => ({ ...cl }));
	if (preview.isPf2eDedication) {
		nextClassLevels[0] = {
			...nextClassLevels[0],
			level: nextClassLevels[0].level + 1
		};
		addedFeatures.push({
			name: `${targetClass.name} Dedication`,
			source: "PF2e Multiclass Archetype",
			summary: preview.multiclassRule?.dedicationSummary ?? `Adopted the ${targetClass.name} Multiclass Archetype.`
		});
	} else if (selection.isNewClass) {
		nextClassLevels.push({
			classId: targetClass.id,
			className: targetClass.name,
			subclassId: chosenSubclass && chosenSubclass.unlockLevel <= 1 ? chosenSubclass.id : void 0,
			subclassName: chosenSubclass && chosenSubclass.unlockLevel <= 1 ? chosenSubclass.name : void 0,
			level: 1,
			hitDie: targetClass.hitDie,
			isPrimary: false
		});
		if (preview.multiclassRule) addedFeatures.push({
			name: `Multiclass: ${targetClass.name}`,
			source: `Level ${newTotalLevel}`,
			summary: `Proficiencies gained: ${preview.multiclassRule.proficienciesGained.join(", ")}. ${preview.multiclassRule.notes}`
		});
	} else {
		const idx = nextClassLevels.findIndex((cl) => cl.classId === targetClass.id);
		const targetIdx = idx !== -1 ? idx : 0;
		nextClassLevels[targetIdx] = {
			...nextClassLevels[targetIdx],
			level: nextClassLevels[targetIdx].level + 1,
			subclassId: chosenSubclass?.id ?? nextClassLevels[targetIdx].subclassId,
			subclassName: chosenSubclass?.name ?? nextClassLevels[targetIdx].subclassName
		};
	}
	if (char.system === "5e-2014" && targetClass.id === "5e14-barbarian" && preview.newClassLevel === 20) {
		nextAbilities.str = Math.min(24, nextAbilities.str + 4);
		nextAbilities.con = Math.min(24, nextAbilities.con + 4);
	}
	if (char.system === "5e-2024" && targetClass.id === "5e24-barbarian" && preview.newClassLevel === 20) {
		nextAbilities.str = Math.min(25, nextAbilities.str + 4);
		nextAbilities.con = Math.min(25, nextAbilities.con + 4);
	}
	if (char.system === "5e-2024" && targetClass.id === "5e24-monk" && preview.newClassLevel === 20) {
		nextAbilities.dex = Math.min(25, nextAbilities.dex + 4);
		nextAbilities.wis = Math.min(25, nextAbilities.wis + 4);
	}
	const oldConMod = getAbilityMod(char.abilities.con);
	const newConMod = getAbilityMod(nextAbilities.con);
	const retroactiveConHp = (newConMod - oldConMod) * char.level;
	const avgDie = char.system === "pf2e" ? preview.hitDie : Math.floor(preview.hitDie / 2) + 1;
	const dieValue = char.system === "pf2e" ? avgDie : selection.hpMode === "rolled" && selection.rolledHitDieValue ? Math.max(1, Math.min(preview.hitDie, selection.rolledHitDieValue)) : avgDie;
	const alreadyHadTough = (char.feats ?? []).includes("Tough");
	const hasDwarfToughness = char.system === "5e-2024" ? char.ancestry.toLowerCase().includes("dwarf") : char.system === "5e-2014" && char.ancestry.toLowerCase().includes("hill dwarf");
	const draconicSubName2014 = chosenSubclass?.name ?? nextClassLevels.find((cl) => cl.classId === "5e14-sorcerer")?.subclassName ?? char.subclassName ?? "";
	const draconicSubName2024 = chosenSubclass?.name ?? nextClassLevels.find((cl) => cl.classId === "5e24-sorcerer")?.subclassName ?? char.subclassName ?? "";
	const isDraconic2014 = char.system === "5e-2014" && targetClass.id === "5e14-sorcerer" && draconicSubName2014.toLowerCase().includes("draconic");
	const isDraconic2024 = char.system === "5e-2024" && targetClass.id === "5e24-sorcerer" && draconicSubName2024.toLowerCase().includes("draconic");
	const draconicHpGain = isDraconic2014 ? 1 : isDraconic2024 ? preview.newClassLevel === 3 ? 3 : preview.newClassLevel > 3 ? 1 : 0 : 0;
	const pf1Fcb = char.system === "pf1e" && !selection.isNewClass && char.biographical?.favoredClassBonus === "hp" ? 1 : 0;
	const hpGain = Math.max(1, dieValue + newConMod) + retroactiveConHp + (alreadyHadTough ? 2 : extraRetroactiveToughHp) + (hasDwarfToughness ? 1 : 0) + draconicHpGain + pf1Fcb;
	const nextMaxHp = Math.max(1, char.hp.max + hpGain);
	const nextCurrentHp = Math.min(nextMaxHp, char.hp.current + hpGain);
	if (chosenSubclass) {
		for (const sf of chosenSubclass.features) if (!char.features.some((f) => f.name === sf.name)) addedFeatures.push(sf);
	}
	if (selection.selectedFightingStyleId) {
		const style = ALL_FIGHTING_STYLES.find((f) => f.id === selection.selectedFightingStyleId);
		if (style) addedFeatures.push({
			name: `Fighting Style: ${style.name}`,
			source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
			summary: style.summary
		});
	}
	if (selection.selectedWeaponMasteryIds && selection.selectedWeaponMasteryIds.length > 0) {
		const names = selection.selectedWeaponMasteryIds.map((id) => ALL_WEAPON_MASTERIES.find((m) => m.id === id)?.name).filter((x) => Boolean(x));
		if (names.length > 0) addedFeatures.push({
			name: `Weapon Mastery (${names.length})`,
			source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
			summary: names.join(" · ")
		});
	}
	for (const uf of preview.unlockedFeatures) if (!uf.choiceKind && !char.features.some((f) => f.name === uf.name)) addedFeatures.push({
		name: uf.name,
		source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
		summary: uf.summary
	});
	let nextSkills = char.skills.map((s) => ({ ...s }));
	if (selection.selectedMulticlassSkillId) {
		const skillMeta = MULTICLASS_SKILL_OPTIONS.find((s) => s.id === selection.selectedMulticlassSkillId);
		if (skillMeta) {
			const existingSkillIdx = nextSkills.findIndex((s) => s.id === skillMeta.id);
			if (existingSkillIdx !== -1) nextSkills[existingSkillIdx] = {
				...nextSkills[existingSkillIdx],
				rank: nextSkills[existingSkillIdx].rank === "untrained" ? "trained" : nextSkills[existingSkillIdx].rank,
				isClassSkill: char.system === "pf1e" ? true : void 0
			};
			else nextSkills.push({
				id: skillMeta.id,
				name: skillMeta.name,
				ability: skillMeta.ability,
				rank: "trained",
				pf1Ranks: char.system === "pf1e" ? 1 : void 0,
				isClassSkill: char.system === "pf1e" ? true : void 0
			});
		}
	}
	let nextSaves = char.saves.map((s) => ({ ...s }));
	if (selection.asiOrFeatMode === "feat" && selection.selectedFeatId === "feat-resilient-con") nextSaves = nextSaves.map((sv) => sv.id === "con" ? {
		...sv,
		rank: "trained"
	} : sv);
	if (selection.asiOrFeatMode === "feat" && selection.selectedFeatId === "feat-resilient-wis") nextSaves = nextSaves.map((sv) => sv.id === "wis" ? {
		...sv,
		rank: "trained"
	} : sv);
	if (char.system === "5e-2014" && targetClass.id === "5e14-monk" && preview.newClassLevel === 14 || char.system === "5e-2024" && targetClass.id === "5e24-monk" && preview.newClassLevel === 14) nextSaves = nextSaves.map((sv) => ({
		...sv,
		rank: "trained"
	}));
	if (char.system === "5e-2014" && targetClass.id === "5e14-rogue" && preview.newClassLevel === 15) nextSaves = nextSaves.map((sv) => sv.id === "wis" ? {
		...sv,
		rank: "trained"
	} : sv);
	if (char.system === "5e-2024" && targetClass.id === "5e24-rogue" && preview.newClassLevel === 15) nextSaves = nextSaves.map((sv) => sv.id === "wis" || sv.id === "cha" ? {
		...sv,
		rank: "trained"
	} : sv);
	let nextBab = char.bab;
	if (char.system === "pf1e") {
		nextBab = computePf1BabForLevels(nextClassLevels);
		const computePf1Save = (saveKey) => nextClassLevels.reduce((sum, cl) => {
			return sum + ((CLASS_BY_ID.get(cl.classId)?.goodSavesPf1 ?? ["fort"]).includes(saveKey) ? 2 + Math.floor(cl.level / 2) : Math.floor(cl.level / 3));
		}, 0);
		nextSaves = nextSaves.map((sv) => {
			if (sv.id === "fort" || sv.id === "ref" || sv.id === "will") return {
				...sv,
				baseSave: computePf1Save(sv.id)
			};
			return sv;
		});
	}
	let nextSpells = char.spells.map((s) => ({ ...s }));
	if (selection.spellToRemoveName) nextSpells = nextSpells.filter((s) => s.name !== selection.spellToRemoveName);
	if (selection.spellsToAdd && selection.spellsToAdd.length > 0) {
		const spellPool = [
			...targetClass.startingSpells,
			...ALL_SPELLS_CATALOG.filter((s) => s.system === char.system),
			...(selection.homebrewSpells ?? []).filter((s) => s.system === char.system)
		];
		selection.spellsToAdd.forEach((spName, idx) => {
			if (nextSpells.some((s) => s.name === spName)) return;
			const match = spellPool.find((s) => s.name === spName);
			if (match) nextSpells.push({
				...match,
				id: `sp-lvl-${newTotalLevel}-${Date.now()}-${idx}`
			});
		});
	}
	const combinedSlots = computeCombinedSpellSlots(char.system, nextClassLevels, char.spellSlots);
	const nextSpellSlots = combinedSlots.length > 0 ? combinedSlots : char.spellSlots;
	const nextCastingAbility = char.spells.length === 0 && targetClass.castingAbility ? targetClass.castingAbility : char.castingAbility;
	const nextCastingProficiency = char.castingProficiency === "untrained" && targetClass.castingProficiency !== "untrained" ? targetClass.castingProficiency : char.castingProficiency;
	let nextArmor = { ...char.armor };
	if (selection.selectedFightingStyleId === "fs-defense" && nextArmor.category !== "unarmored") nextArmor.itemBonus = (nextArmor.itemBonus ?? 0) + 1;
	let nextWeapons = char.weapons.map((w) => ({ ...w }));
	let finalCastingProf = nextCastingProficiency;
	if (char.system === "pf2e") {
		const primaryPf2eClassId = nextClassLevels[0]?.classId ?? targetClass.id;
		const synced = syncPf2eProficienciesForLevel({
			armor: nextArmor,
			weapons: nextWeapons,
			saves: nextSaves,
			skills: nextSkills,
			castingProficiency: finalCastingProf
		}, primaryPf2eClassId, newTotalLevel);
		nextArmor = synced.armor;
		nextWeapons = synced.weapons;
		nextSaves = synced.saves;
		nextSkills = synced.skills;
		finalCastingProf = synced.castingProficiency;
	}
	const nextFeatures = [...char.features, ...addedFeatures];
	const nextClassName = formatClassSummary(nextClassLevels);
	const langStatus = computeLevelUpLanguageStatus(char, nextAbilities.int);
	const nextLanguages = [...langStatus.existingLanguages];
	if (selection.languagesToAdd && selection.languagesToAdd.length > 0) {
		let remainingSlots = langStatus.availableNewSlots;
		for (const lang of selection.languagesToAdd) {
			if (remainingSlots <= 0) break;
			if (nextLanguages.includes(lang)) continue;
			nextLanguages.push(lang);
			remainingSlots--;
		}
	}
	return {
		...char,
		level: newTotalLevel,
		className: nextClassName,
		subclassName: nextClassLevels[0]?.subclassName ?? chosenSubclass?.name ?? char.subclassName,
		classLevels: nextClassLevels,
		feats: nextFeats,
		abilities: nextAbilities,
		hp: {
			...char.hp,
			current: nextCurrentHp,
			max: nextMaxHp
		},
		speed: char.speed + speedBonus,
		armor: nextArmor,
		bab: nextBab,
		castingAbility: nextCastingAbility,
		castingProficiency: finalCastingProf,
		spellSlots: nextSpellSlots,
		saves: nextSaves,
		skills: nextSkills,
		weapons: nextWeapons,
		spells: nextSpells,
		features: nextFeatures,
		languages: nextLanguages,
		builderConfig: char.builderConfig ? {
			...char.builderConfig,
			subclassId: nextClassLevels[0]?.subclassId ?? char.builderConfig.subclassId,
			selectedSpellNames: nextSpells.map((s) => s.name),
			selectedLanguages: nextLanguages
		} : void 0
	};
}
// src/components/LevelUpWorkspace.tsx
function getClassEmblemStyle(classId) {
	if (classId.includes("paladin") || classId.includes("cleric") || classId.includes("champion")) return {
		bg: "bg-amber-100 border-amber-300 dark:bg-amber-950/60 dark:border-amber-700",
		text: "text-amber-700 dark:text-amber-300",
		glyph: "shield"
	};
	if (classId.includes("wizard") || classId.includes("sorcerer") || classId.includes("warlock") || classId.includes("magus") || classId.includes("kineticist")) return {
		bg: "bg-sky-100 border-sky-300 dark:bg-sky-950/60 dark:border-sky-700",
		text: "text-sky-700 dark:text-sky-300",
		glyph: "sparkles"
	};
	if (classId.includes("bard") || classId.includes("artificer") || classId.includes("alchemist")) return {
		bg: "bg-violet-100 border-violet-300 dark:bg-violet-950/60 dark:border-violet-700",
		text: "text-violet-700 dark:text-violet-300",
		glyph: "book"
	};
	if (classId.includes("rogue") || classId.includes("druid") || classId.includes("ranger") || classId.includes("monk")) return {
		bg: "bg-emerald-100 border-emerald-300 dark:bg-emerald-950/60 dark:border-emerald-700",
		text: "text-emerald-700 dark:text-emerald-300",
		glyph: "swords"
	};
	return {
		bg: "bg-rose-100 border-rose-300 dark:bg-rose-950/60 dark:border-rose-700",
		text: "text-rose-700 dark:text-rose-300",
		glyph: "swords"
	};
}
function ClassEmblem({ classId }) {
	const style = getClassEmblemStyle(classId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `w-11 h-11 rounded-lg border flex items-center justify-center shrink-0 ${style.bg} ${style.text}`,
		children: style.glyph === "shield" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-6 h-6" }) : style.glyph === "sparkles" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-6 h-6" }) : style.glyph === "book" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-6 h-6" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-6 h-6" })
	});
}
var LevelUpWorkspace = ({ isOpen, character, onClose, onConfirmLevelUp }) => {
	const [stage, setStage] = (0, import_react.useState)("choose-path");
	const [selectedClassId, setSelectedClassId] = (0, import_react.useState)("");
	const [isNewClass, setIsNewClass] = (0, import_react.useState)(false);
	const [allowPrereqOverride, setAllowPrereqOverride] = (0, import_react.useState)(false);
	const [classSubTab, setClassSubTab] = (0, import_react.useState)("features");
	const [expandedFeatureIds, setExpandedFeatureIds] = (0, import_react.useState)({});
	const [showHigherLevels, setShowHigherLevels] = (0, import_react.useState)(false);
	const [showManageHpModal, setShowManageHpModal] = (0, import_react.useState)(false);
	const [showChoicesModal, setShowChoicesModal] = (0, import_react.useState)(false);
	const [focusedChoiceSection, setFocusedChoiceSection] = (0, import_react.useState)("all");
	const [hpMode, setHpMode] = (0, import_react.useState)("fixed");
	const [rolledHitDieValue, setRolledHitDieValue] = (0, import_react.useState)(6);
	const [subclassId, setSubclassId] = (0, import_react.useState)("");
	const [subclassSearch, setSubclassSearch] = (0, import_react.useState)("");
	const [subclassSourceFilter, setSubclassSourceFilter] = (0, import_react.useState)("all");
	const [asiOrFeatMode, setAsiOrFeatMode] = (0, import_react.useState)("asi");
	const [asiPrimary, setAsiPrimary] = (0, import_react.useState)("str");
	const [asiSecondary, setAsiSecondary] = (0, import_react.useState)("str");
	const [pf2eAbilityBoosts, setPf2eAbilityBoosts] = (0, import_react.useState)([]);
	const [selectedFeatId, setSelectedFeatId] = (0, import_react.useState)("");
	const [featSearch, setFeatSearch] = (0, import_react.useState)("");
	const [selectedFightingStyleId, setSelectedFightingStyleId] = (0, import_react.useState)("");
	const [selectedWeaponMasteryIds, setSelectedWeaponMasteryIds] = (0, import_react.useState)([]);
	const [selectedMulticlassSkillId, setSelectedMulticlassSkillId] = (0, import_react.useState)("");
	const [spellsToAdd, setSpellsToAdd] = (0, import_react.useState)([]);
	const [spellSearch, setSpellSearch] = (0, import_react.useState)("");
	const [spellToRemoveName, setSpellToRemoveName] = (0, import_react.useState)("");
	const [languagesToAdd, setLanguagesToAdd] = (0, import_react.useState)([]);
	const [intAdjustment, setIntAdjustment] = (0, import_react.useState)(0);
	const [homebrewSpells, setHomebrewSpells] = (0, import_react.useState)([]);
	const [quickD20Result, setQuickD20Result] = (0, import_react.useState)(null);
	const currentClassLevels = (0, import_react.useMemo)(() => getCharacterClassLevels(character), [character]);
	const enabledBookIdSet = (0, import_react.useMemo)(() => {
		const ids = character.builderConfig?.preferences.enabledBookIds;
		return ids && ids.length > 0 ? new Set(ids) : null;
	}, [character.builderConfig?.preferences.enabledBookIds]);
	const systemClasses = (0, import_react.useMemo)(() => {
		const all = ALL_CLASS_OPTIONS.filter((c) => c.system === character.system);
		if (!enabledBookIdSet) return all;
		const filtered = all.filter((c) => !c.bookId || enabledBookIdSet.has(c.bookId));
		return filtered.length > 0 ? filtered : all;
	}, [character.system, enabledBookIdSet]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const primary = currentClassLevels[0];
		setStage("choose-path");
		setSelectedClassId(primary?.classId ?? systemClasses[0]?.id ?? "");
		setIsNewClass(false);
		setAllowPrereqOverride(false);
		setClassSubTab("features");
		setExpandedFeatureIds({});
		setShowHigherLevels(false);
		setShowManageHpModal(false);
		setShowChoicesModal(false);
		setFocusedChoiceSection("all");
		setHpMode(character.builderConfig?.preferences.hpMode ?? "fixed");
		setRolledHitDieValue(Math.floor((primary?.hitDie ?? 8) / 2) + 1);
		setSubclassId("");
		setSubclassSearch("");
		setSubclassSourceFilter("all");
		setAsiOrFeatMode(character.system === "pf2e" ? "feat" : "asi");
		setAsiPrimary(character.castingAbility ?? "str");
		setAsiSecondary(character.castingAbility ?? "str");
		const defaultPf2eBoosts = Array.from(/* @__PURE__ */ new Set([
			character.castingAbility ?? "str",
			"con",
			"dex",
			"wis",
			"str",
			"int",
			"cha"
		])).slice(0, 4);
		setPf2eAbilityBoosts(defaultPf2eBoosts);
		setSelectedFeatId("");
		setFeatSearch("");
		setSelectedFightingStyleId("");
		setSelectedWeaponMasteryIds([]);
		setSelectedMulticlassSkillId("");
		setSpellsToAdd([]);
		setSpellSearch("");
		setSpellToRemoveName("");
		setLanguagesToAdd([]);
		setIntAdjustment(0);
		setQuickD20Result(null);
	}, [isOpen, character.id]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		fetchHomebrewOnceFromFirestore().then((entries) => {
			const converted = entries.filter((hb) => hb.category === "Spell").map((hb) => ({
				id: hb.id,
				name: hb.title,
				baseLevel: Number(hb.levelOrCr.match(/\d+/)?.[0] ?? 1),
				school: "Homebrew",
				castingTime: "1 Action",
				range: "60 ft",
				areaType: "single",
				saveType: "DEX",
				damageDice: hb.damageDice || "2d6",
				damageType: "arcane",
				description: hb.summary,
				system: hb.system
			}));
			setHomebrewSpells(converted);
		}).catch(() => {});
	}, [isOpen]);
	const multiclassChecks = (0, import_react.useMemo)(() => systemClasses.map((cls) => evaluateMulticlassEligibility(character, cls)), [systemClasses, character]);
	const activeTargetClassId = selectedClassId || currentClassLevels[0]?.classId || systemClasses[0]?.id || "";
	const preview = (0, import_react.useMemo)(() => getLevelUpPreview(character, activeTargetClassId, isNewClass), [
		character,
		activeTargetClassId,
		isNewClass
	]);
	const choiceKinds = (0, import_react.useMemo)(() => new Set(preview.choiceFeatures.map((f) => f.choiceKind)), [preview.choiceFeatures]);
	const availableSubclasses = (0, import_react.useMemo)(() => {
		const all = ALL_SUBCLASS_OPTIONS.filter((s) => s.classId === preview.targetClass.id && s.system === character.system);
		if (!enabledBookIdSet) return all;
		const filtered = all.filter((s) => !s.bookId || enabledBookIdSet.has(s.bookId));
		return filtered.length > 0 ? filtered : all;
	}, [
		preview.targetClass.id,
		character.system,
		enabledBookIdSet
	]);
	const subclassSourceOptions = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const sub of availableSubclasses) {
			const key = sub.bookId || "other";
			const existing = map.get(key);
			if (existing) existing.count += 1;
			else map.set(key, {
				id: key,
				code: sub.sourceCode,
				title: sub.sourceBook,
				count: 1
			});
		}
		return Array.from(map.values());
	}, [availableSubclasses]);
	const filteredSubclasses = (0, import_react.useMemo)(() => {
		const q = subclassSearch.trim().toLowerCase();
		return availableSubclasses.filter((sub) => {
			if (subclassSourceFilter !== "all" && sub.bookId !== subclassSourceFilter) return false;
			if (!q) return true;
			return [
				sub.name,
				sub.sourceBook,
				sub.sourceCode,
				sub.summary,
				...sub.features.map((f) => `${f.name} ${f.summary}`)
			].join(" ").toLowerCase().includes(q);
		});
	}, [
		availableSubclasses,
		subclassSearch,
		subclassSourceFilter
	]);
	const availableFeats = (0, import_react.useMemo)(() => ALL_FEAT_OPTIONS.filter((f) => f.systems.includes(character.system)), [character.system]);
	const filteredFeats = (0, import_react.useMemo)(() => {
		const q = featSearch.trim().toLowerCase();
		if (!q) return availableFeats;
		return availableFeats.filter((f) => f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q) || f.summary.toLowerCase().includes(q) || (f.sourceBook ?? "").toLowerCase().includes(q));
	}, [availableFeats, featSearch]);
	const availableNewSpells = (0, import_react.useMemo)(() => {
		const existingNames = new Set(character.spells.map((s) => s.name));
		const pool = [
			...preview.targetClass.startingSpells,
			...ALL_SPELLS_CATALOG.filter((s) => s.system === character.system),
			...homebrewSpells.filter((s) => s.system === character.system)
		];
		const deduped = [];
		const seen = /* @__PURE__ */ new Set();
		for (const sp of pool) if (!existingNames.has(sp.name) && !seen.has(sp.name)) {
			seen.add(sp.name);
			deduped.push(sp);
		}
		return deduped;
	}, [
		character.spells,
		character.system,
		preview.targetClass.startingSpells,
		homebrewSpells
	]);
	const filteredNewSpells = (0, import_react.useMemo)(() => {
		const q = spellSearch.trim().toLowerCase();
		if (!q) return availableNewSpells;
		return availableNewSpells.filter((sp) => sp.name.toLowerCase().includes(q) || sp.school.toLowerCase().includes(q) || sp.description.toLowerCase().includes(q) || (sp.sourceBook ?? "").toLowerCase().includes(q));
	}, [availableNewSpells, spellSearch]);
	const isPf2eBoostLevel = character.system === "pf2e" && preview.newTotalLevel % 5 === 0;
	const currentSelection = (0, import_react.useMemo)(() => ({
		targetClassId: activeTargetClassId,
		isNewClass,
		hpMode: character.system === "pf2e" ? "fixed" : hpMode,
		rolledHitDieValue,
		subclassId: choiceKinds.has("subclass") ? subclassId || void 0 : void 0,
		asiOrFeatMode: choiceKinds.has("asi-feat") ? asiOrFeatMode : void 0,
		asiPrimary: choiceKinds.has("asi-feat") ? asiPrimary : void 0,
		asiSecondary: choiceKinds.has("asi-feat") ? asiSecondary : void 0,
		pf2eAbilityBoosts: isPf2eBoostLevel ? pf2eAbilityBoosts : void 0,
		selectedFeatId: choiceKinds.has("asi-feat") && asiOrFeatMode === "feat" ? selectedFeatId || void 0 : void 0,
		selectedFightingStyleId: choiceKinds.has("fighting-style") ? selectedFightingStyleId || void 0 : void 0,
		selectedWeaponMasteryIds: choiceKinds.has("weapon-mastery") ? selectedWeaponMasteryIds : void 0,
		selectedMulticlassSkillId: choiceKinds.has("multiclass-skill") ? selectedMulticlassSkillId || void 0 : void 0,
		spellsToAdd: choiceKinds.has("spells") ? spellsToAdd : void 0,
		spellToRemoveName: choiceKinds.has("spells") && spellToRemoveName ? spellToRemoveName : void 0,
		homebrewSpells,
		languagesToAdd,
		manualAbilityDeltas: intAdjustment !== 0 ? { int: intAdjustment } : void 0
	}), [
		activeTargetClassId,
		isNewClass,
		character.system,
		hpMode,
		rolledHitDieValue,
		choiceKinds,
		subclassId,
		asiOrFeatMode,
		asiPrimary,
		asiSecondary,
		isPf2eBoostLevel,
		pf2eAbilityBoosts,
		selectedFeatId,
		selectedFightingStyleId,
		selectedWeaponMasteryIds,
		selectedMulticlassSkillId,
		spellsToAdd,
		spellToRemoveName,
		homebrewSpells,
		languagesToAdd,
		intAdjustment
	]);
	const projectedSheet = (0, import_react.useMemo)(() => applyLevelUp(character, currentSelection), [character, currentSelection]);
	const levelUpLangStatus = (0, import_react.useMemo)(() => computeLevelUpLanguageStatus(character, projectedSheet.abilities.int), [character, projectedSheet.abilities.int]);
	const systemLanguageCatalog = (0, import_react.useMemo)(() => getLanguageCatalogForSystem(character.system), [character.system]);
	(0, import_react.useEffect)(() => {
		setLanguagesToAdd((prev) => {
			const clamped = prev.filter((lang) => !levelUpLangStatus.existingLanguages.includes(lang)).slice(0, levelUpLangStatus.availableNewSlots);
			if (clamped.length === prev.length && clamped.every((v, idx) => v === prev[idx])) return prev;
			return clamped;
		});
	}, [levelUpLangStatus.availableNewSlots, levelUpLangStatus.existingLanguages]);
	function toggleLevelUpLanguage(lang) {
		if (levelUpLangStatus.existingLanguages.includes(lang)) return;
		setLanguagesToAdd((prev) => {
			if (prev.includes(lang)) return prev.filter((l) => l !== lang);
			if (prev.length >= levelUpLangStatus.availableNewSlots) return prev;
			return [...prev, lang];
		});
	}
	const projectedAc = (0, import_react.useMemo)(() => calculateArmorClass(projectedSheet), [projectedSheet]);
	const projectedSpellStats = (0, import_react.useMemo)(() => calculateSpellcastingStats(projectedSheet), [projectedSheet]);
	if (!isOpen) return null;
	function isFeatureChoiceResolved(kind) {
		if (!kind) return true;
		switch (kind) {
			case "asi-feat": return asiOrFeatMode === "asi" ? Boolean(asiPrimary) : Boolean(selectedFeatId);
			case "subclass": return Boolean(subclassId);
			case "fighting-style": return Boolean(selectedFightingStyleId);
			case "weapon-mastery": return selectedWeaponMasteryIds.length > 0;
			case "multiclass-skill": return Boolean(selectedMulticlassSkillId);
			case "spells": return spellsToAdd.length > 0 || Boolean(spellToRemoveName);
			case "pf2e-dedication": return true;
			default: return true;
		}
	}
	const unresolvedChoicesCount = preview.choiceFeatures.filter((f) => !isFeatureChoiceResolved(f.choiceKind)).length;
	function enterLevelMenu(classId, addingNew) {
		const cls = systemClasses.find((c) => c.id === classId) ?? systemClasses[0];
		setSelectedClassId(cls.id);
		setIsNewClass(addingNew);
		setRolledHitDieValue(Math.floor(cls.hitDie / 2) + 1);
		setSubclassId("");
		setSubclassSearch("");
		setSubclassSourceFilter("all");
		setSelectedFeatId("");
		setSelectedFightingStyleId("");
		setSelectedWeaponMasteryIds([]);
		setSelectedMulticlassSkillId("");
		setSpellsToAdd([]);
		setSpellToRemoveName("");
		setClassSubTab("features");
		setStage("level-menu");
		const nextPreview = getLevelUpPreview(character, cls.id, addingNew);
		setAsiOrFeatMode(character.system === "pf2e" ? "feat" : "asi");
		setAsiPrimary(cls.keyAbility);
		setAsiSecondary(cls.keyAbility);
		setPf2eAbilityBoosts(Array.from(/* @__PURE__ */ new Set([
			cls.keyAbility,
			"con",
			"dex",
			"wis",
			"str",
			"int",
			"cha"
		])).slice(0, 4));
		if (nextPreview.choiceFeatures.length > 0) {
			setFocusedChoiceSection("all");
			setShowChoicesModal(true);
		} else setShowChoicesModal(false);
	}
	function openChoicesPopup(section = "all") {
		setFocusedChoiceSection(section);
		setShowChoicesModal(true);
	}
	function toggleWeaponMastery(id) {
		setSelectedWeaponMasteryIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 2 ? [...prev, id] : [prev[1], id]);
	}
	function toggleSpellToAdd(name) {
		setSpellsToAdd((prev) => prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]);
	}
	function handleConfirm() {
		onConfirmLevelUp(projectedSheet);
		onClose();
	}
	const atMaxLevel = character.level >= 20;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Character Level Up",
		className: "fixed inset-0 z-50 flex flex-col bg-[#F5F6F8] dark:bg-slate-950 text-slate-900 dark:text-slate-100",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "bg-[#1C1F22] text-white border-b border-black/40 px-3 sm:px-6 py-2.5 sm:py-3 pt-safe shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-[1280px] mx-auto flex items-center justify-between gap-2.5 sm:gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 sm:gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							"aria-label": "Close Level Up",
							className: "w-11 h-11 sm:w-9 sm:h-9 rounded-md flex items-center justify-center text-slate-200 hover:bg-white/10 transition-colors shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-sm sm:text-base font-semibold tracking-tight truncate",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Character Level Up — "
								}), character.name]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-slate-400 truncate",
								children: [
									SYSTEM_LABELS[character.system],
									" · Lvl ",
									character.level,
									" →",
									" ",
									Math.min(20, character.level + 1)
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2 sm:gap-3 shrink-0",
						children: stage === "level-menu" && !atMaxLevel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleConfirm,
							className: "min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs sm:text-sm font-semibold uppercase tracking-wide whitespace-nowrap transition-colors",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Confirm Level Up"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sm:hidden",
									children: "Confirm"
								})
							]
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Level Up Steps",
				className: "bg-[#1A1820] text-slate-300 border-b border-black/30 px-3 sm:px-6 shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-[1280px] mx-auto flex items-center justify-between gap-2 sm:gap-4 h-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								if (stage === "level-menu") setShowManageHpModal(true);
							},
							"aria-label": "Manage HP Preferences",
							className: "w-10 h-10 sm:w-9 sm:h-9 rounded flex items-center justify-center text-slate-200 hover:bg-white/10 transition-colors shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-5 h-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-5 sm:gap-8 overflow-x-auto no-scrollbar h-full",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setStage("choose-path"),
									className: `relative h-full flex items-center text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors ${stage === "choose-path" ? "text-white" : "text-slate-400 hover:text-slate-200"}`,
									children: ["1. LEVEL PATH", stage === "choose-path" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-0 inset-x-0 h-[3px] bg-[#D99A32]" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setStage("select-multiclass"),
									className: `relative h-full flex items-center text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors ${stage === "select-multiclass" ? "text-white" : "text-slate-400 hover:text-slate-200"}`,
									children: ["2. MULTICLASS", stage === "select-multiclass" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-0 inset-x-0 h-[3px] bg-[#D99A32]" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setStage("level-menu"),
									className: `relative h-full flex items-center text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors ${stage === "level-menu" ? "text-white" : "text-slate-400 hover:text-slate-200"}`,
									children: ["3. CLASS & CHOICES", stage === "level-menu" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-0 inset-x-0 h-[3px] bg-[#D99A32]" })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							"aria-label": "Return to Character Sheet",
							className: "w-9 h-9 rounded border border-slate-500/70 flex items-center justify-center text-slate-200 hover:bg-white/10 transition-colors shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-4 h-4" })
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1 overflow-y-auto px-4 sm:px-6 py-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-[920px] mx-auto space-y-6",
					children: atMaxLevel ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-center space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl font-semibold",
								children: "Maximum Level Reached (Level 20)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-slate-600 dark:text-slate-400",
								children: [
									character.name,
									" has already reached Level 20 in ",
									SYSTEM_SHORT_LABELS[character.system],
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								className: "min-h-[40px] px-5 py-2 rounded bg-[#D99A32] text-[#111014] text-sm font-semibold",
								children: "Return to Sheet"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						stage === "choose-path" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl font-semibold text-slate-900 dark:text-slate-100",
								children: [
									"Advance ",
									character.name,
									" to Level ",
									character.level + 1
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-slate-600 dark:text-slate-400 mt-1",
								children: [
									"Choose whether to continue advancing an existing class or add a new class using",
									" ",
									SYSTEM_LABELS[character.system],
									" multiclass rules."
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 shadow-xs",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-semibold uppercase tracking-wide text-[#63A636]",
													children: "Primary Advancement"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono-tabular text-xs text-slate-500",
													children: [
														"Level ",
														character.level,
														" → ",
														character.level + 1
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-xl font-semibold text-slate-900 dark:text-slate-100",
												children: "Continue Current Class"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-slate-600 dark:text-slate-400",
												children: "View next-level HP, spell slot progression, and class features. Any new feats, ASIs, subclasses, or spell swaps will open in a choice pop-up."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "space-y-2.5 pt-2",
												children: currentClassLevels.map((cl) => {
													const nextLvlPreview = getLevelUpPreview(character, cl.classId, false);
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => enterLevelMenu(cl.classId, false),
														className: "w-full text-left rounded-lg border border-[#D99A32] bg-sky-50/40 dark:bg-sky-950/20 hover:bg-sky-50 dark:hover:bg-sky-950/40 p-3.5 transition-colors flex items-center justify-between gap-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-3 min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClassEmblem, { classId: cl.classId }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "min-w-0",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "font-semibold text-sm text-slate-900 dark:text-slate-100 truncate",
																		children: ["Continue ", cl.className]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "text-xs text-slate-600 dark:text-slate-400 font-mono-tabular",
																		children: [
																			"Class Lvl ",
																			cl.level,
																			" → ",
																			cl.level + 1,
																			" · d",
																			cl.hitDie,
																			" · +",
																			nextLvlPreview.fixedHpGain,
																			" Fixed HP"
																		]
																	}),
																	nextLvlPreview.choiceFeatures.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "text-xs font-medium text-[#D99A32] mt-0.5",
																		children: [
																			nextLvlPreview.choiceFeatures.length,
																			" Level-Up",
																			" ",
																			nextLvlPreview.choiceFeatures.length === 1 ? "Choice" : "Choices",
																			" ",
																			"Available"
																		]
																	})
																]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 text-[#D99A32] shrink-0" })]
													}, cl.classId);
												})
											})
										]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 shadow-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-semibold uppercase tracking-wide text-[#D99A32]",
													children: "Multiclassing"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs text-slate-500",
													children: [SYSTEM_SHORT_LABELS[character.system], " Rules"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-xl font-semibold text-slate-900 dark:text-slate-100",
												children: "Add a New Class"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-slate-600 dark:text-slate-400",
												children: character.system === "pf2e" ? "Select a Pathfinder 2e Multiclass Archetype Dedication to gain cross-class feats and proficiencies." : character.system === "pf1e" ? "Add Level 1 of a new class with stacked Pathfinder 1e Base Attack Bonus, Base Saves, and class skills." : "Check official ability prerequisites, apply multiclass armor/weapon/skill proficiencies, and stack combined spell slots."
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setStage("select-multiclass"),
										className: "w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-semibold transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), "Add Another Class"]
									})]
								})]
							})]
						}),
						stage === "select-multiclass" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-start justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl font-semibold text-slate-900 dark:text-slate-100",
									children: [
										"Select a New Class (",
										SYSTEM_SHORT_LABELS[character.system],
										" Multiclass)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-slate-600 dark:text-slate-400 mt-1",
									children: "Official multiclass prerequisites, proficiencies gained, and spellcaster slot stacking are applied automatically when you proceed."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: allowPrereqOverride,
										onChange: (e) => setAllowPrereqOverride(e.target.checked),
										className: "rounded border-slate-300 text-[#D99A32] focus:ring-[#D99A32]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GM Override Prerequisites" })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: multiclassChecks.map((check) => {
									const canPick = !check.alreadyHasClass && (check.prereqMet || allowPrereqOverride);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `rounded-lg border bg-white dark:bg-slate-900 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${canPick ? "border-slate-200 dark:border-slate-800 hover:border-[#D99A32]" : "border-slate-200/80 dark:border-slate-800/70 opacity-80"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClassEmblem, { classId: check.classOption.id }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1 min-w-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-baseline gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
															className: "font-display text-lg font-semibold text-slate-900 dark:text-slate-100",
															children: check.classOption.name
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono-tabular text-xs text-slate-500",
															children: [
																check.classOption.sourceCode,
																" · Hit Die d",
																check.classOption.hitDie,
																" · Key",
																" ",
																SYSTEM_ABILITY_LABELS[check.classOption.keyAbility],
																character.system !== "pf1e" && check.classOption.subclassLabel ? ` · ${check.classOption.subclassLabel}` : ""
															]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: `text-xs font-medium ${check.alreadyHasClass ? "text-slate-500" : check.prereqMet ? "text-[#63A636]" : "text-amber-700 dark:text-amber-400"}`,
														children: check.alreadyHasClass ? "Already an active class on this character" : check.prereqReason
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-xs text-slate-600 dark:text-slate-300",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-slate-800 dark:text-slate-200",
																children: "Multiclass Proficiencies:"
															}),
															" ",
															check.rule.proficienciesGained.join(" · ")
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-slate-500 dark:text-slate-400",
														children: check.rule.notes
													})
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "shrink-0",
											children: check.alreadyHasClass ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => enterLevelMenu(check.classOption.id, false),
												className: "min-h-[38px] px-4 py-1.5 rounded border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
												children: "Advance Existing"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: !canPick,
												onClick: () => enterLevelMenu(check.classOption.id, true),
												className: "min-h-[38px] px-4 py-1.5 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold uppercase tracking-wide disabled:opacity-40 whitespace-nowrap",
												children: ["Add ", check.classOption.name.split(" ")[0]]
											})
										})]
									}, check.classOption.id);
								})
							})]
						}),
						stage === "level-menu" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-4 flex flex-wrap items-center justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-sm text-slate-700 dark:text-slate-200",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold",
													children: "Max Hit Points:"
												}),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono-tabular font-semibold text-slate-900 dark:text-white",
													children: [
														character.hp.max,
														" → ",
														projectedSheet.hp.max
													]
												}),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono-tabular text-xs text-[#63A636] font-semibold",
													children: [
														"(+",
														projectedSheet.hp.max - character.hp.max,
														" HP)"
													]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-sm text-slate-700 dark:text-slate-200",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold",
													children: "Hit Dice:"
												}),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-tabular",
													children: preview.hitDiceLabelAfter
												}),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs text-slate-500",
													children: ["· ", hpMode === "fixed" ? "Fixed Average" : `Rolled ${rolledHitDieValue} on d${preview.hitDie}`]
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowManageHpModal(true),
										className: "min-h-[40px] px-5 py-2 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold uppercase tracking-wider shadow-xs whitespace-nowrap transition-colors",
										children: "MANAGE HP"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 sm:grid-cols-5 gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-4 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-slate-500 dark:text-slate-400",
											children: "Character Level"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono-tabular text-base font-semibold mt-0.5",
											children: [
												character.level,
												" → ",
												projectedSheet.level
											]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-slate-500 dark:text-slate-400",
											children: "Proficiency / BAB"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono-tabular text-base font-semibold mt-0.5",
											children: [
												preview.oldProfLabel,
												" → ",
												preview.newProfLabel
											]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-slate-500 dark:text-slate-400",
											children: "Armor Class"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono-tabular text-base font-semibold mt-0.5",
											children: [
												calculateArmorClass(character).standard,
												" → ",
												projectedAc.standard
											]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-slate-500 dark:text-slate-400",
											children: "Spell Save DC"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono-tabular text-base font-semibold mt-0.5",
											children: [
												calculateSpellcastingStats(character).spellSaveDc,
												" →",
												" ",
												projectedSpellStats.spellSaveDc
											]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-slate-500 dark:text-slate-400",
											children: [
												"Languages (INT ",
												projectedSheet.abilities.int,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono-tabular text-base font-semibold mt-0.5",
											children: [
												projectedSheet.languages?.length ?? levelUpLangStatus.existingLanguages.length,
												" ",
												"/ ",
												levelUpLangStatus.projectedCap.totalMaxLanguages,
												levelUpLangStatus.capDelta > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "ml-1 text-xs text-[#63A636]",
													children: [
														"(+",
														levelUpLangStatus.capDelta,
														")"
													]
												})
											]
										})] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClassEmblem, { classId: preview.targetClass.id }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "font-display text-2xl font-bold text-slate-900 dark:text-slate-100 leading-tight",
													children: preview.targetClass.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs text-slate-500 dark:text-slate-400",
													children: preview.isPf2eDedication ? "Multiclass Archetype Dedication" : preview.isNewClass ? "New Multiclass Added (Level 1)" : `Advancing to Class Level ${preview.newClassLevel}`
												})] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm font-semibold text-slate-700 dark:text-slate-300",
														children: "Level"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "min-w-[68px] h-10 px-3 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono-tabular text-sm font-semibold flex items-center justify-center",
														children: preview.newClassLevel
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														"aria-label": "Change Level Up Class",
														onClick: () => setStage("choose-path"),
														className: "w-8 h-8 rounded flex items-center justify-center text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40",
														title: "Choose a different class",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
													})
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-6",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setClassSubTab("features"),
													className: `pb-2.5 text-xs sm:text-sm font-bold uppercase tracking-wide inline-flex items-center gap-1.5 border-b-[3px] transition-colors whitespace-nowrap ${classSubTab === "features" ? "border-[#63A636] text-slate-900 dark:text-white" : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CLASS FEATURES" }), classSubTab === "features" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setClassSubTab("spells"),
													className: `pb-2.5 text-xs sm:text-sm font-bold uppercase tracking-wide inline-flex items-center gap-1.5 border-b-[3px] transition-colors whitespace-nowrap ${classSubTab === "spells" ? "border-[#63A636] text-slate-900 dark:text-white" : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "SPELLS" }), classSubTab === "spells" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4" })]
												})]
											}), preview.choiceFeatures.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openChoicesPopup("all"),
												className: "mb-2 min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-3.5 h-3.5" }), unresolvedChoicesCount > 0 ? `Select Level Choices (${unresolvedChoicesCount} Pending)` : "Review Selected Choices"]
											})]
										}),
										classSubTab === "features" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-3.5 pt-1",
											children: [
												preview.unlockedFeatures.map((feat) => {
													const hasChoice = Boolean(feat.choiceKind);
													const resolved = isFeatureChoiceResolved(feat.choiceKind);
													const expanded = Boolean(expandedFeatureIds[feat.id]);
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: `relative rounded border transition-all ${hasChoice && !resolved ? "border-[#D99A32] ring-2 ring-[#D99A32]/15 bg-white dark:bg-slate-950" : hasChoice && resolved ? "border-[#63A636] bg-white dark:bg-slate-950" : "border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1A1820]"}`,
														children: [
															hasChoice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																"aria-hidden": "true",
																className: `absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-xs ${resolved ? "bg-[#63A636]" : "bg-[#D99A32]"}`,
																children: resolved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }) : "!"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => {
																	if (hasChoice && feat.choiceKind) openChoicesPopup(feat.choiceKind);
																	else setExpandedFeatureIds((prev) => ({
																		...prev,
																		[feat.id]: !prev[feat.id]
																	}));
																},
																className: "w-full text-left px-4 py-3.5 flex items-center justify-between gap-3",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "min-w-0",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																		className: "font-semibold text-base text-slate-900 dark:text-slate-100",
																		children: feat.name
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																		className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
																		children: hasChoice ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																				className: resolved ? "text-[#63A636] font-medium" : "text-[#D99A32] font-medium",
																				children: resolved ? "Choice Selected" : `${feat.choiceCount ?? 1} ${(feat.choiceCount ?? 1) === 1 ? "Choice" : "Choices"}`
																			}),
																			" ",
																			"· Level ",
																			feat.level
																		] }) : `Level ${feat.level}`
																	})]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex items-center gap-2 shrink-0",
																	children: [hasChoice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-xs font-semibold text-[#D99A32] hidden sm:inline",
																		children: resolved ? "Edit Choice" : "Choose"
																	}), expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4 text-slate-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4 text-slate-500" })]
																})]
															}),
															(expanded || !hasChoice) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "px-4 pb-3.5 pt-0 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800/80 pt-2.5",
																children: feat.summary
															})
														]
													}, feat.id);
												}),
												(() => {
													const openLangSlots = Math.max(0, levelUpLangStatus.availableNewSlots - languagesToAdd.length);
													const hasLangUnlock = levelUpLangStatus.availableNewSlots > 0;
													const langResolved = openLangSlots === 0;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: `relative rounded border transition-all p-4 space-y-3 ${hasLangUnlock && !langResolved ? "border-[#D99A32] ring-2 ring-[#D99A32]/15 bg-white dark:bg-slate-950" : hasLangUnlock && langResolved ? "border-[#63A636] bg-white dark:bg-slate-950" : "border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1A1820]"}`,
														children: [
															hasLangUnlock && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																"aria-hidden": "true",
																className: `absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-xs ${langResolved ? "bg-[#63A636]" : "bg-[#D99A32]"}`,
																children: langResolved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }) : "!"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center justify-between gap-3",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "font-semibold text-base text-slate-900 dark:text-slate-100",
																	children: "Languages & Intelligence Scaling"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
																	children: levelUpLangStatus.projectedCap.formulaLabel
																})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex items-center gap-2 text-xs",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "text-slate-500 dark:text-slate-400",
																			children: "INT Edit:"
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																			type: "button",
																			"aria-label": "Decrease Level-Up Intelligence Adjustment",
																			onClick: () => setIntAdjustment((v) => Math.max(-4, v - 1)),
																			disabled: projectedSheet.abilities.int <= 3,
																			className: "w-7 h-7 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-mono-tabular font-semibold disabled:opacity-40",
																			children: "-"
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "font-mono-tabular font-semibold min-w-[74px] text-center",
																			children: [
																				projectedSheet.abilities.int,
																				" (",
																				formatSigned(getAbilityMod(projectedSheet.abilities.int)),
																				")"
																			]
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																			type: "button",
																			"aria-label": "Increase Level-Up Intelligence Adjustment",
																			onClick: () => setIntAdjustment((v) => Math.min(6, v + 1)),
																			disabled: projectedSheet.abilities.int >= 24,
																			className: "w-7 h-7 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-mono-tabular font-semibold disabled:opacity-40",
																			children: "+"
																		})
																	]
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center justify-between gap-2 text-xs border-t border-slate-100 dark:border-slate-800 pt-2.5",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "font-mono-tabular text-slate-600 dark:text-slate-300",
																	children: [
																		"Capacity:",
																		" ",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
																			levelUpLangStatus.existingLanguages.length + languagesToAdd.length,
																			" ",
																			"/ ",
																			levelUpLangStatus.projectedCap.totalMaxLanguages
																		] }),
																		" ",
																		levelUpLangStatus.capDelta !== 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: levelUpLangStatus.capDelta > 0 ? "text-[#63A636] font-semibold" : "text-amber-600 dark:text-amber-400 font-semibold",
																			children: [
																				"(",
																				levelUpLangStatus.capDelta > 0 ? `+${levelUpLangStatus.capDelta}` : levelUpLangStatus.capDelta,
																				" ",
																				"from INT)"
																			]
																		})
																	]
																}), hasLangUnlock && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: `font-mono-tabular font-semibold ${openLangSlots === 0 ? "text-[#63A636]" : "text-[#D99A32]"}`,
																	children: openLangSlots === 0 ? "All New Language Slots Filled" : `${openLangSlots} New Language${openLangSlots === 1 ? "" : "s"} Available`
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "flex flex-wrap gap-1.5",
																children: systemLanguageCatalog.map((lang) => {
																	const alreadyKnown = levelUpLangStatus.existingLanguages.includes(lang);
																	const newlyPicked = languagesToAdd.includes(lang);
																	const disabled = alreadyKnown || !newlyPicked && languagesToAdd.length >= levelUpLangStatus.availableNewSlots;
																	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																		type: "button",
																		disabled,
																		onClick: () => toggleLevelUpLanguage(lang),
																		className: `min-h-[30px] px-2.5 py-1 rounded border text-xs font-medium transition-colors whitespace-nowrap ${alreadyKnown ? "bg-slate-900 text-white border-slate-900 dark:bg-slate-200 dark:text-slate-900 dark:border-slate-200 cursor-default" : newlyPicked ? "bg-[#D99A32] text-[#111014] border-[#D99A32]" : disabled ? "bg-slate-50 dark:bg-[#242129] border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-50" : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#D99A32]"}`,
																		children: [lang, alreadyKnown ? " (Known)" : ""]
																	}, `lvl-lang-${lang}`);
																})
															})
														]
													});
												})(),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "pt-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setShowHigherLevels((v) => !v),
														className: "inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-[#D99A32]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															"Available at Higher Levels (",
															preview.higherLevelFeatures.length,
															")"
														] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: `w-4 h-4 text-[#63A636] transition-transform ${showHigherLevels ? "rotate-45" : ""}` })]
													}), showHigherLevels && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "mt-3 space-y-2 border-t border-slate-200 dark:border-slate-800 pt-3",
														children: preview.higherLevelFeatures.map((hf) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "rounded border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs flex items-baseline justify-between gap-3 bg-slate-50/70 dark:bg-[#1A1820]",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-semibold text-slate-900 dark:text-slate-100",
																children: hf.name
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-slate-500 dark:text-slate-400",
																children: [
																	" ",
																	"— ",
																	hf.summary
																]
															})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-mono-tabular text-slate-500 shrink-0",
																children: ["Lvl ", hf.level]
															})]
														}, `${hf.id}-${hf.level}`))
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "pt-3 border-t border-slate-200 dark:border-slate-800",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setStage("select-multiclass"),
														className: "inline-flex items-center gap-1.5 text-sm font-medium text-[#D99A32] hover:underline",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), "Add Another Class"]
													})
												})
											]
										}),
										classSubTab === "spells" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-4 pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs text-slate-600 dark:text-slate-300",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Projected Spell Slots:" }),
														" ",
														projectedSheet.spellSlots.length > 0 ? projectedSheet.spellSlots.map((s) => `Lvl ${s.level}: ${s.max}`).join(" · ") : "No Spell Slots"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => openChoicesPopup("spells"),
													className: "min-h-[34px] px-3 py-1 rounded bg-[#D99A32] text-[#111014] text-xs font-semibold",
													children: "Add / Swap Spells Pop-up"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg",
												children: projectedSheet.spells.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "p-4 text-xs text-slate-500",
													children: "No spells currently prepared."
												}) : projectedSheet.spells.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "px-4 py-2.5 flex items-center justify-between gap-3 text-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-semibold text-slate-900 dark:text-slate-100",
															children: sp.name
														}),
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-slate-500",
															children: [
																"· ",
																sp.baseLevel === 0 ? "Cantrip" : `Level ${sp.baseLevel}`,
																" ·",
																" ",
																sp.school
															]
														})
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono-tabular text-slate-500",
														children: sp.castingTime
													})]
												}, sp.id))
											})]
										})
									]
								})
							]
						})
					] })
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "bg-[#242527] text-white border-t border-black/40 px-3 sm:px-6 py-2.5 sm:py-3 pb-safe shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-[1280px] mx-auto flex items-center justify-between gap-2 sm:gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 sm:gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Quick Roll d20",
							onClick: () => setQuickD20Result(rollDie(20)),
							className: "w-11 h-11 rounded-full bg-[#C53131] hover:bg-[#A62626] text-white flex items-center justify-center shadow-md transition-colors shrink-0",
							title: "Quick d20 Roll",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dices, { className: "w-5 h-5" })
						}), quickD20Result !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono-tabular text-xs text-slate-200",
							children: ["d20: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-white",
								children: quickD20Result
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								if (stage === "level-menu") setStage(isNewClass ? "select-multiclass" : "choose-path");
								else if (stage === "select-multiclass") setStage("choose-path");
								else onClose();
							},
							className: "min-h-[44px] sm:min-h-[40px] inline-flex items-center gap-1 px-3.5 sm:px-4 py-2 rounded bg-[#36393D] hover:bg-[#45494E] text-slate-200 text-xs font-semibold uppercase tracking-wider whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), "PREV"]
						}), stage === "level-menu" && !atMaxLevel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleConfirm,
							className: "min-h-[44px] sm:min-h-[40px] inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold uppercase tracking-wider whitespace-nowrap",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleArrowUp, { className: "w-4 h-4" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "hidden sm:inline",
									children: ["CONFIRM LEVEL ", projectedSheet.level]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "sm:hidden",
									children: ["LEVEL ", projectedSheet.level]
								})
							]
						})]
					})]
				})
			}),
			showManageHpModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Manage Hit Points",
				className: "fixed inset-0 z-[60] bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-t-2xl sm:rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden pb-safe",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#1C1F22] text-white px-5 py-3.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-semibold uppercase tracking-wide",
							children: [
								"Manage Level ",
								projectedSheet.level,
								" Hit Points"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Close Manage HP",
							onClick: () => setShowManageHpModal(false),
							className: "w-9 h-9 inline-flex items-center justify-center rounded text-slate-300 hover:text-white hover:bg-white/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-4",
						children: [
							character.system === "pf2e" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3.5 text-xs text-slate-600 dark:text-slate-300 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-semibold text-slate-900 dark:text-slate-100",
									children: [
										"Pathfinder 2e Fixed Hit Points (+",
										preview.fixedHpGain,
										" HP)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Pathfinder 2e Remaster always grants full Class HP (",
									preview.hitDie,
									") + CON modifier (",
									formatSigned(preview.conMod),
									") at every level without rolling hit dice."
								] })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setHpMode("fixed"),
									className: `min-h-[40px] rounded-lg border text-xs font-semibold ${hpMode === "fixed" ? "bg-[#D99A32] text-[#111014] border-[#D99A32]" : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"}`,
									children: [
										"Fixed Average (+",
										preview.fixedHpGain,
										" HP)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setHpMode("rolled"),
									className: `min-h-[40px] rounded-lg border text-xs font-semibold ${hpMode === "rolled" ? "bg-[#D99A32] text-[#111014] border-[#D99A32]" : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"}`,
									children: [
										"Roll Hit Die (1d",
										preview.hitDie,
										")"
									]
								})]
							}), hpMode === "rolled" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-medium text-slate-600 dark:text-slate-300",
										children: [
											"Rolled 1d",
											preview.hitDie,
											" Result (CON ",
											formatSigned(preview.conMod),
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setRolledHitDieValue(rollDie(preview.hitDie)),
										className: "inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#C53131] text-white text-xs font-semibold",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dices, { className: "w-3.5 h-3.5" }),
											"Roll 1d",
											preview.hitDie
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 1,
									max: preview.hitDie,
									"aria-label": "Rolled Hit Die Value",
									value: rolledHitDieValue,
									onChange: (e) => setRolledHitDieValue(Math.max(1, Math.min(preview.hitDie, Number(e.target.value) || 1))),
									className: "w-full px-3 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono-tabular text-sm"
								})]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-sm font-mono-tabular flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-500",
									children: "New Max HP:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: "text-lg text-[#63A636]",
									children: [
										character.hp.max,
										" → ",
										projectedSheet.hp.max
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowManageHpModal(false),
								className: "w-full min-h-[40px] rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-semibold",
								children: "Apply HP Setting"
							})
						]
					})]
				})
			}),
			showChoicesModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Level Up Choices",
				className: "fixed inset-0 z-[60] bg-black/65 flex items-end sm:items-center justify-center p-0 sm:p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-2xl max-h-[92dvh] sm:max-h-[86dvh] flex flex-col rounded-t-2xl sm:rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#1C1F22] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-sm sm:text-base font-semibold truncate",
									children: [
										"Level ",
										projectedSheet.level,
										" Available Changes & Choices"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-400 truncate",
									children: [
										preview.targetClass.name,
										" (Class Level ",
										preview.newClassLevel,
										") · Select your feats, subclass, proficiencies, or spells."
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Close Level Up Choices",
								onClick: () => setShowChoicesModal(false),
								className: "w-10 h-10 inline-flex items-center justify-center rounded text-slate-300 hover:bg-white/10 shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 overflow-y-auto p-4 sm:p-5 space-y-6",
							children: [
								isPf2eBoostLevel && (focusedChoiceSection === "all" || focusedChoiceSection === "asi-feat") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									"data-testid": "pf2e-four-boost-picker",
									className: "space-y-3 rounded-lg border border-[#D99A32]/60 bg-[#1A1820]/60 p-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
											className: "font-semibold text-sm text-[#E8B95C]",
											children: [
												"PF2e Level ",
												preview.newTotalLevel,
												" Ability Boosts (Pick 4 Distinct Stats)"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-slate-400",
											children: [
												"Each boost adds +2 if below 18, or +1 if 18 or higher (applied alongside your Level ",
												preview.newTotalLevel,
												" Feats)."
											]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular text-xs font-bold text-[#E8B95C]",
											children: [pf2eAbilityBoosts.length, " / 4 Selected"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 sm:grid-cols-3 gap-2",
										children: ABILITY_ORDER$1.map((ab) => {
											const selected = pf2eAbilityBoosts.includes(ab);
											const curr = character.abilities[ab];
											const delta = curr < 18 ? 2 : 1;
											const disabled = !selected && pf2eAbilityBoosts.length >= 4;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled,
												"data-testid": `pf2e-boost-btn-${ab}`,
												onClick: () => {
													setPf2eAbilityBoosts((prev) => prev.includes(ab) ? prev.filter((x) => x !== ab) : prev.length < 4 ? [...prev, ab] : prev);
												},
												className: `rounded-lg border px-3 py-2 text-left transition-colors ${selected ? "border-[#D99A32] bg-[#2F2A37] text-white" : disabled ? "border-slate-700 bg-slate-900/40 text-slate-500 opacity-50 cursor-not-allowed" : "border-[#363140] bg-[#242129] text-slate-200 hover:border-[#D99A32]/60"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-bold uppercase",
														children: SYSTEM_ABILITY_LABELS[ab]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-tabular text-xs font-bold text-[#4ADE80]",
														children: ["+", delta]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-mono-tabular text-xs text-slate-300 mt-0.5",
													children: [
														curr,
														" → ",
														selected ? curr + delta : curr
													]
												})]
											}, `pf2e-boost-${ab}`);
										})
									})]
								}),
								choiceKinds.has("asi-feat") && (focusedChoiceSection === "all" || focusedChoiceSection === "asi-feat") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold text-sm text-slate-900 dark:text-slate-100",
												children: character.system === "pf2e" ? `Level ${preview.newTotalLevel} PF2e Feat Selection` : "Ability Score Improvement or New Feat"
											}), character.system !== "pf2e" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 p-0.5 rounded bg-slate-100 dark:bg-slate-800",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setAsiOrFeatMode("asi"),
													className: `px-3 py-1 rounded text-xs font-semibold ${asiOrFeatMode === "asi" ? "bg-[#D99A32] text-[#111014]" : "text-slate-600 dark:text-slate-300"}`,
													children: [
														"Ability Score (",
														character.system === "pf1e" ? "+1" : "+2",
														")"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setAsiOrFeatMode("feat"),
													className: `px-3 py-1 rounded text-xs font-semibold ${asiOrFeatMode === "feat" ? "bg-[#D99A32] text-[#111014]" : "text-slate-600 dark:text-slate-300"}`,
													children: "Choose a Feat"
												})]
											})]
										}),
										character.system !== "pf2e" && asiOrFeatMode === "asi" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-lg border border-slate-200 dark:border-slate-800 p-3.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-medium text-slate-600 dark:text-slate-400",
													children: character.system === "pf1e" ? "+1 Ability Score Increase" : "First +1 Ability Increase"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													"aria-label": "First Ability Score Increase",
													value: asiPrimary,
													onChange: (e) => setAsiPrimary(e.target.value),
													className: "mt-1 w-full px-3 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm",
													children: ABILITY_ORDER$1.map((ab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
														value: ab,
														children: [
															SYSTEM_ABILITY_LABELS[ab],
															" (Current: ",
															character.abilities[ab],
															")"
														]
													}, ab))
												})]
											}), character.system !== "pf1e" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-medium text-slate-600 dark:text-slate-400",
													children: "Second +1 (pick same for +2)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													"aria-label": "Second Ability Score Increase",
													value: asiSecondary,
													onChange: (e) => setAsiSecondary(e.target.value),
													className: "mt-1 w-full px-3 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm",
													children: ABILITY_ORDER$1.map((ab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
														value: ab,
														children: [
															SYSTEM_ABILITY_LABELS[ab],
															" (Current: ",
															character.abilities[ab],
															")"
														]
													}, ab))
												})]
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "search",
													"aria-label": "Search level-up feats",
													value: featSearch,
													onChange: (e) => setFeatSearch(e.target.value),
													placeholder: `Search ${availableFeats.length} official feats by name, category, or book...`,
													className: "w-full pl-8 pr-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1",
												children: filteredFeats.map((feat) => {
													const active = selectedFeatId === feat.id;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setSelectedFeatId(feat.id),
														className: `text-left rounded-lg border p-3 transition-colors ${active ? "border-[#D99A32] bg-sky-50/60 dark:bg-sky-950/30 ring-1 ring-[#D99A32]" : "border-slate-200 dark:border-slate-800 hover:border-slate-400"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-between gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-semibold text-sm text-slate-900 dark:text-slate-100",
																children: feat.name
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-[11px] text-slate-500 shrink-0",
																children: feat.category
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs text-slate-600 dark:text-slate-400 mt-1",
															children: feat.summary
														})]
													}, feat.id);
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-slate-600 dark:text-slate-300",
												children: [
													"Live Intelligence Language Cap:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "font-mono-tabular text-slate-900 dark:text-slate-100",
														children: [
															"INT ",
															character.abilities.int,
															" → ",
															projectedSheet.abilities.int
														]
													}),
													" ",
													"· ",
													levelUpLangStatus.projectedCap.formulaLabel
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: `font-mono-tabular font-semibold ${levelUpLangStatus.availableNewSlots > languagesToAdd.length ? "text-[#D99A32]" : "text-[#63A636]"}`,
												children: [
													levelUpLangStatus.existingLanguages.length + languagesToAdd.length,
													" /",
													" ",
													levelUpLangStatus.projectedCap.totalMaxLanguages,
													" Languages"
												]
											})]
										})
									]
								}),
								(levelUpLangStatus.availableNewSlots > 0 || focusedChoiceSection === "languages") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold text-sm text-slate-900 dark:text-slate-100",
												children: "Additional Languages Known (Intelligence Cap)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-tabular text-xs text-[#D99A32] font-semibold",
												children: [
													languagesToAdd.length,
													" / ",
													levelUpLangStatus.availableNewSlots,
													" New Selected"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-500 dark:text-slate-400",
											children: levelUpLangStatus.projectedCap.formulaLabel
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-2",
											children: systemLanguageCatalog.map((lang) => {
												const alreadyKnown = levelUpLangStatus.existingLanguages.includes(lang);
												const newlyPicked = languagesToAdd.includes(lang);
												const disabled = alreadyKnown || !newlyPicked && languagesToAdd.length >= levelUpLangStatus.availableNewSlots;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled,
													onClick: () => toggleLevelUpLanguage(lang),
													className: `min-h-[34px] px-3 py-1 rounded border text-xs font-medium transition-colors whitespace-nowrap ${alreadyKnown ? "bg-slate-900 text-white border-slate-900 dark:bg-slate-200 dark:text-slate-900 dark:border-slate-200 cursor-default" : newlyPicked ? "bg-[#D99A32] text-[#111014] border-[#D99A32]" : disabled ? "bg-slate-50 dark:bg-[#242129] border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-50" : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#D99A32]"}`,
													children: [lang, alreadyKnown ? " (Known)" : ""]
												}, `modal-lang-${lang}`);
											})
										})
									]
								}),
								character.system !== "pf1e" && choiceKinds.has("subclass") && (focusedChoiceSection === "all" || focusedChoiceSection === "subclass") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-baseline justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
												className: "font-semibold text-sm text-slate-900 dark:text-slate-100",
												children: ["Choose ", preview.targetClass.subclassLabel]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-slate-500 dark:text-slate-400",
												children: [
													availableSubclasses.length,
													" Options Across",
													" ",
													subclassSourceOptions.length,
													" ",
													subclassSourceOptions.length === 1 ? "Book" : "Books"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col sm:flex-row gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													"aria-label": `Search ${preview.targetClass.subclassLabel} options`,
													value: subclassSearch,
													onChange: (e) => setSubclassSearch(e.target.value),
													placeholder: `Search ${preview.targetClass.subclassLabel.toLowerCase()}s, sourcebooks (XGtE, TCoE, BGG, FRHoF)...`,
													className: "w-full pl-8 pr-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												"aria-label": "Filter Level-Up Subclasses by Sourcebook",
												value: subclassSourceFilter,
												onChange: (e) => setSubclassSourceFilter(e.target.value),
												className: "px-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: "all",
													children: [
														"All Sources (",
														availableSubclasses.length,
														")"
													]
												}), subclassSourceOptions.map((src) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: src.id,
													children: [
														src.code,
														" (",
														src.count,
														") — ",
														src.title
													]
												}, src.id))]
											})]
										}),
										filteredSubclasses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg border border-slate-200 dark:border-slate-800 p-4 text-center text-xs text-slate-500",
											children: [
												"No ",
												preview.targetClass.subclassLabel.toLowerCase(),
												" options match your search."
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1",
											children: filteredSubclasses.map((sub) => {
												const active = subclassId === sub.id;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setSubclassId(sub.id),
													className: `text-left rounded-lg border p-3 transition-colors ${active ? "border-[#D99A32] bg-sky-50/60 dark:bg-sky-950/30 ring-1 ring-[#D99A32]" : "border-slate-200 dark:border-slate-800 hover:border-slate-400"}`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-baseline justify-between gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-semibold text-sm text-slate-900 dark:text-slate-100",
																children: sub.name
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-tabular text-[11px] font-medium text-slate-500 shrink-0",
																children: sub.sourceCode
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs text-slate-600 dark:text-slate-400 mt-1",
															children: sub.summary
														}),
														sub.features[0] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1.5",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
																	className: "text-slate-700 dark:text-slate-300",
																	children: [sub.features[0].name, ":"]
																}),
																" ",
																sub.features[0].summary
															]
														})
													]
												}, sub.id);
											})
										})
									]
								}),
								choiceKinds.has("fighting-style") && (focusedChoiceSection === "all" || focusedChoiceSection === "fighting-style") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold text-sm text-slate-900 dark:text-slate-100",
										children: "Choose a Fighting Style"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
										children: ALL_FIGHTING_STYLES.map((fs) => {
											const active = selectedFightingStyleId === fs.id;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setSelectedFightingStyleId(fs.id),
												className: `text-left rounded-lg border p-3 transition-colors ${active ? "border-[#D99A32] bg-sky-50/60 dark:bg-sky-950/30 ring-1 ring-[#D99A32]" : "border-slate-200 dark:border-slate-800 hover:border-slate-400"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-semibold text-sm",
													children: fs.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-slate-600 dark:text-slate-400 mt-1",
													children: fs.summary
												})]
											}, fs.id);
										})
									})]
								}),
								choiceKinds.has("weapon-mastery") && (focusedChoiceSection === "all" || focusedChoiceSection === "weapon-mastery") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold text-sm text-slate-900 dark:text-slate-100",
											children: "Choose Weapon Masteries (Up to 2)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular text-xs text-slate-500",
											children: [selectedWeaponMasteryIds.length, " / 2 Selected"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
										children: ALL_WEAPON_MASTERIES.map((wm) => {
											const active = selectedWeaponMasteryIds.includes(wm.id);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => toggleWeaponMastery(wm.id),
												className: `text-left rounded-lg border p-3 transition-colors ${active ? "border-[#D99A32] bg-sky-50/60 dark:bg-sky-950/30 ring-1 ring-[#D99A32]" : "border-slate-200 dark:border-slate-800 hover:border-slate-400"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-semibold text-sm",
													children: wm.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-slate-600 dark:text-slate-400 mt-1",
													children: wm.summary
												})]
											}, wm.id);
										})
									})]
								}),
								choiceKinds.has("multiclass-skill") && (focusedChoiceSection === "all" || focusedChoiceSection === "multiclass-skill") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold text-sm text-slate-900 dark:text-slate-100",
										children: "Multiclass Bonus Skill Proficiency"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-2",
										children: MULTICLASS_SKILL_OPTIONS.map((sk) => {
											const active = selectedMulticlassSkillId === sk.id;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setSelectedMulticlassSkillId(sk.id),
												className: `min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-medium ${active ? "bg-[#D99A32] text-[#111014] border-[#D99A32]" : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"}`,
												children: [
													sk.name,
													" (",
													sk.ability.toUpperCase(),
													")"
												]
											}, sk.id);
										})
									})]
								}),
								choiceKinds.has("spells") && (focusedChoiceSection === "all" || focusedChoiceSection === "spells") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold text-sm text-slate-900 dark:text-slate-100",
												children: "Add New Spells or Swap Existing Spells"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-tabular text-xs text-slate-500",
												children: [spellsToAdd.length, " Added"]
											})]
										}),
										character.spells.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-medium text-slate-600 dark:text-slate-400",
												children: "Optional Spell Swap — Replace an existing spell:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												"aria-label": "Swap Existing Spell",
												value: spellToRemoveName,
												onChange: (e) => setSpellToRemoveName(e.target.value),
												className: "mt-1.5 w-full px-3 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: "Keep all existing spells"
												}), character.spells.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: sp.name,
													children: [
														"Replace: ",
														sp.name,
														" (",
														sp.baseLevel === 0 ? "Cantrip" : `Lvl ${sp.baseLevel}`,
														")"
													]
												}, sp.id))]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "search",
												"aria-label": "Search level-up spells",
												value: spellSearch,
												onChange: (e) => setSpellSearch(e.target.value),
												placeholder: `Search ${availableNewSpells.length} official spells by name, school, or book...`,
												className: "w-full pl-8 pr-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1",
											children: filteredNewSpells.map((sp) => {
												const active = spellsToAdd.includes(sp.name);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => toggleSpellToAdd(sp.name),
													className: `text-left rounded-lg border p-3 transition-colors ${active ? "border-[#D99A32] bg-sky-50/60 dark:bg-sky-950/30 ring-1 ring-[#D99A32]" : "border-slate-200 dark:border-slate-800 hover:border-slate-400"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-semibold text-sm",
															children: sp.name
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[11px] text-slate-500 shrink-0",
															children: sp.baseLevel === 0 ? "Cantrip" : `Lvl ${sp.baseLevel}`
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-slate-600 dark:text-slate-400 mt-1",
														children: sp.description
													})]
												}, `${sp.system}-${sp.name}`);
											})
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 px-4 sm:px-5 py-3 pb-safe flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0",
							children: [focusedChoiceSection !== "all" && preview.choiceFeatures.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setFocusedChoiceSection("all"),
								className: "text-xs font-semibold text-[#D99A32] hover:underline text-left",
								children: [
									"Show All Level ",
									projectedSheet.level,
									" Choices"
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-slate-500",
								children: "Changes preview live before you confirm Level Up."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowChoicesModal(false),
								className: "w-full sm:w-auto min-h-[44px] sm:min-h-[38px] px-5 py-1.5 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold uppercase tracking-wide",
								children: "Done & Apply to Preview"
							})]
						})
					]
				})
			})
		]
	});
};
// src/components/PrintableCharacterSheetModal.tsx
var ABILITY_ORDER = [
	"str",
	"dex",
	"con",
	"int",
	"wis",
	"cha"
];
var ABILITY_FULL_NAMES$1 = {
	str: "Strength",
	dex: "Dexterity",
	con: "Constitution",
	int: "Intelligence",
	wis: "Wisdom",
	cha: "Charisma"
};
var LAYOUT_TITLES = {
	"5e-2014": "D&D 5e (2014) — Classic 3-Column Sheet",
	"5e-2024": "D&D 5.5e (2024) — Revised Character Sheet",
	pf1e: "Pathfinder 1e — Core Rulebook Sheet",
	pf2e: "Pathfinder 2e — Remaster Character Sheet"
};
var STANDARD_5E_SKILLS = [
	{
		id: "acrobatics",
		name: "Acrobatics",
		ability: "dex"
	},
	{
		id: "animal-handling",
		name: "Animal Handling",
		ability: "wis"
	},
	{
		id: "arcana",
		name: "Arcana",
		ability: "int"
	},
	{
		id: "athletics",
		name: "Athletics",
		ability: "str"
	},
	{
		id: "deception",
		name: "Deception",
		ability: "cha"
	},
	{
		id: "history",
		name: "History",
		ability: "int"
	},
	{
		id: "insight",
		name: "Insight",
		ability: "wis"
	},
	{
		id: "intimidation",
		name: "Intimidation",
		ability: "cha"
	},
	{
		id: "investigation",
		name: "Investigation",
		ability: "int"
	},
	{
		id: "medicine",
		name: "Medicine",
		ability: "wis"
	},
	{
		id: "nature",
		name: "Nature",
		ability: "int"
	},
	{
		id: "perception",
		name: "Perception",
		ability: "wis"
	},
	{
		id: "performance",
		name: "Performance",
		ability: "cha"
	},
	{
		id: "persuasion",
		name: "Persuasion",
		ability: "cha"
	},
	{
		id: "religion",
		name: "Religion",
		ability: "int"
	},
	{
		id: "sleight-of-hand",
		name: "Sleight of Hand",
		ability: "dex"
	},
	{
		id: "stealth",
		name: "Stealth",
		ability: "dex"
	},
	{
		id: "survival",
		name: "Survival",
		ability: "wis"
	}
];
var STANDARD_PF1E_SKILLS = [
	{
		id: "acrobatics",
		name: "Acrobatics",
		ability: "dex"
	},
	{
		id: "appraise",
		name: "Appraise",
		ability: "int"
	},
	{
		id: "bluff",
		name: "Bluff",
		ability: "cha"
	},
	{
		id: "climb",
		name: "Climb",
		ability: "str"
	},
	{
		id: "craft",
		name: "Craft",
		ability: "int"
	},
	{
		id: "diplomacy",
		name: "Diplomacy",
		ability: "cha"
	},
	{
		id: "disable-device",
		name: "Disable Device",
		ability: "dex",
		trainedOnly: true
	},
	{
		id: "disguise",
		name: "Disguise",
		ability: "cha"
	},
	{
		id: "escape-artist",
		name: "Escape Artist",
		ability: "dex"
	},
	{
		id: "fly",
		name: "Fly",
		ability: "dex"
	},
	{
		id: "handle-animal",
		name: "Handle Animal",
		ability: "cha",
		trainedOnly: true
	},
	{
		id: "heal",
		name: "Heal",
		ability: "wis"
	},
	{
		id: "intimidate",
		name: "Intimidate",
		ability: "cha"
	},
	{
		id: "knowledge-arcana",
		name: "Knowledge (Arcana)",
		ability: "int",
		trainedOnly: true
	},
	{
		id: "knowledge-dungeoneering",
		name: "Knowledge (Dungeoneering)",
		ability: "int",
		trainedOnly: true
	},
	{
		id: "knowledge-engineering",
		name: "Knowledge (Engineering)",
		ability: "int",
		trainedOnly: true
	},
	{
		id: "knowledge-geography",
		name: "Knowledge (Geography)",
		ability: "int",
		trainedOnly: true
	},
	{
		id: "knowledge-history",
		name: "Knowledge (History)",
		ability: "int",
		trainedOnly: true
	},
	{
		id: "knowledge-local",
		name: "Knowledge (Local)",
		ability: "int",
		trainedOnly: true
	},
	{
		id: "knowledge-nature",
		name: "Knowledge (Nature)",
		ability: "int",
		trainedOnly: true
	},
	{
		id: "knowledge-nobility",
		name: "Knowledge (Nobility)",
		ability: "int",
		trainedOnly: true
	},
	{
		id: "knowledge-planes",
		name: "Knowledge (Planes)",
		ability: "int",
		trainedOnly: true
	},
	{
		id: "knowledge-religion",
		name: "Knowledge (Religion)",
		ability: "int",
		trainedOnly: true
	},
	{
		id: "linguistics",
		name: "Linguistics",
		ability: "int",
		trainedOnly: true
	},
	{
		id: "perception",
		name: "Perception",
		ability: "wis"
	},
	{
		id: "perform",
		name: "Perform",
		ability: "cha"
	},
	{
		id: "profession",
		name: "Profession",
		ability: "wis",
		trainedOnly: true
	},
	{
		id: "ride",
		name: "Ride",
		ability: "dex"
	},
	{
		id: "sense-motive",
		name: "Sense Motive",
		ability: "wis"
	},
	{
		id: "sleight-of-hand",
		name: "Sleight of Hand",
		ability: "dex",
		trainedOnly: true
	},
	{
		id: "spellcraft",
		name: "Spellcraft",
		ability: "int",
		trainedOnly: true
	},
	{
		id: "stealth",
		name: "Stealth",
		ability: "dex"
	},
	{
		id: "survival",
		name: "Survival",
		ability: "wis"
	},
	{
		id: "swim",
		name: "Swim",
		ability: "str"
	},
	{
		id: "use-magic-device",
		name: "Use Magic Device",
		ability: "cha",
		trainedOnly: true
	}
];
var STANDARD_PF2E_SKILLS = [
	{
		id: "acrobatics",
		name: "Acrobatics",
		ability: "dex"
	},
	{
		id: "arcana",
		name: "Arcana",
		ability: "int"
	},
	{
		id: "athletics",
		name: "Athletics",
		ability: "str"
	},
	{
		id: "crafting",
		name: "Crafting",
		ability: "int"
	},
	{
		id: "deception",
		name: "Deception",
		ability: "cha"
	},
	{
		id: "diplomacy",
		name: "Diplomacy",
		ability: "cha"
	},
	{
		id: "intimidation",
		name: "Intimidation",
		ability: "cha"
	},
	{
		id: "lore",
		name: "Lore (Background)",
		ability: "int"
	},
	{
		id: "medicine",
		name: "Medicine",
		ability: "wis"
	},
	{
		id: "nature",
		name: "Nature",
		ability: "wis"
	},
	{
		id: "occultism",
		name: "Occultism",
		ability: "int"
	},
	{
		id: "performance",
		name: "Performance",
		ability: "cha"
	},
	{
		id: "religion",
		name: "Religion",
		ability: "wis"
	},
	{
		id: "society",
		name: "Society",
		ability: "int"
	},
	{
		id: "stealth",
		name: "Stealth",
		ability: "dex"
	},
	{
		id: "survival",
		name: "Survival",
		ability: "wis"
	},
	{
		id: "thievery",
		name: "Thievery",
		ability: "dex"
	}
];
function getHitDiceLabel(char) {
	if (char.classLevels && char.classLevels.length > 0) return char.classLevels.map((cl) => `${cl.level}d${cl.hitDie}`).join(" + ");
	const match = ALL_CLASS_OPTIONS.find((c) => c.system === char.system && char.className.toLowerCase().includes(c.name.replace(/\s*\(.+\)/, "").toLowerCase()));
	return `${char.level}d${match?.hitDie ?? 8}`;
}
function resolveFullSkillList(char, standardList) {
	const byId = /* @__PURE__ */ new Map();
	for (const s of char.skills) {
		byId.set(s.id.toLowerCase(), s);
		byId.set(s.name.toLowerCase(), s);
	}
	const merged = standardList.map((std) => {
		const existing = byId.get(std.id.toLowerCase()) ?? byId.get(std.name.toLowerCase());
		if (existing) return existing;
		return {
			id: std.id,
			name: std.name,
			ability: std.ability,
			rank: "untrained",
			pf1Ranks: 0,
			isClassSkill: false
		};
	});
	const seenIds = new Set(merged.map((m) => m.id.toLowerCase()));
	const seenNames = new Set(merged.map((m) => m.name.toLowerCase()));
	for (const s of char.skills) if (!seenIds.has(s.id.toLowerCase()) && !seenNames.has(s.name.toLowerCase()) && s.id !== "perception") merged.push(s);
	return merged;
}
function getSaveBonusByKey(char, keyOrName, fallbackAbility) {
	const found = char.saves.find((s) => s.id.toLowerCase() === keyOrName.toLowerCase() || s.ability === fallbackAbility && keyOrName.length === 3 || s.name.toLowerCase().includes(keyOrName.toLowerCase()));
	if (found) return {
		bonus: calculateSaveBonus(char, found),
		rank: found.rank,
		baseSave: found.baseSave ?? 0
	};
	return {
		bonus: getAbilityMod(char.abilities[fallbackAbility]),
		rank: "untrained",
		baseSave: 0
	};
}
function TemlBoxes({ rank }) {
	const order = [
		{
			key: "trained",
			letter: "T"
		},
		{
			key: "expert",
			letter: "E"
		},
		{
			key: "master",
			letter: "M"
		},
		{
			key: "legendary",
			letter: "L"
		}
	];
	const activeIdx = {
		untrained: -1,
		trained: 0,
		expert: 1,
		master: 2,
		legendary: 3
	}[rank];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center gap-[2px]",
		children: order.map((item, idx) => {
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `inline-flex items-center justify-center w-3.5 h-3.5 text-[8px] font-bold leading-none border border-slate-800 ${idx <= activeIdx ? "bg-slate-900 text-white" : "bg-white text-slate-400"}`,
				children: item.letter
			}, item.letter);
		})
	});
}
var Dnd5e2014PrintSheet = ({ char, includePage2, blankPlayFields }) => {
	const ac = calculateArmorClass(char);
	const pb = get5eProficiencyBonus(char.level);
	const spellStats = calculateSpellcastingStats(char);
	const fullSkills = resolveFullSkillList(char, STANDARD_5E_SKILLS);
	const perceptionSkill = fullSkills.find((s) => s.id === "perception");
	const passivePerception = 10 + (perceptionSkill ? calculateSkillBonus(char, perceptionSkill) : getAbilityMod(char.abilities.wis));
	const hitDice = getHitDiceLabel(char);
	const spellsByLevel = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (let i = 0; i <= 9; i++) map.set(i, []);
		for (const sp of char.spells) {
			const bucket = map.get(Math.min(9, Math.max(0, sp.baseLevel))) ?? [];
			bucket.push(sp);
			map.set(sp.baseLevel, bucket);
		}
		return map;
	}, [char.spells]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "print-sheet-page bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[10px] leading-tight",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-12 gap-2 border-b-2 border-slate-900 pb-2.5 mb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-span-5 flex flex-col justify-between border-2 border-slate-900 rounded-md px-3 py-2 bg-slate-50/60",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-lg font-bold tracking-tight text-slate-950 truncate",
						children: char.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[8px] font-semibold uppercase tracking-wider text-slate-600 border-t border-slate-400 pt-0.5 mt-1",
						children: "Character Name"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-span-7 grid grid-cols-3 gap-x-2.5 gap-y-1.5 border border-slate-700 rounded-md px-2.5 py-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "font-semibold text-[10px] truncate",
							children: [
								char.className,
								" ",
								char.subclassName ? `(${char.subclassName})` : "",
								" · Lvl ",
								char.level
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[7.5px] uppercase tracking-wider text-slate-500 border-t border-slate-300",
							children: "Class & Level"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-semibold text-[10px] truncate",
							children: char.biographical?.background || "—"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[7.5px] uppercase tracking-wider text-slate-500 border-t border-slate-300",
							children: "Background"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-semibold text-[10px] truncate",
							children: blankPlayFields ? "\xA0" : "Player"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[7.5px] uppercase tracking-wider text-slate-500 border-t border-slate-300",
							children: "Player Name"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-semibold text-[10px] truncate",
							children: char.ancestry
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[7.5px] uppercase tracking-wider text-slate-500 border-t border-slate-300",
							children: "Race"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-semibold text-[10px] truncate",
							children: char.biographical?.alignment || "—"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[7.5px] uppercase tracking-wider text-slate-500 border-t border-slate-300",
							children: "Alignment"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-mono-tabular font-semibold text-[10px]",
							children: char.builderConfig?.preferences.advancement === "milestone" ? "Milestone" : blankPlayFields ? "\xA0" : "—"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[7.5px] uppercase tracking-wider text-slate-500 border-t border-slate-300",
							children: "Experience Points"
						})] })
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-12 gap-2.5 items-start",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-span-4 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-12 gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-span-4 space-y-1.5",
									children: ABILITY_ORDER.map((key) => {
										const score = char.abilities[key];
										const mod = getAbilityMod(score);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border-2 border-slate-800 rounded-md p-1 text-center bg-slate-50/70",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[7.5px] font-bold uppercase tracking-wider text-slate-700",
													children: SYSTEM_ABILITY_LABELS[key]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-mono-tabular text-base font-bold text-slate-950 my-0.5",
													children: formatSigned(mod)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mx-auto w-8 border border-slate-700 rounded-full bg-white text-[9px] font-mono-tabular font-semibold py-0.5",
													children: score
												})
											]
										}, key);
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "col-span-8 space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 border border-slate-800 rounded px-1.5 py-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-4 h-4 border border-slate-800 rounded-xs inline-block shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[8px] font-bold uppercase tracking-wider",
												children: "Inspiration"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 border border-slate-800 rounded px-1.5 py-1 bg-slate-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-tabular text-xs font-bold w-6 text-center",
												children: formatSigned(pb)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[8px] font-bold uppercase tracking-wider",
												children: "Proficiency Bonus"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border border-slate-800 rounded p-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "space-y-0.5",
												children: ABILITY_ORDER.map((ab) => {
													const sv = getSaveBonusByKey(char, ab, ab);
													const isProf = sv.rank !== "untrained";
													return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex items-center justify-between text-[9px]",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[8px]",
																	children: isProf ? "●" : "○"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-mono-tabular font-semibold w-5 text-right border-b border-slate-400",
																	children: formatSigned(sv.bonus)
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ABILITY_FULL_NAMES$1[ab] })
															]
														})
													}, ab);
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 mt-1 pt-0.5 border-t border-slate-300",
												children: "Saving Throws"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border border-slate-800 rounded p-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "space-y-[2px]",
												children: fullSkills.slice(0, 18).map((skill) => {
													const bonus = calculateSkillBonus(char, skill);
													const marker = skill.rank === "expert" ? "◎" : skill.rank !== "untrained" ? "●" : "○";
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1 text-[8.5px]",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-[7.5px] w-2.5",
																children: marker
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-tabular font-semibold w-5 text-right border-b border-slate-300",
																children: formatSigned(bonus)
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "truncate flex-1",
																children: skill.name
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-[7px] text-slate-500",
																children: [
																	"(",
																	SYSTEM_ABILITY_LABELS[skill.ability],
																	")"
																]
															})
														]
													}, skill.id);
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 mt-1 pt-0.5 border-t border-slate-300",
												children: "Skills (● Prof · ◎ Exp)"
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 border-2 border-slate-800 rounded px-2 py-1 bg-slate-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono-tabular text-sm font-bold w-6 text-center",
									children: passivePerception
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] font-bold uppercase tracking-wider",
									children: "Passive Wisdom (Perception)"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-800 rounded p-1.5 min-h-[78px] flex flex-col justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1 text-[8.5px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold",
												children: "Armor:"
											}),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "capitalize",
												children: char.armor.category
											}),
											char.armor.shieldBonus > 0 ? ", Shields" : ""
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold",
												children: "Languages:"
											}),
											" ",
											char.languages?.length ? char.languages.join(", ") : "Common"
										] }),
										char.feats && char.feats.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold",
												children: "Feats:"
											}),
											" ",
											char.feats.join(", ")
										] })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 mt-1 pt-0.5 border-t border-slate-300",
									children: "Other Proficiencies & Languages"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-span-4 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border-2 border-slate-900 rounded-b-xl rounded-t-sm p-1.5 text-center bg-slate-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-mono-tabular text-lg font-bold",
											children: ac.standard
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[7px] font-bold uppercase tracking-wider text-slate-600",
											children: "Armor Class"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border-2 border-slate-800 rounded p-1.5 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-mono-tabular text-lg font-bold",
											children: formatSigned(getAbilityMod(char.abilities.dex))
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[7px] font-bold uppercase tracking-wider text-slate-600",
											children: "Initiative"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border-2 border-slate-800 rounded p-1.5 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono-tabular text-lg font-bold",
											children: [char.speed, " ft"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[7px] font-bold uppercase tracking-wider text-slate-600",
											children: "Speed"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-2 border-slate-800 rounded p-2 space-y-1.5 bg-slate-50/40",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[8.5px] border-b border-slate-300 pb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-600 font-semibold",
											children: "Hit Point Maximum"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular font-bold text-xs",
											children: char.hp.max
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-10 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular text-xl font-bold text-slate-900",
											children: blankPlayFields ? "" : char.hp.current
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 border-t border-slate-300 pt-0.5",
										children: "Current Hit Points"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-800 rounded p-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-5 flex items-center justify-center font-mono-tabular text-xs font-semibold",
									children: blankPlayFields ? "" : char.hp.temp > 0 ? `+${char.hp.temp}` : "—"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 border-t border-slate-300 pt-0.5",
									children: "Temporary Hit Points"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-800 rounded p-1.5 text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[8px] text-slate-500",
											children: ["Total: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-tabular font-bold text-slate-900",
												children: hitDice
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[7px] font-bold uppercase tracking-wider text-slate-600 border-t border-slate-300 pt-0.5",
											children: "Hit Dice"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-800 rounded p-1.5 flex flex-col justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1 text-[8px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Successes" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "tracking-widest",
												children: "○○○"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Failures" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "tracking-widest",
												children: "○○○"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-center text-[7px] font-bold uppercase tracking-wider text-slate-600 border-t border-slate-300 pt-0.5 mt-1",
										children: "Death Saves"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-800 rounded p-1.5 min-h-[155px] flex flex-col justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-[8.5px] border-collapse",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-b border-slate-400 text-[7px] uppercase text-slate-600",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left pb-0.5",
												children: "Name"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-center pb-0.5 w-12",
												children: "Atk Bonus"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left pb-0.5",
												children: "Damage / Type"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
										className: "divide-y divide-slate-200",
										children: [char.weapons.map((w) => {
											const calc = calculateWeaponAttack(char, w);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-1 font-semibold pr-1",
													children: w.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-1 text-center font-mono-tabular font-bold",
													children: formatSigned(calc.iterativeBonuses[0] ?? 0)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-1 font-mono-tabular",
													children: calc.damageFormula
												})
											] }, w.id);
										}), Array.from({ length: Math.max(0, 3 - char.weapons.length) }).map((_, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2",
												children: "\xA0"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2",
												children: "\xA0"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2",
												children: "\xA0"
											})
										] }, `blank-${idx}`))]
									})]
								}), char.spells.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 pt-1.5 border-t border-slate-300 text-[8px] text-slate-700",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold",
											children: [
												"Spellcasting (",
												SYSTEM_ABILITY_LABELS[char.castingAbility],
												"):"
											]
										}),
										" ",
										"Save DC ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular font-bold",
											children: spellStats.spellSaveDc
										}),
										" · Spell Attack",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular font-bold",
											children: formatSigned(spellStats.spellAttackBonus)
										})
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 mt-1 pt-0.5 border-t border-slate-300",
									children: "Attacks & Spellcasting"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-800 rounded p-1.5 min-h-[145px] flex flex-col justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-12 gap-1.5 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "col-span-3 space-y-1",
										children: [
											"CP",
											"SP",
											"EP",
											"GP",
											"PP"
										].map((coin) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border border-slate-500 rounded px-1 py-0.5 flex items-center justify-between text-[7.5px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-slate-500",
												children: coin
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-tabular font-bold",
												children: coin === "GP" && typeof char.goldPieces === "number" ? char.goldPieces : ""
											})]
										}, coin))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "col-span-9 text-[8.5px] space-y-0.5 pl-1",
										children: char.inventory && char.inventory.length > 0 ? char.inventory.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "truncate",
											children: [
												"• ",
												item.name,
												item.quantity > 1 ? ` (×${item.quantity})` : ""
											]
										}, item.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-slate-500",
											children: "• Starting class & background gear"
										})
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 mt-1 pt-0.5 border-t border-slate-300",
									children: "Equipment"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-span-4 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "border border-slate-800 rounded p-1.5 space-y-1.5 bg-slate-50/40",
							children: [
								{
									label: "Personality Traits",
									val: char.notes ? char.notes.slice(0, 95) : ""
								},
								{
									label: "Ideals",
									val: char.biographical?.alignment ? `Alignment: ${char.biographical.alignment}` : ""
								},
								{
									label: "Bonds",
									val: char.biographical?.homeland ? `Homeland: ${char.biographical.homeland}` : ""
								},
								{
									label: "Flaws",
									val: ""
								}
							].map((box) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-500 rounded bg-white p-1.5 min-h-[38px] flex flex-col justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[8.5px] text-slate-800",
									children: box.val || "\xA0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center text-[6.5px] font-bold uppercase tracking-wider text-slate-500 border-t border-slate-200 pt-0.5",
									children: box.label
								})]
							}, box.label))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border border-slate-800 rounded p-2 min-h-[355px] flex flex-col justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-1.5",
								children: char.features.slice(0, 11).map((feat, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[8.5px] border-b border-slate-200 pb-1 last:border-b-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-bold text-slate-900",
										children: [
											feat.name,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-normal text-slate-500 text-[7.5px]",
												children: [
													"(",
													feat.source,
													")"
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-slate-700",
										children: feat.summary
									})]
								}, idx))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 mt-1 pt-0.5 border-t border-slate-300",
								children: "Features & Traits"
							})]
						})]
					})
				]
			})]
		}), includePage2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "print-sheet-page print-page-break bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[10px] leading-tight",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-12 gap-2 border-b-2 border-slate-900 pb-2.5 mb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-span-5 border-2 border-slate-900 rounded-md px-3 py-2 bg-slate-50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-base font-bold",
						children: char.className
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[7.5px] font-semibold uppercase tracking-wider text-slate-600 border-t border-slate-400 pt-0.5 mt-0.5",
						children: "Spellcasting Class"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-span-7 grid grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-2 border-slate-800 rounded px-2 py-1.5 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono-tabular text-sm font-bold",
								children: SYSTEM_ABILITY_LABELS[char.castingAbility]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[7px] font-bold uppercase text-slate-500",
								children: "Spellcasting Ability"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-2 border-slate-800 rounded px-2 py-1.5 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono-tabular text-sm font-bold",
								children: spellStats.spellSaveDc
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[7px] font-bold uppercase text-slate-500",
								children: "Spell Save DC"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-2 border-slate-800 rounded px-2 py-1.5 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono-tabular text-sm font-bold",
								children: formatSigned(spellStats.spellAttackBonus)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[7px] font-bold uppercase text-slate-500",
								children: "Spell Attack Bonus"
							})]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-2.5",
				children: [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9
				].map((lvl) => {
					const slot = char.spellSlots.find((s) => s.level === lvl);
					const list = spellsByLevel.get(lvl) ?? [];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border border-slate-800 rounded p-1.5 print-avoid-break",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-slate-800 pb-1 mb-1 bg-slate-100 -mx-1.5 -mt-1.5 px-1.5 pt-1 rounded-t",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-[9px] uppercase",
								children: lvl === 0 ? "0 · Cantrips" : `Level ${lvl}`
							}), lvl > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono-tabular text-[8px] text-slate-700",
								children: [
									"Slots: ",
									slot?.max ?? 0,
									" · Used:",
									" ",
									blankPlayFields ? "___" : slot?.used ?? 0
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1 min-h-[78px]",
							children: [list.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[8.5px] border-b border-slate-200 pb-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "truncate font-medium",
									children: [lvl > 0 ? "● " : "", sp.name]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[7.5px] text-slate-500 font-mono-tabular shrink-0 ml-1",
									children: sp.castingTime
								})]
							}, sp.id)), Array.from({ length: Math.max(0, 4 - list.length) }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "border-b border-slate-200 h-3.5 text-[8px] text-slate-300",
								children: lvl > 0 ? "○" : "\xA0"
							}, i))]
						})]
					}, lvl);
				})
			})]
		})]
	});
};
var Dnd5e2024PrintSheet = ({ char, includePage2, blankPlayFields }) => {
	const ac = calculateArmorClass(char);
	const pb = get5eProficiencyBonus(char.level);
	const spellStats = calculateSpellcastingStats(char);
	const fullSkills = resolveFullSkillList(char, STANDARD_5E_SKILLS);
	const perceptionSkill = fullSkills.find((s) => s.id === "perception");
	const passivePerception = 10 + (perceptionSkill ? calculateSkillBonus(char, perceptionSkill) : getAbilityMod(char.abilities.wis));
	const hitDice = getHitDiceLabel(char);
	const skillsByAbility = (0, import_react.useMemo)(() => {
		const grouped = {
			str: [],
			dex: [],
			con: [],
			int: [],
			wis: [],
			cha: []
		};
		for (const sk of fullSkills) grouped[sk.ability].push(sk);
		return grouped;
	}, [fullSkills]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "print-sheet-page bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[10px] leading-tight",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-12 gap-2.5 border-b-2 border-slate-900 pb-2.5 mb-3 items-stretch",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-span-9 grid grid-cols-12 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-12 flex items-baseline justify-between border-b border-slate-800 pb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-xl font-bold tracking-tight text-slate-950",
									children: char.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[8px] font-bold uppercase tracking-widest text-slate-500",
									children: "D&D 5.5e (2024) Character Sheet"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-semibold truncate",
									children: char.biographical?.background || "—"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[7px] uppercase tracking-wider text-slate-500 border-t border-slate-300",
									children: "Background"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-semibold truncate",
									children: char.className
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[7px] uppercase tracking-wider text-slate-500 border-t border-slate-300",
									children: "Class"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-semibold truncate",
									children: char.ancestry
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[7px] uppercase tracking-wider text-slate-500 border-t border-slate-300",
									children: "Species"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-semibold truncate",
									children: char.subclassName || "—"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[7px] uppercase tracking-wider text-slate-500 border-t border-slate-300",
									children: "Subclass"
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-span-3 grid grid-cols-2 gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-2 border-slate-900 rounded-lg p-1.5 text-center bg-slate-900 text-white flex flex-col justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[7px] uppercase tracking-widest opacity-80",
								children: "Level"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono-tabular text-xl font-bold",
								children: char.level
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-2 border-slate-800 rounded-lg p-1.5 text-center flex flex-col justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[7px] uppercase tracking-wider text-slate-500",
								children: "XP"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono-tabular text-xs font-bold mt-0.5",
								children: char.builderConfig?.preferences.advancement === "milestone" ? "Milestone" : "—"
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-12 gap-2 mb-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-2 border-2 border-slate-900 rounded-lg p-1.5 text-center bg-slate-50",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[7px] font-bold uppercase text-slate-600",
									children: "Armor Class"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono-tabular text-xl font-bold",
									children: ac.standard
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[7px] text-slate-500",
									children: ["Shield ", char.armor.shieldBonus > 0 ? "● Yes" : "○ No"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-4 border-2 border-slate-800 rounded-lg p-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[7px] font-bold uppercase text-slate-600 mb-1",
								children: "Hit Points"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-1 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border border-slate-300 rounded py-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-mono-tabular text-sm font-bold",
											children: blankPlayFields ? "\xA0" : char.hp.current
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[6.5px] uppercase text-slate-500",
											children: "Current"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border border-slate-300 rounded py-1 bg-slate-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-mono-tabular text-sm font-bold",
											children: char.hp.max
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[6.5px] uppercase text-slate-500",
											children: "Max"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border border-slate-300 rounded py-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-mono-tabular text-sm font-bold",
											children: blankPlayFields ? "\xA0" : char.hp.temp || "—"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[6.5px] uppercase text-slate-500",
											children: "Temp"
										})]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-2 border border-slate-800 rounded-lg p-1.5 text-center flex flex-col justify-between",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[7px] font-bold uppercase text-slate-600",
									children: "Hit Dice"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono-tabular text-xs font-bold",
									children: hitDice
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[6.5px] text-slate-500",
									children: "Spent: ___"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-2 border border-slate-800 rounded-lg p-1.5 flex flex-col justify-between",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[7px] font-bold uppercase text-slate-600 text-center",
									children: "Death Saves"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[7.5px] flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pass" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tracking-widest",
										children: "○○○"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[7.5px] flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fail" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tracking-widest",
										children: "○○○"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-2 border-2 border-slate-800 rounded-lg p-1.5 text-center flex flex-col justify-center bg-slate-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[7px] font-bold uppercase text-slate-600",
								children: "Heroic Inspiration"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-lg leading-none mt-1",
								children: char.heroPoints > 0 && !blankPlayFields ? "●" : "○"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-5 gap-2 mb-3",
					children: [
						{
							label: "Proficiency Bonus",
							value: formatSigned(pb)
						},
						{
							label: "Initiative",
							value: formatSigned(getAbilityMod(char.abilities.dex))
						},
						{
							label: "Speed",
							value: `${char.speed} ft`
						},
						{
							label: "Size",
							value: char.biographical?.size || "Medium"
						},
						{
							label: "Passive Perception",
							value: String(passivePerception)
						}
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border border-slate-700 rounded px-2 py-1 flex items-center justify-between bg-slate-50/50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[7px] font-bold uppercase text-slate-600",
							children: item.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono-tabular text-xs font-bold",
							children: item.value
						})]
					}, item.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-12 gap-2.5 items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-span-5 grid grid-cols-2 gap-1.5",
						children: [ABILITY_ORDER.map((ab) => {
							const score = char.abilities[ab];
							const mod = getAbilityMod(score);
							const sv = getSaveBonusByKey(char, ab, ab);
							const abSkills = skillsByAbility[ab];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-800 rounded-md p-1.5 bg-white",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between border-b border-slate-800 pb-1 mb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[8px] font-bold uppercase tracking-wider",
											children: ABILITY_FULL_NAMES$1[ab]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular text-[8px] text-slate-500",
											children: ["Score ", score]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between mb-1 bg-slate-100 rounded px-1.5 py-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[7.5px] font-semibold uppercase text-slate-600",
											children: "Modifier"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular text-sm font-bold",
											children: formatSigned(mod)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[8.5px] border-b border-slate-300 pb-0.5 mb-0.5 font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [sv.rank !== "untrained" ? "●" : "○", " Saving Throw"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular",
											children: formatSigned(sv.bonus)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-[2px]",
										children: [abSkills.map((sk) => {
											const bonus = calculateSkillBonus(char, sk);
											const mark = sk.rank === "expert" ? "◎" : sk.rank !== "untrained" ? "●" : "○";
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-[8px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "truncate pr-1",
													children: [
														mark,
														" ",
														sk.name
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-tabular font-semibold",
													children: formatSigned(bonus)
												})]
											}, sk.id);
										}), abSkills.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[7.5px] italic text-slate-400",
											children: "No associated skills"
										})]
									})
								]
							}, ab);
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-2 border border-slate-800 rounded-md p-2 space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[7.5px] font-bold uppercase tracking-wider text-slate-700 border-b border-slate-300 pb-0.5",
									children: "Equipment Training & Proficiencies"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2.5 text-[8px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold",
											children: "Armor Training:"
										}),
										[
											"light",
											"medium",
											"heavy"
										].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "capitalize",
											children: [
												char.armor.category === cat ? "■" : "□",
												" ",
												cat
											]
										}, cat)),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [char.armor.shieldBonus > 0 ? "■" : "□", " Shields"] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[8px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold",
											children: "Languages:"
										}),
										" ",
										char.languages?.length ? char.languages.join(", ") : "Common"
									]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-span-7 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-800 rounded-md p-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[8px] font-bold uppercase tracking-wider text-slate-700 border-b border-slate-400 pb-0.5 mb-1",
									children: "Weapons & Damage Cantrips"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-[8.5px] border-collapse",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "text-[7px] uppercase text-slate-500 border-b border-slate-300",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left py-0.5",
												children: "Name"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-center py-0.5 w-14",
												children: "Atk / DC"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left py-0.5",
												children: "Damage & Type"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left py-0.5",
												children: "Mastery / Notes"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
										className: "divide-y divide-slate-200",
										children: [char.weapons.map((w) => {
											const calc = calculateWeaponAttack(char, w);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-1 font-semibold pr-1",
													children: w.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-1 text-center font-mono-tabular font-bold",
													children: formatSigned(calc.iterativeBonuses[0] ?? 0)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-1 font-mono-tabular",
													children: calc.damageFormula
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-1 font-medium text-slate-700",
													children: w.mastery ? `Mastery: ${w.mastery}` : calc.masteryOrTrait
												})
											] }, w.id);
										}), char.spells.filter((s) => s.baseLevel === 0).slice(0, 2).map((cantrip) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-1 font-semibold pr-1",
												children: cantrip.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-1 text-center font-mono-tabular font-bold",
												children: cantrip.saveType === "Attack" ? formatSigned(spellStats.spellAttackBonus) : `DC ${spellStats.spellSaveDc}`
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-1 font-mono-tabular",
												children: [
													cantrip.damageDice ?? "Effect",
													" ",
													cantrip.damageType ?? ""
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-1 text-slate-600",
												children: ["Cantrip · ", cantrip.range]
											})
										] }, cantrip.id))]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-800 rounded-md p-2 min-h-[210px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[8px] font-bold uppercase tracking-wider text-slate-700 border-b border-slate-400 pb-0.5 mb-1",
									children: "Class & Subclass Features"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1",
									children: char.features.slice(0, 9).map((f, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[8.5px] border-b border-slate-200 pb-1 last:border-b-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold",
												children: f.name
											}),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[7.5px] text-slate-500",
												children: [
													"(",
													f.source,
													"):"
												]
											}),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-700",
												children: f.summary
											})
										]
									}, idx))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-800 rounded-md p-2 min-h-[95px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[8px] font-bold uppercase tracking-wider text-slate-700 border-b border-slate-300 pb-0.5 mb-1",
										children: [
											"Species Traits (",
											char.ancestry,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[8px] text-slate-700 space-y-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												"• Speed: ",
												char.speed,
												" ft · Size: ",
												char.biographical?.size || "Medium"
											] }),
											char.biographical?.alignment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["• Alignment: ", char.biographical.alignment] }),
											char.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "pt-0.5",
												children: char.notes.slice(0, 110)
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-800 rounded-md p-2 min-h-[95px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[8px] font-bold uppercase tracking-wider text-slate-700 border-b border-slate-300 pb-0.5 mb-1",
										children: "Origin & General Feats"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[8px] text-slate-700 space-y-1",
										children: [char.biographical?.originFeat && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold",
												children: "Origin Feat:"
											}),
											" ",
											char.biographical.originFeat
										] }), char.feats && char.feats.length > 0 ? char.feats.map((ft) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["• ", ft] }, ft)) : !char.biographical?.originFeat ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-slate-400 italic",
											children: "No additional feats"
										}) : null]
									})]
								})]
							})
						]
					})]
				})
			]
		}), includePage2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "print-sheet-page print-page-break bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[10px] leading-tight space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b-2 border-slate-900 pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-base font-bold",
						children: char.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[8px] uppercase tracking-wider text-slate-500",
						children: "2024 Spellcasting & Equipment Sheet"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 font-mono-tabular",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-800 rounded px-2.5 py-1 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[7px] uppercase text-slate-500",
									children: "Ability"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold",
									children: SYSTEM_ABILITY_LABELS[char.castingAbility]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-800 rounded px-2.5 py-1 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[7px] uppercase text-slate-500",
									children: "Spell Save DC"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold",
									children: spellStats.spellSaveDc
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-800 rounded px-2.5 py-1 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[7px] uppercase text-slate-500",
									children: "Spell Attack"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold",
									children: formatSigned(spellStats.spellAttackBonus)
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-9 gap-1",
					children: [
						1,
						2,
						3,
						4,
						5,
						6,
						7,
						8,
						9
					].map((lvl) => {
						const slot = char.spellSlots.find((s) => s.level === lvl);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border border-slate-800 rounded p-1 text-center bg-slate-50",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[7px] font-bold uppercase text-slate-600",
									children: ["Lvl ", lvl]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono-tabular text-xs font-bold",
									children: slot?.max ?? 0
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[6.5px] text-slate-500",
									children: ["Exp: ", blankPlayFields ? "__" : slot?.used ?? 0]
								})
							]
						}, lvl);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border border-slate-800 rounded p-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[8px] font-bold uppercase tracking-wider text-slate-700 border-b border-slate-400 pb-0.5 mb-1",
						children: "Cantrips & Prepared Spells"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-[8.5px] border-collapse",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "text-[7px] uppercase text-slate-500 border-b border-slate-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-center py-0.5 w-8",
									children: "Lvl"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left py-0.5",
									children: "Spell Name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left py-0.5 w-20",
									children: "Casting Time"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left py-0.5 w-16",
									children: "Range"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-center py-0.5 w-10",
									children: "Conc"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left py-0.5",
									children: "Notes / Effect"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
							className: "divide-y divide-slate-200",
							children: [char.spells.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1 text-center font-mono-tabular font-bold",
									children: sp.baseLevel === 0 ? "C" : sp.baseLevel
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1 font-semibold pr-2",
									children: sp.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1",
									children: sp.castingTime
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1",
									children: sp.range
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1 text-center",
									children: sp.concentration ? "●" : "○"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1 text-slate-700",
									children: sp.description
								})
							] }, sp.id)), Array.from({ length: Math.max(0, 6 - char.spells.length) }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2",
									children: "\xA0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2",
									children: "\xA0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2",
									children: "\xA0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2",
									children: "\xA0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2",
									children: "\xA0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2",
									children: "\xA0"
								})
							] }, `sp-blank-${i}`))]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border border-slate-800 rounded p-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-slate-400 pb-1 mb-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[8px] font-bold uppercase tracking-wider text-slate-700",
							children: "Equipment & Treasure"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono-tabular text-[8.5px] font-bold",
							children: [
								"CP: __ · SP: __ · EP: __ · GP: ",
								typeof char.goldPieces === "number" ? char.goldPieces : "__",
								" · PP: __"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-x-4 gap-y-1 text-[8.5px]",
						children: char.inventory && char.inventory.length > 0 ? char.inventory.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between border-b border-slate-200 pb-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [it.name, it.quantity > 1 ? ` ×${it.quantity}` : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono-tabular text-slate-500",
								children: [it.costGp, " gp"]
							})]
						}, it.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-slate-500",
							children: "Starting class & background equipment pack."
						})
					})]
				})
			]
		})]
	});
};
var Pathfinder1ePrintSheet = ({ char, includePage2, blankPlayFields }) => {
	const ac = calculateArmorClass(char);
	const bab = char.bab ?? Math.floor(char.level * .75);
	const strMod = getAbilityMod(char.abilities.str);
	const dexMod = getAbilityMod(char.abilities.dex);
	const cmb = bab + strMod;
	const cmd = 10 + bab + strMod + dexMod;
	const fullSkills = resolveFullSkillList(char, STANDARD_PF1E_SKILLS);
	const spellStats = calculateSpellcastingStats(char);
	const fort = getSaveBonusByKey(char, "fort", "con");
	const ref = getSaveBonusByKey(char, "ref", "dex");
	const will = getSaveBonusByKey(char, "will", "wis");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "print-sheet-page bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[9.5px] leading-tight",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-b-2 border-slate-900 pb-2 mb-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between mb-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-lg font-bold tracking-tight",
						children: "PATHFINDER 1e · CHARACTER SHEET"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-[8px] font-semibold uppercase tracking-wider text-slate-600",
						children: ["Favored Class: ", char.biographical?.favoredClassBonus === "skill" ? "+1 Skill Rank/Lvl" : "+1 HP/Lvl"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-12 gap-x-2 gap-y-1",
					children: [
						{
							label: "Character Name",
							val: char.name,
							span: "col-span-4"
						},
						{
							label: "Alignment",
							val: char.biographical?.alignment || "—",
							span: "col-span-2"
						},
						{
							label: "Player",
							val: blankPlayFields ? "" : "Player",
							span: "col-span-2"
						},
						{
							label: "Character Level",
							val: `${char.className} ${char.level}`,
							span: "col-span-4"
						},
						{
							label: "Deity",
							val: char.biographical?.deity || "—",
							span: "col-span-3"
						},
						{
							label: "Homeland",
							val: char.biographical?.homeland || "—",
							span: "col-span-3"
						},
						{
							label: "Race",
							val: char.ancestry,
							span: "col-span-2"
						},
						{
							label: "Size",
							val: char.biographical?.size || "Medium",
							span: "col-span-1"
						},
						{
							label: "Age",
							val: char.biographical?.age || "—",
							span: "col-span-1"
						},
						{
							label: "Height",
							val: char.biographical?.height || "—",
							span: "col-span-1"
						},
						{
							label: "Weight",
							val: char.biographical?.weight || "—",
							span: "col-span-1"
						}
					].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: f.span,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-semibold truncate border-b border-slate-800 pb-0.5",
							children: f.val || "\xA0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[6.5px] uppercase tracking-wider text-slate-500",
							children: f.label
						})]
					}, f.label))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-12 gap-2.5 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-span-7 space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-12 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "col-span-7",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full border-collapse text-[8.5px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "bg-slate-900 text-white text-[6.5px] uppercase",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-0.5 px-1 text-left",
												children: "Ability"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-0.5 px-1 text-center",
												children: "Score"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-0.5 px-1 text-center",
												children: "Mod"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-0.5 px-1 text-center",
												children: "Temp"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
										className: "divide-y divide-slate-300 border border-slate-800",
										children: ABILITY_ORDER.map((ab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-0.5 px-1 font-bold bg-slate-100",
												children: SYSTEM_ABILITY_LABELS[ab]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-0.5 px-1 text-center font-mono-tabular font-semibold",
												children: char.abilities[ab]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-0.5 px-1 text-center font-mono-tabular font-bold",
												children: formatSigned(getAbilityMod(char.abilities[ab]))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-0.5 px-1 text-center font-mono-tabular text-slate-400",
												children: "___"
											})
										] }, ab))
									})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-5 space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 flex justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HP" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Total: ", char.hp.max] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-1.5 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-mono-tabular text-base font-bold",
											children: blankPlayFields ? "\xA0" : char.hp.current
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[6.5px] uppercase text-slate-500 border-t border-slate-300 mt-0.5",
											children: "Wounds / Current HP"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border border-slate-800 p-1 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[6.5px] font-bold uppercase bg-slate-900 text-white -mx-1 -mt-1 mb-1 py-0.5",
											children: "Initiative"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-mono-tabular text-sm font-bold",
											children: formatSigned(dexMod)
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border border-slate-800 p-1 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[6.5px] font-bold uppercase bg-slate-900 text-white -mx-1 -mt-1 mb-1 py-0.5",
											children: "Speed"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono-tabular text-sm font-bold",
											children: [char.speed, " ft"]
										})]
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border border-slate-900 p-1.5 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-1 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-slate-900 text-white px-2 py-1 font-bold text-[8px] uppercase",
										children: "AC"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "border-2 border-slate-900 px-2 py-0.5 font-mono-tabular text-sm font-bold",
										children: ac.standard
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[8px] font-bold",
										children: "= 10 +"
									}),
									[
										{
											label: "Armor",
											val: Math.max(0, char.armor.baseAc - 10)
										},
										{
											label: "Shield",
											val: char.armor.shieldBonus
										},
										{
											label: "Dex",
											val: char.armor.maxDex !== null ? Math.min(dexMod, char.armor.maxDex) : dexMod
										},
										{
											label: "Size",
											val: 0
										},
										{
											label: "Misc/Item",
											val: char.armor.itemBonus
										}
									].map((part) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1 border border-slate-400 px-1 py-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-mono-tabular font-bold",
											children: part.val
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[6px] uppercase text-slate-500",
											children: part.label
										})]
									}, part.label))
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border border-slate-700 px-2 py-0.5 bg-slate-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[7.5px] font-bold uppercase",
										children: "Touch AC"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular font-bold text-xs",
										children: ac.touch
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border border-slate-700 px-2 py-0.5 bg-slate-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[7.5px] font-bold uppercase",
										children: "Flat-Footed AC"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular font-bold text-xs",
										children: ac.flatFooted
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full border-collapse text-[8.5px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-slate-900 text-white text-[6.5px] uppercase",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-0.5 px-1.5 text-left",
										children: "Saving Throws"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-0.5 px-1 text-center",
										children: "Total"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-0.5 px-1 text-center",
										children: "Base"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-0.5 px-1 text-center",
										children: "Ability"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-0.5 px-1 text-center",
										children: "Magic"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-0.5 px-1 text-center",
										children: "Misc"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-slate-300 border border-slate-900",
								children: [
									{
										name: "Fortitude (CON)",
										data: fort,
										ab: getAbilityMod(char.abilities.con)
									},
									{
										name: "Reflex (DEX)",
										data: ref,
										ab: getAbilityMod(char.abilities.dex)
									},
									{
										name: "Will (WIS)",
										data: will,
										ab: getAbilityMod(char.abilities.wis)
									}
								].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-1 px-1.5 font-bold bg-slate-50",
										children: row.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-1 px-1 text-center font-mono-tabular font-bold text-xs",
										children: formatSigned(row.data.bonus)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-1 px-1 text-center font-mono-tabular",
										children: formatSigned(row.data.baseSave)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-1 px-1 text-center font-mono-tabular",
										children: formatSigned(row.ab)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-1 px-1 text-center font-mono-tabular text-slate-400",
										children: "0"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-1 px-1 text-center font-mono-tabular",
										children: formatSigned(row.data.bonus - row.data.baseSave - row.ab)
									})
								] }, row.name))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-900 p-1 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[6.5px] font-bold uppercase bg-slate-900 text-white -mx-1 -mt-1 mb-1 py-0.5",
										children: "Base Attack Bonus"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-sm font-bold",
										children: formatSigned(bab)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-900 p-1 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[6.5px] font-bold uppercase bg-slate-900 text-white -mx-1 -mt-1 mb-1 py-0.5",
										children: "CMB (BAB+STR)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-sm font-bold",
										children: formatSigned(cmb)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-900 p-1 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[6.5px] font-bold uppercase bg-slate-900 text-white -mx-1 -mt-1 mb-1 py-0.5",
										children: "CMD (10+BAB+STR+DEX)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-sm font-bold",
										children: cmd
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-1.5",
							children: char.weapons.map((w) => {
								const calc = calculateWeaponAttack(char, w);
								const iteratives = calc.iterativeBonuses.map(formatSigned).join(" / ");
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-900",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-12 bg-slate-900 text-white text-[6.5px] uppercase font-bold px-1.5 py-0.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "col-span-5",
													children: "Weapon"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "col-span-4 text-center",
													children: "Attack Bonus"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "col-span-3 text-right",
													children: "Critical"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-12 px-1.5 py-1 text-[8.5px] border-b border-slate-300",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "col-span-5 font-bold",
													children: w.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "col-span-4 text-center font-mono-tabular font-bold",
													children: iteratives
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "col-span-3 text-right font-mono-tabular",
													children: [
														w.critRange ?? "20",
														"/×",
														w.critMult ?? 2
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-12 px-1.5 py-0.5 text-[8px] bg-slate-50",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "col-span-4",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-slate-500",
															children: "Type:"
														}),
														" ",
														w.damageType
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "col-span-4",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-slate-500",
															children: "Range:"
														}),
														" ",
														w.isRanged ? "Ranged" : "Melee"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "col-span-4 text-right font-mono-tabular font-semibold",
													children: ["Dmg: ", calc.damageExpression]
												})
											]
										})
									]
								}, w.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border border-slate-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5",
								children: "Feats & Special Abilities"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-1.5 space-y-1 text-[8px]",
								children: [char.feats && char.feats.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-b border-slate-200 pb-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold",
											children: "Feats:"
										}),
										" ",
										char.feats.join(" · ")
									]
								}), char.features.slice(0, 7).map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold",
										children: [f.name, ":"]
									}),
									" ",
									f.summary
								] }, i))]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-span-5 space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full border-collapse text-[8px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-slate-900 text-white text-[6.5px] uppercase",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-0.5 px-1 text-center w-5",
										children: "CS"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-0.5 px-1 text-left",
										children: "Skill Name"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-0.5 px-1 text-center w-8",
										children: "Total"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-0.5 px-1 text-center w-7",
										children: "Ab"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-0.5 px-1 text-center w-7",
										children: "Rnk"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-slate-200 border border-slate-900",
								children: fullSkills.slice(0, 26).map((sk) => {
									const total = calculateSkillBonus(char, sk);
									const abMod = getAbilityMod(char.abilities[sk.ability]);
									const ranks = sk.pf1Ranks ?? (sk.rank !== "untrained" ? char.level : 0);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-[2px] px-1 text-center",
											children: sk.isClassSkill ? "■" : "□"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-[2px] px-1 truncate",
											children: [
												sk.name,
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[6.5px] text-slate-400",
													children: [
														"(",
														SYSTEM_ABILITY_LABELS[sk.ability],
														")"
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-[2px] px-1 text-center font-mono-tabular font-bold bg-slate-50",
											children: formatSigned(total)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-[2px] px-1 text-center font-mono-tabular",
											children: formatSigned(abMod)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-[2px] px-1 text-center font-mono-tabular",
											children: ranks
										})
									] }, sk.id);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border border-slate-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5",
								children: "Languages"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-1.5 text-[8.5px]",
								children: char.languages?.length ? char.languages.join(", ") : "Common"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border border-slate-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Gear & Money" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono-tabular",
									children: typeof char.goldPieces === "number" ? `${char.goldPieces} gp` : "— gp"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-1.5 text-[8px] space-y-0.5",
								children: char.inventory && char.inventory.length > 0 ? char.inventory.slice(0, 8).map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "truncate",
									children: [
										"• ",
										it.name,
										it.quantity > 1 ? ` ×${it.quantity}` : ""
									]
								}, it.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-slate-500",
									children: "Standard class equipment"
								})
							})]
						})
					]
				})]
			})]
		}), includePage2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "print-sheet-page print-page-break bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[9.5px] leading-tight space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b-2 border-slate-900 pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-base font-bold",
						children: char.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[8px] uppercase tracking-wider text-slate-600",
						children: "Pathfinder 1e · Spells & Caster Level Sheet"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 font-mono-tabular text-[8.5px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-900 px-2 py-1 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[6.5px] uppercase text-slate-500",
									children: "Caster Level"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-bold",
									children: ["CL ", char.level]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-900 px-2 py-1 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[6.5px] uppercase text-slate-500",
									children: "Concentration"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold",
									children: formatSigned(char.level + getAbilityMod(char.abilities[char.castingAbility]))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-900 px-2 py-1 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[6.5px] uppercase text-slate-500",
									children: "Base Save DC"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-bold",
									children: ["10 + Lvl + ", getAbilityMod(char.abilities[char.castingAbility])]
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-5 gap-1.5",
					children: [
						0,
						1,
						2,
						3,
						4,
						5,
						6,
						7,
						8,
						9
					].map((lvl) => {
						const slot = char.spellSlots.find((s) => s.level === lvl);
						const dc = 10 + lvl + getAbilityMod(char.abilities[char.castingAbility]);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border border-slate-800 p-1 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-slate-900 text-white text-[6.5px] font-bold uppercase -mx-1 -mt-1 mb-1 py-0.5",
								children: [
									"Level ",
									lvl,
									" · DC ",
									dc
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-mono-tabular text-[8.5px]",
								children: ["Per Day: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: lvl === 0 ? "∞" : slot?.max ?? 0 })]
							})]
						}, lvl);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border border-slate-900",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-slate-900 text-white text-[7.5px] font-bold uppercase px-2 py-1",
						children: [
							"Prepared / Known Spells (Spell Attack ",
							formatSigned(spellStats.spellAttackBonus),
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-[8.5px] border-collapse",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-slate-400 text-[7px] uppercase text-slate-600",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-1 px-1.5 text-center w-8",
									children: "Lvl"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-1 px-1.5 text-left",
									children: "Spell"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-1 px-1.5 text-left w-20",
									children: "School"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-1 px-1.5 text-center w-12",
									children: "DC"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-1 px-1.5 text-left",
									children: "Summary / Scaling"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-slate-200",
							children: char.spells.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1 px-1.5 text-center font-mono-tabular font-bold",
									children: sp.baseLevel
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1 px-1.5 font-semibold",
									children: sp.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1 px-1.5",
									children: sp.school
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1 px-1.5 text-center font-mono-tabular",
									children: 10 + sp.baseLevel + getAbilityMod(char.abilities[char.castingAbility])
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1 px-1.5 text-slate-700",
									children: sp.description
								})
							] }, sp.id))
						})]
					})]
				})
			]
		})]
	});
};
var Pathfinder2ePrintSheet = ({ char, includePage2, blankPlayFields }) => {
	const ac = calculateArmorClass(char);
	const spellStats = calculateSpellcastingStats(char);
	const fullSkills = resolveFullSkillList(char, STANDARD_PF2E_SKILLS);
	const perceptionSkill = char.skills.find((s) => s.id === "perception");
	const perceptionBonus = perceptionSkill ? calculateSkillBonus(char, perceptionSkill) : getAbilityMod(char.abilities.wis) + char.level + 2;
	const perceptionRank = perceptionSkill?.rank ?? "trained";
	const fort = getSaveBonusByKey(char, "fort", "con");
	const ref = getSaveBonusByKey(char, "ref", "dex");
	const will = getSaveBonusByKey(char, "will", "wis");
	const classDc = 10 + getAbilityMod(char.abilities[char.castingAbility]) + char.level + 2;
	const autoCantripRank = Math.max(1, Math.ceil(char.level / 2));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "print-sheet-page bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[9.5px] leading-tight",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-12 gap-2 border-b-2 border-slate-900 pb-2.5 mb-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-4 border-2 border-slate-900 rounded p-2 bg-slate-50 flex flex-col justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-lg font-bold tracking-tight truncate",
								children: char.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[7px] font-bold uppercase tracking-widest text-slate-600 border-t border-slate-400 pt-0.5",
								children: "Character Name · PF2e Remaster"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-6 grid grid-cols-2 gap-x-2 gap-y-1 border border-slate-700 rounded p-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-semibold truncate",
									children: char.ancestry
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[6.5px] uppercase text-slate-500 border-t border-slate-300",
									children: "Ancestry & Heritage"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-semibold truncate",
									children: char.biographical?.background || "—"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[6.5px] uppercase text-slate-500 border-t border-slate-300",
									children: "Background"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-semibold truncate",
									children: [
										char.className,
										" ",
										char.subclassName ? `(${char.subclassName})` : ""
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[6.5px] uppercase text-slate-500 border-t border-slate-300",
									children: "Class"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-semibold truncate",
									children: [
										char.biographical?.deity || "—",
										" · ",
										char.biographical?.size || "Medium"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[6.5px] uppercase text-slate-500 border-t border-slate-300",
									children: "Deity & Size"
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-2 grid grid-rows-2 gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-2 border-slate-900 rounded text-center bg-slate-900 text-white py-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[6.5px] uppercase opacity-80",
									children: "Level"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono-tabular text-base font-bold",
									children: char.level
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-800 rounded text-center py-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[6.5px] uppercase text-slate-500",
									children: "Hero Points"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs tracking-widest",
									children: blankPlayFields ? "○○○" : [
										1,
										2,
										3
									].map((n) => n <= char.heroPoints ? "●" : "○").join("")
								})]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-6 gap-1.5 mb-2.5",
					children: ABILITY_ORDER.map((ab) => {
						const mod = getAbilityMod(char.abilities[ab]);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-2 border-slate-800 rounded p-1 text-center bg-slate-50",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[7px] font-bold uppercase tracking-wider text-slate-600",
									children: SYSTEM_ABILITY_LABELS[ab]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono-tabular text-base font-bold text-slate-950",
									children: formatSigned(mod)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[6.5px] text-slate-500",
									children: "□ Partial Boost"
								})
							]
						}, ab);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-12 gap-2.5 items-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-4 space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-900 rounded p-1.5 space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 -mx-1.5 -mt-1.5 rounded-t",
											children: "Defenses & Armor Class"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "border-2 border-slate-900 rounded-md px-2.5 py-1 text-center bg-slate-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-mono-tabular text-lg font-bold",
													children: ac.standard
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[6.5px] font-bold uppercase",
													children: "AC"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-right space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[7.5px] font-semibold capitalize",
													children: [char.armor.category, " Armor"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TemlBoxes, { rank: char.armor.armorProficiency })]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-4 gap-1 border-t border-slate-300 pt-1 text-center text-[7px]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-mono-tabular font-bold",
													children: char.armor.shieldBonus > 0 ? `+${char.armor.shieldBonus}` : "—"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-slate-500",
													children: "Shield AC"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-mono-tabular font-bold",
													children: char.armor.shieldBonus > 0 ? "5" : "—"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-slate-500",
													children: "Hardness"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-mono-tabular font-bold",
													children: char.armor.shieldBonus > 0 ? "20" : "—"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-slate-500",
													children: "Max HP"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-mono-tabular font-bold",
													children: char.armor.shieldBonus > 0 ? "10" : "—"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-slate-500",
													children: "BT"
												})] })
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-900 rounded p-1.5 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 -mx-1.5 -mt-1.5 rounded-t",
										children: "Saving Throws"
									}), [
										{
											label: "Fortitude",
											ab: "CON",
											data: fort
										},
										{
											label: "Reflex",
											ab: "DEX",
											data: ref
										},
										{
											label: "Will",
											ab: "WIS",
											data: will
										}
									].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between border-b border-slate-200 pb-1 last:border-b-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-bold text-[8.5px]",
											children: s.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[7px] text-slate-500",
											children: s.ab
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TemlBoxes, { rank: s.data.rank }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-tabular text-sm font-bold w-8 text-right",
												children: formatSigned(s.data.bonus)
											})]
										})]
									}, s.label))]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-900 rounded p-1.5 space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 -mx-1.5 -mt-1.5 rounded-t",
											children: "Hit Points"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-3 gap-1 text-center",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "border border-slate-300 rounded py-1 bg-slate-50",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-mono-tabular text-sm font-bold",
														children: char.hp.max
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[6.5px] uppercase text-slate-500",
														children: "Max"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "border border-slate-300 rounded py-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-mono-tabular text-sm font-bold",
														children: blankPlayFields ? "\xA0" : char.hp.current
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[6.5px] uppercase text-slate-500",
														children: "Current"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "border border-slate-300 rounded py-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-mono-tabular text-sm font-bold",
														children: blankPlayFields ? "\xA0" : char.hp.temp || "—"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[6.5px] uppercase text-slate-500",
														children: "Temp"
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-[7.5px] border-t border-slate-200 pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dying: ○○○○" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Wounded: [ ]" })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-900 rounded p-1.5 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-[8.5px]",
												children: "Perception (WIS)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TemlBoxes, { rank: perceptionRank }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-tabular font-bold text-xs",
													children: formatSigned(perceptionBonus)
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between border-t border-slate-200 pt-1 text-[8.5px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold",
												children: "Speed"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-tabular font-bold",
												children: [char.speed, " feet"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between border-t border-slate-200 pt-1 text-[8.5px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold",
												children: "Class DC"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-tabular font-bold",
												children: classDc
											})]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-4 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-900 rounded p-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 -mx-1.5 -mt-1.5 mb-1 rounded-t flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Skills" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "T E M L" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-slate-200",
									children: fullSkills.slice(0, 17).map((sk) => {
										const bonus = calculateSkillBonus(char, sk);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "py-[2.5px] flex items-center justify-between gap-1 text-[8px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "truncate font-medium",
												children: [
													sk.name,
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[6.5px] text-slate-400",
														children: [
															"(",
															SYSTEM_ABILITY_LABELS[sk.ability],
															")"
														]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TemlBoxes, { rank: sk.rank }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-tabular font-bold w-6 text-right",
													children: formatSigned(bonus)
												})]
											})]
										}, sk.id);
									})
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-900 rounded p-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[7px] font-bold uppercase text-slate-600 border-b border-slate-300 pb-0.5 mb-1",
									children: "Languages"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[8px]",
									children: char.languages?.length ? char.languages.join(", ") : "Common"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-4 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-900 rounded p-1.5 space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 -mx-1.5 -mt-1.5 rounded-t",
									children: "Strikes (◆ 1 Action · MAP Shown)"
								}), char.weapons.map((w) => {
									const calc = calculateWeaponAttack(char, w);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border border-slate-300 rounded p-1.5 bg-slate-50/50 space-y-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-bold text-[8.5px]",
												children: ["◆ ", w.name]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-tabular font-bold text-[8.5px]",
												children: calc.iterativeBonuses.map(formatSigned).join(" / ")
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-[7.5px] text-slate-600",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-tabular",
												children: calc.damageFormula
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: calc.masteryOrTrait })]
										})]
									}, w.id);
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-900 rounded p-1.5 min-h-[265px] space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 -mx-1.5 -mt-1.5 mb-1 rounded-t",
										children: "Ancestry, Class & Skill Feats"
									}),
									char.feats && char.feats.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[8px] border-b border-slate-300 pb-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold",
												children: "Feats:"
											}),
											" ",
											char.feats.join(" · ")
										]
									}),
									char.features.slice(0, 9).map((f, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[8px] border-b border-slate-200 pb-1 last:border-b-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-bold",
											children: [
												f.name,
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-normal text-slate-500 text-[7px]",
													children: [
														"(",
														f.source,
														")"
													]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-slate-700",
											children: f.summary
										})]
									}, idx))
								]
							})]
						})
					]
				})
			]
		}), includePage2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "print-sheet-page print-page-break bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[9.5px] leading-tight space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b-2 border-slate-900 pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-base font-bold",
						children: char.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[8px] uppercase tracking-wider text-slate-600",
						children: "Pathfinder 2e Remaster · Spellcasting & Bulk Inventory"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 font-mono-tabular",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-900 rounded px-2 py-1 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[6.5px] uppercase text-slate-500",
									children: "Spell Attack"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold",
									children: formatSigned(spellStats.spellAttackBonus)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-900 rounded px-2 py-1 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[6.5px] uppercase text-slate-500",
									children: "Spell DC"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold",
									children: spellStats.spellSaveDc
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-900 rounded px-2 py-1 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[6.5px] uppercase text-slate-500",
									children: "Focus Points"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold",
									children: char.focusPoints ? blankPlayFields ? "○".repeat(char.focusPoints.max) : "●".repeat(char.focusPoints.current) + "○".repeat(Math.max(0, char.focusPoints.max - char.focusPoints.current)) : "—"
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-10 gap-1",
					children: [
						1,
						2,
						3,
						4,
						5,
						6,
						7,
						8,
						9,
						10
					].map((rank) => {
						const slot = char.spellSlots.find((s) => s.level === rank);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border border-slate-800 rounded p-1 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[6.5px] font-bold uppercase text-slate-500",
									children: ["Rank ", rank]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono-tabular text-xs font-bold",
									children: slot?.max ?? 0
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[6px] text-slate-500",
									children: ["Left: ", blankPlayFields ? "__" : Math.max(0, (slot?.max ?? 0) - (slot?.used ?? 0))]
								})
							]
						}, rank);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border border-slate-900 rounded p-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-slate-400 pb-0.5 mb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[8px] font-bold uppercase",
							children: [
								"Spells & Cantrips (Auto-Heightened Cantrip Rank ",
								autoCantripRank,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TemlBoxes, { rank: char.castingProficiency })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-[8.5px] border-collapse",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "text-[7px] uppercase text-slate-500 border-b border-slate-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-center py-0.5 w-10",
									children: "Rank"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left py-0.5",
									children: "Spell Name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left py-0.5 w-16",
									children: "Actions"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left py-0.5 w-16",
									children: "Range"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left py-0.5",
									children: "Effect / Heighten"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-slate-200",
							children: char.spells.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1 text-center font-mono-tabular font-bold",
									children: sp.baseLevel === 0 ? `C(${autoCantripRank})` : sp.baseLevel
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1 font-semibold pr-2",
									children: sp.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1",
									children: sp.castingTime
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1",
									children: sp.range
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1 text-slate-700",
									children: sp.description
								})
							] }, sp.id))
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border border-slate-900 rounded p-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-slate-400 pb-1 mb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[8px] font-bold uppercase",
							children: "Inventory & Bulk"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono-tabular text-[8px]",
							children: [
								"Encumbered: ",
								5 + getAbilityMod(char.abilities.str),
								" Bulk · Max:",
								" ",
								10 + getAbilityMod(char.abilities.str),
								" Bulk · Coins:",
								" ",
								typeof char.goldPieces === "number" ? `${char.goldPieces} gp` : "—"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-x-4 gap-y-1 text-[8px]",
						children: char.inventory && char.inventory.length > 0 ? char.inventory.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between border-b border-slate-200 pb-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [it.name, it.quantity > 1 ? ` ×${it.quantity}` : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono-tabular text-slate-500",
								children: [it.costGp, " gp"]
							})]
						}, it.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-slate-500",
							children: "Standard adventuring kit & equipped gear."
						})
					})]
				})
			]
		})]
	});
};
var PAPER_WIDTH_PX = 816;
var PrintableCharacterSheetModal = ({ isOpen, character, onClose }) => {
	const [selectedLayout, setSelectedLayout] = (0, import_react.useState)(character.system);
	const [includePage2, setIncludePage2] = (0, import_react.useState)(true);
	const [blankPlayFields, setBlankPlayFields] = (0, import_react.useState)(false);
	const [zoomMode, setZoomMode] = (0, import_react.useState)("fit");
	const [customZoom, setCustomZoom] = (0, import_react.useState)(1);
	const [mobileOptionsOpen, setMobileOptionsOpen] = (0, import_react.useState)(false);
	const viewportRef = (0, import_react.useRef)(null);
	const sheetContentRef = (0, import_react.useRef)(null);
	const [viewportWidth, setViewportWidth] = (0, import_react.useState)(900);
	const [contentHeight, setContentHeight] = (0, import_react.useState)(1100);
	(0, import_react.useEffect)(() => {
		if (isOpen) {
			setSelectedLayout(character.system);
			setZoomMode("fit");
			setCustomZoom(1);
			setMobileOptionsOpen(false);
		}
	}, [
		isOpen,
		character.id,
		character.system
	]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const measure = () => {
			if (viewportRef.current) setViewportWidth(viewportRef.current.clientWidth);
			if (sheetContentRef.current) setContentHeight(sheetContentRef.current.scrollHeight);
		};
		measure();
		const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
		if (observer) {
			if (viewportRef.current) observer.observe(viewportRef.current);
			if (sheetContentRef.current) observer.observe(sheetContentRef.current);
		}
		window.addEventListener("resize", measure);
		return () => {
			observer?.disconnect();
			window.removeEventListener("resize", measure);
		};
	}, [
		isOpen,
		selectedLayout,
		includePage2,
		blankPlayFields
	]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const handleKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", handleKey);
		return () => window.removeEventListener("keydown", handleKey);
	}, [isOpen, onClose]);
	if (!isOpen) return null;
	const availableWidth = Math.max(280, viewportWidth - (viewportWidth < 640 ? 24 : 64));
	const fitScale = Math.min(1, availableWidth / PAPER_WIDTH_PX);
	const activeScale = zoomMode === "fit" ? fitScale : Math.max(.4, Math.min(1.5, customZoom));
	const zoomPercent = Math.round(activeScale * 100);
	function stepZoom(delta) {
		const next = Math.max(.4, Math.min(1.5, Math.round(((zoomMode === "fit" ? fitScale : customZoom) + delta) * 20) / 20));
		setZoomMode("custom");
		setCustomZoom(next);
	}
	function jumpToPage(pageIndex) {
		const container = viewportRef.current;
		const inner = sheetContentRef.current;
		if (!container || !inner) return;
		const target = inner.querySelectorAll(".print-sheet-page")[pageIndex];
		if (!target) return;
		container.scrollTo({
			top: Math.max(0, target.offsetTop * activeScale - 8),
			behavior: "smooth"
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": `Print ${character.name} Character Sheet`,
		className: "print-reset-container fixed inset-0 z-50 flex flex-col bg-slate-900/75 backdrop-blur-xs",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "no-print bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-3 sm:px-6 py-2 md:py-3 shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 md:gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Close print preview",
									onClick: onClose,
									className: "md:hidden min-h-[44px] min-w-[44px] -ml-1 inline-flex items-center justify-center rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "hidden md:block w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-semibold text-slate-900 dark:text-slate-100 truncate",
										children: character.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500 dark:text-slate-400 truncate",
										children: LAYOUT_TITLES[selectedLayout]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex md:hidden items-center gap-1.5 shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-expanded": mobileOptionsOpen,
								onClick: () => setMobileOptionsOpen((v) => !v),
								className: `min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${mobileOptionsOpen ? "bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700" : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Options" })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden md:flex flex-wrap items-center justify-end gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "whitespace-nowrap",
										children: "Layout"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										"aria-label": "Edition Print Sheet Layout",
										value: selectedLayout,
										onChange: (e) => setSelectedLayout(e.target.value),
										className: "px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-900 dark:text-slate-100",
										children: [
											"5e-2014",
											"5e-2024",
											"pf1e",
											"pf2e"
										].map((sys) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: sys,
											children: [SYSTEM_LABELS[sys], sys === character.system ? " (Native)" : ""]
										}, sys))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer select-none whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: includePage2,
										onChange: (e) => setIncludePage2(e.target.checked),
										className: "rounded border-slate-300 text-rose-700 focus:ring-rose-600"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Page 2" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer select-none whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: blankPlayFields,
										onChange: (e) => setBlankPlayFields(e.target.checked),
										className: "rounded border-slate-300 text-rose-700 focus:ring-rose-600"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Blank HP/Slots" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-0.5 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": "Zoom out",
											onClick: () => stepZoom(-.15),
											className: "p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { className: "w-3.5 h-3.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setZoomMode("fit"),
											className: `px-2 py-1 rounded-md text-xs font-mono-tabular font-medium transition-colors whitespace-nowrap ${zoomMode === "fit" ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs" : "text-slate-600 dark:text-slate-300 hover:text-slate-900"}`,
											children: zoomMode === "fit" ? `Fit (${zoomPercent}%)` : `${zoomPercent}%`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": "Zoom in",
											onClick: () => stepZoom(.15),
											className: "p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-3.5 h-3.5" })
										})
									]
								}),
								includePage2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-0.5 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => jumpToPage(0),
										className: "px-2 py-1 rounded-md text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white whitespace-nowrap",
										children: "P1"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => jumpToPage(1),
										className: "px-2 py-1 rounded-md text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white whitespace-nowrap",
										children: "P2"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => window.print(),
									className: "min-h-[38px] inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-rose-700 text-white text-xs font-semibold hover:bg-rose-800 transition-colors whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4" }), "Print / Save PDF"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Close print preview",
									onClick: onClose,
									className: "min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})
							]
						})
					]
				}), mobileOptionsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:hidden mt-2.5 pt-2.5 border-t border-slate-200 dark:border-slate-800 space-y-3 pb-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium text-slate-600 dark:text-slate-300",
								children: "Edition Sheet Layout"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								"aria-label": "Edition Print Sheet Layout (Mobile)",
								value: selectedLayout,
								onChange: (e) => setSelectedLayout(e.target.value),
								className: "w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-medium text-slate-900 dark:text-slate-100",
								children: [
									"5e-2014",
									"5e-2024",
									"pf1e",
									"pf2e"
								].map((sys) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: sys,
									children: [SYSTEM_LABELS[sys], sys === character.system ? " (Native)" : ""]
								}, sys))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "min-h-[44px] flex items-center gap-2 px-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: includePage2,
									onChange: (e) => setIncludePage2(e.target.checked),
									className: "w-4 h-4 rounded border-slate-300 text-rose-700 focus:ring-rose-600"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Include Page 2" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "min-h-[44px] flex items-center gap-2 px-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: blankPlayFields,
									onChange: (e) => setBlankPlayFields(e.target.checked),
									className: "w-4 h-4 rounded border-slate-300 text-rose-700 focus:ring-rose-600"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Blank HP & Slots" })]
							})]
						}),
						includePage2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									jumpToPage(0);
									setMobileOptionsOpen(false);
								},
								className: "min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900",
								children: "Jump to Page 1"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									jumpToPage(1);
									setMobileOptionsOpen(false);
								},
								className: "min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900",
								children: "Jump to Page 2"
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: viewportRef,
				className: "print-reset-container flex-1 overflow-auto p-3 sm:p-6 md:p-8 bg-slate-200/90 dark:bg-slate-950/95",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "print-unscale-outer mx-auto",
					style: {
						width: `${Math.round(PAPER_WIDTH_PX * activeScale)}px`,
						height: `${Math.ceil(contentHeight * activeScale)}px`
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: sheetContentRef,
						className: "print-unscale-inner origin-top-left",
						style: {
							width: `${PAPER_WIDTH_PX}px`,
							transform: `scale(${activeScale})`
						},
						children: [
							selectedLayout === "5e-2014" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dnd5e2014PrintSheet, {
								char: character,
								includePage2,
								blankPlayFields
							}),
							selectedLayout === "5e-2024" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dnd5e2024PrintSheet, {
								char: character,
								includePage2,
								blankPlayFields
							}),
							selectedLayout === "pf1e" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pathfinder1ePrintSheet, {
								char: character,
								includePage2,
								blankPlayFields
							}),
							selectedLayout === "pf2e" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pathfinder2ePrintSheet, {
								char: character,
								includePage2,
								blankPlayFields
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-between gap-2 shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Zoom out",
							onClick: () => stepZoom(-.2),
							className: "min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-950",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { className: "w-4 h-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								if (zoomMode === "fit") {
									setZoomMode("custom");
									setCustomZoom(1);
								} else setZoomMode("fit");
							},
							className: "min-h-[44px] px-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular font-semibold text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: zoomMode === "fit" ? `Fit · ${zoomPercent}%` : `${zoomPercent}%` })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Zoom in",
							onClick: () => stepZoom(.2),
							className: "min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-950",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-4 h-4" })
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => window.print(),
					className: "min-h-[44px] flex-1 max-w-[170px] inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-rose-700 text-white text-xs font-semibold hover:bg-rose-800 active:scale-[0.98] transition-all whitespace-nowrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Print / PDF" })]
				})]
			})
		]
	});
};
// src/data/dnd5eConditionsData.ts
/**
* Complete official D&D 5e (2014) PHB Appendix A Conditions Catalog (all 15 official
* conditions + Concentration tracking, with authentic 6-tier 2014 Exhaustion rules).
*/
var DND5E_2014_CONDITIONS_CATALOG = [
	{
		id: "5e14-cond-exhaustion",
		name: "Exhaustion",
		category: "Exhaustion & Spell",
		valued: true,
		maxValue: 6,
		shortEffect: "1: Disadv checks · 2: Half speed · 3: Disadv atk/saves · 4: Half Max HP · 5: Speed 0 · 6: Death",
		rulesSummary: "Exhaustion is measured in six cumulative levels (1–6). Finishing a Long Rest reduces Exhaustion by 1 level provided you have ingested food and drink.",
		sourceBook: "Player's Handbook (2014) · Appendix A"
	},
	{
		id: "5e14-cond-concentrating",
		name: "Concentrating",
		category: "Exhaustion & Spell",
		shortEffect: "CON save DC max(10, half damage) when taking damage; lost if Incapacitated",
		rulesSummary: "Maintaining a Concentration spell. Taking damage triggers a Constitution saving throw (DC 10 or half the damage taken, whichever is higher). Casting another concentration spell or becoming Incapacitated ends Concentration.",
		sourceBook: "Player's Handbook (2014) · Ch. 10"
	},
	{
		id: "5e14-cond-blinded",
		name: "Blinded",
		category: "Sensory",
		shortEffect: "Auto-fail sight checks; Disadv on attacks; attacks against you have Advantage",
		rulesSummary: "A blinded creature cannot see and automatically fails any ability check that requires sight. Attack rolls against the creature have Advantage, and the creature’s attack rolls have Disadvantage.",
		sourceBook: "Player's Handbook (2014) · Appendix A"
	},
	{
		id: "5e14-cond-charmed",
		name: "Charmed",
		category: "Mental & Debuff",
		shortEffect: "Cannot attack charmer; charmer has Advantage on social ability checks against you",
		rulesSummary: "A charmed creature cannot attack the charmer or target the charmer with harmful abilities or magical effects. The charmer has Advantage on any ability check to interact socially with the creature.",
		sourceBook: "Player's Handbook (2014) · Appendix A"
	},
	{
		id: "5e14-cond-deafened",
		name: "Deafened",
		category: "Sensory",
		shortEffect: "Cannot hear; automatically fail any ability check requiring hearing",
		rulesSummary: "A deafened creature cannot hear and automatically fails any ability check that requires hearing.",
		sourceBook: "Player's Handbook (2014) · Appendix A"
	},
	{
		id: "5e14-cond-frightened",
		name: "Frightened",
		category: "Mental & Debuff",
		shortEffect: "Disadv on checks & attacks while source is in sight; cannot willingly move closer",
		rulesSummary: "A frightened creature has Disadvantage on ability checks and attack rolls while the source of its fear is within line of sight. The creature cannot willingly move closer to the source of its fear.",
		sourceBook: "Player's Handbook (2014) · Appendix A"
	},
	{
		id: "5e14-cond-grappled",
		name: "Grappled",
		category: "Movement",
		shortEffect: "Speed becomes 0; cannot benefit from any bonus to speed",
		rulesSummary: "A grappled creature’s speed becomes 0, and it cannot benefit from any bonus to its speed. The condition ends if the grappler is incapacitated or if an effect removes the creature from the grappler’s reach.",
		sourceBook: "Player's Handbook (2014) · Appendix A"
	},
	{
		id: "5e14-cond-incapacitated",
		name: "Incapacitated",
		category: "Incapacitating",
		shortEffect: "Cannot take Actions or Reactions; breaks Concentration",
		rulesSummary: "An incapacitated creature cannot take actions or reactions, and immediately loses Concentration on spells.",
		sourceBook: "Player's Handbook (2014) · Appendix A"
	},
	{
		id: "5e14-cond-invisible",
		name: "Invisible",
		category: "Sensory",
		shortEffect: "Heavily obscured; Advantage on attacks; attacks against you have Disadvantage",
		rulesSummary: "An invisible creature is impossible to see without magic or a special sense. Attack rolls against the creature have Disadvantage, and the creature’s attack rolls have Advantage.",
		sourceBook: "Player's Handbook (2014) · Appendix A"
	},
	{
		id: "5e14-cond-paralyzed",
		name: "Paralyzed",
		category: "Incapacitating",
		shortEffect: "Incapacitated, Speed 0, auto-fail STR/DEX saves; melee hits within 5 ft are auto-crits",
		rulesSummary: "A paralyzed creature is Incapacitated and cannot move or speak. It automatically fails STR and DEX saving throws. Attack rolls against it have Advantage, and any attack that hits from within 5 feet is a critical hit.",
		sourceBook: "Player's Handbook (2014) · Appendix A"
	},
	{
		id: "5e14-cond-petrified",
		name: "Petrified",
		category: "Incapacitating",
		shortEffect: "Incapacitated, Speed 0, auto-fail STR/DEX saves, Resistance to all damage, immune poison/disease",
		rulesSummary: "Transformed into solid inanimate stone (weight ×10). Incapacitated, cannot move or speak, unaware of surroundings, auto-fails STR/DEX saves, attacks against have Advantage, resistant to all damage, immune to poison and disease.",
		sourceBook: "Player's Handbook (2014) · Appendix A"
	},
	{
		id: "5e14-cond-poisoned",
		name: "Poisoned",
		category: "Mental & Debuff",
		shortEffect: "Disadvantage on attack rolls and ability checks",
		rulesSummary: "A poisoned creature has Disadvantage on attack rolls and ability checks.",
		sourceBook: "Player's Handbook (2014) · Appendix A"
	},
	{
		id: "5e14-cond-prone",
		name: "Prone",
		category: "Movement",
		shortEffect: "Crawl only (half speed to stand); Disadv on attacks; melee within 5 ft has Adv (ranged Disadv)",
		rulesSummary: "A prone creature’s only movement option is to crawl unless it stands up (costing half its speed). It has Disadvantage on attack rolls. Attacks from within 5 feet have Advantage; attacks from farther away have Disadvantage.",
		sourceBook: "Player's Handbook (2014) · Appendix A"
	},
	{
		id: "5e14-cond-restrained",
		name: "Restrained",
		category: "Movement",
		shortEffect: "Speed 0; Disadv on attacks & DEX saves; attacks against you have Advantage",
		rulesSummary: "A restrained creature’s speed becomes 0 and cannot benefit from bonuses to speed. Attack rolls against the creature have Advantage, its own attack rolls have Disadvantage, and it has Disadvantage on DEX saving throws.",
		sourceBook: "Player's Handbook (2014) · Appendix A"
	},
	{
		id: "5e14-cond-stunned",
		name: "Stunned",
		category: "Incapacitating",
		shortEffect: "Incapacitated, Speed 0, auto-fail STR/DEX saves; attacks against you have Advantage",
		rulesSummary: "A stunned creature is Incapacitated, cannot move, and can speak only falteringly. The creature automatically fails STR and DEX saving throws, and attack rolls against it have Advantage.",
		sourceBook: "Player's Handbook (2014) · Appendix A"
	},
	{
		id: "5e14-cond-unconscious",
		name: "Unconscious",
		category: "Incapacitating",
		shortEffect: "Incapacitated, Prone, Speed 0, auto-fail STR/DEX saves; hits within 5 ft are auto-crits",
		rulesSummary: "An unconscious creature is Incapacitated, cannot move or speak, drops whatever it is holding, and falls Prone. It auto-fails STR/DEX saves, attacks against it have Advantage, and hits from within 5 feet are critical hits.",
		sourceBook: "Player's Handbook (2014) · Appendix A"
	}
];
var DND5E_2014_QUICK_CONDITION_NAMES = [
	"Exhaustion",
	"Concentrating",
	"Poisoned",
	"Frightened",
	"Prone",
	"Grappled",
	"Restrained",
	"Blinded",
	"Incapacitated",
	"Paralyzed",
	"Stunned"
];
var DND5E_2014_EXHAUSTION_TIERS = {
	1: "Disadvantage on ability checks",
	2: "Speed halved",
	3: "Disadvantage on attack rolls and saving throws",
	4: "Hit point maximum halved",
	5: "Speed reduced to 0",
	6: "Death"
};
// src/data/dnd55eConditionsData.ts
/**
* Complete official D&D 5.5e (2024 PHB) Rules Glossary Conditions Catalog (all 15 official
* conditions + Concentration tracking, with authentic 2024 6-level Exhaustion rules).
*/
var DND5E_2024_CONDITIONS_CATALOG = [
	{
		id: "5e24-cond-exhaustion",
		name: "Exhaustion",
		category: "Exhaustion & Spell",
		valued: true,
		maxValue: 6,
		shortEffect: "Each level: -2 to ALL D20 Tests & -5 ft Speed · Level 6: Death (2024 PHB)",
		rulesSummary: "Cumulative levels 1–6. Subtract 2 × Exhaustion level from every D20 Test (attacks, ability checks, saving throws) and reduce Speed by 5 × Exhaustion level feet. Reaching level 6 causes immediate death. Finishing a Long Rest removes 1 level.",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	},
	{
		id: "5e24-cond-concentrating",
		name: "Concentrating",
		category: "Exhaustion & Spell",
		shortEffect: "CON save DC max(10, half damage, max 30) on damage; lost if Incapacitated",
		rulesSummary: "Maintaining a Concentration spell or effect. Taking damage triggers a Constitution saving throw (DC 10 or half damage taken, max DC 30). Casting another Concentration spell or gaining the Incapacitated condition ends Concentration.",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	},
	{
		id: "5e24-cond-blinded",
		name: "Blinded",
		category: "Sensory",
		shortEffect: "Auto-fail sight checks; Disadv on attacks; attacks against you have Advantage",
		rulesSummary: "Can’t see and automatically fail any ability check requiring sight. Attack rolls against you have Advantage, and your attack rolls have Disadvantage.",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	},
	{
		id: "5e24-cond-charmed",
		name: "Charmed",
		category: "Mental & Debuff",
		shortEffect: "Cannot attack charmer; charmer has Advantage on social checks against you",
		rulesSummary: "You can’t attack the charmer or target them with damaging abilities or magical effects. The charmer has Advantage on any ability check to interact socially with you.",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	},
	{
		id: "5e24-cond-deafened",
		name: "Deafened",
		category: "Sensory",
		shortEffect: "Cannot hear; automatically fail ability checks requiring hearing",
		rulesSummary: "You can’t hear and automatically fail any ability check that requires hearing.",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	},
	{
		id: "5e24-cond-frightened",
		name: "Frightened",
		category: "Mental & Debuff",
		shortEffect: "Disadv on checks & attacks while source is in sight; cannot willingly move closer",
		rulesSummary: "Disadvantage on ability checks and attack rolls while the source of fear is within line of sight. You can’t willingly move closer to the source of fear.",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	},
	{
		id: "5e24-cond-grappled",
		name: "Grappled",
		category: "Movement",
		shortEffect: "Speed 0; Disadv on attacks against targets other than the grappler (2024)",
		rulesSummary: "Your Speed becomes 0 and can’t increase. You have Disadvantage on attack rolls against any target other than the grappler. The grappler can drag or carry you at half speed (unless you are Tiny or two sizes smaller).",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	},
	{
		id: "5e24-cond-incapacitated",
		name: "Incapacitated",
		category: "Incapacitating",
		shortEffect: "No Actions, Bonus Actions, or Reactions; breaks Concentration; Disadv on Initiative",
		rulesSummary: "You can’t take any Action, Bonus Action, or Reaction. Concentration is broken, you can’t speak, and if Incapacitated when rolling Initiative you have Disadvantage on the roll.",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	},
	{
		id: "5e24-cond-invisible",
		name: "Invisible",
		category: "Sensory",
		shortEffect: "Advantage on Initiative & attacks; attacks against you have Disadvantage (2024)",
		rulesSummary: "If Invisible when rolling Initiative, you have Advantage on the roll. You aren’t affected by effects requiring sight unless the creator can see you. Your attack rolls have Advantage, and attack rolls against you have Disadvantage.",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	},
	{
		id: "5e24-cond-paralyzed",
		name: "Paralyzed",
		category: "Incapacitating",
		shortEffect: "Incapacitated, Speed 0, auto-fail STR/DEX saves; hits within 5 ft are auto-crits",
		rulesSummary: "You have the Incapacitated condition, Speed 0, automatically fail STR and DEX saving throws, attacks against you have Advantage, and any attack that hits from within 5 feet is a Critical Hit.",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	},
	{
		id: "5e24-cond-petrified",
		name: "Petrified",
		category: "Incapacitating",
		shortEffect: "Incapacitated, Speed 0, auto-fail STR/DEX saves, Resistance to all damage, immune Poisoned",
		rulesSummary: "Transformed into solid inanimate substance (weight ×10). Incapacitated, Speed 0, auto-fail STR/DEX saves, attacks against have Advantage, Resistance to all damage, and Immunity to the Poisoned condition.",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	},
	{
		id: "5e24-cond-poisoned",
		name: "Poisoned",
		category: "Mental & Debuff",
		shortEffect: "Disadvantage on attack rolls and ability checks",
		rulesSummary: "You have Disadvantage on attack rolls and ability checks.",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	},
	{
		id: "5e24-cond-prone",
		name: "Prone",
		category: "Movement",
		shortEffect: "Crawl only (half Speed to stand); Disadv on attacks; within 5 ft Adv / farther Disadv",
		rulesSummary: "Restricted to crawling (or spending half Speed to stand). Disadvantage on attack rolls. Attack rolls against you have Advantage if the attacker is within 5 feet, otherwise Disadvantage.",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	},
	{
		id: "5e24-cond-restrained",
		name: "Restrained",
		category: "Movement",
		shortEffect: "Speed 0; Disadv on attacks & DEX saves; attacks against you have Advantage",
		rulesSummary: "Your Speed becomes 0 and can’t increase. Attack rolls against you have Advantage, your attack rolls have Disadvantage, and you have Disadvantage on Dexterity saving throws.",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	},
	{
		id: "5e24-cond-stunned",
		name: "Stunned",
		category: "Incapacitating",
		shortEffect: "Incapacitated, Speed 0, auto-fail STR/DEX saves; attacks against you have Advantage",
		rulesSummary: "You have the Incapacitated condition, automatically fail STR and DEX saving throws, and attack rolls against you have Advantage.",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	},
	{
		id: "5e24-cond-unconscious",
		name: "Unconscious",
		category: "Incapacitating",
		shortEffect: "Incapacitated, Prone, Speed 0, auto-fail STR/DEX saves; hits within 5 ft are auto-crits",
		rulesSummary: "Incapacitated and Prone, drop whatever you hold, Speed 0, unaware of surroundings, auto-fail STR and DEX saving throws, attacks against you have Advantage, and hits from within 5 feet are Critical Hits.",
		sourceBook: "Player's Handbook (2024) · Rules Glossary"
	}
];
var DND5E_2024_QUICK_CONDITION_NAMES = [
	"Exhaustion",
	"Concentrating",
	"Poisoned",
	"Frightened",
	"Prone",
	"Grappled",
	"Restrained",
	"Blinded",
	"Incapacitated",
	"Paralyzed",
	"Stunned"
];
var DND5E_2024_EXHAUSTION_TIERS = {
	1: "-2 to all D20 Tests · -5 ft Speed",
	2: "-4 to all D20 Tests · -10 ft Speed",
	3: "-6 to all D20 Tests · -15 ft Speed",
	4: "-8 to all D20 Tests · -20 ft Speed",
	5: "-10 to all D20 Tests · -25 ft Speed",
	6: "Death (-12 D20 Tests · -30 ft Speed)"
};
// src/components/CharacterSheetView.tsx
var ABILITY_KEYS = [
	"str",
	"dex",
	"con",
	"int",
	"wis",
	"cha"
];
var ABILITY_FULL_NAMES = {
	str: "Strength",
	dex: "Dexterity",
	con: "Constitution",
	int: "Intelligence",
	wis: "Wisdom",
	cha: "Charisma"
};
var SYSTEM_CONDITIONS = {
	"5e-2014": DND5E_2014_QUICK_CONDITION_NAMES,
	"5e-2024": DND5E_2024_QUICK_CONDITION_NAMES,
	pf1e: PF1E_QUICK_CONDITION_NAMES,
	pf2e: PF2E_QUICK_CONDITION_NAMES
};
var RANK_LABELS = {
	untrained: "U",
	trained: "T",
	expert: "E",
	master: "M",
	legendary: "L"
};
var NEXT_RANK_5E = {
	untrained: "trained",
	trained: "expert",
	expert: "untrained",
	master: "untrained",
	legendary: "untrained"
};
var NEXT_RANK_PF2E = {
	untrained: "trained",
	trained: "expert",
	expert: "master",
	master: "legendary",
	legendary: "untrained"
};
var ACTION_ECONOMY_REFERENCE = {
	"5e-2014": {
		title: "5e Turn Actions",
		items: [
			{
				name: "Attack / Dash / Disengage / Dodge",
				cost: "Action",
				detail: "Core combat actions, Help, Hide, Ready, or Use an Object."
			},
			{
				name: "Two-Weapon Fighting & Class Features",
				cost: "Bonus Action",
				detail: "One bonus action per turn when granted by a feature or spell."
			},
			{
				name: "Opportunity Attack / Shield / Counterspell",
				cost: "Reaction",
				detail: "One reaction per round triggered on another creature’s turn."
			}
		]
	},
	"5e-2024": {
		title: "5.5 (2024) Turn Actions",
		items: [
			{
				name: "Attack (Mastery) / Magic / Influence / Study",
				cost: "Action",
				detail: "Weapon Masteries trigger on hit; Utilize, Dash, Disengage, Dodge, Search."
			},
			{
				name: "Nick / Light Weapon / Class Features",
				cost: "Bonus Action",
				detail: "Nick shifts the Light extra attack into the Attack action."
			},
			{
				name: "Opportunity Attack / Ready / Defensive Spells",
				cost: "Reaction",
				detail: "One reaction per round triggered by movement, attacks, or spells."
			}
		]
	},
	pf1e: {
		title: "Pathfinder 1e Action Economy",
		items: [
			{
				name: "Standard & Move Actions",
				cost: "Standard / Move",
				detail: "Single attack, cast a standard spell, move speed, or draw a weapon."
			},
			{
				name: "Full-Round Attack",
				cost: "Full-Round",
				detail: "Use all iterative BAB attacks (-5 per extra attack) plus a 5-ft step."
			},
			{
				name: "Swift / Immediate Actions",
				cost: "Swift",
				detail: "One swift action per turn; immediate uses next turn’s swift action."
			}
		]
	},
	pf2e: {
		title: "Pathfinder 2e 3-Action Economy",
		items: [
			{
				name: "Strike / Stride / Step / Raise a Shield",
				cost: "1 Action",
				detail: "Spend 3 actions freely; MAP applies -5/-10 (-4/-8 Agile) on follow-up attacks."
			},
			{
				name: "Cast a Spell / Sudden Charge / Recall Knowledge",
				cost: "1–2 Actions",
				detail: "Most spells require 2 actions; Demoralize and Feint cost 1 action."
			},
			{
				name: "Reactive Strike / Shield Block",
				cost: "Reaction",
				detail: "One reaction per round triggered by specific enemy actions."
			}
		]
	}
};
var CharacterSheetView = ({ characters, activeCharacterId, createRequest, onConsumeCreateRequest, onUpdateCharacter, onCreateCharacter, onRollEvent, onSpawnToMap, recentRolls }) => {
	const char = characters.find((c) => c.id === activeCharacterId) ?? characters[0];
	const [activePanelIndex, setActivePanelIndex] = (0, import_react.useState)(0);
	const [skillFilter, setSkillFilter] = (0, import_react.useState)("");
	const [openAddDrawerOnMount, setOpenAddDrawerOnMount] = (0, import_react.useState)(false);
	const [advantageMode, setAdvantageMode] = (0, import_react.useState)("normal");
	const [targetDc, setTargetDc] = (0, import_react.useState)(15);
	const [selectedSpellId, setSelectedSpellId] = (0, import_react.useState)(char?.spells[0]?.id ?? "");
	const [castLevel, setCastLevel] = (0, import_react.useState)(char?.spells[0]?.baseLevel ?? 1);
	const [potencyBonus, setPotencyBonus] = (0, import_react.useState)(0);
	const [targetResistance, setTargetResistance] = (0, import_react.useState)("normal");
	const [editingStats, setEditingStats] = (0, import_react.useState)(false);
	const [showBuilder, setShowBuilder] = (0, import_react.useState)(false);
	const [builderMode, setBuilderMode] = (0, import_react.useState)("create");
	const [builderInitialSystem, setBuilderInitialSystem] = (0, import_react.useState)(void 0);
	const [showLevelUp, setShowLevelUp] = (0, import_react.useState)(false);
	const [showPrintSheet, setShowPrintSheet] = (0, import_react.useState)(false);
	const [portraitFailed, setPortraitFailed] = (0, import_react.useState)(false);
	const [showAllDnd5eConditions, setShowAllDnd5eConditions] = (0, import_react.useState)(false);
	const [dnd5eConditionFilter, setDnd5eConditionFilter] = (0, import_react.useState)("");
	const [showAllDnd55eConditions, setShowAllDnd55eConditions] = (0, import_react.useState)(false);
	const [dnd55eConditionFilter, setDnd55eConditionFilter] = (0, import_react.useState)("");
	const [showAllPf1eConditions, setShowAllPf1eConditions] = (0, import_react.useState)(false);
	const [pf1eConditionFilter, setPf1eConditionFilter] = (0, import_react.useState)("");
	const [showAllPf2eConditions, setShowAllPf2eConditions] = (0, import_react.useState)(false);
	const [pf2eConditionFilter, setPf2eConditionFilter] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setPortraitFailed(false);
		setShowAllDnd5eConditions(false);
		setDnd5eConditionFilter("");
		setShowAllDnd55eConditions(false);
		setDnd55eConditionFilter("");
		setShowAllPf1eConditions(false);
		setPf1eConditionFilter("");
		setShowAllPf2eConditions(false);
		setPf2eConditionFilter("");
		setSelectedSpellId(char?.spells[0]?.id ?? "");
		setCastLevel(char?.spells[0]?.baseLevel ?? 1);
	}, [char?.id]);
	(0, import_react.useEffect)(() => {
		if (!createRequest) return;
		setBuilderMode("create");
		setBuilderInitialSystem(createRequest.system);
		setShowBuilder(true);
		onConsumeCreateRequest?.();
	}, [createRequest?.nonce]);
	function openEditCharacter() {
		setBuilderMode("edit");
		setBuilderInitialSystem(char?.system);
		setShowBuilder(true);
	}
	function slideToPanel(panelId) {
		setActivePanelIndex(getPanelIndexById(panelId));
	}
	const ac = (0, import_react.useMemo)(() => char ? calculateArmorClass(char) : null, [char]);
	const spellStats = (0, import_react.useMemo)(() => char ? calculateSpellcastingStats(char) : null, [char]);
	const sheetInventory = (0, import_react.useMemo)(() => char ? ensureSheetInventory(char) : [], [char]);
	const completeSkills = (0, import_react.useMemo)(() => char ? ensureCompleteEditionSkills(char) : [], [char]);
	const passiveSenses = (0, import_react.useMemo)(() => char ? computePassiveSenses({
		...char,
		skills: completeSkills
	}) : {
		perception: 10,
		insight: 10,
		investigation: 10
	}, [char, completeSkills]);
	const dnd5eStats = (0, import_react.useMemo)(() => char && char.system === "5e-2014" ? calculate5e2014CombatStats(char) : null, [char]);
	const dnd55eStats = (0, import_react.useMemo)(() => char && char.system === "5e-2024" ? calculate5e2024CombatStats(char) : null, [char]);
	const pf1eStats = (0, import_react.useMemo)(() => char && char.system === "pf1e" ? calculatePf1eCombatStats(char) : null, [char]);
	const pf2eStats = (0, import_react.useMemo)(() => char && char.system === "pf2e" ? calculatePf2eCombatStats(char) : null, [char]);
	const effectiveSpeed = (0, import_react.useMemo)(() => char ? calculateEffectiveSpeed(char) : 30, [char]);
	const initiativeBonus = (0, import_react.useMemo)(() => char ? calculateInitiativeBonus(char) : 0, [char]);
	const activeSpell = char ? char.spells.find((s) => s.id === selectedSpellId) ?? char.spells[0] : void 0;
	const effectiveCastLevel = Math.max(activeSpell?.baseLevel ?? 0, castLevel);
	const spellCalc = (0, import_react.useMemo)(() => {
		if (!char || !activeSpell) return null;
		return calculateAutomatedSpellCast(char, activeSpell, effectiveCastLevel, {
			potencyBonus,
			targetSaveResistance: targetResistance
		});
	}, [
		char,
		activeSpell,
		effectiveCastLevel,
		potencyBonus,
		targetResistance
	]);
	const maxSlotLevel = (0, import_react.useMemo)(() => {
		if (!char) return 1;
		const levels = char.spellSlots.map((s) => s.level);
		return Math.max(activeSpell?.baseLevel ?? 1, ...levels.length ? levels : [1]);
	}, [char, activeSpell]);
	const filteredSkills = (0, import_react.useMemo)(() => {
		const q = skillFilter.trim().toLowerCase();
		if (!q) return completeSkills;
		return completeSkills.filter((sk) => sk.name.toLowerCase().includes(q) || SYSTEM_ABILITY_LABELS[sk.ability].toLowerCase().includes(q));
	}, [completeSkills, skillFilter]);
	const filteredDnd5eConditions = (0, import_react.useMemo)(() => {
		const q = dnd5eConditionFilter.trim().toLowerCase();
		if (!q) return DND5E_2014_CONDITIONS_CATALOG;
		return DND5E_2014_CONDITIONS_CATALOG.filter((entry) => entry.name.toLowerCase().includes(q) || entry.category.toLowerCase().includes(q) || entry.shortEffect.toLowerCase().includes(q));
	}, [dnd5eConditionFilter]);
	const filteredDnd55eConditions = (0, import_react.useMemo)(() => {
		const q = dnd55eConditionFilter.trim().toLowerCase();
		if (!q) return DND5E_2024_CONDITIONS_CATALOG;
		return DND5E_2024_CONDITIONS_CATALOG.filter((entry) => entry.name.toLowerCase().includes(q) || entry.category.toLowerCase().includes(q) || entry.shortEffect.toLowerCase().includes(q));
	}, [dnd55eConditionFilter]);
	const filteredPf1eConditions = (0, import_react.useMemo)(() => {
		const q = pf1eConditionFilter.trim().toLowerCase();
		if (!q) return PF1E_CONDITIONS_CATALOG;
		return PF1E_CONDITIONS_CATALOG.filter((entry) => entry.name.toLowerCase().includes(q) || entry.shortEffect.toLowerCase().includes(q));
	}, [pf1eConditionFilter]);
	const filteredPf2eConditions = (0, import_react.useMemo)(() => {
		const q = pf2eConditionFilter.trim().toLowerCase();
		if (!q) return PF2E_CONDITIONS_CATALOG;
		return PF2E_CONDITIONS_CATALOG.filter((entry) => entry.name.toLowerCase().includes(q) || entry.category.toLowerCase().includes(q) || entry.shortEffect.toLowerCase().includes(q));
	}, [pf2eConditionFilter]);
	if (!char || !ac || !spellStats) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "p-8 text-center text-slate-400",
		children: "No characters found. Create a character to begin."
	});
	function rollD20Check(label, modifier, customFormula) {
		const r1 = rollCryptoD20();
		const r2 = rollCryptoD20();
		let chosen = r1;
		let rolls = [r1];
		let modeNote = "";
		if ((char.system === "5e-2014" || char.system === "5e-2024") && advantageMode !== "normal") {
			rolls = [r1, r2];
			chosen = advantageMode === "adv" ? Math.max(r1, r2) : Math.min(r1, r2);
			modeNote = advantageMode === "adv" ? `Advantage (${r1}, ${r2})` : `Disadvantage (${r1}, ${r2})`;
		}
		const total = chosen + modifier;
		let outcome = "";
		if (char.system === "pf2e") outcome = `${evaluatePf2eDegreeOfSuccess(chosen, total, targetDc)} vs DC ${targetDc}`;
		else if (chosen === 20) outcome = "Natural 20";
		else if (chosen === 1) outcome = "Natural 1";
		else if (modeNote) outcome = modeNote;
		onRollEvent({
			id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
			timestamp: (/* @__PURE__ */ new Date()).toTimeString().slice(0, 5),
			actorName: char.name,
			system: char.system,
			label,
			formula: customFormula ?? `1d20${formatSigned(modifier)}`,
			rolls,
			total,
			outcome
		});
	}
	function rollWeaponDamageEvent(weapon, isCritical) {
		const res = rollWeaponDamage(char, weapon, { isCritical });
		onRollEvent({
			id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
			timestamp: (/* @__PURE__ */ new Date()).toTimeString().slice(0, 5),
			actorName: char.name,
			system: char.system,
			label: isCritical ? `${weapon.name} CRITICAL Damage` : `${weapon.name} Damage`,
			formula: res.formula,
			rolls: res.rolls,
			total: res.total,
			outcome: isCritical ? `${res.ruleSummary} · ${weapon.damageType}` : weapon.damageType
		});
	}
	function rollWeaponAttackCheck(weapon, bonus, attackIdx) {
		const calc = calculateWeaponAttack(char, weapon);
		const r1 = rollCryptoD20();
		const r2 = rollCryptoD20();
		let chosen = r1;
		let rolls = [r1];
		let modeNote = "";
		if ((char.system === "5e-2014" || char.system === "5e-2024") && advantageMode !== "normal") {
			rolls = [r1, r2];
			chosen = advantageMode === "adv" ? Math.max(r1, r2) : Math.min(r1, r2);
			modeNote = advantageMode === "adv" ? `Advantage (${r1}, ${r2})` : `Disadvantage (${r1}, ${r2})`;
		}
		const total = chosen + bonus;
		let isCrit = false;
		let outcome = "";
		if (char.system === "pf2e") {
			const deg = evaluatePf2eDegreeOfSuccess(chosen, total, targetDc);
			isCrit = deg === "Critical Success";
			outcome = isCrit ? `CRITICAL SUCCESS vs DC ${targetDc} (×2 Damage!)` : `${deg} vs DC ${targetDc}`;
		} else if (char.system === "pf1e") {
			if (chosen >= calc.critMin) {
				isCrit = true;
				const confirmDie = rollCryptoD20();
				const confirmTotal = confirmDie + bonus;
				outcome = chosen === 20 ? `CRITICAL HIT! (Nat 20 · ×${calc.critMultiplier} · Confirm ${confirmTotal} [d20=${confirmDie}])` : `CRITICAL THREAT! (d20=${chosen} · ${weapon.critRange ?? "20"}/×${calc.critMultiplier} · Confirm ${confirmTotal} [d20=${confirmDie}])`;
			} else if (chosen === 1) outcome = "Natural 1 (Auto-Miss)";
		} else if (chosen >= calc.critMin) {
			isCrit = true;
			outcome = `CRITICAL HIT! (Natural ${chosen} · 2× Dice)${modeNote ? ` · ${modeNote}` : ""}`;
		} else if (chosen === 1) outcome = `Natural 1 (Auto-Miss)${modeNote ? ` · ${modeNote}` : ""}`;
		else if (modeNote) outcome = modeNote;
		onRollEvent({
			id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
			timestamp: (/* @__PURE__ */ new Date()).toTimeString().slice(0, 5),
			actorName: char.name,
			system: char.system,
			label: `${weapon.name}${attackIdx > 0 ? ` (Attack ${attackIdx + 1})` : ""}`,
			formula: `1d20${formatSigned(bonus)}`,
			rolls,
			total,
			outcome
		});
		if (isCrit) rollWeaponDamageEvent(weapon, true);
	}
	function rollUnarmedDamageEvent(isCritical) {
		const baseDmg = Math.max(1, 1 + getAbilityMod(char.abilities.str));
		const res = rollDamageFormula(String(baseDmg), char.system, {
			isCritical,
			critMultiplier: 2,
			minimumOne: true
		});
		onRollEvent({
			id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
			timestamp: (/* @__PURE__ */ new Date()).toTimeString().slice(0, 5),
			actorName: char.name,
			system: char.system,
			label: isCritical ? "Unarmed Strike CRITICAL Damage" : "Unarmed Strike Damage",
			formula: res.formula,
			rolls: res.rolls,
			total: res.total,
			outcome: isCritical ? `${res.ruleSummary} · bludgeoning` : "bludgeoning"
		});
	}
	function rollUnarmedAttackCheck() {
		const r1 = rollCryptoD20();
		const r2 = rollCryptoD20();
		let chosen = r1;
		let rolls = [r1];
		let modeNote = "";
		if ((char.system === "5e-2014" || char.system === "5e-2024") && advantageMode !== "normal") {
			rolls = [r1, r2];
			chosen = advantageMode === "adv" ? Math.max(r1, r2) : Math.min(r1, r2);
			modeNote = advantageMode === "adv" ? `Advantage (${r1}, ${r2})` : `Disadvantage (${r1}, ${r2})`;
		}
		const total = chosen + unarmedBonus;
		let isCrit = false;
		let outcome = "";
		if (char.system === "pf2e") {
			const deg = evaluatePf2eDegreeOfSuccess(chosen, total, targetDc);
			isCrit = deg === "Critical Success";
			outcome = isCrit ? `CRITICAL SUCCESS vs DC ${targetDc} (×2 Damage!)` : `${deg} vs DC ${targetDc}`;
		} else if (chosen === 20) {
			isCrit = true;
			outcome = `CRITICAL HIT! (Natural 20)${modeNote ? ` · ${modeNote}` : ""}`;
		} else if (chosen === 1) outcome = `Natural 1${modeNote ? ` · ${modeNote}` : ""}`;
		else if (modeNote) outcome = modeNote;
		onRollEvent({
			id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
			timestamp: (/* @__PURE__ */ new Date()).toTimeString().slice(0, 5),
			actorName: char.name,
			system: char.system,
			label: "Unarmed Strike",
			formula: `1d20${formatSigned(unarmedBonus)}`,
			rolls,
			total,
			outcome
		});
		if (isCrit) rollUnarmedDamageEvent(true);
	}
	function handleCastSpell(isCritical = false) {
		if (!activeSpell || !spellCalc) return;
		if (activeSpell.baseLevel > 0) {
			const slotIdx = char.spellSlots.findIndex((s) => s.level === effectiveCastLevel);
			if (slotIdx !== -1) {
				const slot = char.spellSlots[slotIdx];
				if (slot.used < slot.max) {
					const updatedSlots = char.spellSlots.map((s, i) => i === slotIdx ? {
						...s,
						used: s.used + 1
					} : s);
					onUpdateCharacter({
						...char,
						spellSlots: updatedSlots
					});
				}
			}
		}
		if (spellCalc.scaledDiceFormula && spellCalc.scaledDiceFormula !== "Effect Only") {
			const result = rollDamageFormula(spellCalc.scaledDiceFormula, char.system, {
				isCritical,
				critMultiplier: 2
			});
			let finalTotal = result.total;
			if (targetResistance === "resistant") finalTotal = Math.floor(finalTotal / 2);
			if (targetResistance === "vulnerable") finalTotal *= 2;
			onRollEvent({
				id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
				timestamp: (/* @__PURE__ */ new Date()).toTimeString().slice(0, 5),
				actorName: char.name,
				system: char.system,
				label: `${isCritical ? "CRITICAL " : ""}Cast ${activeSpell.name} (${char.system === "pf2e" ? "Rank" : "Lvl"} ${effectiveCastLevel})`,
				formula: result.formula,
				rolls: result.rolls,
				total: finalTotal,
				outcome: `${isCritical ? `${result.ruleSummary} · ` : ""}${activeSpell.saveType ? `${activeSpell.saveType} DC ${spellCalc.effectiveDc}` : "Auto-Effect"} · ${activeSpell.damageType ?? "utility"}`
			});
		} else onRollEvent({
			id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
			timestamp: (/* @__PURE__ */ new Date()).toTimeString().slice(0, 5),
			actorName: char.name,
			system: char.system,
			label: `Cast ${activeSpell.name}`,
			formula: `DC ${spellCalc.effectiveDc}`,
			rolls: [],
			total: spellCalc.effectiveDc,
			outcome: `${activeSpell.saveType ?? "Utility"} · Slot ${effectiveCastLevel}`
		});
	}
	function handleRollSpellAttack() {
		if (!activeSpell || !spellCalc) return;
		const r1 = rollCryptoD20();
		const r2 = rollCryptoD20();
		let chosen = r1;
		let rolls = [r1];
		let modeNote = "";
		if ((char.system === "5e-2014" || char.system === "5e-2024") && advantageMode !== "normal") {
			rolls = [r1, r2];
			chosen = advantageMode === "adv" ? Math.max(r1, r2) : Math.min(r1, r2);
			modeNote = advantageMode === "adv" ? `Advantage (${r1}, ${r2})` : `Disadvantage (${r1}, ${r2})`;
		}
		const total = chosen + spellCalc.spellAttackBonus;
		let isCrit = false;
		let outcome = "";
		if (char.system === "pf2e") {
			const deg = evaluatePf2eDegreeOfSuccess(chosen, total, targetDc);
			isCrit = deg === "Critical Success";
			outcome = isCrit ? `CRITICAL SUCCESS vs DC ${targetDc} (×2 Damage!)` : `${deg} vs DC ${targetDc}`;
		} else if (chosen === 20) {
			isCrit = true;
			outcome = `CRITICAL HIT! (Natural 20)${modeNote ? ` · ${modeNote}` : ""}`;
		} else if (chosen === 1) outcome = `Natural 1${modeNote ? ` · ${modeNote}` : ""}`;
		else if (modeNote) outcome = modeNote;
		onRollEvent({
			id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
			timestamp: (/* @__PURE__ */ new Date()).toTimeString().slice(0, 5),
			actorName: char.name,
			system: char.system,
			label: `${activeSpell.name} Spell Attack`,
			formula: `1d20${formatSigned(spellCalc.spellAttackBonus)}`,
			rolls,
			total,
			outcome
		});
		if (isCrit && spellCalc.scaledDiceFormula && spellCalc.scaledDiceFormula !== "Effect Only") handleCastSpell(true);
	}
	function adjustHp(delta) {
		const nextCurrent = Math.max(0, Math.min(char.hp.max, char.hp.current + delta));
		onUpdateCharacter({
			...char,
			hp: {
				...char.hp,
				current: nextCurrent
			}
		});
	}
	function handleShortRest() {
		const healAmount = Math.max(1, Math.ceil((char.hp.max - char.hp.current) / 2));
		const nextHp = Math.min(char.hp.max, char.hp.current + healAmount);
		onUpdateCharacter({
			...char,
			hp: {
				...char.hp,
				current: nextHp
			},
			focusPoints: char.focusPoints ? {
				...char.focusPoints,
				current: char.focusPoints.max
			} : void 0
		});
	}
	function handleLongRest() {
		onUpdateCharacter({
			...char,
			hp: {
				...char.hp,
				current: char.hp.max,
				temp: 0
			},
			spellSlots: char.spellSlots.map((s) => ({
				...s,
				used: 0
			})),
			focusPoints: char.focusPoints ? {
				...char.focusPoints,
				current: char.focusPoints.max
			} : void 0
		});
	}
	function toggleHeroOrInspiration() {
		const maxPoints = char.system === "pf2e" ? 3 : 1;
		const nextVal = char.heroPoints >= maxPoints ? 0 : char.heroPoints + 1;
		onUpdateCharacter({
			...char,
			heroPoints: nextVal
		});
	}
	function cycleFocusPoints() {
		const maxPts = Math.max(1, char.focusPoints?.max ?? 1);
		const currPts = char.focusPoints?.current ?? maxPts;
		const nextPts = currPts > 0 ? currPts - 1 : maxPts;
		onUpdateCharacter({
			...char,
			focusPoints: {
				current: nextPts,
				max: maxPts
			}
		});
	}
	function toggleCondition(name) {
		const exists = char.conditions.find((c) => c.name === name);
		const isStackable = name === "Exhaustion" || char.system === "pf2e" && PF2E_VALUED_CONDITION_NAMES.has(name);
		const maxStack = name === "Exhaustion" && (char.system === "5e-2014" || char.system === "5e-2024") ? 6 : 3;
		if (exists) {
			if (isStackable && (exists.value ?? 1) < maxStack) onUpdateCharacter({
				...char,
				conditions: char.conditions.map((c) => c.name === name ? {
					...c,
					value: (c.value ?? 1) + 1
				} : c)
			});
			else onUpdateCharacter({
				...char,
				conditions: char.conditions.filter((c) => c.name !== name)
			});
		} else onUpdateCharacter({
			...char,
			conditions: [...char.conditions, {
				name,
				value: 1
			}]
		});
	}
	function adjustConditionValue(name, delta) {
		const exists = char.conditions.find((c) => c.name === name);
		const current = exists?.value ?? 0;
		const maxCap = name === "Exhaustion" && (char.system === "5e-2014" || char.system === "5e-2024") ? 6 : 20;
		const next = Math.max(0, Math.min(maxCap, current + delta));
		if (next === 0) onUpdateCharacter({
			...char,
			conditions: char.conditions.filter((c) => c.name !== name)
		});
		else if (exists) onUpdateCharacter({
			...char,
			conditions: char.conditions.map((c) => c.name === name ? {
				...c,
				value: next
			} : c)
		});
		else onUpdateCharacter({
			...char,
			conditions: [...char.conditions, {
				name,
				value: next
			}]
		});
	}
	function handleAbilityChange(key, val) {
		const clamped = Math.max(1, Math.min(30, val || 10));
		onUpdateCharacter({
			...char,
			abilities: {
				...char.abilities,
				[key]: clamped
			}
		});
	}
	function toggleSkillRank(skillId) {
		const updatedSkills = completeSkills.map((sk) => {
			if (sk.id !== skillId) return sk;
			if (char.system === "pf2e") return {
				...sk,
				rank: NEXT_RANK_PF2E[sk.rank]
			};
			if (char.system === "pf1e") {
				const nextRanks = ((sk.pf1Ranks ?? 0) + 1) % (char.level + 2);
				return {
					...sk,
					pf1Ranks: nextRanks
				};
			}
			return {
				...sk,
				rank: NEXT_RANK_5E[sk.rank]
			};
		});
		onUpdateCharacter({
			...char,
			skills: updatedSkills
		});
	}
	function toggleSlotUsed(level, index) {
		const updatedSlots = char.spellSlots.map((slot) => {
			if (slot.level !== level) return slot;
			const nextUsed = index < slot.used ? index : index + 1;
			return {
				...slot,
				used: Math.max(0, Math.min(slot.max, nextUsed))
			};
		});
		onUpdateCharacter({
			...char,
			spellSlots: updatedSlots
		});
	}
	const pbDisplay = char.system === "pf2e" ? `Lvl ${char.level}` : char.system === "pf1e" ? `BAB ${formatSigned(char.bab ?? Math.floor(char.level * .75))}` : `PB ${formatSigned(get5eProficiencyBonus(char.level))}`;
	char.system === "pf2e" ? `${char.level}` : char.system === "pf1e" ? formatSigned(char.bab ?? Math.floor(char.level * .75)) : formatSigned(get5eProficiencyBonus(char.level));
	const hpPct = char.hp.max > 0 ? Math.max(0, Math.min(100, Math.round(char.hp.current / char.hp.max * 100))) : 0;
	const unarmedBonus = getAbilityMod(char.abilities.str) + (char.system === "pf1e" ? char.bab ?? Math.floor(char.level * .75) : char.system === "pf2e" ? char.level + 2 : get5eProficiencyBonus(char.level));
	const actionRef = ACTION_ECONOMY_REFERENCE[char.system];
	const slides = [
		{
			id: "abilities",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#242129] border border-[#363140] rounded-xl overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-base sm:text-lg font-semibold text-slate-100",
							children: "Ability Scores"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-400",
							children: "Tap any modifier to roll an Ability Check"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [editingStats && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-1.5 text-xs text-slate-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Level" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 1,
									max: 20,
									value: char.level,
									onChange: (e) => onUpdateCharacter({
										...char,
										level: Math.max(1, Math.min(20, Number(e.target.value) || 1))
									}),
									className: "w-14 min-h-[34px] px-2 py-1 rounded-md border border-[#363140] bg-[#242129] font-mono-tabular text-center text-slate-100"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditingStats((v) => !v),
								className: `min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${editingStats ? "bg-[#D99A32] text-[#111014] border-[#E8B95C]" : "border-[#363140] bg-[#2F2A37] text-slate-100 hover:bg-[#363140]"}`,
								children: editingStats ? "Done Editing" : "Edit Scores"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5",
						children: ABILITY_KEYS.map((key) => {
							const score = char.abilities[key];
							const mod = getAbilityMod(score);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-[#363140] bg-[#1A1820] p-3 flex flex-col items-center text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-semibold tracking-wider text-slate-400",
										children: SYSTEM_ABILITY_LABELS[key]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-slate-400 hidden sm:block",
										children: ABILITY_FULL_NAMES[key]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => rollD20Check(`${ABILITY_FULL_NAMES[key]} Check`, mod),
										className: "mt-1.5 min-h-[44px] w-full rounded-lg bg-[#242129] border border-[#363140] font-mono-tabular text-2xl font-bold text-slate-100 hover:border-[#D99A32] hover:text-[#E8B95C] transition-colors cursor-pointer",
										children: formatSigned(mod)
									}),
									editingStats ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 1,
										max: 30,
										"aria-label": `${SYSTEM_ABILITY_LABELS[key]} Score`,
										value: score,
										onChange: (e) => handleAbilityChange(key, Number(e.target.value)),
										className: "mt-2 w-16 min-h-[34px] text-center text-xs font-mono-tabular px-1.5 py-1 rounded-md border border-[#363140] bg-[#242129] text-slate-100"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-1.5 text-xs font-mono-tabular font-semibold text-slate-300",
										children: ["Score ", score]
									})
								]
							}, key);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#242129] border border-[#363140] rounded-xl overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-sm font-semibold text-slate-100",
								children: "Saving Throws"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-slate-400",
								children: "Tap bonus to roll"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 sm:px-5 py-2 divide-y divide-[#363140]",
							children: char.saves.map((save) => {
								const bonus = calculateSaveBonus(char, save);
								const proficient = save.rank !== "untrained";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-2 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												title: `Proficiency: ${save.rank}`,
												className: `w-6 h-6 rounded-md flex items-center justify-center font-mono-tabular text-[11px] font-bold shrink-0 ${proficient ? "bg-[#D99A32] text-[#111014]" : "bg-[#2F2A37] text-slate-400"}`,
												children: RANK_LABELS[save.rank]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-medium text-slate-200 truncate",
												children: save.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-mono-tabular text-slate-400 shrink-0",
												children: SYSTEM_ABILITY_LABELS[save.ability]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => rollD20Check(`${save.name} Save`, bonus),
										className: "min-h-[40px] min-w-[56px] px-3 py-1 rounded-lg font-mono-tabular text-sm font-semibold bg-[#2F2A37] text-slate-100 hover:bg-[#D99A32] hover:text-[#111014] transition-colors shrink-0 cursor-pointer",
										children: formatSigned(bonus)
									})]
								}, save.id);
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#242129] border border-[#363140] rounded-xl overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-display text-sm font-semibold text-slate-100 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4 text-[#D99A32]" }), "Senses & Passive Scores"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 sm:px-5 py-2 divide-y divide-[#363140] text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2 flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-300",
											children: "Passive Perception (WIS)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular font-semibold text-slate-100",
											children: passiveSenses.perception
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2 flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-300",
											children: "Passive Investigation (INT)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular font-semibold text-slate-100",
											children: passiveSenses.investigation
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2 flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-300",
											children: "Passive Insight (WIS)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular font-semibold text-slate-100",
											children: passiveSenses.insight
										})]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#242129] border border-[#363140] rounded-xl overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-display text-sm font-semibold text-slate-100 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-4 h-4 text-[#D99A32]" }), "Defenses & Proficiencies"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 sm:p-5 text-xs text-slate-300 space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-400",
										children: "Armor: "
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-medium capitalize text-slate-100",
										children: [
											char.armor.category,
											" (",
											char.armor.armorProficiency,
											")"
										]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-400",
										children: "Active Conditions: "
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium text-slate-100",
										children: char.conditions.length > 0 ? char.conditions.map((c) => c.value && c.value > 1 ? `${c.name} ${c.value}` : c.name).join(" · ") : "None"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-400",
										children: "Languages: "
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium text-slate-100",
										children: char.languages?.length ? char.languages.join(", ") : "Common"
									})] })
								]
							})]
						})]
					})]
				})]
			})
		},
		{
			id: "skills",
			countLabel: String(completeSkills.length),
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#242129] border border-[#363140] rounded-xl overflow-hidden",
				"data-testid": "sheet-skills-panel",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-base sm:text-lg font-semibold text-slate-100",
						children: [
							"Skills (",
							completeSkills.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-slate-400",
						children: ["Tap rank to cycle proficiency · Tap modifier to roll", char.system === "pf1e" ? " · * Class Skill (+3 when trained)" : ""]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full sm:w-56",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: skillFilter,
							onChange: (e) => setSkillFilter(e.target.value),
							placeholder: "Filter skills...",
							"aria-label": "Filter skills",
							className: "w-full min-h-[44px] sm:min-h-[38px] pl-9 pr-3 py-1.5 rounded-lg border border-[#363140] bg-[#242129] text-sm text-slate-100 placeholder:text-slate-400"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 sm:p-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2 rounded-lg bg-[#1A1820] border border-[#363140] p-2.5 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-slate-500 dark:text-slate-400 truncate",
								children: "Passive Perception"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono-tabular text-base font-bold text-slate-900 dark:text-slate-100",
								children: passiveSenses.perception
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-slate-500 dark:text-slate-400 truncate",
								children: "Passive Investigation"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono-tabular text-base font-bold text-slate-900 dark:text-slate-100",
								children: passiveSenses.investigation
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-slate-500 dark:text-slate-400 truncate",
								children: "Passive Insight"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono-tabular text-base font-bold text-slate-900 dark:text-slate-100",
								children: passiveSenses.insight
							})] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-testid": "skills-matrix",
						className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 divide-y md:divide-y-0 divide-slate-100 dark:divide-slate-800",
						children: filteredSkills.map((skill) => {
							const bonus = calculateSkillBonus(char, skill);
							const isProficient = char.system === "pf1e" ? (skill.pf1Ranks ?? 0) > 0 : skill.rank !== "untrained";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-testid": `skill-row-${skill.id}`,
								className: "py-2 md:border-b md:border-slate-100 md:dark:border-slate-800 flex items-center justify-between gap-2 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": `Cycle proficiency for ${skill.name}`,
										onClick: () => toggleSkillRank(skill.id),
										className: `min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] rounded-md border font-mono-tabular text-xs font-semibold transition-colors shrink-0 cursor-pointer ${isProficient ? "bg-rose-700 text-white border-rose-700 hover:bg-rose-800 dark:bg-rose-600 dark:border-rose-600" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
										children: char.system === "pf1e" ? `R${skill.pf1Ranks ?? 0}` : RANK_LABELS[skill.rank]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-sm font-medium text-slate-900 dark:text-slate-100 truncate",
											children: [skill.name, char.system === "pf1e" && skill.isClassSkill && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-rose-600 dark:text-rose-400 font-bold ml-0.5",
												title: "Class Skill (+3 when trained)",
												children: "*"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] font-mono-tabular text-slate-400",
											children: SYSTEM_ABILITY_LABELS[skill.ability]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => rollD20Check(skill.name, bonus),
									className: "min-h-[44px] sm:min-h-[36px] min-w-[58px] px-3 py-1 rounded-lg font-mono-tabular text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-rose-700 hover:text-white dark:hover:bg-rose-700 transition-colors shrink-0 cursor-pointer",
									children: formatSigned(bonus)
								})]
							}, skill.id);
						})
					})]
				})]
			})
		},
		{
			id: "actions",
			countLabel: String(char.weapons.length),
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#242129] border border-[#363140] rounded-xl overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-base sm:text-lg font-semibold text-slate-100",
							children: "Weapons & Strikes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-slate-400",
							children: char.system === "pf2e" ? "3-Action Economy · MAP Included" : char.system === "pf1e" ? "Full-Attack BAB Iteratives · Natural Crit Confirm" : char.system === "5e-2024" ? "2024 Weapon Masteries Active" : "Standard 5e Attacks"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setOpenAddDrawerOnMount(true);
								slideToPanel("inventory");
							},
							className: "min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E8B95C] text-[#111014] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Manage / Add Items"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 sm:p-5 divide-y divide-[#363140]",
						children: [char.weapons.map((weapon) => {
							const calc = calculateWeaponAttack(char, weapon);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-semibold text-slate-100",
										children: weapon.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-slate-400 mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-tabular text-slate-200",
												children: calc.damageFormula
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-tabular text-[#E8B95C]",
												children: ["Crit: ", calc.critFormulaPreview]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["· ", calc.masteryOrTrait] })
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 shrink-0",
									children: [
										calc.iterativeBonuses.map((bonus, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => rollWeaponAttackCheck(weapon, bonus, idx),
											className: "min-h-[42px] sm:min-h-[38px] px-3 py-1.5 rounded-lg bg-[#D99A32] text-[#111014] hover:bg-[#E5AE4E] text-sm font-mono-tabular font-semibold transition-colors whitespace-nowrap cursor-pointer",
											children: [idx === 0 ? "Hit " : `#${idx + 1} `, formatSigned(bonus)]
										}, idx)),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => rollWeaponDamageEvent(weapon, false),
											className: "min-h-[42px] sm:min-h-[38px] px-3 py-1.5 rounded-lg border border-[#363140] bg-[#2F2A37] text-sm font-mono-tabular text-slate-100 hover:bg-[#363140] whitespace-nowrap cursor-pointer",
											children: "Roll Dmg"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											"data-testid": "crit-multiplier-label",
											title: `Critical on ${weapon.critRange ?? (calc.critMin < 20 ? `${calc.critMin}-20` : "20")} · ${calc.critFormulaPreview} (triggers naturally on attack rolls)`,
											className: "min-h-[42px] sm:min-h-[38px] inline-flex items-center px-3 py-1.5 rounded-lg border border-[#D99A32]/50 bg-[#1A1820] text-sm font-mono-tabular font-semibold text-[#E8B95C] whitespace-nowrap select-none",
											children: ["Crit ×", calc.critMultiplier]
										})
									]
								})]
							}, weapon.id);
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-3.5 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-semibold text-slate-100",
								children: "Unarmed Strike"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-slate-400 mt-0.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-slate-200",
										children: [Math.max(1, 1 + getAbilityMod(char.abilities.str)), " bludgeoning"]
									}),
									" ",
									"·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-[#E8B95C]",
										children: ["Crit: ", Math.max(1, 1 + getAbilityMod(char.abilities.str)) * 2]
									}),
									" ",
									"· Melee 5 ft"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: rollUnarmedAttackCheck,
										className: "min-h-[42px] sm:min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#D99A32] text-[#111014] hover:bg-[#E5AE4E] text-sm font-mono-tabular font-semibold transition-colors whitespace-nowrap cursor-pointer",
										children: ["Hit ", formatSigned(unarmedBonus)]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => rollUnarmedDamageEvent(false),
										className: "min-h-[42px] sm:min-h-[38px] px-3 py-1.5 rounded-lg border border-[#363140] bg-[#2F2A37] text-sm font-mono-tabular text-slate-100 hover:bg-[#363140] whitespace-nowrap cursor-pointer",
										children: "Roll Dmg"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-testid": "crit-multiplier-label",
										title: "Triggers naturally on Natural 20 or Critical Success",
										className: "min-h-[42px] sm:min-h-[38px] inline-flex items-center px-3 py-1.5 rounded-lg border border-[#D99A32]/50 bg-[#1A1820] text-sm font-mono-tabular font-semibold text-[#E8B95C] whitespace-nowrap select-none",
										children: "Crit ×2"
									})
								]
							})]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#242129] border border-[#363140] rounded-xl overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-display text-sm font-semibold text-slate-100 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-4 h-4 text-[#D99A32]" }), actionRef.title]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 sm:px-5 py-2 divide-y divide-[#363140]",
						children: actionRef.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-medium text-slate-100",
									children: item.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-mono-tabular font-semibold text-[#E8B95C] shrink-0",
									children: item.cost
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-400 mt-0.5",
								children: item.detail
							})]
						}, item.name))
					})]
				})]
			})
		},
		{
			id: "spells",
			countLabel: String(char.spells.length),
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#242129] border border-[#363140] rounded-xl overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#1A1820] border-b border-[#6A32A8]/40 px-4 sm:px-5 py-3 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-base sm:text-lg font-semibold text-[#F1E8D8] flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-[#B587EC]" }), "Spellcasting & Grimoire"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-medium text-[#CEAEF5]",
						children: [SYSTEM_ABILITY_LABELS[char.castingAbility], " Caster"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 sm:p-5 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-[#363140] bg-[#1A1820] p-3 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] font-medium text-[#A99E8D]",
										children: [
											"Modifier (",
											SYSTEM_ABILITY_LABELS[char.castingAbility],
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-xl font-bold text-[#F1E8D8] mt-0.5",
										children: formatSigned(getAbilityMod(char.abilities[char.castingAbility]))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => rollD20Check("Spell Attack", spellStats.spellAttackBonus),
									className: "rounded-xl border border-[#6A32A8]/45 bg-[#1D1030]/60 p-3 text-center hover:border-[#8D54CF] hover:bg-[#2E194D]/70 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] font-medium text-[#CEAEF5]",
										children: "Spell Attack"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-xl font-bold text-[#E8B95C] mt-0.5",
										children: formatSigned(spellStats.spellAttackBonus)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-[#363140] bg-[#1A1820] p-3 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] font-medium text-[#A99E8D]",
										children: "Save DC"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-xl font-bold text-[#CEAEF5] mt-0.5",
										children: spellStats.spellSaveDc
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-base sm:text-lg font-semibold text-[#F1E8D8]",
								children: "Spell Slots & Resources"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onUpdateCharacter({
									...char,
									spellSlots: char.spellSlots.map((s) => ({
										...s,
										used: 0
									}))
								}),
								className: "min-h-[36px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-[#D4C8B4] hover:text-[#CEAEF5] hover:bg-[#2E194D]/60 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), "Rest / Restore Slots"]
							})]
						}), char.spellSlots.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-3 pt-1",
							children: char.spellSlots.map((slot) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-[#363140] rounded-lg px-3 py-2 bg-[#1A1820]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-[#A99E8D] mb-1.5",
									children: [
										char.system === "pf2e" ? "Rank" : "Level",
										" ",
										slot.level,
										" (",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular text-[#CEAEF5]",
											children: [
												slot.max - slot.used,
												"/",
												slot.max
											]
										}),
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1.5",
									children: Array.from({ length: slot.max }).map((_, i) => {
										const isUsed = i < slot.used;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Toggle Level ${slot.level} Slot ${i + 1}`,
											onClick: () => toggleSlotUsed(slot.level, i),
											className: `w-8 h-8 rounded-md border transition-all cursor-pointer ${isUsed ? "bg-[#111014] border-[#363140]" : "bg-[#6A32A8] border-[#8D54CF] shadow-[0_0_8px_rgba(106,50,168,0.45)]"}`
										}, i);
									})
								})]
							}, slot.level))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#A99E8D]",
							children: "No leveled spell slots tracked for this character."
						})] }),
						char.spells.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-4 border-t border-[#363140] space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-semibold text-[#F1E8D8]",
								children: "Prepared & Known Spells"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-[#363140] rounded-lg border border-[#363140] overflow-hidden",
								children: char.spells.map((sp) => {
									const selected = activeSpell?.id === sp.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setSelectedSpellId(sp.id);
											setCastLevel(sp.baseLevel);
										},
										className: `w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors ${selected ? "bg-[#2E194D]/75 border-l-2 border-l-[#8D54CF]" : "bg-[#1A1820] hover:bg-[#2F2A37]/70"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm font-semibold text-[#F1E8D8] truncate",
												children: sp.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs text-[#A99E8D] truncate mt-0.5",
												children: [
													sp.baseLevel === 0 ? "Cantrip" : `${char.system === "pf2e" ? "Rank" : "Level"} ${sp.baseLevel}`,
													" ",
													"· ",
													sp.school,
													" · ",
													sp.castingTime,
													" · ",
													sp.range,
													sp.concentration ? " · Concentration" : ""
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-mono-tabular font-semibold text-[#CEAEF5] shrink-0",
											children: sp.saveType === "Attack" ? formatSigned(spellStats.spellAttackBonus) : sp.saveType ? `${sp.saveType} DC ${spellStats.spellSaveDc}` : "Effect"
										})]
									}, sp.id);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-4 border-t border-[#363140] space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-sm font-semibold text-[#F1E8D8] flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-[#B587EC]" }), "Automated Spellcasting Calculator"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-[#A99E8D]",
									children: [
										"Live ",
										SYSTEM_SHORT_LABELS[char.system],
										" Scaling"
									]
								})]
							}), activeSpell && spellCalc ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs text-slate-500 dark:text-slate-400",
													children: "Selected Spell"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													"aria-label": "Selected Spell",
													value: activeSpell.id,
													onChange: (e) => {
														const next = char.spells.find((s) => s.id === e.target.value);
														setSelectedSpellId(e.target.value);
														if (next) setCastLevel(next.baseLevel);
													},
													className: "mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100",
													children: char.spells.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
														value: sp.id,
														children: [
															sp.name,
															" (",
															sp.baseLevel === 0 ? "Cantrip" : `${char.system === "pf2e" ? "R" : "L"}${sp.baseLevel}`,
															")"
														]
													}, sp.id))
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs text-slate-500 dark:text-slate-400",
													children: char.system === "pf2e" ? "Heighten Rank" : "Cast Slot Level"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													"aria-label": "Cast Slot Level",
													value: effectiveCastLevel,
													disabled: activeSpell.baseLevel === 0,
													onChange: (e) => setCastLevel(Number(e.target.value)),
													className: "mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono-tabular text-slate-900 dark:text-slate-100 disabled:opacity-50",
													children: Array.from({ length: Math.max(5, maxSlotLevel) - activeSpell.baseLevel + 1 }, (_, idx) => activeSpell.baseLevel + idx).map((lvl) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: lvl,
														children: lvl === 0 ? char.system === "pf2e" ? `Auto-Rank ${Math.max(1, Math.ceil(char.level / 2))} (Cantrip)` : "Cantrip" : `${char.system === "pf2e" ? "Rank" : "Level"} ${lvl}`
													}, lvl))
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs text-slate-500 dark:text-slate-400",
													children: "Target Modifier"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													"aria-label": "Target Resistance",
													value: targetResistance,
													onChange: (e) => setTargetResistance(e.target.value),
													className: "mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "normal",
															children: "Standard Save (1×)"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "resistant",
															children: "Resistant / Evasion (½×)"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "vulnerable",
															children: "Vulnerable / Crit Fail (2×)"
														})
													]
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-slate-500 dark:text-slate-400 mr-1",
												children: "Focus / Item Potency:"
											}), [
												0,
												1,
												2,
												3
											].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setPotencyBonus(p),
												className: `min-h-[34px] min-w-[36px] px-2.5 py-1 rounded-md text-xs font-mono-tabular border ${potencyBonus === p ? "bg-[#6A32A8] text-[#F1E8D8] border-[#8D54CF]" : "border-[#363140] text-[#D4C8B4] hover:border-[#6A32A8]"}`,
												children: ["+", p]
											}, p))]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-[#A99E8D]",
											children: spellCalc.notes
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-lg bg-[#1A1820] border border-[#6A32A8]/35",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-[#A99E8D]",
												children: activeSpell.saveType === "Attack" ? "Spell Attack" : "Effective Save DC"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-mono-tabular text-xl font-semibold text-[#F1E8D8] mt-0.5",
												children: activeSpell.saveType === "Attack" ? formatSigned(spellCalc.spellAttackBonus) : `DC ${spellCalc.effectiveDc}`
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-[#A99E8D]",
												children: "Scaled Dice"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-mono-tabular text-xl font-semibold text-[#CEAEF5] mt-0.5",
												children: spellCalc.scaledDiceFormula
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-[#A99E8D]",
												children: "Expected Avg"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-mono-tabular text-xl font-semibold text-[#F1E8D8] mt-0.5",
												children: spellCalc.avgTotal || "—"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-[#A99E8D]",
												children: "Range / Min–Max"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-mono-tabular text-sm font-medium text-[#D4C8B4] mt-1.5",
												children: spellCalc.maxTotal > 0 ? `${spellCalc.minTotal}–${spellCalc.maxTotal} · ${activeSpell.range}` : activeSpell.range
											})] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-[#D4C8B4] max-w-xl",
											children: activeSpell.description
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2 shrink-0",
											children: [
												activeSpell.saveType === "Attack" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: handleRollSpellAttack,
													className: "min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1A1820] border border-[#6A32A8]/60 text-[#CEAEF5] hover:bg-[#2E194D] text-sm font-mono-tabular font-medium transition-colors whitespace-nowrap",
													children: ["Hit ", formatSigned(spellCalc.spellAttackBonus)]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleCastSpell(false),
													className: "min-h-[44px] inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#6A32A8] hover:bg-[#7D42BF] text-[#F1E8D8] font-medium text-sm shadow-[0_0_14px_rgba(106,50,168,0.4)] transition-all whitespace-nowrap cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-4 h-4 text-[#E8B95C]" }), "Cast & Roll"]
												}),
												spellCalc.scaledDiceFormula && spellCalc.scaledDiceFormula !== "Effect Only" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"data-testid": "crit-multiplier-label",
													title: "Triggers naturally on Spell Attack Natural 20 or Critical Success",
													className: "min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E85B24]/60 bg-[#361509] text-[#FA9466] font-mono-tabular font-semibold text-sm whitespace-nowrap select-none",
													children: "Crit ×2"
												})
											]
										})]
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-slate-500 dark:text-slate-400",
								children: "No spells prepared. Add spells from the Rules Compendium or Character Editor."
							})]
						})
					]
				})]
			})
		},
		{
			id: "inventory",
			countLabel: String(sheetInventory.length),
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#242129] border border-[#363140] rounded-xl overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-base sm:text-lg font-semibold text-slate-100 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Backpack, { className: "w-5 h-5 text-[#D99A32]" }), "Equipment & Inventory"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-slate-400",
						children: "Equipping armor, shields, or weapons updates AC & Actions live"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-4 sm:p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentManagerPanel, {
						system: char.system,
						items: sheetInventory,
						goldPieces: char.goldPieces ?? 0,
						currentAc: ac.standard,
						initialOpenAddDrawer: openAddDrawerOnMount,
						onChangeInventory: (nextItems, nextGold) => {
							onUpdateCharacter(syncCharacterSheetFromInventory(char, nextItems, nextGold));
						}
					}, `${char.id}-${openAddDrawerOnMount ? "add" : "view"}`)
				})]
			})
		},
		{
			id: "features",
			countLabel: String(char.features.length + (char.feats?.length ?? 0)),
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#242129] border border-[#363140] rounded-xl overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-base sm:text-lg font-semibold text-slate-100",
						children: "Features & Traits"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-slate-400",
						children: [
							char.ancestry,
							" · ",
							char.className,
							char.system !== "pf1e" && char.subclassName && !char.className.includes(char.subclassName) ? ` (${char.subclassName})` : ""
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: openEditCharacter,
						className: "min-h-[36px] px-3 py-1 rounded-lg border border-[#363140] bg-[#2F2A37] text-xs font-medium text-slate-100 hover:bg-[#363140] whitespace-nowrap cursor-pointer",
						children: "Edit Features"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 sm:p-5 space-y-4",
					children: [
						char.feats && char.feats.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border border-[#363140] bg-[#1A1820] p-3.5 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-semibold text-[#E8B95C] mb-1",
								children: "Feats"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-slate-200",
								children: char.feats.join(" · ")
							})]
						}),
						char.languages && char.languages.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border border-[#363140] bg-[#1A1820] p-3.5 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-semibold text-[#E8B95C] mb-1",
								children: "Languages"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-slate-200",
								children: char.languages.join(", ")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-[#363140]",
							children: char.features.length > 0 ? char.features.map((feat, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-slate-100",
										children: feat.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-[#E8B95C] shrink-0",
										children: feat.source
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-slate-300 mt-1",
									children: feat.summary
								})]
							}, i)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "py-4 text-sm text-slate-400",
								children: "No class or ancestry features recorded yet."
							})
						})
					]
				})]
			})
		},
		{
			id: "description",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#242129] border border-[#363140] rounded-xl overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-base sm:text-lg font-semibold text-slate-100 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 text-[#D99A32]" }), "Description & Notes"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-400",
						children: "Background, biography, appearance, and campaign journal"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: openEditCharacter,
						className: "min-h-[36px] px-3 py-1 rounded-lg border border-[#363140] bg-[#2F2A37] text-xs font-medium text-slate-100 hover:bg-[#363140] whitespace-nowrap cursor-pointer",
						children: "Edit Biography"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 sm:p-5 space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-lg border border-[#363140] bg-[#1A1820] p-3.5 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Ancestry / Species"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium text-slate-900 dark:text-slate-100 mt-0.5",
								children: char.ancestry
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Class"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-medium text-slate-900 dark:text-slate-100 mt-0.5",
								children: [
									char.className,
									" (Lvl ",
									char.level,
									")"
								]
							})] }),
							char.biographical?.background && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Background"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium text-slate-900 dark:text-slate-100 mt-0.5",
								children: char.biographical.background
							})] }),
							char.biographical?.alignment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Alignment"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium text-slate-900 dark:text-slate-100 mt-0.5",
								children: char.biographical.alignment
							})] }),
							char.biographical?.originFeat && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Origin Feat"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium text-slate-900 dark:text-slate-100 mt-0.5",
								children: char.biographical.originFeat
							})] }),
							char.biographical?.deity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Deity"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium text-slate-900 dark:text-slate-100 mt-0.5",
								children: char.biographical.deity
							})] }),
							char.biographical?.homeland && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Homeland"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium text-slate-900 dark:text-slate-100 mt-0.5",
								children: char.biographical.homeland
							})] }),
							char.biographical?.age && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Age"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium text-slate-900 dark:text-slate-100 mt-0.5",
								children: char.biographical.age
							})] }),
							char.biographical?.height && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Height"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium text-slate-900 dark:text-slate-100 mt-0.5",
								children: char.biographical.height
							})] }),
							char.biographical?.weight && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Weight"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium text-slate-900 dark:text-slate-100 mt-0.5",
								children: char.biographical.weight
							})] }),
							char.biographical?.size && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Size"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium text-slate-900 dark:text-slate-100 mt-0.5",
								children: char.biographical.size
							})] }),
							char.biographical?.favoredClassBonus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 dark:text-slate-400",
								children: "Favored Class"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium text-slate-900 dark:text-slate-100 mt-0.5",
								children: char.biographical.favoredClassBonus === "hp" ? "+1 HP / Level" : "+1 Skill Rank / Level"
							})] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-semibold text-slate-700 dark:text-slate-300",
							children: "Character & Session Notes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 6,
							value: char.notes,
							onChange: (e) => onUpdateCharacter({
								...char,
								notes: e.target.value
							}),
							placeholder: "Track allies, quests, personality traits, bonds, flaws, and session notes...",
							className: "mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400"
						})]
					})]
				})]
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: showPrintSheet ? "no-print space-y-5" : "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-[#1A1820] border border-[#363140] rounded-xl px-3.5 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-xs text-[#D4C8B4]",
					children: [
						"Select editions or switch characters from the",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-[#E8B95C]",
							children: "MythosForge"
						}),
						" ",
						"menu"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: openEditCharacter,
							className: "min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#B587EC]/60 bg-[#242129] text-[#B587EC] hover:bg-[#2F2A37] transition-colors whitespace-nowrap cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4 shrink-0" }), "Edit Character"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowLevelUp(true),
							className: "min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#D99A32] text-[#111014] hover:bg-[#E8B95C] transition-colors whitespace-nowrap cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleArrowUp, { className: "w-4 h-4 shrink-0" }), "Level Up"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowPrintSheet(true),
							className: "min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#363140] bg-[#242129] text-slate-100 hover:bg-[#2F2A37] whitespace-nowrap cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4 shrink-0" }), "Print Sheet"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onSpawnToMap(char),
							className: "min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#363140] bg-[#242129] text-slate-200 hover:bg-[#2F2A37] whitespace-nowrap cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-4 h-4 shrink-0" }), "Send to Map"]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mf-card rounded-xl overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative border-b border-[#D99A32]/30 px-3.5 sm:px-5 py-3.5 flex items-center justify-between gap-2.5 sm:gap-3 overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RealmBannerBackdrop, {
							imageSrc: MYTHOS_REALM_ART.characterHall,
							tone: "gold",
							variant: "header",
							objectPosition: "object-right"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GildedCorners, {
							tone: "gold",
							size: "sm"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-[#E8B95C]/70 bg-[#1B1723] shadow-[0_0_18px_rgba(217,154,50,0.3)] shrink-0 flex items-center justify-center",
								children: char.portraitUrl && !portraitFailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: char.portraitUrl,
									alt: `${char.name} character portrait`,
									referrerPolicy: "no-referrer",
									onError: () => setPortraitFailed(true),
									className: "w-full h-full object-cover"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-base sm:text-xl font-semibold text-[#E8B95C]",
									children: char.name.slice(0, 2).toUpperCase()
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] sm:text-xs font-semibold text-[#F2CA74] truncate drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]",
										children: [
											SYSTEM_LABELS[char.system],
											" · ",
											pbDisplay
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-lg sm:text-2xl font-bold tracking-tight mf-title-gold truncate",
										children: char.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs sm:text-sm text-[#E5DAC6] truncate drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]",
										children: [
											"Lvl ",
											char.level,
											" ",
											char.ancestry,
											" · ",
											char.className,
											char.system !== "pf1e" && char.subclassName && !char.className.includes(char.subclassName) ? ` (${char.subclassName})` : ""
										]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 flex items-center gap-1.5 sm:gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								title: "Short Rest",
								"aria-label": "Short Rest",
								onClick: handleShortRest,
								className: "min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-0 inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg border border-[#363140] bg-[#242129] text-xs font-medium text-slate-100 hover:bg-[#2F2A37] whitespace-nowrap cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#E8B95C]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Short Rest"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								title: "Long Rest",
								"aria-label": "Long Rest",
								onClick: handleLongRest,
								className: "min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-0 inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg border border-[#363140] bg-[#242129] text-xs font-medium text-slate-100 hover:bg-[#2F2A37] whitespace-nowrap cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#B587EC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Long Rest"
								})]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3.5 sm:p-5 space-y-3 sm:space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "col-span-4 lg:col-span-2 lg:order-2 rounded-xl border border-[#363140] bg-[#1A1820] p-2.5 sm:p-3 flex flex-col justify-between",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] font-medium text-slate-400 flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3.5 h-3.5 text-rose-400" }), "Hit Points"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-baseline gap-1 font-mono-tabular",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-lg sm:text-xl font-bold text-slate-100",
														children: char.hp.current
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs text-slate-400",
														children: ["/ ", char.hp.max]
													}),
													char.hp.temp > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-semibold text-[#B587EC]",
														children: ["+", char.hp.temp]
													})
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full h-1.5 rounded-full bg-[#2F2A37] overflow-hidden my-1.5 sm:my-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `h-full transition-all duration-200 ${hpPct > 50 ? "bg-emerald-500" : hpPct > 25 ? "bg-[#D99A32]" : "bg-rose-500"}`,
												style: { width: `${hpPct}%` }
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-4 gap-1.5",
											children: [
												{
													label: "-5",
													delta: -5,
													aria: "Damage 5 HP"
												},
												{
													label: "-1",
													delta: -1,
													aria: "Damage 1 HP"
												},
												{
													label: "+1",
													delta: 1,
													aria: "Heal 1 HP"
												},
												{
													label: "+5",
													delta: 5,
													aria: "Heal 5 HP"
												}
											].map((btn) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": btn.aria,
												onClick: () => adjustHp(btn.delta),
												className: "min-h-[36px] sm:min-h-[34px] rounded-md border border-[#363140] bg-[#242129] text-xs font-mono-tabular font-semibold text-slate-100 hover:bg-[#2F2A37] cursor-pointer",
												children: btn.label
											}, btn.label))
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "lg:order-1 rounded-xl border border-[#363140] bg-[#1A1820] p-2 sm:p-3 flex flex-col justify-between text-center sm:text-left",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] sm:text-[11px] font-medium text-slate-400 truncate",
											children: "AC"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-baseline justify-center sm:justify-start gap-1 mt-0.5 sm:mt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-tabular text-xl sm:text-2xl font-bold text-slate-100",
												children: ac.standard
											}), char.system === "pf1e" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "hidden sm:inline font-mono-tabular text-[11px] text-slate-400",
												children: [
													"T",
													ac.touch,
													"/FF",
													ac.flatFooted
												]
											})]
										}),
										char.system === "pf2e" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => onUpdateCharacter({
												...char,
												armor: {
													...char.armor,
													shieldRaised: !char.armor.shieldRaised
												}
											}),
											className: `mt-0.5 text-center sm:text-left text-[10px] sm:text-[11px] font-semibold underline-offset-2 hover:underline truncate cursor-pointer ${char.armor.shieldRaised ? "text-emerald-400" : "text-slate-400"}`,
											children: char.armor.shieldRaised ? "Shield +2" : "Raise +2"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] sm:text-[11px] text-slate-400 capitalize mt-0.5 truncate",
											children: char.armor.category
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => rollD20Check("Initiative", initiativeBonus),
									className: "lg:order-3 rounded-xl border border-[#363140] bg-[#1A1820] p-2 sm:p-3 text-center sm:text-left flex flex-col justify-between hover:border-[#D99A32] transition-colors cursor-pointer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] sm:text-[11px] font-medium text-slate-400 truncate",
											children: "Init"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular text-xl sm:text-2xl font-bold text-[#E8B95C] mt-0.5 sm:mt-1",
											children: formatSigned(initiativeBonus)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] sm:text-[11px] text-slate-400 mt-0.5 truncate",
											children: "Roll"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "lg:order-4 rounded-xl border border-[#363140] bg-[#1A1820] p-2 sm:p-3 flex flex-col justify-between text-center sm:text-left",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] sm:text-[11px] font-medium text-slate-400 truncate",
											children: "Speed"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular text-lg sm:text-xl font-bold text-slate-100 mt-0.5 sm:mt-1",
											children: [effectiveSpeed, "ft"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] sm:text-[11px] font-mono-tabular text-slate-400 mt-0.5 truncate",
											children: ["DC ", spellStats.spellSaveDc]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: toggleHeroOrInspiration,
									className: "lg:order-5 rounded-xl border border-[#363140] bg-[#1A1820] p-2 sm:p-3 text-center sm:text-left flex flex-col justify-between hover:border-[#D99A32] transition-colors cursor-pointer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] sm:text-[11px] font-medium text-slate-400 truncate",
											children: char.system === "pf2e" ? "Hero Pts" : "Insp"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular text-lg sm:text-2xl font-bold text-[#E8B95C] mt-0.5 sm:mt-1",
											children: char.system === "pf2e" ? `${char.heroPoints}/3` : char.heroPoints > 0 ? "On" : "Off"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] sm:text-[11px] text-slate-400 mt-0.5 truncate",
											children: "Toggle"
										})
									]
								})
							]
						}),
						char.system === "5e-2014" && dnd5eStats && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-testid": "dnd5e-combat-stats-strip",
							className: "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2 pt-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "Passive (Perc · Inv · Ins)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-mono-tabular text-base font-bold text-slate-100 whitespace-nowrap",
										children: [
											passiveSenses.perception,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-normal text-slate-400",
												children: [
													"/ ",
													passiveSenses.investigation,
													" / ",
													passiveSenses.insight
												]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "Hit Dice Pool"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-base font-bold text-[#E8B95C]",
										children: dnd5eStats.hitDiceSummary
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "Carry Capacity"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-mono-tabular text-base font-bold text-slate-100",
										children: [
											dnd5eStats.carryCapacityLb,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-normal text-slate-400",
												children: "lb"
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "Effective Speed"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-testid": "dnd5e-effective-speed",
										className: `font-mono-tabular text-base font-bold ${dnd5eStats.effectiveSpeed === 0 ? "text-rose-400" : dnd5eStats.effectiveSpeed < char.speed ? "text-amber-400" : dnd5eStats.effectiveSpeed > char.speed ? "text-emerald-400" : "text-slate-100"}`,
										children: [
											dnd5eStats.effectiveSpeed,
											" ft",
											dnd5eStats.conditions.speedZero && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-normal text-rose-300 ml-1",
												children: "(Halted)"
											}),
											!dnd5eStats.conditions.speedZero && dnd5eStats.conditions.halfSpeed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-normal text-amber-300 ml-1",
												children: "(Half)"
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: dnd5eStats.conditions.exhaustionLevel >= 4 ? `Exhaustion ${dnd5eStats.conditions.exhaustionLevel} Max HP` : "Exhaustion (0–6)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										"data-testid": "dnd5e-exhaustion-status",
										className: `font-mono-tabular text-base font-bold ${dnd5eStats.conditions.exhaustionLevel >= 4 ? "text-rose-400" : dnd5eStats.conditions.exhaustionLevel > 0 ? "text-amber-400" : "text-slate-100"}`,
										children: dnd5eStats.conditions.exhaustionLevel >= 6 ? "Tier 6 · Death" : dnd5eStats.conditions.exhaustionLevel >= 4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											"HP ",
											dnd5eStats.effectiveMaxHp,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-normal text-slate-400",
												children: [
													"(Base ",
													char.hp.max,
													")"
												]
											})
										] }) : `Tier ${dnd5eStats.conditions.exhaustionLevel} / 6`
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: dnd5eStats.auraOfProtectionBonus > 0 ? "Aura of Protection" : "Concentration"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-base font-bold text-[#B587EC]",
										children: dnd5eStats.auraOfProtectionBonus > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											"+",
											dnd5eStats.auraOfProtectionBonus,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-normal text-slate-400",
												children: "All Saves"
											})
										] }) : dnd5eStats.conditions.isConcentrating ? "Active" : dnd5eStats.conditions.isIncapacitated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-rose-400",
											children: "Broken"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-400 font-normal text-xs",
											children: "Ready"
										})
									})]
								})
							]
						}),
						char.system === "5e-2024" && dnd55eStats && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-testid": "dnd55e-combat-stats-strip",
							className: "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2 pt-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "Passive (Perc · Inv · Ins)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-mono-tabular text-base font-bold text-slate-100 whitespace-nowrap",
										children: [
											passiveSenses.perception,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-normal text-slate-400",
												children: [
													"/ ",
													passiveSenses.investigation,
													" / ",
													passiveSenses.insight
												]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "Hit Dice Pool"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-base font-bold text-[#E8B95C]",
										children: dnd55eStats.hitDiceSummary
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "Carry Capacity"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-mono-tabular text-base font-bold text-slate-100",
										children: [
											dnd55eStats.carryCapacityLb,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-normal text-slate-400",
												children: "lb"
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "Effective Speed"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-testid": "dnd55e-effective-speed",
										className: `font-mono-tabular text-base font-bold whitespace-nowrap ${dnd55eStats.effectiveSpeed === 0 ? "text-rose-400" : dnd55eStats.effectiveSpeed < char.speed ? "text-amber-400" : dnd55eStats.effectiveSpeed > char.speed ? "text-emerald-400" : "text-slate-100"}`,
										children: [
											dnd55eStats.effectiveSpeed,
											" ft",
											dnd55eStats.conditions.speedZero && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-normal text-rose-300 ml-1",
												children: "(Halted)"
											}),
											!dnd55eStats.conditions.speedZero && dnd55eStats.conditions.speedPenaltyFt > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-normal text-amber-300 ml-1",
												children: [
													"(-",
													dnd55eStats.conditions.speedPenaltyFt,
													")"
												]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "Exhaustion (0–6)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										"data-testid": "dnd55e-exhaustion-status",
										className: `font-mono-tabular text-base font-bold whitespace-nowrap ${dnd55eStats.conditions.exhaustionLevel >= 6 ? "text-rose-400" : dnd55eStats.conditions.exhaustionLevel > 0 ? "text-amber-400" : "text-slate-100"}`,
										children: dnd55eStats.conditions.exhaustionLevel >= 6 ? "Lvl 6 · Death" : dnd55eStats.conditions.exhaustionLevel > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											"-",
											dnd55eStats.conditions.d20Penalty,
											" d20",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-normal text-slate-400",
												children: [
													"· -",
													dnd55eStats.conditions.speedPenaltyFt,
													" ft"
												]
											})
										] }) : "Level 0 / 6"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: dnd55eStats.auraOfProtectionBonus > 0 ? "Aura of Protection" : dnd55eStats.isBloodied ? "Combat State" : "Concentration"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-base font-bold text-[#B587EC] whitespace-nowrap",
										children: dnd55eStats.auraOfProtectionBonus > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											"+",
											dnd55eStats.auraOfProtectionBonus,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-normal text-slate-400",
												children: "All Saves"
											})
										] }) : dnd55eStats.isBloodied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-rose-400",
											children: "Bloodied"
										}) : dnd55eStats.conditions.isConcentrating ? "Active" : dnd55eStats.conditions.isIncapacitated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-rose-400",
											children: "Broken"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-400 font-normal text-xs",
											children: "Ready"
										})
									})]
								})
							]
						}),
						char.system === "pf1e" && pf1eStats && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-testid": "pf1e-combat-stats-strip",
							className: "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2 pt-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => rollD20Check("Combat Maneuver (CMB)", pf1eStats.cmb),
									className: "rounded-lg border border-[#363140] bg-[#1A1820] hover:border-[#D99A32] px-3 py-2 text-left transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "CMB · Roll"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-base font-bold text-[#E8B95C]",
										children: formatSigned(pf1eStats.cmb)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "CMD / Flat-Footed"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-mono-tabular text-base font-bold text-slate-100",
										children: [
											pf1eStats.cmd,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-normal text-slate-400",
												children: ["/ FF ", pf1eStats.flatFootedCmd]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "Touch / Flat-Footed AC"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-mono-tabular text-base font-bold text-slate-100",
										children: [
											"T ",
											ac.touch,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-normal text-slate-400",
												children: ["/ FF ", ac.flatFooted]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => rollD20Check("Concentration Check", pf1eStats.concentrationBonus),
									className: "rounded-lg border border-[#363140] bg-[#1A1820] hover:border-[#B587EC] px-3 py-2 text-left transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: [
											"Concentration (CL ",
											pf1eStats.casterLevel,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-base font-bold text-[#B587EC]",
										children: formatSigned(pf1eStats.concentrationBonus)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "Armor Check Penalty"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-base font-bold text-slate-100",
										children: pf1eStats.armorCheckPenalty
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "Arcane Spell Failure"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-mono-tabular text-base font-bold text-slate-100",
										children: [pf1eStats.arcaneSpellFailure, "%"]
									})]
								})
							]
						}),
						char.system === "pf2e" && pf2eStats && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-testid": "pf2e-combat-stats-strip",
							className: "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2 pt-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => rollD20Check("Perception (Initiative)", pf2eStats.initiativeBonus),
									className: "rounded-lg border border-[#363140] bg-[#1A1820] hover:border-[#D99A32] px-3 py-2 text-left transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: [
											"Perception (",
											RANK_LABELS[pf2eStats.perceptionRank],
											") · Roll"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-mono-tabular text-base font-bold text-[#E8B95C]",
										children: [formatSigned(pf2eStats.perceptionBonus), pf2eStats.initiativeBonus !== pf2eStats.perceptionBonus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-normal text-slate-400 ml-1",
											children: [
												"(Init ",
												formatSigned(pf2eStats.initiativeBonus),
												")"
											]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: [
											"Class DC (",
											RANK_LABELS[pf2eStats.classDcRank],
											" · ",
											SYSTEM_ABILITY_LABELS[pf2eStats.keyAbility],
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-mono-tabular text-base font-bold text-slate-100",
										children: ["DC ", pf2eStats.classDc]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "Actions / Turn"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `font-mono-tabular text-base font-bold ${pf2eStats.actionsPerTurn < 3 ? "text-rose-400" : pf2eStats.actionsPerTurn > 3 ? "text-emerald-400" : "text-[#B587EC]"}`,
										children: [
											pf2eStats.actionsPerTurn,
											" ◆",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-normal text-slate-400",
												children: pf2eStats.conditions.isIncapacitated ? "(Incap)" : pf2eStats.conditions.isQuickened ? "(Quickened)" : pf2eStats.conditions.slowedValue > 0 ? `(Slowed ${pf2eStats.conditions.slowedValue})` : "+ 1 ↺"
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: cycleFocusPoints,
									title: "Click to spend Focus Point (cycles back to full on Refocus)",
									className: "rounded-lg border border-[#363140] bg-[#1A1820] hover:border-[#B587EC] px-3 py-2 text-left transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "Focus Pool · Tap"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono-tabular text-base font-bold text-[#B587EC]",
										children: pf2eStats.focusMax > 0 ? `${pf2eStats.focusCurrent} / ${pf2eStats.focusMax}` : "0 / 0"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: "Bulk Limit"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-mono-tabular text-base font-bold text-slate-100",
										children: [
											pf2eStats.encumberedBulk,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-normal text-slate-400",
												children: ["/ Max ", pf2eStats.maxBulk]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
										children: pf2eStats.drainedHpLoss > 0 ? `Drained Max HP (-${pf2eStats.drainedHpLoss})` : "Dying / Wounded"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `font-mono-tabular text-base font-bold ${pf2eStats.dyingValue > 0 || pf2eStats.drainedHpLoss > 0 ? "text-rose-400" : "text-slate-100"}`,
										children: pf2eStats.drainedHpLoss > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											pf2eStats.effectiveMaxHp,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-normal text-slate-400",
												children: [
													"(Base ",
													char.hp.max,
													")"
												]
											})
										] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											"D ",
											pf2eStats.dyingValue,
											"/",
											pf2eStats.maxDying,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-normal text-slate-400",
												children: ["· W ", pf2eStats.woundedValue]
											})
										] })
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 border-t border-[#363140] space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-medium text-slate-400 mr-1 shrink-0",
												children: "Conditions:"
											}),
											SYSTEM_CONDITIONS[char.system].map((condName) => {
												const active = char.conditions.find((c) => c.name === condName);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => toggleCondition(condName),
													className: `min-h-[38px] sm:min-h-[30px] px-2.5 py-1 rounded-md text-xs font-medium transition-colors border whitespace-nowrap shrink-0 cursor-pointer ${active ? "bg-[#D99A32] text-[#111014] border-[#E8B95C] font-bold" : "bg-[#2F2A37] text-slate-200 border-[#363140] hover:bg-[#363140]"}`,
													children: [condName, active?.value && active.value > 1 ? ` ${active.value}` : ""]
												}, condName);
											}),
											char.conditions.filter((c) => !SYSTEM_CONDITIONS[char.system].includes(c.name)).map((cond) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => toggleCondition(cond.name),
												title: "Click to remove condition",
												className: "min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-[#D99A32] text-[#111014] border border-[#E8B95C] whitespace-nowrap shrink-0 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [cond.name, cond.value && cond.value > 1 ? ` (${cond.value})` : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })]
											}, cond.name)),
											char.system === "5e-2014" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"data-testid": "dnd5e-all-conditions-btn",
												onClick: () => setShowAllDnd5eConditions((v) => !v),
												className: "min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border border-[#D99A32]/60 bg-[#1A1820] text-[#E8B95C] hover:bg-[#2F2A37] whitespace-nowrap shrink-0 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"All Conditions (",
													DND5E_2014_CONDITIONS_CATALOG.length,
													")"
												] }), showAllDnd5eConditions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5" })]
											}),
											char.system === "5e-2024" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"data-testid": "dnd55e-all-conditions-btn",
												onClick: () => setShowAllDnd55eConditions((v) => !v),
												className: "min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border border-[#D99A32]/60 bg-[#1A1820] text-[#E8B95C] hover:bg-[#2F2A37] whitespace-nowrap shrink-0 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"All Conditions (",
													DND5E_2024_CONDITIONS_CATALOG.length,
													")"
												] }), showAllDnd55eConditions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5" })]
											}),
											char.system === "pf1e" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"data-testid": "pf1e-all-conditions-btn",
												onClick: () => setShowAllPf1eConditions((v) => !v),
												className: "min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border border-[#D99A32]/60 bg-[#1A1820] text-[#E8B95C] hover:bg-[#2F2A37] whitespace-nowrap shrink-0 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"All Conditions (",
													PF1E_CONDITIONS_CATALOG.length,
													")"
												] }), showAllPf1eConditions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5" })]
											}),
											char.system === "pf2e" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"data-testid": "pf2e-all-conditions-btn",
												onClick: () => setShowAllPf2eConditions((v) => !v),
												className: "min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border border-[#D99A32]/60 bg-[#1A1820] text-[#E8B95C] hover:bg-[#2F2A37] whitespace-nowrap shrink-0 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"All Conditions (",
													PF2E_CONDITIONS_CATALOG.length,
													")"
												] }), showAllPf2eConditions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5" })]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-2 shrink-0",
										children: char.system === "pf2e" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2 text-xs text-slate-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Target DC" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												value: targetDc,
												onChange: (e) => setTargetDc(Number(e.target.value) || 15),
												className: "w-16 min-h-[38px] sm:min-h-[32px] px-2 py-1 rounded-md border border-[#363140] bg-[#1A1820] font-mono-tabular text-sm text-slate-100"
											})]
										}) : char.system === "5e-2014" || char.system === "5e-2024" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full sm:w-auto grid grid-cols-3 sm:flex items-center gap-1 p-0.5 rounded-lg bg-[#1A1820] border border-[#363140]",
											children: [
												"normal",
												"adv",
												"dis"
											].map((mode) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setAdvantageMode(mode),
												className: `min-h-[38px] sm:min-h-[30px] px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${advantageMode === mode ? "bg-[#D99A32] text-[#111014]" : "text-slate-300 hover:text-white"}`,
												children: mode === "adv" ? "Advantage" : mode === "dis" ? "Disadv" : "Normal"
											}, mode))
										}) : null
									})]
								}),
								char.system === "5e-2014" && showAllDnd5eConditions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-testid": "dnd5e-conditions-drawer",
									className: "rounded-xl border border-[#363140] bg-[#1A1820] overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-3.5 py-2.5 bg-[#111014] border-b border-[#363140] flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-display font-semibold text-[#E8B95C]",
											children: [
												"D&D 5e (2014) Conditions Reference (",
												DND5E_2014_CONDITIONS_CATALOG.length,
												") · PHB Appendix A"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative w-full sm:w-56",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: dnd5eConditionFilter,
												onChange: (e) => setDnd5eConditionFilter(e.target.value),
												placeholder: "Filter 5e conditions...",
												"aria-label": "Filter 5e conditions",
												className: "w-full min-h-[34px] pl-8 pr-2.5 py-1 rounded-md border border-[#363140] bg-[#242129] text-xs text-slate-100 placeholder:text-slate-400"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-80 overflow-y-auto",
										children: filteredDnd5eConditions.map((entry) => {
											const active = char.conditions.find((c) => c.name === entry.name);
											const activeExTier = entry.name === "Exhaustion" && active?.value ? DND5E_2014_EXHAUSTION_TIERS[active.value] : null;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"data-testid": `dnd5e-condition-item-${entry.id}`,
												className: `rounded-lg border p-2.5 transition-colors flex flex-col justify-between gap-1.5 ${active ? "bg-[#2F2A37] border-[#D99A32]" : "bg-[#242129] border-[#363140] hover:border-slate-500"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => toggleCondition(entry.name),
														className: "text-left flex-1 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: `text-xs font-bold ${active ? "text-[#E8B95C]" : "text-slate-100"}`,
															children: [entry.name, active?.value && entry.valued ? ` ${active.value}` : ""]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-[11px] text-slate-300 leading-snug mt-0.5",
															children: activeExTier && active?.value ? `Tier ${active.value}: ${activeExTier}` : entry.shortEffect
														})]
													}), entry.valued && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1 shrink-0",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"data-testid": `dnd5e-dec-${entry.id}`,
																"aria-label": `Decrease ${entry.name}`,
																onClick: () => adjustConditionValue(entry.name, -1),
																className: "w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer",
																children: "-"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																"data-testid": `dnd5e-val-${entry.id}`,
																className: "font-mono-tabular text-xs font-bold text-[#E8B95C] min-w-[18px] text-center",
																children: active?.value ?? 0
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"data-testid": `dnd5e-inc-${entry.id}`,
																"aria-label": `Increase ${entry.name}`,
																onClick: () => {
																	const maxV = entry.maxValue ?? 6;
																	if ((active?.value ?? 0) < maxV) adjustConditionValue(entry.name, 1);
																},
																className: "w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer",
																children: "+"
															})
														]
													})]
												})
											}, entry.id);
										})
									})]
								}),
								char.system === "5e-2024" && showAllDnd55eConditions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-testid": "dnd55e-conditions-drawer",
									className: "rounded-xl border border-[#363140] bg-[#1A1820] overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-3.5 py-2.5 bg-[#111014] border-b border-[#363140] flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-display font-semibold text-[#E8B95C]",
											children: [
												"D&D 5.5e (2024) Conditions Reference (",
												DND5E_2024_CONDITIONS_CATALOG.length,
												") · PHB Rules Glossary"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative w-full sm:w-56",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: dnd55eConditionFilter,
												onChange: (e) => setDnd55eConditionFilter(e.target.value),
												placeholder: "Filter 5.5e conditions...",
												"aria-label": "Filter 5.5e conditions",
												className: "w-full min-h-[34px] pl-8 pr-2.5 py-1 rounded-md border border-[#363140] bg-[#242129] text-xs text-slate-100 placeholder:text-slate-400"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-80 overflow-y-auto",
										children: filteredDnd55eConditions.map((entry) => {
											const active = char.conditions.find((c) => c.name === entry.name);
											const activeExTier = entry.name === "Exhaustion" && active?.value ? DND5E_2024_EXHAUSTION_TIERS[active.value] : null;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"data-testid": `dnd55e-condition-item-${entry.id}`,
												className: `rounded-lg border p-2.5 transition-colors flex flex-col justify-between gap-1.5 ${active ? "bg-[#2F2A37] border-[#D99A32]" : "bg-[#242129] border-[#363140] hover:border-slate-500"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => toggleCondition(entry.name),
														className: "text-left flex-1 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: `text-xs font-bold ${active ? "text-[#E8B95C]" : "text-slate-100"}`,
															children: [entry.name, active?.value && entry.valued ? ` ${active.value}` : ""]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-[11px] text-slate-300 leading-snug mt-0.5",
															children: activeExTier && active?.value ? `Level ${active.value}: ${activeExTier}` : entry.shortEffect
														})]
													}), entry.valued && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1 shrink-0",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"data-testid": `dnd55e-dec-${entry.id}`,
																"aria-label": `Decrease ${entry.name}`,
																onClick: () => adjustConditionValue(entry.name, -1),
																className: "w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer",
																children: "-"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																"data-testid": `dnd55e-val-${entry.id}`,
																className: "font-mono-tabular text-xs font-bold text-[#E8B95C] min-w-[18px] text-center",
																children: active?.value ?? 0
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"data-testid": `dnd55e-inc-${entry.id}`,
																"aria-label": `Increase ${entry.name}`,
																onClick: () => {
																	const maxV = entry.maxValue ?? 6;
																	if ((active?.value ?? 0) < maxV) adjustConditionValue(entry.name, 1);
																},
																className: "w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer",
																children: "+"
															})
														]
													})]
												})
											}, entry.id);
										})
									})]
								}),
								char.system === "pf1e" && showAllPf1eConditions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-testid": "pf1e-conditions-drawer",
									className: "rounded-xl border border-[#363140] bg-[#1A1820] overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-3.5 py-2.5 bg-[#111014] border-b border-[#363140] flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-display font-semibold text-[#E8B95C]",
											children: [
												"Pathfinder 1e Conditions Reference (",
												PF1E_CONDITIONS_CATALOG.length,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative w-full sm:w-56",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: pf1eConditionFilter,
												onChange: (e) => setPf1eConditionFilter(e.target.value),
												placeholder: "Filter PF1e conditions...",
												"aria-label": "Filter PF1e conditions",
												className: "w-full min-h-[34px] pl-8 pr-2.5 py-1 rounded-md border border-[#363140] bg-[#242129] text-xs text-slate-100 placeholder:text-slate-400"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-80 overflow-y-auto",
										children: filteredPf1eConditions.map((entry) => {
											const active = char.conditions.find((c) => c.name === entry.name);
											const isEnergyDrained = entry.name === "Energy Drained";
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"data-testid": `pf1e-condition-item-${entry.id}`,
												className: `rounded-lg border p-2.5 transition-colors flex flex-col justify-between gap-1.5 ${active ? "bg-[#2F2A37] border-[#D99A32]" : "bg-[#242129] border-[#363140] hover:border-slate-500"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => toggleCondition(entry.name),
														className: "text-left flex-1 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: `text-xs font-bold ${active ? "text-[#E8B95C]" : "text-slate-100"}`,
															children: [entry.name, active?.value && active.value > 1 ? ` (${active.value})` : ""]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-[11px] text-slate-300 leading-snug mt-0.5",
															children: entry.shortEffect
														})]
													}), isEnergyDrained && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1 shrink-0",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"aria-label": "Decrease negative levels",
																onClick: () => adjustConditionValue("Energy Drained", -1),
																className: "w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer",
																children: "-"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-tabular text-xs font-bold text-[#E8B95C] min-w-[18px] text-center",
																children: active?.value ?? 0
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"aria-label": "Increase negative levels",
																onClick: () => adjustConditionValue("Energy Drained", 1),
																className: "w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer",
																children: "+"
															})
														]
													})]
												})
											}, entry.id);
										})
									})]
								}),
								char.system === "pf2e" && showAllPf2eConditions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-testid": "pf2e-conditions-drawer",
									className: "rounded-xl border border-[#363140] bg-[#1A1820] overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-3.5 py-2.5 bg-[#111014] border-b border-[#363140] flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-display font-semibold text-[#E8B95C]",
											children: [
												"Pathfinder 2e Remaster Conditions Reference (",
												PF2E_CONDITIONS_CATALOG.length,
												") · Non-Stacking Status/Circumstance Math"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative w-full sm:w-56",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: pf2eConditionFilter,
												onChange: (e) => setPf2eConditionFilter(e.target.value),
												placeholder: "Filter PF2e conditions...",
												"aria-label": "Filter PF2e conditions",
												className: "w-full min-h-[34px] pl-8 pr-2.5 py-1 rounded-md border border-[#363140] bg-[#242129] text-xs text-slate-100 placeholder:text-slate-400"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-80 overflow-y-auto",
										children: filteredPf2eConditions.map((entry) => {
											const active = char.conditions.find((c) => c.name === entry.name);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"data-testid": `pf2e-condition-item-${entry.id}`,
												className: `rounded-lg border p-2.5 transition-colors flex flex-col justify-between gap-1.5 ${active ? "bg-[#2F2A37] border-[#D99A32]" : "bg-[#242129] border-[#363140] hover:border-slate-500"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => toggleCondition(entry.name),
														className: "text-left flex-1 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: `text-xs font-bold ${active ? "text-[#E8B95C]" : "text-slate-100"}`,
															children: [entry.name, active?.value && entry.hasValue ? ` ${active.value}` : ""]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-[11px] text-slate-300 leading-snug mt-0.5",
															children: entry.shortEffect
														})]
													}), entry.hasValue && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1 shrink-0",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"aria-label": `Decrease ${entry.name}`,
																onClick: () => adjustConditionValue(entry.name, -1),
																className: "w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer",
																children: "-"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-tabular text-xs font-bold text-[#E8B95C] min-w-[18px] text-center",
																children: active?.value ?? 0
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"aria-label": `Increase ${entry.name}`,
																onClick: () => {
																	const maxV = entry.maxValue ?? 10;
																	if ((active?.value ?? 0) < maxV) adjustConditionValue(entry.name, 1);
																},
																className: "w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer",
																children: "+"
															})
														]
													})]
												})
											}, entry.id);
										})
									})]
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-w-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterSheetCarousel, {
					activeIndex: activePanelIndex,
					onChangeIndex: (nextIdx) => {
						setOpenAddDrawerOnMount(false);
						setActivePanelIndex(nextIdx);
					},
					slides,
					persistentTopSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						"data-testid": "recent-rolls-panel",
						"aria-label": "Recent Dice and Spell Rolls",
						className: "bg-[#242129] border border-[#363140] rounded-xl overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#1A1820] border-b border-[#363140] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-sm font-semibold text-slate-100 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dices, { className: "w-4 h-4 text-[#D99A32] shrink-0" }), "Recent Dice & Spell Rolls"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-slate-400",
								children: "Last 3 rolls · Crypto RNG · Synced to Room"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3.5",
							children: recentRolls.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-slate-400 py-1",
								children: "Tap any Ability, Save, Skill, Attack, Initiative, or Cast & Roll to log results here."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-3 gap-2.5",
								children: recentRolls.slice(0, 3).map((roll) => {
									const isCritRoll = /critical|natural 20/i.test(`${roll.label} ${roll.outcome ?? ""}`);
									const isSpellRoll = !isCritRoll && /\bCast\b|Spell/i.test(roll.label);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-testid": "recent-roll-item",
										className: `p-3 rounded-lg border flex items-center justify-between gap-3 text-sm min-w-0 ${isCritRoll ? "bg-[#361509] border-[#E85B24] shadow-[0_0_12px_rgba(232,91,36,0.28)]" : isSpellRoll ? "bg-[#1D1030] border-[#6A32A8]/70" : "bg-[#1A1820] border-[#363140]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `font-semibold truncate ${isCritRoll ? "text-[#FDB896]" : isSpellRoll ? "text-[#CEAEF5]" : "text-[#F1E8D8]"}`,
												children: roll.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs text-[#A99E8D] truncate",
												children: [
													roll.actorName,
													" ·",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono-tabular text-[#D4C8B4]",
														children: roll.formula
													}),
													roll.rolls.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-tabular text-[#F1E8D8]",
														children: [
															" ",
															"[",
															roll.rolls.join(", "),
															"]"
														]
													}),
													roll.outcome ? ` · ${roll.outcome}` : ""
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `font-mono-tabular text-lg font-bold shrink-0 ${isCritRoll ? "text-[#E85B24]" : isSpellRoll ? "text-[#B587EC]" : "text-[#E8B95C]"}`,
											children: roll.total
										})]
									}, roll.id);
								})
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterBuilderWorkspace, {
				isOpen: showBuilder,
				mode: builderMode,
				initialSystem: builderInitialSystem,
				initialCharacter: builderMode === "edit" ? char : void 0,
				onClose: () => setShowBuilder(false),
				onSaveNew: async (created) => {
					await onCreateCharacter(created);
					setSelectedSpellId(created.spells[0]?.id ?? "");
					setCastLevel(created.spells[0]?.baseLevel ?? 1);
				},
				onSaveEdited: async (updated) => {
					onUpdateCharacter(updated);
					if (updated.spells.length > 0 && !updated.spells.some((s) => s.id === selectedSpellId)) {
						setSelectedSpellId(updated.spells[0].id);
						setCastLevel(updated.spells[0].baseLevel);
					}
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelUpWorkspace, {
				isOpen: showLevelUp,
				character: char,
				onClose: () => setShowLevelUp(false),
				onConfirmLevelUp: (updated) => {
					onUpdateCharacter(updated);
					if (updated.spells.length > 0 && !updated.spells.some((s) => s.id === selectedSpellId)) {
						setSelectedSpellId(updated.spells[0].id);
						setCastLevel(updated.spells[0].baseLevel);
					}
				}
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrintableCharacterSheetModal, {
		isOpen: showPrintSheet,
		character: char,
		onClose: () => setShowPrintSheet(false)
	})] });
};
export { CharacterSheetView };
