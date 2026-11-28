import {
  BACKGROUND_BY_ID,
  BACKGROUND_OPTIONS,
  CLASS_BY_ID,
  CLASS_OPTIONS,
  EQUIPMENT_BY_ID,
  EQUIPMENT_CATALOG,
  RACE_BY_ID,
  RACE_OPTIONS,
  SPELL_CATALOG,
  STARTING_GOLD_BY_CLASS,
  SUBCLASS_BY_ID,
  SUBCLASS_OPTIONS,
  type BackgroundOption,
  type ClassOption,
  type RaceSpeciesOption,
} from '../data/characterBuilderData.ts';
import type {
  AbilityKey,
  AbilityScores,
  CharacterBuilderConfig,
  CharacterBuilderPreferences,
  CharacterInventoryItem,
  CharacterSheet,
  GameSystem,
  SaveEntry,
  SkillEntry,
  SpellEntry,
  SpellSlotState,
  WeaponEntry,
} from '../types/ttrpg.ts';
import {
  buildStartingPackageInventory,
  deriveCombatLoadoutFromInventory,
  ensureSheetInventory,
} from './inventoryManager.ts';
import { getAbilityMod } from './rulesMath.ts';
import { ALL_FEAT_OPTIONS } from '../data/featsData.ts';
import {
  getPf2eProgressionProfile,
  maxProficiencyRank,
  resolvePf2eRankAtLevel,
} from '../data/pf2eClassesData.ts';
import {
  computeFeatAllocation,
  getEditionSkillCatalog,
  getLevelGatedClassFeatures,
  isCharacterSpellcaster,
} from './builderWizardLogic.ts';
import {
  cryptoIdSuffix,
  cryptoRandomFloat,
  rollUnbiasedDie,
} from './diceRandom.ts';
import { computeEditionSpellSlots } from './spellSlotTables.ts';

export type AbilityMethod = 'standard-array' | 'rolled' | 'point-buy' | 'manual';

export interface RolledScoreSet {
  id: string;
  initialDice: number[];
  finalDice: number[];
  rerolledIndices: number[];
  droppedIndex: number;
  total: number;
}

export interface CharacterWizardDraft {
  editingCharacterId?: string;
  system: GameSystem;
  name: string;
  portraitUrl?: string;
  age: string;
  height: string;
  weight: string;
  alignment: string;
  backgroundId: string;
  deity: string;
  homeland: string;
  favoredClassBonus: 'hp' | 'skill';
  raceId: string;
  classId: string;
  subclassId?: string;
  level: number;
  abilityMethod: AbilityMethod;
  baseAbilities: AbilityScores;
  bgPrimaryAbility?: AbilityKey;
  bgSecondaryAbility?: AbilityKey;
  bgTertiaryAbility?: AbilityKey;
  bgAbilitySpread?: '2-1' | '1-1-1';
  customOriginFeat?: string;
  humanBonusAbility?: AbilityKey;
  preferences?: CharacterBuilderPreferences;
  selectedSkillIds?: string[];
  expertiseSkillIds?: string[];
  selectedLanguages?: string[];
  equipmentMode?: 'package' | 'gold';
  startingGoldBudget?: number;
  purchasedItemIds?: string[];
  equippedArmorId?: string;
  equippedShield?: boolean;
  customInventory?: CharacterInventoryItem[];
  customGoldPieces?: number;
  selectedSpellNames?: string[];
  selectedFeats?: string[];
  selectedClassChoices?: Record<string, string>;
  customHpByLevel?: Record<number, number>;
}

export const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8];
export const ABILITY_ORDER: AbilityKey[] = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

const PORTRAIT_BY_SYSTEM: Record<GameSystem, string> = {
  '5e-2014': '/src/assets/images/portrait_wizard_5e_1794526317942.jpg',
  '5e-2024': '/src/assets/images/portrait_paladin_55e_1794526319610.jpg',
  pf1e: '/src/assets/images/portrait_magus_pf1e_1794526318900.jpg',
  pf2e: '/src/assets/images/portrait_cleric_pf2e_1794526319422.jpg',
};

export const DEFAULT_PREFERENCES: CharacterBuilderPreferences = {
  hpMode: 'fixed',
  advancement: 'milestone',
  encumbrance: 'standard',
  allowHomebrew: true,
};

export function rollD6(rng?: () => number): number {
  return rng ? rollUnbiasedDie(6, rng) : rollUnbiasedDie(6);
}

export function rollDie(sides: number, rng?: () => number): number {
  return rng ? rollUnbiasedDie(sides, rng) : rollUnbiasedDie(sides);
}

export function rollStartingGold(
  classId: string,
  rng?: () => number
): number {
  const cfg = STARTING_GOLD_BY_CLASS[classId];
  if (!cfg || cfg.diceCount <= 0) return cfg?.defaultGp ?? 100;
  let total = 0;
  const dieSize = classId.startsWith('pf1e') ? 6 : 4;
  for (let i = 0; i < cfg.diceCount; i++) {
    total += rollDie(dieSize, rng);
  }
  return total * cfg.multiplier;
}

/**
 * Rolls 4d6, re-rolls any 1s until all dice are >= 2, and drops the lowest die.
 */
export function roll4d6RerollOnesDropLowest(
  rng: () => number = cryptoRandomFloat,
  id = `roll-${cryptoIdSuffix(5)}`
): RolledScoreSet {
  const initialDice: number[] = [];
  const finalDice: number[] = [];
  const rerolledIndices: number[] = [];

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
      if (current === 1) current = 2; // deterministic safety fallback
    }
    finalDice.push(current);
  }

  let droppedIndex = 0;
  let minVal = finalDice[0];
  for (let i = 1; i < finalDice.length; i++) {
    if (finalDice[i] < minVal) {
      minVal = finalDice[i];
      droppedIndex = i;
    }
  }

  const total = finalDice.reduce(
    (sum, val, idx) => (idx === droppedIndex ? sum : sum + val),
    0
  );

  return {
    id,
    initialDice,
    finalDice,
    rerolledIndices,
    droppedIndex,
    total,
  };
}

export function rollAbilityPool(rng: () => number = cryptoRandomFloat): RolledScoreSet[] {
  return Array.from({ length: 6 }, (_, i) =>
    roll4d6RerollOnesDropLowest(rng, `set-${i + 1}`)
  );
}

const POINT_BUY_5E: Record<number, number> = {
  8: 0,
  9: 1,
  10: 2,
  11: 3,
  12: 4,
  13: 5,
  14: 7,
  15: 9,
};

const POINT_BUY_PF1E: Record<number, number> = {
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
  18: 17,
};

export function getPointBuyBudget(system: GameSystem): {
  budget: number;
  min: number;
  max: number;
} {
  if (system === 'pf1e') return { budget: 20, min: 7, max: 18 };
  return { budget: 27, min: 8, max: 15 };
}

export function getPointBuyCost(score: number, system: GameSystem): number {
  if (system === 'pf1e') {
    return POINT_BUY_PF1E[score] ?? 0;
  }
  return POINT_BUY_5E[score] ?? 0;
}

export function getTotalPointBuySpent(
  scores: AbilityScores,
  system: GameSystem
): number {
  return ABILITY_ORDER.reduce(
    (sum, k) => sum + getPointBuyCost(scores[k], system),
    0
  );
}

