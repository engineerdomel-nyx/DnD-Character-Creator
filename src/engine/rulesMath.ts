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
} from '../types/ttrpg.ts';
import {
  getPf2eProgressionProfile,
  resolvePf2eRankAtLevel,
} from '../data/pf2eClassesData.ts';
import { cryptoRandomFloat, rollUnbiasedDie } from './diceRandom.ts';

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

export interface Pf1eConditionEffects {
  attackMod: number;
  damageMod: number;
  saveMod: number;
  reflexExtraMod: number;
  skillMod: number;
  strDexSkillMod: number;
  perceptionMod: number;
  initMod: number;
  acMod: number;
  cmdMod: number;
  strScoreDelta: number;
  dexScoreDelta: number;
  losesDexToAc: boolean;
  helplessDexZero: boolean;
  halfSpeed: boolean;
  speedBonus: number;
  extraFullBabAttack: boolean;
  casterLevelPenalty: number;
  maxHpPenalty: number;
  verbalAsfBonus: number;
}

export function getPf1eConditionEffects(
  char: Pick<CharacterSheet, 'system' | 'conditions'>
): Pf1eConditionEffects {
  const eff: Pf1eConditionEffects = {
    attackMod: 0,
    damageMod: 0,
    saveMod: 0,
    reflexExtraMod: 0,
    skillMod: 0,
    strDexSkillMod: 0,
    perceptionMod: 0,
    initMod: 0,
    acMod: 0,
    cmdMod: 0,
    strScoreDelta: 0,
    dexScoreDelta: 0,
    losesDexToAc: false,
    helplessDexZero: false,
    halfSpeed: false,
    speedBonus: 0,
    extraFullBabAttack: false,
    casterLevelPenalty: 0,
    maxHpPenalty: 0,
    verbalAsfBonus: 0,
  };
  if (char.system !== 'pf1e') return eff;

  let hasFearPenalty = false;
  for (const cond of char.conditions) {
    const key = cond.name.toLowerCase();
    const val = Math.max(1, cond.value ?? 1);

    if (key === 'shaken' || key === 'frightened' || key === 'panicked') {
      // Fear penalties (-2) do not stack with each other; they escalate
      if (!hasFearPenalty) {
        eff.attackMod -= 2;
        eff.saveMod -= 2;
        eff.skillMod -= 2;
        hasFearPenalty = true;
      }
    } else if (key === 'sickened') {
      eff.attackMod -= 2;
      eff.damageMod -= 2;
      eff.saveMod -= 2;
      eff.skillMod -= 2;
    } else if (key === 'blinded') {
      eff.acMod -= 2;
      eff.losesDexToAc = true;
      eff.strDexSkillMod -= 4;
      eff.perceptionMod -= 4;
    } else if (key === 'cowering') {
      eff.acMod -= 2;
      eff.losesDexToAc = true;
    } else if (key === 'dazzled') {
      eff.attackMod -= 1;
      eff.perceptionMod -= 1;
    } else if (key === 'deafened') {
      eff.initMod -= 4;
      eff.perceptionMod -= 4;
      eff.verbalAsfBonus += 20;
    } else if (key === 'energy drained') {
      eff.attackMod -= val;
      eff.saveMod -= val;
      eff.skillMod -= val;
      eff.cmdMod -= val;
      eff.casterLevelPenalty += val;
      eff.maxHpPenalty += val * 5;
    } else if (key === 'entangled') {
      eff.attackMod -= 2;
      eff.dexScoreDelta -= 4;
      eff.halfSpeed = true;
    } else if (key === 'exhausted') {
      eff.strScoreDelta -= 6;
      eff.dexScoreDelta -= 6;
      eff.halfSpeed = true;
    } else if (key === 'fatigued') {
      eff.strScoreDelta -= 2;
      eff.dexScoreDelta -= 2;
    } else if (key === 'fascinated') {
      eff.perceptionMod -= 4;
    } else if (key === 'flat-footed' || key === 'off-guard') {
      eff.losesDexToAc = true;
    } else if (key === 'grappled') {
      eff.attackMod -= 2;
      eff.dexScoreDelta -= 4;
    } else if (key === 'helpless' || key === 'paralyzed' || key === 'unconscious' || key === 'petrified' || key === 'dying' || key === 'stable') {
      eff.helplessDexZero = true;
      eff.losesDexToAc = true;
    } else if (key === 'invisible') {
      eff.attackMod += 2;
    } else if (key === 'pinned') {
      eff.acMod -= 4;
      eff.losesDexToAc = true;
    } else if (key === 'prone') {
      eff.attackMod -= 4;
    } else if (key === 'stunned') {
      eff.acMod -= 2;
      eff.losesDexToAc = true;
    } else if (key === 'broken') {
      eff.attackMod -= 2;
      eff.damageMod -= 2;
    } else if (key === 'hasted' || key === 'haste') {
      eff.attackMod += 1;
      eff.acMod += 1;
      eff.reflexExtraMod += 1;
      eff.speedBonus += 30;
      eff.extraFullBabAttack = true;
    }
  }
  return eff;
}

export interface Pf2eConditionEffects {
  /** Highest general status penalty affecting all checks & DCs (max of Frightened, Sickened). */
  globalStatusPenalty: number;
  /** Non-stacking status penalty to DEX checks, Reflex, AC, DEX attacks (max of global, Clumsy, Encumbered). */
  dexStatusPenalty: number;
  /** Non-stacking status penalty to STR checks, STR melee attacks & damage (max of global, Enfeebled). */
  strStatusPenalty: number;
  /** Non-stacking status penalty to CON checks & Fortitude saves (max of global, Drained). */
  conStatusPenalty: number;
  /** Non-stacking status penalty to INT/WIS/CHA checks, Will, Perception, Spell Attack/DC (max of global, Stupefied). */
  mentalStatusPenalty: number;
  /** Total non-stacking status penalty to AC (includes Fatigued -1, Unconscious -4). */
  acStatusPenalty: number;
  /** Non-stacking circumstance penalty to AC (Off-Guard / Prone / Grabbed / Restrained / Paralyzed / Confused / Blinded / Unconscious => max 2). */
  acCircumstancePenalty: number;
  /** Non-stacking status penalties to each save (includes Fatigued -1, Unconscious -4 Ref). */
  fortStatusPenalty: number;
  refStatusPenalty: number;
  willStatusPenalty: number;
  /** Non-stacking status penalty to Perception checks & Perception-based Initiative. */
  perceptionStatusPenalty: number;
  /** Non-stacking extra minimum status penalty on skill checks (Fascinated => -2). */
  fascinatedSkillPenalty: number;
  /** Circumstance penalty to attack rolls (Prone => -2). */
  attackCircumstancePenalty: number;
  /** Status penalty to STR melee damage from Enfeebled X. */
  enfeebledDamagePenalty: number;
  /** Speed penalty in feet (Encumbered => 10 ft). */
  speedPenaltyFt: number;
  /** Valued trackers & state flags. */
  clumsyValue: number;
  doomedValue: number;
  drainedValue: number;
  drainedHpLoss: number;
  dyingValue: number;
  enfeebledValue: number;
  frightenedValue: number;
  sickenedValue: number;
  slowedValue: number;
  stunnedValue: number;
  stupefiedValue: number;
  woundedValue: number;
  persistentDamageValue: number;
  isOffGuard: boolean;
  isQuickened: boolean;
  isEncumbered: boolean;
  isIncapacitated: boolean;
  actionsPerTurn: number;
}

/**
 * Computes exact Pathfinder 2e Remaster non-stacking status & circumstance penalties
 * across all 42 official PF2e conditions.
 */
