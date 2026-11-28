import test from 'node:test';
import assert from 'node:assert/strict';
import type { CustomMapGrid } from '../types/ttrpg';
import {
  applyFogToCellKeys,
  getFogStatsForKeys,
  getGridCellKeysForCustomGrid,
  getMainGridAllCellKeys,
  sanitizeFogRecord,
} from './fogOfWar';

function makeGrid(overrides: Partial<CustomMapGrid>): CustomMapGrid {
  return {
    id: 'cg-test',
    label: 'Area Grid',
    x: 0,
    y: 0,
    cols: 4,
    rows: 4,
    cellScale: 1,
    color: '#D4A243',
    opacity: 0.85,
    visible: true,
    ...overrides,
  };
}

test('getMainGridAllCellKeys covers exact main grid dimensions', () => {
  const keys = getMainGridAllCellKeys(4, 3);
  assert.equal(keys.length, 12);
  assert.ok(keys.includes('0,0'));
  assert.ok(keys.includes('3,2'));
  assert.ok(!keys.includes('4,0'));
});

test('getGridCellKeysForCustomGrid maps integer and scaled custom grids cleanly', () => {
  const g1 = makeGrid({ x: 2, y: 3, cols: 3, rows: 2, cellScale: 1 });
  const keys1 = getGridCellKeysForCustomGrid(g1, 16, 12);
  assert.equal(keys1.length, 6);
  assert.deepEqual(
    keys1.sort(),
    ['2,3', '2,4', '3,3', '3,4', '4,3', '4,4'].sort()
  );

  // Scaled 0.5x grid: 4 cols x 4 rows => 2x2 primary cells
  const gHalf = makeGrid({ x: 5, y: 5, cols: 4, rows: 4, cellScale: 0.5 });
  const keysHalf = getGridCellKeysForCustomGrid(gHalf, 16, 12);
  assert.deepEqual(keysHalf.sort(), ['5,5', '5,6', '6,5', '6,6'].sort());

  // Fractional origin with tiny sliver (<0.05) should not bleed into neighbor cell
  const gFrac = makeGrid({ x: 1.98, y: 2.0, cols: 2, rows: 2, cellScale: 1 });
  const keysFrac = getGridCellKeysForCustomGrid(gFrac, 16, 12);
  // 1.98..3.98 overlaps col 1 by 0.02 (ignored), col 2 by 1.0, col 3 by 0.98
  assert.deepEqual(keysFrac.sort(), ['2,2', '2,3', '3,2', '3,3'].sort());
});

test('per-grid fog reveal clears only target custom grid while preserving other grids', () => {
  const allKeys = getMainGridAllCellKeys(16, 12);
  const fullFog = applyFogToCellKeys({}, allKeys, true);
  assert.equal(Object.keys(fullFog).length, 192);

  const tavernGrid = makeGrid({
    id: 'cg-tavern',
    label: 'Tavern Hall',
    x: 1,
    y: 1,
    cols: 5,
    rows: 4,
  });
  const cellarGrid = makeGrid({
    id: 'cg-cellar',
    label: 'Cellar Vault',
    x: 9,
    y: 5,
    cols: 5,
    rows: 4,
  });

  const tavernKeys = getGridCellKeysForCustomGrid(tavernGrid, 16, 12);
  const cellarKeys = getGridCellKeysForCustomGrid(cellarGrid, 16, 12);
  assert.equal(tavernKeys.length, 20);
  assert.equal(cellarKeys.length, 20);

  // Reveal Tavern Hall only
  const afterRevealTavern = applyFogToCellKeys(fullFog, tavernKeys, false);
  const tavernStats = getFogStatsForKeys(afterRevealTavern, tavernKeys);
  const cellarStats = getFogStatsForKeys(afterRevealTavern, cellarKeys);
  const mainStats = getFogStatsForKeys(afterRevealTavern, allKeys);

  assert.equal(tavernStats.foggedCount, 0);
  assert.equal(tavernStats.anyFogged, false);
  assert.equal(cellarStats.foggedCount, 20);
  assert.equal(cellarStats.allFogged, true);
  assert.equal(mainStats.foggedCount, 172);

  // Re-cover Tavern Hall
  const afterRecover = applyFogToCellKeys(afterRevealTavern, tavernKeys, true);
  assert.equal(getFogStatsForKeys(afterRecover, tavernKeys).allFogged, true);
  assert.equal(getFogStatsForKeys(afterRecover, allKeys).allFogged, true);
});

test('sanitizeFogRecord strips invalid keys, false entries, and out-of-bounds coordinates', () => {
  const sanitized = sanitizeFogRecord(
    {
      '0,0': true,
      '7,5': true,
      '8,5': true, // out of bounds for 8x6
      '2,2': false,
      badkey: true,
      '-1,0': true,
    },
    8,
    6
  );
  assert.deepEqual(sanitized, { '0,0': true, '7,5': true });
  assert.deepEqual(sanitizeFogRecord(null, 8, 6), {});
  assert.deepEqual(sanitizeFogRecord(['0,0'], 8, 6), {});
});