export function computeEditionAbilityBonuses(
  draft: Pick<
    CharacterWizardDraft,
    | 'system'
    | 'raceId'
    | 'classId'
    | 'backgroundId'
    | 'bgPrimaryAbility'
    | 'bgSecondaryAbility'
    | 'bgTertiaryAbility'
    | 'bgAbilitySpread'
    | 'humanBonusAbility'
  >
): AbilityScores {
  const bonuses: AbilityScores = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
  const raceMatch = RACE_BY_ID.get(draft.raceId);
  const race: RaceSpeciesOption | undefined =
    raceMatch && raceMatch.system === draft.system ? raceMatch : undefined;
  const bgMatch = BACKGROUND_BY_ID.get(draft.backgroundId);
  const bg: BackgroundOption | undefined =
    bgMatch && bgMatch.system === draft.system ? bgMatch : undefined;
  const clsMatch = CLASS_BY_ID.get(draft.classId);
  const cls: ClassOption | undefined =
    clsMatch && clsMatch.system === draft.system ? clsMatch : undefined;

  if (draft.system === '5e-2014') {
    if (race) {
      if (race.id === '5e14-custom-lineage' && draft.humanBonusAbility) {
        bonuses[draft.humanBonusAbility] += 2;
      } else if (
        race.id === '5e14-variant-human' &&
        draft.bgPrimaryAbility &&
        draft.bgSecondaryAbility &&
        draft.bgPrimaryAbility !== draft.bgSecondaryAbility
      ) {
        bonuses[draft.bgPrimaryAbility] += 1;
        bonuses[draft.bgSecondaryAbility] += 1;
      } else {
        for (const k of ABILITY_ORDER) {
          bonuses[k] += race.abilityBonuses[k] ?? 0;
        }
      }
    }
  } else if (draft.system === '5e-2024') {
    const allowed = bg?.abilityOptions.length ? bg.abilityOptions : ABILITY_ORDER;
    const primary =
      draft.bgPrimaryAbility && allowed.includes(draft.bgPrimaryAbility)
        ? draft.bgPrimaryAbility
        : allowed[0] ?? cls?.keyAbility ?? 'str';
    const secondary =
      draft.bgSecondaryAbility &&
      draft.bgSecondaryAbility !== primary &&
      allowed.includes(draft.bgSecondaryAbility)
        ? draft.bgSecondaryAbility
        : allowed.find((a) => a !== primary) ?? 'con';

    if (draft.bgAbilitySpread === '1-1-1') {
      if (allowed.length === 3) {
        for (const ab of allowed) {
          bonuses[ab] += 1;
        }
      } else {
        const tertiary =
          draft.bgTertiaryAbility &&
          draft.bgTertiaryAbility !== primary &&
          draft.bgTertiaryAbility !== secondary &&
          allowed.includes(draft.bgTertiaryAbility)
            ? draft.bgTertiaryAbility
            : allowed.find((a) => a !== primary && a !== secondary) ?? 'wis';
        bonuses[primary] += 1;
        bonuses[secondary] += 1;
        bonuses[tertiary] += 1;
      }
    } else {
      bonuses[primary] += 2;
      bonuses[secondary] += 1;
    }
  } else if (draft.system === 'pf1e') {
    if (
      race?.flexibleAbilityBonus ||
      race?.id === 'pf1e-human' ||
      race?.id === 'pf1e-half-orc'
    ) {
      const target = draft.humanBonusAbility ?? cls?.keyAbility ?? 'str';
      bonuses[target] += 2;
    } else if (race) {
      for (const k of ABILITY_ORDER) {
        bonuses[k] += race.abilityBonuses[k] ?? 0;
      }
    }
  } else if (draft.system === 'pf2e') {
    if (race) {
      for (const k of ABILITY_ORDER) {
        bonuses[k] += race.abilityBonuses[k] ?? 0;
      }
    }
    if (bg && bg.abilityOptions.length > 0) {
      const bgBoost = bg.abilityOptions[0];
      bonuses[bgBoost] += 2;
    }
    if (cls) {
      bonuses[cls.keyAbility] += 2;
    }
  }

  return bonuses;
}

export interface Level1SkillCapParams {
  system: GameSystem;
  classId: string;
  raceId?: string;
  backgroundId?: string;
  intScore: number;
  favoredClassBonus?: 'hp' | 'skill';
  customOriginFeat?: string;
}

export interface Level1SkillCapResult {
  maxClassSkillPicks: number;
  maxExpertise: number;
  lockedSkillIds: string[];
  backgroundSkillIds: string[];
  autoClassSkillIds: string[];
  classBasePicks: number;
  intBonusPicks: number;
  raceOrFcbBonusPicks: number;
  featBonusPicks: number;
  formulaLabel: string;
}

/**
 * Computes the exact Level-1 selectable class skill cap (and Expertise cap)
 * according to the character's edition, class, background, and Intelligence.
 */
export function computeLevel1SkillCap(
  params: Level1SkillCapParams
): Level1SkillCapResult {
  const clsCandidate = CLASS_BY_ID.get(params.classId);
  const cls =
    (clsCandidate && clsCandidate.system === params.system ? clsCandidate : undefined) ??
    CLASS_OPTIONS.find((c) => c.system === params.system)!;
  const bgCandidate = params.backgroundId ? BACKGROUND_BY_ID.get(params.backgroundId) : undefined;
  const bg = bgCandidate && bgCandidate.system === params.system ? bgCandidate : undefined;

  const backgroundSkillIds = Array.from(new Set(bg?.trainedSkills ?? []));
  const autoClassSkillIds = Array.from(new Set(cls.autoTrainedSkillIds ?? []));
  const lockedSkillIds = Array.from(
    new Set([...backgroundSkillIds, ...autoClassSkillIds])
  );

  const intMod = getAbilityMod(params.intScore);
  const classBasePicks = cls.skillChoicesCount ?? 2;
  const maxExpertise = cls.expertiseCount ?? 0;

  const effectiveOriginFeat =
    bg?.originFeat === 'Choose Any Origin Feat'
      ? params.customOriginFeat || 'Alert'
      : bg?.originFeat;

  if (params.system === 'pf1e') {
    const raceCandidate = params.raceId ? RACE_BY_ID.get(params.raceId) : undefined;
    const race = raceCandidate && raceCandidate.system === 'pf1e' ? raceCandidate : undefined;
    const humanSkilled =
      race?.extraSkillPerLevel || params.raceId === 'pf1e-human' ? 1 : 0;
    const fcbSkill = params.favoredClassBonus === 'skill' ? 1 : 0;
    const raceOrFcbBonusPicks = humanSkilled + fcbSkill;
    const baseWithInt = Math.max(1, classBasePicks + intMod);
    const intBonusPicks = baseWithInt - classBasePicks;
    const maxClassSkillPicks = baseWithInt + raceOrFcbBonusPicks;
    const parts = [
      `${classBasePicks} base`,
      `${intMod >= 0 ? '+' : '-'} ${Math.abs(intMod)} INT`,
    ];
    if (humanSkilled) parts.push('+ 1 Human');
    if (fcbSkill) parts.push('+ 1 FCB');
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
      formulaLabel: `PF1e Level-1 Ranks: ${parts.join(' ')} = ${maxClassSkillPicks} (min 1)`,
    };
  }

  if (params.system === 'pf2e') {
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
      formulaLabel: `PF2e Level-1 Trained: ${classBasePicks} class + ${intBonusPicks} INT (${intMod >= 0 ? `+${intMod}` : intMod}) = ${maxClassSkillPicks}`,
    };
  }

  // D&D 5e (2014) & D&D 5.5e (2024)
  const featBonusPicks = effectiveOriginFeat === 'Skilled' ? 3 : 0;
  const maxClassSkillPicks = classBasePicks + featBonusPicks;
  const shortClass = cls.name.split(' ')[0];
  const formulaLabel =
    featBonusPicks > 0
      ? `${shortClass}: ${classBasePicks} class + ${featBonusPicks} Skilled Feat = ${maxClassSkillPicks} picks`
      : `${shortClass}: Choose ${classBasePicks} class skills${
          backgroundSkillIds.length > 0
            ? ` (+${backgroundSkillIds.length} auto from Background)`
            : ''
        }`;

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
    formulaLabel,
  };
}

/**
 * Enforces the Level-1 selectable class skill cap while preserving locked
 * background and automatic class skills.
 */
export function enforceLevel1SkillCap(
  selectedSkillIds: string[],
  lockedSkillIds: string[],
  maxClassSkillPicks: number
): string[] {
  const lockedSet = new Set(lockedSkillIds);
  const clampedPicks: string[] = [];
  for (const id of selectedSkillIds) {
    if (lockedSet.has(id)) continue;
    if (clampedPicks.includes(id)) continue;
    if (clampedPicks.length >= Math.max(0, maxClassSkillPicks)) break;
    clampedPicks.push(id);
  }
  return Array.from(new Set([...lockedSkillIds, ...clampedPicks]));
}

export function enforceExpertiseCap(
  expertiseSkillIds: string[],
  trainedSkillIds: string[],
  maxExpertise: number
): string[] {
  if (maxExpertise <= 0) return [];
  const trainedSet = new Set(trainedSkillIds);
  const result: string[] = [];
  for (const id of expertiseSkillIds) {
    if (!trainedSet.has(id) || result.includes(id)) continue;
    if (result.length >= maxExpertise) break;
    result.push(id);
  }
  return result;
}

export interface LanguageCapParams {
  system: GameSystem;
  intScore: number;
  raceId?: string;
  raceName?: string;
  backgroundId?: string;
  backgroundName?: string;
}

export interface LanguageCapResult {
  fixedLanguages: string[];
  racialBonusSlots: number;
  backgroundBonusSlots: number;
  intBonusSlots: number;
  selectableBonusSlots: number;
  totalMaxLanguages: number;
  intMod: number;
  formulaLabel: string;
}

