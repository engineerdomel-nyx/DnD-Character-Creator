import { CLASS_OPTIONS } from '../data/characterBuilderData.ts';
import type { CharacterSheet, GameSystem, SkillEntry } from '../types/ttrpg.ts';
import { getEditionSkillCatalog } from './builderWizardLogic.ts';

function normalizeSkillKey(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/**
 * Resolves the set of PF1e class skill IDs for a character by matching its classId or className
 * against the official PF1e class catalog.
 */
function resolvePf1eClassSkillIds(char: CharacterSheet): Set<string> {
  const result = new Set<string>();
  if (char.system !== 'pf1e') return result;

  const targetClassId = char.builderConfig?.classId;
  const cleanClassName = char.className
    .replace(/\s*\([^)]*\)\s*/g, '')
    .trim()
    .toLowerCase();

  const matchedClass =
    (targetClassId && CLASS_OPTIONS.find((c) => c.id === targetClassId && c.system === 'pf1e')) ||
    CLASS_OPTIONS.find((c) => {
      if (c.system !== 'pf1e') return false;
      const optBase = c.name.replace(/\s*\(PF1e\)\s*/i, '').trim().toLowerCase();
      return optBase === cleanClassName || cleanClassName.startsWith(optBase);
    });

  if (matchedClass) {
    for (const cs of matchedClass.classSkills) {
      result.add(normalizeSkillKey(cs.id));
    }
  }

  return result;
}

/**
 * Ensures a character sheet contains every official skill for its edition while preserving
 * all existing proficiencies, PF1e ranks, class-skill flags, and custom specialized skills
 * (such as specific Lore or Craft entries). Returned skills are sorted alphabetically.
 */
export function ensureCompleteEditionSkills(char: CharacterSheet): SkillEntry[] {
  const catalog = getEditionSkillCatalog(char.system);
  const existingById = new Map<string, SkillEntry>();
  const existingByName = new Map<string, SkillEntry>();

  for (const skill of char.skills ?? []) {
    existingById.set(normalizeSkillKey(skill.id), skill);
    existingByName.set(normalizeSkillKey(skill.name), skill);
  }

  const pf1eClassSkills = resolvePf1eClassSkillIds(char);
  const usedExisting = new Set<SkillEntry>();

  const merged: SkillEntry[] = catalog.map((def) => {
    const defIdKey = normalizeSkillKey(def.id);
    const defNameKey = normalizeSkillKey(def.name);
    const existing = existingById.get(defIdKey) ?? existingByName.get(defNameKey);

    if (existing) {
      usedExisting.add(existing);
      const isClassSkill =
        char.system === 'pf1e'
          ? Boolean(existing.isClassSkill || pf1eClassSkills.has(defIdKey))
          : existing.isClassSkill;
      return {
        ...existing,
        id: existing.id || def.id,
        name: existing.name || def.name,
        ability: existing.ability || def.ability,
        pf1Ranks:
          char.system === 'pf1e'
            ? (existing.pf1Ranks ?? (existing.rank !== 'untrained' ? char.level : 0))
            : existing.pf1Ranks,
        isClassSkill,
      };
    }

    return {
      id: def.id,
      name: def.name,
      ability: def.ability,
      rank: 'untrained',
      ...(char.system === 'pf1e'
        ? {
            pf1Ranks: 0,
            isClassSkill: pf1eClassSkills.has(defIdKey),
          }
        : {}),
    };
  });

  // Preserve any custom or specialized skills already on the character (e.g. Lore (Warfare), Craft (Weapons))
  const seenKeys = new Set<string>();
  for (const s of merged) {
    seenKeys.add(normalizeSkillKey(s.id));
    seenKeys.add(normalizeSkillKey(s.name));
  }

  for (const extra of char.skills ?? []) {
    if (usedExisting.has(extra)) continue;
    const idKey = normalizeSkillKey(extra.id);
    const nameKey = normalizeSkillKey(extra.name);
    if (!seenKeys.has(idKey) && !seenKeys.has(nameKey)) {
      merged.push(extra);
      seenKeys.add(idKey);
      seenKeys.add(nameKey);
    }
  }

  return merged.sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Normalizes a character sheet on load/save:
 * 1) Guarantees the full official edition skill list (no missing skills on 5e, 5.5e, PF1e, or PF2e).
 * 2) Removes subclass/archetype metadata for Pathfinder 1e (PF1e has no subclasses).
 */
export function hydrateCharacterSheet(char: CharacterSheet): CharacterSheet {
  const completeSkills = ensureCompleteEditionSkills(char);
  const normalizedPortraitUrl =
    typeof char.portraitUrl === 'string' && char.portraitUrl.startsWith('/src/assets/images/')
      ? `/images/${char.portraitUrl.slice('/src/assets/images/'.length)}`
      : char.portraitUrl;

  if (char.system === 'pf1e') {
    let cleanedClassName = char.className;
    if (char.subclassName) {
      const escaped = char.subclassName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      cleanedClassName = cleanedClassName
        .replace(new RegExp(`\\s*\\(${escaped}\\)`, 'i'), '')
        .trim();
    }
    // Also clean legacy seed archetype suffix like "Magus (Runeblade)"
    if (cleanedClassName === 'Magus (Runeblade)') {
      cleanedClassName = 'Magus';
    }

    const cleanedBuilderConfig = char.builderConfig
      ? {
          ...char.builderConfig,
          subclassId: undefined,
        }
      : undefined;

    const cleanedClassLevels = char.classLevels?.map((cl) => ({
      ...cl,
      subclassId: undefined,
      subclassName: undefined,
    }));

    return {
      ...char,
      portraitUrl: normalizedPortraitUrl,
      className: cleanedClassName,
      subclassName: undefined,
      classLevels: cleanedClassLevels,
      builderConfig: cleanedBuilderConfig,
      skills: completeSkills,
    };
  }

  return {
    ...char,
    portraitUrl: normalizedPortraitUrl,
    skills: completeSkills,
  };
}

export function getExpectedOfficialSkillCount(system: GameSystem): number {
  return getEditionSkillCatalog(system).length;
}
