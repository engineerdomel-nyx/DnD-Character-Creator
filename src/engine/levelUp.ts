import {
  CLASS_BY_ID,
  CLASS_OPTIONS,
  SPELL_CATALOG,
  SUBCLASS_BY_ID,
  SUBCLASS_OPTIONS,
  type ClassOption,
} from '../data/characterBuilderData.ts';
import {
  FEAT_OPTIONS,
  FIGHTING_STYLE_OPTIONS,
  getClassProgressionFeatures,
  getHigherLevelFeatures,
  MULTICLASS_RULES,
  MULTICLASS_SKILL_OPTIONS,
  WEAPON_MASTERY_OPTIONS,
  type ClassLevelFeatureSpec,
  type MulticlassRuleSpec,
} from '../data/levelUpData.ts';
import type {
  AbilityKey,
  AbilityScores,
  CharacterClassLevel,
  CharacterSheet,
  GameSystem,
  SpellEntry,
  SpellSlotState,
} from '../types/ttrpg.ts';
import {
  computeLanguageCap,
  syncPf2eProficienciesForLevel,
  type LanguageCapResult,
} from './characterBuilder.ts';
import { getAbilityMod, get5eProficiencyBonus, SYSTEM_ABILITY_LABELS } from './rulesMath.ts';
import { computeEditionSpellSlots } from './spellSlotTables.ts';

export interface MulticlassCheckResult {
  classOption: ClassOption;
  rule: MulticlassRuleSpec;
  alreadyHasClass: boolean;
  prereqMet: boolean;
  prereqReason: string;
}

export interface LevelUpPreview {
  targetClass: ClassOption;
  isNewClass: boolean;
  isPf2eDedication: boolean;
  currentClassLevels: CharacterClassLevel[];
  newTotalLevel: number;
  newClassLevel: number;
  hitDie: number;
  conMod: number;
  fixedHpGain: number;
  oldMaxHp: number;
  projectedFixedMaxHp: number;
  hitDiceLabelBefore: string;
  hitDiceLabelAfter: string;
  oldProfLabel: string;
  newProfLabel: string;
  oldSpellSlots: SpellSlotState[];
  newSpellSlots: SpellSlotState[];
  unlockedFeatures: ClassLevelFeatureSpec[];
  choiceFeatures: ClassLevelFeatureSpec[];
  higherLevelFeatures: ClassLevelFeatureSpec[];
  multiclassRule?: MulticlassRuleSpec;
}

export interface LevelUpSelection {
  targetClassId: string;
  isNewClass: boolean;
  hpMode: 'fixed' | 'rolled';
  rolledHitDieValue?: number; // raw die value 1..hitDie
  subclassId?: string;
  asiOrFeatMode?: 'asi' | 'feat';
  asiPrimary?: AbilityKey;
  asiSecondary?: AbilityKey; // if same as primary => +2, else +1/+1
  pf2eAbilityBoosts?: AbilityKey[]; // PF2e official 4-stat Ability Boosts at Levels 5, 10, 15, 20
  selectedFeatId?: string;
  selectedFightingStyleId?: string;
  selectedWeaponMasteryIds?: string[];
  selectedMulticlassSkillId?: string;
  spellsToAdd?: string[]; // spell names from catalog or homebrew
  spellToRemoveName?: string; // optional spell swap
  homebrewSpells?: SpellEntry[];
  languagesToAdd?: string[]; // additional languages unlocked by INT increase or unfilled language cap
  manualAbilityDeltas?: Partial<AbilityScores>; // optional live ability edit (e.g. INT magic bonus / training) during level up
}

export interface LevelUpLanguageStatus {
  currentCap: LanguageCapResult;
  projectedCap: LanguageCapResult;
  existingLanguages: string[];
  availableNewSlots: number;
  capDelta: number;
}

/**
 * Computes live language capacity before and after any Level-Up Intelligence change.
 */
export function computeLevelUpLanguageStatus(
  char: CharacterSheet,
  projectedIntScore: number
): LevelUpLanguageStatus {
  const currentCap = computeLanguageCap({
    system: char.system,
    intScore: char.abilities.int,
    raceId: char.builderConfig?.raceId,
    raceName: char.ancestry,
    backgroundId: char.builderConfig?.backgroundId,
    backgroundName: char.biographical?.background,
  });
  const projectedCap = computeLanguageCap({
    system: char.system,
    intScore: projectedIntScore,
    raceId: char.builderConfig?.raceId,
    raceName: char.ancestry,
    backgroundId: char.builderConfig?.backgroundId,
    backgroundName: char.biographical?.background,
  });
  const existingLanguages = Array.from(
    new Set(
      char.languages && char.languages.length > 0
        ? char.languages
        : currentCap.fixedLanguages
    )
  );
  const availableNewSlots = Math.max(
    0,
    projectedCap.totalMaxLanguages - existingLanguages.length
  );
  return {
    currentCap,
    projectedCap,
    existingLanguages,
    availableNewSlots,
    capDelta: projectedCap.totalMaxLanguages - currentCap.totalMaxLanguages,
  };
}