const LEGACY_LANGUAGE_PLACEHOLDERS = new Set([
  'One Extra Language',
  'Two Extra Languages',
]);

/**
 * Computes edition-accurate maximum languages known, dynamically incorporating
 * the character's Intelligence modifier for real-time updates during creation and level up.
 */
export function computeLanguageCap(params: LanguageCapParams): LanguageCapResult {
  const systemRaces = RACE_OPTIONS.filter((r) => r.system === params.system);
  const race =
    (params.raceId
      ? systemRaces.find((r) => r.id === params.raceId)
      : undefined) ??
    (params.raceName
      ? systemRaces.find((r) =>
          params.raceName!
            .toLowerCase()
            .includes(r.name.split(' ')[0].toLowerCase())
        )
      : undefined) ??
    systemRaces[0];

  const systemBgs = BACKGROUND_OPTIONS.filter((b) => b.system === params.system);
  const bg =
    (params.backgroundId
      ? systemBgs.find((b) => b.id === params.backgroundId)
      : undefined) ??
    (params.backgroundName
      ? systemBgs.find(
          (b) => b.name.toLowerCase() === params.backgroundName!.toLowerCase()
        )
      : undefined);

  const fixedLanguages = Array.from(
    new Set(
      (race?.languages ?? ['Common']).filter(
        (lang) => !LEGACY_LANGUAGE_PLACEHOLDERS.has(lang)
      )
    )
  );
  if (fixedLanguages.length === 0) fixedLanguages.push('Common');

  const intMod = getAbilityMod(params.intScore);
  const intBonusSlots = Math.max(0, intMod);
  const signedInt = intMod >= 0 ? `+${intMod}` : `${intMod}`;

  if (params.system === 'pf1e') {
    const totalMaxLanguages = fixedLanguages.length + intBonusSlots;
    return {
      fixedLanguages,
      racialBonusSlots: 0,
      backgroundBonusSlots: 0,
      intBonusSlots,
      selectableBonusSlots: intBonusSlots,
      totalMaxLanguages,
      intMod,
      formulaLabel: `PF1e: ${fixedLanguages.length} Racial + ${intBonusSlots} INT (${signedInt}) = ${totalMaxLanguages} max`,
    };
  }

  if (params.system === 'pf2e') {
    const totalMaxLanguages = fixedLanguages.length + intBonusSlots;
    return {
      fixedLanguages,
      racialBonusSlots: 0,
      backgroundBonusSlots: 0,
      intBonusSlots,
      selectableBonusSlots: intBonusSlots,
      totalMaxLanguages,
      intMod,
      formulaLabel: `PF2e: ${fixedLanguages.length} Ancestry + ${intBonusSlots} INT (${signedInt}) = ${totalMaxLanguages} max`,
    };
  }

  if (params.system === '5e-2024') {
    const racialBonusSlots =
      race?.extraLanguageChoices ?? Math.max(0, 3 - fixedLanguages.length);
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
      formulaLabel: `5.5e: ${baseTotal} Base (Common + 2 Std) + ${intBonusSlots} INT (${signedInt}) = ${totalMaxLanguages} max`,
    };
  }

function parseBackgroundLanguagesCount(val?: number | string): number {
  if (typeof val === 'number' && Number.isFinite(val)) return Math.max(0, val);
  if (typeof val !== 'string') return 0;
  const lower = val.toLowerCase();
  const digitMatch = lower.match(/\d+/);
  if (digitMatch) return Number(digitMatch[0]);
  if (lower.includes('three')) return 3;
  if (lower.includes('two')) return 2;
  if (lower.includes('one') || lower.includes('a language')) return 1;
  return 0;
}

  // D&D 5e (2014)
  const racialBonusSlots = race?.extraLanguageChoices ?? 0;
  const backgroundBonusSlots = parseBackgroundLanguagesCount(bg?.languagesGranted);
  const selectableBonusSlots =
    racialBonusSlots + backgroundBonusSlots + intBonusSlots;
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
    formulaLabel: `5e: ${parts.join(' + ')} = ${totalMaxLanguages} max`,
  };
}

/**
 * Enforces the language cap, always preserving automatic racial/ancestry languages
 * and trimming trailing optional languages if Intelligence drops.
 */
export function enforceLanguageCap(
  selectedLanguages: string[],
  fixedLanguages: string[],
  totalMaxLanguages: number
): string[] {
  const cap = Math.max(fixedLanguages.length, totalMaxLanguages);
  const result: string[] = [];
  for (const lang of fixedLanguages) {
    if (!LEGACY_LANGUAGE_PLACEHOLDERS.has(lang) && !result.includes(lang)) {
      result.push(lang);
    }
  }
  for (const lang of selectedLanguages) {
    if (LEGACY_LANGUAGE_PLACEHOLDERS.has(lang)) continue;
    if (result.includes(lang)) continue;
    if (result.length >= cap) break;
    result.push(lang);
  }
  return result;
}

export function createInitialBuilderDraft(
  system: GameSystem = '5e-2024'
): CharacterWizardDraft {
  const firstRace = RACE_OPTIONS.find((r) => r.system === system)!;
  const firstClass = CLASS_OPTIONS.find((c) => c.system === system)!;
  const firstBg = BACKGROUND_OPTIONS.find((b) => b.system === system);
  const firstSub = SUBCLASS_OPTIONS.find((s) => s.classId === firstClass.id);
  const goldCfg = STARTING_GOLD_BY_CLASS[firstClass.id];

  const baseAbilities: AbilityScores = {
    str: 15,
    dex: 14,
    con: 13,
    int: 12,
    wis: 10,
    cha: 8,
  };
  const bgPrimaryAbility = firstBg?.abilityOptions[0] ?? firstClass.keyAbility;
  const bgSecondaryAbility =
    firstBg?.abilityOptions[1] ??
    firstBg?.abilityOptions.find((a) => a !== firstClass.keyAbility) ??
    'con';
  const bgTertiaryAbility = firstBg?.abilityOptions[2] ?? 'wis';
  const initBonuses = computeEditionAbilityBonuses({
    system,
    raceId: firstRace.id,
    classId: firstClass.id,
    backgroundId: firstBg?.id ?? '',
    bgPrimaryAbility,
    bgSecondaryAbility,
    bgTertiaryAbility,
    bgAbilitySpread: '2-1',
    humanBonusAbility: firstClass.keyAbility,
  });
  const initInt = baseAbilities.int + initBonuses.int;
  const initSkillCap = computeLevel1SkillCap({
    system,
    classId: firstClass.id,
    raceId: firstRace.id,
    backgroundId: firstBg?.id ?? '',
    intScore: initInt,
    favoredClassBonus: 'hp',
    customOriginFeat: 'Alert',
  });
  const rawDefaultSkills = firstClass.classSkills
    .filter((s) => s.rank !== 'untrained')
    .map((s) => s.id);
  const initialSelectedSkills = enforceLevel1SkillCap(
    rawDefaultSkills,
    initSkillCap.lockedSkillIds,
    initSkillCap.maxClassSkillPicks
  );
  const initialExpertise = enforceExpertiseCap(
    firstClass.classSkills.filter((s) => s.rank === 'expert').map((s) => s.id),
    initialSelectedSkills,
    initSkillCap.maxExpertise
  );
  const initLangCap = computeLanguageCap({
    system,
    intScore: initInt,
    raceId: firstRace.id,
    backgroundId: firstBg?.id ?? '',
  });
  const initialLanguages = enforceLanguageCap(
    [...firstRace.languages],
    initLangCap.fixedLanguages,
    initLangCap.totalMaxLanguages
  );

  return {
    system,
    name: '',
    portraitUrl: PORTRAIT_BY_SYSTEM[system],
    age: '24',
    height: '5 ft 10 in',
    weight: '165 lbs',
    alignment: 'Neutral Good',
    backgroundId: firstBg?.id ?? '',
    deity: system === 'pf2e' ? 'Sarenrae' : system === 'pf1e' ? 'Iomedae' : '',
    homeland: system === 'pf1e' ? 'Varisia' : '',
    favoredClassBonus: 'hp',
    raceId: firstRace.id,
    classId: firstClass.id,
    subclassId: system === 'pf1e' ? '' : (firstSub?.id ?? ''),
    level: 1,
    abilityMethod: 'standard-array',
    baseAbilities,
    bgPrimaryAbility,
    bgSecondaryAbility,
    bgTertiaryAbility,
    bgAbilitySpread: '2-1',
    customOriginFeat: 'Alert',
    humanBonusAbility: firstClass.keyAbility,
    preferences: { ...DEFAULT_PREFERENCES },
    selectedSkillIds: initialSelectedSkills,
    expertiseSkillIds: initialExpertise,
    selectedLanguages: initialLanguages,
    equipmentMode: 'package',
    startingGoldBudget: goldCfg?.defaultGp ?? 125,
    purchasedItemIds: ['eq-explorers-pack'],
    equippedArmorId: undefined,
    equippedShield: false,
    selectedSpellNames: firstClass.startingSpells.map((s) => s.name),
    selectedFeats: [],
    selectedClassChoices: {},
    customHpByLevel: {},
  };
}

