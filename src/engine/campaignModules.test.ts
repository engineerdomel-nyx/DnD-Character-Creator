import test from 'node:test';
import assert from 'node:assert/strict';
import { CAMPAIGN_MODULES } from '../data/campaignModulesData.ts';
import {
  buildTacticalMapsFromModule,
  cloneModuleBooksForCampaign,
  cloneModuleMapFoliosForCampaign,
  getCompatibleModuleCounts,
  isCrossEditionModule,
  isModuleCompatibleWithSystem,
  searchCampaignModules,
} from './campaignModules.ts';
import type { GameSystem } from '../types/ttrpg.ts';

const ALL_EDITIONS: GameSystem[] = ['5e-2014', '5e-2024', 'pf1e', 'pf2e'];

test('Every supported edition has comprehensive exclusive and cross-edition modules with books & map folios', () => {
  for (const edition of ALL_EDITIONS) {
    const counts = getCompatibleModuleCounts(CAMPAIGN_MODULES, edition);
    assert.ok(
      counts.exclusive >= 6,
      `Expected >= 6 exclusive modules for ${edition}, got ${counts.exclusive}`
    );
    assert.ok(
      counts.crossEdition >= 5,
      `Expected >= 5 cross-edition modules for ${edition}, got ${counts.crossEdition}`
    );
    assert.equal(counts.total, counts.exclusive + counts.crossEdition);
  }

  // Every module in the catalog has at least 1 book/act and at least 1 associated map folio with maps
  for (const mod of CAMPAIGN_MODULES) {
    assert.ok(
      mod.books && mod.books.length >= 1,
      `Module ${mod.id} is missing books`
    );
    assert.ok(
      mod.mapFolios && mod.mapFolios.length >= 1,
      `Module ${mod.id} is missing mapFolios`
    );
    for (const folio of mod.mapFolios) {
      assert.ok(
        folio.maps.length >= 1,
        `Folio ${folio.id} on module ${mod.id} has no maps`
      );
    }
  }
});

test('Pathfinder 1e Shattered Star includes all 6 AP books, Poster Map Folio, and is strictly PF1e-only', () => {
  const pf1eResults = searchCampaignModules(CAMPAIGN_MODULES, {
    system: 'pf1e',
    query: 'Shattered Star',
  });
  assert.equal(pf1eResults.length, 1);
  const shatteredStar = pf1eResults[0];
  assert.equal(shatteredStar.id, 'mod-pf1e-shattered-star');
  assert.equal(shatteredStar.books?.length, 6);
  assert.equal(shatteredStar.books?.[0].title, 'Shards of Sin');
  assert.equal(shatteredStar.books?.[5].title, 'The Dead Heart of Xin');
  assert.ok(
    shatteredStar.mapFolios?.some((f) => f.title.includes('Shattered Star Poster Map Folio'))
  );

  // Searching by individual book name ("Shards of Sin") also locates Shattered Star under PF1e
  const byBook = searchCampaignModules(CAMPAIGN_MODULES, {
    system: 'pf1e',
    query: 'Shards of Sin',
  });
  assert.equal(byBook.length, 1);
  assert.equal(byBook[0].id, 'mod-pf1e-shattered-star');

  // Shattered Star must NEVER leak into 5e-2014, 5e-2024, or pf2e
  for (const other of ['5e-2014', '5e-2024', 'pf2e'] as GameSystem[]) {
    const otherResults = searchCampaignModules(CAMPAIGN_MODULES, {
      system: other,
      query: 'Shattered Star',
    });
    assert.equal(otherResults.length, 0, `Shattered Star leaked into ${other}`);
  }

  // Cloning books & generating folio battlemaps creates 3 playable tactical maps for the campaign
  const books = cloneModuleBooksForCampaign(shatteredStar);
  assert.equal(books.length, 6);
  assert.ok(books.every((b) => b.completed === false));

  const folios = cloneModuleMapFoliosForCampaign(shatteredStar);
  assert.equal(folios.length, 1);

  const generatedMaps = buildTacticalMapsFromModule(shatteredStar, 'camp-test-ss');
  assert.equal(generatedMaps.length, 3);
  for (const m of generatedMaps) {
    assert.equal(m.campaignId, 'camp-test-ss');
    assert.ok(Object.keys(m.terrain).length > 10, `Expected populated terrain on ${m.name}`);
  }
});

