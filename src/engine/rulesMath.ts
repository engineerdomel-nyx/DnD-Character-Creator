import type {
  AbilityKey,
  AoETemplate,
  CharacterSheet,
  GameSystem,
  MapToken,
  ProficiencyRank,
  SaveEntry,
  SkillEntry,
  SpellEntry,
  WeaponEntry,
} from '../types/ttrpg';

export const SYSTEM_LABELS: Record<GameSystem, string> = {
  '5e-2014': 'D&D 5e (2014)',
  '5e-2024': 'D&D 5.5 (2024)',
  pf1e: 'Pathfinder 1e',
  pf2e: 'Pathfinder 2e',
};

export const SYSTEM_SHORT_LABELS: Record<GameSystem, string> = {
  '5e-2014': '5e (2014)',
  '5e-2024': '5.5 (2024)',
  pf1e: 'PF1e',
  pf2e: 'PF2e',
};

export function getAbilityMod(score: number): number {
  return Math.floor((score - 10) / 2);
}

export function formatSigned(value: number): string {
  return value >= 0 ? `+${value}` : `${value}`;
}

export function get5eProficiencyBonus(level: number): number {
  const clamped = Math.max(1, Math.min(20, Math.floor(level)));
  return Math.ceil(clamped / 4) + 1;
}

export function getPf2eProficiencyBonus(
  rank: ProficiencyRank,
  level: number
): number {
  switch (rank) {
    case 'untrained':
      return 0;
    case 'trained':
      return 2 + level;
    case 'expert':
      return 4 + level;
    case 'master':
      return 6 + level;
    case 'legendary':
      return 8 + level;
  }
}

export function getConditionPenalty(
  char: Pick<CharacterSheet, 'system' | 'conditions'>,
  target: 'd20' | 'ac' | 'attack' | 'dex' | 'str' | 'speed'
): number {
  let penalty = 0;
  for (const cond of char.conditions) {
    const key = cond.name.toLowerCase();
    const val = Math.max(1, cond.value ?? 1);

    // Universal tactical & spell modifiers applicable across editions
    if (key === 'hasted' || key === 'haste') {
      if (target === 'ac') penalty += 2;
    } else if (key === 'shield of faith' || key === 'cover (half)' || key === 'half cover') {
      if (target === 'ac') penalty += 2;
    } else if (key === 'cover (3/4)' || key === 'three-quarters cover') {
      if (target === 'ac') penalty += 5;
    } else if (key === 'slowed' && char.system !== 'pf2e') {
      if (target === 'ac') penalty -= 2;
    } else if (key === 'ac bonus') {
      if (target === 'ac') penalty += val;
    } else if (key === 'ac penalty') {
      if (target === 'ac') penalty -= val;
    }

    if (char.system === 'pf2e') {
      if (key === 'frightened') {
        if (target === 'd20' || target === 'ac' || target === 'attack') {
          penalty -= val;
        }
      } else if (key === 'clumsy') {
        if (target === 'ac' || target === 'dex') penalty -= val;
      } else if (key === 'enfeebled') {
        if (target === 'str' || target === 'attack') penalty -= val;
      } else if (key === 'off-guard' || key === 'flat-footed') {
        if (target === 'ac') penalty -= 2;
      } else if (key === 'prone') {
        if (target === 'attack') penalty -= 2;
        if (target === 'ac') penalty -= 2;
      } else if (key === 'sickened') {
        if (target === 'd20' || target === 'ac' || target === 'attack') {
          penalty -= val;
        }
      }
    } else if (char.system === '5e-2024') {
      if (key === 'exhaustion') {
        if (target === 'd20' || target === 'attack') penalty -= val * 2;
        if (target === 'speed') penalty -= val * 5;
      }
    } else if (char.system === 'pf1e') {
      if (key === 'shaken' || key === 'sickened') {
        if (target === 'd20' || target === 'attack') penalty -= 2;
      } else if (key === 'fatigued') {
        if (target === 'str' || target === 'dex') penalty -= 1;
      } else if (key === 'prone') {
        if (target === 'attack') penalty -= 4;
      } else if (key === 'flat-footed' || key === 'off-guard') {
        if (target === 'ac') penalty -= 2;
      }
    }
  }
  return penalty;
}

export interface ComputedAcBreakdown {
  standard: number;
  touch?: number;
  flatFooted?: number;
  breakdown: string;
}