export function formatHitDiceSummary(levels: CharacterClassLevel[]): string {
  const byDie = new Map<number, number>();
  for (const cl of levels) {
    byDie.set(cl.hitDie, (byDie.get(cl.hitDie) ?? 0) + cl.level);
  }
  return Array.from(byDie.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([die, count]) => `${count}d${die}`)
    .join(' + ');
}

export function formatClassSummary(levels: CharacterClassLevel[]): string {
  if (levels.length === 1) {
    const only = levels[0];
    return only.subclassName
      ? `${only.className} (${only.subclassName})`
      : only.className;
  }
  return levels
    .map((cl) =>
      cl.subclassName
        ? `${cl.className} (${cl.subclassName}) ${cl.level}`
        : `${cl.className} ${cl.level}`
    )
    .join(' / ');
}

/**
 * Resolves a character's class breakdown, inferring cleanly for pre-seeded sheets
 * that predate `classLevels`.
 */
export function getCharacterClassLevels(char: CharacterSheet): CharacterClassLevel[] {
  if (char.classLevels && char.classLevels.length > 0) {
    return char.classLevels.map((cl) => ({ ...cl }));
  }

  const systemClasses = CLASS_OPTIONS.filter((c) => c.system === char.system);
  const byBuilderId = char.builderConfig?.classId
    ? systemClasses.find((c) => c.id === char.builderConfig?.classId)
    : undefined;
  const byName = systemClasses.find((c) =>
    char.className.toLowerCase().includes(c.name.split(' ')[0].toLowerCase())
  );
  const matched = byBuilderId ?? byName ?? systemClasses[0];

  const matchedSub =
    char.system === 'pf1e'
      ? undefined
      : SUBCLASS_OPTIONS.find(
          (s) =>
            s.classId === matched.id &&
            (s.id === char.builderConfig?.subclassId ||
              char.className.toLowerCase().includes(s.name.split(' ')[0].toLowerCase()) ||
              (char.subclassName &&
                char.subclassName.toLowerCase().includes(s.name.toLowerCase())))
        );

  return [
    {
      classId: matched.id,
      className: matched.name,
      subclassId: char.system === 'pf1e' ? undefined : matchedSub?.id,
      subclassName:
        char.system === 'pf1e'
          ? undefined
          : (char.subclassName ??
            (matchedSub && char.level >= matchedSub.unlockLevel
              ? matchedSub.name
              : undefined)),
      level: char.level,
      hitDie: matched.hitDie,
      isPrimary: true,
    },
  ];
}

/**
 * Evaluates official 5e (2014), 5.5e (2024), PF1e, or PF2e multiclass rules
 * for adding `targetClass` to `char`.
 */
export function evaluateMulticlassEligibility(
  char: CharacterSheet,
  targetClass: ClassOption
): MulticlassCheckResult {
  const existing = getCharacterClassLevels(char);
  const alreadyHasClass = existing.some((cl) => cl.classId === targetClass.id);
  const rule: MulticlassRuleSpec = MULTICLASS_RULES[targetClass.id] ?? {
    classId: targetClass.id,
    system: targetClass.system,
    prereqLabel: 'Standard Edition Rules',
    proficienciesGained: ['Multiclass training'],
    casterWeight: targetClass.isFullCaster
      ? 'full'
      : targetClass.isHalfCaster
        ? 'half'
        : 'none',
    notes: 'Multiclassing follows active edition rules.',
  };

  if (!rule.prereq) {
    return {
      classOption: targetClass,
      rule,
      alreadyHasClass,
      prereqMet: true,
      prereqReason: rule.prereqLabel,
    };
  }

  const { abilities, mode, minScore } = rule.prereq;
  const checks = abilities.map((ab) => ({
    ab,
    score: char.abilities[ab],
    ok: char.abilities[ab] >= minScore,
  }));

  const prereqMet =
    mode === 'and' ? checks.every((c) => c.ok) : checks.some((c) => c.ok);

  const details = checks
    .map(
      (c) =>
        `${SYSTEM_ABILITY_LABELS[c.ab]} ${c.score}/${minScore}${c.ok ? ' ✓' : ''}`
    )
    .join(mode === 'and' ? ' & ' : ' or ');

  return {
    classOption: targetClass,
    rule,
    alreadyHasClass,
    prereqMet,
    prereqReason: prereqMet
      ? `Prerequisite Met (${details})`
      : `Needs ${rule.prereqLabel} (Current: ${details})`,
  };
}

