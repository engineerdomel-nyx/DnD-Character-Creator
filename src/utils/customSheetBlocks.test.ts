import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clearAllBlockValues,
  computeAbilityModifier,
  computeBlockSnapTargetCell,
  computeResizedBubbleSpan,
  computeResizedGridSpan,
  computeSnapTargetCell,
  createBlockByType,
  createBlocksForPreset,
  createSpellLevelBlock,
  CURRENCY_WRITEIN_BUBBLE_ID,
  getNextSpellBlockLevel,
  normalizeCustomSheetBlock,
  normalizeCustomSheetTemplate,
  packBlockBubbles,
  packBubblesCompact,
  packSheetBlocks,
  removeBlockFromSheet,
  reorderBlockBubbles,
  reorderSheetBlocks,
  reorderSpellBubbles,
  resolveBubbleGridLayout,
  resolveSheetBlockGridLayout,
  setBlockGridSize,
  setBubbleGridSize,
  setSpellBubbleGridSize,
  snapBlockBubblePosition,
  snapBubbleToCell,
  snapSheetBlockPosition,
  snapSheetBlockToCell,
  snapSpellBubblePosition,
  toggleBlockWidth,
  updateSpellBubble,
  WIDGET_SIZE_PRESETS,
} from './customSheetBlocks';

test('full preset creates 13 distinct modular blocks with separate Equipment & Inventory and Currency & Coins', () => {
  const blocks = createBlocksForPreset('full', '5e-2024');
  assert.equal(blocks.length, 13);
  const types = new Set(blocks.map((b) => b.type));
  assert.equal(types.size, 13);
  assert.ok(types.has('identity'));
  assert.ok(types.has('abilities'));
  assert.ok(types.has('vitals'));
  assert.ok(types.has('saves'));
  assert.ok(types.has('skills'));
  assert.ok(types.has('attacks'));
  assert.ok(types.has('spells'));
  assert.ok(types.has('features'));
  assert.ok(types.has('inventory'));
  assert.ok(types.has('currency'));
  assert.ok(types.has('conditions'));
  assert.ok(types.has('proficiencies'));
  assert.ok(types.has('notes'));

  const inventoryBlock = blocks.find((b) => b.type === 'inventory');
  assert.ok(inventoryBlock);
  assert.equal(inventoryBlock.title, 'Equipment & Inventory');
  assert.ok(
    !inventoryBlock.rows.some((r) => r.label.toLowerCase().includes('currency'))
  );

  for (const b of blocks) {
    assert.ok(b.colSpan >= 1 && b.colSpan <= 4);
    assert.ok(b.rowSpan >= 1 && b.rowSpan <= 4);
    for (const r of b.rows) {
      assert.ok((r.colSpan ?? 2) >= 1 && (r.colSpan ?? 2) <= 4);
      assert.ok((r.rowSpan ?? 1) === 1 || (r.rowSpan ?? 1) === 2);
    }
  }
});

test('currency block includes fixed edition-accurate coins with no zero-filled blanks plus an open write-in notesText field', () => {
  const dndCurrency = createBlockByType('currency', '5e-2024', 'c1');
  assert.deepEqual(
    dndCurrency.rows.map((r) => r.label),
    ['PP', 'GP', 'EP', 'SP', 'CP']
  );
  assert.equal(dndCurrency.rows[0].value, '');
  assert.equal(dndCurrency.notesText, '');

  const pfCurrency = createBlockByType('currency', 'pf2e', 'c2');
  assert.deepEqual(
    pfCurrency.rows.map((r) => r.label),
    ['PP', 'GP', 'SP', 'CP']
  );
  assert.equal(pfCurrency.rows[0].value, '');
  assert.equal(pfCurrency.notesText, '');
});