export function calculateArmorClass(char: CharacterSheet): ComputedAcBreakdown {
  const dexMod = getAbilityMod(char.abilities.dex);
  const cappedDex =
    char.armor.maxDex !== null ? Math.min(dexMod, char.armor.maxDex) : dexMod;
  const shield =
    char.system === 'pf2e'
      ? char.armor.shieldRaised
        ? char.armor.shieldBonus
        : 0
      : char.armor.shieldBonus;
  const acPenalty = getConditionPenalty(char, 'ac');

  if (char.system === 'pf2e') {
    const prof = getPf2eProficiencyBonus(char.armor.armorProficiency, char.level);
    const standard =
      10 +
      cappedDex +
      prof +
      char.armor.itemBonus +
      shield +
      acPenalty;
    return {
      standard,
      breakdown: `10 + DEX(${cappedDex}) + Prof(${prof}) + Armor(${char.armor.itemBonus})${shield ? ` + Shield(${shield})` : ''}${acPenalty ? ` + Cond(${acPenalty})` : ''}`,
    };
  }

  if (char.system === 'pf1e') {
    const armorBonus = Math.max(0, char.armor.baseAc - 10) + char.armor.itemBonus;
    const standard = 10 + armorBonus + cappedDex + shield + acPenalty;
    const touch = 10 + cappedDex + acPenalty;
    const flatFooted =
      10 + armorBonus + shield + Math.min(0, dexMod) + acPenalty;
    return {
      standard,
      touch,
      flatFooted,
      breakdown: `10 + Armor(${armorBonus}) + DEX(${cappedDex}) + Shield(${shield})`,
    };
  }

  // 5e (2014) and 5.5 (2024)
  const standard =
    char.armor.baseAc + cappedDex + shield + char.armor.itemBonus + acPenalty;
  return {
    standard,
    breakdown: `Base(${char.armor.baseAc}) + DEX(${cappedDex})${shield ? ` + Shield(${shield})` : ''}${char.armor.itemBonus ? ` + Magic(${char.armor.itemBonus})` : ''}`,
  };
}

export function calculateSkillBonus(
  char: CharacterSheet,
  skill: SkillEntry
): number {
  const abMod = getAbilityMod(char.abilities[skill.ability]);
  const misc = skill.miscBonus ?? 0;
  const condMod = getConditionPenalty(char, 'd20');

  if (char.system === 'pf2e') {
    return (
      abMod +
      getPf2eProficiencyBonus(skill.rank, char.level) +
      misc +
      condMod
    );
  }

  if (char.system === 'pf1e') {
    const ranks = skill.pf1Ranks ?? 0;
    const classBonus = skill.isClassSkill && ranks > 0 ? 3 : 0;
    return abMod + ranks + classBonus + misc + condMod;
  }

  // 5e-2014 & 5e-2024
  const pb = get5eProficiencyBonus(char.level);
  let profMult = 0;
  if (skill.rank === 'trained') profMult = 1;
  else if (skill.rank === 'expert' || skill.rank === 'master' || skill.rank === 'legendary')
    profMult = 2;

  return abMod + pb * profMult + misc + condMod;
}

export function calculateSaveBonus(
  char: CharacterSheet,
  save: SaveEntry
): number {
  const abMod = getAbilityMod(char.abilities[save.ability]);
  const misc = save.miscBonus ?? 0;
  const condMod = getConditionPenalty(char, 'd20');

  if (char.system === 'pf2e') {
    return (
      abMod +
      getPf2eProficiencyBonus(save.rank, char.level) +
      misc +
      condMod
    );
  }

  if (char.system === 'pf1e') {
    return (save.baseSave ?? 0) + abMod + misc + condMod;
  }

  // 5e-2014 & 5e-2024
  const pb = get5eProficiencyBonus(char.level);
  const profBonus = save.rank !== 'untrained' ? pb : 0;
  return abMod + profBonus + misc + condMod;
}

export interface AttackCalculation {
  primaryBonus: number;
  iterativeBonuses: number[];
  damageFormula: string;
  masteryOrTrait: string;
}