export function getPf2eConditionEffects(
  char: Pick<CharacterSheet, 'system' | 'conditions' | 'level'>
): Pf2eConditionEffects {
  const eff: Pf2eConditionEffects = {
    globalStatusPenalty: 0,
    dexStatusPenalty: 0,
    strStatusPenalty: 0,
    conStatusPenalty: 0,
    mentalStatusPenalty: 0,
    acStatusPenalty: 0,
    acCircumstancePenalty: 0,
    fortStatusPenalty: 0,
    refStatusPenalty: 0,
    willStatusPenalty: 0,
    perceptionStatusPenalty: 0,
    fascinatedSkillPenalty: 0,
    attackCircumstancePenalty: 0,
    enfeebledDamagePenalty: 0,
    speedPenaltyFt: 0,
    clumsyValue: 0,
    doomedValue: 0,
    drainedValue: 0,
    drainedHpLoss: 0,
    dyingValue: 0,
    enfeebledValue: 0,
    frightenedValue: 0,
    sickenedValue: 0,
    slowedValue: 0,
    stunnedValue: 0,
    stupefiedValue: 0,
    woundedValue: 0,
    persistentDamageValue: 0,
    isOffGuard: false,
    isQuickened: false,
    isEncumbered: false,
    isIncapacitated: false,
    actionsPerTurn: 3,
  };
  if (char.system !== 'pf2e') return eff;

  let isFatigued = false;
  let isBlinded = false;
  let isDeafened = false;
  let isFascinated = false;
  let isProne = false;
  let isUnconscious = false;
  let isParalyzedOrPetrified = false;

  for (const cond of char.conditions) {
    const key = cond.name.trim().toLowerCase();
    const val = Math.max(1, Math.floor(cond.value ?? 1));

    if (key === 'frightened') {
      eff.frightenedValue = Math.max(eff.frightenedValue, val);
    } else if (key === 'sickened') {
      eff.sickenedValue = Math.max(eff.sickenedValue, val);
    } else if (key === 'clumsy') {
      eff.clumsyValue = Math.max(eff.clumsyValue, val);
    } else if (key === 'enfeebled') {
      eff.enfeebledValue = Math.max(eff.enfeebledValue, val);
    } else if (key === 'drained') {
      eff.drainedValue = Math.max(eff.drainedValue, val);
    } else if (key === 'stupefied') {
      eff.stupefiedValue = Math.max(eff.stupefiedValue, val);
    } else if (key === 'doomed') {
      eff.doomedValue = Math.max(eff.doomedValue, val);
    } else if (key === 'dying') {
      eff.dyingValue = Math.max(eff.dyingValue, val);
      isUnconscious = true;
      eff.isOffGuard = true;
    } else if (key === 'wounded') {
      eff.woundedValue = Math.max(eff.woundedValue, val);
    } else if (key === 'slowed') {
      eff.slowedValue = Math.max(eff.slowedValue, val);
    } else if (key === 'stunned') {
      eff.stunnedValue = Math.max(eff.stunnedValue, val);
    } else if (key === 'persistent damage') {
      eff.persistentDamageValue = Math.max(eff.persistentDamageValue, val);
    } else if (key === 'quickened' || key === 'hasted' || key === 'haste') {
      eff.isQuickened = true;
    } else if (key === 'encumbered') {
      eff.isEncumbered = true;
      eff.clumsyValue = Math.max(eff.clumsyValue, 1);
      eff.speedPenaltyFt = Math.max(eff.speedPenaltyFt, 10);
    } else if (key === 'fatigued') {
      isFatigued = true;
    } else if (key === 'blinded') {
      isBlinded = true;
      eff.isOffGuard = true;
    } else if (key === 'deafened') {
      isDeafened = true;
    } else if (key === 'fascinated') {
      isFascinated = true;
    } else if (key === 'prone') {
      isProne = true;
      eff.isOffGuard = true;
    } else if (
      key === 'off-guard' ||
      key === 'flat-footed' ||
      key === 'grabbed' ||
      key === 'restrained' ||
      key === 'confused'
    ) {
      eff.isOffGuard = true;
    } else if (key === 'paralyzed' || key === 'petrified') {
      eff.isOffGuard = true;
      isParalyzedOrPetrified = true;
    } else if (key === 'unconscious') {
      isUnconscious = true;
      eff.isOffGuard = true;
    }
  }

  // PF2e Non-Stacking Rule: Only the HIGHEST penalty of each type (status / circumstance) applies!
  eff.globalStatusPenalty = Math.max(eff.frightenedValue, eff.sickenedValue);
  eff.dexStatusPenalty = Math.max(eff.globalStatusPenalty, eff.clumsyValue);
  eff.strStatusPenalty = Math.max(eff.globalStatusPenalty, eff.enfeebledValue);
  eff.conStatusPenalty = Math.max(eff.globalStatusPenalty, eff.drainedValue);
  eff.mentalStatusPenalty = Math.max(eff.globalStatusPenalty, eff.stupefiedValue);

  eff.acStatusPenalty = Math.max(
    eff.dexStatusPenalty,
    isFatigued ? 1 : 0,
    isUnconscious ? 4 : 0
  );
  eff.acCircumstancePenalty = eff.isOffGuard ? 2 : 0;

  eff.fortStatusPenalty = Math.max(eff.conStatusPenalty, isFatigued ? 1 : 0);
  eff.refStatusPenalty = Math.max(
    eff.dexStatusPenalty,
    isFatigued ? 1 : 0,
    isUnconscious ? 4 : 0
  );
  eff.willStatusPenalty = Math.max(eff.mentalStatusPenalty, isFatigued ? 1 : 0);

  eff.perceptionStatusPenalty = Math.max(
    eff.mentalStatusPenalty,
    isBlinded ? 4 : 0,
    isDeafened ? 2 : 0,
    isFascinated ? 2 : 0,
    isUnconscious ? 4 : 0
  );
  eff.fascinatedSkillPenalty = isFascinated ? 2 : 0;
  eff.attackCircumstancePenalty = isProne ? 2 : 0;
  eff.enfeebledDamagePenalty = eff.enfeebledValue;

  const clampedLevel = Math.max(1, Math.floor(char.level || 1));
  eff.drainedHpLoss = eff.drainedValue * clampedLevel;

  eff.isIncapacitated = isUnconscious || isParalyzedOrPetrified;
  if (eff.isIncapacitated) {
    eff.actionsPerTurn = 0;
  } else {
    const lostActions = Math.max(eff.slowedValue, eff.stunnedValue);
    eff.actionsPerTurn = Math.max(0, 3 - lostActions + (eff.isQuickened ? 1 : 0));
  }

  return eff;
}

export interface Pf2eCombatStats {
  perceptionBonus: number;
  perceptionRank: ProficiencyRank;
  initiativeBonus: number;
  classDc: number;
  classDcRank: ProficiencyRank;
  keyAbility: AbilityKey;
  effectiveMaxHp: number;
  drainedHpLoss: number;
  actionsPerTurn: number;
  encumberedBulk: number;
  maxBulk: number;
  focusCurrent: number;
  focusMax: number;
  dyingValue: number;
  woundedValue: number;
  doomedValue: number;
  maxDying: number;
  effectiveSpeed: number;
  conditions: Pf2eConditionEffects;
}

/**
 * Authoritative Pathfinder 2e Remaster derived combat summary:
 * Perception / Initiative, Class DC, Drained Max HP, Actions/Turn, Bulk, Focus Pool, and Dying/Wounded.
 */
export function calculatePf2eCombatStats(char: CharacterSheet): Pf2eCombatStats {
  const cond = getPf2eConditionEffects(char);
  const inferPf2eClassId = (): string => {
    const explicit = char.classLevels?.[0]?.classId ?? char.builderConfig?.classId;
    if (explicit) return explicit;
    const lowerName = (char.className ?? '').toLowerCase();
    const knownKeys = [
      'alchemist', 'animist', 'barbarian', 'bard', 'champion', 'cleric',
      'commander', 'druid', 'exemplar', 'fighter', 'guardian', 'gunslinger',
      'inventor', 'investigator', 'kineticist', 'magus', 'monk', 'oracle',
      'psychic', 'ranger', 'rogue', 'sorcerer', 'summoner', 'swashbuckler',
      'thaumaturge', 'witch', 'wizard',
    ];
    const matched = knownKeys.find((k) => lowerName.includes(k));
    return matched ? `pf2e-${matched}` : 'pf2e-fighter';
  };
  const primaryClassId = inferPf2eClassId();
  const profile = getPf2eProgressionProfile(primaryClassId);

  const percSkill = char.skills.find((s) => s.id === 'perception');
  const perceptionRank: ProficiencyRank =
    percSkill?.rank ??
    resolvePf2eRankAtLevel(profile.perception, char.level, 'trained');
  const wisMod = getAbilityMod(char.abilities.wis);
  const percProf = getPf2eProficiencyBonus(perceptionRank, char.level);
  const perceptionBonus =
    wisMod + percProf + (percSkill?.miscBonus ?? 0) - cond.perceptionStatusPenalty;

  const featsLower = (char.feats ?? []).map((f) => f.toLowerCase());
  const hasIncredibleInit = featsLower.some((f) => f.includes('incredible initiative'));
  const hasDiehard = featsLower.some((f) => f.includes('diehard'));
  const hasHeftyHauler = featsLower.some((f) => f.includes('hefty hauler'));

  const initiativeBonus = perceptionBonus + (hasIncredibleInit ? 2 : 0);

  // Determine Class Key Ability (matches official PF2e class key attributes)
  const keyAbility: AbilityKey = (() => {
    const cid = primaryClassId.toLowerCase();
    if (cid.includes('wizard') || cid.includes('witch') || cid.includes('alchemist') || cid.includes('investigator') || cid.includes('inventor') || cid.includes('commander')) return 'int';
    if (cid.includes('cleric') || cid.includes('druid') || cid.includes('animist')) return 'wis';
    if (cid.includes('bard') || cid.includes('sorcerer') || cid.includes('oracle') || cid.includes('summoner') || cid.includes('thaumaturge') || cid.includes('psychic')) return 'cha';
    if (cid.includes('kineticist')) return 'con';
    if (cid.includes('rogue') || cid.includes('ranger') || cid.includes('swashbuckler') || cid.includes('gunslinger') || cid.includes('monk')) return 'dex';
    return 'str';
  })();

  const classDcRank = resolvePf2eRankAtLevel(profile.classDc, char.level, 'trained');
  const classDc =
    10 +
    getAbilityMod(char.abilities[keyAbility]) +
    getPf2eProficiencyBonus(classDcRank, char.level) -
    cond.globalStatusPenalty;

  const strMod = getAbilityMod(char.abilities.str);
  const encumberedBulk = Math.max(1, 5 + strMod + (hasHeftyHauler ? 2 : 0));
  const maxBulk = Math.max(2, 10 + strMod + (hasHeftyHauler ? 2 : 0));

  const effectiveMaxHp = Math.max(1, char.hp.max - cond.drainedHpLoss);
  const maxDying = Math.max(1, 4 - cond.doomedValue + (hasDiehard ? 1 : 0));

  const focusMax = char.focusPoints?.max ?? 0;
  const focusCurrent = Math.min(focusMax, char.focusPoints?.current ?? 0);
  const effectiveSpeed = Math.max(0, char.speed - cond.speedPenaltyFt);

  return {
    perceptionBonus,
    perceptionRank,
    initiativeBonus,
    classDc,
    classDcRank,
    keyAbility,
    effectiveMaxHp,
    drainedHpLoss: cond.drainedHpLoss,
    actionsPerTurn: cond.actionsPerTurn,
    encumberedBulk,
    maxBulk,
    focusCurrent,
    focusMax,
    dyingValue: cond.dyingValue,
    woundedValue: cond.woundedValue,
    doomedValue: cond.doomedValue,
    maxDying,
    effectiveSpeed,
    conditions: cond,
  };
}

