import { A as useAuth, R as auth, at as X, ct as require_react, j as require_jsx_runtime, n as SYSTEM_LABELS, ot as Download, st as createLucideIcon, ut as __toESM } from "./rulesMath-BP-sNQAG.js";
import { At as ALL_RACE_OPTIONS, Ct as ALL_CLASS_OPTIONS, Dt as BACKGROUNDS_PF1E, Et as BACKGROUNDS_5E_2024_NATIVE, Ft as mapMonstersToCompendium, It as mapRacesToCompendium, Lt as mapSpellsToCompendium, Mt as ALL_CORE_RULES_COMPENDIUM, Nt as mapEquipmentToCompendium, Ot as BACKGROUNDS_PF2E, Pt as mapFeatsToCompendium, St as SUBCLASSES_PF2E, Tt as BACKGROUNDS_5E_2014, _t as ALL_SPELLS_CATALOG, at as ALL_FIGHTING_STYLES, bt as SUBCLASSES_5E_2024_COMPAT, cn as BookOpen, it as ALL_FEAT_OPTIONS, jt as ALL_CONDITIONS_COMPENDIUM, nn as FileText, ot as ALL_WEAPON_MASTERIES, ut as EQUIPMENT_CATALOG, xt as SUBCLASSES_5E_2024_NATIVE, yt as SUBCLASSES_5E_2014 } from "./index-C-6JmyQP.js";
import { n as Search, t as Trash2 } from "./trash-2-CuiQ1Vh_.js";
import { n as Upload, t as MONSTER_CODEX } from "./monsterCodexData-C0ZQguGU.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ExternalLink = createLucideIcon("external-link", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "M10 14 21 3",
		key: "gplh6r"
	}],
	["path", {
		d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
		key: "a6xqqp"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileCheck2 = createLucideIcon("file-check-2", [
	["path", {
		d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",
		key: "1pf5j1"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "m3 15 2 2 4-4",
		key: "1lhrkk"
	}]
]);
// src/utils/authFetch.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/**
* Returns the current signed-in user's Firebase ID token, or null if signed out.
*/
async function getCurrentIdToken(forceRefresh = false) {
	const user = auth.currentUser;
	if (!user) return null;
	try {
		return await user.getIdToken(forceRefresh);
	} catch {
		return null;
	}
}
/**
* Drop-in wrapper around fetch() that automatically attaches the authenticated
* user's Firebase ID token in the Authorization: Bearer header.
*/
async function authFetch(input, init = {}) {
	const token = await getCurrentIdToken();
	const headers = new Headers(init.headers);
	if (token) headers.set("Authorization", `Bearer ${token}`);
	return fetch(input, {
		...init,
		headers
	});
}
// src/data/pf1eConditionsData.ts
/**
* Complete Pathfinder 1st Edition Core Rulebook Conditions (all 34 official conditions)
* plus standard tactical combat states.
*/
var PF1E_CONDITIONS_CATALOG = [
	{
		id: "bleed",
		name: "Bleed",
		category: "Core Condition",
		shortEffect: "Take ongoing bleed damage at start of turn",
		summary: "A creature taking bleed damage takes the listed amount of damage at the beginning of its turn.",
		mechanics: ["Bleeding can be stopped by a DC 15 Heal check or through any magical healing that restores hit points.", "Bleed effects do not stack with each other unless they deal different kinds of damage."]
	},
	{
		id: "blinded",
		name: "Blinded",
		category: "Core Condition",
		quickBar: true,
		shortEffect: "-2 AC, loses Dex to AC, -4 Str/Dex checks & Perception",
		summary: "The creature cannot see and suffers severe defensive and physical penalties.",
		mechanics: [
			"-2 penalty to Armor Class and loses Dexterity bonus to AC (if any).",
			"-4 penalty on most Strength- and Dexterity-based skill checks and on opposed Perception checks.",
			"All opponents are considered to have total concealment (50% miss chance).",
			"Must make a DC 10 Acrobatics check to move faster than half speed or fall prone."
		]
	},
	{
		id: "broken",
		name: "Broken",
		category: "Core Condition",
		shortEffect: "Damaged gear (-2 atk/dmg on weapons, half AC on armor)",
		summary: "Items that have taken damage exceeding half their hit points gain the broken condition.",
		mechanics: ["Broken weapons suffer a -2 penalty on attack and damage rolls and only score critical hits on a natural 20 for ×2 damage.", "Broken armor and shields halve their AC bonus (rounded down) and double their armor check penalty."]
	},
	{
		id: "confused",
		name: "Confused",
		category: "Core Condition",
		shortEffect: "Roll d% each turn to determine random action",
		summary: "A confused creature is mentally befuddled and cannot act normally in combat.",
		mechanics: [
			"01–25: Act normally. 26–50: Do nothing but babble incoherently.",
			"51–75: Deal 1d8 + Str modifier damage to self with item in hand.",
			"76–100: Attack nearest creature (if attacked, automatically retaliates against attacker next round)."
		]
	},
	{
		id: "cowering",
		name: "Cowering",
		category: "Core Condition",
		shortEffect: "Frozen in fear; -2 AC, loses Dex to AC, no actions",
		summary: "The character is frozen in fear and can take no actions.",
		mechanics: ["-2 penalty to Armor Class and loses Dexterity bonus to AC (if any).", "Cannot take any actions while cowering."]
	},
	{
		id: "dazed",
		name: "Dazed",
		category: "Core Condition",
		shortEffect: "Unable to act normally; no AC penalty",
		summary: "The creature is unable to act normally and can take no actions, but has no penalty to AC.",
		mechanics: ["Cannot take actions (standard, move, swift, or immediate).", "Retains Dexterity bonus to AC and suffers no AC penalty."]
	},
	{
		id: "dazzled",
		name: "Dazzled",
		category: "Core Condition",
		shortEffect: "-1 attack rolls & sight-based Perception checks",
		summary: "The creature is unable to see well because of overstimulation of the eyes.",
		mechanics: ["-1 penalty on all attack rolls.", "-1 penalty on sight-based Perception checks."]
	},
	{
		id: "dead",
		name: "Dead",
		category: "Core Condition",
		shortEffect: "Negative HP >= Con score; soul leaves body",
		summary: "The character’s hit points are reduced to a negative amount equal to their Constitution score, or Constitution drops to 0.",
		mechanics: ["Cannot benefit from normal or magical healing; requires Raise Dead, Resurrection, or similar magic."]
	},
	{
		id: "deafened",
		name: "Deafened",
		category: "Core Condition",
		shortEffect: "-4 Initiative, auto-fail sound Perception, 20% verbal ASF",
		summary: "A deafened character cannot hear and reacts more slowly in combat.",
		mechanics: [
			"-4 penalty on Initiative checks.",
			"Automatically fails Perception checks based on sound (-4 on opposed Perception checks).",
			"20% chance of spell failure when casting spells with verbal components."
		]
	},
	{
		id: "disabled",
		name: "Disabled",
		category: "Core Condition",
		shortEffect: "At 0 HP; 1 move or standard action (strenuous costs 1 HP)",
		summary: "A character with 0 hit points (or negative HP who is stable and conscious) is disabled.",
		mechanics: ["May take only a single move action or standard action each turn (not both, and no full-round actions).", "Performing a standard action or strenuous activity deals 1 point of damage after completion, dropping HP to -1 and becoming dying."]
	},
	{
		id: "dying",
		name: "Dying",
		category: "Core Condition",
		shortEffect: "Negative HP; unconscious, lose 1 HP/round until DC 10 Con stabilizes",
		summary: "A dying creature is unconscious and near death with negative hit points.",
		mechanics: ["Unconscious and cannot take actions.", "Each round, make a DC 10 Constitution check (penalty equal to negative HP total) to stabilize, or lose 1 additional hit point."]
	},
	{
		id: "energy-drained",
		name: "Energy Drained",
		category: "Core Condition",
		hasValue: true,
		shortEffect: "Negative levels: -1 all checks/attacks/saves/CMD/CL & -5 max HP per level",
		summary: "The character gains one or more negative levels, draining vitality and combat prowess.",
		mechanics: [
			"For each negative level: -1 penalty on all ability checks, attack rolls, combat maneuver checks, CMD, saving throws, and skill checks.",
			"Reduce current and total hit points by 5 per negative level; effective level/caster level reduced by 1 per negative level.",
			"If negative levels equal or exceed Hit Dice, the creature dies."
		]
	},
	{
		id: "entangled",
		name: "Entangled",
		category: "Core Condition",
		quickBar: true,
		shortEffect: "-2 attack, -4 Dex, half speed, Concentration to cast",
		summary: "The character is ensnared by webs, vines, nets, or magical bonds.",
		mechanics: [
			"-2 penalty on all attack rolls and -4 penalty to effective Dexterity (-2 Dex modifier).",
			"Moves at half speed and cannot run or charge.",
			"Casting a spell requires a Concentration check (DC 15 + spell level) or the spell is lost."
		]
	},
	{
		id: "exhausted",
		name: "Exhausted",
		category: "Core Condition",
		quickBar: true,
		shortEffect: "-6 Str, -6 Dex, half speed, cannot run or charge",
		summary: "An exhausted character is severely drained of stamina and moves at half speed.",
		mechanics: [
			"-6 penalty to effective Strength (-3 mod) and -6 penalty to effective Dexterity (-3 mod).",
			"Moves at half speed and cannot run or charge.",
			"After 1 hour of complete rest, becomes fatigued instead."
		]
	},
	{
		id: "fascinated",
		name: "Fascinated",
		category: "Core Condition",
		shortEffect: "Entranced; -4 Perception & reactive skill checks",
		summary: "A fascinated creature is entranced by a supernatural or spell effect and stands or sits quietly.",
		mechanics: ["-4 penalty on skill checks made as reactions, such as Perception checks.", "Any potential threat grants a new saving throw; any obvious threat automatically breaks the effect."]
	},
	{
		id: "fatigued",
		name: "Fatigued",
		category: "Core Condition",
		quickBar: true,
		shortEffect: "-2 Str, -2 Dex, cannot run or charge",
		summary: "A fatigued character suffers mild physical weariness.",
		mechanics: [
			"-2 penalty to effective Strength (-1 mod) and -2 penalty to effective Dexterity (-1 mod).",
			"Cannot run or charge; doing anything that would normally cause fatigue causes exhaustion instead.",
			"Removed after 8 hours of complete rest."
		]
	},
	{
		id: "flat-footed",
		name: "Flat-Footed",
		category: "Core Condition",
		quickBar: true,
		shortEffect: "Loses Dex bonus to AC & CMD; no AoOs",
		summary: "A character who has not yet acted during combat (or is caught off-guard) is flat-footed.",
		mechanics: [
			"Loses Dexterity bonus to AC and CMD (if positive).",
			"Cannot make attacks of opportunity unless possessing Combat Reflexes.",
			"Vulnerable to Sneak Attack."
		]
	},
	{
		id: "frightened",
		name: "Frightened",
		category: "Core Condition",
		quickBar: true,
		shortEffect: "-2 attacks, saves, skill & ability checks; must flee",
		summary: "A frightened creature flees from the source of its fear as best it can.",
		mechanics: [
			"-2 penalty on all attack rolls, saving throws, skill checks, and ability checks.",
			"Must flee from the source of fear; if unable to flee, may fight with the -2 penalty.",
			"Fear escalates: Shaken -> Frightened -> Panicked."
		]
	},
	{
		id: "grappled",
		name: "Grappled",
		category: "Core Condition",
		quickBar: true,
		shortEffect: "-4 Dex, -2 attacks/maneuvers (except grapple), cannot move",
		summary: "A grappled creature is restrained by another creature, trap, or effect.",
		mechanics: [
			"Cannot move and takes a -4 penalty to effective Dexterity (-2 mod).",
			"-2 penalty on all attack rolls and combat maneuver checks, except those made to grapple or escape a grapple.",
			"Cannot take actions requiring two hands; casting spells requires a Concentration check (DC 10 + grappler CMB + spell level)."
		]
	},
	{
		id: "helpless",
		name: "Helpless",
		category: "Core Condition",
		shortEffect: "Effective Dex 0 (-5 mod), +4 melee vs target, Coup de Grace",
		summary: "A helpless character is paralyzed, held, bound, sleeping, or unconscious.",
		mechanics: [
			"Treated as having Dexterity 0 (-5 modifier) to AC.",
			"Melee attacks against a helpless target gain a +4 bonus (ranged attacks gain no bonus).",
			"Adjacent enemies can perform a full-round Coup de Grace (automatic critical hit + Fortitude save DC 10 + damage dealt or die)."
		]
	},
	{
		id: "incorporeal",
		name: "Incorporeal",
		category: "Core Condition",
		shortEffect: "No physical body; immune to nonmagical attacks, half dmg from magic",
		summary: "An incorporeal creature has no physical body and takes damage only from magic weapons, spells, and force effects.",
		mechanics: ["Immune to all nonmagical attack forms; takes 50% damage from corporeal magic weapons, spells, and supernatural effects (full damage from Force & Ghost Touch).", "Gains a deflection bonus to AC equal to Charisma modifier (minimum +1) and no natural armor or armor bonus."]
	},
	{
		id: "invisible",
		name: "Invisible",
		category: "Core Condition",
		shortEffect: "+2 attack, ignores target Dex to AC, +20/+40 Stealth",
		summary: "Invisibility makes a creature visually undetectable.",
		mechanics: [
			"+2 bonus on attack rolls against sighted opponents and ignores their Dexterity bonus to AC.",
			"+20 bonus on Stealth checks while moving (+40 while immobile).",
			"Opponents suffer a 50% miss chance when attacking the invisible creature’s square."
		]
	},
	{
		id: "nauseated",
		name: "Nauseated",
		category: "Core Condition",
		shortEffect: "Stomach distress; only a single move action per turn",
		summary: "Creatures with the nauseated condition experience stomach distress severe enough to prevent combat actions.",
		mechanics: ["Unable to attack, cast spells, concentrate on spells, or do anything requiring attention.", "The only action a nauseated character can take is a single move action per turn."]
	},
	{
		id: "panicked",
		name: "Panicked",
		category: "Core Condition",
		shortEffect: "-2 attacks/saves/skills; drops held items & flees at top speed",
		summary: "A panicked creature must drop anything it holds and flee at top speed.",
		mechanics: [
			"-2 penalty on all saving throws, skill checks, ability checks, and attack rolls.",
			"Drops everything held and flees at top speed along a random path away from the fear source.",
			"If cornered, cowers and cannot take actions."
		]
	},
	{
		id: "paralyzed",
		name: "Paralyzed",
		category: "Core Condition",
		shortEffect: "Frozen in place; effective Str 0 & Dex 0, helpless",
		summary: "A paralyzed character is frozen in place and unable to move or act physically.",
		mechanics: ["Effective Strength and Dexterity scores of 0 (-5 modifier) and considered helpless.", "May take purely mental actions (such as casting a spell with no somatic or verbal components)."]
	},
	{
		id: "petrified",
		name: "Petrified",
		category: "Core Condition",
		shortEffect: "Turned to stone; unconscious with Hardness 8",
		summary: "A petrified character has been turned to stone and is considered unconscious.",
		mechanics: ["Considered unconscious; if cracked or broken, suffers proportional physical damage upon restoration.", "Stone form typically grants Hardness 8."]
	},
	{
		id: "pinned",
		name: "Pinned",
		category: "Core Condition",
		shortEffect: "Tightly bound; -4 AC, loses Dex to AC, cannot move",
		summary: "A pinned creature is tightly bound and can take very few actions (more severe than grappled).",
		mechanics: ["Denied Dexterity bonus to AC and suffers an additional -4 penalty to Armor Class.", "Cannot move; limited to attempting to break free or casting spells without somatic components (requires Concentration check)."]
	},
	{
		id: "prone",
		name: "Prone",
		category: "Core Condition",
		quickBar: true,
		shortEffect: "-4 melee attack, -4 AC vs melee, +4 AC vs ranged",
		summary: "The character is lying on the ground.",
		mechanics: [
			"-4 penalty on melee attack rolls and cannot use ranged weapons (except crossbows and shuriken).",
			"-4 penalty to AC against melee attacks, but +4 bonus to AC against ranged attacks.",
			"Standing up is a move action that provokes attacks of opportunity."
		]
	},
	{
		id: "shaken",
		name: "Shaken",
		category: "Core Condition",
		quickBar: true,
		shortEffect: "-2 attacks, saves, skill checks & ability checks",
		summary: "A shaken character is mildly fearful and takes a -2 penalty to most d20 rolls.",
		mechanics: ["-2 penalty on attack rolls, saving throws, skill checks, and ability checks.", "Least severe fear state; stacking shaken conditions escalates to Frightened, then Panicked."]
	},
	{
		id: "sickened",
		name: "Sickened",
		category: "Core Condition",
		quickBar: true,
		shortEffect: "-2 attacks, weapon damage, saves, skills & ability checks",
		summary: "The character is wracked by nausea and malaise.",
		mechanics: ["-2 penalty on all attack rolls, weapon damage rolls, saving throws, skill checks, and ability checks."]
	},
	{
		id: "stable",
		name: "Stable",
		category: "Core Condition",
		shortEffect: "Negative HP, no longer losing 1 HP/round; remains unconscious",
		summary: "A character who was dying has stabilized and no longer loses 1 hit point each round.",
		mechanics: ["Remains unconscious with negative hit points until healed or succeeding on an hourly DC 10 Constitution check."]
	},
	{
		id: "staggered",
		name: "Staggered",
		category: "Core Condition",
		shortEffect: "Only a single move OR standard action each round",
		summary: "A staggered creature may take a single move action or standard action each round (plus free, swift, and immediate actions).",
		mechanics: ["Cannot take full-round actions; cannot take both a move and standard action in the same round."]
	},
	{
		id: "stunned",
		name: "Stunned",
		category: "Core Condition",
		quickBar: true,
		shortEffect: "Drops held items, no actions, -2 AC, loses Dex to AC",
		summary: "A stunned creature drops everything held, can take no actions, and loses its defensive awareness.",
		mechanics: [
			"Drops everything held and can take no actions.",
			"-2 penalty to Armor Class and loses Dexterity bonus to AC (if any).",
			"Attackers receive a +4 bonus on attack rolls to perform combat maneuvers against a stunned opponent."
		]
	},
	{
		id: "unconscious",
		name: "Unconscious",
		category: "Core Condition",
		shortEffect: "Knocked out and helpless (Dex 0)",
		summary: "Unconscious creatures are knocked out and helpless, unable to act or perceive their surroundings.",
		mechanics: ["Considered helpless (effective Dex 0 / -5 modifier, +4 melee attack against, vulnerable to Coup de Grace).", "Triggered by dropping to negative HP or nonlethal damage exceeding current HP."]
	},
	{
		id: "hasted",
		name: "Hasted",
		category: "Tactical / Buff",
		quickBar: true,
		shortEffect: "+1 attack, +1 dodge AC & Reflex, +30 ft speed, +1 extra attack",
		summary: "Under the effects of Haste: accelerated reflexes, speed, and an extra full-BAB attack on a full-attack action.",
		mechanics: [
			"+1 bonus on attack rolls and +1 dodge bonus to AC and Reflex saves.",
			"All modes of movement increase by +30 feet (maximum double normal speed).",
			"Gain one extra attack at full Base Attack Bonus when making a full-attack action."
		]
	}
];
var PF1E_QUICK_CONDITION_NAMES = PF1E_CONDITIONS_CATALOG.filter((c) => c.quickBar).map((c) => c.name);
PF1E_CONDITIONS_CATALOG.map((c) => c.name);
var PF1E_CONDITION_COMPENDIUM_ENTRIES = PF1E_CONDITIONS_CATALOG.map((cond) => ({
	id: `cond-pf1e-${cond.id}`,
	title: `${cond.name} (PF1e Condition)`,
	system: "pf1e",
	category: "Conditions",
	sourceBook: "PF1e Core Rulebook (Appendix 2: Conditions)",
	bookId: "pf1e-crb",
	summary: `${cond.shortEffect}. ${cond.summary}`,
	mechanics: cond.mechanics,
	tags: [
		"PF1e",
		"Condition",
		cond.category,
		cond.name.toLowerCase(),
		"Core Rulebook"
	]
}));
// src/data/pf2eConditionsData.ts
/**
* Complete Pathfinder 2e Remaster Conditions Catalog (all 42 official Player Core / GM Core conditions).
*/
var PF2E_CONDITIONS_CATALOG = [
	{
		id: "clumsy",
		name: "Clumsy",
		category: "Valued Debuff",
		quickBar: true,
		hasValue: true,
		maxValue: 6,
		shortEffect: "-X status to DEX checks/DCs, AC, Reflex, & ranged/finesse attacks",
		summary: "Your movements become clumsy and inexact. Clumsy always includes a value.",
		mechanics: ["Take a status penalty equal to the condition value to Dexterity-based checks and DCs, including AC, Reflex saves, ranged attack rolls, and skill checks using Acrobatics, Stealth, and Thievery.", "Status penalties do not stack with other status penalties (such as Frightened or Sickened); apply only the highest status penalty to each roll or DC."]
	},
	{
		id: "doomed",
		name: "Doomed",
		category: "Death & Dying",
		hasValue: true,
		maxValue: 4,
		shortEffect: "Max Dying threshold reduced by X (die at Dying 4 - X)",
		summary: "A powerful force has gripped your soul, calling you closer to death. Doomed always includes a value.",
		mechanics: ["The maximum Dying value at which you die is reduced by your Doomed value (normally Dying 4 - Doomed, or Dying 5 - Doomed with Diehard).", "If your maximum Dying value is reduced to 0, you instantly die. Doomed typically decreases by 1 after a full night’s rest."]
	},
	{
		id: "drained",
		name: "Drained",
		category: "Valued Debuff",
		quickBar: true,
		hasValue: true,
		maxValue: 6,
		shortEffect: "-X status to CON checks/Fort saves; -Level×X Max & Current HP",
		summary: "When a creature successfully drains you of blood or life force, you become less healthy. Drained always includes a value.",
		mechanics: [
			"Take a status penalty equal to your Drained value on Constitution-based checks, including Fortitude saves.",
			"You lose Hit Points equal to your level times the Drained value, and your maximum Hit Points are reduced by the same amount.",
			"Drained decreases by 1 after a full night’s rest."
		]
	},
	{
		id: "dying",
		name: "Dying",
		category: "Death & Dying",
		quickBar: true,
		hasValue: true,
		maxValue: 5,
		shortEffect: "Unconscious at 0 HP; Recovery Check DC 10 + Dying; die at Dying 4",
		summary: "You are bleeding out or otherwise at death’s door. While Dying, you are Unconscious.",
		mechanics: ["At the start of your turn, attempt a flat Recovery Check (DC 10 + Dying value). Crit Success: -2 Dying; Success: -1; Fail: +1; Crit Fail: +2.", "When you lose the Dying condition, increase your Wounded value by 1. You die at Dying 4 (or 4 - Doomed; 5 - Doomed with Diehard)."]
	},
	{
		id: "enfeebled",
		name: "Enfeebled",
		category: "Valued Debuff",
		quickBar: true,
		hasValue: true,
		maxValue: 6,
		shortEffect: "-X status to STR checks/DCs, melee attacks, melee damage, & Athletics",
		summary: "You are physically weakened. Enfeebled always includes a value.",
		mechanics: ["Take a status penalty equal to the condition value to Strength-based rolls and DCs, including Strength-based melee attack rolls, Strength-based damage rolls, and Athletics checks.", "Does not stack with other status penalties like Frightened or Sickened."]
	},
	{
		id: "frightened",
		name: "Frightened",
		category: "Valued Debuff",
		quickBar: true,
		hasValue: true,
		maxValue: 6,
		shortEffect: "-X status penalty to ALL checks and DCs (AC, saves, attacks, skills)",
		summary: "You are gripped by fear and struggle to control your nerves. Frightened always includes a value.",
		mechanics: ["Take a status penalty equal to your Frightened value to ALL checks and DCs (including AC, saves, attack rolls, Perception, skills, and Spell/Class DC).", "Unless specified otherwise, at the end of each of your turns, your Frightened value decreases by 1."]
	},
	{
		id: "sickened",
		name: "Sickened",
		category: "Valued Debuff",
		quickBar: true,
		hasValue: true,
		maxValue: 6,
		shortEffect: "-X status to ALL checks & DCs; cannot willingly ingest anything",
		summary: "You feel ill and nauseated. Sickened always includes a value.",
		mechanics: ["Take a status penalty equal to your Sickened value on ALL checks and DCs.", "You cannot willingly ingest anything (including elixirs and potions). You can spend 1 Action to retch (Fortitude save vs source DC) to reduce Sickened by 1 (or 2 on Crit Success)."]
	},
	{
		id: "slowed",
		name: "Slowed",
		category: "Valued Debuff",
		quickBar: true,
		hasValue: true,
		maxValue: 3,
		shortEffect: "Lose X actions at the start of your turn (3 - X actions)",
		summary: "You have fewer actions. Slowed always includes a value.",
		mechanics: ["When you regain your actions at the start of your turn, reduce the number of actions you regain by your Slowed value.", "Does not stack with Stunned’s action loss — use the greater reduction."]
	},
	{
		id: "stunned",
		name: "Stunned",
		category: "Valued Debuff",
		hasValue: true,
		maxValue: 4,
		shortEffect: "Cannot act; lose X actions (or duration) before regaining actions",
		summary: "You have become senseless and cannot act while Stunned.",
		mechanics: ["Stunned usually includes a value indicating how many total actions you lose (reducing your actions each turn until the value reaches 0).", "While Stunned, you cannot act (including Reactions). Stunned overrides Slowed while active."]
	},
	{
		id: "stupefied",
		name: "Stupefied",
		category: "Valued Debuff",
		hasValue: true,
		maxValue: 6,
		shortEffect: "-X status to INT/WIS/CHA checks, Will saves, Spell Attack/DC; DC 5+X flat check to cast",
		summary: "Your thoughts and instincts are clouded. Stupefied always includes a value.",
		mechanics: ["Take a status penalty equal to your Stupefied value on Intelligence-, Wisdom-, and Charisma-based checks and DCs, including Will saving throws, Perception, spell attack rolls, spell DCs, and mental skills.", "Whenever you attempt to Cast a Spell while Stupefied, succeed at a DC 5 + Stupefied flat check or the spell is disrupted."]
	},
	{
		id: "wounded",
		name: "Wounded",
		category: "Death & Dying",
		quickBar: true,
		hasValue: true,
		maxValue: 4,
		shortEffect: "If knocked to 0 HP, start Dying at 1 + Wounded (2 + Wounded on crit)",
		summary: "You have been seriously injured. Wounded always includes a value.",
		mechanics: ["If you gain the Dying condition while Wounded, increase your Dying value by your Wounded value.", "The Wounded condition ends if someone successfully restores HP to you with Treat Wounds, or if you are restored to full HP and rest for 10 minutes."]
	},
	{
		id: "persistent-damage",
		name: "Persistent Damage",
		category: "Valued Debuff",
		hasValue: true,
		maxValue: 20,
		shortEffect: "Take ongoing damage at end of turn; DC 15 flat check to end",
		summary: "Persistent damage (bleed, fire, acid, poison, etc.) deals damage at the end of each of your turns until cured or recovered.",
		mechanics: ["At the end of your turn, take the listed persistent damage, then attempt a DC 15 flat check to end the condition (DC 10 with particularly effective assisted recovery)."]
	},
	{
		id: "off-guard",
		name: "Off-Guard",
		category: "Core Condition",
		quickBar: true,
		shortEffect: "-2 circumstance penalty to AC (formerly Flat-Footed)",
		summary: "You are distracted or otherwise unable to focus your full attention on defense (Remaster term for Flat-Footed).",
		mechanics: ["You take a -2 circumstance penalty to AC.", "Circumstance penalties do not stack with other circumstance penalties to AC (such as Prone or Flanking)."]
	},
	{
		id: "prone",
		name: "Prone",
		category: "Core Condition",
		quickBar: true,
		shortEffect: "Off-Guard (-2 circ AC), -2 circ to attacks, must Crawl or Stand",
		summary: "You are lying on the ground and vulnerable to melee strikes.",
		mechanics: ["You are Off-Guard (-2 circumstance penalty to AC) and take a -2 circumstance penalty to attack rolls.", "The only move actions you can use while Prone are Crawl and Stand. You can Take Cover to gain Greater Cover (+4 AC) against ranged attacks."]
	},
	{
		id: "grabbed",
		name: "Grabbed",
		category: "Core Condition",
		quickBar: true,
		shortEffect: "Off-Guard & Immobilized; DC 5 flat check for manipulate actions",
		summary: "You are held in place by another creature, giving you the Off-Guard and Immobilized conditions.",
		mechanics: ["You are Off-Guard (-2 circumstance penalty to AC) and Immobilized (cannot use actions with the Move trait).", "If you attempt a manipulate action (including many spells), succeed at a DC 5 flat check or the action is lost."]
	},
	{
		id: "restrained",
		name: "Restrained",
		category: "Core Condition",
		shortEffect: "Off-Guard & Immobilized; cannot attack/manipulate except Escape or Force Open",
		summary: "You are tied up and can barely move, or a creature has you pinned.",
		mechanics: ["You are Off-Guard (-2 circumstance penalty to AC) and Immobilized.", "You cannot use any attack or manipulate actions except to attempt to Escape or Force Open your bonds. Restrained overrides Grabbed."]
	},
	{
		id: "immobilized",
		name: "Immobilized",
		category: "Core Condition",
		shortEffect: "Cannot use any action with the Move trait",
		summary: "You cannot move from your current space.",
		mechanics: ["You cannot use any action with the Move trait. If you are held by an external force, you must Escape or Force Open to end it."]
	},
	{
		id: "encumbered",
		name: "Encumbered",
		category: "Core Condition",
		shortEffect: "Clumsy 1 (-1 status DEX/AC/Ref) and -10 ft penalty to all Speeds",
		summary: "You are carrying more Bulk than your Encumbered limit (5 + STR modifier).",
		mechanics: ["While Encumbered, you are Clumsy 1 and take a -10-foot penalty to all your Speeds (minimum 5 ft).", "Your maximum carrying capacity is 10 + STR modifier Bulk."]
	},
	{
		id: "fatigued",
		name: "Fatigued",
		category: "Core Condition",
		shortEffect: "-1 status penalty to AC & saving throws; cannot use exploration activities",
		summary: "You are tired and cannot summon much energy.",
		mechanics: ["Take a -1 status penalty to AC and all saving throws.", "You cannot use exploration activities while traveling. Recovers after a full night’s rest."]
	},
	{
		id: "quickened",
		name: "Quickened",
		category: "Core Condition",
		quickBar: true,
		shortEffect: "+1 extra action at the start of your turn (typically Stride or Strike)",
		summary: "You gain 1 additional action at the start of your turn each round.",
		mechanics: ["Many effects that make you Quickened specify the types of actions you can use with this additional action (e.g., Haste allows Stride or Strike).", "Multiple Quickened effects do not stack to grant more than 1 extra action."]
	},
	{
		id: "paralyzed",
		name: "Paralyzed",
		category: "Core Condition",
		shortEffect: "Frozen in place, Off-Guard, cannot act except Recall Knowledge/mental",
		summary: "Your body is frozen in place and cannot move.",
		mechanics: ["You have the Off-Guard condition (-2 circumstance penalty to AC) and cannot act except to Recall Knowledge and use actions that require only your mind.", "Your senses still function, though you can only perceive what is in front of you."]
	},
	{
		id: "petrified",
		name: "Petrified",
		category: "Core Condition",
		shortEffect: "Turned to stone; cannot act, senses disabled, Hardness 8",
		summary: "You have been turned to stone and cannot act or sense anything.",
		mechanics: ["You cannot act, nor can you sense anything. You become an object with a Bulk double your normal Bulk (typically 12 for Medium), AC 9, Hardness 8, and the same current HP."]
	},
	{
		id: "unconscious",
		name: "Unconscious",
		category: "Death & Dying",
		shortEffect: "-4 status to AC, Perception, & Reflex; Blinded, Off-Guard, & Prone",
		summary: "You are sleeping or knocked out and cannot act.",
		mechanics: ["You cannot act, take a -4 status penalty to AC, Perception, and Reflex saves, and have the Blinded and Off-Guard conditions.", "When you gain Unconscious, you fall Prone and drop items you are holding."]
	},
	{
		id: "confused",
		name: "Confused",
		category: "Core Condition",
		shortEffect: "Off-Guard; must spend all actions attacking random creatures; no allies",
		summary: "You do not have your wits about you and attack wildly.",
		mechanics: ["You are Off-Guard, treat no one as your ally, and cannot Delay, Ready, or use Reactions.", "You use all your actions to Strike or cast offensive cantrips against randomly determined targets. Each time you take damage, attempt a DC 11 flat check to recover."]
	},
	{
		id: "controlled",
		name: "Controlled",
		category: "Core Condition",
		shortEffect: "Controller dictates how you act on your turn",
		summary: "Someone else is making your decisions for you, usually because you are being commanded or magically dominated.",
		mechanics: ["The controller dictates how you act and can make you use any of your actions, including attacks, reactions, or even Delay."]
	},
	{
		id: "fascinated",
		name: "Fascinated",
		category: "Core Condition",
		shortEffect: "-2 status to Perception & skill checks; no concentrate actions except vs subject",
		summary: "You are compelled to focus your attention on something, distracting you from everything else.",
		mechanics: ["Take a -2 status penalty to Perception and skill checks, and you cannot use actions with the Concentrate trait unless they target or relate to the subject of your fascination.", "Ends automatically if a creature uses hostile actions against you or your allies."]
	},
	{
		id: "fleeing",
		name: "Fleeing",
		category: "Core Condition",
		shortEffect: "Must spend all actions escaping source of fear as fast as possible",
		summary: "You are forced to run away due to fear or some other compulsion.",
		mechanics: ["On your turn, you must spend each of your actions trying to escape the source of the Fleeing condition as expediently as possible.", "You cannot Delay or Ready while Fleeing."]
	},
	{
		id: "broken",
		name: "Broken",
		category: "Core Condition",
		shortEffect: "Item at/below Broken Threshold (half HP); unusable or -1/-2 AC on armor",
		summary: "A condition affecting objects and gear whose Hit Points drop to or below their Broken Threshold.",
		mechanics: ["Broken items cannot be used for their normal function; Broken armor still grants its item bonus reduced by 1 (light), 2 (medium), or 3 (heavy)."]
	},
	{
		id: "blinded",
		name: "Blinded",
		category: "Senses & Detection",
		shortEffect: "Off-Guard, -4 status Perception, all terrain difficult, auto-fail vision",
		summary: "You cannot see. All normal terrain is difficult terrain to you.",
		mechanics: ["You cannot detect anything using vision and automatically critically fail Perception checks requiring sight.", "If vision is your only precise sense, you take a -4 status penalty to Perception checks, and all creatures are Hidden or Undetected to you."]
	},
	{
		id: "dazzled",
		name: "Dazzled",
		category: "Senses & Detection",
		shortEffect: "All creatures are Concealed to you (DC 5 flat check to target)",
		summary: "Your eyes are overstimulated or vision is impaired.",
		mechanics: ["If vision is your only precise sense, all creatures and objects are Concealed from you (DC 5 flat check required to target them)."]
	},
	{
		id: "deafened",
		name: "Deafened",
		category: "Senses & Detection",
		shortEffect: "-2 status Perception (initiative/sound); DC 5 flat check for auditory actions",
		summary: "You cannot hear and automatically critically fail Perception checks requiring hearing.",
		mechanics: ["You take a -2 status penalty to Perception checks for initiative and checks involving sound.", "To perform an Auditory action, you must succeed at a DC 5 flat check or the action is lost."]
	},
	{
		id: "concealed",
		name: "Concealed",
		category: "Senses & Detection",
		shortEffect: "Attackers must pass a DC 5 flat check to target you",
		summary: "You are obscured by mist, dim light, or foliage, making you harder to hit.",
		mechanics: ["A creature targeting a Concealed creature must succeed at a DC 5 flat check or the attack, spell, or effect fails to affect the target."]
	},
	{
		id: "hidden",
		name: "Hidden",
		category: "Senses & Detection",
		shortEffect: "Known square, but DC 11 flat check to target; enemies are Off-Guard to you",
		summary: "A creature knows what space you occupy, but cannot see you clearly.",
		mechanics: ["Creatures targeting you must succeed at a DC 11 flat check. Targets you attack are Off-Guard against your attacks."]
	},
	{
		id: "invisible",
		name: "Invisible",
		category: "Senses & Detection",
		shortEffect: "Undetected to sight; if located via Seek, still Hidden (DC 11 flat check)",
		summary: "You cannot be seen by normal vision.",
		mechanics: ["You are Undetected to everyone relying on sight. If a creature locates you via another sense or Seek, you remain Hidden (DC 11 flat check to target)."]
	},
	{
		id: "observed",
		name: "Observed",
		category: "Senses & Detection",
		shortEffect: "Clearly perceived with a precise sense (normal targeting)",
		summary: "Anything in plain view is Observed by you. Standard combat visibility state.",
		mechanics: ["No flat check is required to target an Observed creature."]
	},
	{
		id: "undetected",
		name: "Undetected",
		category: "Senses & Detection",
		shortEffect: "Location unknown; attackers must guess square & pass secret DC 11 flat check",
		summary: "You are completely hidden from a creature’s senses — it does not even know what space you occupy.",
		mechanics: ["Creatures must guess your square and pass a secret DC 11 flat check to target you; creatures are Off-Guard against your attacks."]
	},
	{
		id: "unnoticed",
		name: "Unnoticed",
		category: "Senses & Detection",
		shortEffect: "Target is completely unaware of your presence (Undetected + surprise)",
		summary: "A creature has no idea you are present at all.",
		mechanics: ["You are also Undetected by the creature, and it cannot even know to Seek for you."]
	},
	{
		id: "helpful",
		name: "Helpful",
		category: "Attitude",
		shortEffect: "Willing to assist and accept Requests readily",
		summary: "A Helpful creature wishes to actively aid you and accepts reasonable Requests.",
		mechanics: ["NPCs with a Helpful attitude gladly grant favors and assistance that do not endanger them."]
	},
	{
		id: "friendly",
		name: "Friendly",
		category: "Attitude",
		shortEffect: "Warm disposition; open to Requests & Diplomacy",
		summary: "A Friendly creature likes you and chats openly, though it may need persuasion for costly favors.",
		mechanics: ["You can attempt the Request action against Friendly or Helpful creatures."]
	},
	{
		id: "indifferent",
		name: "Indifferent",
		category: "Attitude",
		shortEffect: "Neutral disposition; default NPC attitude",
		summary: "An Indifferent creature does not care about you one way or another.",
		mechanics: ["Use Make an Impression (Diplomacy) to improve attitude to Friendly."]
	},
	{
		id: "unfriendly",
		name: "Unfriendly",
		category: "Attitude",
		shortEffect: "Dislikes you; will not help without coercion or major diplomacy",
		summary: "An Unfriendly creature dislikes you and refuses to help, though it does not immediately attack.",
		mechanics: ["Requires Coerce (Intimidation) or successful Make an Impression to shift attitude."]
	},
	{
		id: "hostile",
		name: "Hostile",
		category: "Attitude",
		shortEffect: "Actively works against or attacks you on sight",
		summary: "A Hostile creature seeks to harm or thwart you whenever possible.",
		mechanics: ["Will not accept Diplomacy Requests; typically initiates combat or sabotage."]
	}
];
var PF2E_QUICK_CONDITION_NAMES = PF2E_CONDITIONS_CATALOG.filter((c) => c.quickBar).map((c) => c.name);
var PF2E_VALUED_CONDITION_NAMES = new Set(PF2E_CONDITIONS_CATALOG.filter((c) => c.hasValue).map((c) => c.name));
var PF2E_CONDITION_COMPENDIUM_ENTRIES = PF2E_CONDITIONS_CATALOG.map((cond) => ({
	id: `cond-pf2e-core-${cond.id}`,
	title: `${cond.name} (PF2e)`,
	system: "pf2e",
	category: "Conditions",
	sourceBook: "Pathfinder 2e Player Core (Remaster)",
	bookId: "rb-pf2e-pc1",
	levelOrCr: cond.hasValue ? `${cond.category} · Valued` : cond.category,
	summary: cond.summary,
	mechanics: cond.mechanics,
	tags: [
		"PF2e",
		"Condition",
		cond.category,
		...cond.hasValue ? ["Valued"] : []
	]
}));
// src/data/sourcebooksData.ts
var WOTC_SRD_51_PDF = "https://media.wizards.com/2023/downloads/dnd/SRD_CC_v5.1.pdf";
var WOTC_BASIC_2018_PDF = "https://media.wizards.com/2018/dnd/downloads/DnD_BasicRules_2018.pdf";
var WOTC_EEPC_PDF = "https://media.wizards.com/2015/downloads/dnd/EE_PlayersCompanion.pdf";
var WOTC_SRD_52_URL = "https://media.dndbeyond.com/compendium-images/srd/5.2/SRD_CC_v5.2.pdf";
var WOTC_SAGE_ADVICE_PDF = "https://media.wizards.com/2021/dnd/downloads/SA-Compendium.pdf";
var DDB_FREE_RULES_2024 = "https://www.dndbeyond.com/sources/dnd/free-rules";
var AON_PF1E_SOURCES = "https://www.aonprd.com/Sources.aspx";
var AON_PF2E_SOURCES = "https://2e.aonprd.com/Sources.aspx";
function ddbSource(slug) {
	return `https://www.dndbeyond.com/sources/dnd/${slug}`;
}
function dmsguildSearch(query) {
	return `https://www.dmsguild.com/browse.php?keywords=${encodeURIComponent(query)}`;
}
function paizoPdfSearch(query) {
	return `https://paizo.com/search?q=${encodeURIComponent(query + " PDF")}`;
}
function aonPf1eSource(name) {
	return `https://www.aonprd.com/SourceDisplay.aspx?FixedSource=${encodeURIComponent(name)}`;
}
function aonPf2eSearch(name) {
	return `https://2e.aonprd.com/Search.aspx?q=${encodeURIComponent(name)}`;
}
var RAW_OFFICIAL_RULEBOOKS = [
	{
		id: "rb-5e14-phb",
		shortCode: "PHB '14",
		title: "Player's Handbook (2014) & SRD 5.1",
		system: "5e-2014",
		bookType: "Core Rulebook",
		editionYear: "2014",
		license: "SRD 5.1 / CC-BY-4.0",
		scopeSummary: "Core 2014 classes, classic races, spells (Cantrips–9th), 6-tier Exhaustion, classic Feats, equipment, and standard 5e combat.",
		highlights: [
			"12 Core Classes",
			"360+ Core Spells",
			"Classic Feats & Multiclassing"
		],
		pdfUrl: WOTC_SRD_51_PDF,
		pdfLabel: "Official SRD 5.1 PDF",
		referenceUrl: ddbSource("phb-2014"),
		referenceLabel: "D&D Beyond"
	},
	{
		id: "rb-5e14-basic",
		shortCode: "Basic ’14",
		title: "D&D 5e Basic Rules (2018 Official Free PDF)",
		system: "5e-2014",
		bookType: "Core Rulebook",
		editionYear: "2018",
		license: "Free Official WotC PDF",
		scopeSummary: "Official free Wizards of the Coast PDF covering core 5e character creation, combat, spellcasting, magic items, and starter monsters.",
		highlights: [
			"Free Official WotC PDF",
			"Core Combat & Magic",
			"Starter Monsters & Items"
		],
		pdfUrl: WOTC_BASIC_2018_PDF,
		pdfLabel: "Free Official PDF",
		referenceUrl: ddbSource("basic-rules-2014"),
		referenceLabel: "D&D Beyond"
	},
	{
		id: "rb-5e14-sac",
		shortCode: "SAC",
		title: "Sage Advice Compendium (Official Rules FAQ PDF)",
		system: "5e-2014",
		bookType: "Core Rulebook",
		editionYear: "2021",
		license: "Free Official WotC PDF",
		scopeSummary: "Official Wizards of the Coast rules clarifications, errata guidance, spellcasting edge-case rulings, and combat adjudication FAQ.",
		highlights: [
			"Free Official WotC PDF",
			"Rules Clarifications & Errata",
			"Spellcasting & Action Economy FAQ"
		],
		pdfUrl: WOTC_SAGE_ADVICE_PDF,
		pdfLabel: "Free Official PDF",
		referenceUrl: "https://www.dndbeyond.com/sources/dnd/sac/sage-advice-compendium",
		referenceLabel: "D&D Beyond"
	},
	{
		id: "rb-5e14-dmg",
		shortCode: "DMG '14",
		title: "Dungeon Master's Guide (2014)",
		system: "5e-2014",
		bookType: "Core Rulebook",
		editionYear: "2014",
		license: "Official 5e Core",
		scopeSummary: "Magic items, optional tactical combat actions (Disarm, Overrun, Flanking), Death Domain, Oathbreaker, and encounter math.",
		highlights: [
			"Magic Items & Artifacts",
			"Death Cleric & Oathbreaker",
			"Optional Combat Rules"
		],
		pdfUrl: WOTC_SRD_51_PDF,
		pdfLabel: "SRD 5.1 Magic Items PDF",
		referenceUrl: ddbSource("dmg-2014"),
		referenceLabel: "D&D Beyond"
	},
	{
		id: "rb-5e14-mm",
		shortCode: "MM '14",
		title: "Monster Manual (2014)",
		system: "5e-2014",
		bookType: "Bestiary & Monsters",
		editionYear: "2014",
		license: "SRD 5.1 / Official Core",
		scopeSummary: "Foundational 5e creature stat blocks, Legendary Actions, Lair Actions, and CR 0–30 encounter baselines.",
		highlights: [
			"300+ Monsters",
			"Legendary & Lair Actions",
			"CR 0–30 Baselines"
		],
		pdfUrl: WOTC_SRD_51_PDF,
		pdfLabel: "SRD 5.1 Monsters PDF",
		referenceUrl: ddbSource("mm-2014"),
		referenceLabel: "D&D Beyond"
	},
	{
		id: "rb-5e14-xgte",
		shortCode: "XGtE",
		title: "Xanathar's Guide to Everything",
		system: "5e-2014",
		bookType: "Rules Expansion",
		editionYear: "2017",
		license: "Official 5e Expansion",
		scopeSummary: "Major 5e expansion introducing 31 iconic subclasses (Hexblade, Gloom Stalker, Divine Soul, Swashbuckler, Zealot, Grave Cleric), Racial Feats, Tool rules, and 95+ spells.",
		highlights: [
			"31 Subclasses (Hexblade, Gloom Stalker)",
			"Racial Feats",
			"95+ Spells (Toll the Dead, Shadow Blade)"
		],
		pdfUrl: ddbSource("xgte"),
		pdfLabel: "Official Source / Digital",
		referenceUrl: dmsguildSearch("Xanathar's Guide to Everything"),
		referenceLabel: "DMsGuild / Info"
	},
	{
		id: "rb-5e14-tcoe",
		shortCode: "TCoE",
		title: "Tasha's Cauldron of Everything",
		system: "5e-2014",
		bookType: "Rules Expansion",
		editionYear: "2020",
		license: "Official 5e Expansion",
		scopeSummary: "Artificer class, Optional Class Features, Custom Lineage, 22 subclasses (Twilight, Peace, Aberrant Mind, Bladesinger, Mercy Monk), Tasha Summon spells, and Half-Feats.",
		highlights: [
			"Artificer Class & Infusions",
			"Fey/Shadow Touched & Telekinetic",
			"Summon Spells & Sidekicks"
		],
		pdfUrl: ddbSource("tcoe"),
		pdfLabel: "Official Source / Digital",
		referenceUrl: dmsguildSearch("Tasha's Cauldron of Everything"),
		referenceLabel: "DMsGuild / Info"
	},
	{
		id: "rb-5e14-mpmm",
		shortCode: "MPMM",
		title: "Mordenkainen Presents: Monsters of the Multiverse",
		system: "5e-2014",
		bookType: "Bestiary & Monsters",
		editionYear: "2022",
		license: "Official 5e Expansion",
		scopeSummary: "Revised 33 playable non-core races (Aasimar, Eladrin, Shadar-kai, Tabaxi, Tortle, Harengon, Fairy, Kobold) and 250+ updated multiverse monsters.",
		highlights: [
			"33 Updated Playable Races",
			"250+ Revised Monsters",
			"PB/Long Rest Scaling"
		],
		pdfUrl: ddbSource("mpmm"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-vgtm",
		shortCode: "VGtM",
		title: "Volo's Guide to Monsters",
		system: "5e-2014",
		bookType: "Bestiary & Monsters",
		editionYear: "2016",
		license: "Official 5e Legacy Expansion",
		scopeSummary: "Deep monster ecology lore (Beholders, Mind Flayers, Giants, Hags, Yuan-ti), 13 classic monstrous & exotic races (Aasimar, Firbolg, Goliath, Kenku, Lizardfolk, Tabaxi, Triton, Goblin, Bugbear, Hobgoblin, Kobold, Orc, Yuan-ti Pureblood), and 100+ stat blocks.",
		highlights: [
			"13 Classic Playable Races",
			"Beholder & Mind Flayer Lore",
			"100+ Legacy Monsters & NPCs"
		],
		pdfUrl: ddbSource("vgtm"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-mtof",
		shortCode: "MToF",
		title: "Mordenkainen's Tome of Foes",
		system: "5e-2014",
		bookType: "Bestiary & Monsters",
		editionYear: "2018",
		license: "Official 5e Legacy Expansion",
		scopeSummary: "Blood War, Elf/Dwarf/Gith planar lore, Eladrin, Shadar-kai, Sea Elf, Duergar, Deep Gnome, Githyanki, Githzerai, Tiefling bloodline subraces, and high-CR Demon Lords & Archdevils.",
		highlights: [
			"Gith & Subrace Options",
			"Tiefling Bloodlines",
			"High-CR Planar Bosses"
		],
		pdfUrl: ddbSource("mtof"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-eepc",
		shortCode: "EEPC",
		title: "Elemental Evil Player's Companion (Free Official PDF)",
		system: "5e-2014",
		bookType: "Rules Expansion",
		editionYear: "2015",
		license: "Free Official WotC PDF",
		scopeSummary: "Official free Wizards of the Coast PDF introducing Aarakocra, Deep Gnome, Genasi (Air/Earth/Fire/Water), Goliath, and 40+ elemental spells (Absorb Elements, Catapult, Ice Knife, Melf’s Minute Meteors).",
		highlights: [
			"Free Official WotC PDF",
			"Genasi, Aarakocra, Goliath",
			"40+ Elemental Spells"
		],
		pdfUrl: WOTC_EEPC_PDF,
		pdfLabel: "Free Official PDF",
		referenceUrl: ddbSource("eepc"),
		referenceLabel: "D&D Beyond"
	},
	{
		id: "rb-5e14-ftod",
		shortCode: "FToD",
		title: "Fizban's Treasury of Dragons",
		system: "5e-2014",
		bookType: "Rules Expansion",
		editionYear: "2021",
		license: "Official 5e Expansion",
		scopeSummary: "Chromatic, Metallic, and Gem Dragonborn, Way of the Ascendant Dragon Monk, Drakewarden Ranger, Draconic Gift Feats, 7 draconic spells, and Greatwyrms.",
		highlights: [
			"Gem/Metallic/Chromatic Dragonborn",
			"Drakewarden & Ascendant Dragon",
			"Draconic Spells & Feats"
		],
		pdfUrl: ddbSource("ftod"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-bgg",
		shortCode: "BGG",
		title: "Bigby Presents: Glory of the Giants",
		system: "5e-2014",
		bookType: "Rules Expansion",
		editionYear: "2023",
		license: "Official 5e Expansion",
		scopeSummary: "Path of the Giant Barbarian, Giant Foundling & Rune Carver backgrounds, Strike of the Giants & Runic Feats, giant magic items, and 70+ giant-kin creatures.",
		highlights: [
			"Path of the Giant Barbarian",
			"Giant & Rune Feats",
			"70+ Giant Creatures"
		],
		pdfUrl: ddbSource("bgg"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-bmt",
		shortCode: "BMT",
		title: "The Book of Many Things",
		system: "5e-2014",
		bookType: "Rules Expansion",
		editionYear: "2023",
		license: "Official 5e Expansion",
		scopeSummary: "Deck of Many Things lore, Rewarded & Ruined backgrounds, Cartomancer feat, Spray of Cards & Spirit of Death spells, and 50+ wondrous items.",
		highlights: [
			"Cartomancer Feat",
			"Rewarded & Ruined Backgrounds",
			"50+ Deck Magic Items"
		],
		pdfUrl: ddbSource("tbomt"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-scag",
		shortCode: "SCAG",
		title: "Sword Coast Adventurer's Guide",
		system: "5e-2014",
		bookType: "Setting & Lore",
		editionYear: "2015",
		license: "Official Forgotten Realms",
		scopeSummary: "Forgotten Realms lore, Arcana Cleric, Oath of the Crown, Purple Dragon Knight, Undying Warlock, Long Death Monk, Booming Blade, Green-Flame Blade, and 12 Realms backgrounds.",
		highlights: [
			"Arcana Cleric & Oath of the Crown",
			"Booming & Green-Flame Blade",
			"12 Sword Coast Backgrounds"
		],
		pdfUrl: ddbSource("scag"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-erlw",
		shortCode: "ERLW",
		title: "Eberron: Rising from the Last War",
		system: "5e-2014",
		bookType: "Setting & Lore",
		editionYear: "2019",
		license: "Official Eberron",
		scopeSummary: "Warforged, Changeling, Kalashtar, Shifter, 12 Dragonmarked Houses, Artificer (Alchemist, Artillerist, Battle Smith), Group Patrons, and Sharn lore.",
		highlights: [
			"Warforged, Changeling, Shifter",
			"12 Dragonmark Houses",
			"Artificer & Sharn Setting"
		],
		pdfUrl: ddbSource("erlw"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-wge",
		shortCode: "WGtE",
		title: "Wayfinder's Guide to Eberron",
		system: "5e-2014",
		bookType: "Setting & Lore",
		editionYear: "2018",
		license: "Official DMsGuild PDF",
		scopeSummary: "Digital Eberron campaign guide on DMsGuild introducing Dragonmarked races, Khorvaire gazetteer, Sharn districts, and magic items.",
		highlights: [
			"Official DMsGuild PDF",
			"Khorvaire Gazetteer",
			"Dragonmarked Lore"
		],
		pdfUrl: dmsguildSearch("Wayfinder's Guide to Eberron"),
		pdfLabel: "Official DMsGuild PDF",
		referenceUrl: ddbSource("wgte"),
		referenceLabel: "D&D Beyond"
	},
	{
		id: "rb-5e14-ttp",
		shortCode: "TTP",
		title: "The Tortle Package",
		system: "5e-2014",
		bookType: "Rules Expansion",
		editionYear: "2017",
		license: "Official DMsGuild PDF",
		scopeSummary: "Official Extra Life charity PDF adding the playable Tortle race (Natural Armor 17, Shell Defense) and Snout of Omgar adventure location in Chult.",
		highlights: [
			"Official DMsGuild PDF",
			"Tortle Playable Race",
			"Snout of Omgar Location"
		],
		pdfUrl: dmsguildSearch("The Tortle Package"),
		pdfLabel: "Official DMsGuild PDF",
		referenceUrl: ddbSource("ttp"),
		referenceLabel: "D&D Beyond"
	},
	{
		id: "rb-5e14-oga",
		shortCode: "OGA",
		title: "One Grung Above",
		system: "5e-2014",
		bookType: "Rules Expansion",
		editionYear: "2017",
		license: "Official DMsGuild PDF",
		scopeSummary: "Official Extra Life charity PDF featuring the playable poisonous frog-folk Grung race for 5e campaigns.",
		highlights: [
			"Official DMsGuild PDF",
			"Playable Grung Race",
			"Poisonous Skin & Climbing"
		],
		pdfUrl: dmsguildSearch("One Grung Above"),
		pdfLabel: "Official DMsGuild PDF"
	},
	{
		id: "rb-5e14-lr",
		shortCode: "LR",
		title: "Locathah Rising",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2019",
		license: "Official DMsGuild PDF",
		scopeSummary: "Official Extra Life aquatic adventure PDF introducing the playable Locathah race with Leviathan Will and Natural Armor.",
		highlights: [
			"Official DMsGuild PDF",
			"Playable Locathah Race",
			"Level 9 Aquatic Adventure"
		],
		pdfUrl: dmsguildSearch("Locathah Rising"),
		pdfLabel: "Official DMsGuild PDF"
	},
	{
		id: "rb-5e14-mbjov",
		shortCode: "M&B",
		title: "Minsc and Boo's Journal of Villainy",
		system: "5e-2014",
		bookType: "Setting & Lore",
		editionYear: "2021",
		license: "Official DMsGuild PDF",
		scopeSummary: "Official charity supplement PDF covering Baldur’s Gate, Athkatla, Ust Natha, Group Patrons (Harpers, Zhentarim, Shadow Thieves), and classic BG villains.",
		highlights: [
			"Official DMsGuild PDF",
			"Baldur’s Gate & Amn Lore",
			"Classic Villains & Patrons"
		],
		pdfUrl: dmsguildSearch("Minsc and Boo's Journal of Villainy"),
		pdfLabel: "Official DMsGuild PDF"
	},
	{
		id: "rb-5e14-vrgtr",
		shortCode: "VRGtR",
		title: "Van Richten's Guide to Ravenloft",
		system: "5e-2014",
		bookType: "Setting & Lore",
		editionYear: "2021",
		license: "Official Ravenloft",
		scopeSummary: "Domains of Dread, Dhampir, Hexblood, Reborn lineages, Dark Gifts, College of Spirits Bard, Undead Warlock, and Gothic horror rules.",
		highlights: [
			"Dhampir, Hexblood & Reborn",
			"Undead Warlock & Spirits Bard",
			"Dark Gifts & Domains of Dread"
		],
		pdfUrl: ddbSource("vrgtr"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-scc",
		shortCode: "SCC",
		title: "Strixhaven: A Curriculum of Chaos",
		system: "5e-2014",
		bookType: "Setting & Lore",
		editionYear: "2021",
		license: "Official Strixhaven",
		scopeSummary: "Owlin race, 5 Strixhaven College Student backgrounds, Strixhaven Initiate & Mascot feats, Silvery Barbs, Vortex Warp, Wither and Bloom, and 4 campus adventures.",
		highlights: [
			"Owlin Race & 5 College Backgrounds",
			"Silvery Barbs & Vortex Warp",
			"Strixhaven Initiate Feats"
		],
		pdfUrl: ddbSource("scc"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-egtw",
		shortCode: "EGtW",
		title: "Explorer's Guide to Wildemount",
		system: "5e-2014",
		bookType: "Setting & Lore",
		editionYear: "2020",
		license: "Official Exandria",
		scopeSummary: "Chronurgy & Graviturgy Wizards, Echo Knight Fighter, 15 Dunamancy spells (Gift of Alacrity, Fortune’s Favor, Dark Star, Ravenous Void), Hollow One, and Vestiges of Divergence.",
		highlights: [
			"Echo Knight & Chronurgy Wizard",
			"15 Dunamancy Spells",
			"Vestiges of Divergence"
		],
		pdfUrl: ddbSource("egtw"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-moot",
		shortCode: "MOoT",
		title: "Mythic Odysseys of Theros",
		system: "5e-2014",
		bookType: "Setting & Lore",
		editionYear: "2020",
		license: "Official Theros",
		scopeSummary: "Leonin & Satyr races, Oath of Glory Paladin, College of Eloquence Bard, Supernatural Gifts, Piety system, and Mythic Monsters.",
		highlights: [
			"Leonin & Satyr Races",
			"Eloquence Bard & Glory Paladin",
			"Piety & Mythic Encounters"
		],
		pdfUrl: ddbSource("moot"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-sais",
		shortCode: "SAiS",
		title: "Spelljammer: Adventures in Space",
		system: "5e-2014",
		bookType: "Setting & Lore",
		editionYear: "2022",
		license: "Official Spelljammer",
		scopeSummary: "Astral Elf, Autognome, Giff, Hadozee, Plasmoid, Thri-kreen, Astral Drifter & Wildspacer backgrounds, spelljamming ship combat, and Boo’s Astral Menagerie.",
		highlights: [
			"6 Wildspace Races",
			"Spelljamming Helm & Ship Combat",
			"Astral Menagerie Bestiary"
		],
		pdfUrl: ddbSource("sais"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-paitm",
		shortCode: "PAitM",
		title: "Planescape: Adventures in the Multiverse",
		system: "5e-2014",
		bookType: "Setting & Lore",
		editionYear: "2023",
		license: "Official Planescape",
		scopeSummary: "Sigil & the Outlands, Gate Warden & Planar Philosopher backgrounds, Scion of the Outer Planes & Planar Feats, and Morte’s Planar Parade.",
		highlights: [
			"Planar Feats & Backgrounds",
			"Sigil & Outlands Gazetteer",
			"Morte’s Planar Parade"
		],
		pdfUrl: ddbSource("paitm"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-ggtr",
		shortCode: "GGtR",
		title: "Guildmasters' Guide to Ravnica",
		system: "5e-2014",
		bookType: "Setting & Lore",
		editionYear: "2018",
		license: "Official Ravnica",
		scopeSummary: "Centaur, Loxodon, Minotaur, Simic Hybrid, Vedalken, Order Domain Cleric, Circle of Spores Druid, and 10 Ravnica Guild Backgrounds with expanded spell lists.",
		highlights: [
			"5 Ravnica Races",
			"Order Cleric & Spores Druid",
			"10 Guild Backgrounds"
		],
		pdfUrl: ddbSource("ggtr"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-dsotdq",
		shortCode: "DSotDQ",
		title: "Dragonlance: Shadow of the Dragon Queen",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2022",
		license: "Official Dragonlance",
		scopeSummary: "Kender race, Lunar Sorcery Sorcerer, Knight of Solamnia & Mage of High Sorcery backgrounds and feat trees, plus the War of the Lance campaign.",
		highlights: [
			"Kender & Lunar Sorcery",
			"Squire of Solamnia & High Sorcery Feats",
			"Krynn War Campaign"
		],
		pdfUrl: ddbSource("dsotdq"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-ai",
		shortCode: "AI",
		title: "Acquisitions Incorporated",
		system: "5e-2014",
		bookType: "Setting & Lore",
		editionYear: "2019",
		license: "Official 5e Supplement",
		scopeSummary: "Verdan race, Franchise roles & headquarters rules, 5 corporate backgrounds, and 7 Acquisitions Incorporated spells (Distort Value, Fast Friends, Gift of Gab, Jim’s Magic Missile).",
		highlights: [
			"Verdan Playable Race",
			"Franchise System & Backgrounds",
			"7 Unique Spells"
		],
		pdfUrl: ddbSource("ai"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-gos",
		shortCode: "GoS",
		title: "Ghosts of Saltmarsh",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2019",
		license: "Official 5e Anthology",
		scopeSummary: "Nautical ship rules, Fisher/Marine/Shipwright/Smuggler backgrounds, and 7 classic Greyhawk coastal adventures.",
		highlights: [
			"4 Nautical Backgrounds",
			"Ship & Naval Combat Rules",
			"7 Coastal Adventures"
		],
		pdfUrl: ddbSource("gos"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-wbtw",
		shortCode: "WBtW",
		title: "The Wild Beyond the Witchlight",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2021",
		license: "Official 5e Campaign",
		scopeSummary: "Fairy & Harengon races, Feylost & Witchlight Hand backgrounds, Prismeer Domain of Delight, and combat-optional Feywild campaign.",
		highlights: [
			"Fairy & Harengon Races",
			"Feylost & Witchlight Hand",
			"Feywild Campaign"
		],
		pdfUrl: ddbSource("twbtw"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-toa",
		shortCode: "ToA",
		title: "Tomb of Annihilation",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2017",
		license: "Official 5e Campaign",
		scopeSummary: "Chult hexcrawl survival, Anthropologist & Archaeologist backgrounds, Death Curse rules, dinosaur racing, and the Tomb of the Nine Gods.",
		highlights: [
			"Anthropologist & Archaeologist",
			"Chult Hexcrawl Rules",
			"Acererak & Tomb of Nine Gods"
		],
		pdfUrl: ddbSource("toa"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-bgdia",
		shortCode: "BGDIA",
		title: "Baldur's Gate: Descent into Avernus",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2019",
		license: "Official 5e Campaign",
		scopeSummary: "Faceless background, Baldur’s Gate Gazetteer, Infernal War Machines, Devilish Contracts, and Avernus planar campaign.",
		highlights: [
			"Faceless Background",
			"Infernal War Machines",
			"Baldur’s Gate & Avernus"
		],
		pdfUrl: ddbSource("bgdia"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-cos",
		shortCode: "CoS",
		title: "Curse of Strahd",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2016",
		license: "Official 5e Campaign",
		scopeSummary: "Haunted One background, Tarokka Deck fortunes, Barovia sandbox, Castle Ravenloft, and Strahd von Zarovich.",
		highlights: [
			"Haunted One Background",
			"Tarokka Card Reading",
			"Castle Ravenloft Sandbox"
		],
		pdfUrl: ddbSource("cos"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-skt",
		shortCode: "SKT",
		title: "Storm King's Thunder",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2016",
		license: "Official 5e Campaign",
		scopeSummary: "Giant Ordning crisis across the Savage Frontier, Rune Magic items, and six giant strongholds.",
		highlights: [
			"Savage Frontier Sandbox",
			"Rune Magic Items",
			"6 Giant Strongholds"
		],
		pdfUrl: ddbSource("skt"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-oota",
		shortCode: "OotA",
		title: "Out of the Abyss",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2015",
		license: "Official 5e Campaign",
		scopeSummary: "Underdark survival, Madness tables, Menzoberranzan, Blingdenstone, and Demon Lord stat blocks (Demogorgon, Orcus, Zuggtmoy, Jubilex, Graz’zt, Baphomet, Yeenoghu).",
		highlights: [
			"Underdark Survival Rules",
			"Madness Tables",
			"Demon Lord Stat Blocks"
		],
		pdfUrl: ddbSource("oota"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-pota",
		shortCode: "PotA",
		title: "Princes of the Apocalypse",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2015",
		license: "Official 5e Campaign",
		scopeSummary: "Dessarin Valley elemental cults, Genasi/EEPC spells appendix, and the four Princes of Elemental Evil.",
		highlights: [
			"Elemental Spells Appendix",
			"4 Elemental Cult Temples",
			"Princes of Elemental Evil"
		],
		pdfUrl: ddbSource("pota"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-tod",
		shortCode: "ToD",
		title: "Tyranny of Dragons (HotDQ & RoT)",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2019",
		license: "Official 5e Campaign",
		scopeSummary: "Combined Hoard of the Dragon Queen and The Rise of Tiamat campaign with Dragon Masks and Tiamat’s CR 30 stat block.",
		highlights: [
			"Cult of the Dragon",
			"Dragon Masks Artifacts",
			"Tiamat CR 30 Encounter"
		],
		pdfUrl: ddbSource("tod"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-wdh",
		shortCode: "WDH",
		title: "Waterdeep: Dragon Heist",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2018",
		license: "Official 5e Campaign",
		scopeSummary: "Volo’s Waterdeep Enchiridion, Trollskull Manor tavern rules, 4 seasonal villain paths (Xanathar, Manshoon, Jarlaxle, Cassalanters).",
		highlights: [
			"Waterdeep Enchiridion",
			"4 Seasonal Villains",
			"Urban Heist Rules"
		],
		pdfUrl: ddbSource("wdh"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-wdmm",
		shortCode: "WDMM",
		title: "Waterdeep: Dungeon of the Mad Mage",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2018",
		license: "Official 5e Campaign",
		scopeSummary: "23-level megadungeon Undermountain from Level 5 to Level 20, Elder Runes, Skullport, and Halaster Blackcloak.",
		highlights: [
			"23 Megadungeon Levels",
			"Levels 5–20 Campaign",
			"Elder Runes & Halaster"
		],
		pdfUrl: ddbSource("wdmm"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-idrotf",
		shortCode: "IDRotF",
		title: "Icewind Dale: Rime of the Frostmaiden",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2020",
		license: "Official 5e Campaign",
		scopeSummary: "Character Secrets, arctic survival, Ten-Towns sandbox, Netherese enclave Ythryn, Frost Fingers & Blade of Disaster spells, and Auril the Frostmaiden.",
		highlights: [
			"Character Secrets",
			"Arctic Survival & Ten-Towns",
			"Auril & Netherese Magic"
		],
		pdfUrl: ddbSource("idrotf"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-cm",
		shortCode: "CM",
		title: "Candlekeep Mysteries",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2021",
		license: "Official 5e Anthology",
		scopeSummary: "17 mystery one-shot adventures for Levels 1–16 tied to enchanted books in the great fortress-library of Candlekeep.",
		highlights: [
			"17 Mystery Adventures",
			"Candlekeep Library Lore",
			"Levels 1–16 One-Shots"
		],
		pdfUrl: ddbSource("cm"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-jttrc",
		shortCode: "JttRC",
		title: "Journeys through the Radiant Citadel",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2022",
		license: "Official 5e Anthology",
		scopeSummary: "13 culturally rich adventures across 15 new planar civilizations linked by the Ethereal Plane hub of the Radiant Citadel.",
		highlights: [
			"13 Planar Adventures",
			"Radiant Citadel Hub",
			"Levels 1–14 Anthology"
		],
		pdfUrl: ddbSource("jttrc"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-kftgv",
		shortCode: "KftGV",
		title: "Keys from the Golden Vault",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2023",
		license: "Official 5e Anthology",
		scopeSummary: "13 high-stakes heist adventures (Levels 1–11) with player-facing maps, rival crews, and Golden Vault patron rules.",
		highlights: [
			"13 Heist Adventures",
			"Player-Facing Blueprint Maps",
			"Golden Vault Patron"
		],
		pdfUrl: ddbSource("kftgv"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-pabtso",
		shortCode: "PaBTSO",
		title: "Phandelver and Below: The Shattered Obelisk",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2023",
		license: "Official 5e Campaign",
		scopeSummary: "Expanded Lost Mine of Phandelver leading into Far Realm Mind Flayer horror from Levels 1 to 12, plus psionic mutations.",
		highlights: [
			"Expanded Phandelver",
			"Far Realm & Mind Flayers",
			"Levels 1–12 Campaign"
		],
		pdfUrl: ddbSource("pabtso"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-veor",
		shortCode: "VEoR",
		title: "Vecna: Eve of Ruin",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2024",
		license: "Official 5e High-Level Campaign",
		scopeSummary: "Multiverse-spanning Levels 10–20 epic assembling the Rod of Seven Parts across Forgotten Realms, Planescape, Spelljammer, Eberron, Ravenloft, Dragonlance, and Greyhawk.",
		highlights: [
			"Levels 10–20 Multiverse Epic",
			"Rod of Seven Parts",
			"Vecna the Archlich"
		],
		pdfUrl: ddbSource("veor"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-qftis",
		shortCode: "QftIS",
		title: "Quests from the Infinite Staircase",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2024",
		license: "Official 5e Anthology",
		scopeSummary: "6 classic D&D dungeon adventures updated for 5e (The Lost City, Expedition to the Barrier Peaks, When a Star Falls, Beyond the Crystal Cave, Pharaoh, The Lost Caverns of Tsojcanth).",
		highlights: [
			"6 Classic Updated Modules",
			"Barrier Peaks Sci-Fi Gear",
			"Levels 1–13 Anthology"
		],
		pdfUrl: ddbSource("qftis"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-tftyp",
		shortCode: "TftYP",
		title: "Tales from the Yawning Portal",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2017",
		license: "Official 5e Anthology",
		scopeSummary: "7 legendary classic dungeons updated to 5e: Sunless Citadel, Forge of Fury, Hidden Shrine of Tamoachan, White Plume Mountain, Dead in Thay, Against the Giants, Tomb of Horrors.",
		highlights: [
			"7 Legendary Dungeons",
			"White Plume Artifacts",
			"Tomb of Horrors"
		],
		pdfUrl: ddbSource("tftyp"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-cotn",
		shortCode: "CotN",
		title: "Critical Role: Call of the Netherdeep",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2022",
		license: "Official Exandria Campaign",
		scopeSummary: "Levels 3–12 Exandria campaign spanning Xhorhas, Ank’Harel, and the underwater Netherdeep with Ruidium corruption and Rival Party mechanics.",
		highlights: [
			"Rival Adventuring Party",
			"Ruidium Magic Items",
			"Ank’Harel & Netherdeep"
		],
		pdfUrl: ddbSource("cotn"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-lmop",
		shortCode: "LMoP",
		title: "Lost Mine of Phandelver (Starter Set)",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2014",
		license: "Official 5e Starter Set",
		scopeSummary: "Classic Levels 1–5 introductory Forgotten Realms adventure around Phandalin, Cragmaw Hideout, and Wave Echo Cave.",
		highlights: [
			"Classic Starter Adventure",
			"Levels 1–5 Campaign",
			"Wave Echo Cave"
		],
		pdfUrl: ddbSource("lmop"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-5e14-doip",
		shortCode: "DoIP",
		title: "Dragon of Icespire Peak (Essentials Kit)",
		system: "5e-2014",
		bookType: "Adventure & Anthology",
		editionYear: "2019",
		license: "Official 5e Essentials Kit",
		scopeSummary: "Job-board sandbox around Phandalin with early Sidekick rules and Cryovain the Young White Dragon.",
		highlights: [
			"Sidekick Rules",
			"Phandalin Job Board",
			"Cryovain Encounter"
		],
		pdfUrl: ddbSource("doip"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-55e-phb24",
		shortCode: "PHB '24",
		title: "Player's Handbook (2024) & SRD 5.2",
		system: "5e-2024",
		bookType: "Core Rulebook",
		editionYear: "2024",
		license: "SRD 5.2 / CC-BY-4.0",
		scopeSummary: "Revised 2024 core rules: 12 classes with 48 subclasses, 10 Species, 16 Backgrounds with Origin Feats & +2/+1 ability boosts, Weapon Masteries, Epic Boons, and 390+ revised spells.",
		highlights: [
			"48 Revised Subclasses",
			"Weapon Masteries & Origin Feats",
			"390+ Revised Spells"
		],
		pdfUrl: WOTC_SRD_52_URL,
		pdfLabel: "Official SRD 5.2 PDF",
		referenceUrl: ddbSource("phb-2024"),
		referenceLabel: "D&D Beyond"
	},
	{
		id: "rb-55e-free24",
		shortCode: "Free ’24",
		title: "D&D Free Rules (2024 Official Digital Rules)",
		system: "5e-2024",
		bookType: "Core Rulebook",
		editionYear: "2024",
		license: "Free Official WotC Rules",
		scopeSummary: "Official free 2024 ruleset covering core character creation, revised conditions, Exhaustion (-2 per level), Magic/Influence/Search/Study actions, and core spells.",
		highlights: [
			"Free Official 2024 Rules",
			"Revised Exhaustion & Actions",
			"Core Spells & Magic Items"
		],
		pdfUrl: DDB_FREE_RULES_2024,
		pdfLabel: "Official Free Rules",
		referenceUrl: WOTC_SRD_52_URL,
		referenceLabel: "SRD 5.2 PDF Hub"
	},
	{
		id: "rb-55e-dmg24",
		shortCode: "DMG '24",
		title: "Dungeon Master's Guide (2024)",
		system: "5e-2024",
		bookType: "Core Rulebook",
		editionYear: "2024",
		license: "Official 2024 Core",
		scopeSummary: "Bastion stronghold system, Greyhawk campaign setting, Magic Item crafting & Enspelled Weapons/Armor, Lore Glossary, and streamlined encounter budgets.",
		highlights: [
			"Bastions Strongholds",
			"Greyhawk Setting",
			"Enspelled Items & Crafting"
		],
		pdfUrl: ddbSource("dmg-2024"),
		pdfLabel: "Official Source / Digital",
		referenceUrl: WOTC_SRD_52_URL,
		referenceLabel: "SRD 5.2 PDF"
	},
	{
		id: "rb-55e-mm25",
		shortCode: "MM '25",
		title: "Monster Manual (2025)",
		system: "5e-2024",
		bookType: "Bestiary & Monsters",
		editionYear: "2025",
		license: "Official 2024 Core",
		scopeSummary: "500+ redesigned creatures for the 2024 rules with unified CR math, automatic on-hit riders, revised Legendary Resistances, and Apex CR 20+ threats (Blob of Annihilation, Colossus, Elemental Cataclysm).",
		highlights: [
			"500+ Revised Monsters",
			"Streamlined Stat Blocks",
			"New Apex CR 20+ Threats"
		],
		pdfUrl: ddbSource("mm-2024"),
		pdfLabel: "Official Source / Digital",
		referenceUrl: WOTC_SRD_52_URL,
		referenceLabel: "SRD 5.2 PDF"
	},
	{
		id: "rb-55e-frhof",
		shortCode: "FRHoF",
		title: "Forgotten Realms: Heroes of Faerûn",
		system: "5e-2024",
		bookType: "Rules Expansion",
		editionYear: "2025",
		license: "Official 2024 Forgotten Realms",
		scopeSummary: "2024 Forgotten Realms player guide adding 8 subclasses (Banneret, Bladesinger, Knowledge Cleric, Oath of the Noble Genies, Scion of the Three, Spellfire Sorcerer, Winter Walker, College of the Moon), Circle Magic, Faction Origin Feats, and Realms spells.",
		highlights: [
			"8 Realms Subclasses",
			"Circle Magic & Realms Spells",
			"Harper/Zhentarim/Emerald Enclave Feats"
		],
		pdfUrl: ddbSource("frhof"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-55e-fraif",
		shortCode: "FRAiF",
		title: "Forgotten Realms: Adventures in Faerûn",
		system: "5e-2024",
		bookType: "Setting & Lore",
		editionYear: "2025",
		license: "Official 2024 Forgotten Realms",
		scopeSummary: "DM guide to five iconic Faerûn regions (Baldur’s Gate, Calimshan, Dalelands, Icewind Dale, Moonshae Isles), 50+ drop-in adventures, and Faerûn monster & faction toolkits.",
		highlights: [
			"5 Regional Campaign Hubs",
			"50+ Drop-in Adventures",
			"Faerûn Bastions & Monsters"
		],
		pdfUrl: ddbSource("fraif"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-55e-efota",
		shortCode: "EFotA",
		title: "Eberron: Forge of the Artificer",
		system: "5e-2024",
		bookType: "Rules Expansion",
		editionYear: "2025",
		license: "Official 2024 Eberron",
		scopeSummary: "2024 revised Artificer (Alchemist, Armorer, Artillerist, Battle Smith, Cartographer), updated Warforged/Changeling/Kalashtar/Shifter/Khoravar species, Dragonmark Origin & General Feats, and Airship rules.",
		highlights: [
			"2024 Artificer & Cartographer",
			"5 Eberron Species",
			"Dragonmark Feats & Airships"
		],
		pdfUrl: ddbSource("efota"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-55e-dd25",
		shortCode: "DD '25",
		title: "Dragon Delves",
		system: "5e-2024",
		bookType: "Adventure & Anthology",
		editionYear: "2025",
		license: "Official 2024 Anthology",
		scopeSummary: "10 standalone dragon-lair adventures for Levels 1–12 built for the 2024 rules, featuring each of the 10 chromatic and metallic dragon types with solo-play options.",
		highlights: [
			"10 Dragon Adventures (Lvl 1–12)",
			"All Chromatic & Metallic Dragons",
			"2024 Rules Native"
		],
		pdfUrl: ddbSource("dragon-delves"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-55e-hotb",
		shortCode: "HotB",
		title: "Heroes of the Borderlands (2025 Starter Set)",
		system: "5e-2024",
		bookType: "Adventure & Anthology",
		editionYear: "2025",
		license: "Official 2024 Starter Set",
		scopeSummary: "2024-rules reimagining of Keep on the Borderlands featuring Caves of Chaos, modular play boards, beginner character options, and quick-start encounters.",
		highlights: [
			"Keep on the Borderlands 2024",
			"Caves of Chaos",
			"Quick-Start 2024 Rules"
		],
		pdfUrl: ddbSource("heroes-of-the-borderlands"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-55e-uni",
		shortCode: "Uni ’24",
		title: "Uni and the Hunt for the Lost Horn (Free 2024 Adventure)",
		system: "5e-2024",
		bookType: "Adventure & Anthology",
		editionYear: "2024",
		license: "Free Official WotC Release",
		scopeSummary: "Official free Level 4 adventure showcasing the 2024 Player’s Handbook rules with classic D&D cartoon heroes.",
		highlights: [
			"Free Official 2024 One-Shot",
			"Level 4 Pregens & Magic Items",
			"2024 Combat Showcase"
		],
		pdfUrl: "https://www.dndbeyond.com/claim/source/uni-and-the-hunt-for-the-lost-horn",
		pdfLabel: "Free Official Source"
	},
	{
		id: "rb-55e-lorwyn",
		shortCode: "LFL",
		title: "Lorwyn: First Light",
		system: "5e-2024",
		bookType: "Setting & Lore",
		editionYear: "2025",
		license: "Official 2024 Setting Supplement",
		scopeSummary: "Digital setting supplement bringing Lorwyn-Shadowmoor to the 2024 rules with Rimekin/Kithkin/Boggart/Changeling lore, twilight realm rules, and fey creatures.",
		highlights: [
			"Lorwyn-Shadowmoor Setting",
			"Feywild Species & Lore",
			"2024 Digital Supplement"
		],
		pdfUrl: ddbSource("lorwyn-first-light"),
		pdfLabel: "Official Source / Digital"
	},
	{
		id: "rb-55e-compat",
		shortCode: "5e Compat",
		title: "5e (2014 → 2024) Backward-Compatibility Rules (XGtE / TCoE / MPMM)",
		system: "5e-2024",
		bookType: "Rules Expansion",
		editionYear: "2024",
		license: "Official 2024 Compatibility",
		scopeSummary: "Official rules for using 2014-era subclasses, species, spells, and backgrounds inside a 2024 campaign (Level 3 subclass alignment, Origin Feat pairing, updated spell wording).",
		highlights: [
			"All 2014 Subclasses at Level 3",
			"Legacy Species & Spells Compat",
			"Origin Feat Conversion"
		],
		pdfUrl: DDB_FREE_RULES_2024,
		pdfLabel: "Official Compat Rules",
		referenceUrl: WOTC_SRD_52_URL,
		referenceLabel: "SRD 5.2 PDF"
	},
	{
		id: "rb-pf1e-crb",
		shortCode: "PF1e CRB",
		title: "Pathfinder 1e Core Rulebook",
		system: "pf1e",
		bookType: "Core Rulebook",
		editionYear: "2009",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "11 Core Classes, 7 Core Races, BAB iterative attacks, CMB/CMD, Touch & Flat-Footed AC, Skill Ranks, Feats, Prestige Classes, and 600+ classic spells.",
		highlights: [
			"11 Core Classes & 7 Core Races",
			"BAB / CMB / CMD / Touch AC",
			"600+ Core Spells & Feats"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Core Rulebook"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("PRPG Core Rulebook"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-apg",
		shortCode: "PF1e APG",
		title: "Advanced Player's Guide (PF1e)",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2010",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "6 Base Classes (Alchemist, Cavalier, Inquisitor, Oracle, Summoner, Witch), Archetypes, Hero Points, Character Traits, and 200+ feats & spells.",
		highlights: [
			"Alchemist, Inquisitor, Oracle, Witch",
			"Class Archetypes & Traits",
			"Hero Points & 200+ Feats"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Advanced Player's Guide"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Advanced Player's Guide"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-um",
		shortCode: "PF1e UM",
		title: "Ultimate Magic",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2011",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Magus class (Spell Combat & Spellstrike), Words of Power, Arcane Discoveries, Metamagic Feats, Outsider Binding, and 250+ spells.",
		highlights: [
			"Magus Class (Spellstrike)",
			"Arcane Discoveries",
			"250+ Spells & Metamagic"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Ultimate Magic"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Ultimate Magic"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-uc",
		shortCode: "PF1e UC",
		title: "Ultimate Combat",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2011",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Gunslinger, Ninja, and Samurai classes, Firearms & Siege rules, Combat Style Feat chains (Crane, Dragon, Snake), Performance Combat, and Eastern Weapons.",
		highlights: [
			"Gunslinger, Ninja, Samurai",
			"Style Feat Chains",
			"Firearms & Siege Engines"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Ultimate Combat"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Ultimate Combat"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-acg",
		shortCode: "PF1e ACG",
		title: "Advanced Class Guide",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2014",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "10 Hybrid Classes (Arcanist, Bloodrager, Brawler, Hunter, Investigator, Shaman, Skald, Slayer, Swashbuckler, Warpriest) plus 100+ archetypes, feats, and spells.",
		highlights: [
			"10 Hybrid Classes",
			"Slayer, Swashbuckler, Warpriest",
			"100+ Feats & Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Advanced Class Guide"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Advanced Class Guide"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-arg",
		shortCode: "PF1e ARG",
		title: "Advanced Race Guide",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2012",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Featured & Uncommon races (Aasimar, Tiefling, Catfolk, Dhampir, Drow, Fetchling, Goblin, Hobgoblin, Ifrit, Kobold, Orc, Oread, Ratfolk, Sylph, Tengu, Undine, Kitsune, Samsaran, Strix, Vanara, Vishkanya, Wayang), Alternate Racial Traits, and Race Builder.",
		highlights: [
			"30+ Playable Races",
			"Alternate Racial Traits",
			"Custom Race Builder"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Advanced Race Guide"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Advanced Race Guide"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-pu",
		shortCode: "PF1e PU",
		title: "Pathfinder Unchained",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2015",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Unchained Barbarian, Monk, Rogue (DEX-to-damage Finesse Training), and Summoner, Background Skills, Automatic Bonus Progression, and Stamina Combat Tricks.",
		highlights: [
			"Unchained Rogue, Monk, Barbarian",
			"Background Skills & ABP",
			"Variant 3-Action Economy"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Pathfinder Unchained"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Pathfinder Unchained"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-oa",
		shortCode: "PF1e OA",
		title: "Occult Adventures",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2015",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "6 Psychic Classes (Kineticist, Medium, Mesmerist, Occultist, Psychic, Spiritualist), Psychic Magic, Occult Skill Unlocks, Chakras, and Esoteric spells.",
		highlights: [
			"Kineticist, Psychic, Mesmerist",
			"Psychic Magic & Implements",
			"Occult Rituals & Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Occult Adventures"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Occult Adventures"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-ue",
		shortCode: "PF1e UE",
		title: "Ultimate Equipment",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2012",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Complete compendium of PF1e weapons, armor, alchemical gear, special materials (Adamantine, Mithral, Cold Iron), Big Six magic items, rings, staves, rods, and artifacts.",
		highlights: [
			"Complete Weapons & Armor",
			"Special Materials & Alchemy",
			"1,000+ Magic Items & Artifacts"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Ultimate Equipment"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Ultimate Equipment"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-ui",
		shortCode: "PF1e UI",
		title: "Ultimate Intrigue",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2016",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Vigilante class (Dual Identity & Social/Vigilante Talents), Verbal Duels, Influence & Heist subsystems, Intrigue archetypes, feats, and illusion/divination spells.",
		highlights: [
			"Vigilante Class",
			"Influence & Heist Rules",
			"Intrigue Feats & Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Ultimate Intrigue"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Ultimate Intrigue"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-uw",
		shortCode: "PF1e UW",
		title: "Ultimate Wilderness",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2017",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Shifter class, Ghoran/Vine Leshy/Gathlain races, Animal Companion archetypes, Harvesting & Hazards, Shifter aspects, and primal spells.",
		highlights: [
			"Shifter Class",
			"Vine Leshy & Gathlain",
			"Companion Archetypes & Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Ultimate Wilderness"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Ultimate Wilderness"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-ucamp",
		shortCode: "PF1e UCamp",
		title: "Ultimate Campaign",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2013",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Character Background Generator, Retraining rules, Downtime buildings & organizations, Kingdom Building, and Mass Combat.",
		highlights: [
			"Retraining & Downtime",
			"Kingdom Building",
			"Mass Combat & Story Feats"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Ultimate Campaign"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Ultimate Campaign"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-ha",
		shortCode: "PF1e HA",
		title: "Horror Adventures",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2016",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Corruptions (Vampirism, Lycanthropy, Lichdom), Sanity & Fear rules, Horror archetypes, occult feats, and dread spells.",
		highlights: [
			"Corruptions & Sanity Rules",
			"Horror Archetypes & Feats",
			"Fear & Dread Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Horror Adventures"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Horror Adventures"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-pa",
		shortCode: "PF1e PA",
		title: "Planar Adventures",
		system: "pf1e",
		bookType: "Setting & Lore",
		editionYear: "2018",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Great Beyond planar gazetteer, Duskwalker, Ganzi, Aphorite, Planar Conduit feats, planar archetypes, and interplanar spells.",
		highlights: [
			"Great Beyond Gazetteer",
			"Duskwalker, Ganzi, Aphorite",
			"Planar Feats & Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Planar Adventures"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Planar Adventures"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-ma",
		shortCode: "PF1e MA",
		title: "Mythic Adventures",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2013",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "6 Mythic Paths (Archmage, Champion, Guardian, Hierophant, Marshal, Trickster), Mythic Feats, Augmented Mythic Spells, and Legendary Items.",
		highlights: [
			"6 Mythic Paths",
			"Mythic Feats & Spells",
			"Mythic Monsters & Artifacts"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Mythic Adventures"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Mythic Adventures"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-gmg",
		shortCode: "PF1e GMG",
		title: "GameMastery Guide (PF1e)",
		system: "pf1e",
		bookType: "Core Rulebook",
		editionYear: "2010",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "NPC Gallery, Settlement stat blocks, Haunts, Chase cards, Hazards, Sanity/Drug/Gambling rules, and campaign design toolkits.",
		highlights: [
			"NPC Gallery & Settlements",
			"Haunts & Chase Rules",
			"GM Campaign Toolkits"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game GameMastery Guide"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("GameMastery Guide"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-b1",
		shortCode: "PF1e B1",
		title: "Pathfinder 1e Bestiary 1",
		system: "pf1e",
		bookType: "Bestiary & Monsters",
		editionYear: "2009",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "350+ classic fantasy monsters (Dragons, Liches, Goblins, Demons, Devils, Undead), Universal Monster Rules, and Monster Creation guidelines.",
		highlights: [
			"350+ Core Monsters",
			"Universal Monster Rules",
			"Creature Templates"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Bestiary"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Bestiary"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-b2",
		shortCode: "PF1e B2",
		title: "Pathfinder 1e Bestiary 2",
		system: "pf1e",
		bookType: "Bestiary & Monsters",
		editionYear: "2010",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "300+ monsters including Aeons, Agathions, Daemons, Proteans, Primal Dragons, Jabberwock, and elemental kin.",
		highlights: [
			"300+ Monsters",
			"Aeons, Daemons & Proteans",
			"Primal Dragons & Jabberwock"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Bestiary 2"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Bestiary 2"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-b3",
		shortCode: "PF1e B3",
		title: "Pathfinder 1e Bestiary 3",
		system: "pf1e",
		bookType: "Bestiary & Monsters",
		editionYear: "2011",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "300+ creatures including Imperial Dragons, Kami, Oni, Asuras, Divs, Kytons, Clockworks, and playable Tian Xia races (Kitsune, Nagaji, Vanara, Vishkanya).",
		highlights: [
			"Imperial Dragons & Oni",
			"Clockworks & Kami",
			"Tian Xia Playable Races"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Bestiary 3"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Bestiary 3"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-b4",
		shortCode: "PF1e B4",
		title: "Pathfinder 1e Bestiary 4",
		system: "pf1e",
		bookType: "Bestiary & Monsters",
		editionYear: "2013",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "250+ cosmic horror & mythic monsters including Great Old Ones (Cthulhu, Hastur), Outer Dragons, Kaiju, Psychopomps, and Changeling/Kitsune variants.",
		highlights: [
			"Great Old Ones & Kaiju",
			"Psychopomps & Outer Dragons",
			"Horror & Mythic Foes"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Bestiary 4"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Bestiary 4"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-b5",
		shortCode: "PF1e B5",
		title: "Pathfinder 1e Bestiary 5",
		system: "pf1e",
		bookType: "Bestiary & Monsters",
		editionYear: "2015",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "300+ psychic, planar, and esoteric creatures including Esoteric Dragons, Deep Ones, Shae, Sahkil, and playable Astomoi & Caligni.",
		highlights: [
			"300+ Psychic & Planar Foes",
			"Esoteric Dragons & Sahkil",
			"Occult Monster Templates"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Bestiary 5"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Bestiary 5"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-b6",
		shortCode: "PF1e B6",
		title: "Pathfinder 1e Bestiary 6",
		system: "pf1e",
		bookType: "Bestiary & Monsters",
		editionYear: "2017",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "200+ apex monsters including Archdevils, Demon Lords, Horsemen of the Apocalypse, Eldest, Empyreal Lords, and Green Man.",
		highlights: [
			"Archdevils & Horsemen",
			"Eldest & Empyreal Lords",
			"CR 20–30 Apex Threats"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Bestiary 6"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Bestiary 6"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-npc",
		shortCode: "PF1e NPC",
		title: "NPC Codex (PF1e)",
		system: "pf1e",
		bookType: "Bestiary & Monsters",
		editionYear: "2012",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "250+ ready-to-run leveled NPCs spanning Levels 1–20 across all 11 Core Classes, Prestige Classes, NPC Classes, and Iconic Heroes.",
		highlights: [
			"250+ Ready-to-Run NPCs",
			"Levels 1–20 All Core Classes",
			"Pathfinder Iconic Heroes"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game NPC Codex"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("NPC Codex"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-mc",
		shortCode: "PF1e MC",
		title: "Monster Codex (PF1e)",
		system: "pf1e",
		bookType: "Bestiary & Monsters",
		editionYear: "2014",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "20 classic monster races (Boggards, Bugbears, Drow, Duergar, Fire Giants, Ghouls, Gnolls, Goblins, Hobgoblins, Kobolds, Lizardfolk, Ogres, Orcs, Ratfolk, Sahuagin, Serpentfolk, Troglodytes, Trolls, Vampires) with class-leveled stat blocks, feats, and spells.",
		highlights: [
			"20 Monster Ecologies",
			"Leveled Monster Stat Blocks",
			"Monster Feats & Gear"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Monster Codex"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Monster Codex"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-vc",
		shortCode: "PF1e VC",
		title: "Villain Codex (PF1e)",
		system: "pf1e",
		bookType: "Bestiary & Monsters",
		editionYear: "2016",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "20 complete villainous organizations (Assassins’ Guild, Pirates, Cultists, Mercenaries, Thieves, Necromancers) with leveled leaders and henchmen.",
		highlights: [
			"20 Villain Organizations",
			"Leveled Bosses & Henchmen",
			"Ready-to-Drop Encounter Sets"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Villain Codex"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Villain Codex"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-iswg",
		shortCode: "PF1e ISWG",
		title: "Inner Sea World Guide",
		system: "pf1e",
		bookType: "Setting & Lore",
		editionYear: "2011",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Definitive Golarion campaign setting hardcover: 40+ nations of Avistan & Garund, Deities, Prestige Classes, Regional Feats, and Equipment.",
		highlights: [
			"40+ Golarion Nations",
			"Core Deities & Domains",
			"Regional Feats & Prestige Classes"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Campaign Setting Inner Sea World Guide"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Inner Sea World Guide"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-isg",
		shortCode: "PF1e ISG",
		title: "Inner Sea Gods",
		system: "pf1e",
		bookType: "Setting & Lore",
		editionYear: "2014",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "20 Core Deities of Golarion with Deific Obedience boons, Evangelist/Exalted/Sentinel prestige classes, Divine Fighting Techniques, feats, and spells.",
		highlights: [
			"20 Core Deities & Boons",
			"Deific Obedience Feats",
			"Divine Spells & Archetypes"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Campaign Setting Inner Sea Gods"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Inner Sea Gods"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-isr",
		shortCode: "PF1e ISR",
		title: "Inner Sea Races",
		system: "pf1e",
		bookType: "Setting & Lore",
		editionYear: "2015",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Golarion cultural lore, human ethnicities, alternate racial traits, racial feats, and equipment for 30+ Inner Sea ancestries.",
		highlights: [
			"Human Ethnicities & Lore",
			"Alternate Racial Traits",
			"Racial Feats & Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Campaign Setting Inner Sea Races"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Inner Sea Races"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-ism",
		shortCode: "PF1e ISM",
		title: "Inner Sea Magic",
		system: "pf1e",
		bookType: "Setting & Lore",
		editionYear: "2011",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Varisian Tattoo, Thassilonian Sin Magic, Cyphermage, Primal Magic, Shadow Magic, Spellblights, and regional caster archetypes.",
		highlights: [
			"Thassilonian Sin Magic",
			"Magical Academies & Archetypes",
			"Regional Spells & Feats"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Campaign Setting Inner Sea Magic"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Inner Sea Magic"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-isc",
		shortCode: "PF1e ISC",
		title: "Inner Sea Combat",
		system: "pf1e",
		bookType: "Setting & Lore",
		editionYear: "2014",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Martial organizations of Golarion (Aldori Swordlords, Hellknights, Red Mantis Assassins), Stamina/Style feats, and regional weapons.",
		highlights: [
			"Aldori, Hellknight & Red Mantis",
			"Regional Combat Feats",
			"Signature Weapons & Gear"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Campaign Setting Inner Sea Combat"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Inner Sea Combat"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-tech",
		shortCode: "PF1e Tech",
		title: "Technology Guide",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2014",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Numerian sci-fi gear: Laser Rifles, Plasma Weapons, Cybertech, Nanotech, Technomancer prestige class, and Android lore.",
		highlights: [
			"Laser & Plasma Firearms",
			"Cybertech & Nanotech",
			"Technomancer Prestige Class"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Campaign Setting Technology Guide"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Technology Guide"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-botd",
		shortCode: "PF1e BotD",
		title: "Book of the Damned (Hardcover)",
		system: "pf1e",
		bookType: "Setting & Lore",
		editionYear: "2017",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Complete fiendish lore of Hell, Abaddon, and the Abyss, Fiendish Obedience, Diabolist/Demoniac/Souldrinker prestige classes, and fiendish rituals.",
		highlights: [
			"Fiendish Obedience & Boons",
			"Infernal & Abyssal Spells",
			"Archfiend Lore"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Book of the Damned"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Book of the Damned"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-ag",
		shortCode: "PF1e AG",
		title: "Adventurer's Guide",
		system: "pf1e",
		bookType: "Setting & Lore",
		editionYear: "2017",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "18 iconic Golarion factions (Pathfinder Society, Aspis Consortium, Eagle Knights, Gray Maidens, Hellknights, Lantern Bearers) with archetypes, feats, and gear.",
		highlights: [
			"18 Golarion Factions",
			"Faction Archetypes & Feats",
			"Prestige Classes & Gear"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Roleplaying Game Adventurer's Guide"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf1eSource("Adventurer's Guide"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-wmh",
		shortCode: "PF1e WMH",
		title: "Weapon Master's Handbook & Armor Master's Handbook",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2015",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Advanced Weapon Training, Advanced Armor Training, Weapon/Armor Mastery Feats, and Divine Fighting Techniques.",
		highlights: [
			"Advanced Weapon Training",
			"Advanced Armor Training",
			"Weapon Mastery Feats"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Player Companion Weapon Master's Handbook"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: AON_PF1E_SOURCES,
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-mtt",
		shortCode: "PF1e MTT",
		title: "Magic Tactics Toolbox & Arcane Anthology",
		system: "pf1e",
		bookType: "Rules Expansion",
		editionYear: "2016",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Player Companion magic supplements featuring spellbooks, metamagic feats, Bloodline Mutations, and tactical combat spells.",
		highlights: [
			"Bloodline Mutations",
			"Metamagic & Spellbooks",
			"Tactical Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Player Companion Magic Tactics Toolbox"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: AON_PF1E_SOURCES,
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf1e-deg",
		shortCode: "PF1e DEG",
		title: "Dragon Empires Gazetteer & Distant Worlds",
		system: "pf1e",
		bookType: "Setting & Lore",
		editionYear: "2012",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Tian Xia nations, Wayang/Samsaran/Kitsune/Nagaji lore, plus Golarion’s solar system planets (Castrovel, Akiton, Triaxis, Verces).",
		highlights: [
			"Tian Xia Gazetteer",
			"Golarion Solar System",
			"Regional Traits & Races"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Campaign Setting Dragon Empires Gazetteer"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: AON_PF1E_SOURCES,
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-pc1",
		shortCode: "PF2e PC1",
		title: "Pathfinder 2e Player Core (Remaster)",
		system: "pf2e",
		bookType: "Core Rulebook",
		editionYear: "2023",
		license: "ORC License / Paizo Official",
		scopeSummary: "Remaster core: 8 classes (Bard, Cleric, Druid, Fighter, Ranger, Rogue, Witch, Wizard), 8 ancestries, 3-Action Economy, 4 Degrees of Success, Focus Spells, and Rank 1–10 Spells.",
		highlights: [
			"8 Remaster Core Classes",
			"3-Action Economy & TEML",
			"Rank 1–10 Remaster Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Player Core"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Player Core"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-pc2",
		shortCode: "PF2e PC2",
		title: "Pathfinder 2e Player Core 2 (Remaster)",
		system: "pf2e",
		bookType: "Core Rulebook",
		editionYear: "2024",
		license: "ORC License / Paizo Official",
		scopeSummary: "8 Remaster classes (Alchemist, Barbarian, Champion, Investigator, Monk, Oracle, Sorcerer, Swashbuckler), 8 ancestries (Catfolk, Hobgoblin, Kholo, Kobold, Lizardfolk, Ratfolk, Tengu, Tripkee), Versatile Heritages, and 40+ Archetypes.",
		highlights: [
			"8 Remaster Classes",
			"8 Ancestries + Versatile Heritages",
			"40+ Remaster Archetypes"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Player Core 2"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Player Core 2"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-gmc",
		shortCode: "PF2e GMC/MC",
		title: "GM Core & Monster Core (Remaster)",
		system: "pf2e",
		bookType: "Core Rulebook",
		editionYear: "2023",
		license: "ORC License / Paizo Official",
		scopeSummary: "Encounter math, Victory Points, Chases, Hazards, Magic Items & Fundamental Runes, plus 400+ Remaster Monster Core creatures & tradition Dragons.",
		highlights: [
			"Encounter Math & Subsystems",
			"Fundamental Runes & Magic Items",
			"400+ Remaster Monsters"
		],
		pdfUrl: paizoPdfSearch("Pathfinder GM Core"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("GM Core"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-mc2",
		shortCode: "PF2e MC2",
		title: "Monster Core 2 (Remaster)",
		system: "pf2e",
		bookType: "Bestiary & Monsters",
		editionYear: "2025",
		license: "ORC License / Paizo Official",
		scopeSummary: "Second Remaster bestiary updating hundreds of iconic creatures, new tradition dragons, planar outsiders, and high-level apex bosses.",
		highlights: [
			"350+ Remaster Creatures",
			"New Tradition Dragons",
			"Updated Boss Templates"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Monster Core 2"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: AON_PF2E_SOURCES,
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-npcc",
		shortCode: "PF2e NPC",
		title: "Pathfinder 2e NPC Core (Remaster)",
		system: "pf2e",
		bookType: "Bestiary & Monsters",
		editionYear: "2025",
		license: "ORC License / Paizo Official",
		scopeSummary: "250+ ready-to-play Remaster NPCs across themed factions (Guards, Thieves, Scholars, Priests, Mercenaries, Royals) plus ancestry adjustments.",
		highlights: [
			"250+ Remaster NPCs",
			"Themed Organizations",
			"Quick Ancestry Templates"
		],
		pdfUrl: paizoPdfSearch("Pathfinder NPC Core"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("NPC Core"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-crb",
		shortCode: "PF2e CRB",
		title: "Pathfinder 2e Core Rulebook (Legacy 2019)",
		system: "pf2e",
		bookType: "Core Rulebook",
		editionYear: "2019",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Original PF2e Core Rulebook introducing the 3-Action Economy, 12 launch classes, TEML proficiencies, and legacy OGL spells.",
		highlights: [
			"Original 12 PF2e Classes",
			"Legacy Spell Schools",
			"Original Core Feats"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Core Rulebook Second Edition"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Core Rulebook"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-gmg",
		shortCode: "PF2e GMG",
		title: "Gamemastery Guide (Legacy 2020)",
		system: "pf2e",
		bookType: "Core Rulebook",
		editionYear: "2020",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Free Archetype, Dual Class, Proficiency Without Level, Relics, Vehicles, Infiltration, and Research subsystems.",
		highlights: [
			"Free Archetype Variant",
			"Dual Class & Relics",
			"Subsystems & NPC Gallery"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Gamemastery Guide Second Edition"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Gamemastery Guide"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-b1",
		shortCode: "PF2e B1",
		title: "Pathfinder 2e Bestiary 1 (Legacy)",
		system: "pf2e",
		bookType: "Bestiary & Monsters",
		editionYear: "2019",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "400+ classic creatures from Levels -1 to 25 for PF2e, including Chromatic & Metallic Dragons, Liches, and Fiends.",
		highlights: [
			"400+ Legacy Creatures",
			"Levels -1 to 25",
			"Classic Monster Abilities"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Bestiary Second Edition"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Bestiary"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-b2",
		shortCode: "PF2e B2",
		title: "Pathfinder 2e Bestiary 2 (Legacy)",
		system: "pf2e",
		bookType: "Bestiary & Monsters",
		editionYear: "2020",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "300+ monsters including Jabberwock, Primal Dragons, Aeons, Fey, Velstracs, and Undead horrors.",
		highlights: [
			"300+ Creatures",
			"Fey, Aeons & Velstracs",
			"Primal Dragons"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Bestiary 2 Second Edition"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Bestiary 2"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-b3",
		shortCode: "PF2e B3",
		title: "Pathfinder 2e Bestiary 3 (Legacy)",
		system: "pf2e",
		bookType: "Bestiary & Monsters",
		editionYear: "2021",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "300+ monsters including Imperial Dragons, Kami, Oni, Clockworks, Troop rules, and playable Strix/Automaton lore.",
		highlights: [
			"Troop Combat Rules",
			"Clockworks, Kami & Oni",
			"300+ Monsters"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Bestiary 3 Second Edition"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Bestiary 3"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-apg",
		shortCode: "PF2e APG",
		title: "Advanced Player's Guide (PF2e)",
		system: "pf2e",
		bookType: "Rules Expansion",
		editionYear: "2020",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Investigator, Oracle, Swashbuckler, Witch, 5 ancestries, 5 versatile heritages, 40 archetypes (Beastmaster, Medic, Sentinel, Marshal), and 100+ spells & feats.",
		highlights: [
			"40 Archetypes (Medic, Beastmaster)",
			"5 Versatile Heritages",
			"100+ Feats & Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Advanced Player's Guide Second Edition"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Advanced Player's Guide"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-som",
		shortCode: "PF2e SoM",
		title: "Secrets of Magic",
		system: "pf2e",
		bookType: "Rules Expansion",
		editionYear: "2021",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Magus (Spellstrike) and Summoner (Eidolon) classes, Flexible Spellcaster, Wellspring Mage, Runelord, Ley Lines, Grimoires, and 200+ spells.",
		highlights: [
			"Magus & Summoner Classes",
			"200+ Arcane/Divine/Occult/Primal Spells",
			"Grimoires & Ley Lines"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Secrets of Magic"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Secrets of Magic"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-gg",
		shortCode: "PF2e G&G",
		title: "Guns & Gears (Remastered)",
		system: "pf2e",
		bookType: "Rules Expansion",
		editionYear: "2025",
		license: "ORC License / Paizo Official",
		scopeSummary: "Gunslinger and Inventor classes, Automaton ancestry, Firearms, Siege Weapons, Clockwork Gadgets, and Vehicles updated to Remaster ORC.",
		highlights: [
			"Gunslinger & Inventor",
			"Automaton Ancestry",
			"Firearms & Clockwork Gadgets"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Guns and Gears Remastered"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Guns & Gears"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-da",
		shortCode: "PF2e DA",
		title: "Dark Archive",
		system: "pf2e",
		bookType: "Rules Expansion",
		editionYear: "2022",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Psychic (Unleash Psyche & Amped Cantrips) and Thaumaturge (Exploit Vulnerability) classes, Deviant Abilities, Time Mage, and Occult spells.",
		highlights: [
			"Psychic & Thaumaturge Classes",
			"Deviant & Aftermath Feats",
			"Esoteric Occult Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Dark Archive"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Dark Archive"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-roe",
		shortCode: "PF2e RoE",
		title: "Rage of Elements",
		system: "pf2e",
		bookType: "Rules Expansion",
		editionYear: "2023",
		license: "ORC License / Paizo Official",
		scopeSummary: "Kineticist class (Air, Earth, Fire, Metal, Water, Wood impulses), Ardande & Talos heritages, Elemental Planes lore, and 100+ elemental spells.",
		highlights: [
			"Kineticist (6 Elements)",
			"Metal & Wood Planes",
			"100+ Elemental Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Rage of Elements"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Rage of Elements"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-hotw",
		shortCode: "PF2e HotW",
		title: "Howl of the Wild",
		system: "pf2e",
		bookType: "Rules Expansion",
		editionYear: "2024",
		license: "ORC License / Paizo Official",
		scopeSummary: "6 wild ancestries (Athamaru, Awakened Animal, Centaur, Merfolk, Minotaur, Surki), Werecreature & Clawdancer archetypes, wild animal companions, and primal spells.",
		highlights: [
			"6 Wild Ancestries",
			"Werecreature & Clawdancer",
			"Primal Spells & Companions"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Howl of the Wild"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Howl of the Wild"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-woi",
		shortCode: "PF2e WoI",
		title: "War of Immortals",
		system: "pf2e",
		bookType: "Rules Expansion",
		editionYear: "2024",
		license: "ORC License / Paizo Official",
		scopeSummary: "Animist and Exemplar classes, Mythic Rules & Mythic Callings/Destinies, Bloodrager & Avenger class archetypes, and mythic spells.",
		highlights: [
			"Animist & Exemplar Classes",
			"PF2e Mythic Rules",
			"Class Archetypes & Mythic Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder War of Immortals"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("War of Immortals"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-botd",
		shortCode: "PF2e BotD",
		title: "Book of the Dead",
		system: "pf2e",
		bookType: "Rules Expansion",
		editionYear: "2022",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Skeleton ancestry, Undead Archetypes (Ghoul, Ghost, Lich, Mummy, Vampire, Zombie), Soul Warden, necromantic spells, and undead bestiary.",
		highlights: [
			"Skeleton Ancestry",
			"Lich, Vampire & Ghost Archetypes",
			"Undead Spells & Bestiary"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Book of the Dead"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Book of the Dead"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-tv",
		shortCode: "PF2e TV",
		title: "Treasure Vault (Remastered)",
		system: "pf2e",
		bookType: "Rules Expansion",
		editionYear: "2025",
		license: "ORC License / Paizo Official",
		scopeSummary: "600+ new weapons, armor, alchemical bombs/elixirs, talismans, spellhearts, relics, intelligent items, and alternative crafting rules.",
		highlights: [
			"600+ Weapons, Armor & Items",
			"Spellhearts & Alchemy",
			"Crafting & Relic Rules"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Treasure Vault Remastered"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Treasure Vault"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-bc",
		shortCode: "PF2e BC",
		title: "Battlecry!",
		system: "pf2e",
		bookType: "Rules Expansion",
		editionYear: "2025",
		license: "ORC License / Paizo Official",
		scopeSummary: "Commander (Tactics & Banner) and Guardian (Taunt & Heavy Armor Defense) classes, Jotunborn ancestry, Skirmish mass-combat rules, and war archetypes.",
		highlights: [
			"Commander & Guardian Classes",
			"Jotunborn Ancestry",
			"Skirmish & Warfare Rules"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Battlecry"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Battlecry!"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-lo",
		shortCode: "PF2e LO",
		title: "Lost Omens Compendium (Ancestry, Character, Tian Xia & Divine Mysteries)",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2024",
		license: "ORC / OGL Paizo Official",
		scopeSummary: "Aggregated Lost Omens player options spanning ancestries, divine domains, regional archetypes, and Golarion setting feats.",
		highlights: [
			"25+ Lost Omens Ancestries",
			"Regional Archetypes",
			"Golarion Deities & Domains"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: AON_PF2E_SOURCES,
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-lowg",
		shortCode: "LO:WG",
		title: "Lost Omens: World Guide",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2019",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Overview of all 10 Inner Sea regions in the Age of Lost Omens with regional backgrounds and 10 faction archetypes (Aldori Duelist, Red Mantis, Magic Warrior).",
		highlights: [
			"10 Inner Sea Regions",
			"Regional Backgrounds",
			"10 Iconic Archetypes"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens World Guide"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("World Guide"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-locg",
		shortCode: "LO:CG",
		title: "Lost Omens: Character Guide",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2019",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Hobgoblin, Leshy, and Lizardfolk ancestries, Hellknight/Firebrand/Knights of Lastwall/Magaambya/Pathfinder Society archetypes, and ancestry feats.",
		highlights: [
			"Leshy, Hobgoblin, Lizardfolk",
			"Pathfinder Society & Hellknight",
			"Magaambya & Firebrands"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens Character Guide"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Character Guide"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-loag",
		shortCode: "LO:AG",
		title: "Lost Omens: Ancestry Guide",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2021",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "10 uncommon & rare ancestries (Android, Aphorite, Azarketi, Beastkin, Fetchling, Fleshwarp, Geniekin, Kitsune, Sprite, Strix) plus expanded ancestry feats.",
		highlights: [
			"Android, Kitsune, Sprite, Strix",
			"Fleshwarp & Fetchling",
			"Geniekin Versatile Heritages"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens Ancestry Guide"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Ancestry Guide"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-logm",
		shortCode: "LO:G&M",
		title: "Lost Omens: Gods & Magic",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2020",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "20 Core Deities, Pantheons, Alternate Domains, Divine Focus Spells, and Divine Intercessions across Golarion.",
		highlights: [
			"20 Core Deities & Boons",
			"Alternate Domains",
			"Divine Focus Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens Gods and Magic"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Gods & Magic"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-lodm",
		shortCode: "LO:DM",
		title: "Lost Omens: Divine Mysteries",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2024",
		license: "ORC License / Paizo Official",
		scopeSummary: "Remaster update to Golarion’s pantheons after Godsrain, Battle Harbinger Cleric, Palatine Detective, Mortal Herald, new domains, and divine spells.",
		highlights: [
			"Remaster Deities & Domains",
			"Battle Harbinger & Mortal Herald",
			"New Divine Spells & Feats"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens Divine Mysteries"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Divine Mysteries"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-lome",
		shortCode: "LO:ME",
		title: "Lost Omens: The Mwangi Expanse",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2021",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Anadi, Conrasu, Goloma, Grippli, Gnoll (Kholo), and Shisk ancestries, Nantambu & Magaambya gazetteer, and Mwangi deities & monsters.",
		highlights: [
			"6 Mwangi Ancestries",
			"Nantambu & Magaambya Lore",
			"Mwangi Gods & Creatures"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens The Mwangi Expanse"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Mwangi Expanse"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-loil",
		shortCode: "LO:IL",
		title: "Lost Omens: Impossible Lands",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2022",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Ghoran, Kashrishi, Nagaji, Vanara, and Vishkanya ancestries, Alkenstar/Geb/Jalmeray/Nex gazetteer, and Impossible Lands archetypes.",
		highlights: [
			"5 Impossible Lands Ancestries",
			"Nex, Geb & Alkenstar",
			"Regional Archetypes & Gear"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens Impossible Lands"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Impossible Lands"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-lotxwg",
		shortCode: "LO:TXWG",
		title: "Lost Omens: Tian Xia World Guide",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2024",
		license: "ORC License / Paizo Official",
		scopeSummary: "Complete Remaster gazetteer of Tian Xia’s nations, history, calendar, deities, and cultures.",
		highlights: [
			"Tian Xia Gazetteer",
			"Tian Xia Deities",
			"Cultural Lore & Backgrounds"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens Tian Xia World Guide"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Tian Xia World Guide"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-lotxcg",
		shortCode: "LO:TXCG",
		title: "Lost Omens: Tian Xia Character Guide",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2024",
		license: "ORC License / Paizo Official",
		scopeSummary: "6 Tian Xia ancestries (Samsaran, Sarangay, Tanuki, Wayang, Yaksha, Yaoguai), Hungerseed heritage, Five-Breath Vanguard, Spirit Warrior, and Eastern weapons & spells.",
		highlights: [
			"6 Tian Xia Ancestries",
			"Spirit Warrior Archetype",
			"Eastern Weapons & Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens Tian Xia Character Guide"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Tian Xia Character Guide"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-logb",
		shortCode: "LO:GB",
		title: "Lost Omens: The Grand Bazaar",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2021",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Poppet ancestry, Absalom marketplace shops, Spellhearts, Assistive Items, Runes, and Captivator & Spell Trickster archetypes.",
		highlights: [
			"Poppet Ancestry",
			"Spellhearts & Unique Items",
			"Captivator Archetype"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens The Grand Bazaar"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Grand Bazaar"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-lokl",
		shortCode: "LO:KoL",
		title: "Lost Omens: Knights of Lastwall",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2022",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Undead-hunting archetypes, Knight Vigilant & Knight Reclaimant feats, radiant anti-undead spells, and sacred shields & gear.",
		highlights: [
			"Anti-Undead Archetypes",
			"Knight Feats & Spells",
			"Gravelands Lore"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens Knights of Lastwall"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Knights of Lastwall"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-lofb",
		shortCode: "LO:FB",
		title: "Lost Omens: Firebrands",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2023",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Swashbuckling revolutionary skill feats, Firebrand Braggart & Daredevil archetypes, flashy spells, and rebellion gear.",
		highlights: [
			"Firebrand Archetypes",
			"Daring Skill Feats",
			"Rebellion Gear & Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens Firebrands"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Firebrands"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-lohh",
		shortCode: "LO:HH",
		title: "Lost Omens: Highhelm",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2023",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Dwarven Sky Citadel gazetteer, Dwarven clan feats, Stalwart Defender archetype, and masterwork dwarven arms.",
		highlights: [
			"Sky Citadel Highhelm",
			"Stalwart Defender Archetype",
			"Dwarven Feats & Gear"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens Highhelm"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Highhelm"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-lora",
		shortCode: "LO:RA",
		title: "Lost Omens: Rival Academies",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2025",
		license: "ORC License / Paizo Official",
		scopeSummary: "Six legendary academies of Golarion (Magaambya, Acadamae, Kitharodian Academy, Monastery of Unblinking Flame, Cobyslarni, University of Lepidstadt), Runelord Remaster, and academic spells & feats.",
		highlights: [
			"6 Legendary Academies",
			"Remaster Runelord",
			"Academic Feats & Spells"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens Rival Academies"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Rival Academies"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-losk",
		shortCode: "LO:SK",
		title: "Lost Omens: Shining Kingdoms",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2025",
		license: "ORC License / Paizo Official",
		scopeSummary: "Remaster gazetteer of Andoran, Taldor, Kyonin, Galt, Five Kings Mountains, and Druma with regional archetypes, feats, and equipment.",
		highlights: [
			"Andoran, Taldor & Kyonin",
			"Regional Archetypes & Feats",
			"Shining Kingdoms Lore"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens Shining Kingdoms"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Shining Kingdoms"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-loabs",
		shortCode: "LO:Abs",
		title: "Lost Omens: Absalom, City of Lost Omens",
		system: "pf2e",
		bookType: "Setting & Lore",
		editionYear: "2021",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "Massive 400-page metropolis sourcebook detailing every district, guild, NPC, and intrigue hook of the City at the Center of the World.",
		highlights: [
			"Every Absalom District",
			"400+ Named Locations & NPCs",
			"Starstone Cathedral Lore"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens Absalom City of Lost Omens"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Absalom"),
		referenceLabel: "Archives of Nethys"
	},
	{
		id: "rb-pf2e-lomom",
		shortCode: "LO:MoM",
		title: "Lost Omens: Monsters of Myth & Travel Guide",
		system: "pf2e",
		bookType: "Bestiary & Monsters",
		editionYear: "2022",
		license: "OGL 1.0a / Paizo Official",
		scopeSummary: "20 legendary unique Golarion monsters (Sandpoint Devil, Fafnheir, Mosswater Marauder) plus daily life, weather, festivals, and fashion across the Inner Sea.",
		highlights: [
			"20 Legendary Unique Monsters",
			"Inner Sea Culture & Festivals",
			"Mythic Monster Hunts"
		],
		pdfUrl: paizoPdfSearch("Pathfinder Lost Omens Monsters of Myth"),
		pdfLabel: "Official Paizo PDF",
		referenceUrl: aonPf2eSearch("Monsters of Myth"),
		referenceLabel: "Archives of Nethys"
	}
];
// src/data/compendiumData.ts
var BASE_COMPENDIUM_ENTRIES = [
	{
		id: "spell-5e14-fireball",
		title: "Fireball",
		system: "5e-2014",
		category: "Spells",
		sourceBook: "Player's Handbook (2014) / SRD 5.1",
		bookId: "rb-5e14-phb",
		levelOrCr: "3rd-Level Evocation",
		summary: "A bright streak flashes from your finger to a point within 150 ft and blossoms into a 20-foot-radius sphere of flame.",
		mechanics: [
			"Casting Time: 1 Action · Range: 150 ft · Area: 20-ft radius sphere",
			"Save: DEX save for half damage · Base Damage: 8d6 fire",
			"At Higher Levels: +1d6 fire damage for each slot level above 3rd."
		],
		tags: [
			"Evocation",
			"Fire",
			"AoE",
			"DEX Save"
		],
		spellTemplate: {
			name: "Fireball",
			baseLevel: 3,
			school: "Evocation",
			castingTime: "1 Action",
			range: "150 ft",
			areaType: "sphere",
			areaSizeFt: 20,
			saveType: "DEX",
			damageDice: "8d6",
			scalingDicePerLevel: "1d6",
			scalingStep: 1,
			damageType: "fire",
			description: "Each creature in a 20-foot-radius sphere makes a Dexterity saving throw, taking 8d6 fire damage on a fail or half on a success.",
			system: "5e-2014"
		}
	},
	{
		id: "spell-5e14-toll-the-dead",
		title: "Toll the Dead",
		system: "5e-2014",
		category: "Spells",
		sourceBook: "Xanathar's Guide to Everything",
		bookId: "rb-5e14-xgte",
		levelOrCr: "Necromancy Cantrip",
		summary: "A dolorous bell tolls around a target within 60 ft: deals 1d8 necrotic damage, or 1d12 if the target is missing any Hit Points.",
		mechanics: [
			"Casting Time: 1 Action · Range: 60 ft · Save: Wisdom negates",
			"Damage: 1d8 necrotic (full HP) or 1d12 necrotic (injured target)",
			"Cantrip Scaling: +1 die at levels 5, 11, and 17 (up to 4d12)."
		],
		tags: [
			"Necromancy",
			"Cantrip",
			"XGtE",
			"WIS Save"
		],
		spellTemplate: {
			name: "Toll the Dead",
			baseLevel: 0,
			school: "Necromancy",
			castingTime: "1 Action",
			range: "60 ft",
			areaType: "single",
			saveType: "WIS",
			damageDice: "1d12",
			damageType: "necrotic",
			description: "Target makes a WIS save or takes 1d8 necrotic damage (1d12 if missing any HP). Scales at levels 5, 11, 17.",
			system: "5e-2014"
		}
	},
	{
		id: "spell-5e14-synaptic-static",
		title: "Synaptic Static",
		system: "5e-2014",
		category: "Spells",
		sourceBook: "Xanathar's Guide to Everything",
		bookId: "rb-5e14-xgte",
		levelOrCr: "5th-Level Enchantment",
		summary: "Psychic detonation in a 20-ft-radius sphere dealing 8d6 psychic damage (INT save) and subtracting 1d6 from failed targets’ attacks and ability checks.",
		mechanics: [
			"Casting Time: 1 Action · Range: 120 ft · Area: 20-ft-radius sphere",
			"Save: INT save for half · Damage: 8d6 psychic",
			"Muddled Thoughts (No Concentration!): Failed targets subtract 1d6 from attacks, ability checks, and Concentration saves for 1 minute (repeat INT save end of turn)."
		],
		tags: [
			"Enchantment",
			"Psychic",
			"INT Save",
			"XGtE"
		],
		spellTemplate: {
			name: "Synaptic Static",
			baseLevel: 5,
			school: "Enchantment",
			castingTime: "1 Action",
			range: "120 ft",
			areaType: "sphere",
			areaSizeFt: 20,
			saveType: "INT",
			damageDice: "8d6",
			damageType: "psychic",
			description: "20-ft-radius psychic blast (8d6 psychic, INT save half). Failed targets suffer -1d6 to attacks, checks, and Concentration saves.",
			system: "5e-2014"
		}
	},
	{
		id: "spell-5e14-mind-sliver",
		title: "Mind Sliver",
		system: "5e-2014",
		category: "Spells",
		sourceBook: "Tasha's Cauldron of Everything",
		bookId: "rb-5e14-tcoe",
		levelOrCr: "Enchantment Cantrip",
		summary: "Drive a disorienting spike of psychic energy into one creature within 60 ft (INT save), dealing 1d6 psychic damage and subtracting 1d4 from its next saving throw.",
		mechanics: [
			"Casting Time: 1 Action · Range: 60 ft · Save: Intelligence",
			"Damage: 1d6 psychic (scales at 5th/11th/17th)",
			"Debuff: Target subtracts 1d4 from the next saving throw it makes before the end of your next turn."
		],
		tags: [
			"Cantrip",
			"Psychic",
			"Save Debuff",
			"TCoE"
		],
		spellTemplate: {
			name: "Mind Sliver",
			baseLevel: 0,
			school: "Enchantment",
			castingTime: "1 Action",
			range: "60 ft",
			areaType: "single",
			saveType: "INT",
			damageDice: "1d6",
			damageType: "psychic",
			description: "INT save or take 1d6 psychic damage and subtract 1d4 from the next saving throw before the end of your next turn.",
			system: "5e-2014"
		}
	},
	{
		id: "spell-5e14-psychic-lance",
		title: "Raulothim's Psychic Lance",
		system: "5e-2014",
		category: "Spells",
		sourceBook: "Fizban's Treasury of Dragons",
		bookId: "rb-5e14-ftod",
		levelOrCr: "4th-Level Enchantment",
		summary: "Unleash a shimmering lance of psychic power within 120 ft (can target by true name without line of sight), dealing 7d6 psychic damage and Incapacitating on a failed INT save.",
		mechanics: [
			"Casting Time: 1 Action · Range: 120 ft · Save: INT save (half dmg, no incapacitation)",
			"Damage: 7d6 psychic · Condition: Incapacitated until start of your next turn on fail",
			"Upcast: +1d6 psychic damage per slot level above 4th."
		],
		tags: [
			"Psychic",
			"Incapacitated",
			"INT Save",
			"FToD"
		],
		spellTemplate: {
			name: "Raulothim's Psychic Lance",
			baseLevel: 4,
			school: "Enchantment",
			castingTime: "1 Action",
			range: "120 ft",
			areaType: "single",
			saveType: "INT",
			damageDice: "7d6",
			scalingDicePerLevel: "1d6",
			scalingStep: 1,
			damageType: "psychic",
			description: "Deals 7d6 psychic damage and Incapacitates target until start of your next turn on failed INT save (half on success).",
			system: "5e-2014"
		}
	},
	{
		id: "spell-5e14-silvery-barbs",
		title: "Silvery Barbs",
		system: "5e-2014",
		category: "Spells",
		sourceBook: "Strixhaven: A Curriculum of Chaos",
		bookId: "rb-5e14-scc",
		levelOrCr: "1st-Level Enchantment",
		summary: "Reaction when a creature within 60 ft succeeds on an attack, check, or save: force a reroll taking the lower result and grant Advantage to an ally.",
		mechanics: [
			"Casting Time: 1 Reaction · Range: 60 ft",
			"Trigger: Visible creature within 60 ft succeeds on an attack roll, ability check, or saving throw",
			"Effect: Target must reroll d20 and use the lower roll; another creature within 60 ft gains Advantage on its next attack, check, or save within 1 minute."
		],
		tags: [
			"Reaction",
			"Reroll",
			"Advantage",
			"Strixhaven"
		],
		spellTemplate: {
			name: "Silvery Barbs",
			baseLevel: 1,
			school: "Enchantment",
			castingTime: "1 Reaction",
			range: "60 ft",
			areaType: "single",
			description: "Force a creature within 60 ft to reroll a successful d20 (taking the lower) and grant an ally Advantage on their next d20 roll.",
			system: "5e-2014"
		}
	},
	{
		id: "spell-5e24-fireball",
		title: "Fireball (2024 Revised)",
		system: "5e-2024",
		category: "Spells",
		sourceBook: "Player's Handbook (2024) / SRD 5.2",
		bookId: "rb-55e-phb24",
		levelOrCr: "Level 3 Evocation",
		summary: "Updated 2024 wording: ignites flammable objects not worn or carried; one spell slot per turn limit applies.",
		mechanics: [
			"Casting Time: Action · Range: 150 ft · Area: 20-ft-radius Sphere",
			"Save: Dexterity saving throw · Damage: 8d6 Fire (half on success)",
			"Using a Higher-Level Spell Slot: +1d6 damage per slot level above 3."
		],
		tags: [
			"Evocation",
			"Fire",
			"Sphere",
			"2024 Revised"
		],
		spellTemplate: {
			name: "Fireball",
			baseLevel: 3,
			school: "Evocation",
			castingTime: "1 Action",
			range: "150 ft",
			areaType: "sphere",
			areaSizeFt: 20,
			saveType: "DEX",
			damageDice: "8d6",
			scalingDicePerLevel: "1d6",
			scalingStep: 1,
			damageType: "fire",
			description: "20-ft-radius sphere of flame. DEX save for half. Scales +1d6 per spell slot above 3.",
			system: "5e-2024"
		}
	},
	{
		id: "spell-5e24-spellfire-flare",
		title: "Spellfire Flare (2024 Faerûn)",
		system: "5e-2024",
		category: "Spells",
		sourceBook: "Forgotten Realms: Heroes of Faerûn",
		bookId: "rb-55e-frhof",
		levelOrCr: "Level 1 Evocation",
		summary: "Hurl silver-blue beams of raw Weave energy that deal 2d10 radiant damage per blast and ignore Half Cover.",
		mechanics: [
			"Casting Time: Action · Range: 60 ft · Attack: Ranged Spell Attack",
			"Damage: 2d10 radiant (ignores Half Cover and Three-Quarters Cover)",
			"Using a Higher-Level Spell Slot: Fire 1 additional blast per slot level above 1."
		],
		tags: [
			"Radiant",
			"Spellfire",
			"FRHoF",
			"2024 Expansion"
		],
		spellTemplate: {
			name: "Spellfire Flare",
			baseLevel: 1,
			school: "Evocation",
			castingTime: "1 Action",
			range: "60 ft",
			areaType: "single",
			saveType: "Attack",
			damageDice: "2d10",
			scalingDicePerLevel: "2d10",
			scalingStep: 1,
			damageType: "radiant",
			description: "Ranged spell attack unleashing silver-blue Weave energy for 2d10 radiant damage per blast, ignoring cover.",
			system: "5e-2024"
		}
	},
	{
		id: "spell-pf1e-fireball",
		title: "Fireball (PF1e)",
		system: "pf1e",
		category: "Spells",
		sourceBook: "PF1e Core Rulebook",
		bookId: "rb-pf1e-crb",
		levelOrCr: "3rd-Level Evocation",
		summary: "Explodes into a 20-ft-radius spread dealing 1d6 fire damage per Caster Level (maximum 10d6).",
		mechanics: [
			"Casting Time: 1 standard action · Range: Long (400 ft + 40 ft/CL)",
			"Save: Reflex half · Spell Resistance: Yes",
			"Damage: 1d6 fire per Caster Level (max 10d6 at CL 10)."
		],
		tags: [
			"Evocation",
			"Fire",
			"Caster Level",
			"Reflex"
		],
		spellTemplate: {
			name: "Fireball",
			baseLevel: 3,
			school: "Evocation",
			castingTime: "1 Standard Action",
			range: "400 ft + 40 ft/CL",
			areaType: "sphere",
			areaSizeFt: 20,
			saveType: "Reflex",
			damageDice: "5d6",
			damageType: "fire",
			description: "Deals 1d6 fire damage per caster level (maximum 10d6) in a 20-ft-radius spread. Reflex save for half.",
			system: "pf1e"
		}
	},
	{
		id: "spell-pf1e-battering-blast",
		title: "Battering Blast (PF1e)",
		system: "pf1e",
		category: "Spells",
		sourceBook: "Advanced Player's Guide (PF1e)",
		bookId: "rb-pf1e-apg",
		levelOrCr: "3rd-Level Evocation [Force]",
		summary: "Fires spheres of pure force (1 sphere per 5 CL) as ranged touch attacks dealing 1d6/2 CL force damage (uncapped!) and triggering a Bull Rush.",
		mechanics: [
			"Casting Time: 1 Standard Action · Range: Close (25 ft + 5 ft/2 CL)",
			"Attack: Ranged Touch Attack · 1d6 force per 2 CL (max 5d6/sphere, +1 sphere every 5 CL)",
			"Bull Rush: Uses CL + Casting Mod; target falls Prone on failed Reflex save if pushed."
		],
		tags: [
			"Force",
			"Ranged Touch",
			"Bull Rush",
			"PF1e APG"
		],
		spellTemplate: {
			name: "Battering Blast",
			baseLevel: 3,
			school: "Evocation",
			castingTime: "1 Standard Action",
			range: "Close (25 ft + 5 ft/2 CL)",
			areaType: "single",
			saveType: "Attack",
			damageDice: "4d6",
			damageType: "force",
			description: "Ranged touch force sphere dealing 1d6/2 CL force damage and attempting a magical Bull Rush.",
			system: "pf1e"
		}
	},
	{
		id: "spell-pf2e-fireball",
		title: "Fireball (PF2e Remaster)",
		system: "pf2e",
		category: "Spells",
		sourceBook: "PF2e Player Core (Remaster)",
		bookId: "rb-pf2e-pc1",
		levelOrCr: "Rank 3 Evocation",
		summary: "2-Action Arcane/Primal burst in a 20-ft burst dealing 6d6 fire damage with a Basic Reflex save (4 Degrees of Success).",
		mechanics: [
			"Cast: 2 Actions (◆◆) · Range: 500 ft · Area: 20-ft burst",
			"Save: Basic Reflex (Crit Success: 0 dmg, Success: half, Failure: full, Crit Failure: double)",
			"Heightened (+1): +2d6 fire damage per rank above 3rd."
		],
		tags: [
			"Fire",
			"Concentrate",
			"Manipulate",
			"Basic Reflex"
		],
		spellTemplate: {
			name: "Fireball",
			baseLevel: 3,
			school: "Evocation",
			castingTime: "2 Actions",
			range: "500 ft",
			areaType: "sphere",
			areaSizeFt: 20,
			saveType: "Reflex",
			damageDice: "6d6",
			scalingDicePerLevel: "2d6",
			scalingStep: 1,
			damageType: "fire",
			description: "20-ft burst dealing 6d6 fire damage with a Basic Reflex save. Heightened (+1): +2d6.",
			system: "pf2e"
		}
	},
	{
		id: "spell-pf2e-synesthesia",
		title: "Synesthesia (PF2e Occult)",
		system: "pf2e",
		category: "Spells",
		sourceBook: "Advanced Player's Guide (PF2e)",
		bookId: "rb-pf2e-apg",
		levelOrCr: "Rank 5 Occult [Mental]",
		summary: "Signature Occult debuff rewiring the target’s senses: inflicts Clumsy 3 (-3 AC & Reflex), Concealed on all foes, and -10 ft Speed even on a successful Will save for 1 round.",
		mechanics: [
			"Cast: 2 Actions (◆◆) · Range: 30 ft · Save: Will",
			"Success: Clumsy 3, Concealed targets, -10 ft Speed for 1 round",
			"Failure: Lasts 1 minute · Critical Failure: Plus Stunned 2."
		],
		tags: [
			"Occult",
			"Mental",
			"Clumsy 3",
			"PF2e APG"
		],
		spellTemplate: {
			name: "Synesthesia",
			baseLevel: 5,
			school: "Occult",
			castingTime: "2 Actions",
			range: "30 ft",
			areaType: "single",
			saveType: "Will",
			description: "Rewires target senses: Clumsy 3 (-3 AC/Reflex), all creatures Concealed, and -10 ft Speed (1 round on Success, 1 minute on Failure).",
			system: "pf2e"
		}
	},
	{
		id: "spell-pf2e-timber",
		title: "Timber (PF2e Wood Cantrip)",
		system: "pf2e",
		category: "Spells",
		sourceBook: "Rage of Elements",
		bookId: "rb-pf2e-roe",
		levelOrCr: "Cantrip 1 [Wood · Arcane/Primal]",
		summary: "Conjure a falling deadwood tree in a 15-ft line dealing 2d4 bludgeoning damage with a Basic Reflex save, scaling +1d4 per rank.",
		mechanics: [
			"Cast: 2 Actions (◆◆) · Area: 15-ft line · Traits: Concentrate, Manipulate, Wood",
			"Save: Basic Reflex · Base Damage: 2d4 bludgeoning",
			"Heightened (+1): +1d4 bludgeoning damage per rank."
		],
		tags: [
			"Wood",
			"Cantrip",
			"Line AoE",
			"Rage of Elements"
		],
		spellTemplate: {
			name: "Timber",
			baseLevel: 0,
			school: "Wood",
			castingTime: "2 Actions",
			range: "15-ft line",
			areaType: "line",
			areaSizeFt: 15,
			saveType: "Reflex",
			damageDice: "2d4",
			scalingDicePerLevel: "1d4",
			scalingStep: 1,
			damageType: "bludgeoning",
			description: "A conjured tree topples across a 15-ft line dealing 2d4 bludgeoning (Basic Reflex). Heightened (+1): +1d4.",
			system: "pf2e"
		}
	},
	{
		id: "spell-5e24-cure-wounds",
		title: "Cure Wounds (2024 Buffed)",
		system: "5e-2024",
		category: "Spells",
		sourceBook: "Player's Handbook (2024)",
		bookId: "rb-55e-phb24",
		levelOrCr: "Level 1 Abjuration",
		summary: "Significantly boosted in 5.5e (2024) from 1d8 to 2d8 + spellcasting modifier healing per slot level.",
		mechanics: [
			"Casting Time: Action · Range: Touch · School: Abjuration (was Evocation in 2014)",
			"Healing: 2d8 + spellcasting ability modifier",
			"Upcast: +2d8 healing per slot level above 1."
		],
		tags: [
			"Healing",
			"Abjuration",
			"2024 Buff"
		],
		spellTemplate: {
			name: "Cure Wounds",
			baseLevel: 1,
			school: "Abjuration",
			castingTime: "1 Action",
			range: "Touch",
			areaType: "single",
			healingDice: "2d8",
			scalingDicePerLevel: "2d8",
			scalingStep: 1,
			damageType: "healing",
			description: "A creature you touch regains Hit Points equal to 2d8 plus your spellcasting ability modifier.",
			system: "5e-2024"
		}
	},
	{
		id: "spell-pf2e-heal",
		title: "Heal (PF2e 1/2/3-Action)",
		system: "pf2e",
		category: "Spells",
		sourceBook: "PF2e Player Core (Remaster)",
		bookId: "rb-pf2e-pc1",
		levelOrCr: "Rank 1 Healing",
		summary: "Flexible variable-action spell: 1 action (touch), 2 actions (30-ft ranged +8 flat bonus/rank), or 3 actions (30-ft emanation AoE).",
		mechanics: [
			"Cast: 1, 2, or 3 Actions · Traits: Healing, Manipulate, Vitality",
			"2-Action Version: 1d8 + 8 healing at Rank 1; harms Undead (Basic Fortitude)",
			"Heightened (+1): Increases healing/damage by +1d8 (and +8 for 2-action version)."
		],
		tags: [
			"Vitality",
			"Healing",
			"Variable Action"
		],
		spellTemplate: {
			name: "Heal (2-Action)",
			baseLevel: 1,
			school: "Vitality",
			castingTime: "2 Actions",
			range: "30 ft",
			areaType: "single",
			saveType: "Fortitude",
			healingDice: "1d8+8",
			scalingDicePerLevel: "1d8+8",
			scalingStep: 1,
			damageType: "vitality",
			description: "Channels vitality energy to restore 1d8+8 HP at 30 ft, or damage undead with a Basic Fortitude save.",
			system: "pf2e"
		}
	},
	{
		id: "spell-5e14-counterspell",
		title: "Counterspell (2014)",
		system: "5e-2014",
		category: "Spells",
		sourceBook: "Player's Handbook (2014) / SRD 5.1",
		bookId: "rb-5e14-phb",
		levelOrCr: "3rd-Level Abjuration",
		summary: "Reaction to interrupt a creature casting a spell within 60 ft; auto-counters <= 3rd level or requires spellcasting ability check.",
		mechanics: [
			"Casting Time: 1 Reaction · Range: 60 ft",
			"Automatic cancel if target spell level <= Counterspell slot level.",
			"Otherwise make spellcasting ability check DC = 10 + target spell level."
		],
		tags: [
			"Abjuration",
			"Reaction",
			"Control"
		],
		spellTemplate: {
			name: "Counterspell",
			baseLevel: 3,
			school: "Abjuration",
			castingTime: "1 Reaction",
			range: "60 ft",
			areaType: "single",
			description: "Attempt to interrupt a creature casting a spell within 60 ft.",
			system: "5e-2014"
		}
	},
	{
		id: "spell-5e24-counterspell",
		title: "Counterspell (2024 Revised)",
		system: "5e-2024",
		category: "Spells",
		sourceBook: "Player's Handbook (2024)",
		bookId: "rb-55e-phb24",
		levelOrCr: "Level 3 Abjuration",
		summary: "Redesigned in 2024: forces a Constitution saving throw on the caster; if they fail, the spell dissipates and their slot is NOT expended.",
		mechanics: [
			"Casting Time: Reaction · Range: 60 ft",
			"Target makes a CON saving throw against your Spell Save DC.",
			"On fail: spell fails and has no effect, but target does not expend its spell slot."
		],
		tags: [
			"Abjuration",
			"CON Save",
			"2024 Rework"
		],
		spellTemplate: {
			name: "Counterspell",
			baseLevel: 3,
			school: "Abjuration",
			castingTime: "1 Reaction",
			range: "60 ft",
			areaType: "single",
			saveType: "CON",
			description: "Target makes a CON save; on failure the spell fails with no effect and its slot is preserved.",
			system: "5e-2024"
		}
	},
	{
		id: "spell-pf1e-shocking-grasp",
		title: "Shocking Grasp (Magus Staple)",
		system: "pf1e",
		category: "Spells",
		sourceBook: "PF1e Core Rulebook",
		bookId: "rb-pf1e-crb",
		levelOrCr: "1st-Level Evocation",
		summary: "Melee touch attack dealing 1d6 electricity per Caster Level (max 5d6), with +3 attack bonus vs metal armor.",
		mechanics: [
			"Casting Time: 1 Standard Action · Range: Touch",
			"Attack: Melee Touch Attack (+3 if target wears metal armor/weapons)",
			"Damage: 1d6/CL electricity (max 5d6); pairs with Magus Spellstrike."
		],
		tags: [
			"Electricity",
			"Touch Attack",
			"Spellstrike"
		],
		spellTemplate: {
			name: "Shocking Grasp",
			baseLevel: 1,
			school: "Evocation",
			castingTime: "1 Standard Action",
			range: "Touch",
			areaType: "single",
			saveType: "Attack",
			damageDice: "5d6",
			damageType: "electricity",
			description: "Melee touch attack dealing 1d6 electricity per caster level (max 5d6). +3 to hit targets wearing metal.",
			system: "pf1e"
		}
	},
	{
		id: "spell-pf2e-electric-arc",
		title: "Electric Arc (Cantrip)",
		system: "pf2e",
		category: "Spells",
		sourceBook: "PF2e Player Core (Remaster)",
		bookId: "rb-pf2e-pc1",
		levelOrCr: "Cantrip 1 (Arcane/Primal)",
		summary: "2-Action cantrip arcing lightning between up to 2 targets within 30 ft for 2d4 electricity damage (Basic Reflex).",
		mechanics: [
			"Cast: 2 Actions (◆◆) · Range: 30 ft · Targets: 1 or 2 creatures",
			"Save: Basic Reflex · Remaster Damage: 2d4 electricity (no longer adds ability mod)",
			"Heightened (+1): +1d4 damage per rank."
		],
		tags: [
			"Cantrip",
			"Electricity",
			"Two-Target"
		],
		spellTemplate: {
			name: "Electric Arc",
			baseLevel: 0,
			school: "Evocation",
			castingTime: "2 Actions",
			range: "30 ft",
			areaType: "single",
			saveType: "Reflex",
			damageDice: "2d4",
			scalingDicePerLevel: "1d4",
			scalingStep: 1,
			damageType: "electricity",
			description: "Arcs lightning at up to two targets within 30 ft for 2d4 electricity (Basic Reflex). Heightened (+1): +1d4.",
			system: "pf2e"
		}
	},
	{
		id: "class-5e14-evoker",
		title: "Wizard — School of Evocation",
		system: "5e-2014",
		category: "Classes",
		sourceBook: "Player's Handbook (2014) / SRD 5.1",
		bookId: "rb-5e14-phb",
		levelOrCr: "Core Class (INT · d6 HD)",
		summary: "Masters of elemental blasts featuring Sculpt Spells to shield allies from Evocation area effects.",
		mechanics: [
			"Hit Die: d6 · Saving Throws: INT, WIS",
			"Sculpt Spells (Lvl 2): Protect 1 + Spell Level allies, auto-succeeding saves and taking 0 damage.",
			"Potent Cantrip (Lvl 6): Targets take half damage even on successful cantrip saves."
		],
		tags: [
			"Wizard",
			"Full Caster",
			"Evocation"
		]
	},
	{
		id: "class-5e14-hexblade",
		title: "Warlock — The Hexblade",
		system: "5e-2014",
		category: "Classes",
		sourceBook: "Xanathar's Guide to Everything",
		bookId: "rb-5e14-xgte",
		levelOrCr: "Subclass (Level 1 · CHA · d8 HD)",
		summary: "Shadowfell-forged martial warlock granting Medium Armor, Shields, Martial Weapons, and Charisma-based weapon attacks at Level 1.",
		mechanics: [
			"Hex Warrior (Lvl 1): Use CHA instead of STR/DEX for attack & damage rolls with one weapon.",
			"Hexblade's Curse (Lvl 1): Bonus Action curse adding +PB damage, 19–20 crit range, and heal on kill.",
			"Accursed Specter (Lvl 6): Raise a slain humanoid as a loyal specter until next Long Rest."
		],
		tags: [
			"Warlock",
			"Hexblade",
			"Gish",
			"XGtE"
		]
	},
	{
		id: "class-5e14-gloomstalker",
		title: "Ranger — Gloom Stalker",
		system: "5e-2014",
		category: "Classes",
		sourceBook: "Xanathar's Guide to Everything",
		bookId: "rb-5e14-xgte",
		levelOrCr: "Subclass (Level 3 · DEX/WIS · d10 HD)",
		summary: "Ambush predator adding WIS to Initiative, gaining an extra first-round attack (+1d8), and turning invisible to creatures relying on Darkvision.",
		mechanics: [
			"Dread Ambusher (Lvl 3): +WIS to Initiative; Round 1 grants +10 ft speed and an extra attack dealing +1d8 damage.",
			"Umbral Sight (Lvl 3): 60-ft Darkvision (+30 ft if you already have it) and Invisible in darkness to darkvision.",
			"Iron Mind (Lvl 7): Proficiency in Wisdom saving throws."
		],
		tags: [
			"Ranger",
			"Ambush",
			"Darkvision",
			"XGtE"
		]
	},
	{
		id: "class-5e14-artificer",
		title: "Artificer (Alchemist · Armorer · Artillerist · Battle Smith)",
		system: "5e-2014",
		category: "Classes",
		sourceBook: "Tasha's Cauldron of Everything",
		bookId: "rb-5e14-tcoe",
		levelOrCr: "Half-Caster (INT · d8 HD · CON/INT Saves)",
		summary: "Arcane inventor class with Magical Tinkering, Infuse Item magic gear creation, Tool Expertise, and Flash of Genius.",
		mechanics: [
			"Infuse Item (Lvl 2): Turn mundane gear into +1 Weapons, Bag of Holding, Repeating Shot, or Mind Sharpener.",
			"Flash of Genius (Lvl 7): Reaction to add INT modifier to any ally’s ability check or saving throw within 30 ft.",
			"Magic Item Savant (Lvl 14): Attune up to 5 (and 6 at Lvl 18) magic items ignoring class/race prerequisites."
		],
		tags: [
			"Artificer",
			"Infusions",
			"TCoE",
			"ERLW"
		]
	},
	{
		id: "class-5e14-twilight-cleric",
		title: "Cleric — Twilight Domain",
		system: "5e-2014",
		category: "Classes",
		sourceBook: "Tasha's Cauldron of Everything",
		bookId: "rb-5e14-tcoe",
		levelOrCr: "Subclass (Level 1 · WIS · Heavy Armor)",
		summary: "Protective twilight guardian granting 300-ft shareable Darkvision, Vigilant Blessing Initiative advantage, and Twilight Sanctuary temporary HP aura.",
		mechanics: [
			"Eyes of Night (Lvl 1): 300-ft Darkvision shareable with allies for 1 hour.",
			"Twilight Sanctuary (Lvl 2): Channel Divinity 30-ft dim-light sphere granting 1d6 + Cleric Level Temp HP or ending Charmed/Frightened each turn.",
			"Steps of Night (Lvl 6): Bonus Action flying speed in dim light or darkness."
		],
		tags: [
			"Cleric",
			"Temp HP Aura",
			"Support",
			"TCoE"
		]
	},
	{
		id: "class-5e14-echo-knight",
		title: "Fighter — Echo Knight",
		system: "5e-2014",
		category: "Classes",
		sourceBook: "Explorer's Guide to Wildemount",
		bookId: "rb-5e14-egtw",
		levelOrCr: "Subclass (Level 3 · Dunamancy Martial)",
		summary: "Manifest a translucent timeline echo within 15 ft to attack from two positions, swap places via teleportation, and unleash extra strikes.",
		mechanics: [
			"Manifest Echo (Lvl 3): Bonus Action to create an AC 14+PB, 1 HP echo; attack or make Opportunity Attacks from its space.",
			"Unleash Incarnation (Lvl 3): Extra melee attack from echo’s position CON-mod times per Long Rest.",
			"Echo Swap: Spend 15 ft of movement to teleport and trade places with your Echo."
		],
		tags: [
			"Fighter",
			"Teleport",
			"Dunamancy",
			"EGtW"
		]
	},
	{
		id: "class-5e24-paladin",
		title: "Paladin — Oath of Vengeance (2024)",
		system: "5e-2024",
		category: "Classes",
		sourceBook: "Player's Handbook (2024)",
		bookId: "rb-55e-phb24",
		levelOrCr: "Half-Caster (CHA/STR · d10 HD)",
		summary: "2024 Paladin gains Weapon Mastery at Level 1, Spellcasting at Level 1, Bonus Action Lay on Hands, and Bonus Action Divine Smite.",
		mechanics: [
			"Weapon Mastery (Lvl 1): Apply Nick, Vex, Topple, or Push to mastered weapons.",
			"Divine Smite (Lvl 2): Now a Bonus Action spell; only one leveled spell slot per turn.",
			"Abjure Foes (Lvl 9): Channel Divinity to Frighten multiple enemies."
		],
		tags: [
			"Paladin",
			"Weapon Mastery",
			"2024 Rework"
		]
	},
	{
		id: "class-5e24-artificer",
		title: "Artificer (2024 Revised · Forge of the Artificer)",
		system: "5e-2024",
		category: "Classes",
		sourceBook: "Eberron: Forge of the Artificer",
		bookId: "rb-55e-efota",
		levelOrCr: "Half-Caster (INT · d8 HD · 2024 Rules)",
		summary: "Updated 2024 Artificer featuring Replicate Magic Item plans, Level 3 standardized subclasses (including the new Cartographer), and Magic Item Tinker.",
		mechanics: [
			"Replicate Magic Item (Lvl 2): Maintain active magic item plans swapped on Long Rest using 2024 crafting tags.",
			"Cartographer Subclass (Lvl 3): Adventurer’s Atlas links party positioning, grants Initiative bonuses, and enables Portal Jump.",
			"Flash of Genius (Lvl 7): Reaction +INT modifier to failed checks or saves (recharges on Short/Long Rest scaling)."
		],
		tags: [
			"Artificer",
			"Cartographer",
			"EFotA",
			"2024 Expansion"
		]
	},
	{
		id: "class-5e24-bladesinger",
		title: "Wizard — Bladesinger (2024 Faerûn)",
		system: "5e-2024",
		category: "Classes",
		sourceBook: "Forgotten Realms: Heroes of Faerûn",
		bookId: "rb-55e-frhof",
		levelOrCr: "Subclass (Level 3 · INT/DEX Martial Caster)",
		summary: "2024-native Bladesinger gaining Light Armor, Weapon Mastery on one finesse/melee weapon, INT-to-AC Bladesong, and Cantrip Extra Attack at Level 6.",
		mechanics: [
			"Bladesong (Lvl 3): Bonus Action grants +INT to AC, +10 ft speed, Advantage on Acrobatics, and +INT to Concentration saves.",
			"Extra Attack (Lvl 6): Attack twice and replace one attack with a Wizard cantrip.",
			"Song of Victory (Lvl 14): Add INT modifier to melee weapon damage while Bladesong is active."
		],
		tags: [
			"Wizard",
			"Bladesinger",
			"FRHoF",
			"2024 Expansion"
		]
	},
	{
		id: "class-pf1e-magus",
		title: "Magus (PF1e Spellblade)",
		system: "pf1e",
		category: "Classes",
		sourceBook: "Ultimate Magic",
		bookId: "rb-pf1e-um",
		levelOrCr: "3/4 BAB · 6th-Lvl Prepared Caster",
		summary: "Combines martial combat with arcane touch spells via Spell Combat and Spellstrike.",
		mechanics: [
			"Spell Combat: Full-attack with a -2 penalty while simultaneously casting a spell.",
			"Spellstrike: Deliver touch spells through a melee weapon strike (inherits weapon crit threat!).",
			"Arcane Pool: Swift action to add +1 to +5 enhancement or Keen/Flaming to weapon."
		],
		tags: [
			"Magus",
			"Gish",
			"Spellstrike",
			"Ultimate Magic"
		]
	},
	{
		id: "class-pf1e-alchemist",
		title: "Alchemist (PF1e APG)",
		system: "pf1e",
		category: "Classes",
		sourceBook: "Advanced Player's Guide (PF1e)",
		bookId: "rb-pf1e-apg",
		levelOrCr: "3/4 BAB · Extracts, Bombs & Mutagens (INT · d8 HD)",
		summary: "Master of volatile splash bombs (ranged touch attacks), self-buffing Mutagens (+4 physical stat, +2 natural armor), and brewable Extracts.",
		mechanics: [
			"Bombs: 1d6 + INT fire damage (scales +1d6 every odd level) as a ranged touch attack with splash damage.",
			"Mutagen: Gain +4 alchemical bonus to STR/DEX/CON and +2 natural armor for 10 min/level.",
			"Discoveries: Customize bombs (Frost, Force, Fast Bombs) or share extracts via Infusion."
		],
		tags: [
			"Alchemist",
			"Bombs",
			"Mutagen",
			"PF1e APG"
		]
	},
	{
		id: "class-pf1e-arcanist",
		title: "Arcanist (PF1e Hybrid Caster)",
		system: "pf1e",
		category: "Classes",
		sourceBook: "Advanced Class Guide",
		bookId: "rb-pf1e-acg",
		levelOrCr: "1/2 BAB · Flexible Prepared-Spontaneous Caster (INT/CHA)",
		summary: "Blends Wizard spellbooks with Sorcerer spontaneous slot casting plus Arcane Reservoir points to boost Caster Level or Save DC by +1/+2.",
		mechanics: [
			"Flexible Casting: Prepare a daily set of spells from your spellbook, then cast them spontaneously using spell slots.",
			"Arcane Reservoir: Spend 1 point to boost Spell Save DC or Caster Level by +1 (+2 with Potent Magic exploit).",
			"Arcane Exploits: Dimensional Slide teleportation, Quick Study mid-day spell swap, and Counterspell."
		],
		tags: [
			"Arcanist",
			"Hybrid Class",
			"Arcane Reservoir",
			"PF1e ACG"
		]
	},
	{
		id: "class-pf1e-unchained-rogue",
		title: "Unchained Rogue (PF1e)",
		system: "pf1e",
		category: "Classes",
		sourceBook: "Pathfinder Unchained",
		bookId: "rb-pf1e-pu",
		levelOrCr: "3/4 BAB · Finesse Training & Debilitating Injury (d8 HD)",
		summary: "Overhauls PF1e Rogue with free Weapon Finesse at Level 1, automatic DEX-to-Damage at Level 3, Debilitating Injury on Sneak Attacks, and Skill Unlocks.",
		mechanics: [
			"Finesse Training (Lvl 1 & 3): Free Weapon Finesse at Lvl 1; add DEX instead of STR to damage with a chosen finesse weapon at Lvl 3.",
			"Debilitating Injury (Lvl 4): Sneak Attack applies Bewildered (-2/-4 AC), Disoriented (-2/-4 Atk), or Hampered (half speed).",
			"Rogue's Edge (Lvl 5): Unlocks signature Skill Unlock upgrades every 5 levels."
		],
		tags: [
			"Rogue",
			"DEX-to-Damage",
			"Pathfinder Unchained"
		]
	},
	{
		id: "class-pf2e-cleric",
		title: "Cleric — Cloistered Doctrine (Remaster)",
		system: "pf2e",
		category: "Classes",
		sourceBook: "PF2e Player Core (Remaster)",
		bookId: "rb-pf2e-pc1",
		levelOrCr: "Divine Full Caster (WIS · 8 HP/lvl)",
		summary: "Commands 4+ extra Divine Font slots of Heal/Harm regardless of Charisma (Remaster update).",
		mechanics: [
			"Divine Font (Remaster): 4 extra max-rank Heal or Harm slots at Level 1 (5 at Lvl 5, 6 at Lvl 15).",
			"Domain Initiate: Gains Focus Point and initial domain focus spell.",
			"Proficiency: Reaches Legendary Divine spellcasting at Level 19."
		],
		tags: [
			"Cleric",
			"Divine Font",
			"Remaster"
		]
	},
	{
		id: "class-pf2e-magus",
		title: "Magus (PF2e Spellstrike & Hybrid Studies)",
		system: "pf2e",
		category: "Classes",
		sourceBook: "Secrets of Magic",
		bookId: "rb-pf2e-som",
		levelOrCr: "Bounded Arcane Martial (STR/DEX · 8 HP/lvl)",
		summary: "Channels arcane spells directly into weapon strikes via 2-Action Spellstrike and recharges through Hybrid Study conflux focus spells.",
		mechanics: [
			"Spellstrike (◆◆): Cast a spell and make a Strike using a single attack roll to resolve both weapon and spell damage.",
			"Arcane Cascade (◆): Stance adding bonus damage matching your last spell’s school/element.",
			"Hybrid Studies: Starlit Span (ranged Spellstrike), Laughing Shadow, Inexorable Iron, Sparkling Targe, Twisting Tree."
		],
		tags: [
			"Magus",
			"Spellstrike",
			"Secrets of Magic"
		]
	},
	{
		id: "class-pf2e-kineticist",
		title: "Kineticist (PF2e Elemental Impulse Class)",
		system: "pf2e",
		category: "Classes",
		sourceBook: "Rage of Elements",
		bookId: "rb-pf2e-roe",
		levelOrCr: "CON Key Ability · At-Will Elemental Impulses (8 HP/lvl)",
		summary: "Channel unlimited elemental magic from up to six elemental gates (Air, Earth, Fire, Metal, Water, Wood) using Constitution as your key class DC.",
		mechanics: [
			"Channel Elements (◆): Open your kinetic aura and unleash Elemental Blasts or Impulses without expending spell slots.",
			"Overflow Impulses: High-impact AoE/utility effects that close your aura until re-channeled.",
			"Single Gate vs. Dual Gate: Specialize in one element’s Impulse Junction or combine two elements."
		],
		tags: [
			"Kineticist",
			"CON Caster",
			"Impulses",
			"Rage of Elements"
		]
	},
	{
		id: "class-pf2e-thaumaturge",
		title: "Thaumaturge (PF2e Exploit Vulnerability)",
		system: "pf2e",
		category: "Classes",
		sourceBook: "Dark Archive",
		bookId: "rb-pf2e-da",
		levelOrCr: "CHA Key Ability · Esoteric Striker (8 HP/lvl)",
		summary: "Monster-hunting occult specialist who triggers real or Personal Antithesis weaknesses on any foe and wields magical Implements (Amulet, Mirror, Tome, Weapon, Lantern).",
		mechanics: [
			"Exploit Vulnerability (◆): Esoteric Lore check to trigger a creature’s highest Weakness or create a Personal Antithesis (2 + half level weakness).",
			"Implement’s Empowerment: +2 damage per weapon damage die when holding your implement and a 1-handed weapon.",
			"Implements: Gain 3 iconic Implements across levels 1, 5, and 15 (e.g., Amulet reaction DR, Weapon Reactive Strike)."
		],
		tags: [
			"Thaumaturge",
			"Exploit Vulnerability",
			"Dark Archive"
		]
	},
	{
		id: "class-pf2e-gunslinger",
		title: "Gunslinger (PF2e Remastered)",
		system: "pf2e",
		category: "Classes",
		sourceBook: "Guns & Gears (Remastered)",
		bookId: "rb-pf2e-gg",
		levelOrCr: "DEX Key Ability · Expert→Legendary Firearms (8 HP/lvl)",
		summary: "Starts at Expert proficiency with firearms & crossbows (matching Fighter accuracy) to chase devastating Fatal critical hits, paired with unique Way reload actions.",
		mechanics: [
			"Singular Expertise: Starts Expert in firearms/crossbows (+2 above standard martials) and reaches Legendary at Level 13.",
			"Gunslinger Ways: Sniper (One Shot, One Kill), Pistolero (Raconteur’s Reload), Drifter (blade + pistol), Vanguard, Spellshot.",
			"Fatal Criticals: Upgrade weapon damage dice and add an extra weapon die on Critical Hits."
		],
		tags: [
			"Gunslinger",
			"Firearms",
			"Fatal Crits",
			"Guns & Gears"
		]
	},
	{
		id: "class-pf2e-animist-exemplar",
		title: "Animist & Exemplar (PF2e Mythic Era)",
		system: "pf2e",
		category: "Classes",
		sourceBook: "War of Immortals",
		bookId: "rb-pf2e-woi",
		levelOrCr: "WIS Apparition Caster / STR-DEX Divine Martial",
		summary: "Two War of Immortals classes: the Animist attunes daily to spirits (Apparitions) for flexible spontaneous + prepared divine magic, while the Exemplar shifts a spark of divinity across three Ikons.",
		mechanics: [
			"Animist: Combines prepared Divine slots with spontaneous Apparition spells and Vessel Focus Spells.",
			"Exemplar: Shift Immanence (◆) between Weapon, Worn, and Body Ikons to unleash Transcendence actions.",
			"Mythic Callings: Optional Mythic Points allow rolling Mythic Proficiency (Level + 10) on heroic checks."
		],
		tags: [
			"Animist",
			"Exemplar",
			"Mythic",
			"War of Immortals"
		]
	},
	{
		id: "feat-5e24-vex",
		title: "Weapon Mastery: Vex, Topple & Nick",
		system: "5e-2024",
		category: "Feats & Masteries",
		sourceBook: "Player's Handbook (2024) / SRD 5.2",
		bookId: "rb-55e-phb24",
		levelOrCr: "Level 1 Martial Feature",
		summary: "Signature 5.5e (2024) weapon properties adding tactical riders without extra resource cost.",
		mechanics: [
			"Vex (Rapier, Shortsword, Handaxe): Hit grants Advantage on your next attack roll against that target before the end of your next turn.",
			"Topple (Trident, Lance, Battleaxe, Quarterstaff): Hit forces CON save (DC 8 + PB + Attack Mod) or target falls Prone.",
			"Nick (Scimitar, Dagger): Move the extra Light weapon attack into the Attack action itself, freeing your Bonus Action."
		],
		tags: [
			"Weapon Mastery",
			"Martial",
			"5.5e Exclusive"
		]
	},
	{
		id: "feat-5e14-gwm",
		title: "Great Weapon Master (2014)",
		system: "5e-2014",
		category: "Feats & Masteries",
		sourceBook: "Player's Handbook (2014)",
		bookId: "rb-5e14-phb",
		levelOrCr: "General Feat",
		summary: "Classic -5 attack roll penalty for +10 damage with Heavy melee weapons, plus Bonus Action attack on crit/kill.",
		mechanics: ["Heavy Weapon Toggle: Take -5 to attack roll; on hit deal +10 damage.", "Hew: On melee crit or reducing target to 0 HP, make one melee attack as a Bonus Action."],
		tags: [
			"Feat",
			"Heavy Weapon",
			"2014 Classic"
		]
	},
	{
		id: "feat-5e14-fey-touched",
		title: "Fey Touched (Tasha’s Half-Feat)",
		system: "5e-2014",
		category: "Feats & Masteries",
		sourceBook: "Tasha's Cauldron of Everything",
		bookId: "rb-5e14-tcoe",
		levelOrCr: "General Half-Feat (+1 INT/WIS/CHA)",
		summary: "Increase INT, WIS, or CHA by 1 and learn Misty Step plus one 1st-level Divination or Enchantment spell (e.g., Bless, Silvery Barbs, Gift of Alacrity) with 1 free cast each per Long Rest.",
		mechanics: [
			"Ability Increase: +1 to Intelligence, Wisdom, or Charisma (max 20).",
			"Free Casts: Cast Misty Step and your chosen 1st-level spell once each per Long Rest without a spell slot.",
			"Slot Casting: Can also cast both spells using any spell slots of the appropriate level."
		],
		tags: [
			"Half-Feat",
			"Misty Step",
			"TCoE"
		]
	},
	{
		id: "feat-5e14-elven-accuracy",
		title: "Elven Accuracy (Racial Feat)",
		system: "5e-2014",
		category: "Feats & Masteries",
		sourceBook: "Xanathar's Guide to Everything",
		bookId: "rb-5e14-xgte",
		levelOrCr: "Racial Half-Feat (Elf / Half-Elf)",
		summary: "Grants +1 to DEX, INT, WIS, or CHA and lets you reroll one of the dice whenever you have Advantage on an attack roll using DEX, INT, WIS, or CHA (\"triple advantage\").",
		mechanics: ["Prerequisite: Elf or Half-Elf · +1 DEX, INT, WIS, or CHA.", "Super-Advantage: Roll 3d20 and take the highest on Advantage attacks using DEX/INT/WIS/CHA."],
		tags: [
			"Racial Feat",
			"Advantage",
			"Crit Fishing",
			"XGtE"
		]
	},
	{
		id: "feat-pf1e-power-attack",
		title: "Power Attack (PF1e)",
		system: "pf1e",
		category: "Feats & Masteries",
		sourceBook: "PF1e Core Rulebook",
		bookId: "rb-pf1e-crb",
		levelOrCr: "Combat Feat (Prereq: STR 13, BAB +1)",
		summary: "Trade -1 attack for +2 damage (+3 two-handed), scaling by +1/-1 for every 4 points of Base Attack Bonus.",
		mechanics: ["Penalty: -1 attack, +2 damage (increases by -1/+2 at BAB +4, +8, +12, +16).", "Two-Handed Multiplier: +50% bonus damage (+3 per -1 penalty)."],
		tags: ["Combat Feat", "BAB Scaling"]
	},
	{
		id: "feat-pf1e-crane-style",
		title: "Crane Style Chain (PF1e Style Feats)",
		system: "pf1e",
		category: "Feats & Masteries",
		sourceBook: "Ultimate Combat",
		bookId: "rb-pf1e-uc",
		levelOrCr: "Style Feat Chain (Improved Unarmed Strike, Dodge)",
		summary: "Iconic defensive martial style reducing Fighting Defensively attack penalty to -2 while boosting dodge AC bonus and deflecting melee attacks.",
		mechanics: [
			"Crane Style: Fighting Defensively penalty drops from -4 to -2 and grants +1 extra dodge AC.",
			"Crane Wing: Gain +4 additional dodge AC against one melee attack per round while one hand is free.",
			"Crane Riposte: Reduce penalty to -1 and trigger an Attack of Opportunity when deflecting a blow."
		],
		tags: [
			"Style Feat",
			"Dodge AC",
			"Ultimate Combat"
		]
	},
	{
		id: "feat-pf2e-reactive-strike",
		title: "Reactive Strike (PF2e)",
		system: "pf2e",
		category: "Feats & Masteries",
		sourceBook: "PF2e Player Core (Remaster)",
		bookId: "rb-pf2e-pc1",
		levelOrCr: "Reaction (↺) · Fighter / lvl 6 Martial",
		summary: "Restricted in PF2e so most creatures lack opportunity attacks; disrupts Manipulate actions on a Critical Hit.",
		mechanics: ["Trigger: Creature in reach uses a Manipulate or Move action, or leaves a square during move.", "Effect: Make a melee Strike without Multiple Attack Penalty; Crit disrupts Manipulate actions."],
		tags: [
			"Reaction",
			"Disrupt",
			"Tactical"
		]
	},
	{
		id: "feat-pf2e-medic-archetype",
		title: "Medic & Beastmaster Dedication (PF2e Archetypes)",
		system: "pf2e",
		category: "Feats & Masteries",
		sourceBook: "Advanced Player's Guide (PF2e)",
		bookId: "rb-pf2e-apg",
		levelOrCr: "Level 2 Archetype Dedications",
		summary: "Two of PF2e’s highest-impact complementary archetypes: Medic supercharges Battle Medicine (+5/+10/+15 HP & Doctor’s Visitation), while Beastmaster grants a scaling animal companion to any class.",
		mechanics: [
			"Medic Dedication (Lvl 2): Instant Expert in Medicine, bonus Battle Medicine HP, and 1/day (or 1/hour at Master) immunity bypass.",
			"Doctor's Visitation (Lvl 4): 1-Action Stride + Battle Medicine compression.",
			"Beastmaster Dedication (Lvl 2): Gain a Young Animal Companion with mature/nimble/savage progression feats."
		],
		tags: [
			"Archetype",
			"Battle Medicine",
			"Companion",
			"PF2e APG"
		]
	},
	{
		id: "rule-5e24-exhaustion",
		title: "Exhaustion (2024 Revised)",
		system: "5e-2024",
		category: "Conditions",
		sourceBook: "Player's Handbook (2024) / SRD 5.2",
		bookId: "rb-55e-phb24",
		levelOrCr: "Condition (Levels 1–6)",
		summary: "Streamlined numeric penalty: -2 to all D20 Tests per Exhaustion level and -5 ft Speed per level; Level 6 is death.",
		mechanics: [
			"D20 Tests Affected: Subtract 2 × Exhaustion Level from all attack rolls, ability checks, and saving throws.",
			"Speed Reduction: Speed reduced by 5 × Exhaustion Level feet.",
			"Recovery: Finishing a Long Rest removes 1 level of Exhaustion."
		],
		tags: ["Condition", "2024 Rules Glossary"]
	},
	{
		id: "rule-5e24-bastions",
		title: "Bastions Stronghold System (2024 DMG)",
		system: "5e-2024",
		category: "Core Rules",
		sourceBook: "Dungeon Master's Guide (2024)",
		bookId: "rb-55e-dmg24",
		levelOrCr: "Campaign Subsystem (Character Level 5+)",
		summary: "Player-owned strongholds granting special facilities (Arcane Study, Armory, Sanctuary, Smithy, Teleportation Circle) that execute Bastion Orders between adventures.",
		mechanics: [
			"Unlock: Every PC gains a Bastion at Level 5 with 2 Special Facilities (scaling to 6 at Level 17).",
			"Bastion Turns: Every 7 in-game days, issue Craft, Empower, Harvest, Maintain, Recruit, Research, or Trade orders.",
			"Bastion Points & Charms: Earn temporary charms, crafted magic items, and defenders."
		],
		tags: [
			"Bastions",
			"Downtime",
			"Stronghold",
			"DMG '24"
		]
	},
	{
		id: "rule-5e24-compat-guide",
		title: "Using 2014 Complementary Subclasses & Spells in 2024",
		system: "5e-2024",
		category: "Core Rules",
		sourceBook: "5e (2014 → 2024) Backward-Compatibility Rules",
		bookId: "rb-55e-compat",
		levelOrCr: "Cross-Edition Conversion Rule",
		summary: "Official guidelines for porting Xanathar’s, Tasha’s, Fizban’s, and setting subclasses or backgrounds directly into 2024 characters.",
		mechanics: [
			"Subclass Level Alignment: Legacy 1st/2nd-level subclasses (e.g., Hexblade, Twilight Cleric) are gained at Class Level 3 on 2024 classes.",
			"Background Conversion: Legacy backgrounds grant +2/+1 (or +1/+1/+1) Ability Scores plus an Origin Feat of your choice.",
			"Spell Precedence: If a spell was reprinted in 2024 PHB, use the 2024 version; unprinted XGtE/TCoE spells remain legal as written."
		],
		tags: [
			"Backward Compatibility",
			"XGtE",
			"TCoE",
			"2024 Rules"
		]
	},
	{
		id: "rule-5e14-exhaustion",
		title: "Exhaustion (2014 Escalating Table)",
		system: "5e-2014",
		category: "Conditions",
		sourceBook: "Player's Handbook (2014) / SRD 5.1",
		bookId: "rb-5e14-phb",
		levelOrCr: "Condition (Levels 1–6)",
		summary: "Six escalating tiers: 1 (Disadv Checks), 2 (Half Speed), 3 (Disadv Attacks/Saves), 4 (HP Max Halved), 5 (Speed 0), 6 (Death).",
		mechanics: ["Cumulative effects across 6 distinct penalty tiers.", "Level 3 imposes severe Disadvantage on all Attacks and Saving Throws."],
		tags: ["Condition", "2014 Rules"]
	},
	{
		id: "rule-pf2e-frightened",
		title: "Frightened & Off-Guard (PF2e)",
		system: "pf2e",
		category: "Conditions",
		sourceBook: "PF2e Player Core (Remaster)",
		bookId: "rb-pf2e-pc1",
		levelOrCr: "Status & Circumstance Penalties",
		summary: "Frightened imposes a universal status penalty to all checks and DCs (including AC); Off-Guard gives -2 circumstance penalty to AC.",
		mechanics: ["Frightened X: -X status penalty to all checks and DCs (AC, saves, attacks, skills). Decreases by 1 at end of your turn.", "Off-Guard (formerly Flat-Footed): -2 circumstance penalty to AC (e.g., from Flanking, Prone, or Grabbed)."],
		tags: [
			"Condition",
			"Status Penalty",
			"Flanking"
		]
	},
	{
		id: "rule-pf1e-cmd-cmb",
		title: "CMB, CMD & Touch/Flat-Footed AC",
		system: "pf1e",
		category: "Core Rules",
		sourceBook: "PF1e Core Rulebook",
		bookId: "rb-pf1e-crb",
		levelOrCr: "Core Combat Math",
		summary: "Pathfinder 1e splits AC into Standard, Touch (ignores armor/shield/natural), and Flat-Footed (ignores DEX), alongside CMB/CMD.",
		mechanics: [
			"CMB = BAB + STR mod + Size mod",
			"CMD = 10 + BAB + STR mod + DEX mod + Size mod + Deflection/Dodge bonuses",
			"Touch AC = 10 + DEX + Dodge + Deflection (used by rays and melee touch spells)."
		],
		tags: ["AC Types", "Combat Maneuvers"]
	},
	{
		id: "mon-5e24-owlbear",
		title: "Owlbear (2025 Monster Manual)",
		system: "5e-2024",
		category: "Monsters",
		sourceBook: "Monster Manual (2025)",
		bookId: "rb-55e-mm25",
		levelOrCr: "CR 3 · Large Monstrosity",
		summary: "59 HP, AC 13, Multiattack (2 Rend strikes) dealing 1d10+5 slashing each.",
		mechanics: [
			"AC 13 · HP 59 (7d10 + 21) · Speed 40 ft",
			"STR +5, DEX +1, CON +3, INT -4, WIS +1, CHA -2",
			"Multiattack: Two Rend attacks (+7 to hit, 14 slashing)."
		],
		tags: [
			"Monstrosity",
			"CR 3",
			"Large",
			"MM '25"
		],
		monsterTemplate: {
			name: "Owlbear",
			hpMax: 59,
			ac: 13,
			initMod: 1,
			sizeSquares: 2,
			color: "#92400e"
		}
	},
	{
		id: "mon-5e14-goblin-boss",
		title: "Goblin Boss",
		system: "5e-2014",
		category: "Monsters",
		sourceBook: "Monster Manual (2014)",
		bookId: "rb-5e14-mm",
		levelOrCr: "CR 1 · Small Humanoid",
		summary: "21 HP, AC 17 (Chain Shirt + Shield), Redirect Attack reaction swaps places with adjacent goblin.",
		mechanics: [
			"AC 17 · HP 21 (6d6) · Speed 30 ft",
			"Multiattack: Two Scimitar attacks (+4 to hit, 1d6+2 slashing).",
			"Reaction — Redirect Attack: Swap spaces with ally goblin within 5 ft."
		],
		tags: [
			"Goblinoid",
			"CR 1",
			"Skirmisher"
		],
		monsterTemplate: {
			name: "Goblin Boss",
			hpMax: 21,
			ac: 17,
			initMod: 2,
			sizeSquares: 1,
			color: "#15803d"
		}
	},
	{
		id: "mon-5e14-star-spawn-mangler",
		title: "Star Spawn Mangler",
		system: "5e-2014",
		category: "Monsters",
		sourceBook: "Mordenkainen Presents: Monsters of the Multiverse",
		bookId: "rb-5e14-mpmm",
		levelOrCr: "CR 5 · Medium Aberration",
		summary: "Terrifying ambush aberration with Flurry of Claws (6 claw attacks on Recharge 4–6) and Shadow Stealth Bonus Action.",
		mechanics: [
			"AC 14 · HP 71 (13d8 + 13) · Speed 40 ft, Climb 40 ft",
			"Ambush: Advantage on attacks vs targets that haven’t acted yet (+2d6 psychic damage).",
			"Flurry of Claws (Recharge 4–6): Six claw strikes (+7 to hit, 1d8+4 slashing each)."
		],
		tags: [
			"Aberration",
			"CR 5",
			"Ambush",
			"MPMM"
		],
		monsterTemplate: {
			name: "Star Spawn Mangler",
			hpMax: 71,
			ac: 14,
			initMod: 4,
			sizeSquares: 1,
			color: "#581c87"
		}
	},
	{
		id: "mon-pf2e-skeleton-guard",
		title: "Skeleton Guard (PF2e)",
		system: "pf2e",
		category: "Monsters",
		sourceBook: "GM Core & Monster Core (Remaster)",
		bookId: "rb-pf2e-gmc",
		levelOrCr: "Creature -1 · Undead",
		summary: "AC 16, 4 HP, Void Healing, Resistance 5 to Cold/Electricity/Fire/Piercing/Slashing.",
		mechanics: [
			"AC 16 · HP 4 · Fort +2, Ref +8, Will +2",
			"◆ Scimitar +6 (1d6+2 slashing, forceful, sweep)",
			"Immunities: Death effects, disease, mental, poison, unconscious."
		],
		tags: [
			"Undead",
			"Mindless",
			"Level -1"
		],
		monsterTemplate: {
			name: "Skeleton Guard",
			hpMax: 12,
			ac: 16,
			initMod: 4,
			sizeSquares: 1,
			color: "#475569"
		}
	},
	{
		id: "mon-pf2e-graveknight",
		title: "Graveknight Captain (PF2e)",
		system: "pf2e",
		category: "Monsters",
		sourceBook: "Book of the Dead",
		bookId: "rb-pf2e-botd",
		levelOrCr: "Creature 10 · Undead Warrior",
		summary: "Armored undead warlord rejuvenating from cursed plate armor, unleashing 30-ft Devastating Blast and Sacrilegious Aura.",
		mechanics: [
			"AC 30 · HP 175 · Void Healing · Reactive Strike",
			"Devastating Blast (◆◆): 30-ft cone dealing 6d12 elemental damage (Basic Reflex DC 29).",
			"Rejuvenation: Rebuilds a new body inside its armor within 1d10 days unless destroyed properly."
		],
		tags: [
			"Undead",
			"Boss",
			"Level 10",
			"Book of the Dead"
		],
		monsterTemplate: {
			name: "Graveknight",
			hpMax: 175,
			ac: 30,
			initMod: 19,
			sizeSquares: 1,
			color: "#1e1b4b"
		}
	},
	{
		id: "mon-pf1e-orc-warlord",
		title: "Orc Berserker (PF1e)",
		system: "pf1e",
		category: "Monsters",
		sourceBook: "PF1e Core Rulebook & Bestiary",
		bookId: "rb-pf1e-crb",
		levelOrCr: "CR 2 · Medium Humanoid",
		summary: "Ferocity allows fighting below 0 HP until reaching negative CON score; Falchion 18–20/×2 crit.",
		mechanics: [
			"AC 14 (Touch 11, FF 13) · HP 24 · Fort +5, Ref +1, Will +0",
			"Falchion +7 (2d4+6 / 18–20)",
			"Ferocity: Remains conscious and fighting at negative HP."
		],
		tags: [
			"Humanoid",
			"Ferocity",
			"CR 2"
		],
		monsterTemplate: {
			name: "Orc Berserker",
			hpMax: 24,
			ac: 14,
			initMod: 1,
			sizeSquares: 1,
			color: "#9f1239"
		}
	}
];
function backgroundToCompendiumEntry(bg) {
	const formatSkill = (s) => s.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
	const mechanics = [];
	if (bg.system === "5e-2024") {
		const abText = bg.abilityOptions.length === 6 ? "Any 3 Abilities (+2/+1 or +1/+1/+1)" : `${bg.abilityOptions.map((a) => a.toUpperCase()).join(", ")} (+2/+1 or +1/+1/+1)`;
		mechanics.push(`Ability Scores: ${abText}`);
	}
	if (bg.originFeat) mechanics.push(`Origin Feat: ${bg.originFeat}`);
	mechanics.push(`Skill Proficiencies: ${bg.trainedSkills.map(formatSkill).join(", ")}`);
	if (bg.toolProficiencies?.length) mechanics.push(`Tool Proficiencies: ${bg.toolProficiencies.join(", ")}`);
	if (bg.languagesGranted) mechanics.push(`Languages: ${bg.languagesGranted}`);
	if (bg.featureName) mechanics.push(`Feature: ${bg.featureName}`);
	if (bg.startingEquipment) mechanics.push(`Equipment: ${bg.startingEquipment}`);
	return {
		id: `comp-${bg.id}`,
		title: bg.name,
		system: bg.system,
		category: "Backgrounds",
		sourceBook: bg.sourceBook,
		bookId: bg.bookId,
		levelOrCr: bg.system === "5e-2024" ? `Origin Background · ${bg.originFeat ?? "Origin Feat"}` : `Background · ${bg.featureName ?? bg.originFeat ?? bg.sourceCode}`,
		summary: bg.summary,
		mechanics,
		tags: [
			bg.sourceCode,
			bg.system === "5e-2024" ? "2024 Origin" : "5e Background",
			...bg.originFeat ? [bg.originFeat] : [],
			...bg.trainedSkills.map(formatSkill)
		]
	};
}
var CLASS_BY_ID = new Map(ALL_CLASS_OPTIONS.map((cls) => [cls.id, cls]));
function classToCompendiumEntry(cls) {
	const casterText = cls.isFullCaster ? `Full Caster (${cls.castingAbility?.toUpperCase() ?? cls.keyAbility.toUpperCase()})` : cls.isHalfCaster ? `Half Caster (${cls.castingAbility?.toUpperCase() ?? cls.keyAbility.toUpperCase()})` : "Martial / Non-Caster";
	const mechanics = [
		`Hit Die: d${cls.hitDie} · Key Ability: ${cls.keyAbility.toUpperCase()} · ${casterText}`,
		`Level-1 Class Skills: Pick ${cls.skillChoicesCount} · Armor: ${cls.armorSetup.label}`,
		...cls.system !== "pf1e" ? [`Subclass Specialization: ${cls.subclassLabel}`] : [],
		...cls.features.slice(0, 3).map((f) => `${f.name}: ${f.summary}`)
	];
	return {
		id: `comp-cls-${cls.id}`,
		title: cls.name,
		system: cls.system,
		category: "Classes",
		sourceBook: cls.sourceBook,
		bookId: cls.bookId,
		levelOrCr: `Class · d${cls.hitDie} · ${cls.sourceCode}`,
		summary: `${cls.name} (${cls.sourceBook}): ${cls.features[0]?.summary ?? `d${cls.hitDie} core class.`}`,
		mechanics,
		tags: [
			cls.sourceCode,
			"Class",
			...cls.system !== "pf1e" ? [cls.subclassLabel] : [],
			`d${cls.hitDie}`,
			cls.keyAbility.toUpperCase()
		]
	};
}
function subclassToCompendiumEntry(sub) {
	const parent = CLASS_BY_ID.get(sub.classId);
	const parentName = parent?.name.replace(/\s*\((2024|PF1e|PF2e)\)$/, "") ?? "Class";
	const subLabel = parent?.subclassLabel ?? "Subclass";
	const mechanics = [
		`Class: ${parent?.name ?? parentName} · ${subLabel} (Unlocks Level ${sub.unlockLevel})`,
		`Sourcebook: ${sub.sourceBook} (${sub.sourceCode})${sub.isLegacyCompat ? " · 2024 Backward-Compatible Conversion" : ""}`,
		...sub.features.map((f) => `${f.name}: ${f.summary}`)
	];
	return {
		id: `comp-${sub.id}`,
		title: `${parentName}: ${sub.name}`,
		system: sub.system,
		category: "Classes",
		sourceBook: sub.sourceBook,
		bookId: sub.bookId,
		levelOrCr: `${subLabel} · Lvl ${sub.unlockLevel} · ${sub.sourceCode}`,
		summary: sub.summary,
		mechanics,
		tags: [
			sub.sourceCode,
			parentName,
			subLabel,
			sub.isLegacyCompat ? "5e Compat" : "Subclass"
		]
	};
}
function deduplicateCompendiumEntries(entries) {
	const seenIds = /* @__PURE__ */ new Set();
	const seenKey = /* @__PURE__ */ new Set();
	const result = [];
	for (const entry of entries) {
		const normTitle = entry.title.toLowerCase().replace(/\s*\((2024|2024 revised|pf1e|pf2e|5e|remaster)\)$/i, "").trim();
		const compositeKey = `${entry.system}::${entry.category}::${normTitle}`;
		if (seenIds.has(entry.id) || seenKey.has(compositeKey)) continue;
		seenIds.add(entry.id);
		seenKey.add(compositeKey);
		result.push(entry);
	}
	return result;
}
var COMPENDIUM_ENTRIES = deduplicateCompendiumEntries([
	...BASE_COMPENDIUM_ENTRIES,
	...mapSpellsToCompendium(ALL_SPELLS_CATALOG),
	...mapFeatsToCompendium(ALL_FEAT_OPTIONS, ALL_FIGHTING_STYLES, ALL_WEAPON_MASTERIES),
	...mapRacesToCompendium(ALL_RACE_OPTIONS),
	...BACKGROUNDS_5E_2024_NATIVE.map(backgroundToCompendiumEntry),
	...BACKGROUNDS_5E_2014.map(backgroundToCompendiumEntry),
	...BACKGROUNDS_PF1E.map(backgroundToCompendiumEntry),
	...BACKGROUNDS_PF2E.map(backgroundToCompendiumEntry),
	...ALL_CLASS_OPTIONS.map(classToCompendiumEntry),
	...SUBCLASSES_5E_2024_NATIVE.map(subclassToCompendiumEntry),
	...SUBCLASSES_5E_2024_COMPAT.map(subclassToCompendiumEntry),
	...SUBCLASSES_5E_2014.map(subclassToCompendiumEntry),
	...SUBCLASSES_PF2E.map(subclassToCompendiumEntry),
	...mapEquipmentToCompendium(EQUIPMENT_CATALOG),
	...mapMonstersToCompendium(MONSTER_CODEX),
	...PF1E_CONDITION_COMPENDIUM_ENTRIES,
	...PF2E_CONDITION_COMPENDIUM_ENTRIES,
	...ALL_CONDITIONS_COMPENDIUM,
	...ALL_CORE_RULES_COMPENDIUM
]);
var OFFICIAL_RULEBOOKS = RAW_OFFICIAL_RULEBOOKS.map((book) => ({
	...book,
	entryCount: COMPENDIUM_ENTRIES.filter((entry) => entry.bookId === book.id).length
}));
// src/components/SourcebookPdfModal.tsx
var import_jsx_runtime = require_jsx_runtime();
var CATEGORY_ORDER = [
	"Core Rules",
	"Classes",
	"Species & Ancestries",
	"Backgrounds",
	"Feats & Masteries",
	"Spells",
	"Equipment",
	"Conditions",
	"Monsters"
];
function formatFileSize(bytes) {
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
	return `${(bytes / 1048576).toFixed(2)} MB`;
}
var SourcebookPdfModal = ({ book, uploadedPdf, customExternalUrl, onClose, onUploadedPdfChange }) => {
	const { isSignedIn } = useAuth();
	const fileInputRef = (0, import_react.useRef)(null);
	const [cacheBust, setCacheBust] = (0, import_react.useState)(() => Date.now());
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [removing, setRemoving] = (0, import_react.useState)(false);
	const [statusMessage, setStatusMessage] = (0, import_react.useState)(null);
	const [errorMessage, setErrorMessage] = (0, import_react.useState)(null);
	const [readerTab, setReaderTab] = (0, import_react.useState)(() => uploadedPdf ? "embed" : "document");
	const [docSearch, setDocSearch] = (0, import_react.useState)("");
	const [docCategory, setDocCategory] = (0, import_react.useState)("all");
	const [authBlobUrl, setAuthBlobUrl] = (0, import_react.useState)(null);
	const pdfEndpoint = `/api/sourcebooks/${encodeURIComponent(book.id)}/pdf`;
	const inlinePdfHref = authBlobUrl ?? `${pdfEndpoint}?v=${cacheBust}`;
	const downloadHref = authBlobUrl ?? `${pdfEndpoint}?download=1&v=${cacheBust}`;
	const officialHref = customExternalUrl || book.pdfUrl;
	(0, import_react.useEffect)(() => {
		if (!uploadedPdf || !isSignedIn) {
			setAuthBlobUrl(null);
			return;
		}
		let active = true;
		let createdUrl = null;
		authFetch(`${pdfEndpoint}?v=${cacheBust}`).then((res) => res.ok ? res.blob() : null).then((blob) => {
			if (!active || !blob) return;
			createdUrl = URL.createObjectURL(blob);
			setAuthBlobUrl(createdUrl);
		}).catch(() => {
			if (active) setAuthBlobUrl(null);
		});
		return () => {
			active = false;
			if (createdUrl) URL.revokeObjectURL(createdUrl);
		};
	}, [
		uploadedPdf,
		isSignedIn,
		pdfEndpoint,
		cacheBust
	]);
	const bookEntries = (0, import_react.useMemo)(() => COMPENDIUM_ENTRIES.filter((entry) => entry.bookId === book.id), [book.id]);
	const availableCategories = (0, import_react.useMemo)(() => {
		const present = new Set(bookEntries.map((e) => e.category));
		return CATEGORY_ORDER.filter((cat) => present.has(cat));
	}, [bookEntries]);
	const filteredEntries = (0, import_react.useMemo)(() => {
		const q = docSearch.trim().toLowerCase();
		return bookEntries.filter((entry) => {
			if (docCategory !== "all" && entry.category !== docCategory) return false;
			if (!q) return true;
			return entry.title.toLowerCase().includes(q) || entry.summary.toLowerCase().includes(q) || entry.mechanics.some((m) => m.toLowerCase().includes(q)) || entry.tags.some((t) => t.toLowerCase().includes(q));
		});
	}, [
		bookEntries,
		docCategory,
		docSearch
	]);
	const groupedEntries = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const entry of filteredEntries) {
			const list = map.get(entry.category) ?? [];
			list.push(entry);
			map.set(entry.category, list);
		}
		return CATEGORY_ORDER.filter((cat) => (map.get(cat)?.length ?? 0) > 0).map((cat) => ({
			category: cat,
			items: map.get(cat)
		}));
	}, [filteredEntries]);
	const handleFileSelected = async (event) => {
		const file = event.target.files?.[0];
		event.target.value = "";
		if (!file) return;
		setErrorMessage(null);
		setStatusMessage(null);
		if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
			setErrorMessage("Please select a valid .pdf file.");
			return;
		}
		if (file.size > 36700160) {
			setErrorMessage("PDF file exceeds the 35 MB upload limit.");
			return;
		}
		if (!isSignedIn) {
			setErrorMessage("Sign in with Google to upload your own private sourcebook PDF.");
			return;
		}
		setUploading(true);
		try {
			const arrayBuf = await file.arrayBuffer();
			const res = await authFetch(pdfEndpoint, {
				method: "POST",
				headers: {
					"Content-Type": "application/pdf",
					"X-File-Name": encodeURIComponent(file.name)
				},
				body: arrayBuf
			});
			const data = await res.json();
			if (!res.ok) {
				setErrorMessage(data?.error || "Failed to upload PDF document.");
				return;
			}
			onUploadedPdfChange(book.id, data.uploaded);
			setCacheBust(Date.now());
			setStatusMessage(`Uploaded "${data.uploaded.fileName}" privately to your account for ${book.shortCode}.`);
		} catch {
			setErrorMessage("Network error while uploading PDF.");
		} finally {
			setUploading(false);
		}
	};
	const handleRemoveUploadedPdf = async () => {
		if (!isSignedIn) {
			setErrorMessage("Sign in with Google to manage your uploaded PDFs.");
			return;
		}
		setErrorMessage(null);
		setStatusMessage(null);
		setRemoving(true);
		try {
			if (!(await authFetch(pdfEndpoint, { method: "DELETE" })).ok) {
				setErrorMessage("Unable to remove uploaded PDF.");
				return;
			}
			onUploadedPdfChange(book.id, null);
			setCacheBust(Date.now());
			setReaderTab("document");
			setStatusMessage(`Reverted ${book.shortCode} to its built-in Reference PDF.`);
		} catch {
			setErrorMessage("Network error while removing uploaded PDF.");
		} finally {
			setRemoving(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": `PDF Document Viewer — ${book.title}`,
		className: "fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4",
		onClick: (e) => {
			if (e.target === e.currentTarget) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-6xl h-[92vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-[#1A1820]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono-tabular font-semibold px-2 py-0.5 rounded bg-slate-900 text-white dark:bg-rose-700",
									children: book.shortCode
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-slate-500 dark:text-slate-400",
									children: [
										book.bookType,
										" · ",
										book.editionYear
									]
								}),
								uploadedPdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-medium",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck2, { className: "w-3.5 h-3.5" }),
										"Uploaded PDF (",
										formatFileSize(uploadedPdf.sizeBytes),
										")"
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 font-medium",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5" }),
										"Built-In Reference PDF (",
										bookEntries.length,
										" entries)"
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 truncate mt-1",
							children: book.title
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: downloadHref,
								download: true,
								className: "inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-rose-700 text-white text-xs font-medium hover:bg-rose-800 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 shrink-0" }), "Download PDF"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: inlinePdfHref,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5 shrink-0" }),
									"Open PDF File",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3 shrink-0" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileInputRef,
								type: "file",
								accept: "application/pdf,.pdf",
								"aria-label": `Upload PDF file for ${book.title}`,
								className: "hidden",
								onChange: handleFileSelected
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: uploading,
								onClick: () => fileInputRef.current?.click(),
								className: "inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5 shrink-0" }), uploading ? "Uploading..." : uploadedPdf ? "Replace PDF" : "Upload My PDF"]
							}),
							uploadedPdf && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: removing,
								onClick: handleRemoveUploadedPdf,
								className: "inline-flex items-center gap-1.5 min-h-[38px] px-2.5 py-1.5 rounded-lg border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium hover:bg-rose-50 dark:hover:bg-rose-950/40 whitespace-nowrap disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5 shrink-0" }), removing ? "Removing..." : "Revert"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								"aria-label": "Close PDF viewer",
								className: "min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 sm:px-5 py-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setReaderTab("document"),
							className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-colors ${readerTab === "document" ? "bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }),
								"PDF Page Preview (",
								bookEntries.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setReaderTab("embed"),
							className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-colors ${readerTab === "embed" ? "bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5" }), "Native PDF Embed"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: officialHref,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex items-center gap-1 text-rose-700 dark:text-rose-400 font-medium hover:underline whitespace-nowrap",
							children: [customExternalUrl ? "Open Custom PDF URL" : book.pdfLabel, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3" })]
						}), book.referenceUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-slate-300 dark:text-slate-700",
							children: "·"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: book.referenceUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 font-medium hover:underline whitespace-nowrap",
							children: [book.referenceLabel ?? "Official Reference", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3" })]
						})] })]
					})]
				}),
				(statusMessage || errorMessage) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `px-4 py-2 text-xs font-medium border-b ${errorMessage ? "bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300" : "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300"}`,
					children: errorMessage || statusMessage
				}),
				readerTab === "document" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto bg-slate-200/80 dark:bg-slate-950 p-3 sm:p-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-xl shadow-md border border-slate-300/80 dark:border-slate-800 overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-slate-950 text-white px-6 sm:px-8 py-6 border-b-4 border-rose-700",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] font-semibold uppercase tracking-wider text-rose-300",
									children: [
										SYSTEM_LABELS[book.system],
										" · ",
										book.bookType
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-2xl sm:text-3xl font-bold mt-1.5 leading-tight",
									children: book.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300 font-mono-tabular",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Code: ", book.shortCode] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Released: ", book.editionYear] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["License: ", book.license] })
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 sm:p-8 space-y-6",
							children: [
								uploadedPdf && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-emerald-900 dark:text-emerald-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-semibold",
											children: ["Custom Uploaded PDF Active: ", uploadedPdf.fileName]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-0.5 opacity-90",
											children: [
												"Downloading or opening this book serves your uploaded PDF (",
												formatFileSize(uploadedPdf.sizeBytes),
												")."
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setReaderTab("embed"),
										className: "px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-medium whitespace-nowrap",
										children: "Open Uploaded PDF Embed"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-400",
											children: "Sourcebook Overview & Reference Summary"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-slate-700 dark:text-slate-300 leading-relaxed",
											children: book.scopeSummary
										}),
										book.highlights.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1",
											children: book.highlights.map((hl, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
												className: "text-xs px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium",
												children: hl
											}, idx))
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "p-4 rounded-xl bg-slate-50 dark:bg-[#1A1820] border border-slate-200 dark:border-slate-800 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400",
										children: "Official Publisher PDF & Local Document Options"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2.5 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: downloadHref,
												download: true,
												className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900 dark:bg-rose-700 text-white font-medium hover:bg-rose-800",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Download Complete Reference .PDF"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: officialHref,
												target: "_blank",
												rel: "noopener noreferrer",
												className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300 font-medium hover:bg-rose-100",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5" }),
													customExternalUrl ? "Custom External PDF" : book.pdfLabel,
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3" })
												]
											}),
											book.referenceUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: book.referenceUrl,
												target: "_blank",
												rel: "noopener noreferrer",
												className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100",
												children: [book.referenceLabel ?? "Official Reference", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3" })]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
												className: "font-display text-lg font-semibold text-slate-900 dark:text-slate-100",
												children: [
													"Indexed Rules Content (",
													bookEntries.length,
													" ",
													bookEntries.length === 1 ? "Entry" : "Entries",
													")"
												]
											}), bookEntries.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative w-full sm:w-64",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "search",
													"aria-label": "Search inside this PDF document",
													value: docSearch,
													onChange: (e) => setDocSearch(e.target.value),
													placeholder: "Search inside document...",
													className: "w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
												})]
											})]
										}),
										availableCategories.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setDocCategory("all"),
												className: `px-2.5 py-1 rounded-md text-xs font-medium border ${docCategory === "all" ? "bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`,
												children: [
													"All Sections (",
													bookEntries.length,
													")"
												]
											}), availableCategories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setDocCategory(cat),
												className: `px-2.5 py-1 rounded-md text-xs font-medium border ${docCategory === cat ? "bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`,
												children: cat
											}, cat))]
										}),
										bookEntries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-5 rounded-xl bg-slate-50 dark:bg-[#1A1820] border border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400 leading-relaxed",
											children: [
												"This official sourcebook is included in your ",
												SYSTEM_LABELS[book.system],
												" library with a downloadable cover & reference PDF sheet. Click ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Download PDF" }),
												" to save its reference PDF, open the official publisher link above, or click ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Upload My PDF" }),
												" to attach your own retail PDF copy for full inline reading."
											]
										}) : groupedEntries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm text-slate-500 dark:text-slate-400 py-4 text-center",
											children: [
												"No entries match “",
												docSearch,
												"” inside this sourcebook."
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-6",
											children: groupedEntries.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between px-3 py-1.5 rounded-md bg-slate-100 dark:bg-slate-800 border-l-4 border-rose-700",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100",
														children: group.category
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono-tabular text-xs text-slate-500 dark:text-slate-400",
														children: group.items.length
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "divide-y divide-slate-100 dark:divide-slate-800",
													children: group.items.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "py-3 space-y-1.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-baseline justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
																	className: "font-semibold text-sm text-slate-900 dark:text-slate-100",
																	children: entry.title
																}), entry.levelOrCr && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-mono-tabular text-[11px] text-rose-700 dark:text-rose-400 font-medium",
																	children: entry.levelOrCr
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs text-slate-600 dark:text-slate-300 leading-relaxed",
																children: entry.summary
															}),
															entry.mechanics.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
																className: "space-y-0.5 pl-3 text-xs text-slate-600 dark:text-slate-400",
																children: entry.mechanics.slice(0, 6).map((m, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", m] }, idx))
															})
														]
													}, entry.id))
												})]
											}, group.category))
										})
									]
								})
							]
						})]
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 bg-slate-200 dark:bg-slate-950 relative flex flex-col",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("object", {
						data: inlinePdfHref,
						type: "application/pdf",
						"aria-label": `${book.title} Native PDF Embed`,
						className: "w-full flex-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "h-full flex flex-col items-center justify-center p-8 text-center space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-10 h-10 text-rose-600 dark:text-rose-400" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1 max-w-md",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-lg font-semibold text-slate-900 dark:text-slate-100",
										children: "Your browser doesn't display inline PDF plugins inside this frame."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-600 dark:text-slate-400",
										children: "Open the PDF directly in a new tab, download the .PDF file to your device, or switch to PDF Page Preview to read every rule inline."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: downloadHref,
										download: true,
										className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-rose-700 text-white text-xs font-medium",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Download PDF"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setReaderTab("document"),
										className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs font-medium",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }), "Switch to Page Preview"]
									})]
								})
							]
						})
					}, inlinePdfHref)
				})
			]
		})
	});
};
export { PF2E_VALUED_CONDITION_NAMES as a, authFetch as c, PF2E_QUICK_CONDITION_NAMES as i, FileCheck2 as l, OFFICIAL_RULEBOOKS as n, PF1E_CONDITIONS_CATALOG as o, PF2E_CONDITIONS_CATALOG as r, PF1E_QUICK_CONDITION_NAMES as s, SourcebookPdfModal as t, ExternalLink as u };