export function calculateWeaponAttack(
  char: CharacterSheet,
  weapon: WeaponEntry
): AttackCalculation {
  const strMod = getAbilityMod(char.abilities.str);
  const dexMod = getAbilityMod(char.abilities.dex);
  const chosenAbMod = weapon.isFinesse
    ? Math.max(strMod, dexMod)
    : getAbilityMod(char.abilities[weapon.ability]);
  const magic = weapon.magicBonus ?? 0;
  const condAttack = getConditionPenalty(char, 'attack');

  if (char.system === 'pf2e') {
    const prof = getPf2eProficiencyBonus(weapon.proficiencyRank, char.level);
    const primary = chosenAbMod + prof + magic + condAttack;
    const mapStep = weapon.isAgile ? 4 : 5;
    const damageMod = weapon.isRanged ? 0 : strMod;
    const dmgSuffix =
      damageMod + magic !== 0 ? formatSigned(damageMod + magic) : '';
    return {
      primaryBonus: primary,
      iterativeBonuses: [primary, primary - mapStep, primary - mapStep * 2],
      damageFormula: `${weapon.damageDice}${dmgSuffix} ${weapon.damageType}`,
      masteryOrTrait: weapon.isAgile ? 'Agile MAP (0/-4/-8)' : 'MAP (0/-5/-10)',
    };
  }

  if (char.system === 'pf1e') {
    const bab = char.bab ?? Math.floor(char.level * 0.75);
    const primary = bab + chosenAbMod + magic + condAttack;
    const iteratives: number[] = [primary];
    let currentBab = bab - 5;
    while (currentBab >= 1) {
      iteratives.push(currentBab + chosenAbMod + magic + condAttack);
      currentBab -= 5;
    }
    const dmgMod = (weapon.isRanged ? 0 : strMod) + magic;
    const dmgSuffix = dmgMod !== 0 ? formatSigned(dmgMod) : '';
    return {
      primaryBonus: primary,
      iterativeBonuses: iteratives,
      damageFormula: `${weapon.damageDice}${dmgSuffix} ${weapon.damageType}`,
      masteryOrTrait: `${weapon.critRange ?? '20'}/×${weapon.critMult ?? 2}`,
    };
  }

  // 5e-2014 & 5e-2024
  const pb = get5eProficiencyBonus(char.level);
  const prof = weapon.proficiencyRank !== 'untrained' ? pb : 0;
  const primary = chosenAbMod + prof + magic + condAttack;
  const dmgMod = chosenAbMod + magic;
  const dmgSuffix = dmgMod !== 0 ? formatSigned(dmgMod) : '';
  return {
    primaryBonus: primary,
    iterativeBonuses: [primary],
    damageFormula: `${weapon.damageDice}${dmgSuffix} ${weapon.damageType}`,
    masteryOrTrait:
      char.system === '5e-2024' && weapon.mastery
        ? `Mastery: ${weapon.mastery}`
        : weapon.isFinesse
          ? 'Finesse'
          : 'Standard',
  };
}

export interface SpellcastSummary {
  spellAttackBonus: number;
  spellSaveDc: number;
  casterLevel: number;
  concentrationBonus: number;
}

export function calculateSpellcastingStats(
  char: CharacterSheet
): SpellcastSummary {
  const castMod = getAbilityMod(char.abilities[char.castingAbility]);

  if (char.system === 'pf2e') {
    const prof = getPf2eProficiencyBonus(char.castingProficiency, char.level);
    return {
      spellAttackBonus: castMod + prof,
      spellSaveDc: 10 + castMod + prof,
      casterLevel: Math.ceil(char.level / 2),
      concentrationBonus: castMod + prof,
    };
  }

  if (char.system === 'pf1e') {
    const cl = char.level;
    return {
      spellAttackBonus: (char.bab ?? Math.floor(char.level * 0.75)) + castMod,
      spellSaveDc: 10 + 1 + castMod, // base for 1st-level; per-spell adds spell level
      casterLevel: cl,
      concentrationBonus: cl + castMod,
    };
  }

  const pb = get5eProficiencyBonus(char.level);
  const conMod = getAbilityMod(char.abilities.con);
  return {
    spellAttackBonus: pb + castMod,
    spellSaveDc: 8 + pb + castMod,
    casterLevel: char.level,
    concentrationBonus: conMod,
  };
}

export interface DiceExpressionParts {
  count: number;
  sides: number;
  flatBonus: number;
}

export function parseDiceExpression(expr: string): DiceExpressionParts {
  const cleaned = expr.replace(/\s+/g, '').toLowerCase();
  const match = cleaned.match(/^(\d+)d(\d+)([+-]\d+)?$/);
  if (!match) {
    return { count: 1, sides: 6, flatBonus: 0 };
  }
  return {
    count: parseInt(match[1], 10),
    sides: parseInt(match[2], 10),
    flatBonus: match[3] ? parseInt(match[3], 10) : 0,
  };
}