export interface Dnd5e2014ConditionEffects {
  exhaustionLevel: number;
  isConcentrating: boolean;
  isIncapacitated: boolean;
  speedZero: boolean;
  halfSpeed: boolean;
  halfMaxHp: boolean;
  disadvAbilityChecks: boolean;
  disadvAttacks: boolean;
  disadvSaves: boolean;
  autoFailStrDexSaves: boolean;
  isDead: boolean;
}

/**
 * Computes official D&D 5e (2014) PHB Appendix A condition & 6-tier Exhaustion effects.
 */
export function get5e2014ConditionEffects(
  char: Pick<CharacterSheet, 'system' | 'conditions'>
): Dnd5e2014ConditionEffects {
  const eff: Dnd5e2014ConditionEffects = {
    exhaustionLevel: 0,
    isConcentrating: false,
    isIncapacitated: false,
    speedZero: false,
    halfSpeed: false,
    halfMaxHp: false,
    disadvAbilityChecks: false,
    disadvAttacks: false,
    disadvSaves: false,
    autoFailStrDexSaves: false,
    isDead: false,
  };
  if (char.system !== '5e-2014') return eff;

  for (const cond of char.conditions) {
    const key = cond.name.toLowerCase();
    const val = Math.max(1, Math.min(6, cond.value ?? 1));
    if (key === 'exhaustion') {
      eff.exhaustionLevel = Math.max(eff.exhaustionLevel, val);
    } else if (key === 'concentrating' || key === 'concentration') {
      eff.isConcentrating = true;
    } else if (key === 'grappled') {
      eff.speedZero = true;
    } else if (key === 'restrained') {
      eff.speedZero = true;
      eff.disadvAttacks = true;
    } else if (key === 'poisoned' || key === 'frightened') {
      eff.disadvAbilityChecks = true;
      eff.disadvAttacks = true;
    } else if (key === 'blinded' || key === 'prone') {
      eff.disadvAttacks = true;
    } else if (key === 'incapacitated') {
      eff.isIncapacitated = true;
    } else if (key === 'paralyzed' || key === 'petrified' || key === 'stunned' || key === 'unconscious') {
      eff.isIncapacitated = true;
      eff.speedZero = true;
      eff.autoFailStrDexSaves = true;
    }
  }

  // Official 2014 6-Tier Cumulative Exhaustion Rules (PHB Appendix A)
  if (eff.exhaustionLevel >= 1) eff.disadvAbilityChecks = true;
  if (eff.exhaustionLevel >= 2) eff.halfSpeed = true;
  if (eff.exhaustionLevel >= 3) {
    eff.disadvAttacks = true;
    eff.disadvSaves = true;
  }
  if (eff.exhaustionLevel >= 4) eff.halfMaxHp = true;
  if (eff.exhaustionLevel >= 5) eff.speedZero = true;
  if (eff.exhaustionLevel >= 6) eff.isDead = true;

  // Becoming Incapacitated breaks Concentration
  if (eff.isIncapacitated) {
    eff.isConcentrating = false;
  }

  return eff;
}

function get5eClassLevelByKeyword(char: CharacterSheet, keyword: string): number {
  const kw = keyword.toLowerCase();
  if (char.classLevels && char.classLevels.length > 0) {
    return char.classLevels.reduce((sum, cl) => {
      if (cl.classId.toLowerCase().includes(kw) || cl.className.toLowerCase().includes(kw)) {
        return sum + cl.level;
      }
      return sum;
    }, 0);
  }
  return (char.className ?? '').toLowerCase().includes(kw) ? char.level : 0;
}

export interface Dnd5e2014CombatStats {
  proficiencyBonus: number;
  effectiveMaxHp: number;
  effectiveSpeed: number;
  initiativeBonus: number;
  auraOfProtectionBonus: number;
  jackOfAllTradesBonus: number;
  carryCapacityLb: number;
  hitDiceSummary: string;
  conditions: Dnd5e2014ConditionEffects;
}

export function calculate5e2014CombatStats(char: CharacterSheet): Dnd5e2014CombatStats {
  const cond = get5e2014ConditionEffects(char);
  const pb = get5eProficiencyBonus(char.level);
  const effectiveMaxHp = cond.halfMaxHp ? Math.max(1, Math.floor(char.hp.max / 2)) : char.hp.max;

  const barbLvl = get5eClassLevelByKeyword(char, 'barbarian');
  const monkLvl = get5eClassLevelByKeyword(char, 'monk');
  const bardLvl = get5eClassLevelByKeyword(char, 'bard');
  const paladinLvl = get5eClassLevelByKeyword(char, 'paladin');
  const featsLower = (char.feats ?? []).map((f) => f.toLowerCase());
  const subLower = (
    char.subclassName ??
    char.classLevels?.map((c) => c.subclassName ?? '').join(' ') ??
    char.className ??
    ''
  ).toLowerCase();

  // Base speed + Barbarian Fast Movement (L5+, non-heavy) + Monk Unarmored Movement (L2+, unarmored & no shield)
  let speed = char.speed + getConditionPenalty(char, 'speed');
  if (barbLvl >= 5 && char.armor.category !== 'heavy') {
    speed += 10;
  }
  if (monkLvl >= 2 && char.armor.category === 'unarmored' && (char.armor.shieldBonus ?? 0) === 0) {
    const monkSpeedBonus =
      monkLvl >= 18 ? 30 : monkLvl >= 14 ? 25 : monkLvl >= 10 ? 20 : monkLvl >= 6 ? 15 : 10;
    speed += monkSpeedBonus;
  }
  if (cond.speedZero) {
    speed = 0;
  } else if (cond.halfSpeed) {
    speed = Math.floor(speed / 2);
  }
  const effectiveSpeed = Math.max(0, speed);

  const jackOfAllTradesBonus = bardLvl >= 2 ? Math.floor(pb / 2) : 0;
  const auraOfProtectionBonus =
    paladinLvl >= 6 ? Math.max(1, getAbilityMod(char.abilities.cha)) : 0;

  let initiativeBonus =
    getAbilityMod(char.abilities.dex) +
    getConditionPenalty(char, 'init') +
    jackOfAllTradesBonus;
  if (featsLower.some((f) => f === 'alert' || f.startsWith('alert '))) {
    initiativeBonus += 5; // 5e (2014) Alert grants flat +5
  }
  if ((char.ancestry ?? '').toLowerCase().includes('harengon')) {
    initiativeBonus += pb;
  }
  if (subLower.includes('swashbuckler')) {
    initiativeBonus += getAbilityMod(char.abilities.cha);
  }
  if (subLower.includes('war magic')) {
    initiativeBonus += getAbilityMod(char.abilities.int);
  }
  if (subLower.includes('gloom stalker')) {
    initiativeBonus += getAbilityMod(char.abilities.wis);
  }

  const carryCapacityLb = Math.max(15, char.abilities.str * 15);
  const clsLower = (char.className ?? '').toLowerCase();
  const fallbackDie = clsLower.includes('barbarian')
    ? 12
    : clsLower.includes('fighter') ||
        clsLower.includes('paladin') ||
        clsLower.includes('ranger')
      ? 10
      : clsLower.includes('wizard') || clsLower.includes('sorcerer')
        ? 6
        : 8;
  const hitDiceSummary =
    char.classLevels && char.classLevels.length > 0
      ? char.classLevels.map((cl) => `${cl.level}d${cl.hitDie}`).join(' + ')
      : `${char.level}d${fallbackDie}`;

  return {
    proficiencyBonus: pb,
    effectiveMaxHp,
    effectiveSpeed,
    initiativeBonus,
    auraOfProtectionBonus,
    jackOfAllTradesBonus,
    carryCapacityLb,
    hitDiceSummary,
    conditions: cond,
  };
}