export function hydrateDraftFromCharacter(
  char: CharacterSheet
): CharacterWizardDraft {
  if (char.builderConfig) {
    const cfg = char.builderConfig;
    return {
      editingCharacterId: char.id,
      system: char.system,
      name: char.name,
      portraitUrl: char.portraitUrl,
      age: char.biographical?.age ?? '25',
      height: char.biographical?.height ?? '5 ft 10 in',
      weight: char.biographical?.weight ?? '165 lbs',
      alignment: char.biographical?.alignment ?? 'Neutral Good',
      backgroundId: cfg.backgroundId,
      deity: char.biographical?.deity ?? '',
      homeland: char.biographical?.homeland ?? '',
      favoredClassBonus: char.biographical?.favoredClassBonus ?? 'hp',
      raceId: cfg.raceId,
      classId: cfg.classId,
      subclassId: char.system === 'pf1e' ? '' : (cfg.subclassId ?? ''),
      level: char.level,
      abilityMethod: cfg.abilityMethod,
      baseAbilities: { ...cfg.baseAbilities },
      bgPrimaryAbility: cfg.bgPrimaryAbility,
      bgSecondaryAbility: cfg.bgSecondaryAbility,
      bgTertiaryAbility: cfg.bgTertiaryAbility,
      bgAbilitySpread: cfg.bgAbilitySpread ?? '2-1',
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
      customInventory:
        cfg.customInventory && cfg.customInventory.length > 0
          ? cfg.customInventory.map((i) => ({ ...i }))
          : ensureSheetInventory(char),
      customGoldPieces: char.goldPieces,
      selectedSpellNames: [...cfg.selectedSpellNames],
      selectedFeats: [...(cfg.selectedFeats ?? [])],
      selectedClassChoices: { ...(cfg.selectedClassChoices ?? {}) },
      customHpByLevel: { ...(cfg.customHpByLevel ?? {}) },
    };
  }

  // Heuristic hydration for pre-seeded characters without builderConfig
  const systemRaces = RACE_OPTIONS.filter((r) => r.system === char.system);
  const systemClasses = CLASS_OPTIONS.filter((c) => c.system === char.system);
  const systemBgs = BACKGROUND_OPTIONS.filter((b) => b.system === char.system);

  const matchedRace =
    systemRaces.find((r) =>
      char.ancestry.toLowerCase().includes(r.name.split(' ')[0].toLowerCase())
    ) ?? systemRaces[0];

  const matchedClass =
    systemClasses.find((c) =>
      char.className.toLowerCase().includes(c.name.split(' ')[0].toLowerCase())
    ) ?? systemClasses[0];

  const matchedSub =
    char.system === 'pf1e'
      ? undefined
      : (SUBCLASS_OPTIONS.find(
          (s) =>
            s.classId === matchedClass.id &&
            (char.className.toLowerCase().includes(s.name.split(' ')[0].toLowerCase()) ||
              (char.subclassName &&
                char.subclassName.toLowerCase().includes(s.name.toLowerCase())))
        ) ?? SUBCLASS_OPTIONS.find((s) => s.classId === matchedClass.id));

  const matchedBg =
    systemBgs.find((b) =>
      (char.biographical?.background ?? '').toLowerCase().includes(b.name.toLowerCase())
    ) ?? systemBgs[0];

  const tempDraft = {
    system: char.system,
    raceId: matchedRace.id,
    classId: matchedClass.id,
    backgroundId: matchedBg?.id ?? '',
    bgPrimaryAbility: matchedBg?.abilityOptions[0] ?? matchedClass.keyAbility,
    bgSecondaryAbility:
      matchedBg?.abilityOptions[1] ??
      matchedBg?.abilityOptions.find((a) => a !== matchedClass.keyAbility) ??
      'con',
    humanBonusAbility: matchedClass.keyAbility,
  };
  const bonuses = computeEditionAbilityBonuses(tempDraft);
  const baseAbilities: AbilityScores = {
    str: Math.max(3, char.abilities.str - bonuses.str),
    dex: Math.max(3, char.abilities.dex - bonuses.dex),
    con: Math.max(3, char.abilities.con - bonuses.con),
    int: Math.max(3, char.abilities.int - bonuses.int),
    wis: Math.max(3, char.abilities.wis - bonuses.wis),
    cha: Math.max(3, char.abilities.cha - bonuses.cha),
  };

  return {
    editingCharacterId: char.id,
    system: char.system,
    name: char.name,
    portraitUrl: char.portraitUrl,
    age: char.biographical?.age ?? '28',
    height: char.biographical?.height ?? '5 ft 10 in',
    weight: char.biographical?.weight ?? '165 lbs',
    alignment: char.biographical?.alignment ?? 'Neutral Good',
    backgroundId: matchedBg?.id ?? '',
    deity: char.biographical?.deity ?? '',
    homeland: char.biographical?.homeland ?? '',
    favoredClassBonus: char.biographical?.favoredClassBonus ?? 'hp',
    raceId: matchedRace.id,
    classId: matchedClass.id,
    subclassId: matchedSub?.id ?? '',
    level: char.level,
    abilityMethod: 'manual',
    baseAbilities,
    bgPrimaryAbility: tempDraft.bgPrimaryAbility,
    bgSecondaryAbility: tempDraft.bgSecondaryAbility,
    humanBonusAbility: tempDraft.humanBonusAbility,
    preferences: { ...DEFAULT_PREFERENCES },
    selectedSkillIds: char.skills
      .filter((s) => s.rank !== 'untrained')
      .map((s) => s.id),
    expertiseSkillIds: char.skills
      .filter((s) => s.rank === 'expert')
      .map((s) => s.id),
    selectedLanguages: char.languages?.length
      ? [...char.languages]
      : [...matchedRace.languages],
    equipmentMode: 'package',
    startingGoldBudget: STARTING_GOLD_BY_CLASS[matchedClass.id]?.defaultGp ?? 125,
    purchasedItemIds: ['eq-explorers-pack'],
    equippedArmorId: undefined,
    equippedShield: char.armor.shieldBonus > 0,
    customInventory: ensureSheetInventory(char),
    customGoldPieces: char.goldPieces ?? 15,
    selectedSpellNames: char.spells.map((s) => s.name),
    selectedFeats: char.feats ? [...char.feats] : [],
    selectedClassChoices: {},
    customHpByLevel: {},
  };
}

export interface BuildCharacterOptions {
  homebrewSpells?: SpellEntry[];
  previousSheet?: CharacterSheet;
}

