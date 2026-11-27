import type {
  ClassOption,
  RaceSpeciesOption,
  SubclassOption,
} from '../data/characterBuilderData.ts';
import {
  ALL_FEAT_OPTIONS,
  ALL_FIGHTING_STYLES,
  ALL_WEAPON_MASTERIES,
  type FeatOption,
} from '../data/featsData.ts';
import {
  getClassProgressionFeatures,
  type ClassLevelFeatureSpec,
} from '../data/levelUpData.ts';
import { getPf2eProgressionProfile } from '../data/pf2eClassesData.ts';
import type {
  AbilityKey,
  AbilityScores,
  GameSystem,
  SpellEntry,
} from '../types/ttrpg.ts';
import {
  formatSigned,
  get5eProficiencyBonus,
  getAbilityMod,
} from './rulesMath.ts';

export type BuilderTabId =
  | 'preferences'
  | 'species-class'
  | 'abilities'
  | 'details'
  | 'equipment'
  | 'spells'
  | 'skills'
  | 'feats'
  | 'review';

export interface VisibleBuilderTab {
  id: Exclude<BuilderTabId, 'preferences'>;
  stepNumber: number;
  label: string;
  shortLabel: string;
}

export interface EditionSkillDefinition {
  id: string;
  name: string;
  ability: AbilityKey;
}

const SKILLS_5E: EditionSkillDefinition[] = [
  { id: 'acrobatics', name: 'Acrobatics', ability: 'dex' },
  { id: 'animal-handling', name: 'Animal Handling', ability: 'wis' },
  { id: 'arcana', name: 'Arcana', ability: 'int' },
  { id: 'athletics', name: 'Athletics', ability: 'str' },
  { id: 'deception', name: 'Deception', ability: 'cha' },
  { id: 'history', name: 'History', ability: 'int' },
  { id: 'insight', name: 'Insight', ability: 'wis' },
  { id: 'intimidation', name: 'Intimidation', ability: 'cha' },
  { id: 'investigation', name: 'Investigation', ability: 'int' },
  { id: 'medicine', name: 'Medicine', ability: 'wis' },
  { id: 'nature', name: 'Nature', ability: 'int' },
  { id: 'perception', name: 'Perception', ability: 'wis' },
  { id: 'performance', name: 'Performance', ability: 'cha' },
  { id: 'persuasion', name: 'Persuasion', ability: 'cha' },
  { id: 'religion', name: 'Religion', ability: 'int' },
  { id: 'sleight-of-hand', name: 'Sleight of Hand', ability: 'dex' },
  { id: 'stealth', name: 'Stealth', ability: 'dex' },
  { id: 'survival', name: 'Survival', ability: 'wis' },
];