export interface Dnd5e2024ConditionEffects {
  exhaustionLevel: number;
  d20Penalty: number;
  speedPenaltyFt: number;
  isConcentrating: boolean;
  isIncapacitated: boolean;
  speedZero: boolean;
  disadvAttacks: boolean;
  disadvAbilityChecks: boolean;
  autoFailStrDexSaves: boolean;
  isDead: boolean;
}

/**
 * Computes official D&D 5.5e (2024 PHB) Rules Glossary condition & 6-level Exhaustion effects.
 * 2024 Exhaustion: -2 × level to all D20 Tests (attacks, ability checks, saves, initiative)
 * and -5 ft × level to Speed; Death at Exhaustion 6.
 */
export function get5e2024ConditionEffects(
  char: Pick<CharacterSheet, 'system' | 'conditions'>
): Dnd5e2024ConditionEffects {
  const eff: Dnd5e2024ConditionEffects = {
    exhaustionLevel: 0,
    d20Penalty: 0,
    speedPenaltyFt: 0,
    isConcentrating: false,
    isIncapacitated: false,
    speedZero: false,
    disadvAttacks: false,
    disadvAbilityChecks: false,
    autoFailStrDexSaves: false,
    isDead: false,
  };
  if (char.system !== '5e-2024') return eff;

  for (const cond of char.conditions) {
    const key = cond.name.toLowerCase();
    const val = Math.max(1, Math.min(6, cond.value ?? 1));
    if (key === 'exhaustion') {
      eff.exhaustionLevel = Math.max(eff.exhaustionLevel, val);
    } else if (key === 'concentrating' || key === 'concentration') {
      eff.isConcentrating = true;
    } else if (key === 'grappled') {
      eff.speedZero = true;
    } else if (key === 'restrained') {
      eff.speedZero = true;
      eff.disadvAttacks = true;
    } else if (key === 'poisoned' || key === 'frightened') {
      eff.disadvAbilityChecks = true;
      eff.disadvAttacks = true;
    } else if (key === 'blinded' || key === 'prone') {
      eff.disadvAttacks = true;
    } else if (key === 'incapacitated') {
      eff.isIncapacitated = true;
    } else if (
      key === 'paralyzed' ||
      key === 'petrified' ||
      key === 'stunned' ||
      key === 'unconscious'
    ) {
      eff.isIncapacitated = true;
      eff.speedZero = true;
      eff.autoFailStrDexSaves = true;
    }
  }

  // Official 2024 PHB Exhaustion: -2 per level to D20 Tests, -5 ft per level to Speed, Death at 6
  if (eff.exhaustionLevel > 0) {
    eff.d20Penalty = eff.exhaustionLevel * 2;
    eff.speedPenaltyFt = eff.exhaustionLevel * 5;
  }
  if (eff.exhaustionLevel >= 6) {
    eff.isDead = true;
  }

  // Becoming Incapacitated breaks Concentration
  if (eff.isIncapacitated) {
    eff.isConcentrating = false;
  }

  return eff;
}

export interface Dnd5e2024CombatStats {
  proficiencyBonus: number;
  effectiveSpeed: number;
  initiativeBonus: number;
  auraOfProtectionBonus: number;
  jackOfAllTradesBonus: number;
  isBloodied: boolean;
  carryCapacityLb: number;
  hitDiceSummary: string;
  conditions: Dnd5e2024ConditionEffects;
}

export function calculate5e2024CombatStats(char: CharacterSheet): Dnd5e2024CombatStats {
  const cond = get5e2024ConditionEffects(char);
  const pb = get5eProficiencyBonus(char.level);

  const barbLvl = get5eClassLevelByKeyword(char, 'barbarian');
  const monkLvl = get5eClassLevelByKeyword(char, 'monk');
  const rangerLvl = get5eClassLevelByKeyword(char, 'ranger');
  const bardLvl = get5eClassLevelByKeyword(char, 'bard');
  const paladinLvl = get5eClassLevelByKeyword(char, 'paladin');
  const featsLower = (char.feats ?? []).map((f) => f.toLowerCase());
  const subLower = (
    char.subclassName ??
    char.classLevels?.map((c) => c.subclassName ?? '').join(' ') ??
    char.className ??
    ''
  ).toLowerCase();

  // Base speed + Barbarian Fast Movement (L5+, non-heavy) + Ranger Roving (L6+, non-heavy)
  // + Monk Unarmored Movement (L2+, unarmored & no shield) - Exhaustion 5*N ft
  let speed = char.speed - cond.speedPenaltyFt;
  if (barbLvl >= 5 && char.armor.category !== 'heavy') {
    speed += 10;
  }
  if (rangerLvl >= 6 && char.armor.category !== 'heavy') {
    speed += 10;
  }
  if (
    monkLvl >= 2 &&
    char.armor.category === 'unarmored' &&
    (char.armor.shieldBonus ?? 0) === 0
  ) {
    const monkSpeedBonus =
      monkLvl >= 18 ? 30 : monkLvl >= 14 ? 25 : monkLvl >= 10 ? 20 : monkLvl >= 6 ? 15 : 10;
    speed += monkSpeedBonus;
  }
  if (cond.speedZero) {
    speed = 0;
  }
  const effectiveSpeed = Math.max(0, speed);

  // 2024 Bard Jack of All Trades applies to unproficient SKILL checks only (NOT Initiative)
  const jackOfAllTradesBonus = bardLvl >= 2 ? Math.floor(pb / 2) : 0;
  const auraOfProtectionBonus =
    paladinLvl >= 6 ? Math.max(1, getAbilityMod(char.abilities.cha)) : 0;

  // 2024 Initiative is a D20 Test: DEX - Exhaustion(2*N) + Alert(+PB) + Harengon(+PB) + Subclass bonuses
  let initiativeBonus =
    getAbilityMod(char.abilities.dex) - cond.d20Penalty;
  if (featsLower.some((f) => f === 'alert' || f.startsWith('alert '))) {
    initiativeBonus += pb; // 2024 PHB Alert Origin Feat grants +PB (not flat +5)
  }
  if ((char.ancestry ?? '').toLowerCase().includes('harengon')) {
    initiativeBonus += pb;
  }
  if (subLower.includes('swashbuckler')) {
    initiativeBonus += getAbilityMod(char.abilities.cha);
  }
  if (subLower.includes('war magic')) {
    initiativeBonus += getAbilityMod(char.abilities.int);
  }
  if (subLower.includes('gloom stalker')) {
    initiativeBonus += getAbilityMod(char.abilities.wis);
  }

  const isBloodied = char.hp.current <= Math.floor(char.hp.max / 2);
  const carryCapacityLb = Math.max(15, char.abilities.str * 15);
  const clsLower = (char.className ?? '').toLowerCase();
  const fallbackDie = clsLower.includes('barbarian')
    ? 12
    : clsLower.includes('fighter') ||
        clsLower.includes('paladin') ||
        clsLower.includes('ranger')
      ? 10
      : clsLower.includes('wizard') || clsLower.includes('sorcerer')
        ? 6
        : 8;
  const hitDiceSummary =
    char.classLevels && char.classLevels.length > 0
      ? char.classLevels.map((cl) => `${cl.level}d${cl.hitDie}`).join(' + ')
      : `${char.level}d${fallbackDie}`;

  return {
    proficiencyBonus: pb,
    effectiveSpeed,
    initiativeBonus,
    auraOfProtectionBonus,
    jackOfAllTradesBonus,
    isBloodied,
    carryCapacityLb,
    hitDiceSummary,
    conditions: cond,
  };
}