test('modular bubbles inside any block can be reordered and resized independently', () => {
  const blocks = createBlocksForPreset('combat', '5e-2024');
  const vitals = blocks.find((b) => b.type === 'vitals');
  assert.ok(vitals);
  const firstId = vitals.rows[0].id;
  const secondId = vitals.rows[1].id;

  const reordered = reorderBlockBubbles(blocks, vitals.id, 0, 1);
  const reorderedVitals = reordered.find((b) => b.id === vitals.id);
  assert.ok(reorderedVitals);
  assert.equal(reorderedVitals.rows[0].id, secondId);
  assert.equal(reorderedVitals.rows[1].id, firstId);
  // original remains untouched
  assert.equal(vitals.rows[0].id, firstId);

  const resized = setBubbleGridSize(reordered, vitals.id, firstId, 4, 2);
  const resizedBubble = resized
    .find((b) => b.id === vitals.id)
    ?.rows.find((r) => r.id === firstId);
  assert.equal(resizedBubble?.colSpan, 4);
  assert.equal(resizedBubble?.rowSpan, 2);
});

test('sequential spell-level blocks auto-assign 0-Level/Cantrips, then 1st-Level, then 2nd-Level', () => {
  let blocks = createBlocksForPreset('blank', '5e-2024');

  const firstLevel = getNextSpellBlockLevel(blocks, '5e-2024');
  assert.equal(firstLevel, 0);
  const cantripBlock = createSpellLevelBlock('5e-2024', firstLevel, 's0');
  assert.equal(cantripBlock.title, '0-Level / Cantrips');
  assert.equal(cantripBlock.spellLevel, 0);
  assert.deepEqual(cantripBlock.spells, []);
  blocks = [...blocks, cantripBlock];

  const secondLevel = getNextSpellBlockLevel(blocks, '5e-2024');
  assert.equal(secondLevel, 1);
  const level1Block = createSpellLevelBlock('5e-2024', secondLevel, 's1');
  assert.equal(level1Block.title, '1st-Level Spells');
  blocks = [...blocks, level1Block];

  const thirdLevel = getNextSpellBlockLevel(blocks, '5e-2024');
  assert.equal(thirdLevel, 2);
  const level2Block = createSpellLevelBlock('5e-2024', thirdLevel, 's2');
  assert.equal(level2Block.title, '2nd-Level Spells');
  assert.equal(level2Block.spellSlotsTotal, '');

  // Spell bubbles inside a spell-level block can also be reordered and resized
  const populated = [
    {
      ...cantripBlock,
      spells: [
        {
          id: 'sp-1',
          name: 'Fire Bolt',
          baseLevel: 0,
          school: 'Evocation',
          castingTime: '1 Action',
          range: '120 ft',
          damageDice: '1d10',
          damageType: 'fire',
          description: 'Hurl a mote of fire.',
          colSpan: 4 as const,
          rowSpan: 1 as const,
        },
        {
          id: 'sp-2',
          name: 'Ray of Frost',
          baseLevel: 0,
          school: 'Evocation',
          castingTime: '1 Action',
          range: '60 ft',
          damageDice: '1d8',
          damageType: 'cold',
          description: 'Frigid beam.',
          colSpan: 4 as const,
          rowSpan: 1 as const,
        },
      ],
    },
  ];
  const swapped = reorderSpellBubbles(populated, cantripBlock.id, 0, 1);
  assert.equal(swapped[0].spells?.[0].id, 'sp-2');
  const resizedSpell = setSpellBubbleGridSize(swapped, cantripBlock.id, 'sp-2', 2, 2);
  assert.equal(resizedSpell[0].spells?.[0].colSpan, 2);
  assert.equal(resizedSpell[0].spells?.[0].rowSpan, 2);

  const editedSpell = updateSpellBubble(resizedSpell, cantripBlock.id, 'sp-2', {
    name: 'Empowered Ray of Frost',
    damageDice: '2d8',
    damageType: 'cold',
  });
  assert.equal(editedSpell[0].spells?.[0].name, 'Empowered Ray of Frost');
  assert.equal(editedSpell[0].spells?.[0].damageDice, '2d8');
});