const SKILLS_PF1E: EditionSkillDefinition[] = [
  { id: 'acrobatics', name: 'Acrobatics', ability: 'dex' },
  { id: 'appraise', name: 'Appraise', ability: 'int' },
  { id: 'bluff', name: 'Bluff', ability: 'cha' },
  { id: 'climb', name: 'Climb', ability: 'str' },
  { id: 'craft', name: 'Craft', ability: 'int' },
  { id: 'craft-alchemy', name: 'Craft (Alchemy)', ability: 'int' },
  { id: 'diplomacy', name: 'Diplomacy', ability: 'cha' },
  { id: 'disable-device', name: 'Disable Device', ability: 'dex' },
  { id: 'disguise', name: 'Disguise', ability: 'cha' },
  { id: 'escape-artist', name: 'Escape Artist', ability: 'dex' },
  { id: 'fly', name: 'Fly', ability: 'dex' },
  { id: 'handle-animal', name: 'Handle Animal', ability: 'cha' },
  { id: 'heal', name: 'Heal', ability: 'wis' },
  { id: 'intimidate', name: 'Intimidate', ability: 'cha' },
  { id: 'knowledge-arcana', name: 'Knowledge (Arcana)', ability: 'int' },
  { id: 'knowledge-dungeoneering', name: 'Knowledge (Dungeoneering)', ability: 'int' },
  { id: 'knowledge-engineering', name: 'Knowledge (Engineering)', ability: 'int' },
  { id: 'knowledge-geography', name: 'Knowledge (Geography)', ability: 'int' },
  { id: 'knowledge-history', name: 'Knowledge (History)', ability: 'int' },
  { id: 'knowledge-local', name: 'Knowledge (Local)', ability: 'int' },
  { id: 'knowledge-nature', name: 'Knowledge (Nature)', ability: 'int' },
  { id: 'knowledge-nobility', name: 'Knowledge (Nobility)', ability: 'int' },
  { id: 'knowledge-planes', name: 'Knowledge (Planes)', ability: 'int' },
  { id: 'knowledge-religion', name: 'Knowledge (Religion)', ability: 'int' },
  { id: 'linguistics', name: 'Linguistics', ability: 'int' },
  { id: 'perception', name: 'Perception', ability: 'wis' },
  { id: 'perform', name: 'Perform', ability: 'cha' },
  { id: 'profession', name: 'Profession', ability: 'wis' },
  { id: 'ride', name: 'Ride', ability: 'dex' },
  { id: 'sense-motive', name: 'Sense Motive', ability: 'wis' },
  { id: 'sleight-of-hand', name: 'Sleight of Hand', ability: 'dex' },
  { id: 'spellcraft', name: 'Spellcraft', ability: 'int' },
  { id: 'stealth', name: 'Stealth', ability: 'dex' },
  { id: 'survival', name: 'Survival', ability: 'wis' },
  { id: 'swim', name: 'Swim', ability: 'str' },
  { id: 'use-magic-device', name: 'Use Magic Device', ability: 'cha' },
];

const SKILLS_PF2E: EditionSkillDefinition[] = [
  { id: 'acrobatics', name: 'Acrobatics', ability: 'dex' },
  { id: 'arcana', name: 'Arcana', ability: 'int' },
  { id: 'athletics', name: 'Athletics', ability: 'str' },
  { id: 'crafting', name: 'Crafting', ability: 'int' },
  { id: 'deception', name: 'Deception', ability: 'cha' },
  { id: 'diplomacy', name: 'Diplomacy', ability: 'cha' },
  { id: 'intimidation', name: 'Intimidation', ability: 'cha' },
  { id: 'lore', name: 'Lore', ability: 'int' },
  { id: 'medicine', name: 'Medicine', ability: 'wis' },
  { id: 'nature', name: 'Nature', ability: 'wis' },
  { id: 'occultism', name: 'Occultism', ability: 'int' },
  { id: 'perception', name: 'Perception', ability: 'wis' },
  { id: 'performance', name: 'Performance', ability: 'cha' },
  { id: 'religion', name: 'Religion', ability: 'wis' },
  { id: 'society', name: 'Society', ability: 'int' },
  { id: 'stealth', name: 'Stealth', ability: 'dex' },
  { id: 'survival', name: 'Survival', ability: 'wis' },
  { id: 'thievery', name: 'Thievery', ability: 'dex' },
];

export function getEditionSkillCatalog(system: GameSystem): EditionSkillDefinition[] {
  if (system === 'pf1e') return SKILLS_PF1E;
  if (system === 'pf2e') return SKILLS_PF2E;
  return SKILLS_5E;
}

export interface ComputedSkillPreview {
  total: number;
  abilityMod: number;
  proficiencyOrRanks: number;
  classSkillBonus: number;
  breakdown: string;
}