export function getConditionPenalty(
  char: Pick<CharacterSheet, 'system' | 'conditions'> & { level?: number },
  target: 'd20' | 'ac' | 'attack' | 'dex' | 'str' | 'speed' | 'save' | 'init' | 'damage'
): number {
  let penalty = 0;

  if (char.system === 'pf1e') {
    const pf1 = getPf1eConditionEffects(char);
    if (target === 'attack') penalty += pf1.attackMod;
    else if (target === 'damage') penalty += pf1.damageMod;
    else if (target === 'save') penalty += pf1.saveMod;
    else if (target === 'd20') penalty += pf1.skillMod;
    else if (target === 'ac') penalty += pf1.acMod;
    else if (target === 'init') penalty += pf1.initMod;
    else if (target === 'str') penalty += Math.floor(pf1.strScoreDelta / 2);
    else if (target === 'dex') penalty += Math.floor(pf1.dexScoreDelta / 2);
    else if (target === 'speed') penalty += pf1.speedBonus;
  } else if (char.system === 'pf2e') {
    const pf2 = getPf2eConditionEffects({
      system: char.system,
      conditions: char.conditions,
      level: char.level ?? 1,
    });
    if (target === 'ac') penalty -= pf2.acStatusPenalty + pf2.acCircumstancePenalty;
    else if (target === 'attack') penalty -= pf2.globalStatusPenalty + pf2.attackCircumstancePenalty;
    else if (target === 'd20') penalty -= pf2.globalStatusPenalty;
    else if (target === 'save') penalty -= pf2.globalStatusPenalty;
    else if (target === 'dex') penalty -= pf2.dexStatusPenalty;
    else if (target === 'str') penalty -= pf2.strStatusPenalty;
    else if (target === 'init') penalty -= pf2.perceptionStatusPenalty;
    else if (target === 'damage') penalty -= pf2.enfeebledDamagePenalty;
    else if (target === 'speed') penalty -= pf2.speedPenaltyFt;
  }

  for (const cond of char.conditions) {
    const key = cond.name.toLowerCase();
    const val = Math.max(1, cond.value ?? 1);

    // Universal tactical & spell modifiers applicable across editions
    if ((key === 'hasted' || key === 'haste') && char.system !== 'pf1e' && char.system !== 'pf2e') {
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

    if (char.system === '5e-2024') {
      if (key === 'exhaustion') {
        const clampedVal = Math.min(6, val);
        if (target === 'd20' || target === 'attack' || target === 'save' || target === 'init') {
          penalty -= clampedVal * 2;
        }
        if (target === 'speed') penalty -= clampedVal * 5;
      }
    }
  }
  return penalty;
}

const PF1E_ACP_SKILLS = new Set([
  'acrobatics',
  'climb',
  'disable-device',
  'escape-artist',
  'fly',
  'ride',
  'sleight-of-hand',
  'stealth',
  'swim',
]);

export function getPf1eArmorCheckPenalty(char: Pick<CharacterSheet, 'system' | 'armor'>): number {
  if (char.system !== 'pf1e') return 0;
  let acp = 0;
  if (char.armor.category === 'light') acp = -1;
  else if (char.armor.category === 'medium') acp = -3;
  else if (char.armor.category === 'heavy') acp = -6;
  // Masterwork / magic armor reduces ACP by 1 (minimum 0)
  if (acp < 0 && (char.armor.itemBonus ?? 0) > 0) {
    acp = Math.min(0, acp + 1);
  }
  if ((char.armor.shieldBonus ?? 0) >= 2) {
    acp -= 1;
  }
  return acp;
}

export function getPf1eArcaneSpellFailure(char: Pick<CharacterSheet, 'system' | 'armor' | 'conditions'>): number {
  if (char.system !== 'pf1e') return 0;
  let asf = 0;
  if (char.armor.category === 'light') asf = 10;
  else if (char.armor.category === 'medium') asf = 25;
  else if (char.armor.category === 'heavy') asf = 35;
  if ((char.armor.shieldBonus ?? 0) >= 2) asf += 15;
  else if ((char.armor.shieldBonus ?? 0) === 1) asf += 5;
  const pf1Cond = getPf1eConditionEffects(char);
  return Math.min(100, asf + pf1Cond.verbalAsfBonus);
}

export function getPf1eSizeMod(size?: string): { acAtk: number; cmbCmd: number } {
  switch ((size ?? 'Medium').toLowerCase()) {
    case 'fine':
      return { acAtk: 8, cmbCmd: -8 };
    case 'diminutive':
      return { acAtk: 4, cmbCmd: -4 };
    case 'tiny':
      return { acAtk: 2, cmbCmd: -2 };
    case 'small':
      return { acAtk: 1, cmbCmd: -1 };
    case 'large':
      return { acAtk: -1, cmbCmd: 1 };
    case 'huge':
      return { acAtk: -2, cmbCmd: 2 };
    case 'gargantuan':
      return { acAtk: -4, cmbCmd: 4 };
    case 'colossal':
      return { acAtk: -8, cmbCmd: 8 };
    default:
      return { acAtk: 0, cmbCmd: 0 };
  }
}

export interface Pf1eCombatStats {
  bab: number;
  iteratives: number[];
  cmb: number;
  cmd: number;
  flatFootedCmd: number;
  armorCheckPenalty: number;
  arcaneSpellFailure: number;
  casterLevel: number;
  concentrationBonus: number;
  sizeModAcAtk: number;
  sizeModCmbCmd: number;
  initiativeBonus: number;
  effectiveSpeed: number;
}

export function calculatePf1eCombatStats(char: CharacterSheet): Pf1eCombatStats {
  const pf1Cond = getPf1eConditionEffects(char);
  const bab = char.bab ?? Math.floor(char.level * 0.75);
  const iteratives: number[] = [bab];
  let curr = bab - 5;
  while (curr >= 1) {
    iteratives.push(curr);
    curr -= 5;
  }

  const effStr = Math.max(0, char.abilities.str + pf1Cond.strScoreDelta);
  const effDex = pf1Cond.helplessDexZero
    ? 0
    : Math.max(0, char.abilities.dex + pf1Cond.dexScoreDelta);
  const strMod = getAbilityMod(effStr);
  const dexMod = getAbilityMod(effDex);
  const sizeMod = getPf1eSizeMod(char.biographical?.size);

  const cmb = bab + strMod + sizeMod.cmbCmd + pf1Cond.attackMod;
  const cmdDex = pf1Cond.losesDexToAc ? Math.min(0, dexMod) : dexMod;
  const cmd = 10 + bab + strMod + cmdDex + sizeMod.cmbCmd + pf1Cond.cmdMod + (pf1Cond.acMod > 0 ? pf1Cond.acMod : 0);
  const flatFootedCmd = 10 + bab + strMod + Math.min(0, dexMod) + sizeMod.cmbCmd + pf1Cond.cmdMod;

  const casterLevel = Math.max(1, char.level - pf1Cond.casterLevelPenalty);
  const castMod = getAbilityMod(char.abilities[char.castingAbility]);
  const concentrationBonus = casterLevel + castMod;

  let effectiveSpeed = char.speed + Math.min(char.speed, pf1Cond.speedBonus);
  if (pf1Cond.halfSpeed) {
    effectiveSpeed = Math.max(5, Math.floor(effectiveSpeed / 2 / 5) * 5);
  }

  return {
    bab,
    iteratives,
    cmb,
    cmd,
    flatFootedCmd,
    armorCheckPenalty: getPf1eArmorCheckPenalty(char),
    arcaneSpellFailure: getPf1eArcaneSpellFailure(char),
    casterLevel,
    concentrationBonus,
    sizeModAcAtk: sizeMod.acAtk,
    sizeModCmbCmd: sizeMod.cmbCmd,
    initiativeBonus: dexMod + pf1Cond.initMod,
    effectiveSpeed,
  };
}

export function calculateEffectiveSpeed(char: CharacterSheet): number {
  if (char.system === 'pf1e') {
    return calculatePf1eCombatStats(char).effectiveSpeed;
  }
  if (char.system === 'pf2e') {
    return calculatePf2eCombatStats(char).effectiveSpeed;
  }
  if (char.system === '5e-2014') {
    return calculate5e2014CombatStats(char).effectiveSpeed;
  }
  if (char.system === '5e-2024') {
    return calculate5e2024CombatStats(char).effectiveSpeed;
  }
  const delta = getConditionPenalty(char, 'speed');
  return Math.max(0, char.speed + delta);
}

export function calculateInitiativeBonus(char: CharacterSheet): number {
  if (char.system === 'pf1e') {
    return calculatePf1eCombatStats(char).initiativeBonus;
  }
  if (char.system === 'pf2e') {
    return calculatePf2eCombatStats(char).initiativeBonus;
  }
  if (char.system === '5e-2014') {
    return calculate5e2014CombatStats(char).initiativeBonus;
  }
  if (char.system === '5e-2024') {
    return calculate5e2024CombatStats(char).initiativeBonus;
  }
  return getAbilityMod(char.abilities.dex) + getConditionPenalty(char, 'init');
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
    const pf1Cond = getPf1eConditionEffects(char);
    const effDex = pf1Cond.helplessDexZero
      ? 0
      : Math.max(0, char.abilities.dex + pf1Cond.dexScoreDelta);
    const effDexMod = getAbilityMod(effDex);
    const effCappedDex =
      char.armor.maxDex !== null
        ? Math.min(effDexMod, char.armor.maxDex)
        : effDexMod;
    const appliedDex = pf1Cond.losesDexToAc
      ? Math.min(0, effCappedDex)
      : effCappedDex;
    const sizeMod = getPf1eSizeMod(char.biographical?.size).acAtk;
    const armorBonus = Math.max(0, char.armor.baseAc - 10) + char.armor.itemBonus;
    const standard = 10 + armorBonus + appliedDex + shield + sizeMod + acPenalty;
    const touch = 10 + appliedDex + sizeMod + acPenalty;
    const flatFooted =
      10 + armorBonus + shield + Math.min(0, effDexMod) + sizeMod + acPenalty;
    return {
      standard,
      touch,
      flatFooted,
      breakdown: `10 + Armor(${armorBonus}) + DEX(${appliedDex}) + Shield(${shield})${sizeMod ? ` + Size(${sizeMod})` : ''}${acPenalty ? ` + Cond(${acPenalty})` : ''}`,
    };
  }

  // 5e (2014) and 5.5 (2024)
  let baseAc = char.armor.baseAc;
  let effectiveDex = cappedDex;
  let extraFeatureAc = 0;
  const extraParts: string[] = [];

  if (char.system === '5e-2014' || char.system === '5e-2024') {
    const isUnarmored = char.armor.category === 'unarmored';
    const hasDefenseStyle = char.features.some((f) =>
      f.name.toLowerCase().includes('fighting style: defense')
    );
    const isWarforged = (char.ancestry ?? '').toLowerCase().includes('warforged');
    const isTortle = (char.ancestry ?? '').toLowerCase().includes('tortle');
    const isDraconic = (
      char.subclassName ??
      char.classLevels?.map((cl) => cl.subclassName ?? '').join(' ') ??
      char.className ??
      ''
    )
      .toLowerCase()
      .includes('draconic');

    if (isUnarmored && baseAc <= 10) {
      let bestUnarmored = baseAc + effectiveDex;
      let bestLabel = '';
      if (get5eClassLevelByKeyword(char, 'barbarian') >= 1) {
        const barbAc = 10 + dexMod + getAbilityMod(char.abilities.con);
        if (barbAc > bestUnarmored) {
          bestUnarmored = barbAc;
          bestLabel = `Unarmored(10+DEX+CON)`;
        }
      }
      if (get5eClassLevelByKeyword(char, 'monk') >= 1 && shield === 0) {
        const monkAc = 10 + dexMod + getAbilityMod(char.abilities.wis);
        if (monkAc > bestUnarmored) {
          bestUnarmored = monkAc;
          bestLabel = `Unarmored(10+DEX+WIS)`;
        }
      }
      if (isDraconic) {
        if (char.system === '5e-2024') {
          // 2024 PHB Draconic Resilience: AC = 10 + DEX + CHA
          const dracAc = 10 + dexMod + getAbilityMod(char.abilities.cha);
          if (dracAc > bestUnarmored) {
            bestUnarmored = dracAc;
            bestLabel = `Draconic(10+DEX+CHA)`;
          }
        } else {
          // 2014 PHB Draconic Resilience: AC = 13 + DEX
          const dracAc = 13 + dexMod;
          if (dracAc > bestUnarmored) {
            bestUnarmored = dracAc;
            bestLabel = `Draconic(13+DEX)`;
          }
        }
      }
      if (isTortle) {
        if (17 > bestUnarmored) {
          bestUnarmored = 17;
          bestLabel = `Natural Armor(17)`;
        }
      }
      if (bestLabel) {
        baseAc = bestUnarmored;
        effectiveDex = 0;
        extraParts.push(bestLabel);
      }
    }

    if (!isUnarmored && hasDefenseStyle) {
      extraFeatureAc += 1;
      extraParts.push('Defense(+1)');
    }
    if (isWarforged) {
      extraFeatureAc += 1;
      extraParts.push('Integrated(+1)');
    }
  }

  const standard =
    baseAc + effectiveDex + shield + char.armor.itemBonus + extraFeatureAc + acPenalty;
  return {
    standard,
    breakdown: `${extraParts.length ? extraParts.join(' + ') : `Base(${baseAc}) + DEX(${effectiveDex})`}${shield ? ` + Shield(${shield})` : ''}${char.armor.itemBonus ? ` + Magic(${char.armor.itemBonus})` : ''}${acPenalty ? ` + Cond(${acPenalty})` : ''}`,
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
    const pf2Cond = getPf2eConditionEffects(char);
    let statusPen: number;
    if (skill.id === 'perception') {
      statusPen = pf2Cond.perceptionStatusPenalty;
    } else if (skill.ability === 'str') {
      statusPen = Math.max(pf2Cond.strStatusPenalty, pf2Cond.fascinatedSkillPenalty);
    } else if (skill.ability === 'dex') {
      statusPen = Math.max(pf2Cond.dexStatusPenalty, pf2Cond.fascinatedSkillPenalty);
    } else if (skill.ability === 'con') {
      statusPen = Math.max(pf2Cond.conStatusPenalty, pf2Cond.fascinatedSkillPenalty);
    } else {
      statusPen = Math.max(pf2Cond.mentalStatusPenalty, pf2Cond.fascinatedSkillPenalty);
    }
    return (
      abMod +
      getPf2eProficiencyBonus(skill.rank, char.level) +
      misc -
      statusPen
    );
  }

  if (char.system === 'pf1e') {
    const pf1Cond = getPf1eConditionEffects(char);
    const effAbilityScore =
      skill.ability === 'str'
        ? Math.max(0, char.abilities.str + pf1Cond.strScoreDelta)
        : skill.ability === 'dex'
          ? pf1Cond.helplessDexZero
            ? 0
            : Math.max(0, char.abilities.dex + pf1Cond.dexScoreDelta)
          : char.abilities[skill.ability];
    const effAbMod = getAbilityMod(effAbilityScore);
    const ranks = skill.pf1Ranks ?? 0;
    const classBonus = skill.isClassSkill && ranks > 0 ? 3 : 0;
    const acp = PF1E_ACP_SKILLS.has(skill.id) ? getPf1eArmorCheckPenalty(char) : 0;
    const strDexPenalty =
      skill.ability === 'str' || skill.ability === 'dex'
        ? pf1Cond.strDexSkillMod
        : 0;
    const percPenalty = skill.id === 'perception' ? pf1Cond.perceptionMod : 0;
    return (
      effAbMod +
      ranks +
      classBonus +
      acp +
      misc +
      condMod +
      strDexPenalty +
      percPenalty
    );
  }

  // 5e-2014 & 5e-2024
  const pb = get5eProficiencyBonus(char.level);
  let profBonus = 0;
  if (skill.rank === 'trained') profBonus = pb;
  else if (skill.rank === 'expert' || skill.rank === 'master' || skill.rank === 'legendary')
    profBonus = pb * 2;
  else if (
    (char.system === '5e-2014' || char.system === '5e-2024') &&
    get5eClassLevelByKeyword(char, 'bard') >= 2
  ) {
    // 5e (2014 & 2024) Bard Jack of All Trades: half PB (rounded down) to unproficient skill checks
    profBonus = Math.floor(pb / 2);
  }

  return abMod + profBonus + misc + condMod;
}

