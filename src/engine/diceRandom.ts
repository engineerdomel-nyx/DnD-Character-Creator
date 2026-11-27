/**
 * Cryptographic, Unbiased Dice Randomness Engine
 *
 * Replaces predictable mathematical PRNG (`Math.random()`) with OS/hardware-backed
 * cryptographic entropy (`crypto.getRandomValues`) and unbiased rejection sampling
 * so every face of a d4/d6/d8/d10/d12/d20/d100 has exact uniform probability
 * without modulo bias.
 */

const UINT32_RANGE = 0x100000000; // 2^32
let entropyCounter = 0;

function getCryptoUint32(): number {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
    const buf = new Uint32Array(1);
    cryptoObj.getRandomValues(buf);
    return buf[0] >>> 0;
  }

  // High-entropy fallback only if Web Crypto is unavailable in an unusual runtime
  entropyCounter = (entropyCounter + 1) >>> 0;
  const perfNow =
    typeof performance !== 'undefined' && typeof performance.now === 'function'
      ? Math.floor(performance.now() * 1000)
      : Date.now();
  let x = (Date.now() ^ (perfNow << 13) ^ (entropyCounter * 0x9e3779b1)) >>> 0;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  return x >>> 0;
}

/**
 * Generates an unbiased floating-point number in [0, 1) using 53 bits of
 * cryptographic entropy (matching IEEE-754 double significand precision).
 * Drop-in replacement for `Math.random` anywhere a `() => number` RNG is expected.
 */
export function cryptoRandomFloat(): number {
  const hi = getCryptoUint32() >>> 5; // 27 bits
  const lo = getCryptoUint32() >>> 6; // 26 bits
  return (hi * 67108864 + lo) / 9007199254740992; // 2^26, 2^53
}

/**
 * Rolls an unbiased integer in [1, sides] using rejection sampling on a
 * cryptographic 32-bit unsigned integer stream (zero modulo bias).
 */
export function rollCryptoDie(sides: number): number {
  const safeSides = Math.max(1, Math.floor(sides));
  if (safeSides === 1) return 1;

  const limit = Math.floor(UINT32_RANGE / safeSides) * safeSides;
  let value = getCryptoUint32();
  while (value >= limit) {
    value = getCryptoUint32();
  }
  return (value % safeSides) + 1;
}

/**
 * Rolls an unbiased die using either a caller-supplied deterministic RNG
 * (for unit tests) or the cryptographic rejection-sampled engine by default.
 */
export function rollUnbiasedDie(sides: number, rng?: () => number): number {
  const safeSides = Math.max(1, Math.floor(sides));
  if (safeSides === 1) return 1;
  if (!rng) {
    return rollCryptoDie(safeSides);
  }
  const raw = rng();
  const clamped = Number.isFinite(raw)
    ? Math.min(0.999999999999, Math.max(0, raw))
    : 0;
  return Math.floor(clamped * safeSides) + 1;
}

/**
 * Convenience helper for rolling an unbiased cryptographic d20 (1..20).
 */
export function rollCryptoD20(): number {
  return rollCryptoDie(20);
}

/**
 * Generates a short unpredictable suffix for roll/event IDs using crypto entropy.
 */
export function cryptoIdSuffix(length = 6): string {
  const chars = '0123456789abcdefghijklmnopqrstuvwxyz';
  let out = '';
  for (let i = 0; i < length; i++) {
    out += chars[rollCryptoDie(chars.length) - 1];
  }
  return out;
}