export function computeEditionSkillPreview(params: {
  ability: AbilityKey;
  isClassSkill: boolean;
  isTrained: boolean;
  isExpert: boolean;
  abilities: AbilityScores;
  level: number;
  system: GameSystem;
}): ComputedSkillPreview {
  const { ability, isClassSkill, isTrained, isExpert, abilities, level, system } = params;
  const clampedLevel = Math.max(1, Math.min(20, Math.floor(level || 1)));
  const abMod = getAbilityMod(abilities[ability]);

  if (system === 'pf1e') {
    const ranks = isTrained ? clampedLevel : 0;
    const classSkillBonus = isClassSkill && ranks > 0 ? 3 : 0;
    const total = abMod + ranks + classSkillBonus;
    const parts = [`${ability.toUpperCase()} ${formatSigned(abMod)}`];
    if (ranks > 0) parts.push(`Ranks +${ranks}`);
    if (classSkillBonus > 0) parts.push('Class Skill +3');
    return {
      total,
      abilityMod: abMod,
      proficiencyOrRanks: ranks,
      classSkillBonus,
      breakdown: parts.join(' · '),
    };
  }

  if (system === 'pf2e') {
    const prof = isExpert
      ? 4 + clampedLevel
      : isTrained
        ? 2 + clampedLevel
        : 0;
    const total = abMod + prof;
    const parts = [`${ability.toUpperCase()} ${formatSigned(abMod)}`];
    if (isExpert) parts.push(`Expert +${prof}`);
    else if (isTrained) parts.push(`Trained +${prof}`);
    return {
      total,
      abilityMod: abMod,
      proficiencyOrRanks: prof,
      classSkillBonus: 0,
      breakdown: parts.join(' · '),
    };
  }

  // 5e-2014 & 5e-2024
  const pb = get5eProficiencyBonus(clampedLevel);
  const prof = isExpert ? pb * 2 : isTrained ? pb : 0;
  const total = abMod + prof;
  const parts = [`${ability.toUpperCase()} ${formatSigned(abMod)}`];
  if (isExpert) parts.push(`Expertise +${prof}`);
  else if (isTrained) parts.push(`Prof +${prof}`);
  return {
    total,
    abilityMod: abMod,
    proficiencyOrRanks: prof,
    classSkillBonus: 0,
    breakdown: parts.join(' · '),
  };
}

const SPELLCASTING_SUBCLASS_PATTERNS = [
  'eldritch-knight',
  'arcane-trickster',
  'four-elements',
  'shadow',
  'wild-magic-barb',
];

export function isSubclassSpellcaster(
  subclass: SubclassOption | undefined,
  level: number
): boolean {
  if (!subclass) return false;
  if (level < subclass.unlockLevel) return false;
  const idLower = subclass.id.toLowerCase();
  if (SPELLCASTING_SUBCLASS_PATTERNS.some((p) => idLower.includes(p))) {
    return true;
  }
  const featText = subclass.features
    .map((f) => `${f.name} ${f.summary}`)
    .join(' ');
  const combined = `${subclass.summary} ${featText}`.toLowerCase();
  return (
    combined.includes('spellcasting') ||
    combined.includes('wizard spell') ||
    combined.includes('cast wizard') ||
    combined.includes('cast darkness')
  );
}

export function isCharacterSpellcaster(params: {
  cls: ClassOption | undefined;
  subclass?: SubclassOption;
  level: number;
  resolvedOriginFeat?: string;
}): boolean {
  const { cls, subclass, level, resolvedOriginFeat } = params;
  if (!cls) return false;
  if (cls.isFullCaster) return true;
  if (cls.isHalfCaster) {
    const unlockLvl = cls.spellUnlockLevel ?? 1;
    if (level >= unlockLvl) return true;
  } else if (cls.startingSpells.length > 0 || cls.baseSpellSlotsLvl1.length > 0) {
    return true;
  }
  if (resolvedOriginFeat && resolvedOriginFeat.startsWith('Magic Initiate')) return true;
  if (isSubclassSpellcaster(subclass, level)) return true;
  return false;
}

export interface RaceAbilityModifierItem {
  key: AbilityKey | 'flex' | 'free';
  label: string;
  value: number;
  isPenalty: boolean;
  isFlexible?: boolean;
}

export interface RaceAbilityModifierSummary {
  items: RaceAbilityModifierItem[];
  inlineText: string;
  hintText: string;
  isBackgroundDriven: boolean;
}

const ABILITY_KEY_ORDER: AbilityKey[] = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