export interface CalculatedSpellCast {
  effectiveDc: number;
  spellAttackBonus: number;
  scaledDiceFormula: string;
  minTotal: number;
  avgTotal: number;
  maxTotal: number;
  castLevel: number;
  slotCost: number;
  notes: string;
}

export function calculateAutomatedSpellCast(
  char: CharacterSheet,
  spell: SpellEntry,
  castLevel: number,
  options: {
    potencyBonus?: number;
    targetSaveResistance?: 'normal' | 'resistant' | 'vulnerable';
  } = {}
): CalculatedSpellCast {
  const baseStats = calculateSpellcastingStats(char);
  const autoCantripRank =
    spell.baseLevel === 0 && char.system === 'pf2e'
      ? Math.max(1, Math.ceil(char.level / 2))
      : spell.baseLevel;
  const effectiveCastLevel =
    spell.baseLevel === 0
      ? autoCantripRank
      : Math.max(spell.baseLevel, castLevel);
  const potency = options.potencyBonus ?? 0;

  let effectiveDc = baseStats.spellSaveDc + potency;
  if (char.system === 'pf1e') {
    const castMod = getAbilityMod(char.abilities[char.castingAbility]);
    effectiveDc = 10 + effectiveCastLevel + castMod + potency;
  }

  const rawFormula = spell.damageDice ?? spell.healingDice ?? '';
  let scaledDiceFormula = rawFormula;
  let minTotal = 0;
  let avgTotal = 0;
  let maxTotal = 0;
  let notes = '';

  if (rawFormula) {
    const baseParts = parseDiceExpression(rawFormula);
    let totalCount = baseParts.count;
    let totalFlat = baseParts.flatBonus + potency;

    if (char.system === 'pf1e') {
      // PF1e scales with Caster Level (often 1d6 per caster level capped at 10d6, or +1 per 2 levels)
      const cap = spell.baseLevel <= 1 ? 5 : spell.baseLevel <= 3 ? 10 : 15;
      totalCount = Math.min(cap, Math.max(baseParts.count, char.level));
      notes = `Scaled by Caster Level ${char.level} (cap ${cap}d${baseParts.sides})`;
    } else if (spell.scalingDicePerLevel && effectiveCastLevel > (spell.baseLevel === 0 ? 1 : spell.baseLevel)) {
      const baseRef = spell.baseLevel === 0 ? 1 : spell.baseLevel;
      const step = spell.scalingStep ?? 1;
      const steps = Math.floor((effectiveCastLevel - baseRef) / step);
      const scaleParts = parseDiceExpression(spell.scalingDicePerLevel);
      if (steps > 0 && scaleParts.sides === baseParts.sides) {
        totalCount += steps * scaleParts.count;
        totalFlat += steps * scaleParts.flatBonus;
      }
      notes =
        char.system === 'pf2e'
          ? spell.baseLevel === 0
            ? `Auto-Heightened Cantrip (Rank ${effectiveCastLevel})`
            : `Heightened (+${effectiveCastLevel - baseRef} ranks)`
          : `Upcast at Level ${effectiveCastLevel}`;
    } else {
      notes =
        spell.baseLevel === 0
          ? 'Cantrip base scaling'
          : `Cast at base ${char.system === 'pf2e' ? 'Rank' : 'Level'} ${spell.baseLevel}`;
    }

    scaledDiceFormula = `${totalCount}d${baseParts.sides}${totalFlat !== 0 ? formatSigned(totalFlat) : ''}`;
    minTotal = totalCount * 1 + totalFlat;
    avgTotal = Math.round((totalCount * ((baseParts.sides + 1) / 2) + totalFlat) * 10) / 10;
    maxTotal = totalCount * baseParts.sides + totalFlat;

    if (options.targetSaveResistance === 'resistant') {
      minTotal = Math.floor(minTotal / 2);
      avgTotal = Math.floor(avgTotal / 2);
      maxTotal = Math.floor(maxTotal / 2);
      notes += ' · Halved by Resistance';
    } else if (options.targetSaveResistance === 'vulnerable') {
      minTotal *= 2;
      avgTotal *= 2;
      maxTotal *= 2;
      notes += ' · Doubled by Vulnerability';
    }
  } else {
    notes = 'Utility / Control spell (no direct damage dice)';
  }

  return {
    effectiveDc,
    spellAttackBonus: baseStats.spellAttackBonus + potency,
    scaledDiceFormula: scaledDiceFormula || 'Effect Only',
    minTotal,
    avgTotal,
    maxTotal,
    castLevel: effectiveCastLevel,
    slotCost: spell.baseLevel === 0 ? 0 : 1,
    notes,
  };
}