export function calculateSaveBonus(
  char: CharacterSheet,
  save: SaveEntry
): number {
  const abMod = getAbilityMod(char.abilities[save.ability]);
  const misc = save.miscBonus ?? 0;
  const condMod = getConditionPenalty(char, 'save');

  if (char.system === 'pf2e') {
    const pf2Cond = getPf2eConditionEffects(char);
    const saveStatusPen =
      save.id === 'fort'
        ? pf2Cond.fortStatusPenalty
        : save.id === 'ref'
          ? pf2Cond.refStatusPenalty
          : pf2Cond.willStatusPenalty;
    return (
      abMod +
      getPf2eProficiencyBonus(save.rank, char.level) +
      misc -
      saveStatusPen
    );
  }

  if (char.system === 'pf1e') {
    const pf1Cond = getPf1eConditionEffects(char);
    const effAbility =
      save.ability === 'dex'
        ? pf1Cond.helplessDexZero
          ? 0
          : Math.max(0, char.abilities.dex + pf1Cond.dexScoreDelta)
        : char.abilities[save.ability];
    const reflexBonus = save.id === 'ref' ? pf1Cond.reflexExtraMod : 0;
    return (save.baseSave ?? 0) + getAbilityMod(effAbility) + misc + condMod + reflexBonus;
  }

  // 5e-2014 & 5e-2024
  const pb = get5eProficiencyBonus(char.level);
  const profBonus = save.rank !== 'untrained' ? pb : 0;
  const auraBonus =
    (char.system === '5e-2014' || char.system === '5e-2024') &&
    get5eClassLevelByKeyword(char, 'paladin') >= 6
      ? Math.max(1, getAbilityMod(char.abilities.cha))
      : 0;
  return abMod + profBonus + auraBonus + misc + condMod;
}

export interface AttackCalculation {
  primaryBonus: number;
  iterativeBonuses: number[];
  damageExpression: string;
  damageFormula: string;
  damageMod: number;
  critMin: number;
  critMultiplier: number;
  critFormulaPreview: string;
  masteryOrTrait: string;
}

export function parseCritRangeMin(critRange?: string): number {
  if (!critRange) return 20;
  const match = critRange.match(/(\d+)/);
  if (!match) return 20;
  const parsed = parseInt(match[1], 10);
  if (!Number.isFinite(parsed)) return 20;
  return Math.max(2, Math.min(20, parsed));
}