/**
 * Formats a race/species' official ability score modifiers for clear display during Step 1 selection
 * across D&D 5e (2014), D&D 5.5 (2024), Pathfinder 1e, and Pathfinder 2e.
 */
export function getRaceAbilityModifierSummary(
  race: RaceSpeciesOption | undefined,
  system: GameSystem
): RaceAbilityModifierSummary {
  if (!race) {
    return {
      items: [],
      inlineText: 'None',
      hintText: '',
      isBackgroundDriven: false,
    };
  }

  if (system === '5e-2024') {
    return {
      items: [],
      inlineText: 'From Background (+2/+1 or +1/+1/+1)',
      hintText:
        'In D&D 5.5 (2024), Species no longer apply fixed ability modifiers—your +2/+1 (or +1/+1/+1) boosts are granted by your Origin Background.',
      isBackgroundDriven: true,
    };
  }

  if (
    system === 'pf1e' &&
    (race.flexibleAbilityBonus ||
      race.id === 'pf1e-human' ||
      race.id === 'pf1e-half-elf' ||
      race.id === 'pf1e-half-orc')
  ) {
    return {
      items: [
        {
          key: 'flex',
          label: '+2 Any One Ability',
          value: 2,
          isPenalty: false,
          isFlexible: true,
        },
      ],
      inlineText: '+2 to Any One Ability',
      hintText: 'Choose any one ability score to receive a +2 racial bonus (configurable in Step 2).',
      isBackgroundDriven: false,
    };
  }

  const items: RaceAbilityModifierItem[] = [];
  for (const key of ABILITY_KEY_ORDER) {
    const val = race.abilityBonuses?.[key];
    if (typeof val === 'number' && val !== 0) {
      items.push({
        key,
        label: `${key.toUpperCase()} ${val > 0 ? `+${val}` : val}`,
        value: val,
        isPenalty: val < 0,
      });
    }
  }

  if (system === 'pf2e') {
    const hasFlaw = items.some((i) => i.isPenalty);
    const boostCount = items.filter((i) => !i.isPenalty).length;
    if (boostCount <= 2) {
      items.push({
        key: 'free',
        label: hasFlaw || boostCount < 2 ? '+2 Free Boost' : '+2 Free',
        value: 2,
        isPenalty: false,
        isFlexible: true,
      });
    }
    const inlineText =
      items.length > 0 ? items.map((i) => i.label).join(', ') : '+2 Free Boost (×2)';
    return {
      items,
      inlineText,
      hintText:
        'PF2e Ancestries grant +2 Ability Boosts (and sometimes a -2 Ability Flaw) plus Free Boosts applied automatically.',
      isBackgroundDriven: false,
    };
  }

  // PF1e fixed races & 5e-2014 races
  if (items.length === 0) {
    return {
      items: [
        {
          key: 'flex',
          label: '+2 Flexible',
          value: 2,
          isPenalty: false,
          isFlexible: true,
        },
      ],
      inlineText: '+2 Flexible',
      hintText: 'Apply flexible racial ability score bonuses.',
      isBackgroundDriven: false,
    };
  }

  const inlineText = items.map((i) => i.label).join(', ');
  const hintText =
    system === 'pf1e'
      ? 'Pathfinder 1e racial ability modifiers are applied directly to your base ability scores.'
      : 'D&D 5e (2014) racial ability score increases are applied directly to your base ability scores.';

  return {
    items,
    inlineText,
    hintText,
    isBackgroundDriven: false,
  };
}

export interface ClassChoiceSlot {
  key: string;
  label: string;
  unlockLevel: number;
  kind: 'fighting-style' | 'weapon-mastery' | 'asi-feat';
  options: { value: string; label: string; summary: string; sourceCode?: string }[];
}

export interface LevelGatedClassFeatures {
  unlockedFeatures: {
    level: number;
    name: string;
    source: string;
    summary: string;
    isSubclass?: boolean;
  }[];
  lockedUpcomingFeatures: {
    level: number;
    name: string;
    summary: string;
    isSubclass?: boolean;
  }[];
  unlockedChoices: ClassChoiceSlot[];
  asiFeatLevelsUnlocked: number[];
}

