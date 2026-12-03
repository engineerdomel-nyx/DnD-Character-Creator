import test from 'node:test';
import assert from 'node:assert/strict';
import {
  coerceXpProgressionForSystem,
  formatXpProgressionLabel,
  getDefaultXpProgression,
  getNextLevelXpThreshold,
  getXpProgressionOptions,
} from './experienceProgression';

test('5e and 5.5e expose only Standard XP and Milestone progression tracks', () => {
  for (const sys of ['5e-2014', '5e-2024'] as const) {
    const ids = getXpProgressionOptions(sys).map((o) => o.id);
    assert.deepEqual(ids, ['standard', 'milestone']);
    assert.equal(getDefaultXpProgression(sys), 'standard');
    assert.equal(coerceXpProgressionForSystem(sys, 'fast'), 'standard');
    assert.equal(coerceXpProgressionForSystem(sys, 'milestone'), 'milestone');
    assert.equal(getNextLevelXpThreshold(sys, 1, 'standard'), 300);
    assert.equal(getNextLevelXpThreshold(sys, 4, 'standard'), 6500);
    assert.equal(getNextLevelXpThreshold(sys, 1, 'milestone'), null);
    assert.equal(getNextLevelXpThreshold(sys, 20, 'standard'), null);
  }
});

test('PF1e exposes Slow, Medium, Fast, and Milestone with official Core Rulebook thresholds', () => {
  const ids = getXpProgressionOptions('pf1e').map((o) => o.id);
  assert.deepEqual(ids, ['slow', 'medium', 'fast', 'milestone']);
  assert.equal(getDefaultXpProgression('pf1e'), 'medium');
  assert.equal(getNextLevelXpThreshold('pf1e', 1, 'slow'), 3000);
  assert.equal(getNextLevelXpThreshold('pf1e', 1, 'medium'), 2000);
  assert.equal(getNextLevelXpThreshold('pf1e', 1, 'fast'), 1300);
  assert.equal(getNextLevelXpThreshold('pf1e', 1, 'milestone'), null);
  assert.equal(formatXpProgressionLabel('pf1e', 'fast'), 'Fast XP');
});

test('PF2e exposes Slow (1200), Medium (1000), Fast (800), and Milestone tracks', () => {
  const ids = getXpProgressionOptions('pf2e').map((o) => o.id);
  assert.deepEqual(ids, ['slow', 'medium', 'fast', 'milestone']);
  assert.equal(getNextLevelXpThreshold('pf2e', 5, 'slow'), 1200);
  assert.equal(getNextLevelXpThreshold('pf2e', 5, 'medium'), 1000);
  assert.equal(getNextLevelXpThreshold('pf2e', 5, 'fast'), 800);
  assert.equal(getNextLevelXpThreshold('pf2e', 5, 'milestone'), null);
  assert.equal(coerceXpProgressionForSystem('pf2e', 'standard'), 'medium');
});