/**
 * Computes combined 5e/5.5e multiclass spell slots, or single-class / Pathfinder slots.
 */
export function computeCombinedSpellSlots(
  system: GameSystem,
  classLevels: CharacterClassLevel[],
  existingSlots: SpellSlotState[] = []
): SpellSlotState[] {
  return computeEditionSpellSlots(system, classLevels, existingSlots);
}

function computePf1BabForLevels(classLevels: CharacterClassLevel[]): number {
  return classLevels.reduce((total, cl) => {
    const opt = CLASS_BY_ID.get(cl.classId);
    const prog = opt?.babProgression ?? '3/4';
    const add =
      prog === 'full'
        ? cl.level
        : prog === '3/4'
          ? Math.floor(cl.level * 0.75)
          : Math.floor(cl.level * 0.5);
    return total + add;
  }, 0);
}

/**
 * Generates a full preview of the next level's stats, HP delta, Spell Slot delta,
 * and every unlocked feature / interactive choice before confirming.
 */
export function getLevelUpPreview(
  char: CharacterSheet,
  targetClassId: string,
  isNewClass: boolean
): LevelUpPreview {
  const directTarget = CLASS_BY_ID.get(targetClassId);
  const targetClass =
    (directTarget && directTarget.system === char.system ? directTarget : undefined) ??
    CLASS_OPTIONS.find((c) => c.system === char.system)!;
  const currentClassLevels = getCharacterClassLevels(char);
  const isPf2eDedication = char.system === 'pf2e' && isNewClass;

  const primaryClass = currentClassLevels[0];
  const existingTarget = currentClassLevels.find(
    (cl) => cl.classId === targetClass.id
  );

  const newTotalLevel = Math.min(20, char.level + 1);
  const newClassLevel = isPf2eDedication
    ? newTotalLevel
    : isNewClass
      ? 1
      : (existingTarget?.level ?? char.level) + 1;

  // Next class levels projection
  const nextLevels: CharacterClassLevel[] = currentClassLevels.map((cl) => ({
    ...cl,
  }));
  if (isPf2eDedication) {
    // PF2e advances primary class level while taking Multiclass Archetype Dedication
    nextLevels[0] = { ...nextLevels[0], level: nextLevels[0].level + 1 };
  } else if (isNewClass && !existingTarget) {
    nextLevels.push({
      classId: targetClass.id,
      className: targetClass.name,
      level: 1,
      hitDie: targetClass.hitDie,
      isPrimary: false,
    });
  } else {
    const idx = nextLevels.findIndex((cl) => cl.classId === targetClass.id);
    if (idx !== -1) {
      nextLevels[idx] = { ...nextLevels[idx], level: nextLevels[idx].level + 1 };
    } else {
      nextLevels[0] = { ...nextLevels[0], level: nextLevels[0].level + 1 };
    }
  }

  const effectiveHitDie = isPf2eDedication
    ? primaryClass.hitDie
    : targetClass.hitDie;
  const conMod = getAbilityMod(char.abilities.con);
  const avgDie =
    char.system === 'pf2e'
      ? effectiveHitDie
      : Math.floor(effectiveHitDie / 2) + 1;
  const hasTough = (char.feats ?? []).includes('Tough');
  const hasDwarfToughness =
    char.system === '5e-2024'
      ? char.ancestry.toLowerCase().includes('dwarf')
      : char.system === '5e-2014' &&
        char.ancestry.toLowerCase().includes('hill dwarf');
  const hasDraconicResilience =
    char.system === '5e-2014' &&
    targetClass.id === '5e14-sorcerer' &&
    (existingTarget?.subclassName ?? char.subclassName ?? '')
      .toLowerCase()
      .includes('draconic');
  const pf1Fcb =
    char.system === 'pf1e' &&
    !isNewClass &&
    char.biographical?.favoredClassBonus === 'hp'
      ? 1
      : 0;

  const fixedHpGain =
    Math.max(1, avgDie + conMod) +
    (hasTough ? 2 : 0) +
    (hasDwarfToughness ? 1 : 0) +
    (hasDraconicResilience ? 1 : 0) +
    pf1Fcb;

  const subclassOpt = SUBCLASS_OPTIONS.find((s) => s.classId === targetClass.id);
  const activeSubName = existingTarget?.subclassName ?? char.subclassName;
  const unlockedFeatures = getClassProgressionFeatures(
    targetClass.id,
    char.system,
    newClassLevel,
    {
      isMulticlassFirstLevel: isNewClass,
      subclassUnlockLevel: subclassOpt?.unlockLevel,
      subclassName: activeSubName,
    }
  );
  const choiceFeatures = unlockedFeatures.filter((f) => Boolean(f.choiceKind));
  const higherLevelFeatures = getHigherLevelFeatures(
    targetClass.id,
    char.system,
    newClassLevel,
    subclassOpt?.unlockLevel ?? 3
  );

  const oldProfLabel =
    char.system === 'pf1e'
      ? `BAB +${char.bab ?? computePf1BabForLevels(currentClassLevels)}`
      : char.system === 'pf2e'
        ? `Prof +${char.level}`
        : `PB +${get5eProficiencyBonus(char.level)}`;

  const newProfLabel =
    char.system === 'pf1e'
      ? `BAB +${computePf1BabForLevels(nextLevels)}`
      : char.system === 'pf2e'
        ? `Prof +${newTotalLevel}`
        : `PB +${get5eProficiencyBonus(newTotalLevel)}`;

  const newSpellSlots = computeCombinedSpellSlots(
    char.system,
    nextLevels,
    char.spellSlots
  );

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
    multiclassRule: isNewClass ? MULTICLASS_RULES[targetClass.id] : undefined,
  };
}