export function get5eAsiLevelsForClass(classId: string): number[] {
  const lower = classId.toLowerCase();
  if (lower.includes('fighter')) return [4, 6, 8, 12, 14, 16, 19];
  if (lower.includes('rogue')) return [4, 8, 10, 12, 16, 19];
  return [4, 8, 12, 16, 19];
}

export function getLevelGatedClassFeatures(params: {
  cls: ClassOption;
  subclass?: SubclassOption;
  level: number;
}): LevelGatedClassFeatures {
  const { cls, subclass, level } = params;
  const clampedLevel = Math.max(1, Math.min(20, Math.floor(level || 1)));

  const unlockedFeatures: LevelGatedClassFeatures['unlockedFeatures'] = cls.features.map(
    (f) => ({
      level: 1,
      name: f.name,
      source: f.source,
      summary: f.summary,
    })
  );

  const lockedUpcomingFeatures: LevelGatedClassFeatures['lockedUpcomingFeatures'] = [];

  if (subclass) {
    if (clampedLevel >= subclass.unlockLevel) {
      subclass.features.forEach((f) => {
        unlockedFeatures.push({
          level: subclass.unlockLevel,
          name: f.name,
          source: `${subclass.name} · ${subclass.sourceCode}`,
          summary: f.summary,
          isSubclass: true,
        });
      });
    } else {
      subclass.features.forEach((f) => {
        lockedUpcomingFeatures.push({
          level: subclass.unlockLevel,
          name: `${subclass.name}: ${f.name}`,
          summary: f.summary,
          isSubclass: true,
        });
      });
    }
  }

  const seenNames = new Set(unlockedFeatures.map((f) => f.name.toLowerCase()));

  for (let lvl = 2; lvl <= 20; lvl++) {
    const prog: ClassLevelFeatureSpec[] = getClassProgressionFeatures(cls.id, cls.system, lvl, {
      subclassUnlockLevel: subclass?.unlockLevel,
      subclassName: subclass?.name,
    });
    for (const item of prog) {
      if (seenNames.has(item.name.toLowerCase())) continue;
      if (lvl <= clampedLevel) {
        seenNames.add(item.name.toLowerCase());
        unlockedFeatures.push({
          level: lvl,
          name: item.name,
          source: `${cls.name} · Lvl ${lvl}`,
          summary: item.summary,
        });
      } else {
        lockedUpcomingFeatures.push({
          level: lvl,
          name: item.name,
          summary: item.summary,
        });
      }
    }
  }

  unlockedFeatures.sort((a, b) => a.level - b.level);

  const unlockedChoices: ClassChoiceSlot[] = [];
  const lowerId = cls.id.toLowerCase();
  const is5eFamily = cls.system === '5e-2014' || cls.system === '5e-2024';

  // Fighting Style choice (level-gated)
  if (is5eFamily) {
    const fightingStyleLvl = lowerId.includes('fighter')
      ? 1
      : lowerId.includes('paladin') || lowerId.includes('ranger')
        ? 2
        : null;
    if (fightingStyleLvl !== null && clampedLevel >= fightingStyleLvl) {
      unlockedChoices.push({
        key: `fighting-style-lvl-${fightingStyleLvl}`,
        label: `Fighting Style (Level ${fightingStyleLvl})`,
        unlockLevel: fightingStyleLvl,
        kind: 'fighting-style',
        options: ALL_FIGHTING_STYLES.map((s) => ({
          value: s.name,
          label: s.name,
          summary: s.summary,
          sourceCode: s.sourceBook,
        })),
      });
    }
  }

  // Weapon Mastery choice (5e-2024 martial classes at Level 1)
  if (
    cls.system === '5e-2024' &&
    (lowerId.includes('fighter') ||
      lowerId.includes('barbarian') ||
      lowerId.includes('paladin') ||
      lowerId.includes('ranger') ||
      lowerId.includes('rogue'))
  ) {
    unlockedChoices.push({
      key: 'weapon-mastery-lvl-1',
      label: 'Primary Weapon Mastery (Level 1)',
      unlockLevel: 1,
      kind: 'weapon-mastery',
      options: ALL_WEAPON_MASTERIES.map((m) => ({
        value: m.name,
        label: m.name,
        summary: m.summary,
        sourceCode: m.sourceBook,
      })),
    });
  }

  // 5e / 5.5e Class-Level ASI or Feat selections (strictly gated by level)
  const asiFeatLevelsUnlocked: number[] = [];
  if (is5eFamily) {
    const asiLevels = get5eAsiLevelsForClass(cls.id).filter((l) => l <= clampedLevel);
    const eligibleFeats = ALL_FEAT_OPTIONS.filter((f) =>
      f.systems.includes(cls.system)
    );

    for (const asiLvl of asiLevels) {
      asiFeatLevelsUnlocked.push(asiLvl);
      unlockedChoices.push({
        key: `class-asi-feat-lvl-${asiLvl}`,
        label:
          cls.system === '5e-2024' && asiLvl >= 19
            ? `Level ${asiLvl} Epic Boon / Feat`
            : `Level ${asiLvl} Class Feature: ASI or Feat`,
        unlockLevel: asiLvl,
        kind: 'asi-feat',
        options: [
          {
            value: 'ASI:+2-primary',
            label: `Ability Score Improvement (+2 ${cls.keyAbility.toUpperCase()})`,
            summary: `Increase ${cls.keyAbility.toUpperCase()} by +2 (maximum 20).`,
          },
          {
            value: 'ASI:+1-con-primary',
            label: `Ability Score Improvement (+1 ${cls.keyAbility.toUpperCase()}, +1 CON)`,
            summary: `Increase ${cls.keyAbility.toUpperCase()} by +1 and CON by +1 (maximum 20).`,
          },
          ...eligibleFeats.map((f) => ({
            value: `FEAT:${f.id}`,
            label: `Feat: ${f.name} (${f.category})`,
            summary: f.summary,
            sourceCode: f.sourceBook,
          })),
        ],
      });
    }
  }

  return {
    unlockedFeatures,
    lockedUpcomingFeatures,
    unlockedChoices,
    asiFeatLevelsUnlocked,
  };
}

