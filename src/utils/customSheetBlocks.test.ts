import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeAbilityModifier,
  createBlockByType,
  createBlocksForPreset,
  createCustomSheetFromPreset,
  removeBlockFromSheet,
  reorderSheetBlocks,
  SHEET_BLOCK_CATALOG,
  toggleBlockWidth,
} from './customSheetBlocks';

test('full preset creates 12 distinct modular blocks covering every standard sheet area', () => {
  const blocks = createBlocksForPreset('full', '5e-2024');
  assert.equal(blocks.length, 12);
  const types = new Set(blocks.map((b) => b.type));
  assert.equal(types.size, 12);
  assert.ok(SHEET_BLOCK_CATALOG.some((c) => c.type === 'custom'));
});

test('edition-aware saves block adapts between Pathfinder 3 saves and D&D 6 saves', () => {
  const pf2Saves = createBlockByType('saves', 'pf2e', 't1');
  assert.equal(pf2Saves.rows.length, 3);
  assert.deepEqual(
    pf2Saves.rows.map((r) => r.label),
    ['Fortitude', 'Reflex', 'Will']
  );

  const dndSaves = createBlockByType('saves', '5e-2014', 't2');
  assert.equal(dndSaves.rows.length, 6);
});

test('reorderSheetBlocks, toggleBlockWidth, and removeBlockFromSheet operate immutably', () => {
  const sheet = createCustomSheetFromPreset('Test Sheet', 'pf1e', 'GM', 'combat');
  const firstId = sheet.blocks[0].id;
  const secondId = sheet.blocks[1].id;

  const reordered = reorderSheetBlocks(sheet.blocks, 0, 1);
  assert.equal(reordered[0].id, secondId);
  assert.equal(reordered[1].id, firstId);
  // Original unchanged
  assert.equal(sheet.blocks[0].id, firstId);

  const resized = toggleBlockWidth(reordered, firstId);
  const target = resized.find((b) => b.id === firstId);
  assert.equal(target?.width, 'half');

  const trimmed = removeBlockFromSheet(resized, secondId);
  assert.equal(trimmed.length, sheet.blocks.length - 1);
  assert.ok(!trimmed.some((b) => b.id === secondId));
});

test('computeAbilityModifier calculates standard TTRPG ability modifiers accurately', () => {
  assert.equal(computeAbilityModifier('10'), '+0');
  assert.equal(computeAbilityModifier('18'), '+4');
  assert.equal(computeAbilityModifier('8'), '-1');
  assert.equal(computeAbilityModifier('invalid'), '+0');
});