function buildWeaponDamageDetails(
  rawDamageDice: string,
  dmgMod: number,
  system: GameSystem,
  critMult: number
): { damageExpression: string; critFormulaPreview: string } {
  const parsed = parseDiceFormula(rawDamageDice);
  if (!parsed.isValid) {
    const suffix = dmgMod !== 0 ? formatSigned(dmgMod) : '';
    const fallbackExpr = `${rawDamageDice.trim() || '1d6'}${suffix}`;
    return {
      damageExpression: fallbackExpr,
      critFormulaPreview:
        system === 'pf2e' ? `(${fallbackExpr})×2` : `${fallbackExpr} (×${critMult})`,
    };
  }

  const combinedFlat = parsed.flatBonus + dmgMod;
  const damageExpression = formatDiceFormula(parsed.terms, combinedFlat);

  if (system === 'pf2e') {
    return {
      damageExpression,
      critFormulaPreview: `(${damageExpression})×2`,
    };
  }

  if (system === 'pf1e') {
    if (parsed.terms.length === 0) {
      return {
        damageExpression,
        critFormulaPreview: String(combinedFlat * critMult),
      };
    }
    const critTerms: DiceTerm[] = parsed.terms.map((term, idx) =>
      idx === 0 ? { ...term, count: term.count * critMult } : { ...term }
    );
    return {
      damageExpression,
      critFormulaPreview: formatDiceFormula(critTerms, combinedFlat * critMult),
    };
  }

  // D&D 5e (2014) & D&D 5.5 (2024): double all damage dice, flat bonus added once
  if (parsed.terms.length === 0) {
    return {
      damageExpression,
      critFormulaPreview: String(combinedFlat * 2),
    };
  }
  const critTerms: DiceTerm[] = parsed.terms.map((term) => ({
    ...term,
    count: term.count * 2,
  }));
  return {
    damageExpression,
    critFormulaPreview: formatDiceFormula(critTerms, combinedFlat),
  };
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
    const pf2Cond = getPf2eConditionEffects(char);
    const usesDex =
      weapon.isRanged ||
      weapon.ability === 'dex' ||
      (weapon.isFinesse && dexMod >= strMod);
    const atkStatusPen = usesDex
      ? pf2Cond.dexStatusPenalty
      : weapon.ability === 'str'
        ? pf2Cond.strStatusPenalty
        : pf2Cond.mentalStatusPenalty;
    const totalAtkPenalty = atkStatusPen + pf2Cond.attackCircumstancePenalty;
    const prof = getPf2eProficiencyBonus(weapon.proficiencyRank, char.level);
    const primary = chosenAbMod + prof + magic - totalAtkPenalty;
    const mapStep = weapon.isAgile ? 4 : 5;
    const dmgMod =
      (weapon.isRanged ? 0 : strMod - pf2Cond.enfeebledDamagePenalty) + magic;
    const { damageExpression, critFormulaPreview } = buildWeaponDamageDetails(
      weapon.damageDice,
      dmgMod,
      'pf2e',
      2
    );
    return {
      primaryBonus: primary,
      iterativeBonuses: [primary, primary - mapStep, primary - mapStep * 2],
      damageExpression,
      damageFormula: `${damageExpression} ${weapon.damageType}`,
      damageMod: dmgMod,
      critMin: 20,
      critMultiplier: 2,
      critFormulaPreview,
      masteryOrTrait: weapon.isAgile ? 'Agile MAP (0/-4/-8)' : 'MAP (0/-5/-10)',
    };
  }

  if (char.system === 'pf1e') {
    const pf1Cond = getPf1eConditionEffects(char);
    const effStrMod = getAbilityMod(Math.max(0, char.abilities.str + pf1Cond.strScoreDelta));
    const effDexMod = getAbilityMod(
      pf1Cond.helplessDexZero ? 0 : Math.max(0, char.abilities.dex + pf1Cond.dexScoreDelta)
    );
    const effChosenAbMod = weapon.isFinesse
      ? Math.max(effStrMod, effDexMod)
      : weapon.ability === 'str'
        ? effStrMod
        : weapon.ability === 'dex'
          ? effDexMod
          : getAbilityMod(char.abilities[weapon.ability]);
    const sizeAtk = getPf1eSizeMod(char.biographical?.size).acAtk;
    const bab = char.bab ?? Math.floor(char.level * 0.75);
    const primary = bab + effChosenAbMod + magic + sizeAtk + condAttack;
    const iteratives: number[] = [primary];
    if (pf1Cond.extraFullBabAttack) {
      iteratives.push(primary);
    }
    let currentBab = bab - 5;
    while (currentBab >= 1) {
      iteratives.push(currentBab + effChosenAbMod + magic + sizeAtk + condAttack);
      currentBab -= 5;
    }
    const dmgMod = (weapon.isRanged ? 0 : effStrMod) + magic + pf1Cond.damageMod;
    const critMult = Math.max(2, Math.floor(weapon.critMult ?? 2));
    const critMin = parseCritRangeMin(weapon.critRange);
    const { damageExpression, critFormulaPreview } = buildWeaponDamageDetails(
      weapon.damageDice,
      dmgMod,
      'pf1e',
      critMult
    );
    return {
      primaryBonus: primary,
      iterativeBonuses: iteratives,
      damageExpression,
      damageFormula: `${damageExpression} ${weapon.damageType}`,
      damageMod: dmgMod,
      critMin,
      critMultiplier: critMult,
      critFormulaPreview,
      masteryOrTrait: `${weapon.critRange ?? '20'}/×${critMult}`,
    };
  }

  // 5e-2014 & 5e-2024
  const pb = get5eProficiencyBonus(char.level);
  const prof = weapon.proficiencyRank !== 'untrained' ? pb : 0;
  const primary = chosenAbMod + prof + magic + condAttack;
  const dmgMod = chosenAbMod + magic;
  const critMin = parseCritRangeMin(weapon.critRange);
  const { damageExpression, critFormulaPreview } = buildWeaponDamageDetails(
    weapon.damageDice,
    dmgMod,
    char.system,
    2
  );
  return {
    primaryBonus: primary,
    iterativeBonuses: [primary],
    damageExpression,
    damageFormula: `${damageExpression} ${weapon.damageType}`,
    damageMod: dmgMod,
    critMin,
    critMultiplier: 2,
    critFormulaPreview,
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
    const pf2Cond = getPf2eConditionEffects(char);
    const prof = getPf2eProficiencyBonus(char.castingProficiency, char.level);
    const pen = pf2Cond.mentalStatusPenalty;
    return {
      spellAttackBonus: castMod + prof - pen,
      spellSaveDc: 10 + castMod + prof - pen,
      casterLevel: Math.ceil(char.level / 2),
      concentrationBonus: castMod + prof - pen,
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

export interface DiceTerm {
  sign: 1 | -1;
  count: number;
  sides: number;
}

export interface ParsedDiceFormula {
  terms: DiceTerm[];
  flatBonus: number;
  isValid: boolean;
}

export interface DiceExpressionParts {
  count: number;
  sides: number;
  flatBonus: number;
}

export function parseDiceFormula(expr: string): ParsedDiceFormula {
  if (!expr || !expr.trim()) {
    return { terms: [], flatBonus: 0, isValid: false };
  }

  // Strip parenthetical annotations like "(1d10 versatile)" and normalize unicode minus
  const normalized = expr
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[−–]/g, '-')
    .toLowerCase();

  const terms: DiceTerm[] = [];
  let flatBonus = 0;
  let matchedAny = false;

  const tokenRegex = /([+-])?\s*(?:(\d*)d(\d+)|(\d+)(?![a-z%×]))/gi;
  let match: RegExpExecArray | null;
  while ((match = tokenRegex.exec(normalized)) !== null) {
    const sign: 1 | -1 = match[1] === '-' ? -1 : 1;
    if (match[3] !== undefined) {
      const count = match[2] ? parseInt(match[2], 10) : 1;
      const sides = parseInt(match[3], 10);
      if (count > 0 && sides > 0) {
        terms.push({ sign, count, sides });
        matchedAny = true;
      }
    } else if (match[4] !== undefined) {
      const flat = parseInt(match[4], 10);
      if (Number.isFinite(flat)) {
        flatBonus += sign * flat;
        matchedAny = true;
      }
    }
  }

  return { terms, flatBonus, isValid: matchedAny };
}

export function formatDiceFormula(
  terms: DiceTerm[],
  flatBonus: number
): string {
  const parts: string[] = [];
  for (const term of terms) {
    const token = `${term.count}d${term.sides}`;
    if (parts.length === 0) {
      parts.push(term.sign < 0 ? `-${token}` : token);
    } else {
      parts.push(term.sign < 0 ? `-${token}` : `+${token}`);
    }
  }

  if (flatBonus !== 0) {
    if (parts.length === 0) {
      parts.push(String(flatBonus));
    } else {
      parts.push(formatSigned(flatBonus));
    }
  }

  return parts.length > 0 ? parts.join('') : '0';
}

export function getDiceFormulaStats(expr: string): {
  min: number;
  avg: number;
  max: number;
} {
  const parsed = parseDiceFormula(expr);
  if (!parsed.isValid) {
    return { min: 0, avg: 0, max: 0 };
  }
  let min = parsed.flatBonus;
  let avg = parsed.flatBonus;
  let max = parsed.flatBonus;
  for (const term of parsed.terms) {
    if (term.sign > 0) {
      min += term.count * 1;
      max += term.count * term.sides;
      avg += term.count * ((term.sides + 1) / 2);
    } else {
      min -= term.count * term.sides;
      max -= term.count * 1;
      avg -= term.count * ((term.sides + 1) / 2);
    }
  }
  return {
    min,
    avg: Math.round(avg * 10) / 10,
    max,
  };
}

export function parseDiceExpression(expr: string): DiceExpressionParts {
  const parsed = parseDiceFormula(expr);
  if (!parsed.isValid || parsed.terms.length === 0) {
    return { count: 1, sides: 6, flatBonus: 0 };
  }
  const primary = parsed.terms[0];
  return {
    count: primary.count,
    sides: primary.sides,
    flatBonus: parsed.flatBonus,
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
    const parsedBase = parseDiceFormula(rawFormula);
    const terms: DiceTerm[] =
      parsedBase.isValid && parsedBase.terms.length > 0
        ? parsedBase.terms.map((t) => ({ ...t }))
        : [{ sign: 1, count: 1, sides: 6 }];
    let totalFlat = (parsedBase.isValid ? parsedBase.flatBonus : 0) + potency;

    if (char.system === 'pf1e') {
      // PF1e scales with Caster Level (often 1d6 per caster level capped at 10d6, or +1 per 2 levels)
      const cap = spell.baseLevel <= 1 ? 5 : spell.baseLevel <= 3 ? 10 : 15;
      terms[0].count = Math.min(cap, Math.max(terms[0].count, char.level));
      notes = `Scaled by Caster Level ${char.level} (cap ${cap}d${terms[0].sides})`;
    } else if (
      spell.scalingDicePerLevel &&
      effectiveCastLevel > (spell.baseLevel === 0 ? 1 : spell.baseLevel)
    ) {
      const baseRef = spell.baseLevel === 0 ? 1 : spell.baseLevel;
      const step = spell.scalingStep ?? 1;
      const steps = Math.floor((effectiveCastLevel - baseRef) / step);
      const parsedScale = parseDiceFormula(spell.scalingDicePerLevel);
      if (steps > 0 && parsedScale.isValid) {
        for (const sTerm of parsedScale.terms) {
          const matching = terms.find(
            (t) => t.sides === sTerm.sides && t.sign === sTerm.sign
          );
          if (matching) {
            matching.count += steps * sTerm.count;
          } else {
            terms.push({
              sign: sTerm.sign,
              count: steps * sTerm.count,
              sides: sTerm.sides,
            });
          }
        }
        totalFlat += steps * parsedScale.flatBonus;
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

    scaledDiceFormula = formatDiceFormula(terms, totalFlat);
    const stats = getDiceFormulaStats(scaledDiceFormula);
    minTotal = stats.min;
    avgTotal = stats.avg;
    maxTotal = stats.max;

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

export interface DiceRollResult {
  formula: string;
  rolls: number[];
  flatBonus: number;
  total: number;
}

export interface DamageRollResult extends DiceRollResult {
  isCritical: boolean;
  critMultiplier: number;
  ruleSummary: string;
}

function rollDie(sides: number, rng?: () => number): number {
  return rollUnbiasedDie(sides, rng);
}

export function rollDiceFormula(
  formula: string,
  rng?: () => number
): DiceRollResult {
  const parsed = parseDiceFormula(formula);
  if (!parsed.isValid) {
    const fallbackDie = rollDie(6, rng);
    return {
      formula: '1d6',
      rolls: [fallbackDie],
      flatBonus: 0,
      total: fallbackDie,
    };
  }

  const rolls: number[] = [];
  let diceSum = 0;
  for (const term of parsed.terms) {
    for (let i = 0; i < term.count; i++) {
      const value = rollDie(term.sides, rng);
      rolls.push(term.sign < 0 ? -value : value);
      diceSum += term.sign * value;
    }
  }

  const total = diceSum + parsed.flatBonus;
  return {
    formula: formatDiceFormula(parsed.terms, parsed.flatBonus),
    rolls,
    flatBonus: parsed.flatBonus,
    total,
  };
}

/**
 * Rolls weapon or spell damage according to the active edition's official rules:
 * - D&D 5e (2014) & D&D 5.5 (2024): Crits double all damage dice (flat modifiers added once; flat-only attacks double total).
 * - Pathfinder 2e: Crits roll normal damage (dice + flat modifiers) and double the total (×2).
 * - Pathfinder 1e: Crits multiply the primary weapon dice and flat modifiers by critMult (×2/×3/×4), while extra elemental dice (e.g. Flaming +1d6) roll once.
 */
export function rollDamageFormula(
  formula: string,
  system: GameSystem,
  options: {
    isCritical?: boolean;
    critMultiplier?: number;
    rng?: () => number;
    minimumOne?: boolean;
  } = {}
): DamageRollResult {
  const rng = options.rng ?? cryptoRandomFloat;
  const isCritical = Boolean(options.isCritical);
  const minimumFloor = options.minimumOne ? 1 : 0;
  const parsed = parseDiceFormula(formula);

  if (!parsed.isValid) {
    const base = rollDiceFormula(formula, rng);
    if (!isCritical) {
      return {
        ...base,
        total: Math.max(minimumFloor, base.total),
        isCritical: false,
        critMultiplier: 1,
        ruleSummary: 'Normal Damage',
      };
    }
    const mult = system === 'pf1e' ? Math.max(2, Math.floor(options.critMultiplier ?? 2)) : 2;
    const extra = rollDiceFormula(formula, rng);
    const total =
      system === 'pf2e'
        ? Math.max(minimumFloor, base.total * 2)
        : Math.max(minimumFloor, base.total + extra.total);
    return {
      formula: system === 'pf2e' ? `(${base.formula})×2` : `${base.formula} (Crit ×${mult})`,
      rolls: system === 'pf2e' ? base.rolls : [...base.rolls, ...extra.rolls],
      flatBonus: base.flatBonus,
      total,
      isCritical: true,
      critMultiplier: mult,
      ruleSummary: `Critical Hit (×${mult})`,
    };
  }

  if (!isCritical) {
    const normal = rollDiceFormula(formula, rng);
    return {
      ...normal,
      total: Math.max(minimumFloor, normal.total),
      isCritical: false,
      critMultiplier: 1,
      ruleSummary: 'Normal Damage',
    };
  }

  if (system === 'pf2e') {
    const base = rollDiceFormula(formula, rng);
    const baseTotal = Math.max(minimumFloor, base.total);
    return {
      formula: `(${base.formula})×2`,
      rolls: base.rolls,
      flatBonus: base.flatBonus,
      total: baseTotal * 2,
      isCritical: true,
      critMultiplier: 2,
      ruleSummary: 'Critical Hit (2× Total Damage)',
    };
  }

  if (system === 'pf1e') {
    const mult = Math.max(2, Math.floor(options.critMultiplier ?? 2));
    if (parsed.terms.length === 0) {
      const doubledFlat = Math.max(minimumFloor, parsed.flatBonus * mult);
      return {
        formula: `${parsed.flatBonus}×${mult}`,
        rolls: [],
        flatBonus: parsed.flatBonus * mult,
        total: doubledFlat,
        isCritical: true,
        critMultiplier: mult,
        ruleSummary: `Critical Hit (×${mult})`,
      };
    }

    const critTerms: DiceTerm[] = parsed.terms.map((term, idx) =>
      idx === 0 ? { ...term, count: term.count * mult } : { ...term }
    );
    const critFlat = parsed.flatBonus * mult;
    const critFormula = formatDiceFormula(critTerms, critFlat);
    const rolled = rollDiceFormula(critFormula, rng);
    return {
      ...rolled,
      total: Math.max(minimumFloor, rolled.total),
      isCritical: true,
      critMultiplier: mult,
      ruleSummary:
        parsed.terms.length > 1
          ? `Critical Hit (×${mult} base & mod, bonus dice 1×)`
          : `Critical Hit (×${mult})`,
    };
  }

  // D&D 5e (2014) & D&D 5.5 (2024)
  if (parsed.terms.length === 0) {
    const doubledFlat = Math.max(minimumFloor, parsed.flatBonus * 2);
    return {
      formula: `${parsed.flatBonus}×2`,
      rolls: [],
      flatBonus: parsed.flatBonus * 2,
      total: doubledFlat,
      isCritical: true,
      critMultiplier: 2,
      ruleSummary: 'Critical Hit (2× Damage)',
    };
  }

  const critTerms: DiceTerm[] = parsed.terms.map((term) => ({
    ...term,
    count: term.count * 2,
  }));
  const critFormula = formatDiceFormula(critTerms, parsed.flatBonus);
  const rolled = rollDiceFormula(critFormula, rng);
  return {
    ...rolled,
    total: Math.max(minimumFloor, rolled.total),
    isCritical: true,
    critMultiplier: 2,
    ruleSummary: 'Critical Hit (2× Dice)',
  };
}

export function rollWeaponDamage(
  char: CharacterSheet,
  weapon: WeaponEntry,
  options: { isCritical?: boolean; rng?: () => number } = {}
): DamageRollResult {
  const calc = calculateWeaponAttack(char, weapon);
  return rollDamageFormula(calc.damageExpression, char.system, {
    isCritical: options.isCritical,
    critMultiplier: calc.critMultiplier,
    rng: options.rng,
    minimumOne: char.system === 'pf1e' || char.system === 'pf2e',
  });
}

export const SYSTEM_ABILITY_LABELS: Record<AbilityKey, string> = {
  str: 'STR',
  dex: 'DEX',
  con: 'CON',
  int: 'INT',
  wis: 'WIS',
  cha: 'CHA',
};
