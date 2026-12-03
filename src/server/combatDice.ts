import crypto from 'node:crypto';

export interface ServerDiceRollResult {
  formula: string;
  rolls: number[];
  keptRolls: number[];
  modifier: number;
  total: number;
  isCritSuccess: boolean;
  isCritFailure: boolean;
}

const MAX_DICE_COUNT = 50;
const MAX_DICE_SIDES = 1000;
const MAX_MODIFIER = 1000;

/**
 * Cryptographically rolls a single die in [1, sides] using Node's CSPRNG.
 */
export function rollServerDie(sides: number): number {
  const safeSides = Math.max(2, Math.min(MAX_DICE_SIDES, Math.floor(sides)));
  return crypto.randomInt(1, safeSides + 1);
}

/**
 * Cryptographically rolls 1d20 on the server.
 */
export function rollServerD20(): number {
  return crypto.randomInt(1, 21);
}

/**
 * Parses and cryptographically evaluates standard tabletop RPG dice formulas:
 * e.g., "1d20+5", "2d6 + 3", "4d8 - 1", "2d20kh1+4", "2d20kl1-1", "d20", "1d100".
 * Rejects malformed or unbounded formulas to prevent CPU exhaustion.
 */
export function rollServerDiceFormula(
  rawFormula: string,
  rng: (sides: number) => number = rollServerDie
): ServerDiceRollResult | null {
  if (typeof rawFormula !== 'string') return null;
  const compact = rawFormula.replace(/\s+/g, '').toLowerCase();
  if (!compact || compact.length > 64) return null;

  // Match optional count + 'd' + sides + optional keep-highest/keep-lowest + optional flat modifier
  const match = /^(\d*)d(\d+)(?:(kh|kl)(\d+))?([+-]\d+)?$/.exec(compact);
  if (!match) return null;

  const count = match[1] ? Number.parseInt(match[1], 10) : 1;
  const sides = Number.parseInt(match[2], 10);
  const keepMode = match[3] as 'kh' | 'kl' | undefined;
  const keepCountRaw = match[4] ? Number.parseInt(match[4], 10) : undefined;
  const modifier = match[5] ? Number.parseInt(match[5], 10) : 0;

  if (
    !Number.isFinite(count) ||
    count < 1 ||
    count > MAX_DICE_COUNT ||
    !Number.isFinite(sides) ||
    sides < 2 ||
    sides > MAX_DICE_SIDES ||
    !Number.isFinite(modifier) ||
    Math.abs(modifier) > MAX_MODIFIER
  ) {
    return null;
  }

  const rolls: number[] = [];
  for (let i = 0; i < count; i++) {
    rolls.push(rng(sides));
  }

  let keptRolls = [...rolls];
  if (keepMode && keepCountRaw !== undefined) {
    const keepCount = Math.max(1, Math.min(count, keepCountRaw));
    const sorted = [...rolls].sort((a, b) => (keepMode === 'kh' ? b - a : a - b));
    keptRolls = sorted.slice(0, keepCount);
  }

  const sum = keptRolls.reduce((acc, n) => acc + n, 0);
  const total = sum + modifier;
  const primaryD20 = sides === 20 && keptRolls.length === 1 ? keptRolls[0] : null;

  const normalizedMod =
    modifier > 0 ? `+${modifier}` : modifier < 0 ? `${modifier}` : '';
  const keepSuffix = keepMode && keepCountRaw ? `${keepMode}${keepCountRaw}` : '';

  return {
    formula: `${count}d${sides}${keepSuffix}${normalizedMod}`,
    rolls,
    keptRolls,
    modifier,
    total,
    isCritSuccess: primaryD20 === 20,
    isCritFailure: primaryD20 === 1,
  };
}
