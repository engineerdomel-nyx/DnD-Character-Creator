import {
  CLASS_OPTIONS,
  SPELL_CATALOG,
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
  type LanguageCapResult,
} from './characterBuilder.ts';
import { getAbilityMod, get5eProficiencyBonus, SYSTEM_ABILITY_LABELS } from './rulesMath.ts';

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

  const matchedSub = SUBCLASS_OPTIONS.find(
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
      subclassId: matchedSub?.id,
      subclassName:
        char.subclassName ??
        (matchedSub && char.level >= matchedSub.unlockLevel
          ? matchedSub.name
          : undefined),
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
  let effectiveCasterLevel = 0;

  if (system === '5e-2014' || system === '5e-2024') {
    for (const cl of classLevels) {
      const clsOpt = CLASS_OPTIONS.find((c) => c.id === cl.classId);
      if (!clsOpt) continue;
      if (clsOpt.isFullCaster) {
        effectiveCasterLevel += cl.level;
      } else if (clsOpt.isHalfCaster) {
        effectiveCasterLevel +=
          system === '5e-2024'
            ? Math.ceil(cl.level / 2)
            : Math.floor(cl.level / 2);
      }
    }
  } else {
    // PF1e / PF2e: highest caster class level drives primary slot table
    for (const cl of classLevels) {
      const clsOpt = CLASS_OPTIONS.find((c) => c.id === cl.classId);
      if (!clsOpt) continue;
      if (clsOpt.isFullCaster) {
        effectiveCasterLevel = Math.max(effectiveCasterLevel, cl.level);
      } else if (clsOpt.isHalfCaster) {
        effectiveCasterLevel = Math.max(
          effectiveCasterLevel,
          Math.ceil(cl.level * 0.75)
        );
      }
    }
  }

  if (effectiveCasterLevel <= 0) return [];

  // Standard 5e / Pathfinder full caster slot table (Levels 1-20, up to 9th level)
  const TABLE: Record<number, number[]> = {
    1: [2],
    2: [3],
    3: [4, 2],
    4: [4, 3],
    5: [4, 3, 2],
    6: [4, 3, 3],
    7: [4, 3, 3, 1],
    8: [4, 3, 3, 2],
    9: [4, 3, 3, 3, 1],
    10: [4, 3, 3, 3, 2],
    11: [4, 3, 3, 3, 2, 1],
    12: [4, 3, 3, 3, 2, 1],
    13: [4, 3, 3, 3, 2, 1, 1],
    14: [4, 3, 3, 3, 2, 1, 1],
    15: [4, 3, 3, 3, 2, 1, 1, 1],
    16: [4, 3, 3, 3, 2, 1, 1, 1],
    17: [4, 3, 3, 3, 2, 1, 1, 1, 1],
    18: [4, 3, 3, 3, 3, 1, 1, 1, 1],
    19: [4, 3, 3, 3, 3, 2, 1, 1, 1],
    20: [4, 3, 3, 3, 3, 2, 2, 1, 1],
  };

  const clamped = Math.max(1, Math.min(20, effectiveCasterLevel));
  const counts = TABLE[clamped] ?? [2];

  return counts.map((max, idx) => {
    const level = idx + 1;
    const prev = existingSlots.find((s) => s.level === level);
    return {
      level,
      max,
      used: prev ? Math.min(max, prev.used) : 0,
    };
  });
}