export function buildCharacterFromWizard(
  draft: CharacterWizardDraft,
  options?: BuildCharacterOptions
): CharacterSheet {
  const raceCandidate = RACE_BY_ID.get(draft.raceId);
  const race =
    (raceCandidate && raceCandidate.system === draft.system ? raceCandidate : undefined) ??
    RACE_OPTIONS.find((r) => r.system === draft.system)!;
  const clsCandidate = CLASS_BY_ID.get(draft.classId);
  const cls =
    (clsCandidate && clsCandidate.system === draft.system ? clsCandidate : undefined) ??
    CLASS_OPTIONS.find((c) => c.system === draft.system)!;
  const bgCandidate = BACKGROUND_BY_ID.get(draft.backgroundId);
  const bg = bgCandidate && bgCandidate.system === draft.system ? bgCandidate : undefined;
  const subCandidate = draft.subclassId ? SUBCLASS_BY_ID.get(draft.subclassId) : undefined;
  const subclass =
    draft.system === 'pf1e'
      ? undefined
      : subCandidate && subCandidate.classId === cls.id
        ? subCandidate
        : undefined;
  const prefs: CharacterBuilderPreferences = {
    ...DEFAULT_PREFERENCES,
    ...(draft.preferences ?? {}),
  };

  const level = Math.max(1, Math.min(20, Math.floor(draft.level || 1)));
  const bonuses = computeEditionAbilityBonuses(draft);
  const finalAbilities: AbilityScores = {
    str: draft.baseAbilities.str + bonuses.str,
    dex: draft.baseAbilities.dex + bonuses.dex,
    con: draft.baseAbilities.con + bonuses.con,
    int: draft.baseAbilities.int + bonuses.int,
    wis: draft.baseAbilities.wis + bonuses.wis,
    cha: draft.baseAbilities.cha + bonuses.cha,
  };

  // Resolve level-gated class feature choices & standalone feats
  const gatedClass = getLevelGatedClassFeatures({ cls, subclass, level });
  const featAlloc = computeFeatAllocation({
    system: draft.system,
    race,
    cls,
    level,
  });

  const resolvedFeatOptions: typeof ALL_FEAT_OPTIONS = [];
  const classChoiceFeatures: { name: string; source: string; summary: string }[] = [];

  const applyBuilderAbilityIncrease = (
    ak: AbilityKey,
    delta: number,
    maxCap = 20
  ) => {
    const curr = finalAbilities[ak];
    if (draft.system === 'pf1e' || draft.system === 'pf2e') {
      finalAbilities[ak] = Math.min(36, curr + delta);
    } else {
      const cap = Math.max(maxCap, curr);
      finalAbilities[ak] = Math.min(cap, curr + delta);
    }
  };

  for (const choice of gatedClass.unlockedChoices) {
    const val = draft.selectedClassChoices?.[choice.key];
    if (!val) continue;
    if (choice.kind === 'asi-feat') {
      if (val === 'ASI:+2-primary') {
        const gain = draft.system === 'pf1e' ? 1 : 2;
        applyBuilderAbilityIncrease(cls.keyAbility, gain);
        classChoiceFeatures.push({
          name: `Ability Score Improvement (Lvl ${choice.unlockLevel})`,
          source: `${cls.name} · Lvl ${choice.unlockLevel}`,
          summary: `+${gain} ${cls.keyAbility.toUpperCase()}.`,
        });
      } else if (val === 'ASI:+1-con-primary') {
        applyBuilderAbilityIncrease(cls.keyAbility, 1);
        if (draft.system !== 'pf1e') {
          applyBuilderAbilityIncrease('con', 1);
        }
        classChoiceFeatures.push({
          name: `Ability Score Improvement (Lvl ${choice.unlockLevel})`,
          source: `${cls.name} · Lvl ${choice.unlockLevel}`,
          summary:
            draft.system === 'pf1e'
              ? `+1 ${cls.keyAbility.toUpperCase()}.`
              : `+1 ${cls.keyAbility.toUpperCase()}, +1 CON.`,
        });
      } else if (val.startsWith('FEAT:')) {
        const featId = val.slice(5);
        const fOpt = ALL_FEAT_OPTIONS.find((f) => f.id === featId);
        if (fOpt) {
          resolvedFeatOptions.push(fOpt);
          if (fOpt.abilityBonus) {
            const featCap =
              fOpt.name.toLowerCase().includes('epic boon') ||
              fOpt.category.toLowerCase().includes('epic boon')
                ? 30
                : 20;
            for (const [k, v] of Object.entries(fOpt.abilityBonus)) {
              const ak = k as AbilityKey;
              applyBuilderAbilityIncrease(ak, v ?? 0, featCap);
            }
          }
        }
      }
    } else if (choice.kind === 'fighting-style') {
      const opt = choice.options.find((o) => o.value === val);
      classChoiceFeatures.push({
        name: `Fighting Style: ${val}`,
        source: `${cls.name} · Lvl ${choice.unlockLevel}`,
        summary: opt?.summary ?? val,
      });
    } else if (choice.kind === 'weapon-mastery') {
      const opt = choice.options.find((o) => o.value === val);
      classChoiceFeatures.push({
        name: `Weapon Mastery: ${val}`,
        source: `${cls.name} · Lvl ${choice.unlockLevel}`,
        summary: opt?.summary ?? val,
      });
    }
  }

  // Standalone feats (clamped to allowed slot count)
  const allowedStandaloneCount = featAlloc.standaloneSlots.length;
  const standaloneSelectedIds = (draft.selectedFeats ?? [])
    .filter(Boolean)
    .slice(0, allowedStandaloneCount);
  for (const featIdOrName of standaloneSelectedIds) {
    const fOpt = ALL_FEAT_OPTIONS.find(
      (f) => f.id === featIdOrName || f.name === featIdOrName
    );
    if (fOpt) {
      resolvedFeatOptions.push(fOpt);
      if (fOpt.abilityBonus) {
        const featCap =
          fOpt.name.toLowerCase().includes('epic boon') ||
          fOpt.category.toLowerCase().includes('epic boon')
            ? 30
            : 20;
        for (const [k, v] of Object.entries(fOpt.abilityBonus)) {
          const ak = k as AbilityKey;
          applyBuilderAbilityIncrease(ak, v ?? 0, featCap);
        }
      }
    }
  }

  // 5e (2014) Barbarian Level 20 Primal Champion (+4 STR, +4 CON, max 24)
  if (draft.system === '5e-2014' && cls.id === '5e14-barbarian' && level >= 20) {
    finalAbilities.str = Math.min(24, finalAbilities.str + 4);
    finalAbilities.con = Math.min(24, finalAbilities.con + 4);
  }
  // 5.5e (2024) Barbarian Level 20 Primal Champion (+4 STR, +4 CON, max 25)
  if (draft.system === '5e-2024' && cls.id === '5e24-barbarian' && level >= 20) {
    finalAbilities.str = Math.min(25, finalAbilities.str + 4);
    finalAbilities.con = Math.min(25, finalAbilities.con + 4);
  }
  // 5.5e (2024) Monk Level 20 Body and Mind (+4 DEX, +4 WIS, max 25)
  if (draft.system === '5e-2024' && cls.id === '5e24-monk' && level >= 20) {
    finalAbilities.dex = Math.min(25, finalAbilities.dex + 4);
    finalAbilities.wis = Math.min(25, finalAbilities.wis + 4);
  }

  const conMod = getAbilityMod(finalAbilities.con);
  const avgPerLvl = Math.floor(cls.hitDie / 2) + 1;

  const effectiveOriginFeat =
    bg?.originFeat === 'Choose Any Origin Feat'
      ? draft.customOriginFeat || 'Alert'
      : bg?.originFeat;

  const featHpPerLevel = resolvedFeatOptions.reduce(
    (sum, f) => sum + (f.hpPerLevelBonus ?? 0),
    0
  );

  // Hit Points auto-population by edition & HP preference (fixed vs rolled)
  let maxHp: number;
  if (draft.system === 'pf2e') {
    // Official PF2e Remaster: Fixed Ancestry HP + (Class HP + CON mod) per level (never rolled)
    const perLevelHp = Math.max(1, cls.hitDie + conMod);
    maxHp = (race.ancestryHp ?? 8) + perLevelHp * level + featHpPerLevel * level;
  } else {
    const lvl1Hp = Math.max(1, cls.hitDie + conMod);
    let higherHp = 0;
    for (let lvl = 2; lvl <= level; lvl++) {
      const dieVal =
        prefs.hpMode === 'rolled' && draft.customHpByLevel?.[lvl]
          ? draft.customHpByLevel[lvl]
          : avgPerLvl;
      higherHp += Math.max(1, dieVal + conMod);
    }
    const raceHpPerLevel =
      race.hpBonusPerLevel ??
      (race.id === '5e14-hill-dwarf' || race.id === '5e24-dwarf' ? 1 : 0);
    const dwarfBonus = raceHpPerLevel * level;
    const draconicBonus =
      (draft.system === '5e-2014' || draft.system === '5e-2024') &&
      subclass &&
      level >= subclass.unlockLevel &&
      subclass.id.toLowerCase().includes('draconic')
        ? level
        : 0;
    const toughBonus = effectiveOriginFeat === 'Tough' ? level * 2 : 0;
    const fcbHp =
      draft.system === 'pf1e' && draft.favoredClassBonus === 'hp' ? level : 0;
    maxHp =
      lvl1Hp +
      higherHp +
      dwarfBonus +
      draconicBonus +
      toughBonus +
      featHpPerLevel * level +
      fcbHp;
  }

  // Saves auto-population
  let saves: SaveEntry[];
  if (draft.system === 'pf1e') {
    const goodBase = 2 + Math.floor(level / 2);
    const poorBase = Math.floor(level / 3);
    const good = cls.goodSavesPf1 ?? ['fort'];
    saves = [
      {
        id: 'fort',
        name: 'Fortitude',
        ability: 'con',
        rank: good.includes('fort') ? 'trained' : 'untrained',
        baseSave: good.includes('fort') ? goodBase : poorBase,
      },
      {
        id: 'ref',
        name: 'Reflex',
        ability: 'dex',
        rank: good.includes('ref') ? 'trained' : 'untrained',
        baseSave: good.includes('ref') ? goodBase : poorBase,
      },
      {
        id: 'will',
        name: 'Will',
        ability: 'wis',
        rank: good.includes('will') ? 'trained' : 'untrained',
        baseSave: good.includes('will') ? goodBase : poorBase,
      },
    ];
  } else if (draft.system === 'pf2e') {
    saves = [
      {
        id: 'fort',
        name: 'Fortitude',
        ability: 'con',
        rank: cls.saveProficiencies.fort ?? 'trained',
      },
      {
        id: 'ref',
        name: 'Reflex',
        ability: 'dex',
        rank: cls.saveProficiencies.ref ?? 'trained',
      },
      {
        id: 'will',
        name: 'Will',
        ability: 'wis',
        rank: cls.saveProficiencies.will ?? 'trained',
      },
    ];
  } else {
    const labels: [AbilityKey, string][] = [
      ['str', 'Strength'],
      ['dex', 'Dexterity'],
      ['con', 'Constitution'],
      ['int', 'Intelligence'],
      ['wis', 'Wisdom'],
      ['cha', 'Charisma'],
    ];
    const hasAllSixSaves =
      (draft.system === '5e-2014' && cls.id === '5e14-monk' && level >= 14) ||
      (draft.system === '5e-2024' && cls.id === '5e24-monk' && level >= 14);
    const hasSlipperyMind2014 =
      draft.system === '5e-2014' && cls.id === '5e14-rogue' && level >= 15;
    const hasSlipperyMind2024 =
      draft.system === '5e-2024' && cls.id === '5e24-rogue' && level >= 15;
    const hasResilientCon = resolvedFeatOptions.some((f) => f.id === 'feat-resilient-con');
    const hasResilientWis = resolvedFeatOptions.some((f) => f.id === 'feat-resilient-wis');
    saves = labels.map(([k, name]) => {
      let rank = cls.saveProficiencies[k] ?? 'untrained';
      if (hasAllSixSaves) rank = 'trained';
      if (k === 'wis' && (hasSlipperyMind2014 || hasSlipperyMind2024 || hasResilientWis)) {
        rank = 'trained';
      }
      if (k === 'cha' && hasSlipperyMind2024) rank = 'trained';
      if (k === 'con' && hasResilientCon) rank = 'trained';
      return {
        id: k,
        name,
        ability: k,
        rank,
      };
    });
  }

  // Skills auto-population (enforces edition/class Level-1 skill cap + Expertise cap)
  const skillCap = computeLevel1SkillCap({
    system: draft.system,
    classId: cls.id,
    raceId: race.id,
    backgroundId: bg?.id ?? '',
    intScore: finalAbilities.int,
    favoredClassBonus: draft.favoredClassBonus,
    customOriginFeat: draft.customOriginFeat,
  });
  const bgTrained = new Set(skillCap.backgroundSkillIds);
  const hasExplicitSkills = Array.isArray(draft.selectedSkillIds);
  const rawRequestedSkills = hasExplicitSkills
    ? draft.selectedSkillIds!
    : cls.classSkills.filter((s) => s.rank !== 'untrained').map((s) => s.id);
  const enforcedSkillIds = enforceLevel1SkillCap(
    rawRequestedSkills,
    skillCap.lockedSkillIds,
    skillCap.maxClassSkillPicks
  );
  const pickedSkills = new Set(enforcedSkillIds);

  const rawRequestedExpertise = hasExplicitSkills
    ? draft.expertiseSkillIds ?? []
    : cls.classSkills.filter((s) => s.rank === 'expert').map((s) => s.id);
  const enforcedExpertiseIds = enforceExpertiseCap(
    rawRequestedExpertise,
    enforcedSkillIds,
    skillCap.maxExpertise
  );
  const pickedExpertise = new Set(enforcedExpertiseIds);

  const skills: SkillEntry[] = cls.classSkills.map((sk) => {
    const isPicked = pickedSkills.has(sk.id) || bgTrained.has(sk.id);
    const isAutoExpertPf2e =
      draft.system === 'pf2e' &&
      skillCap.autoClassSkillIds.includes(sk.id) &&
      sk.rank === 'expert';
    const isExpert = isAutoExpertPf2e || pickedExpertise.has(sk.id);

    if (draft.system === 'pf1e') {
      return {
        id: sk.id,
        name: sk.name,
        ability: sk.ability,
        rank: isPicked ? 'trained' : 'untrained',
        isClassSkill: true,
        pf1Ranks: isPicked ? level : 0,
      };
    }
    return {
      id: sk.id,
      name: sk.name,
      ability: sk.ability,
      rank: isExpert ? 'expert' : isPicked ? 'trained' : 'untrained',
    };
  });

  // Ensure full edition official skill list is represented (keeping classSkills first)
  const editionSkills = getEditionSkillCatalog(draft.system);
  for (const edSk of editionSkills) {
    if (!skills.some((s) => s.id === edSk.id)) {
      const isPicked = pickedSkills.has(edSk.id) || bgTrained.has(edSk.id);
      const isExpert = pickedExpertise.has(edSk.id);
      skills.push({
        id: edSk.id,
        name: edSk.name,
        ability: edSk.ability,
        rank: isExpert ? 'expert' : isPicked ? 'trained' : 'untrained',
        pf1Ranks: draft.system === 'pf1e' ? (isPicked ? level : 0) : undefined,
        isClassSkill: draft.system === 'pf1e' ? false : undefined,
      });
    }
  }

  // Ensure any remaining background/explicit skill is included
  const extraSkillIds = new Set([...bgTrained, ...enforcedSkillIds]);
  for (const extraId of extraSkillIds) {
    if (!skills.some((s) => s.id === extraId)) {
      const niceName = extraId
        .split('-')
        .map((w) => w[0].toUpperCase() + w.slice(1))
        .join(' ');
      skills.push({
        id: extraId,
        name: niceName,
        ability: 'int',
        rank: pickedExpertise.has(extraId) ? 'expert' : 'trained',
        pf1Ranks: draft.system === 'pf1e' ? level : undefined,
        isClassSkill: draft.system === 'pf1e' ? false : undefined,
      });
    }
  }

  skills.sort((a, b) => a.name.localeCompare(b.name));

  // BAB for PF1e
  let bab: number | undefined;
  if (draft.system === 'pf1e') {
    bab =
      cls.babProgression === 'full'
        ? level
        : cls.babProgression === '3/4'
          ? Math.floor(level * 0.75)
          : Math.floor(level * 0.5);
  }

  // Spell slots scaling (authoritative shared edition tables for L1–20 across all 4 systems)
  const activeSubclassNameForSlots =
    draft.system !== 'pf1e' && subclass && level >= subclass.unlockLevel
      ? subclass.name
      : undefined;
  const spellSlots: SpellSlotState[] = computeEditionSpellSlots(draft.system, [
    {
      classId: cls.id,
      className: cls.name,
      subclassId: activeSubclassNameForSlots ? subclass?.id : undefined,
      subclassName: activeSubclassNameForSlots,
      level,
      hitDie: cls.hitDie,
      isPrimary: true,
    },
  ]);

  // Equipment & Gold synthesis (Editable Creation Inventory, Package, or Starting Gold Shop)
  const equipmentMode = draft.equipmentMode ?? 'package';
  const defaultGold = STARTING_GOLD_BY_CLASS[cls.id]?.defaultGp ?? 125;
  let goldPieces =
    typeof draft.customGoldPieces === 'number'
      ? Math.max(0, Math.round(draft.customGoldPieces))
      : options?.previousSheet?.goldPieces ?? 15;
  const keepPreSeededGear =
    equipmentMode === 'package' &&
    !draft.customInventory &&
    Boolean(options?.previousSheet) &&
    !options?.previousSheet?.builderConfig &&
    options!.previousSheet!.className.toLowerCase().includes(cls.name.toLowerCase());

  let armor = keepPreSeededGear
    ? { ...options!.previousSheet!.armor }
    : {
        baseAc: cls.armorSetup.baseAc,
        maxDex: cls.armorSetup.maxDex,
        shieldBonus: cls.armorSetup.shieldBonus,
        shieldRaised: false,
        itemBonus: cls.armorSetup.itemBonus,
        armorProficiency: cls.armorSetup.armorProficiency,
        category: cls.armorSetup.category,
      };
  let armorLabel = cls.armorSetup.label;
  let weapons: WeaponEntry[] = keepPreSeededGear
    ? options!.previousSheet!.weapons.map((w) => ({ ...w }))
    : cls.startingWeapons.map((w) => ({ ...w }));
  let inventory: CharacterInventoryItem[] = [];

  if (Array.isArray(draft.customInventory)) {
    const derived = deriveCombatLoadoutFromInventory({
      inventory: draft.customInventory,
      system: draft.system,
      defaultArmorProficiency: cls.armorSetup.armorProficiency,
      defaultWeaponProficiency:
        cls.startingWeapons[0]?.proficiencyRank ?? 'trained',
      previousShieldRaised: options?.previousSheet?.armor.shieldRaised ?? false,
    });
    armor = derived.armor;
    armorLabel = derived.armorLabel;
    weapons = derived.weapons;
    inventory = draft.customInventory.map((item) => ({ ...item }));
    if (equipmentMode === 'gold' && typeof draft.customGoldPieces !== 'number') {
      const budget = draft.startingGoldBudget ?? defaultGold;
      const totalCost = inventory.reduce(
        (sum, item) => sum + item.costGp * Math.max(1, item.quantity),
        0
      );
      goldPieces = Math.max(0, budget - totalCost);
    }
  } else if (equipmentMode === 'gold') {
    const budget = draft.startingGoldBudget ?? defaultGold;
    const purchasedIds = draft.purchasedItemIds ?? [];
    const purchasedCatalogItems = purchasedIds
      .map((pid) => EQUIPMENT_BY_ID.get(pid))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const totalCost = purchasedCatalogItems.reduce((sum, item) => sum + item.costGp, 0);
    goldPieces = Math.max(0, budget - totalCost);

    const chosenArmorItem =
      purchasedCatalogItems.find(
        (item) => item.category === 'armor' && item.id === draft.equippedArmorId
      ) ?? purchasedCatalogItems.find((item) => item.category === 'armor');
    const chosenShieldItem = purchasedCatalogItems.find(
      (item) => item.category === 'shield'
    );
    const shieldEquipped =
      chosenShieldItem && draft.equippedShield !== false
        ? chosenShieldItem.shieldBonus ?? 2
        : 0;

    if (chosenArmorItem?.armorStats) {
      armor = {
        baseAc: draft.system === 'pf2e' ? 10 : chosenArmorItem.armorStats.baseAc,
        maxDex: chosenArmorItem.armorStats.maxDex,
        shieldBonus: shieldEquipped,
        shieldRaised: false,
        itemBonus:
          draft.system === 'pf2e'
            ? chosenArmorItem.armorStats.itemBonus
            : 0,
        armorProficiency: cls.armorSetup.armorProficiency,
        category: chosenArmorItem.armorStats.armorCategory,
      };
      armorLabel = `${chosenArmorItem.name}${shieldEquipped ? ' + Shield' : ''}`;
    } else {
      armor = {
        baseAc: 10,
        maxDex: draft.system === 'pf2e' ? 5 : null,
        shieldBonus: shieldEquipped,
        shieldRaised: false,
        itemBonus: 0,
        armorProficiency: cls.armorSetup.armorProficiency,
        category: 'unarmored',
      };
      armorLabel = shieldEquipped ? 'Unarmored + Shield' : 'Unarmored';
    }

    const purchasedWeapons = purchasedCatalogItems.filter(
      (item) => item.category === 'weapon' && item.weaponTemplate
    );
    weapons =
      purchasedWeapons.length > 0
        ? purchasedWeapons.map((item, idx) => ({
            id: `w-shop-${item.id}-${idx}`,
            ...item.weaponTemplate!,
            mastery:
              draft.system === '5e-2024' ? item.weaponTemplate!.mastery : undefined,
            critRange:
              draft.system === 'pf1e' ? item.weaponTemplate!.critRange : undefined,
            critMult:
              draft.system === 'pf1e' ? item.weaponTemplate!.critMult : undefined,
            isAgile:
              draft.system === 'pf2e' ? item.weaponTemplate!.isAgile : undefined,
            proficiencyRank: cls.startingWeapons[0]?.proficiencyRank ?? 'trained',
          }))
        : [
            {
              id: 'w-unarmed',
              name: 'Unarmed Strike',
              ability: 'str',
              damageDice: '1d4',
              damageType: 'bludgeoning',
              proficiencyRank: 'trained',
            },
          ];

    inventory = purchasedCatalogItems.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      costGp: item.costGp,
      quantity: 1,
      weightLb: item.weightLb ?? 1,
      equipped:
        item.id === chosenArmorItem?.id ||
        (item.id === chosenShieldItem?.id && shieldEquipped > 0) ||
        item.category === 'weapon',
      summary: item.summary,
      source: 'catalog',
      armorStats: item.armorStats ? { ...item.armorStats } : undefined,
      shieldBonus: item.shieldBonus,
      weaponStats: item.weaponTemplate
        ? {
            ability: item.weaponTemplate.ability,
            damageDice: item.weaponTemplate.damageDice,
            damageType: item.weaponTemplate.damageType,
            magicBonus: item.weaponTemplate.magicBonus,
            isFinesse: item.weaponTemplate.isFinesse,
            isAgile: item.weaponTemplate.isAgile,
            isRanged: item.weaponTemplate.isRanged,
            mastery: item.weaponTemplate.mastery,
            critRange: item.weaponTemplate.critRange,
            critMult: item.weaponTemplate.critMult,
          }
        : undefined,
    }));
  } else if (keepPreSeededGear && options?.previousSheet) {
    inventory = ensureSheetInventory(options.previousSheet);
  } else {
    inventory = buildStartingPackageInventory(cls);
  }

  // Spells synthesis (explicit selectedSpellNames + homebrewSpells when allowed, or class defaults when caster is unlocked)
  const canCastAtLevel = isCharacterSpellcaster({
    cls,
    subclass,
    level,
    resolvedOriginFeat: effectiveOriginFeat,
  });
  let spells: SpellEntry[] = [];
  if (Array.isArray(draft.selectedSpellNames)) {
    const availablePool: Omit<SpellEntry, 'id'>[] = [
      ...(options?.previousSheet?.spells ?? []),
      ...cls.startingSpells,
      ...SPELL_CATALOG.filter((s) => s.system === draft.system),
      ...(prefs.allowHomebrew
        ? (options?.homebrewSpells ?? []).filter((s) => s.system === draft.system)
        : []),
    ];
    const seen = new Set<string>();
    draft.selectedSpellNames.forEach((spName, idx) => {
      if (seen.has(spName)) return;
      const match = availablePool.find((s) => s.name === spName);
      if (match) {
        seen.add(spName);
        spells.push({
          ...match,
          id: `sp-init-${Date.now()}-${idx}`,
        });
      }
    });
  } else if (canCastAtLevel) {
    spells = cls.startingSpells.map((s, idx) => ({
      ...s,
      id: `sp-init-${Date.now()}-${idx}`,
    }));
  }

  // Features (Level-gated Class + Subclass if unlocked + Class Choices + Feats + Race + Background)
  const features = [
    ...gatedClass.unlockedFeatures.map((f) => ({
      name: f.name,
      source: f.source,
      summary: f.summary,
    })),
    ...classChoiceFeatures,
    ...resolvedFeatOptions.map((f) => ({
      name: f.name,
      source: `Feat · ${f.sourceBook ?? 'Core'}`,
      summary: f.summary,
    })),
    ...race.traits.map((t) => ({
      name: t.name,
      source: race.name,
      summary: t.summary,
    })),
  ];

  const sheetFeatNames = Array.from(
    new Set([
      ...(effectiveOriginFeat ? [effectiveOriginFeat] : []),
      ...resolvedFeatOptions.map((f) => f.name),
    ])
  );

  if (bg) {
    const bgExtras: string[] = [];
    if (bg.toolProficiencies?.length) {
      bgExtras.push(`Tools: ${bg.toolProficiencies.join(', ')}`);
    }
    if (bg.featureName) {
      bgExtras.push(`Feature: ${bg.featureName}`);
    }
    features.push({
      name: effectiveOriginFeat
        ? `${bg.name} (${effectiveOriginFeat})`
        : bg.name,
      source: `Background · ${bg.sourceCode}`,
      summary: bgExtras.length
        ? `${bg.summary} ${bgExtras.join(' · ')}.`
        : bg.summary,
    });
  }

  const langCap = computeLanguageCap({
    system: draft.system,
    intScore: finalAbilities.int,
    raceId: race.id,
    backgroundId: bg?.id ?? '',
  });
  const languages = enforceLanguageCap(
    draft.selectedLanguages?.length ? draft.selectedLanguages : race.languages,
    langCap.fixedLanguages,
    langCap.totalMaxLanguages
  );

  const bioParts = [
    draft.age ? `Age ${draft.age}` : '',
    draft.height ? `Height ${draft.height}` : '',
    draft.weight ? `Weight ${draft.weight}` : '',
    draft.alignment || '',
    draft.deity ? `Deity: ${draft.deity}` : '',
    draft.homeland ? `Homeland: ${draft.homeland}` : '',
  ].filter(Boolean);

  // Preserve current HP delta when editing / leveling up an existing character
  let currentHp = maxHp;
  if (options?.previousSheet) {
    const deltaMax = maxHp - options.previousSheet.hp.max;
    currentHp = Math.max(
      0,
      Math.min(maxHp, options.previousSheet.hp.current + deltaMax)
    );
  }

  const builderConfig: CharacterBuilderConfig = {
    preferences: prefs,
    raceId: race.id,
    classId: cls.id,
    subclassId: subclass?.id,
    backgroundId: bg?.id ?? '',
    abilityMethod: draft.abilityMethod,
    baseAbilities: { ...draft.baseAbilities },
    bgPrimaryAbility: draft.bgPrimaryAbility,
    bgSecondaryAbility: draft.bgSecondaryAbility,
    bgTertiaryAbility: draft.bgTertiaryAbility,
    bgAbilitySpread: draft.bgAbilitySpread ?? '2-1',
    customOriginFeat: draft.customOriginFeat,
    humanBonusAbility: draft.humanBonusAbility,
    selectedSkillIds: skills
      .filter((s) => s.rank !== 'untrained')
      .map((s) => s.id),
    expertiseSkillIds: skills
      .filter((s) => s.rank === 'expert')
      .map((s) => s.id),
    selectedLanguages: languages,
    equipmentMode,
    startingGoldBudget: draft.startingGoldBudget ?? defaultGold,
    purchasedItemIds: draft.purchasedItemIds ?? [],
    equippedArmorId: draft.equippedArmorId,
    equippedShield: draft.equippedShield,
    customInventory: inventory.map((i) => ({ ...i })),
    selectedSpellNames: spells.map((s) => s.name),
    selectedFeats: standaloneSelectedIds,
    selectedClassChoices: draft.selectedClassChoices
      ? { ...draft.selectedClassChoices }
      : {},
    customHpByLevel: draft.customHpByLevel,
  };

  const activeSubclassName =
    draft.system !== 'pf1e' && subclass && level >= subclass.unlockLevel
      ? subclass.name
      : undefined;

  let finalArmor = armor;
  let finalWeapons = weapons;
  let finalSaves = saves;
  let finalSkills = skills;
  let finalCastingProficiency = cls.castingProficiency;

  if (draft.system === 'pf2e') {
    const synced = syncPf2eProficienciesForLevel(
      {
        armor: finalArmor,
        weapons: finalWeapons,
        saves: finalSaves,
        skills: finalSkills,
        castingProficiency: finalCastingProficiency,
      },
      cls.id,
      level
    );
    finalArmor = synced.armor;
    finalWeapons = synced.weapons;
    finalSaves = synced.saves;
    finalSkills = synced.skills;
    finalCastingProficiency = synced.castingProficiency;
  }

  return {
    id:
      draft.editingCharacterId ||
      `char-${Date.now()}-${cryptoIdSuffix(6)}`,
    name: draft.name.trim(),
    system: draft.system,
    ancestry: race.name,
    className: activeSubclassName ? `${cls.name} (${activeSubclassName})` : cls.name,
    subclassName: activeSubclassName,
    classLevels: [
      {
        classId: cls.id,
        className: cls.name,
        subclassId: activeSubclassName ? subclass?.id : undefined,
        subclassName: activeSubclassName,
        level,
        hitDie: cls.hitDie,
        isPrimary: true,
      },
    ],
    feats: sheetFeatNames.length > 0 ? sheetFeatNames : undefined,
    level,
    portraitUrl: draft.portraitUrl || PORTRAIT_BY_SYSTEM[draft.system],
    abilities: finalAbilities,
    hp: {
      current: currentHp,
      max: maxHp,
      temp: options?.previousSheet?.hp.temp ?? 0,
    },
    armor: finalArmor,
    speed: race.speed,
    bab,
    castingAbility: cls.castingAbility ?? cls.keyAbility,
    castingProficiency: finalCastingProficiency,
    spellSlots:
      options?.previousSheet &&
      options.previousSheet.spellSlots.length === spellSlots.length
        ? spellSlots.map((slot, idx) => ({
            ...slot,
            used: Math.min(slot.max, options.previousSheet!.spellSlots[idx]?.used ?? 0),
          }))
        : spellSlots,
    focusPoints: cls.focusPointsMax
      ? { current: cls.focusPointsMax, max: cls.focusPointsMax }
      : undefined,
    heroPoints: options?.previousSheet?.heroPoints ?? 1,
    conditions: options?.previousSheet?.conditions ?? [],
    saves: finalSaves,
    skills: finalSkills,
    weapons: finalWeapons,
    spells,
    features,
    notes: `${armorLabel}${bioParts.length ? ` · ${bioParts.join(' · ')}` : ''}`,
    languages,
    goldPieces,
    inventory,
    builderConfig,
    biographical: {
      age: draft.age.trim() || undefined,
      height: draft.height.trim() || undefined,
      weight: draft.weight.trim() || undefined,
      alignment: draft.alignment.trim() || undefined,
      background: bg?.name,
      originFeat: effectiveOriginFeat,
      deity: draft.deity.trim() || undefined,
      homeland: draft.homeland.trim() || undefined,
      size: race.size,
      favoredClassBonus: draft.system === 'pf1e' ? draft.favoredClassBonus : undefined,
    },
  };
}

