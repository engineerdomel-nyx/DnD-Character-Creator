import test from 'node:test';
import assert from 'node:assert/strict';
import { EQUIPMENT_CATALOG } from '../data/characterBuilderData';
import type { CharacterInventoryItem } from '../types/ttrpg';
import {
  classifyArmorSubcategory,
  classifyWeaponSubcategory,
  computeArmorAcAddition,
  getRulebookArmorDetails,
  getRulebookWeaponDetails,
  groupArmorItemsByBookCategory,
  groupWeaponItemsByBookCategory,
} from './equipmentTableHelpers';

test('computeArmorAcAddition sums equipped armor and shield AC bonuses across editions', () => {
  const loadout: CharacterInventoryItem[] = [
    {
      id: 'arm-1',
      name: 'Chain Mail',
      category: 'armor',
      costGp: 75,
      quantity: 1,
      weightLb: 55,
      equipped: true,
      summary: 'AC 16 Heavy Armor (STR 13)',
      armorStats: { baseAc: 16, maxDex: 0, itemBonus: 5, armorCategory: 'heavy' },
    },
    {
      id: 'sh-1',
      name: 'Steel Shield',
      category: 'shield',
      costGp: 10,
      quantity: 1,
      weightLb: 6,
      equipped: true,
      summary: '+2 AC Shield',
      shieldBonus: 2,
    },
    {
      id: 'arm-2',
      name: 'Leather Armor',
      category: 'armor',
      costGp: 10,
      quantity: 1,
      weightLb: 10,
      equipped: false,
      summary: 'AC 11 + DEX',
      armorStats: { baseAc: 11, maxDex: null, itemBonus: 1, armorCategory: 'light' },
    },
  ];

  // 5e / 5.5e / PF1e: Chain Mail (+6 over base 10) + Steel Shield (+2) = +8
  const res5e = computeArmorAcAddition(loadout, '5e-2024');
  assert.equal(res5e.armorBonus, 6);
  assert.equal(res5e.shieldBonus, 2);
  assert.equal(res5e.totalAddition, 8);
  assert.equal(res5e.displayBadge, '+8 AC');

  // PF2e uses armor itemBonus (+5) + shield (+2) = +7
  const resPf2e = computeArmorAcAddition(loadout, 'pf2e');
  assert.equal(resPf2e.armorBonus, 5);
  assert.equal(resPf2e.shieldBonus, 2);
  assert.equal(resPf2e.totalAddition, 7);
  assert.equal(resPf2e.displayBadge, '+7 AC');

  // Unequipping shield drops bonus to armor only
  const noShield = loadout.map((i) =>
    i.id === 'sh-1' ? { ...i, equipped: false } : i
  );
  assert.equal(computeArmorAcAddition(noShield, '5e-2014').totalAddition, 6);

  // Unarmored returns +0 AC
  assert.equal(computeArmorAcAddition([], '5e-2014').totalAddition, 0);
  assert.equal(computeArmorAcAddition([], '5e-2014').displayBadge, '+0 AC');
});

test('all catalog armor and shield items group cleanly into Light, Medium, Heavy, and Shields', () => {
  const armorAndShields = EQUIPMENT_CATALOG.filter(
    (c) => c.category === 'armor' || c.category === 'shield'
  );
  const groups = groupArmorItemsByBookCategory(armorAndShields);
  const ids = groups.map((g) => g.id);

  assert.deepEqual(ids, ['light', 'medium', 'heavy', 'shield']);
  assert.equal(
    groups.reduce((sum, g) => sum + g.items.length, 0),
    armorAndShields.length
  );

  const plate = armorAndShields.find((c) => c.id === 'eq-plate')!;
  assert.equal(classifyArmorSubcategory(plate), 'heavy');
  const plateDetails = getRulebookArmorDetails(plate, '5e-2024');
  assert.equal(plateDetails.acDisplay, '18');
  assert.equal(plateDetails.strengthReq, 'Str 15');
  assert.equal(plateDetails.stealthText, 'Disadvantage');
  assert.equal(plateDetails.weightText, '65 lb.');
  assert.equal(plateDetails.costText, '1,500 gp');

  const shield = armorAndShields.find((c) => c.id === 'eq-shield')!;
  assert.equal(classifyArmorSubcategory(shield), 'shield');
  const shieldDetails = getRulebookArmorDetails(shield, '5e-2024');
  assert.equal(shieldDetails.acDisplay, '+2');
  assert.equal(shieldDetails.acAddition, 2);
});

test('all catalog weapons separate into Simple Melee, Simple Ranged, Martial Melee, and Martial Ranged', () => {
  const weapons = EQUIPMENT_CATALOG.filter((c) => c.category === 'weapon');
  const groups = groupWeaponItemsByBookCategory(weapons);
  const ids = groups.map((g) => g.id);

  assert.deepEqual(ids, [
    'simple-melee',
    'simple-ranged',
    'martial-melee',
    'martial-ranged',
  ]);
  assert.equal(
    groups.reduce((sum, g) => sum + g.items.length, 0),
    weapons.length
  );

  const dagger = weapons.find((w) => w.id === 'eq-dagger')!;
  assert.equal(classifyWeaponSubcategory(dagger), 'simple-melee');

  const shortbow = weapons.find((w) => w.id === 'eq-shortbow')!;
  assert.equal(classifyWeaponSubcategory(shortbow), 'simple-ranged');

  const longsword = weapons.find((w) => w.id === 'eq-longsword')!;
  assert.equal(classifyWeaponSubcategory(longsword), 'martial-melee');
  const longsword2024 = getRulebookWeaponDetails(longsword, '5e-2024');
  assert.equal(longsword2024.damageText, '1d8 slashing');
  assert.equal(longsword2024.masteryOrCritText, 'Sap');
  assert.match(longsword2024.propertiesText, /Versatile/i);

  const longswordPf1e = getRulebookWeaponDetails(longsword, 'pf1e');
  assert.equal(longswordPf1e.masteryOrCritLabel, 'Critical');
  assert.equal(longswordPf1e.masteryOrCritText, '19–20/×2');

  const longbow = weapons.find((w) => w.id === 'eq-longbow')!;
  assert.equal(classifyWeaponSubcategory(longbow), 'martial-ranged');

  // Flame Tongue Longsword mentions "40 ft bright light" — must NOT falsely report Light trait
  const flameTongue = weapons.find((w) => w.id === 'eq-flame-tongue-longsword')!;
  const flameDetails = getRulebookWeaponDetails(flameTongue, '5e-2024');
  assert.equal(flameDetails.propertiesText.includes('Light'), false);
  assert.match(flameDetails.propertiesText, /Versatile \(1d10\)/i);
  assert.match(flameDetails.propertiesText, /Attunement/i);

  // Starting class package Longsword with minimal summary inherits Versatile (1d10) and Cost
  const pkgLongsword = getRulebookWeaponDetails(
    {
      name: 'Longsword',
      category: 'weapon',
      costGp: 0,
      weightLb: 3,
      summary: '1d8 slashing · Sap',
      weaponStats: { ability: 'str', damageDice: '1d8', damageType: 'slashing', mastery: 'Sap' },
    },
    '5e-2024'
  );
  assert.match(pkgLongsword.propertiesText, /Versatile \(1d10\)/i);
  assert.equal(pkgLongsword.costText, '15 gp');
});
