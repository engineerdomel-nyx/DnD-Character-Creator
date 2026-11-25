import test from 'node:test';
import assert from 'node:assert/strict';
import { OFFICIAL_RULEBOOKS, COMPENDIUM_ENTRIES } from './compendiumData';
import { SPELL_CATALOG, EQUIPMENT_CATALOG } from './characterBuilderData';
import { FEAT_OPTIONS, FIGHTING_STYLE_OPTIONS, WEAPON_MASTERY_OPTIONS } from './levelUpData';
import type { CompendiumCategory, GameSystem } from '../types/ttrpg';

const ALL_SYSTEMS: GameSystem[] = ['5e-2014', '5e-2024', 'pf1e', 'pf2e'];

test('OFFICIAL_RULEBOOKS covers all four editions with valid official PDF links and unique IDs', () => {
  assert.ok(OFFICIAL_RULEBOOKS.length >= 120, `Expected >= 120 rulebooks, got ${OFFICIAL_RULEBOOKS.length}`);

  const ids = new Set<string>();
  const bySystem: Record<GameSystem, number> = {
    '5e-2014': 0,
    '5e-2024': 0,
    pf1e: 0,
    pf2e: 0,
  };

  for (const book of OFFICIAL_RULEBOOKS) {
    assert.ok(!ids.has(book.id), `Duplicate rulebook ID: ${book.id}`);
    ids.add(book.id);
    bySystem[book.system] += 1;

    assert.ok(book.title.trim().length > 0, `Missing title on ${book.id}`);
    assert.ok(
      typeof book.pdfUrl === 'string' && book.pdfUrl.startsWith('https://'),
      `Invalid or missing https pdfUrl on ${book.id}: ${book.pdfUrl}`
    );
    assert.ok(
      typeof book.pdfLabel === 'string' && book.pdfLabel.trim().length > 0,
      `Missing pdfLabel on ${book.id}`
    );
    if (book.referenceUrl) {
      assert.ok(
        book.referenceUrl.startsWith('https://'),
        `Invalid referenceUrl on ${book.id}: ${book.referenceUrl}`
      );
    }
  }

  for (const sys of ALL_SYSTEMS) {
    assert.ok(bySystem[sys] >= 12, `Expected >= 12 sourcebooks for ${sys}, got ${bySystem[sys]}`);
  }

  // Verify core legacy rulebook IDs remain preserved for existing links/characters
  const requiredIds = [
    'rb-5e14-phb',
    'rb-5e14-xgte',
    'rb-5e14-tcoe',
    'rb-55e-phb24',
    'rb-55e-dmg24',
    'rb-55e-mm25',
    'rb-pf1e-crb',
    'rb-pf1e-apg',
    'rb-pf2e-pc1',
    'rb-pf2e-pc2',
  ];
  for (const reqId of requiredIds) {
    assert.ok(ids.has(reqId), `Missing preserved rulebook ID: ${reqId}`);
  }
});

test('SPELL_CATALOG spans all four editions from Cantrips through 9th/10th level and preserves original spells', () => {
  assert.ok(SPELL_CATALOG.length >= 250, `Expected >= 250 spells, got ${SPELL_CATALOG.length}`);

  const systemsCount: Record<GameSystem, number> = {
    '5e-2014': 0,
    '5e-2024': 0,
    pf1e: 0,
    pf2e: 0,
  };
  const levels = new Set<number>();
  const spellNames = new Set<string>();

  for (const spell of SPELL_CATALOG) {
    systemsCount[spell.system] += 1;
    levels.add(spell.baseLevel);
    spellNames.add(spell.name);
    assert.ok(spell.name.trim().length > 0, 'Spell name must not be empty');
    assert.ok(spell.description.trim().length > 0, `Spell ${spell.name} missing description`);
  }

  for (const sys of ALL_SYSTEMS) {
    assert.ok(systemsCount[sys] >= 40, `Expected >= 40 spells for ${sys}, got ${systemsCount[sys]}`);
  }

  for (let lvl = 0; lvl <= 9; lvl += 1) {
    assert.ok(levels.has(lvl), `Expected spells at level ${lvl}`);
  }
  assert.ok(levels.has(10), 'Expected PF2e 10th-rank spells');

  const preservedSpells = [
    'Fire Bolt',
    'True Strike (2024)',
    'Shocking Grasp',
    'Divine Lance',
    'Heal (2-Action Font)',
    'Fireball',
    'Wish',
  ];
  for (const name of preservedSpells) {
    assert.ok(spellNames.has(name), `Expected preserved/iconic spell: ${name}`);
  }
});

