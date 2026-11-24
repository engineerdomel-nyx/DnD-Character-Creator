import test from 'node:test';
import assert from 'node:assert/strict';
import { CLASS_OPTIONS, EQUIPMENT_CATALOG } from '../data/characterBuilderData';
import {
  addCatalogItemToInventory,
  addCustomItemToInventory,
  adjustInventoryQuantity,
  buildStartingPackageInventory,
  computeTotalWeightLb,
  ensureSheetInventory,
  removeInventoryItem,
  searchEquipmentCatalog,
  syncCharacterSheetFromInventory,
  toggleEquipInventoryItem,
  updateInventoryItem,
} from './inventoryManager';
import { buildCharacterFromWizard, createInitialBuilderDraft } from './characterBuilder';
import { calculateArmorClass } from './rulesMath';

test('EQUIPMENT_CATALOG has rich official weapons, armor, shields, and gear', () => {
  assert.ok(EQUIPMENT_CATALOG.length >= 45, `Expected >=45 items, got ${EQUIPMENT_CATALOG.length}`);
  assert.ok(searchEquipmentCatalog('Plate Armor', 'armor').length >= 1);
  assert.ok(searchEquipmentCatalog('Greatsword', 'weapon').length >= 1);
  assert.ok(searchEquipmentCatalog('Potion of Healing', 'gear').length >= 1);
  assert.ok(searchEquipmentCatalog('Shield', 'shield').length >= 2);
});

test('buildStartingPackageInventory produces editable armor, shield, weapon, and pack items', () => {
  const paladin = CLASS_OPTIONS.find((c) => c.id === '5e24-paladin');
  assert.ok(paladin);
  const pkg = buildStartingPackageInventory(paladin);
  assert.ok(pkg.some((i) => i.category === 'armor' && i.armorStats && i.equipped));
  assert.ok(pkg.some((i) => i.category === 'weapon' && i.weaponStats && i.equipped));
  assert.ok(pkg.some((i) => i.category === 'gear'));
});

test('equipping new armor unequips previous armor and live-updates AC on made character', () => {
  const draft = createInitialBuilderDraft('5e-2024');
  draft.name = 'Ser Valen';
  draft.classId = '5e24-fighter';
  draft.baseAbilities = { str: 16, dex: 12, con: 14, int: 10, wis: 12, cha: 10 };
  const char = buildCharacterFromWizard(draft);
  const initialAc = calculateArmorClass(char).standard;

  const plate = EQUIPMENT_CATALOG.find((e) => e.id === 'eq-plate')!;
  let inv = ensureSheetInventory(char);
  inv = addCatalogItemToInventory(inv, plate, { equipOnAdd: true });
  const plateItem = inv.find((i) => i.name === 'Plate Armor');
  assert.ok(plateItem && plateItem.equipped);

  const equippedArmors = inv.filter((i) => i.category === 'armor' && i.equipped);
  assert.equal(equippedArmors.length, 1, 'Only one armor item should be equipped at once');

  const updated = syncCharacterSheetFromInventory(char, inv, 250);
  assert.equal(updated.goldPieces, 250);
  assert.equal(updated.armor.baseAc, 18);
  assert.ok(calculateArmorClass(updated).standard >= initialAc);
});

test('editing an existing weapon item and adding a custom weapon live-syncs Weapons & Strikes', () => {
  const draft = createInitialBuilderDraft('5e-2014');
  draft.name = 'Lyra';
  draft.classId = '5e14-rogue';
  const char = buildCharacterFromWizard(draft);
  let inv = ensureSheetInventory(char);

  const firstWeapon = inv.find((i) => i.category === 'weapon');
  assert.ok(firstWeapon);

  inv = updateInventoryItem(inv, firstWeapon.id, {
    name: 'Moonblade Rapier',
    weaponStats: {
      ability: 'dex',
      damageDice: '1d8',
      damageType: 'radiant',
      magicBonus: 2,
      isFinesse: true,
    },
  });

  inv = addCustomItemToInventory(inv, {
    name: 'Sunfire Dagger',
    category: 'weapon',
    costGp: 300,
    quantity: 1,
    weightLb: 1,
    equipped: true,
    summary: '1d4+1 fire · Finesse',
    weaponStats: {
      ability: 'dex',
      damageDice: '1d4',
      damageType: 'fire',
      magicBonus: 1,
      isFinesse: true,
    },
  });

  const synced = syncCharacterSheetFromInventory(char, inv);
  const editedWeapon = synced.weapons.find((w) => w.name === 'Moonblade Rapier');
  const customWeapon = synced.weapons.find((w) => w.name === 'Sunfire Dagger');
  assert.ok(editedWeapon);
  assert.equal(editedWeapon.magicBonus, 2);
  assert.equal(editedWeapon.damageType, 'radiant');
  assert.ok(customWeapon);
  assert.equal(customWeapon.damageType, 'fire');
});

test('quantity adjustments, weight calculation, equip toggle, and removal work cleanly', () => {
  const potion = EQUIPMENT_CATALOG.find((e) => e.id === 'eq-potion-healing')!;
  let inv = addCatalogItemToInventory([], potion);
  inv = addCatalogItemToInventory(inv, potion); // stacks to qty 2
  assert.equal(inv.length, 1);
  assert.equal(inv[0].quantity, 2);
  assert.equal(computeTotalWeightLb(inv), 1);

  inv = adjustInventoryQuantity(inv, inv[0].id, 1);
  assert.equal(inv[0].quantity, 3);

  inv = toggleEquipInventoryItem(inv, inv[0].id);
  assert.equal(inv[0].equipped, true);

  inv = removeInventoryItem(inv, inv[0].id);
  assert.equal(inv.length, 0);
});