/**
 * Pure function that applies a confirmed Level Up (either continuing an existing class
 * or multiclassing into a new class) along with all chosen pop-up selections.
 */
export function applyLevelUp(
  char: CharacterSheet,
  selection: LevelUpSelection
): CharacterSheet {
  const preview = getLevelUpPreview(
    char,
    selection.targetClassId,
    selection.isNewClass
  );
  const targetClass = preview.targetClass;
  const newTotalLevel = preview.newTotalLevel;

  // 1. Abilities (apply ASI or Feat ability bonus first so CON mod & Spell DC stay exact)
  const nextAbilities: AbilityScores = { ...char.abilities };
  const addedFeatures: { name: string; source: string; summary: string }[] = [];
  const nextFeats = [...(char.feats ?? [])];
  let extraRetroactiveToughHp = 0;
  let speedBonus = 0;

  const applyAbilityBoost = (ab: AbilityKey, delta: number, maxCap = 20) => {
    const curr = nextAbilities[ab];
    if (char.system === 'pf1e') {
      nextAbilities[ab] = Math.min(36, curr + delta);
    } else if (char.system === 'pf2e') {
      // PF2e partial boost rule: +2 if < 18, +1 if >= 18 (uncapped above 20)
      const pf2Delta = delta >= 2 ? (curr < 18 ? 2 : 1) : delta;
      nextAbilities[ab] = Math.min(36, curr + pf2Delta);
    } else {
      // 5e / 5.5e cap is 20 (or 30 for 2024 Epic Boon feats); never clamp down a score already above cap
      const cap = Math.max(maxCap, curr);
      nextAbilities[ab] = Math.min(cap, curr + delta);
    }
  };

  if (selection.asiOrFeatMode === 'asi' && selection.asiPrimary) {
    if (char.system === 'pf1e') {
      // Pathfinder 1e grants +1 to a single ability score at levels 4, 8, 12, 16, 20
      applyAbilityBoost(selection.asiPrimary, 1);
      addedFeatures.push({
        name: `Ability Score Increase (+1 ${SYSTEM_ABILITY_LABELS[selection.asiPrimary]})`,
        source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
        summary: `Permanently increased ${SYSTEM_ABILITY_LABELS[selection.asiPrimary]} by +1 upon reaching level ${newTotalLevel}.`,
      });
    } else if (char.system === 'pf2e') {
      const requestedBoosts =
        selection.pf2eAbilityBoosts && selection.pf2eAbilityBoosts.length > 0
          ? Array.from(new Set(selection.pf2eAbilityBoosts)).slice(0, 4)
          : Array.from(
              new Set(
                [selection.asiPrimary, selection.asiSecondary].filter(
                  (x): x is AbilityKey => Boolean(x)
                )
              )
            );
      const appliedLabels: string[] = [];
      for (const ab of requestedBoosts) {
        const before = nextAbilities[ab];
        applyAbilityBoost(ab, 2);
        const gain = nextAbilities[ab] - before;
        appliedLabels.push(`+${gain} ${SYSTEM_ABILITY_LABELS[ab]}`);
      }
      if (appliedLabels.length > 0) {
        addedFeatures.push({
          name: `Ability Boosts (${appliedLabels.join(' / ')})`,
          source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
          summary: `Applied ${appliedLabels.length} PF2e Ability Boost${appliedLabels.length === 1 ? '' : 's'} upon reaching level ${newTotalLevel}.`,
        });
      }
    } else if (!selection.asiSecondary || selection.asiSecondary === selection.asiPrimary) {
      applyAbilityBoost(selection.asiPrimary, 2);
      addedFeatures.push({
        name: `Ability Score Improvement (+2 ${SYSTEM_ABILITY_LABELS[selection.asiPrimary]})`,
        source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
        summary: `Increased ${SYSTEM_ABILITY_LABELS[selection.asiPrimary]} by +2 upon reaching level ${newTotalLevel}.`,
      });
    } else {
      applyAbilityBoost(selection.asiPrimary, 1);
      applyAbilityBoost(selection.asiSecondary, 1);
      addedFeatures.push({
        name: `Ability Score Improvement (+1 ${SYSTEM_ABILITY_LABELS[selection.asiPrimary]} / +1 ${SYSTEM_ABILITY_LABELS[selection.asiSecondary]})`,
        source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
        summary: `Increased ${SYSTEM_ABILITY_LABELS[selection.asiPrimary]} and ${SYSTEM_ABILITY_LABELS[selection.asiSecondary]} by +1 each.`,
      });
    }
  } else if (selection.asiOrFeatMode === 'feat' && selection.selectedFeatId) {
    const feat = FEAT_OPTIONS.find((f) => f.id === selection.selectedFeatId);
    if (feat) {
      if (!nextFeats.includes(feat.name)) {
        nextFeats.push(feat.name);
      }
      if (feat.abilityBonus) {
        const featCap =
          feat.name.toLowerCase().includes('epic boon') ||
          feat.category.toLowerCase().includes('epic boon')
            ? 30
            : 20;
        for (const [k, v] of Object.entries(feat.abilityBonus)) {
          const ab = k as AbilityKey;
          applyAbilityBoost(ab, v ?? 0, featCap);
        }
      }
      if (feat.hpPerLevelBonus) {
        extraRetroactiveToughHp = feat.hpPerLevelBonus * newTotalLevel;
      }
      if (feat.id === 'feat-fleet') {
        speedBonus += 5;
      } else if (feat.id === 'feat-mobile') {
        speedBonus += 10;
      }
      addedFeatures.push({
        name: `Feat: ${feat.name}`,
        source: `Level ${newTotalLevel} Choice`,
        summary: feat.summary,
      });
    }
  }

  // PF2e grants BOTH 4-stat Ability Boosts AND an Ancestry/Class/General Feat at Levels 5, 10, 15, 20
  if (
    char.system === 'pf2e' &&
    selection.asiOrFeatMode !== 'asi' &&
    selection.pf2eAbilityBoosts &&
    selection.pf2eAbilityBoosts.length > 0
  ) {
    const distinctBoosts = Array.from(new Set(selection.pf2eAbilityBoosts)).slice(0, 4);
    const appliedLabels: string[] = [];
    for (const ab of distinctBoosts) {
      const before = nextAbilities[ab];
      applyAbilityBoost(ab, 2);
      const gain = nextAbilities[ab] - before;
      appliedLabels.push(`+${gain} ${SYSTEM_ABILITY_LABELS[ab]}`);
    }
    if (appliedLabels.length > 0) {
      addedFeatures.push({
        name: `Level ${newTotalLevel} Ability Boosts (${appliedLabels.join(' / ')})`,
        source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
        summary: `Applied ${appliedLabels.length} distinct PF2e Ability Boosts (+2 each, or +1 if 18+) at Level ${newTotalLevel}.`,
      });
    }
  }

  if (selection.manualAbilityDeltas) {
    for (const [k, delta] of Object.entries(selection.manualAbilityDeltas)) {
      if (!delta) continue;
      const ab = k as AbilityKey;
      nextAbilities[ab] = Math.max(3, Math.min(36, nextAbilities[ab] + delta));
    }
  }

  // 2. Class Levels update (with Subclass unlock if selected; PF1e has no subclasses)
  const chosenSubclass =
    char.system !== 'pf1e' && selection.subclassId
      ? SUBCLASS_BY_ID.get(selection.subclassId)
      : undefined;

  const nextClassLevels: CharacterClassLevel[] = preview.currentClassLevels.map(
    (cl) => ({ ...cl })
  );

  if (preview.isPf2eDedication) {
    nextClassLevels[0] = {
      ...nextClassLevels[0],
      level: nextClassLevels[0].level + 1,
    };
    addedFeatures.push({
      name: `${targetClass.name} Dedication`,
      source: 'PF2e Multiclass Archetype',
      summary:
        preview.multiclassRule?.dedicationSummary ??
        `Adopted the ${targetClass.name} Multiclass Archetype.`,
    });
  } else if (selection.isNewClass) {
    nextClassLevels.push({
      classId: targetClass.id,
      className: targetClass.name,
      subclassId:
        chosenSubclass && chosenSubclass.unlockLevel <= 1
          ? chosenSubclass.id
          : undefined,
      subclassName:
        chosenSubclass && chosenSubclass.unlockLevel <= 1
          ? chosenSubclass.name
          : undefined,
      level: 1,
      hitDie: targetClass.hitDie,
      isPrimary: false,
    });
    if (preview.multiclassRule) {
      addedFeatures.push({
        name: `Multiclass: ${targetClass.name}`,
        source: `Level ${newTotalLevel}`,
        summary: `Proficiencies gained: ${preview.multiclassRule.proficienciesGained.join(', ')}. ${preview.multiclassRule.notes}`,
      });
    }
  } else {
    const idx = nextClassLevels.findIndex((cl) => cl.classId === targetClass.id);
    const targetIdx = idx !== -1 ? idx : 0;
    nextClassLevels[targetIdx] = {
      ...nextClassLevels[targetIdx],
      level: nextClassLevels[targetIdx].level + 1,
      subclassId: chosenSubclass?.id ?? nextClassLevels[targetIdx].subclassId,
      subclassName:
        chosenSubclass?.name ?? nextClassLevels[targetIdx].subclassName,
    };
  }

  // 2b. D&D 5e (2014) & 5.5e (2024) Level 20 Stat Capstones
  if (
    char.system === '5e-2014' &&
    targetClass.id === '5e14-barbarian' &&
    preview.newClassLevel === 20
  ) {
    nextAbilities.str = Math.min(24, nextAbilities.str + 4);
    nextAbilities.con = Math.min(24, nextAbilities.con + 4);
  }
  if (
    char.system === '5e-2024' &&
    targetClass.id === '5e24-barbarian' &&
    preview.newClassLevel === 20
  ) {
    nextAbilities.str = Math.min(25, nextAbilities.str + 4);
    nextAbilities.con = Math.min(25, nextAbilities.con + 4);
  }
  if (
    char.system === '5e-2024' &&
    targetClass.id === '5e24-monk' &&
    preview.newClassLevel === 20
  ) {
    nextAbilities.dex = Math.min(25, nextAbilities.dex + 4);
    nextAbilities.wis = Math.min(25, nextAbilities.wis + 4);
  }

  // 3. Calculate exact HP gain (respecting CON mod changes from ASI/Primal Champion + Tough feat + Dwarf + Draconic Resilience)
  const oldConMod = getAbilityMod(char.abilities.con);
  const newConMod = getAbilityMod(nextAbilities.con);
  const retroactiveConHp = (newConMod - oldConMod) * char.level;

  const avgDie =
    char.system === 'pf2e'
      ? preview.hitDie
      : Math.floor(preview.hitDie / 2) + 1;
  const dieValue =
    char.system === 'pf2e'
      ? avgDie
      : selection.hpMode === 'rolled' && selection.rolledHitDieValue
        ? Math.max(1, Math.min(preview.hitDie, selection.rolledHitDieValue))
        : avgDie;

  const alreadyHadTough = (char.feats ?? []).includes('Tough');
  const hasDwarfToughness =
    char.system === '5e-2024'
      ? char.ancestry.toLowerCase().includes('dwarf')
      : char.system === '5e-2014' &&
        char.ancestry.toLowerCase().includes('hill dwarf');
  const draconicSubName2014 =
    chosenSubclass?.name ??
    nextClassLevels.find((cl) => cl.classId === '5e14-sorcerer')?.subclassName ??
    char.subclassName ??
    '';
  const draconicSubName2024 =
    chosenSubclass?.name ??
    nextClassLevels.find((cl) => cl.classId === '5e24-sorcerer')?.subclassName ??
    char.subclassName ??
    '';
  const isDraconic2014 =
    char.system === '5e-2014' &&
    targetClass.id === '5e14-sorcerer' &&
    draconicSubName2014.toLowerCase().includes('draconic');
  const isDraconic2024 =
    char.system === '5e-2024' &&
    targetClass.id === '5e24-sorcerer' &&
    draconicSubName2024.toLowerCase().includes('draconic');
  // 2024 Draconic Sorcery unlocks at Sorcerer Level 3 (+3 retroactive HP for L1-L3, then +1/lvl L4-20)
  const draconicHpGain = isDraconic2014
    ? 1
    : isDraconic2024
      ? preview.newClassLevel === 3
        ? 3
        : preview.newClassLevel > 3
          ? 1
          : 0
      : 0;
  const pf1Fcb =
    char.system === 'pf1e' &&
    !selection.isNewClass &&
    char.biographical?.favoredClassBonus === 'hp'
      ? 1
      : 0;

  const hpGain =
    Math.max(1, dieValue + newConMod) +
    retroactiveConHp +
    (alreadyHadTough ? 2 : extraRetroactiveToughHp) +
    (hasDwarfToughness ? 1 : 0) +
    draconicHpGain +
    pf1Fcb;

  const nextMaxHp = Math.max(1, char.hp.max + hpGain);
  const nextCurrentHp = Math.min(nextMaxHp, char.hp.current + hpGain);

  // 4. Add Subclass, Fighting Style, Weapon Mastery, and unlocked non-choice features
  if (chosenSubclass) {
    for (const sf of chosenSubclass.features) {
      if (!char.features.some((f) => f.name === sf.name)) {
        addedFeatures.push(sf);
      }
    }
  }

  if (selection.selectedFightingStyleId) {
    const style = FIGHTING_STYLE_OPTIONS.find(
      (f) => f.id === selection.selectedFightingStyleId
    );
    if (style) {
      addedFeatures.push({
        name: `Fighting Style: ${style.name}`,
        source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
        summary: style.summary,
      });
    }
  }

  if (selection.selectedWeaponMasteryIds && selection.selectedWeaponMasteryIds.length > 0) {
    const names = selection.selectedWeaponMasteryIds
      .map((id) => WEAPON_MASTERY_OPTIONS.find((m) => m.id === id)?.name)
      .filter((x): x is string => Boolean(x));
    if (names.length > 0) {
      addedFeatures.push({
        name: `Weapon Mastery (${names.length})`,
        source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
        summary: names.join(' · '),
      });
    }
  }

  for (const uf of preview.unlockedFeatures) {
    if (!uf.choiceKind && !char.features.some((f) => f.name === uf.name)) {
      addedFeatures.push({
        name: uf.name,
        source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
        summary: uf.summary,
      });
    }
  }

  // 5. Multiclass Skill Proficiency Choice
  let nextSkills = char.skills.map((s) => ({ ...s }));
  if (selection.selectedMulticlassSkillId) {
    const skillMeta = MULTICLASS_SKILL_OPTIONS.find(
      (s) => s.id === selection.selectedMulticlassSkillId
    );
    if (skillMeta) {
      const existingSkillIdx = nextSkills.findIndex(
        (s) => s.id === skillMeta.id
      );
      if (existingSkillIdx !== -1) {
        nextSkills[existingSkillIdx] = {
          ...nextSkills[existingSkillIdx],
          rank:
            nextSkills[existingSkillIdx].rank === 'untrained'
              ? 'trained'
              : nextSkills[existingSkillIdx].rank,
          isClassSkill: char.system === 'pf1e' ? true : undefined,
        };
      } else {
        nextSkills.push({
          id: skillMeta.id,
          name: skillMeta.name,
          ability: skillMeta.ability,
          rank: 'trained',
          pf1Ranks: char.system === 'pf1e' ? 1 : undefined,
          isClassSkill: char.system === 'pf1e' ? true : undefined,
        });
      }
    }
  }

  // 6. Resilient (CON/WIS), 5e-2014 Monk Diamond Soul (L14) & Rogue Slippery Mind (L15), or PF1e stacked base saves & BAB
  let nextSaves = char.saves.map((s) => ({ ...s }));
  if (selection.asiOrFeatMode === 'feat' && selection.selectedFeatId === 'feat-resilient-con') {
    nextSaves = nextSaves.map((sv) =>
      sv.id === 'con' ? { ...sv, rank: 'trained' } : sv
    );
  }
  if (selection.asiOrFeatMode === 'feat' && selection.selectedFeatId === 'feat-resilient-wis') {
    nextSaves = nextSaves.map((sv) =>
      sv.id === 'wis' ? { ...sv, rank: 'trained' } : sv
    );
  }
  if (
    (char.system === '5e-2014' && targetClass.id === '5e14-monk' && preview.newClassLevel === 14) ||
    (char.system === '5e-2024' && targetClass.id === '5e24-monk' && preview.newClassLevel === 14)
  ) {
    nextSaves = nextSaves.map((sv) => ({ ...sv, rank: 'trained' }));
  }
  if (char.system === '5e-2014' && targetClass.id === '5e14-rogue' && preview.newClassLevel === 15) {
    nextSaves = nextSaves.map((sv) =>
      sv.id === 'wis' ? { ...sv, rank: 'trained' } : sv
    );
  }
  if (char.system === '5e-2024' && targetClass.id === '5e24-rogue' && preview.newClassLevel === 15) {
    // 2024 PHB Slippery Mind grants BOTH Wisdom and Charisma saving throw proficiency
    nextSaves = nextSaves.map((sv) =>
      sv.id === 'wis' || sv.id === 'cha' ? { ...sv, rank: 'trained' } : sv
    );
  }

  let nextBab = char.bab;
  if (char.system === 'pf1e') {
    nextBab = computePf1BabForLevels(nextClassLevels);
    const computePf1Save = (saveKey: 'fort' | 'ref' | 'will') =>
      nextClassLevels.reduce((sum, cl) => {
        const opt = CLASS_BY_ID.get(cl.classId);
        const isGood = (opt?.goodSavesPf1 ?? ['fort']).includes(saveKey);
        return sum + (isGood ? 2 + Math.floor(cl.level / 2) : Math.floor(cl.level / 3));
      }, 0);
    nextSaves = nextSaves.map((sv) => {
      if (sv.id === 'fort' || sv.id === 'ref' || sv.id === 'will') {
        return { ...sv, baseSave: computePf1Save(sv.id) };
      }
      return sv;
    });
  }

  // 7. Spells Added & Swapped
  let nextSpells = char.spells.map((s) => ({ ...s }));
  if (selection.spellToRemoveName) {
    nextSpells = nextSpells.filter((s) => s.name !== selection.spellToRemoveName);
  }
  if (selection.spellsToAdd && selection.spellsToAdd.length > 0) {
    const spellPool: Omit<SpellEntry, 'id'>[] = [
      ...targetClass.startingSpells,
      ...SPELL_CATALOG.filter((s) => s.system === char.system),
      ...(selection.homebrewSpells ?? []).filter((s) => s.system === char.system),
    ];
    selection.spellsToAdd.forEach((spName, idx) => {
      if (nextSpells.some((s) => s.name === spName)) return;
      const match = spellPool.find((s) => s.name === spName);
      if (match) {
        nextSpells.push({
          ...match,
          id: `sp-lvl-${newTotalLevel}-${Date.now()}-${idx}`,
        });
      }
    });
  }

  // 8. Spell Slots & Casting Proficiency upgrade if multiclassed into a caster
  const combinedSlots = computeCombinedSpellSlots(
    char.system,
    nextClassLevels,
    char.spellSlots
  );
  const nextSpellSlots =
    combinedSlots.length > 0 ? combinedSlots : char.spellSlots;
  const nextCastingAbility =
    char.spells.length === 0 && targetClass.castingAbility
      ? targetClass.castingAbility
      : char.castingAbility;
  const nextCastingProficiency =
    char.castingProficiency === 'untrained' &&
    targetClass.castingProficiency !== 'untrained'
      ? targetClass.castingProficiency
      : char.castingProficiency;

  // 9. Fighting Style Defense AC bonus (+1) if armored & PF2e automatic TEML scaling
  let nextArmor = { ...char.armor };
  if (
    selection.selectedFightingStyleId === 'fs-defense' &&
    nextArmor.category !== 'unarmored'
  ) {
    nextArmor.itemBonus = (nextArmor.itemBonus ?? 0) + 1;
  }

  let nextWeapons = char.weapons.map((w) => ({ ...w }));
  let finalCastingProf = nextCastingProficiency;

  if (char.system === 'pf2e') {
    const primaryPf2eClassId = nextClassLevels[0]?.classId ?? targetClass.id;
    const synced = syncPf2eProficienciesForLevel(
      {
        armor: nextArmor,
        weapons: nextWeapons,
        saves: nextSaves,
        skills: nextSkills,
        castingProficiency: finalCastingProf,
      },
      primaryPf2eClassId,
      newTotalLevel
    );
    nextArmor = synced.armor;
    nextWeapons = synced.weapons;
    nextSaves = synced.saves;
    nextSkills = synced.skills;
    finalCastingProf = synced.castingProficiency;
  }

  const nextFeatures = [...char.features, ...addedFeatures];
  const nextClassName = formatClassSummary(nextClassLevels);

  // 10. Languages Known (enforces projected Intelligence-based language cap in real-time)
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
    subclassName:
      nextClassLevels[0]?.subclassName ?? chosenSubclass?.name ?? char.subclassName,
    classLevels: nextClassLevels,
    feats: nextFeats,
    abilities: nextAbilities,
    hp: {
      ...char.hp,
      current: nextCurrentHp,
      max: nextMaxHp,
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
    builderConfig: char.builderConfig
      ? {
          ...char.builderConfig,
          subclassId:
            nextClassLevels[0]?.subclassId ?? char.builderConfig.subclassId,
          selectedSpellNames: nextSpells.map((s) => s.name),
          selectedLanguages: nextLanguages,
        }
      : undefined,
  };
}