test('computeResizedBubbleSpan snaps corner drag deltas to 1..4 cols and 1..2 rows', () => {
  const grown = computeResizedBubbleSpan({
    startColSpan: 2,
    startRowSpan: 1,
    deltaX: 200,
    deltaY: 90,
    colUnitPx: 100,
    rowUnitPx: 80,
  });
  assert.equal(grown.colSpan, 4);
  assert.equal(grown.rowSpan, 2);

  const shrunkFull = computeResizedBubbleSpan({
    startColSpan: 4,
    startRowSpan: 2,
    deltaX: -320,
    deltaY: -100,
    colUnitPx: 100,
    rowUnitPx: 80,
    snapMode: 'full',
  });
  assert.equal(shrunkFull.colSpan, 1);
  assert.equal(shrunkFull.rowSpan, 1);

  const shrunkHalf = computeResizedBubbleSpan({
    startColSpan: 2,
    startRowSpan: 1,
    deltaX: -50,
    deltaY: -40,
    colUnitPx: 100,
    rowUnitPx: 80,
    snapMode: 'half',
  });
  assert.equal(shrunkHalf.colSpan, 1.5);
  assert.equal(shrunkHalf.rowSpan, 0.5);
});

test('clearAllBlockValues blanks every field cleanly for handwritten printable sheets', () => {
  const blocks = createBlocksForPreset('full', '5e-2024');
  const cleared = clearAllBlockValues(blocks);
  for (const b of cleared) {
    assert.equal(b.notesText, '');
    for (const r of b.rows) {
      assert.equal(r.value, '');
    }
  }
});

test('normalizeCustomSheetTemplate splits legacy combined inventory+currency sheets cleanly', () => {
  const migrated = normalizeCustomSheetTemplate({
    id: 'legacy-1',
    name: 'Legacy Sheet',
    system: '5e-2014',
    author: 'Tester',
    updatedAt: '2026-11-29',
    blocks: [
      {
        id: 'old-inv',
        type: 'inventory',
        title: 'Inventory & Currency',
        width: 'half',
        colSpan: 2,
        rowSpan: 2,
        rows: [
          { id: 'c', label: 'Currency', value: '15 gp' },
          { id: 'p', label: 'Backpack', value: '1' },
        ],
      },
    ],
  });

  assert.equal(migrated.blocks.length, 2);
  assert.equal(migrated.blocks[0].type, 'inventory');
  assert.equal(migrated.blocks[0].title, 'Equipment & Inventory');
  assert.equal(migrated.blocks[0].rows.length, 1);
  assert.equal(migrated.blocks[1].type, 'currency');
  assert.deepEqual(
    migrated.blocks[1].rows.map((r) => r.label),
    ['PP', 'GP', 'EP', 'SP', 'CP']
  );
  assert.equal(migrated.characterClass, 'Sorcerer');
});

test('edition-aware saves block adapts between Pathfinder 3 saves and D&D 6 saves', () => {
  const pf2Saves = createBlockByType('saves', 'pf2e', 't1');
  const dndSaves = createBlockByType('saves', '5e-2014', 't2');
  assert.equal(pf2Saves.rows.length, 3);
  assert.equal(dndSaves.rows.length, 6);
  assert.equal(pf2Saves.rows[0].label, 'Fortitude');
  assert.equal(dndSaves.rows[0].label, 'Strength Save');
});

test('setBlockGridSize applies phone home-screen sizes (4x2, 4x1, 2x4, etc.) and clamps safely', () => {
  const blocks = createBlocksForPreset('combat', '5e-2024');
  const targetId = blocks[1].id;

  const sized2x4 = setBlockGridSize(blocks, targetId, 2, 4);
  assert.equal(sized2x4[1].colSpan, 2);
  assert.equal(sized2x4[1].rowSpan, 4);
  assert.equal(sized2x4[1].width, 'half');

  const sized4x1 = setBlockGridSize(blocks, targetId, 4, 1);
  assert.equal(sized4x1[1].colSpan, 4);
  assert.equal(sized4x1[1].rowSpan, 1);
  assert.equal(sized4x1[1].width, 'full');

  const clamped = setBlockGridSize(blocks, targetId, 9, 0);
  assert.equal(clamped[1].colSpan, 4);
  assert.equal(clamped[1].rowSpan, 0.5);

  const halfSized = setBlockGridSize(blocks, targetId, 1.5, 2.5);
  assert.equal(halfSized[1].colSpan, 1.5);
  assert.equal(halfSized[1].rowSpan, 2.5);

  assert.ok(WIDGET_SIZE_PRESETS.some((p) => p.label === '4×2'));
  assert.ok(WIDGET_SIZE_PRESETS.some((p) => p.label === '4×1'));
  assert.ok(WIDGET_SIZE_PRESETS.some((p) => p.label === '2×4'));
  assert.ok(WIDGET_SIZE_PRESETS.some((p) => p.label === '1.5×1.5'));
  assert.ok(WIDGET_SIZE_PRESETS.some((p) => p.label === '0.5×1'));
});