test('Edition-exclusive modules are strictly hidden from incompatible editions (Module A rule)', () => {
  const pf1eResults = searchCampaignModules(CAMPAIGN_MODULES, {
    system: 'pf1e',
    query: 'Rise of the Runelords',
  });
  assert.equal(pf1eResults.length, 1);
  assert.equal(isCrossEditionModule(pf1eResults[0]), false);

  for (const other of ['5e-2014', '5e-2024', 'pf2e'] as GameSystem[]) {
    assert.equal(
      searchCampaignModules(CAMPAIGN_MODULES, {
        system: other,
        query: 'Rise of the Runelords',
      }).length,
      0
    );
  }

  assert.equal(
    searchCampaignModules(CAMPAIGN_MODULES, {
      system: 'pf2e',
      query: 'Season of Ghosts',
    }).length,
    1
  );
  assert.equal(
    searchCampaignModules(CAMPAIGN_MODULES, {
      system: 'pf1e',
      query: 'Season of Ghosts',
    }).length,
    0
  );

  assert.equal(
    searchCampaignModules(CAMPAIGN_MODULES, {
      system: '5e-2024',
      query: 'Dragon Delves',
    }).length,
    1
  );
  assert.equal(
    searchCampaignModules(CAMPAIGN_MODULES, {
      system: '5e-2014',
      query: 'Dragon Delves',
    }).length,
    0
  );
});

test('Cross-edition modules appear under every edition they support and nowhere else (Module B rule)', () => {
  for (const valid of ['pf1e', '5e-2014'] as GameSystem[]) {
    const res = searchCampaignModules(CAMPAIGN_MODULES, {
      system: valid,
      query: 'Zeitgeist',
    });
    assert.equal(res.length, 1);
    assert.equal(isCrossEditionModule(res[0]), true);
  }
  for (const invalid of ['pf2e', '5e-2024'] as GameSystem[]) {
    assert.equal(
      searchCampaignModules(CAMPAIGN_MODULES, {
        system: invalid,
        query: 'Zeitgeist',
      }).length,
      0
    );
  }

  for (const valid of ['pf2e', '5e-2014', '5e-2024'] as GameSystem[]) {
    assert.equal(
      searchCampaignModules(CAMPAIGN_MODULES, {
        system: valid,
        query: 'Abomination Vaults',
      }).length,
      1
    );
  }
  assert.equal(
    searchCampaignModules(CAMPAIGN_MODULES, {
      system: 'pf1e',
      query: 'Abomination Vaults',
    }).length,
    0
  );

  for (const sys of ALL_EDITIONS) {
    assert.equal(
      searchCampaignModules(CAMPAIGN_MODULES, {
        system: sys,
        query: 'Kingmaker',
      }).length,
      1
    );
  }
});

test('Compatibility filter and search query narrow results accurately', () => {
  const pf1eExclusive = searchCampaignModules(CAMPAIGN_MODULES, {
    system: 'pf1e',
    compatibility: 'exclusive',
  });
  assert.ok(pf1eExclusive.length >= 20);
  assert.ok(pf1eExclusive.every((m) => !isCrossEditionModule(m)));
  assert.ok(pf1eExclusive.every((m) => isModuleCompatibleWithSystem(m, 'pf1e')));

  const pf1eCross = searchCampaignModules(CAMPAIGN_MODULES, {
    system: 'pf1e',
    compatibility: 'cross-edition',
  });
  assert.ok(pf1eCross.length >= 8);
  assert.ok(pf1eCross.every((m) => isCrossEditionModule(m)));

  const gothicResults = searchCampaignModules(CAMPAIGN_MODULES, {
    system: '5e-2014',
    query: 'Barovia',
  });
  assert.equal(gothicResults.length, 1);
  assert.equal(gothicResults[0].title, 'Curse of Strahd');
});