function computePf1BabForLevels(classLevels: CharacterClassLevel[]): number {
  return classLevels.reduce((total, cl) => {
    const opt = CLASS_OPTIONS.find((c) => c.id === cl.classId);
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
  const systemClasses = CLASS_OPTIONS.filter((c) => c.system === char.system);
  const targetClass =
    systemClasses.find((c) => c.id === targetClassId) ?? systemClasses[0];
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
    char.ancestry.toLowerCase().includes('dwarf') &&
    (char.system === '5e-2014' || char.system === '5e-2024');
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
    pf1Fcb;

  const subclassOpt = SUBCLASS_OPTIONS.find((s) => s.classId === targetClass.id);
  const unlockedFeatures = getClassProgressionFeatures(
    targetClass.id,
    char.system,
    newClassLevel,
    {
      isMulticlassFirstLevel: isNewClass,
      subclassUnlockLevel: subclassOpt?.unlockLevel,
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

  if (selection.asiOrFeatMode === 'asi' && selection.asiPrimary) {
    if (!selection.asiSecondary || selection.asiSecondary === selection.asiPrimary) {
      nextAbilities[selection.asiPrimary] = Math.min(
        20,
        nextAbilities[selection.asiPrimary] + 2
      );
      addedFeatures.push({
        name: `Ability Score Improvement (+2 ${SYSTEM_ABILITY_LABELS[selection.asiPrimary]})`,
        source: `${targetClass.name} Lvl ${preview.newClassLevel}`,
        summary: `Increased ${SYSTEM_ABILITY_LABELS[selection.asiPrimary]} by +2 upon reaching level ${newTotalLevel}.`,
      });
    } else {
      nextAbilities[selection.asiPrimary] = Math.min(
        20,
        nextAbilities[selection.asiPrimary] + 1
      );
      nextAbilities[selection.asiSecondary] = Math.min(
        20,
        nextAbilities[selection.asiSecondary] + 1
      );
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
        for (const [k, v] of Object.entries(feat.abilityBonus)) {
          const ab = k as AbilityKey;
          nextAbilities[ab] = Math.min(20, nextAbilities[ab] + (v ?? 0));
        }
      }
      if (feat.hpPerLevelBonus) {
        extraRetroactiveToughHp = feat.hpPerLevelBonus * newTotalLevel;
      }
      if (feat.id === 'feat-fleet') {
        speedBonus += 5;
      }
      addedFeatures.push({
        name: `Feat: ${feat.name}`,
        source: `Level ${newTotalLevel} Choice`,
        summary: feat.summary,
      });
    }
  }

  if (selection.manualAbilityDeltas) {
    for (const [k, delta] of Object.entries(selection.manualAbilityDeltas)) {
      if (!delta) continue;
      const ab = k as AbilityKey;
      nextAbilities[ab] = Math.max(3, Math.min(24, nextAbilities[ab] + delta));
    }
  }

  // 2. Class Levels update (with Subclass unlock if selected)
  const chosenSubclass = selection.subclassId
    ? SUBCLASS_OPTIONS.find((s) => s.id === selection.subclassId)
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

  // 3. Calculate exact HP gain (respecting CON mod changes from ASI + Tough feat)
  const oldConMod = getAbilityMod(char.abilities.con);
  const newConMod = getAbilityMod(nextAbilities.con);
  const retroactiveConHp = (newConMod - oldConMod) * char.level;

  const avgDie =
    char.system === 'pf2e'
      ? preview.hitDie
      : Math.floor(preview.hitDie / 2) + 1;
  const dieValue =
    selection.hpMode === 'rolled' && selection.rolledHitDieValue
      ? Math.max(1, Math.min(preview.hitDie, selection.rolledHitDieValue))
      : avgDie;

  const alreadyHadTough = (char.feats ?? []).includes('Tough');
  const hasDwarfToughness =
    char.ancestry.toLowerCase().includes('dwarf') &&
    (char.system === '5e-2014' || char.system === '5e-2024');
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

  // 6. Resilient (CON) save proficiency or PF1e stacked base saves & BAB
  let nextSaves = char.saves.map((s) => ({ ...s }));
  if (selection.asiOrFeatMode === 'feat' && selection.selectedFeatId === 'feat-resilient-con') {
    nextSaves = nextSaves.map((sv) =>
      sv.id === 'con' ? { ...sv, rank: 'trained' } : sv
    );
  }

  let nextBab = char.bab;
  if (char.system === 'pf1e') {
    nextBab = computePf1BabForLevels(nextClassLevels);
    const computePf1Save = (saveKey: 'fort' | 'ref' | 'will') =>
      nextClassLevels.reduce((sum, cl) => {
        const opt = CLASS_OPTIONS.find((c) => c.id === cl.classId);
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

  // 9. Fighting Style Defense AC bonus (+1) if armored
  const nextArmor = { ...char.armor };
  if (
    selection.selectedFightingStyleId === 'fs-defense' &&
    nextArmor.category !== 'unarmored'
  ) {
    nextArmor.itemBonus = (nextArmor.itemBonus ?? 0) + 1;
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
    castingProficiency: nextCastingProficiency,
    spellSlots: nextSpellSlots,
    saves: nextSaves,
    skills: nextSkills,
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
