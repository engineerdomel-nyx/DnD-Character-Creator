import { calculateSkillBonus, getAbilityMod } from './rulesMath.ts';
import type { CharacterSheet } from '../types/ttrpg.ts';

export type CharacterSheetPanelId =
  | 'abilities'
  | 'skills'
  | 'actions'
  | 'spells'
  | 'inventory'
  | 'features'
  | 'description';

export interface CharacterSheetPanelMeta {
  id: CharacterSheetPanelId;
  label: string;
  shortLabel: string;
  description: string;
}

export const CHARACTER_SHEET_PANELS: readonly CharacterSheetPanelMeta[] = [
  {
    id: 'abilities',
    label: 'Abilities & Saves',
    shortLabel: 'Abilities',
    description: 'Ability scores, saving throws, senses, and proficiencies',
  },
  {
    id: 'skills',
    label: 'Skills',
    shortLabel: 'Skills',
    description: 'Skill proficiencies, passive scores, and one-tap checks',
  },
  {
    id: 'actions',
    label: 'Actions',
    shortLabel: 'Actions',
    description: 'Weapons, strikes, attacks, damage rolls, and action economy',
  },
  {
    id: 'spells',
    label: 'Spells',
    shortLabel: 'Spells',
    description: 'Spellcasting stats, spell slots, prepared spells, and scaling',
  },
  {
    id: 'inventory',
    label: 'Inventory',
    shortLabel: 'Inventory',
    description: 'Equipped gear, currency, weight, and item management',
  },
  {
    id: 'features',
    label: 'Features & Traits',
    shortLabel: 'Features',
    description: 'Class features, ancestry traits, feats, and languages',
  },
  {
    id: 'description',
    label: 'Description & Notes',
    shortLabel: 'Notes',
    description: 'Background, biography, appearance, and session notes',
  },
] as const;

export function getPanelIndexById(panelId: CharacterSheetPanelId): number {
  const idx = CHARACTER_SHEET_PANELS.findIndex((p) => p.id === panelId);
  return idx >= 0 ? idx : 0;
}

export function clampPanelIndex(index: number): number {
  if (!Number.isFinite(index)) return 0;
  return Math.max(0, Math.min(CHARACTER_SHEET_PANELS.length - 1, Math.trunc(index)));
}

export function stepPanelIndex(
  currentIndex: number,
  delta: -1 | 1,
  wrap = false
): number {
  const count = CHARACTER_SHEET_PANELS.length;
  const normalized = clampPanelIndex(currentIndex);
  const next = normalized + delta;
  if (wrap) {
    return ((next % count) + count) % count;
  }
  return clampPanelIndex(next);
}

export type SwipeAxisLock = 'undecided' | 'horizontal' | 'vertical';

export function resolveSwipeAxisLock(
  dx: number,
  dy: number,
  thresholdPx = 10
): SwipeAxisLock {
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);
  if (absX < thresholdPx && absY < thresholdPx) {
    return 'undecided';
  }
  // Require a slightly stronger horizontal component so vertical scrolling is never hijacked
  if (absX > absY * 1.15) {
    return 'horizontal';
  }
  return 'vertical';
}

export function resolveSwipeTargetIndex(
  currentIndex: number,
  dx: number,
  elapsedMs: number,
  options?: {
    distanceThresholdPx?: number;
    velocityThresholdPxPerMs?: number;
    minVelocityDistancePx?: number;
  }
): number {
  const distanceThreshold = options?.distanceThresholdPx ?? 56;
  const velocityThreshold = options?.velocityThresholdPxPerMs ?? 0.35;
  const minVelocityDistance = options?.minVelocityDistancePx ?? 24;

  const safeElapsed = Math.max(1, elapsedMs);
  const velocity = Math.abs(dx) / safeElapsed;
  const passedDistance = Math.abs(dx) >= distanceThreshold;
  const passedVelocity =
    Math.abs(dx) >= minVelocityDistance && velocity >= velocityThreshold;

  if (!passedDistance && !passedVelocity) {
    return clampPanelIndex(currentIndex);
  }

  // Swiping left (dx < 0) moves to the next panel; swiping right (dx > 0) moves to the previous panel
  return stepPanelIndex(currentIndex, dx < 0 ? 1 : -1, false);
}

export function applyEdgeResistance(
  currentIndex: number,
  dx: number,
  maxOverscrollPx = 72
): number {
  const isAtStart = currentIndex <= 0 && dx > 0;
  const isAtEnd = currentIndex >= CHARACTER_SHEET_PANELS.length - 1 && dx < 0;
  if (!isAtStart && !isAtEnd) return dx;
  const resisted = dx * 0.25;
  return Math.max(-maxOverscrollPx, Math.min(maxOverscrollPx, resisted));
}

export interface PassiveSensesSummary {
  perception: number;
  investigation: number;
  insight: number;
}

export function computePassiveSenses(char: CharacterSheet): PassiveSensesSummary {
  const findSkillBonus = (keywords: string[], fallbackAbility: 'wis' | 'int') => {
    const match = char.skills.find((sk) =>
      keywords.some((kw) => sk.name.toLowerCase().includes(kw))
    );
    if (match) {
      return calculateSkillBonus(char, match);
    }
    return getAbilityMod(char.abilities[fallbackAbility]);
  };

  return {
    perception: 10 + findSkillBonus(['perception'], 'wis'),
    investigation: 10 + findSkillBonus(['investigation', 'lore', 'arcana'], 'int'),
    insight: 10 + findSkillBonus(['insight', 'sense motive'], 'wis'),
  };
}