/**
 * Synchronizes a PF2e character's Armor, Weapon, Save, Perception, and Spellcasting TEML ranks
 * to at least their official class schedule at `level` (never downgrading manual/feat upgrades).
 */
export function syncPf2eProficienciesForLevel(
  parts: {
    armor: CharacterSheet['armor'];
    weapons: WeaponEntry[];
    saves: SaveEntry[];
    skills: SkillEntry[];
    castingProficiency: CharacterSheet['castingProficiency'];
  },
  primaryClassId: string,
  level: number
): {
  armor: CharacterSheet['armor'];
  weapons: WeaponEntry[];
  saves: SaveEntry[];
  skills: SkillEntry[];
  castingProficiency: CharacterSheet['castingProficiency'];
} {
  const profile = getPf2eProgressionProfile(primaryClassId);
  const targetArmor = resolvePf2eRankAtLevel(profile.armor, level, 'trained');
  const targetWeapon = resolvePf2eRankAtLevel(profile.weapon, level, 'trained');
  const targetFort = resolvePf2eRankAtLevel(profile.saves.fort, level, 'trained');
  const targetRef = resolvePf2eRankAtLevel(profile.saves.ref, level, 'trained');
  const targetWill = resolvePf2eRankAtLevel(profile.saves.will, level, 'trained');
  const targetPerc = resolvePf2eRankAtLevel(profile.perception, level, 'trained');
  const targetCast = resolvePf2eRankAtLevel(profile.casting, level, 'untrained');

  const armor = {
    ...parts.armor,
    armorProficiency: maxProficiencyRank(parts.armor.armorProficiency, targetArmor),
  };

  const weapons = parts.weapons.map((w) => ({
    ...w,
    proficiencyRank: maxProficiencyRank(w.proficiencyRank, targetWeapon),
  }));

  const saves = parts.saves.map((sv) => {
    if (sv.id === 'fort') return { ...sv, rank: maxProficiencyRank(sv.rank, targetFort) };
    if (sv.id === 'ref') return { ...sv, rank: maxProficiencyRank(sv.rank, targetRef) };
    if (sv.id === 'will') return { ...sv, rank: maxProficiencyRank(sv.rank, targetWill) };
    return sv;
  });

  const skills = parts.skills.map((sk) =>
    sk.id === 'perception'
      ? { ...sk, rank: maxProficiencyRank(sk.rank, targetPerc) }
      : sk
  );

  const castingProficiency =
    profile.spellcastingMode !== 'none'
      ? maxProficiencyRank(parts.castingProficiency, targetCast)
      : parts.castingProficiency;

  return { armor, weapons, saves, skills, castingProficiency };
}
