import { CLASS_BY_ID } from '../data/characterBuilderData.ts';
import { getPf2eProgressionProfile } from '../data/pf2eClassesData.ts';
import type {
  CharacterClassLevel,
  GameSystem,
  SpellSlotState,
} from '../types/ttrpg.ts';

// Official 5e / 5.5e Full Caster Spell Slot Table (Levels 1–20, up to 9th level)
const FULL_CASTER_5E_TABLE: Record<number, number[]> = {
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

// Official 5e / 5.5e Warlock Pact Magic Table (Levels 1–20): [slotLevel, slotCount]
const WARLOCK_PACT_TABLE: Record<number, [number, number]> = {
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
  20: [5, 4],
};

// Official Pathfinder 1e 9-Level Full Caster Table (Wizard/Cleric/Druid/Witch/etc.)
const PF1E_FULL_CASTER_TABLE: Record<number, number[]> = {
  1: [1],
  2: [2],
  3: [2, 1],
  4: [3, 2],
  5: [3, 2, 1],
  6: [3, 3, 2],
  7: [4, 3, 2, 1],
  8: [4, 3, 3, 2],
  9: [4, 4, 3, 2, 1],
  10: [4, 4, 3, 3, 2],
  11: [4, 4, 4, 3, 2, 1],
  12: [4, 4, 4, 3, 3, 2],
  13: [4, 4, 4, 4, 3, 2, 1],
  14: [4, 4, 4, 4, 3, 3, 2],
  15: [4, 4, 4, 4, 4, 3, 2, 1],
  16: [4, 4, 4, 4, 4, 3, 3, 2],
  17: [4, 4, 4, 4, 4, 4, 3, 2, 1],
  18: [4, 4, 4, 4, 4, 4, 3, 3, 2],
  19: [4, 4, 4, 4, 4, 4, 4, 3, 3],
  20: [4, 4, 4, 4, 4, 4, 4, 4, 4],
};

// Official Pathfinder 1e 6-Level Caster Table (Bard, Magus, Alchemist, Inquisitor, Summoner, Hunter, etc.)
const PF1E_SIX_LEVEL_CASTER_TABLE: Record<number, number[]> = {
  1: [1],
  2: [2],
  3: [3],
  4: [3, 1],
  5: [4, 2],
  6: [4, 3],
  7: [4, 3, 1],
  8: [4, 4, 2],
  9: [5, 4, 3],
  10: [5, 4, 3, 1],
  11: [5, 4, 4, 2],
  12: [5, 5, 4, 3],
  13: [5, 5, 4, 3, 1],
  14: [5, 5, 4, 4, 2],
  15: [5, 5, 5, 4, 3],
  16: [5, 5, 5, 4, 3, 1],
  17: [5, 5, 5, 4, 4, 2],
  18: [5, 5, 5, 5, 4, 3],
  19: [5, 5, 5, 5, 5, 4],
  20: [5, 5, 5, 5, 5, 5],
};

// Official Pathfinder 1e 4-Level Caster Table (Paladin, Antipaladin, Ranger, Bloodrager, Medium)
// Unlocks at Level 4; 0 slots at Levels 1-3; max 4th-level spells.
const PF1E_FOUR_LEVEL_CASTER_TABLE: Record<number, number[]> = {
  1: [],
  2: [],
  3: [],
  4: [1],
  5: [1],
  6: [1],
  7: [1, 1],
  8: [1, 1],
  9: [2, 1],
  10: [2, 1, 1],
  11: [2, 1, 1],
  12: [2, 2, 1],
  13: [3, 2, 1, 1],
  14: [3, 2, 1, 1],
  15: [3, 2, 2, 1],
  16: [3, 3, 2, 1],
  17: [4, 3, 2, 1],
  18: [4, 3, 2, 2],
  19: [4, 3, 3, 2],
  20: [4, 4, 3, 3],
};

// Official Pathfinder 2e Full Caster Spell Slot Table (3-slot: Bard, Cleric, Druid, Witch, Wizard, Animist)
const PF2E_FULL_CASTER_TABLE: Record<number, number[]> = {
  1: [2],
  2: [3],
  3: [3, 2],
  4: [3, 3],
  5: [3, 3, 2],
  6: [3, 3, 3],
  7: [3, 3, 3, 2],
  8: [3, 3, 3, 3],
  9: [3, 3, 3, 3, 2],
  10: [3, 3, 3, 3, 3],
  11: [3, 3, 3, 3, 3, 2],
  12: [3, 3, 3, 3, 3, 3],
  13: [3, 3, 3, 3, 3, 3, 2],
  14: [3, 3, 3, 3, 3, 3, 3],
  15: [3, 3, 3, 3, 3, 3, 3, 2],
  16: [3, 3, 3, 3, 3, 3, 3, 3],
  17: [3, 3, 3, 3, 3, 3, 3, 3, 2],
  18: [3, 3, 3, 3, 3, 3, 3, 3, 3],
  19: [3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
  20: [3, 3, 3, 3, 3, 3, 3, 3, 3, 1],
};

// Official Pathfinder 2e 4-Slot Spontaneous Caster Table (Sorcerer, Remaster Oracle)
const PF2E_FOUR_SLOT_CASTER_TABLE: Record<number, number[]> = {
  1: [3],
  2: [4],
  3: [4, 3],
  4: [4, 4],
  5: [4, 4, 3],
  6: [4, 4, 4],
  7: [4, 4, 4, 3],
  8: [4, 4, 4, 4],
  9: [4, 4, 4, 4, 3],
  10: [4, 4, 4, 4, 4],
  11: [4, 4, 4, 4, 4, 3],
  12: [4, 4, 4, 4, 4, 4],
  13: [4, 4, 4, 4, 4, 4, 3],
  14: [4, 4, 4, 4, 4, 4, 4],
  15: [4, 4, 4, 4, 4, 4, 4, 3],
  16: [4, 4, 4, 4, 4, 4, 4, 4],
  17: [4, 4, 4, 4, 4, 4, 4, 4, 3],
  18: [4, 4, 4, 4, 4, 4, 4, 4, 4],
  19: [4, 4, 4, 4, 4, 4, 4, 4, 4, 1],
  20: [4, 4, 4, 4, 4, 4, 4, 4, 4, 1],
};

// Official Pathfinder 2e Psychic Spell Slot Table (Dark Archive — 2 slots per rank + Amped Psi Cantrips)
const PF2E_PSYCHIC_CASTER_TABLE: Record<number, number[]> = {
  1: [1],
  2: [2],
  3: [2, 1],
  4: [2, 2],
  5: [2, 2, 1],
  6: [2, 2, 2],
  7: [2, 2, 2, 1],
  8: [2, 2, 2, 2],
  9: [2, 2, 2, 2, 1],
  10: [2, 2, 2, 2, 2],
  11: [2, 2, 2, 2, 2, 1],
  12: [2, 2, 2, 2, 2, 2],
  13: [2, 2, 2, 2, 2, 2, 1],
  14: [2, 2, 2, 2, 2, 2, 2],
  15: [2, 2, 2, 2, 2, 2, 2, 1],
  16: [2, 2, 2, 2, 2, 2, 2, 2],
  17: [2, 2, 2, 2, 2, 2, 2, 2, 1],
  18: [2, 2, 2, 2, 2, 2, 2, 2, 2],
  19: [2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
  20: [2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
};

// Official Pathfinder 2e Bounded Spellcaster Table (Magus, Summoner — 2 highest spell ranks)
function getPf2eBoundedSlots(level: number): Map<number, number> {
  const map = new Map<number, number>();
  const lvl = Math.max(1, Math.min(20, level));
  if (lvl === 1) {
    map.set(1, 1);
  } else if (lvl === 2) {
    map.set(1, 2);
  } else if (lvl === 3) {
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

const THIRD_CASTER_SUBCLASS_PATTERNS = [
  'eldritch knight',
  'arcane trickster',
];

function isThirdCasterSubclassName(subclassName?: string): boolean {
  if (!subclassName) return false;
  const lower = subclassName.toLowerCase();
  return THIRD_CASTER_SUBCLASS_PATTERNS.some((p) => lower.includes(p));
}

function mergeSlotMap(target: Map<number, number>, counts: number[]) {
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
export function computeEditionSpellSlots(
  system: GameSystem,
  classLevels: CharacterClassLevel[],
  existingSlots: SpellSlotState[] = []
): SpellSlotState[] {
  const slotTotals = new Map<number, number>();

  if (system === '5e-2014' || system === '5e-2024') {
    let effectiveStandardCasterLevel = 0;
    let warlockLevel = 0;

    // Count how many distinct non-Warlock spellcasting classes contribute slots (PHB p.164 multiclass rule)
    const activeStandardCasterClasses = classLevels.filter((cl) => {
      const clsOpt = CLASS_BY_ID.get(cl.classId);
      if (!clsOpt || cl.classId.endsWith('-warlock')) return false;
      const clampedLvl = Math.max(0, Math.min(20, cl.level));
      if (clsOpt.isFullCaster && clampedLvl >= 1) return true;
      if (clsOpt.isHalfCaster && clampedLvl >= (clsOpt.spellUnlockLevel ?? 1)) return true;
      if (isThirdCasterSubclassName(cl.subclassName) && clampedLvl >= 3) return true;
      return false;
    });
    const isMulticlassStandardCaster = activeStandardCasterClasses.length > 1;

    for (const cl of classLevels) {
      const clsOpt = CLASS_BY_ID.get(cl.classId);
      if (!clsOpt) continue;
      const clampedLvl = Math.max(0, Math.min(20, cl.level));
      if (cl.classId.endsWith('-warlock')) {
        warlockLevel += clampedLvl;
      } else if (clsOpt.isFullCaster) {
        effectiveStandardCasterLevel += clampedLvl;
      } else if (clsOpt.isHalfCaster) {
        const unlockLvl = clsOpt.spellUnlockLevel ?? 1;
        if (clampedLvl >= unlockLvl) {
          // Single-class Paladin/Ranger (L2+) and Artificer (all levels) & 5e-2024 always round UP;
          // 5e-2014 Paladin/Ranger only round DOWN when multiclassed with another spellcasting class (PHB p.164).
          const roundsUp =
            !isMulticlassStandardCaster ||
            system === '5e-2024' ||
            cl.classId === '5e14-artificer';
          effectiveStandardCasterLevel += roundsUp
            ? Math.ceil(clampedLvl / 2)
            : Math.floor(clampedLvl / 2);
        }
      } else if (isThirdCasterSubclassName(cl.subclassName) && clampedLvl >= 3) {
        // Single-class Eldritch Knight / Arcane Trickster rounds UP (L3=1, L4=2, L7=3, L10=4, L13=5, L16=6, L19=7);
        // Multiclass third-caster rounds DOWN per PHB p.164.
        effectiveStandardCasterLevel += isMulticlassStandardCaster
          ? Math.floor(clampedLvl / 3)
          : Math.ceil(clampedLvl / 3);
      }
    }

    if (effectiveStandardCasterLevel > 0) {
      const clamped = Math.max(1, Math.min(20, effectiveStandardCasterLevel));
      mergeSlotMap(slotTotals, FULL_CASTER_5E_TABLE[clamped] ?? [2]);
    }

    if (warlockLevel > 0) {
      const clampedWarlock = Math.max(1, Math.min(20, warlockLevel));
      const [pactLvl, pactCount] = WARLOCK_PACT_TABLE[clampedWarlock] ?? [1, 1];
      slotTotals.set(pactLvl, (slotTotals.get(pactLvl) ?? 0) + pactCount);
    }
  } else if (system === 'pf1e') {
    // PF1e tracks caster progressions independently per class; sum slots by spell level
    for (const cl of classLevels) {
      const clsOpt = CLASS_BY_ID.get(cl.classId);
      if (!clsOpt) continue;
      const clampedLvl = Math.max(1, Math.min(20, cl.level));
      if (clsOpt.isFullCaster) {
        mergeSlotMap(slotTotals, PF1E_FULL_CASTER_TABLE[clampedLvl] ?? [1]);
      } else if (clsOpt.isHalfCaster) {
        if ((clsOpt.spellUnlockLevel ?? 1) >= 4) {
          mergeSlotMap(slotTotals, PF1E_FOUR_LEVEL_CASTER_TABLE[clampedLvl] ?? []);
        } else {
          mergeSlotMap(slotTotals, PF1E_SIX_LEVEL_CASTER_TABLE[clampedLvl] ?? [1]);
        }
      }
    }
  } else if (system === 'pf2e') {
    for (const cl of classLevels) {
      const clsOpt = CLASS_BY_ID.get(cl.classId);
      if (!clsOpt) continue;
      const clampedLvl = Math.max(1, Math.min(20, cl.level));
      const profile = getPf2eProgressionProfile(cl.classId);
      if (profile.spellcastingMode === 'full-4') {
        mergeSlotMap(slotTotals, PF2E_FOUR_SLOT_CASTER_TABLE[clampedLvl] ?? [3]);
      } else if (profile.spellcastingMode === 'psychic-2') {
        mergeSlotMap(slotTotals, PF2E_PSYCHIC_CASTER_TABLE[clampedLvl] ?? [1]);
      } else if (profile.spellcastingMode === 'full-3') {
        mergeSlotMap(slotTotals, PF2E_FULL_CASTER_TABLE[clampedLvl] ?? [2]);
      } else if (profile.spellcastingMode === 'bounded') {
        const bounded = getPf2eBoundedSlots(clampedLvl);
        for (const [rank, count] of bounded.entries()) {
          slotTotals.set(rank, (slotTotals.get(rank) ?? 0) + count);
        }
      }
      // 'focus-only' and 'none' intentionally grant 0 standard spell slots
    }
  }

  return Array.from(slotTotals.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([level, max]) => {
      const prev = existingSlots.find((s) => s.level === level);
      return {
        level,
        max,
        used: prev ? Math.min(max, prev.used) : 0,
      };
    });
}