export type Pf2eDegreeOfSuccess =
  | 'Critical Success'
  | 'Success'
  | 'Failure'
  | 'Critical Failure';

export function evaluatePf2eDegreeOfSuccess(
  d20Die: number,
  total: number,
  dc: number
): Pf2eDegreeOfSuccess {
  let tier: number;
  if (total >= dc + 10) tier = 3;
  else if (total >= dc) tier = 2;
  else if (total <= dc - 10) tier = 0;
  else tier = 1;

  if (d20Die === 20) tier = Math.min(3, tier + 1);
  else if (d20Die === 1) tier = Math.max(0, tier - 1);

  switch (tier) {
    case 3:
      return 'Critical Success';
    case 2:
      return 'Success';
    case 1:
      return 'Failure';
    default:
      return 'Critical Failure';
  }
}

export function calculateGridDistanceFt(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  system: GameSystem
): number {
  const dx = Math.abs(x2 - x1);
  const dy = Math.abs(y2 - y1);

  if (system === '5e-2014' || system === '5e-2024') {
    // 5e default grid: each diagonal costs 5ft (Chebyshev distance * 5)
    return Math.max(dx, dy) * 5;
  }

  // Pathfinder 1e & 2e: alternating 5-10-5 diagonal movement
  const diagonals = Math.min(dx, dy);
  const straights = Math.abs(dx - dy);
  const diagCostFt = Math.floor(diagonals * 1.5) * 5;
  return (straights * 5) + diagCostFt;
}

export function getTokensInAoE(
  aoe: AoETemplate,
  tokens: MapToken[],
  system: GameSystem
): MapToken[] {
  const radiusSquares = aoe.sizeFt / 5;
  return tokens.filter((token) => {
    const cx = token.x + (token.sizeSquares - 1) / 2;
    const cy = token.y + (token.sizeSquares - 1) / 2;

    if (aoe.shape === 'sphere') {
      const distFt = calculateGridDistanceFt(
        aoe.originX,
        aoe.originY,
        Math.round(cx),
        Math.round(cy),
        system
      );
      return distFt <= aoe.sizeFt;
    }

    if (aoe.shape === 'cube') {
      const half = radiusSquares / 2;
      return (
        Math.abs(cx - aoe.originX) <= half &&
        Math.abs(cy - aoe.originY) <= half
      );
    }

    if (aoe.shape === 'cone') {
      const vx = aoe.targetX - aoe.originX;
      const vy = aoe.targetY - aoe.originY;
      const len = Math.hypot(vx, vy) || 1;
      const tx = cx - aoe.originX;
      const ty = cy - aoe.originY;
      const distSq = Math.hypot(tx, ty);
      if (distSq === 0) return false;
      if (distSq * 5 > aoe.sizeFt + 2.5) return false;
      const dot = (tx * vx + ty * vy) / (distSq * len);
      return dot >= Math.cos((53 * Math.PI) / 180); // 90-degree / 53-deg half cone
    }

    if (aoe.shape === 'line') {
      const vx = aoe.targetX - aoe.originX;
      const vy = aoe.targetY - aoe.originY;
      const len = Math.hypot(vx, vy) || 1;
      const ux = vx / len;
      const uy = vy / len;
      const px = cx - aoe.originX;
      const py = cy - aoe.originY;
      const proj = px * ux + py * uy;
      if (proj < 0 || proj * 5 > aoe.sizeFt) return false;
      const perpDist = Math.abs(px * -uy + py * ux);
      return perpDist <= 0.75;
    }

    return false;
  });
}

export function rollDiceFormula(formula: string): {
  rolls: number[];
  flatBonus: number;
  total: number;
} {
  const parts = parseDiceExpression(formula);
  const rolls: number[] = [];
  for (let i = 0; i < parts.count; i++) {
    rolls.push(Math.floor(Math.random() * parts.sides) + 1);
  }
  const sum = rolls.reduce((a, b) => a + b, 0) + parts.flatBonus;
  return { rolls, flatBonus: parts.flatBonus, total: sum };
}

export const SYSTEM_ABILITY_LABELS: Record<AbilityKey, string> = {
  str: 'STR',
  dex: 'DEX',
  con: 'CON',
  int: 'INT',
  wis: 'WIS',
  cha: 'CHA',
};