test('FEAT_OPTIONS, FIGHTING_STYLE_OPTIONS, and WEAPON_MASTERY_OPTIONS cover all editions and preserve legacy IDs', () => {
  assert.ok(FEAT_OPTIONS.length >= 100, `Expected >= 100 feats, got ${FEAT_OPTIONS.length}`);
  assert.equal(FIGHTING_STYLE_OPTIONS.length, 10, 'Expected all 10 Fighting Styles');
  assert.equal(WEAPON_MASTERY_OPTIONS.length, 8, 'Expected all 8 2024 Weapon Masteries');

  const featIds = new Set<string>();
  const systemHits: Record<GameSystem, number> = {
    '5e-2014': 0,
    '5e-2024': 0,
    pf1e: 0,
    pf2e: 0,
  };

  for (const feat of FEAT_OPTIONS) {
    assert.ok(!featIds.has(feat.id), `Duplicate feat ID: ${feat.id}`);
    featIds.add(feat.id);
    for (const sys of feat.systems) {
      systemHits[sys] += 1;
    }
  }

  for (const sys of ALL_SYSTEMS) {
    assert.ok(systemHits[sys] >= 25, `Expected >= 25 feats for ${sys}, got ${systemHits[sys]}`);
  }

  const legacyFeatIds = [
    'feat-tough',
    'feat-war-caster',
    'feat-alert',
    'feat-sentinel',
    'feat-great-weapon-master',
    'feat-resilient-con',
    'feat-power-attack',
    'feat-spell-focus',
    'feat-fleet',
    'feat-battle-medicine',
    'feat-keen-mind',
    'feat-fey-touched-int',
    'feat-linguist',
    'feat-cunning-scholar',
    'feat-reactive-strike',
  ];
  for (const id of legacyFeatIds) {
    assert.ok(featIds.has(id), `Missing legacy feat ID: ${id}`);
  }
});

test('COMPENDIUM_ENTRIES has unique IDs, covers every category and edition, and links cleanly to sourcebooks', () => {
  assert.ok(COMPENDIUM_ENTRIES.length >= 900, `Expected >= 900 compendium entries, got ${COMPENDIUM_ENTRIES.length}`);
  assert.ok(EQUIPMENT_CATALOG.length >= 60, `Expected >= 60 equipment & magic items, got ${EQUIPMENT_CATALOG.length}`);

  const entryIds = new Set<string>();
  const categoriesSeen = new Set<CompendiumCategory>();
  const systemsSeen = new Set<GameSystem>();

  for (const entry of COMPENDIUM_ENTRIES) {
    assert.ok(!entryIds.has(entry.id), `Duplicate compendium entry ID: ${entry.id}`);
    entryIds.add(entry.id);
    categoriesSeen.add(entry.category);
    systemsSeen.add(entry.system);
  }

  const expectedCategories: CompendiumCategory[] = [
    'Spells',
    'Classes',
    'Species & Ancestries',
    'Backgrounds',
    'Feats & Masteries',
    'Equipment',
    'Monsters',
    'Conditions',
    'Core Rules',
  ];
  for (const cat of expectedCategories) {
    assert.ok(categoriesSeen.has(cat), `Missing compendium category: ${cat}`);
  }
  for (const sys of ALL_SYSTEMS) {
    assert.ok(systemsSeen.has(sys), `Missing compendium entries for system: ${sys}`);
  }

  const booksWithEntries = OFFICIAL_RULEBOOKS.filter((b) => b.entryCount > 0).length;
  assert.ok(booksWithEntries >= 20, `Expected >= 20 rulebooks with indexed entries, got ${booksWithEntries}`);
});