test('computeResizedGridSpan snaps photo-style corner drag deltas accurately to 1..4 grid units', () => {
  const expanded = computeResizedGridSpan({
    startColSpan: 2,
    startRowSpan: 2,
    deltaX: 380,
    deltaY: 220,
    colUnitPx: 190,
    rowUnitPx: 110,
  });
  assert.equal(expanded.colSpan, 4);
  assert.equal(expanded.rowSpan, 4);

  const shrunk = computeResizedGridSpan({
    startColSpan: 4,
    startRowSpan: 2,
    deltaX: -400,
    deltaY: -120,
    colUnitPx: 190,
    rowUnitPx: 110,
  });
  assert.equal(shrunk.colSpan, 2);
  assert.equal(shrunk.rowSpan, 1);
});

test('normalizeCustomSheetBlock migrates legacy half/full blocks without data loss', () => {
  const legacyFull = normalizeCustomSheetBlock({
    id: 'old-1',
    type: 'attacks',
    title: 'Attacks',
    width: 'full',
    rows: [],
  });
  assert.equal(legacyFull.colSpan, 4);
  assert.equal(legacyFull.rowSpan, 2);

  const legacyHalf = normalizeCustomSheetBlock({
    id: 'old-2',
    type: 'vitals',
    title: 'Vitals',
    width: 'half',
    rows: [],
  });
  assert.equal(legacyHalf.colSpan, 2);
  assert.equal(legacyHalf.rowSpan, 2);
});

test('reorderSheetBlocks, toggleBlockWidth, and removeBlockFromSheet operate immutably', () => {
  const initial = createBlocksForPreset('combat', '5e-2024');
  const firstId = initial[0].id;
  const secondId = initial[1].id;

  const reordered = reorderSheetBlocks(initial, 0, 1);
  assert.equal(reordered[0].id, secondId);
  assert.equal(reordered[1].id, firstId);
  assert.equal(initial[0].id, firstId);

  const toggled = toggleBlockWidth(initial, firstId);
  assert.equal(toggled[0].width, 'half');
  assert.equal(toggled[0].colSpan, 2);
  assert.equal(initial[0].width, 'full');

  const removed = removeBlockFromSheet(initial, firstId);
  assert.equal(removed.length, initial.length - 1);
  assert.ok(!removed.some((b) => b.id === firstId));
});

test('computeAbilityModifier calculates modifiers and returns empty string when blank (never auto-filling +0)', () => {
  assert.equal(computeAbilityModifier('10'), '+0');
  assert.equal(computeAbilityModifier('18'), '+4');
  assert.equal(computeAbilityModifier('8'), '-1');
  assert.equal(computeAbilityModifier('20'), '+5');
  assert.equal(computeAbilityModifier(''), '');
  assert.equal(computeAbilityModifier('   '), '');
  assert.equal(computeAbilityModifier('abc'), '');
});

test('resolveBubbleGridLayout packs unplaced bubbles and preserves explicit 2D coordinates without overlap', () => {
  const layout = resolveBubbleGridLayout([
    { id: 'a', colSpan: 2, rowSpan: 1 },
    { id: 'b', colSpan: 2, rowSpan: 1 },
    { id: 'c', colSpan: 2, rowSpan: 1, colStart: 3, rowStart: 3 },
  ]);
  assert.equal(layout.placements.a.colStart, 1);
  assert.equal(layout.placements.a.rowStart, 1);
  assert.equal(layout.placements.b.colStart, 3);
  assert.equal(layout.placements.b.rowStart, 1);
  // Explicit custom slot at Col 3, Row 3 is preserved (creating custom whitespace)
  assert.equal(layout.placements.c.colStart, 3);
  assert.equal(layout.placements.c.rowStart, 3);
  assert.equal(layout.totalRows, 3);
  assert.equal(layout.hasGaps, true);
});