export interface StandaloneFeatSlot {
  slotKey: string;
  label: string;
  sourceReason: string;
  unlockLevel: number;
  allowedCategories?: FeatOption['category'][];
}

export interface FeatAllocationResult {
  standaloneSlots: StandaloneFeatSlot[];
  classFeatureFeatLevels: number[];
  showFeatsTab: boolean;
  explanation: string;
}

export function computeFeatAllocation(params: {
  system: GameSystem;
  race: RaceSpeciesOption | undefined;
  cls: ClassOption | undefined;
  level: number;
}): FeatAllocationResult {
  const { system, race, cls, level } = params;
  const clampedLevel = Math.max(1, Math.min(20, Math.floor(level || 1)));
  const standaloneSlots: StandaloneFeatSlot[] = [];
  const raceId = race?.id.toLowerCase() ?? '';
  const raceName = race?.name.toLowerCase() ?? '';
  const classId = cls?.id.toLowerCase() ?? '';

  if (system === '5e-2014') {
    const classFeatureFeatLevels = cls
      ? get5eAsiLevelsForClass(cls.id).filter((l) => l <= clampedLevel)
      : [];

    if (
      raceId.includes('variant-human') ||
      raceName.includes('variant human') ||
      raceId.includes('custom-lineage')
    ) {
      standaloneSlots.push({
        slotKey: '5e14-race-lvl1',
        label: 'Level 1 Bonus Feat',
        sourceReason: `${race?.name ?? 'Species'} Trait`,
        unlockLevel: 1,
      });
    }

    return {
      standaloneSlots,
      classFeatureFeatLevels,
      showFeatsTab: standaloneSlots.length > 0,
      explanation:
        standaloneSlots.length > 0
          ? 'Your species grants a standalone Level 1 feat. Class ASI/Feats (Lvl 4, 8, etc.) are chosen inside Class Features.'
          : 'In D&D 5e (2014), feats are selected as part of Class Feature levels (Lvl 4, 8, 12, 16, 19) in Step 1.',
    };
  }

  if (system === '5e-2024') {
    const classFeatureFeatLevels = cls
      ? get5eAsiLevelsForClass(cls.id).filter((l) => l <= clampedLevel)
      : [];

    if (raceId === '5e24-human' || raceName === 'human (2024)') {
      standaloneSlots.push({
        slotKey: '5e24-human-versatile',
        label: 'Human Versatile Origin Feat',
        sourceReason: 'Human Versatile Trait (Level 1)',
        unlockLevel: 1,
        allowedCategories: ['Origin'],
      });
    }

    return {
      standaloneSlots,
      classFeatureFeatLevels,
      showFeatsTab: standaloneSlots.length > 0,
      explanation:
        standaloneSlots.length > 0
          ? 'Human Versatile grants an extra Origin Feat at Level 1. General Feats & Epic Boons are chosen as Class Features in Step 1.'
          : 'In D&D 5.5 (2024), General Feats & Epic Boons are selected as Class Features at class levels in Step 1 (Origin Feat is in Basic Details).',
    };
  }

  if (system === 'pf1e') {
    for (let lvl = 1; lvl <= clampedLevel; lvl += 2) {
      standaloneSlots.push({
        slotKey: `pf1e-lvl-${lvl}`,
        label: `Level ${lvl} Character Feat`,
        sourceReason: `PF1e Odd-Level Progression (Lvl ${lvl})`,
        unlockLevel: lvl,
      });
    }
    if (raceId === 'pf1e-human' || raceName.startsWith('human')) {
      standaloneSlots.push({
        slotKey: 'pf1e-human-bonus',
        label: 'Human Bonus Feat',
        sourceReason: 'Human Racial Bonus Feat (Level 1)',
        unlockLevel: 1,
      });
    }
    if (classId.includes('fighter')) {
      const fighterBonusLevels = [1, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20].filter(
        (l) => l <= clampedLevel
      );
      for (const fl of fighterBonusLevels) {
        standaloneSlots.push({
          slotKey: `pf1e-fighter-bonus-${fl}`,
          label: `Fighter Bonus Combat Feat (Lvl ${fl})`,
          sourceReason: 'Fighter Bonus Feat',
          unlockLevel: fl,
          allowedCategories: ['Combat'],
        });
      }
    }

    return {
      standaloneSlots,
      classFeatureFeatLevels: [],
      showFeatsTab: standaloneSlots.length > 0,
      explanation:
        'Pathfinder 1e characters gain a feat at 1st level and every odd level thereafter, plus racial or Fighter bonus feats.',
    };
  }

  // PF2e
  const ancestryLevels = [1, 5, 9, 13, 17].filter((l) => l <= clampedLevel);
  for (const al of ancestryLevels) {
    standaloneSlots.push({
      slotKey: `pf2e-ancestry-${al}`,
      label: `Level ${al} Ancestry Feat`,
      sourceReason: `${race?.name ?? 'Ancestry'} (Lvl ${al})`,
      unlockLevel: al,
      allowedCategories: ['General', 'Magic'],
    });
  }

  const pf2eProfile = cls ? getPf2eProgressionProfile(cls.id) : undefined;
  const martialLvl1ClassFeat = Boolean(pf2eProfile?.grantsLevel1ClassFeat);

  if (martialLvl1ClassFeat) {
    standaloneSlots.push({
      slotKey: 'pf2e-class-1',
      label: 'Level 1 Class Feat',
      sourceReason: `${cls?.name ?? 'Class'} (Lvl 1)`,
      unlockLevel: 1,
      allowedCategories: ['Combat', 'General', 'Magic'],
    });
  }

  for (let lvl = 2; lvl <= clampedLevel; lvl += 2) {
    standaloneSlots.push({
      slotKey: `pf2e-class-${lvl}`,
      label: `Level ${lvl} Class Feat`,
      sourceReason: `${cls?.name ?? 'Class'} Progression (Lvl ${lvl})`,
      unlockLevel: lvl,
      allowedCategories: ['Combat', 'General', 'Magic'],
    });
  }

  const generalLevels = [3, 7, 11, 15, 19].filter((l) => l <= clampedLevel);
  for (const gl of generalLevels) {
    standaloneSlots.push({
      slotKey: `pf2e-general-${gl}`,
      label: `Level ${gl} General Feat`,
      sourceReason: `PF2e General Progression (Lvl ${gl})`,
      unlockLevel: gl,
      allowedCategories: ['General'],
    });
  }

  return {
    standaloneSlots,
    classFeatureFeatLevels: [],
    showFeatsTab: standaloneSlots.length > 0,
    explanation:
      'Pathfinder 2e grants Ancestry, Class, and General Feats automatically as your character advances in level.',
  };
}

