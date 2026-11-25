import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  CHARACTER_SHEET_PANELS,
  applyEdgeResistance,
  clampPanelIndex,
  computePassiveSenses,
  getPanelIndexById,
  resolveSwipeAxisLock,
  resolveSwipeTargetIndex,
  stepPanelIndex,
} from './characterSheetPanels.ts';
import type { CharacterSheet } from '../types/ttrpg.ts';

const MOCK_CHAR: CharacterSheet = {
  id: 'char-test',
  name: 'Lyra Vance',
  system: '5e-2024',
  ancestry: 'High Elf',
  className: 'Wizard',
  level: 5,
  portraitUrl: '',
  abilities: { str: 8, dex: 14, con: 14, int: 18, wis: 12, cha: 10 },
  hp: { current: 32, max: 32, temp: 0 },
  armor: {
    baseAc: 10,
    maxDex: null,
    shieldBonus: 0,
    itemBonus: 0,
    armorProficiency: 'untrained',
    category: 'unarmored',
  },
  speed: 30,
  castingAbility: 'int',
  castingProficiency: 'trained',
  spellSlots: [{ level: 1, max: 4, used: 0 }],
  heroPoints: 1,
  conditions: [],
  saves: [],
  skills: [
    { id: 'perception', name: 'Perception', ability: 'wis', rank: 'trained' },
    { id: 'investigation', name: 'Investigation', ability: 'int', rank: 'expert' },
    { id: 'insight', name: 'Insight', ability: 'wis', rank: 'untrained' },
  ],
  weapons: [],
  spells: [],
  features: [],
  notes: '',
};

describe('characterSheetPanels', () => {
  it('defines all 7 D&D Beyond sheet panels in canonical order', () => {
    assert.deepEqual(
      CHARACTER_SHEET_PANELS.map((p) => p.id),
      [
        'abilities',
        'skills',
        'actions',
        'spells',
        'inventory',
        'features',
        'description',
      ]
    );
    assert.equal(getPanelIndexById('skills'), 1);
    assert.equal(getPanelIndexById('inventory'), 4);
    assert.equal(getPanelIndexById('spells'), 3);
  });

  it('clamps and steps panel indices safely', () => {
    assert.equal(clampPanelIndex(-3), 0);
    assert.equal(clampPanelIndex(99), CHARACTER_SHEET_PANELS.length - 1);
    assert.equal(stepPanelIndex(0, -1, false), 0);
    assert.equal(stepPanelIndex(0, 1, false), 1);
    assert.equal(stepPanelIndex(0, -1, true), CHARACTER_SHEET_PANELS.length - 1);
    assert.equal(stepPanelIndex(CHARACTER_SHEET_PANELS.length - 1, 1, true), 0);
  });

  it('locks gesture axis cleanly without hijacking vertical scroll', () => {
    assert.equal(resolveSwipeAxisLock(5, 4), 'undecided');
    assert.equal(resolveSwipeAxisLock(-24, 6), 'horizontal');
    assert.equal(resolveSwipeAxisLock(18, 22), 'vertical');
    assert.equal(resolveSwipeAxisLock(15, 14), 'vertical');
  });

  it('resolves swipe distance and flick velocity into adjacent panels', () => {
    // Swipe left past distance threshold -> next panel
    assert.equal(resolveSwipeTargetIndex(1, -70, 350), 2);
    // Swipe right past distance threshold -> previous panel
    assert.equal(resolveSwipeTargetIndex(3, 80, 400), 2);
    // Fast short flick left -> next panel
    assert.equal(resolveSwipeTargetIndex(2, -32, 60), 3);
    // Small accidental wiggle -> stay on current panel
    assert.equal(resolveSwipeTargetIndex(2, -18, 200), 2);
    // Clamps at bounds
    assert.equal(resolveSwipeTargetIndex(0, 90, 200), 0);
    assert.equal(
      resolveSwipeTargetIndex(CHARACTER_SHEET_PANELS.length - 1, -90, 200),
      CHARACTER_SHEET_PANELS.length - 1
    );
  });

  it('applies damped edge resistance at start and end boundaries', () => {
    assert.equal(applyEdgeResistance(0, 80), 20);
    assert.equal(applyEdgeResistance(0, -80), -80);
    assert.equal(applyEdgeResistance(CHARACTER_SHEET_PANELS.length - 1, -100), -25);
    assert.equal(applyEdgeResistance(2, 60), 60);
  });

  it('computes passive senses (Perception, Investigation, Insight)', () => {
    // Level 5 5e-2024 PB = +3.
    // Perception: WIS +1 + trained(+3) = +4 -> Passive 14
    // Investigation: INT +4 + expert(+6) = +10 -> Passive 20
    // Insight: WIS +1 + untrained(0) = +1 -> Passive 11
    const passives = computePassiveSenses(MOCK_CHAR);
    assert.deepEqual(passives, {
      perception: 14,
      investigation: 20,
      insight: 11,
    });
  });
});