test('computeSnapTargetCell maps pointer coordinates to clamped 4-column snap cells and allows dropping onto a new bottom row', () => {
  const topRight = computeSnapTargetCell({
    pointerX: 310,
    pointerY: 110,
    gridLeft: 100,
    gridTop: 100,
    gridWidth: 400,
    colSpan: 2,
    rowSpan: 1,
    rowUnitPx: 80,
    gapPx: 6,
    maxRows: 3,
  });
  assert.equal(topRight.colStart, 3);
  assert.equal(topRight.rowStart, 1);

  const bottomNewRow = computeSnapTargetCell({
    pointerX: 460,
    pointerY: 420,
    gridLeft: 100,
    gridTop: 100,
    gridWidth: 400,
    colSpan: 2,
    rowSpan: 1,
    rowUnitPx: 80,
    gapPx: 6,
    maxRows: 3,
  });
  // Clamped to colStart <= 3 for colSpan=2, and rowStart <= maxRows + 1 = 4
  assert.equal(bottomNewRow.colStart, 3);
  assert.equal(bottomNewRow.rowStart, 4);
});

test('snapBubbleToCell swaps cleanly on neighbor drop, supports custom empty slots, and packBubblesCompact closes gaps', () => {
  const items = [
    { id: 'str', colSpan: 2 as const, rowSpan: 1 as const, colStart: 1 as const, rowStart: 1 },
    { id: 'dex', colSpan: 2 as const, rowSpan: 1 as const, colStart: 3 as const, rowStart: 1 },
    { id: 'con', colSpan: 2 as const, rowSpan: 1 as const, colStart: 1 as const, rowStart: 2 },
  ];

  // Drag DEX onto STR -> instant smart swap
  const swapped = snapBubbleToCell(items, 'dex', 1, 1);
  assert.equal(swapped.dex.colStart, 1);
  assert.equal(swapped.dex.rowStart, 1);
  assert.equal(swapped.str.colStart, 3);
  assert.equal(swapped.str.rowStart, 1);
  assert.equal(swapped.con.colStart, 1);
  assert.equal(swapped.con.rowStart, 2);

  // Drag CON into open custom slot (Col 3, Row 3)
  const customPlaced = snapBubbleToCell(items, 'con', 3, 3);
  assert.equal(customPlaced.con.colStart, 3);
  assert.equal(customPlaced.con.rowStart, 3);
  assert.equal(customPlaced.str.colStart, 1);
  assert.equal(customPlaced.str.rowStart, 1);

  // Auto-pack closes empty gap while preserving reading order
  const packed = packBubblesCompact(Object.values(customPlaced));
  assert.equal(packed.con.colStart, 1);
  assert.equal(packed.con.rowStart, 2);
});