export function getEligibleFeatsForSlot(
  system: GameSystem,
  slot: StandaloneFeatSlot
): FeatOption[] {
  const editionFeats = ALL_FEAT_OPTIONS.filter((f) => f.systems.includes(system));
  if (!slot.allowedCategories || slot.allowedCategories.length === 0) {
    return editionFeats;
  }
  const filtered = editionFeats.filter((f) =>
    slot.allowedCategories!.includes(f.category)
  );
  return filtered.length > 0 ? filtered : editionFeats;
}

export function getVisibleBuilderTabs(params: {
  isSpellcaster: boolean;
  showFeatsTab: boolean;
}): VisibleBuilderTab[] {
  const { isSpellcaster, showFeatsTab } = params;
  const raw: { id: Exclude<BuilderTabId, 'preferences'>; label: string; shortLabel: string }[] = [
    { id: 'species-class', label: 'Race & Class', shortLabel: 'Race & Class' },
    { id: 'abilities', label: 'Ability Scores', shortLabel: 'Abilities' },
    { id: 'details', label: 'Basic Details', shortLabel: 'Details' },
    { id: 'equipment', label: 'Equipment', shortLabel: 'Equipment' },
  ];

  if (isSpellcaster) {
    raw.push({ id: 'spells', label: 'Spells', shortLabel: 'Spells' });
  }

  raw.push({ id: 'skills', label: 'Skill Selection', shortLabel: 'Skills' });

  if (showFeatsTab) {
    raw.push({ id: 'feats', label: 'Feat Selection', shortLabel: 'Feats' });
  }

  raw.push({ id: 'review', label: 'Review & Sheet', shortLabel: 'Review' });

  return raw.map((item, idx) => ({
    ...item,
    stepNumber: idx + 1,
  }));
}

export interface SpellLevelGroup<T extends Pick<SpellEntry, 'baseLevel' | 'name'>> {
  level: number;
  label: string;
  spells: T[];
}

export function groupSpellsByLevel<T extends Pick<SpellEntry, 'baseLevel' | 'name'>>(
  spells: T[],
  system: GameSystem
): SpellLevelGroup<T>[] {
  const map = new Map<number, T[]>();
  for (const sp of spells) {
    const lvl = Math.max(0, Math.floor(sp.baseLevel || 0));
    const bucket = map.get(lvl) ?? [];
    bucket.push(sp);
    map.set(lvl, bucket);
  }

  const sortedLevels = [...map.keys()].sort((a, b) => a - b);
  return sortedLevels.map((lvl) => {
    const label =
      lvl === 0
        ? 'Level 0 — Cantrips'
        : system === 'pf2e'
          ? `Rank ${lvl} Spells`
          : `Level ${lvl} Spells`;
    const sortedSpells = [...(map.get(lvl) ?? [])].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
    return { level: lvl, label, spells: sortedSpells };
  });
}
