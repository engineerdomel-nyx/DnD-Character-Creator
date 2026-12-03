import type { ExperienceProgression, GameSystem } from '../types/ttrpg';

export interface ExperienceProgressionOption {
  id: ExperienceProgression;
  label: string;
  shortLabel: string;
  ruleSummary: string;
}

/**
 * Official D&D 5e (2014 & 2024) cumulative XP thresholds for Levels 1–20.
 */
export const DND_5E_XP_THRESHOLDS: readonly number[] = [
  0, // Level 1
  300, // Level 2
  900, // Level 3
  2700, // Level 4
  6500, // Level 5
  14000, // Level 6
  23000, // Level 7
  34000, // Level 8
  48000, // Level 9
  64000, // Level 10
  85000, // Level 11
  100000, // Level 12
  120000, // Level 13
  140000, // Level 14
  165000, // Level 15
  195000, // Level 16
  225000, // Level 17
  265000, // Level 18
  305000, // Level 19
  355000, // Level 20
];

/**
 * Official Pathfinder 1e Core Rulebook Character Advancement XP tables (Levels 1–20).
 */
export const PF1E_XP_THRESHOLDS: Record<'slow' | 'medium' | 'fast', readonly number[]> = {
  slow: [
    0, 3000, 7500, 14000, 23000, 35000, 53000, 77000, 115000, 160000,
    235000, 330000, 475000, 665000, 955000, 1350000, 1900000, 2700000, 3850000, 5350000,
  ],
  medium: [
    0, 2000, 5000, 9000, 15000, 23000, 35000, 51000, 75000, 105000,
    155000, 220000, 315000, 445000, 635000, 890000, 1300000, 1800000, 2550000, 3600000,
  ],
  fast: [
    0, 1300, 3300, 6000, 10000, 15000, 23000, 34000, 50000, 71000,
    105000, 145000, 210000, 295000, 425000, 600000, 850000, 1200000, 1700000, 2400000,
  ],
};

/**
 * Official Pathfinder 2e Core/Remaster XP per level (Slow 1,200 / Medium 1,000 / Fast 800).
 */
export const PF2E_XP_PER_LEVEL: Record<'slow' | 'medium' | 'fast', number> = {
  slow: 1200,
  medium: 1000,
  fast: 800,
};

export function getXpProgressionOptions(
  system: GameSystem
): ExperienceProgressionOption[] {
  if (system === '5e-2014' || system === '5e-2024') {
    return [
      {
        id: 'standard',
        label: 'Standard XP',
        shortLabel: 'Standard XP',
        ruleSummary: 'Core 5e XP advancement table (300 XP to Lvl 2, 355,000 XP to Lvl 20).',
      },
      {
        id: 'milestone',
        label: 'Milestone',
        shortLabel: 'Milestone',
        ruleSummary: 'GM awards levels at major story milestones without tracking XP totals.',
      },
    ];
  }

  if (system === 'pf1e') {
    return [
      {
        id: 'slow',
        label: 'Slow Track',
        shortLabel: 'Slow XP',
        ruleSummary: 'PF1e Slow advancement (3,000 XP to Lvl 2; extended low-to-mid tier play).',
      },
      {
        id: 'medium',
        label: 'Medium Track',
        shortLabel: 'Medium XP',
        ruleSummary: 'PF1e Core standard advancement (2,000 XP to Lvl 2; 3,600,000 XP to Lvl 20).',
      },
      {
        id: 'fast',
        label: 'Fast Track',
        shortLabel: 'Fast XP',
        ruleSummary: 'PF1e Fast advancement (1,300 XP to Lvl 2; rapid heroic progression).',
      },
      {
        id: 'milestone',
        label: 'Milestone',
        shortLabel: 'Milestone',
        ruleSummary: 'GM advances characters at chapter or adventure milestones.',
      },
    ];
  }

  // pf2e
  return [
    {
      id: 'slow',
      label: 'Slow (1,200 XP / Level)',
      shortLabel: 'Slow XP',
      ruleSummary: 'PF2e Slow variant: 1,200 XP required per level-up.',
    },
    {
      id: 'medium',
      label: 'Medium (1,000 XP / Level)',
      shortLabel: 'Medium XP',
      ruleSummary: 'PF2e standard core rules: 1,000 XP required per level-up.',
    },
    {
      id: 'fast',
      label: 'Fast (800 XP / Level)',
      shortLabel: 'Fast XP',
      ruleSummary: 'PF2e Fast variant: 800 XP required per level-up.',
    },
    {
      id: 'milestone',
      label: 'Milestone',
      shortLabel: 'Milestone',
      ruleSummary: 'GM awards level-ups at major story beats without tracking XP.',
    },
  ];
}

export function getDefaultXpProgression(system: GameSystem): ExperienceProgression {
  return system === '5e-2014' || system === '5e-2024' ? 'standard' : 'medium';
}

export function coerceXpProgressionForSystem(
  system: GameSystem,
  current?: ExperienceProgression
): ExperienceProgression {
  const allowed = getXpProgressionOptions(system);
  if (current && allowed.some((opt) => opt.id === current)) {
    return current;
  }
  return getDefaultXpProgression(system);
}

export function formatXpProgressionLabel(
  system: GameSystem,
  progression?: ExperienceProgression
): string {
  const effective = coerceXpProgressionForSystem(system, progression);
  const match = getXpProgressionOptions(system).find((opt) => opt.id === effective);
  return match?.shortLabel ?? 'Standard XP';
}

/**
 * Returns the XP required for the next level under the given edition & track,
 * or null for Milestone campaigns or characters already at Level 20+.
 */
export function getNextLevelXpThreshold(
  system: GameSystem,
  currentLevel: number,
  progression?: ExperienceProgression
): number | null {
  const effective = coerceXpProgressionForSystem(system, progression);
  if (effective === 'milestone') return null;
  const lvl = Math.max(1, Math.min(20, Math.floor(currentLevel || 1)));
  if (lvl >= 20) return null;

  if (system === '5e-2014' || system === '5e-2024') {
    return DND_5E_XP_THRESHOLDS[lvl] ?? null;
  }

  if (system === 'pf1e') {
    const track =
      effective === 'slow' || effective === 'fast' ? effective : 'medium';
    return PF1E_XP_THRESHOLDS[track][lvl] ?? null;
  }

  // pf2e resets to 0 every level; threshold is per-level XP
  const track =
    effective === 'slow' || effective === 'fast' ? effective : 'medium';
  return PF2E_XP_PER_LEVEL[track];
}