test('snapBlockBubblePosition works on standard blocks, unified Currency board (coins + write-in space), and Spell Level blocks', () => {
  const blocks = createBlocksForPreset('full', '5e-2024');
  const currency = blocks.find((b) => b.type === 'currency');
  assert.ok(currency);
  assert.equal(currency.notesColStart, 3);
  assert.equal(currency.notesRowStart, 1);

  // Drag Currency Write-In Space to Left side (Col 1, Row 1) — coins smoothly reflow without overlapping!
  const snappedCurrencyBlocks = snapBlockBubblePosition(
    blocks,
    currency.id,
    CURRENCY_WRITEIN_BUBBLE_ID,
    1,
    1
  );
  const updatedCurrency = snappedCurrencyBlocks.find((b) => b.id === currency.id);
  assert.ok(updatedCurrency);
  assert.equal(updatedCurrency.notesColStart, 1);
  assert.equal(updatedCurrency.notesRowStart, 1);
  // Ensure no coin overlaps cells (1..2, 1..2)
  for (const coin of updatedCurrency.rows) {
    const cStart = coin.colStart ?? 1;
    const rStart = coin.rowStart ?? 1;
    const overlapsWriteIn = cStart <= 2 && rStart <= 2;
    assert.equal(overlapsWriteIn, false, `Coin ${coin.label} should not overlap snapped Write-In Space`);
  }

  // Test Spell Level block snap & pack
  const spellBlock = {
    ...createSpellLevelBlock('5e-2024', 0, 'snap-s0'),
    spells: [
      {
        id: 'sp-a',
        name: 'Fire Bolt',
        baseLevel: 0,
        school: 'Evocation',
        castingTime: '1 Action',
        range: '120 ft',
        description: 'Fire mote.',
        colSpan: 2 as const,
        rowSpan: 1 as const,
        colStart: 1 as const,
        rowStart: 1,
      },
      {
        id: 'sp-b',
        name: 'Ray of Frost',
        baseLevel: 0,
        school: 'Evocation',
        castingTime: '1 Action',
        range: '60 ft',
        description: 'Cold beam.',
        colSpan: 2 as const,
        rowSpan: 1 as const,
        colStart: 3 as const,
        rowStart: 1,
      },
    ],
  };
  const snappedSpells = snapSpellBubblePosition([spellBlock], spellBlock.id, 'sp-a', 3, 2);
  const movedA = snappedSpells[0].spells?.find((s) => s.id === 'sp-a');
  assert.equal(movedA?.colStart, 3);
  assert.equal(movedA?.rowStart, 2);

  const packedSpells = packBlockBubbles(snappedSpells, spellBlock.id);
  const packedA = packedSpells[0].spells?.find((s) => s.id === 'sp-a');
  assert.equal(packedA?.rowStart, 1);
});

test('resolveSheetBlockGridLayout packs unplaced sheet blocks, preserves custom 2D slots up to 48 rows, and detects gaps', () => {
  const layout = resolveSheetBlockGridLayout([
    { id: 'identity', colSpan: 4, rowSpan: 2 },
    { id: 'abilities', colSpan: 2, rowSpan: 2 },
    { id: 'vitals', colSpan: 2, rowSpan: 2, colStart: 3, rowStart: 6 },
  ]);

  assert.equal(layout.placements.identity.colStart, 1);
  assert.equal(layout.placements.identity.rowStart, 1);
  assert.equal(layout.placements.abilities.colStart, 1);
  assert.equal(layout.placements.abilities.rowStart, 3);
  // Explicit custom slot preserved with whitespace above it
  assert.equal(layout.placements.vitals.colStart, 3);
  assert.equal(layout.placements.vitals.rowStart, 6);
  assert.equal(layout.totalRows, 7);
  assert.equal(layout.hasGaps, true);
});

test('computeBlockSnapTargetCell clamps colStart to valid span bounds and allows dropping onto a new bottom row', () => {
  const rightSlot = computeBlockSnapTargetCell({
    pointerX: 620,
    pointerY: 390,
    gridLeft: 100,
    gridTop: 100,
    gridWidth: 800,
    colSpan: 2,
    rowSpan: 2,
    rowUnitPx: 128,
    gapPx: 12,
    maxRows: 6,
  });
  assert.equal(rightSlot.colStart, 3);
  assert.equal(rightSlot.rowStart, 3);

  const clampedOverflow = computeBlockSnapTargetCell({
    pointerX: 980,
    pointerY: 1600,
    gridLeft: 100,
    gridTop: 100,
    gridWidth: 800,
    colSpan: 3,
    rowSpan: 2,
    rowUnitPx: 128,
    gapPx: 12,
    maxRows: 6,
  });
  // colSpan=3 -> colStart must clamp to 1..2; rowStart clamps to maxRows + 1 = 7
  assert.equal(clampedOverflow.colStart, 2);
  assert.equal(clampedOverflow.rowStart, 7);
});

