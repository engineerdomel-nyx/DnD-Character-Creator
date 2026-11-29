import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDefaultItemProperties,
  getEditionCategorySchema,
  HOMEBREW_EDITION_ORDER,
  summarizeItemProperties,
  toggleMultiselectValue,
} from './homebrewEditionSchemas';
import type { HomebrewCategory } from '../types/ttrpg';

const ALL_CATEGORIES: HomebrewCategory[] = [
  'Weapon',
  'Armor',
  'Magic Weapon',
  'Magic Armor',
  'Spell',
  'Feat',
  'Class',
  'Subclass',
];

test('edition order follows PF1e -> PF2e -> 5e -> 5.5e and covers all 32 edition x category schemas', () => {
  assert.deepEqual(HOMEBREW_EDITION_ORDER, ['pf1e', 'pf2e', '5e-2014', '5e-2024']);

  for (const sys of HOMEBREW_EDITION_ORDER) {
    for (const cat of ALL_CATEGORIES) {
      const schema = getEditionCategorySchema(sys, cat);
      assert.ok(schema.fields.length >= 2, `Expected >=2 fields for ${sys}/${cat}`);
      assert.ok(schema.sourceReference.length > 10, `Expected sourceReference for ${sys}/${cat}`);

      const defaults = buildDefaultItemProperties(sys, cat);
      for (const f of schema.fields) {
        assert.ok(f.id in defaults, `Missing default key ${f.id} in ${sys}/${cat}`);
      }

      const summary = summarizeItemProperties(sys, cat, defaults);
      assert.ok(summary.levelOrCr.length > 0, `Expected derived levelOrCr for ${sys}/${cat}`);
    }
  }
});

test('PF1e sourcebook schemas include authentic PF1e characteristics', () => {
  const wpnIds = getEditionCategorySchema('pf1e', 'Weapon').fields.map((f) => f.id);
  assert.ok(wpnIds.includes('dmgSmall'));
  assert.ok(wpnIds.includes('dmgMedium'));
  assert.ok(wpnIds.includes('critical'));
  assert.ok(wpnIds.includes('weaponGroup'));

  const armIds = getEditionCategorySchema('pf1e', 'Armor').fields.map((f) => f.id);
  assert.ok(armIds.includes('armorCheckPenalty'));
  assert.ok(armIds.includes('arcaneSpellFailure'));

  const mwIds = getEditionCategorySchema('pf1e', 'Magic Weapon').fields.map((f) => f.id);
  assert.ok(mwIds.includes('aura'));
  assert.ok(mwIds.includes('casterLevel'));
  assert.ok(mwIds.includes('constructionReqs'));

  const spIds = getEditionCategorySchema('pf1e', 'Spell').fields.map((f) => f.id);
  assert.ok(spIds.includes('spellResistance'));
});

test('PF2e sourcebook schemas include Bulk, Traits, Fundamental/Property Runes, Cast Actions, and Heightened', () => {
  const wpnIds = getEditionCategorySchema('pf2e', 'Weapon').fields.map((f) => f.id);
  assert.ok(wpnIds.includes('bulk'));
  assert.ok(wpnIds.includes('traits'));
  assert.ok(wpnIds.includes('critSpec'));

  const mwIds = getEditionCategorySchema('pf2e', 'Magic Weapon').fields.map((f) => f.id);
  assert.ok(mwIds.includes('fundamentalRunes'));
  assert.ok(mwIds.includes('propertyRunes'));

  const spIds = getEditionCategorySchema('pf2e', 'Spell').fields.map((f) => f.id);
  assert.ok(spIds.includes('castActions'));
  assert.ok(spIds.includes('traditions'));
  assert.ok(spIds.includes('heightened'));
});

test('5e and 5.5e schemas distinguish 2024 Weapon Mastery, 2024 Feat Category, and 2024 Crafting', () => {
  const w5e = getEditionCategorySchema('5e-2014', 'Weapon').fields.map((f) => f.id);
  const w55 = getEditionCategorySchema('5e-2024', 'Weapon').fields.map((f) => f.id);
  assert.ok(!w5e.includes('mastery'));
  assert.ok(w55.includes('mastery'));

  const f55 = getEditionCategorySchema('5e-2024', 'Feat').fields.map((f) => f.id);
  assert.ok(f55.includes('featCategory2024'));
  assert.ok(f55.includes('repeatable'));

  const mw55 = getEditionCategorySchema('5e-2024', 'Magic Weapon').fields.map((f) => f.id);
  assert.ok(mw55.includes('crafting2024'));
});

test('toggleMultiselectValue adds and removes traits cleanly', () => {
  let v = toggleMultiselectValue('', 'Finesse');
  assert.equal(v, 'Finesse');
  v = toggleMultiselectValue(v, 'Reach');
  assert.equal(v, 'Finesse, Reach');
  v = toggleMultiselectValue(v, 'Finesse');
  assert.equal(v, 'Reach');
});
