import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatSpellDamageSummary,
  formatSpellLevelTitle,
  getAllowedSpellsForClass,
  getClassesForEdition,
  isSpellcastingClass,
} from './classSpellLists';
import { ALL_SPELLS_CATALOG } from './spellsData';

test('Sorcerer never sees Cleric or Paladin spells in 5e (2014) or 5.5e (2024)', () => {
  for (const sys of ['5e-2014', '5e-2024'] as const) {
    const sorcCantrips = getAllowedSpellsForClass(sys, 'Sorcerer', 0).map((s) => s.name);
    assert.ok(sorcCantrips.includes('Fire Bolt'));
    assert.ok(!sorcCantrips.includes('Sacred Flame'));
    assert.ok(!sorcCantrips.includes('Guidance'));
    assert.ok(!sorcCantrips.includes('Eldritch Blast'));

    const sorcL1 = getAllowedSpellsForClass(sys, 'Sorcerer', 1).map((s) => s.name);
    assert.ok(sorcL1.includes('Magic Missile'));
    assert.ok(sorcL1.includes('Shield'));
    assert.ok(!sorcL1.includes('Bless'));
    assert.ok(!sorcL1.includes('Guiding Bolt'));
    assert.ok(!sorcL1.includes('Cure Wounds'));
    assert.ok(!sorcL1.includes('Cure Wounds (2024)'));
    assert.ok(!sorcL1.includes('Divine Smite (2024)'));

    const sorcL3 = getAllowedSpellsForClass(sys, 'Sorcerer', 3).map((s) => s.name);
    assert.ok(sorcL3.includes('Fireball'));
    assert.ok(!sorcL3.includes('Spirit Guardians'));
    assert.ok(!sorcL3.includes('Revivify'));
  }
});

test('Cleric and Paladin see their own divine spells and never arcane Sorcerer/Wizard blasts', () => {
  const clericL0 = getAllowedSpellsForClass('5e-2024', 'Cleric', 0).map((s) => s.name);
  assert.ok(clericL0.includes('Sacred Flame'));
  assert.ok(clericL0.includes('Guidance'));
  assert.ok(!clericL0.includes('Fire Bolt'));
  assert.ok(!clericL0.includes('Sorcerous Burst'));

  const clericL1 = getAllowedSpellsForClass('5e-2024', 'Cleric', 1).map((s) => s.name);
  assert.ok(clericL1.includes('Bless'));
  assert.ok(clericL1.includes('Guiding Bolt'));
  assert.ok(clericL1.includes('Cure Wounds (2024)'));
  assert.ok(!clericL1.includes('Magic Missile'));
  assert.ok(!clericL1.includes('Shield'));
  assert.ok(!clericL1.includes('Divine Smite (2024)'));

  const paladinL0 = getAllowedSpellsForClass('5e-2024', 'Paladin', 0);
  assert.equal(paladinL0.length, 0);

  const paladinL1 = getAllowedSpellsForClass('5e-2024', 'Paladin', 1).map((s) => s.name);
  assert.ok(paladinL1.includes('Bless'));
  assert.ok(paladinL1.includes('Divine Smite (2024)'));
  assert.ok(paladinL1.includes('Searing Smite (2024)'));
  assert.ok(!paladinL1.includes('Magic Missile'));
  assert.ok(!paladinL1.includes('Shield'));

  const paladinL6 = getAllowedSpellsForClass('5e-2024', 'Paladin', 6);
  assert.equal(paladinL6.length, 0);
});

test('PF1e and PF2e enforce strict class/tradition spell separation', () => {
  const pf1SorcL1 = getAllowedSpellsForClass('pf1e', 'Sorcerer', 1).map((s) => s.name);
  assert.ok(pf1SorcL1.includes('Magic Missile'));
  assert.ok(!pf1SorcL1.includes('Bless'));
  assert.ok(!pf1SorcL1.includes('Cure Light Wounds'));

  const pf1ClericL1 = getAllowedSpellsForClass('pf1e', 'Cleric', 1).map((s) => s.name);
  assert.ok(pf1ClericL1.includes('Bless'));
  assert.ok(pf1ClericL1.includes('Cure Light Wounds'));
  assert.ok(!pf1ClericL1.includes('Magic Missile'));

  const pf2WizardL0 = getAllowedSpellsForClass('pf2e', 'Wizard', 0).map((s) => s.name);
  assert.ok(pf2WizardL0.includes('Electric Arc'));
  assert.ok(!pf2WizardL0.includes('Divine Lance'));

  const pf2ClericL0 = getAllowedSpellsForClass('pf2e', 'Cleric', 0).map((s) => s.name);
  assert.ok(pf2ClericL0.includes('Divine Lance'));
  assert.ok(!pf2ClericL0.includes('Electric Arc'));
});

test('Every catalog spell across all 4 editions is reachable by at least one official class', () => {
  for (const sys of ['5e-2014', '5e-2024', 'pf1e', 'pf2e'] as const) {
    const classes = getClassesForEdition(sys);
    const editionSpells = ALL_SPELLS_CATALOG.filter((s) => s.system === sys);
    for (const sp of editionSpells) {
      const matched = classes.some((cls) =>
        getAllowedSpellsForClass(sys, cls, sp.baseLevel).some((x) => x.name === sp.name)
      );
      assert.ok(
        matched,
        `Spell "${sp.name}" (${sys}, lvl ${sp.baseLevel}) must belong to at least one class`
      );
    }
  }
});

test('Non-caster classes return empty spell lists and titles/damage format cleanly', () => {
  assert.equal(isSpellcastingClass('5e-2024', 'Fighter'), false);
  assert.equal(getAllowedSpellsForClass('5e-2024', 'Fighter', 1).length, 0);
  assert.equal(formatSpellLevelTitle(0, '5e-2024'), '0-Level / Cantrips');
  assert.equal(formatSpellLevelTitle(1, '5e-2024'), '1st-Level Spells');
  assert.equal(formatSpellLevelTitle(2, '5e-2024'), '2nd-Level Spells');
  assert.equal(formatSpellLevelTitle(3, 'pf2e'), 'Rank 3 Spells');
  assert.equal(
    formatSpellDamageSummary({ damageDice: '1d10', damageType: 'fire' }),
    '1d10 fire'
  );
  assert.equal(formatSpellDamageSummary({ healingDice: '2d8' }), '2d8 healing');
  assert.equal(formatSpellDamageSummary({}), '');
});