test('snapSheetBlockPosition smart-swaps outer blocks, preserves custom open slots, and packSheetBlocks compacts gaps', () => {
  const blocks = createBlocksForPreset('combat', '5e-2024');
  const abilities = blocks.find((b) => b.type === 'abilities');
  const vitals = blocks.find((b) => b.type === 'vitals');
  assert.ok(abilities);
  assert.ok(vitals);

  // Initial resolved positions: identity (1,1 4x2), abilities (1,3 2x2), vitals (3,3 2x2)
  const initialLayout = resolveSheetBlockGridLayout(blocks);
  assert.equal(initialLayout.placements[abilities.id].colStart, 1);
  assert.equal(initialLayout.placements[abilities.id].rowStart, 3);
  assert.equal(initialLayout.placements[vitals.id].colStart, 3);
  assert.equal(initialLayout.placements[vitals.id].rowStart, 3);

  // Snap Combat Vitals onto Ability Scores -> instant smart swap
  const swapped = snapSheetBlockPosition(blocks, vitals.id, 1, 3);
  const swappedVitals = swapped.find((b) => b.id === vitals.id);
  const swappedAbilities = swapped.find((b) => b.id === abilities.id);
  assert.equal(swappedVitals?.colStart, 1);
  assert.equal(swappedVitals?.rowStart, 3);
  assert.equal(swappedAbilities?.colStart, 3);
  assert.equal(swappedAbilities?.rowStart, 3);

  // Snap Combat Vitals down into an open custom slot leaving whitespace at (1,3)
  const gapped = snapSheetBlockPosition(swapped, vitals.id, 3, 10);
  const movedVitals = gapped.find((b) => b.id === vitals.id);
  assert.equal(movedVitals?.colStart, 3);
  assert.equal(movedVitals?.rowStart, 10);
  assert.equal(resolveSheetBlockGridLayout(gapped).hasGaps, true);

  // Auto-Pack closes empty gaps cleanly with zero overlap
  const packed = packSheetBlocks(gapped);
  const packedLayout = resolveSheetBlockGridLayout(packed);
  assert.equal(packedLayout.hasGaps, false);

  // Also test snapSheetBlockToCell directly with multi-collision reflow
  const reflowed = snapSheetBlockToCell(
    [
      { id: 'wide', colSpan: 4, rowSpan: 2, colStart: 1, rowStart: 1 },
      { id: 'left', colSpan: 2, rowSpan: 2, colStart: 1, rowStart: 3 },
      { id: 'right', colSpan: 2, rowSpan: 2, colStart: 3, rowStart: 3 },
    ],
    'wide',
    1,
    3
  );
  assert.equal(reflowed.wide.colStart, 1);
  assert.equal(reflowed.wide.rowStart, 3);
  // Both left and right reflow without colliding with wide (rows 3..4)
  assert.ok(reflowed.left.rowStart !== 3 && reflowed.left.rowStart !== 4);
  assert.ok(reflowed.right.rowStart !== 3 && reflowed.right.rowStart !== 4);
});

test('half-snap block placement, half-snap resizing, locked dimensions, and downward-biased reflow', () => {
  // 1. Half-snap pointer targeting lands on .5 columns and .5 rows
  const halfTarget = computeBlockSnapTargetCell({
    pointerX: 100 + 250, // ~1.25 cols -> snaps to col 2 or 2.5
    pointerY: 100 + 56, // 1 half-row down (step = 112/2 = 56)
    gridLeft: 100,
    gridTop: 100,
    gridWidth: 792,
    colSpan: 1.5,
    rowSpan: 1.5,
    rowUnitPx: 104,
    gapPx: 8,
    maxRows: 8,
    snapMode: 'half',
  });
  assert.equal(halfTarget.colStart, 2.5);
  assert.equal(halfTarget.rowStart, 1.5);

  // Full-snap mode stays on whole grid cells
  const fullTarget = computeBlockSnapTargetCell({
    pointerX: 100 + 250,
    pointerY: 100 + 56,
    gridLeft: 100,
    gridTop: 100,
    gridWidth: 792,
    colSpan: 2,
    rowSpan: 2,
    rowUnitPx: 104,
    gapPx: 8,
    maxRows: 8,
    snapMode: 'full',
  });
  assert.equal(Number.isInteger(fullTarget.colStart), true);
  assert.equal(Number.isInteger(fullTarget.rowStart), true);

  // 2. Half-snap corner resize steps in 0.5 increments
  const halfResized = computeResizedGridSpan({
    startColSpan: 2,
    startRowSpan: 2,
    deltaX: -100,
    deltaY: 56,
    colUnitPx: 200,
    rowUnitPx: 112,
    snapMode: 'half',
  });
  assert.equal(halfResized.colSpan, 1.5);
  assert.equal(halfResized.rowSpan, 2.5);

  // 3. Moving a half-sized block locks all block sizes and nudges colliding neighbors gently downward (never teleporting to Row 1)
  const board = [
    { id: 'a', colSpan: 1.5 as const, rowSpan: 1.5 as const, colStart: 1 as const, rowStart: 3 },
    { id: 'b', colSpan: 2 as const, rowSpan: 2 as const, colStart: 1.5 as const, rowStart: 5 },
    { id: 'c', colSpan: 1.5 as const, rowSpan: 1.5 as const, colStart: 3.5 as const, rowStart: 5 },
  ];
  const snapped = snapSheetBlockToCell(board, 'a', 2.5, 5);
  assert.equal(snapped.a.colStart, 2.5);
  assert.equal(snapped.a.rowStart, 5);
  // Dimensions never change after moving/reflowing
  assert.equal(snapped.a.colSpan, 1.5);
  assert.equal(snapped.a.rowSpan, 1.5);
  assert.equal(snapped.b.colSpan, 2);
  assert.equal(snapped.b.rowSpan, 2);
  assert.equal(snapped.c.colSpan, 1.5);
  assert.equal(snapped.c.rowSpan, 1.5);
  // Colliding neighbors b and c stay at or below row 5 instead of jumping to empty Row 1!
  assert.ok(snapped.b.rowStart >= 5, `Expected b to stay >= row 5, got ${snapped.b.rowStart}`);
  assert.ok(snapped.c.rowStart >= 5, `Expected c to stay >= row 5, got ${snapped.c.rowStart}`);
});

test('setBlockGridSize on a freshly-created preset block anchors every block in place without jumping to Row 1', () => {
  const blocks = createBlocksForPreset('full', '5e-2024');
  const identity = blocks.find((b) => b.type === 'identity');
  const abilities = blocks.find((b) => b.type === 'abilities');
  const vitals = blocks.find((b) => b.type === 'vitals');
  assert.ok(identity && abilities && vitals);

  const beforeLayout = resolveSheetBlockGridLayout(blocks);
  assert.equal(beforeLayout.placements[identity.id].colStart, 1);
  assert.equal(beforeLayout.placements[identity.id].rowStart, 1);
  assert.equal(beforeLayout.placements[abilities.id].colStart, 1);
  assert.equal(beforeLayout.placements[abilities.id].rowStart, 3);

  const resized = setBlockGridSize(blocks, abilities.id, 1.5, 1.5);
  const nextIdentity = resized.find((b) => b.id === identity.id);
  const nextAbilities = resized.find((b) => b.id === abilities.id);
  const nextVitals = resized.find((b) => b.id === vitals.id);
  assert.ok(nextIdentity && nextAbilities && nextVitals);

  // Identity stays at (1, 1), Abilities stays anchored at (1, 3) with new 1.5x1.5 dimensions, and Vitals stays locked
  assert.equal(nextIdentity.colStart, 1);
  assert.equal(nextIdentity.rowStart, 1);
  assert.equal(nextIdentity.colSpan, identity.colSpan);
  assert.equal(nextIdentity.rowSpan, identity.rowSpan);
  assert.equal(nextAbilities.colStart, 1);
  assert.equal(nextAbilities.rowStart, 3);
  assert.equal(nextAbilities.colSpan, 1.5);
  assert.equal(nextAbilities.rowSpan, 1.5);
  assert.equal(nextVitals.colSpan, vitals.colSpan);
  assert.equal(nextVitals.rowSpan, vitals.rowSpan);
});


