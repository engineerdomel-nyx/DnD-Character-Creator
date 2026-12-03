import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addRowToSubBlock,
  addSubBlockToBlock,
  buildRowFromCatalogItem,
  canAddSecondSpellcastingStats,
  clearAllBlockValues,
  computeAbilityModifier,
  computeBlockSnapTargetCell,
  computeCustomSheetAutoAc,
  computeCustomSheetSkillBonus,
  computeResizedBubbleSpan,
  computeResizedGridSpan,
  computeSnapTargetCell,
  createBlockByType,
  createBlocksForPreset,
  createSpellLevelBlock,
  CURRENCY_WRITEIN_BUBBLE_ID,
  editionUsesClassSkills,
  getEditionCatalogItemsForBlock,
  getNextSpellBlockLevel,
  isPreparedSpellcasterClass,
  normalizeCustomSheetBlock,
  normalizeCustomSheetTemplate,
  packBlockBubbles,
  packBubblesCompact,
  packSheetBlocks,
  removeBlockFromSheet,
  removeSubBlockFromBlock,
  removeSubBlockRow,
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
  syncAutoAcToVitals,
  toggleBlockWidth,
  updateSpellBubble,
  updateSubBlockRow,
  updateSubBlockTitle,
  WIDGET_SIZE_PRESETS,
} from './customSheetBlocks';

test('full preset creates 14 distinct modular blocks including Skills, Armor & Shields, Equipment, and Currency', () => {
  const blocks = createBlocksForPreset('full', '5e-2024');
  assert.equal(blocks.length, 14);
  const types = new Set(blocks.map((b) => b.type));
  assert.equal(types.size, 14);
  assert.ok(types.has('identity'));
  assert.ok(types.has('abilities'));
  assert.ok(types.has('vitals'));
  assert.ok(types.has('saves'));
  assert.ok(types.has('skills'));
  assert.ok(types.has('attacks'));
  assert.ok(types.has('armor'));
  assert.ok(types.has('spells'));
  assert.ok(types.has('features'));
  assert.ok(types.has('inventory'));
  assert.ok(types.has('currency'));
  assert.ok(types.has('conditions'));
  assert.ok(types.has('proficiencies'));
  assert.ok(types.has('notes'));

  const skillsBlock = blocks.find((b) => b.type === 'skills');
  assert.ok(skillsBlock);
  assert.equal(skillsBlock.title, 'Skills');
  assert.equal(skillsBlock.rows.length, 18); // All 18 5e skills auto-populated

  const inventoryBlock = blocks.find((b) => b.type === 'inventory');
  assert.ok(inventoryBlock);
  assert.equal(inventoryBlock.title, 'Equipment & Inventory');
  assert.ok(
    !inventoryBlock.rows.some((r) => r.label.toLowerCase().includes('currency'))
  );

  // Vitals AC is automatically synced from Armor & Shields + DEX
  const vitalsBlock = blocks.find((b) => b.type === 'vitals');
  const acRow = vitalsBlock?.rows.find((r) => /armor class/i.test(r.label));
  assert.equal(acRow?.value, '17'); // Chain Shirt 13 + DEX +2 + Shield +2

  for (const b of blocks) {
    assert.ok(b.colSpan >= 0.5 && b.colSpan <= 4);
    assert.ok(b.rowSpan >= 0.5 && b.rowSpan <= 8);
    for (const r of b.rows) {
      assert.ok((r.colSpan ?? 1) >= 0.5 && (r.colSpan ?? 1) <= b.colSpan);
      assert.ok((r.rowSpan ?? 1) >= 0.5 && (r.rowSpan ?? 1) <= 6);
    }
  }
});

test('interior bubbles do not shrink when parent block width changes, and clamp only if parent shrinks narrower than bubble', () => {
  const blocks = createBlocksForPreset('combat', '5e-2024');
  const vitals = blocks.find((b) => b.type === 'vitals');
  assert.ok(vitals);
  assert.equal(vitals.colSpan, 2);
  // Default bubbles inside 2-col Vitals are physically 1-col wide
  assert.equal(vitals.rows[0].colSpan, 1);

  // Widen Vitals from 2 -> 4: interior bubble stays physically 1-col wide (never stretches/shrinks)
  const widened = setBlockGridSize(blocks, vitals.id, 4, 2);
  const widenedVitals = widened.find((b) => b.id === vitals.id)!;
  assert.equal(widenedVitals.colSpan, 4);
  assert.equal(widenedVitals.rows[0].colSpan, 1);

  // Resize bubble 0 to 3 cols inside the 4-col parent
  const bigBubbleBlocks = setBubbleGridSize(widened, vitals.id, widenedVitals.rows[0].id, 3, 1);
  const bigVitals = bigBubbleBlocks.find((b) => b.id === vitals.id)!;
  assert.equal(bigVitals.rows[0].colSpan, 3);
  assert.equal(bigVitals.rows[1].colSpan, 1);

  // Now shrink parent Vitals from 4 -> 2:
  // - 3-col bubble clamps to 2 (cannot be wider than its parent block)
  // - 1-col bubble stays 1 (does NOT shrink to 0.5!)
  const narrowed = setBlockGridSize(bigBubbleBlocks, vitals.id, 2, 2);
  const narrowedVitals = narrowed.find((b) => b.id === vitals.id)!;
  assert.equal(narrowedVitals.colSpan, 2);
  assert.equal(narrowedVitals.rows[0].colSpan, 2);
  assert.equal(narrowedVitals.rows[1].colSpan, 1);
});

test('blocks support free-movement 0.25-unit sizing beyond 4x4 up to 4x8 and magnetic snapping to adjacent blocks', () => {
  const blocks = createBlocksForPreset('combat', '5e-2024');
  const targetId = blocks[1].id;

  // Resize beyond Xx4 (e.g., 2.25 x 6.5)
  const tallFree = setBlockGridSize(blocks, targetId, 2.25, 6.5);
  const moved = tallFree.find((b) => b.id === targetId)!;
  assert.equal(moved.colSpan, 2.25);
  assert.equal(moved.rowSpan, 6.5);

  // Free resize with magnetic snap to adjacent sibling edge at col 3.5
  const magResized = computeResizedGridSpan({
    startColSpan: 2,
    startRowSpan: 2,
    deltaX: 90, // rawCol = 2.45 -> end = 3.45 -> snaps magnetically to sibling edge 3.5!
    deltaY: 440, // rawRow = 6 -> extends cleanly beyond 4!
    colUnitPx: 200,
    rowUnitPx: 110,
    snapMode: 'free',
    startColStart: 1,
    startRowStart: 1,
    siblingColEdges: [3.5],
    siblingRowEdges: [],
  });
  assert.equal(magResized.colSpan, 2.5);
  assert.equal(magResized.rowSpan, 6);

  assert.ok(WIDGET_SIZE_PRESETS.some((p) => p.label === '4×6'));
  assert.ok(WIDGET_SIZE_PRESETS.some((p) => p.label === '4×8'));
  assert.ok(WIDGET_SIZE_PRESETS.some((p) => p.label === '2×6'));
});

test('optional sub-blocks inside a block support creating, renaming, adding/editing/removing bubbles, and clearing', () => {
  let blocks = createBlocksForPreset('full', '5e-2024');
  const features = blocks.find((b) => b.type === 'features')!;
  blocks = addSubBlockToBlock(blocks, features.id, 'Class Features');
  const updated = blocks.find((b) => b.id === features.id)!;
  assert.equal(updated.subBlocks?.length, 1);
  const sub = updated.subBlocks![0];
  assert.equal(sub.title, 'Class Features');
  assert.equal(sub.rows.length, 1);

  blocks = updateSubBlockTitle(blocks, features.id, sub.id, 'Fighter Class Features');
  blocks = addRowToSubBlock(blocks, features.id, sub.id, {
    label: 'Action Surge',
    value: '1 / short rest',
  });
  const afterAdd = blocks.find((b) => b.id === features.id)!.subBlocks![0];
  assert.equal(afterAdd.title, 'Fighter Class Features');
  assert.equal(afterAdd.rows.length, 2);

  const surgeId = afterAdd.rows[1].id;
  blocks = updateSubBlockRow(blocks, features.id, sub.id, surgeId, {
    value: '2 / short rest',
  });
  assert.equal(
    blocks.find((b) => b.id === features.id)!.subBlocks![0].rows[1].value,
    '2 / short rest'
  );

  const cleared = clearAllBlockValues(blocks);
  assert.equal(
    cleared.find((b) => b.id === features.id)!.subBlocks![0].rows[1].value,
    ''
  );

  blocks = removeSubBlockRow(blocks, features.id, sub.id, surgeId);
  assert.equal(blocks.find((b) => b.id === features.id)!.subBlocks![0].rows.length, 1);

  blocks = removeSubBlockFromBlock(blocks, features.id, sub.id);
  assert.equal(blocks.find((b) => b.id === features.id)!.subBlocks?.length, 0);
});

test('Skills block auto-populates edition skills and PF1e Class Skill toggle adds +3 to total', () => {
  const pf1Blocks = createBlocksForPreset('full', 'pf1e');
  const pf1Skills = pf1Blocks.find((b) => b.type === 'skills')!;
  assert.equal(pf1Skills.title, 'Skills');
  assert.equal(pf1Skills.rows.length, 36); // All 36 PF1e skills
  assert.equal(editionUsesClassSkills('pf1e'), true);
  assert.equal(editionUsesClassSkills('5e-2024'), false);

  const perception = pf1Skills.rows.find((r) => r.label.startsWith('Perception'))!;
  // Default abilities has WIS 12 (+1). Untrained & not class skill -> +1
  const base = computeCustomSheetSkillBonus(perception, pf1Blocks, 'pf1e');
  assert.equal(base.formattedTotal, '+1');
  assert.equal(base.classSkillBonus, 0);

  // Toggle Class Skill + Trained -> WIS +1 + Ranks +1 + Class Skill +3 = +5
  const trainedClassSkill = computeCustomSheetSkillBonus(
    { ...perception, isProficient: true, isClassSkill: true },
    pf1Blocks,
    'pf1e'
  );
  assert.equal(trainedClassSkill.classSkillBonus, 3);
  assert.equal(trainedClassSkill.formattedTotal, '+5');
});

test('Armor block automatically calculates AC with DEX cap and syncs to Combat Vitals, plus edition item pickers work', () => {
  let blocks = createBlocksForPreset('combat', '5e-2024');
  const armorBlock = blocks.find((b) => b.type === 'armor')!;
  const armorCatalog = getEditionCatalogItemsForBlock('5e-2024', 'armor');
  const weaponCatalog = getEditionCatalogItemsForBlock('5e-2024', 'attacks');
  const invCatalog = getEditionCatalogItemsForBlock('5e-2024', 'inventory');
  assert.ok(armorCatalog.length > 0);
  assert.ok(weaponCatalog.length > 0);
  assert.ok(invCatalog.length > 0);

  const plate = armorCatalog.find((i) => i.name.toLowerCase().includes('plate') && i.armorStats?.armorCategory === 'heavy');
  assert.ok(plate);
  const plateRow = buildRowFromCatalogItem(plate, '5e-2024', 'armor', 'test-plate');
  assert.equal(plateRow.armorBaseAc, 18);
  assert.equal(plateRow.armorMaxDex, 0);

  // Replace armor block rows with Plate (18, max Dex 0) + Shield (+2) => AC 20
  blocks = blocks.map((b) =>
    b.id === armorBlock.id
      ? {
          ...b,
          rows: [
            plateRow,
            {
              id: 'shd-test',
              label: 'Shield',
              value: '+2',
              colSpan: 2,
              rowSpan: 1,
              equipped: true,
              armorCategory: 'shield',
              armorShieldBonus: 2,
            },
          ],
        }
      : b
  );
  const autoAc = computeCustomSheetAutoAc(blocks, '5e-2024');
  assert.equal(autoAc.ac, 20);
  blocks = syncAutoAcToVitals(blocks, '5e-2024');
  const vitals = blocks.find((b) => b.type === 'vitals')!;
  assert.equal(vitals.rows.find((r) => /armor class/i.test(r.label))?.value, '20');
});

test('prepared spellcaster detection and 2nd Spellcasting Stats block support work across editions', () => {
  assert.equal(isPreparedSpellcasterClass('Wizard', '5e-2014'), true);
  assert.equal(isPreparedSpellcasterClass('Cleric', '5e-2024'), true);
  assert.equal(isPreparedSpellcasterClass('Ranger', '5e-2024'), true);
  assert.equal(isPreparedSpellcasterClass('Ranger', '5e-2014'), false);
  assert.equal(isPreparedSpellcasterClass('Sorcerer', '5e-2024'), false);
  assert.equal(isPreparedSpellcasterClass('Witch', 'pf2e'), true);

  let blocks = createBlocksForPreset('caster', '5e-2024');
  assert.equal(canAddSecondSpellcastingStats(blocks), true);
  const secondSpells = createBlockByType('spells', '5e-2024', 'second', {
    instanceNumber: 2,
  });
  assert.equal(secondSpells.title, 'Spellcasting Stats (2nd Class)');
  blocks = [...blocks, secondSpells];
  assert.equal(canAddSecondSpellcastingStats(blocks), false);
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
  assert.equal(vitals.rows[0].id, firstId);

  // Bubble inside a 2-col parent clamps colSpan to 2 (cannot exceed parent block width)
  const resized = setBubbleGridSize(reordered, vitals.id, firstId, 4, 2);
  const resizedBubble = resized
    .find((b) => b.id === vitals.id)
    ?.rows.find((r) => r.id === firstId);
  assert.equal(resizedBubble?.colSpan, 2);
  assert.equal(resizedBubble?.rowSpan, 2);
});

test('sequential spell-level blocks auto-assign 0-Level/Cantrips, then 1st-Level, then 2nd-Level with spellsKnownCount and prepared', () => {
  let blocks = createBlocksForPreset('blank', '5e-2024');

  const firstLevel = getNextSpellBlockLevel(blocks, '5e-2024');
  assert.equal(firstLevel, 0);
  const cantripBlock = createSpellLevelBlock('5e-2024', firstLevel, 's0');
  assert.equal(cantripBlock.title, '0-Level / Cantrips');
  assert.equal(cantripBlock.spellLevel, 0);
  assert.equal(cantripBlock.spellsKnownCount, '');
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
          colSpan: 2,
          rowSpan: 1,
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
          colSpan: 2,
          rowSpan: 1,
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
    prepared: true,
  });
  assert.equal(editedSpell[0].spells?.[0].name, 'Empowered Ray of Frost');
  assert.equal(editedSpell[0].spells?.[0].prepared, true);
});

test('computeResizedBubbleSpan snaps corner drag deltas cleanly', () => {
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

test('setBlockGridSize applies sizes up to 4x8 and clamps safely', () => {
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
});

test('computeResizedGridSpan snaps corner drag deltas accurately', () => {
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

test('normalizeCustomSheetBlock migrates legacy half/full blocks and renames legacy Skills title cleanly', () => {
  const legacyFull = normalizeCustomSheetBlock({
    id: 'old-1',
    type: 'attacks',
    title: 'Attacks',
    width: 'full',
    rows: [],
  });
  assert.equal(legacyFull.colSpan, 4);
  assert.equal(legacyFull.rowSpan, 2);

  const legacySkills = normalizeCustomSheetBlock({
    id: 'old-sk',
    type: 'skills',
    title: 'Skills & Proficiencies',
    width: 'half',
    rows: [],
  });
  assert.equal(legacySkills.title, 'Skills');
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

test('computeAbilityModifier calculates modifiers and returns empty string when blank', () => {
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
  assert.equal(layout.placements.c.colStart, 3);
  assert.equal(layout.placements.c.rowStart, 3);
  assert.equal(layout.totalRows, 3);
  assert.equal(layout.hasGaps, true);
});

test('computeSnapTargetCell maps pointer coordinates to clamped snap cells', () => {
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
  assert.equal(bottomNewRow.colStart, 3);
  assert.equal(bottomNewRow.rowStart, 4);
});

test('snapBubbleToCell swaps cleanly on neighbor drop and packBubblesCompact closes gaps', () => {
  const items = [
    { id: 'str', colSpan: 2, rowSpan: 1, colStart: 1, rowStart: 1 },
    { id: 'dex', colSpan: 2, rowSpan: 1, colStart: 3, rowStart: 1 },
    { id: 'con', colSpan: 2, rowSpan: 1, colStart: 1, rowStart: 2 },
  ];

  const swapped = snapBubbleToCell(items, 'dex', 1, 1);
  assert.equal(swapped.dex.colStart, 1);
  assert.equal(swapped.dex.rowStart, 1);
  assert.equal(swapped.str.colStart, 3);
  assert.equal(swapped.str.rowStart, 1);

  const customPlaced = snapBubbleToCell(items, 'con', 3, 3);
  assert.equal(customPlaced.con.colStart, 3);
  assert.equal(customPlaced.con.rowStart, 3);

  const packed = packBubblesCompact(Object.values(customPlaced));
  assert.equal(packed.con.colStart, 1);
  assert.equal(packed.con.rowStart, 2);
});

test('snapBlockBubblePosition works on unified Currency board and Spell Level blocks', () => {
  const blocks = createBlocksForPreset('full', '5e-2024');
  const currency = blocks.find((b) => b.type === 'currency');
  assert.ok(currency);
  assert.equal(currency.notesColStart, 2);
  assert.equal(currency.notesRowStart, 1);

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
  for (const coin of updatedCurrency.rows) {
    const cStart = coin.colStart ?? 1;
    const rStart = coin.rowStart ?? 1;
    const overlapsWriteIn = cStart < 2 && rStart <= 2;
    assert.equal(overlapsWriteIn, false);
  }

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
        colSpan: 1,
        rowSpan: 1,
        colStart: 1,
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
        colSpan: 1,
        rowSpan: 1,
        colStart: 2,
        rowStart: 1,
      },
    ],
  };
  const snappedSpells = snapSpellBubblePosition([spellBlock], spellBlock.id, 'sp-a', 2, 2);
  const movedA = snappedSpells[0].spells?.find((s) => s.id === 'sp-a');
  assert.equal(movedA?.colStart, 2);
  assert.equal(movedA?.rowStart, 2);

  const packedSpells = packBlockBubbles(snappedSpells, spellBlock.id);
  const packedA = packedSpells[0].spells?.find((s) => s.id === 'sp-a');
  assert.equal(packedA?.rowStart, 1);
});

test('resolveSheetBlockGridLayout, computeBlockSnapTargetCell, and snapSheetBlockPosition work cleanly', () => {
  const layout = resolveSheetBlockGridLayout([
    { id: 'identity', colSpan: 4, rowSpan: 2 },
    { id: 'abilities', colSpan: 2, rowSpan: 2 },
    { id: 'vitals', colSpan: 2, rowSpan: 2, colStart: 3, rowStart: 6 },
  ]);
  assert.equal(layout.placements.identity.colStart, 1);
  assert.equal(layout.placements.vitals.colStart, 3);
  assert.equal(layout.placements.vitals.rowStart, 6);
  assert.equal(layout.hasGaps, true);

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

  const blocks = createBlocksForPreset('combat', '5e-2024');
  const abilities = blocks.find((b) => b.type === 'abilities')!;
  const vitals = blocks.find((b) => b.type === 'vitals')!;

  const swapped = snapSheetBlockPosition(blocks, vitals.id, 1, 3);
  assert.equal(swapped.find((b) => b.id === vitals.id)?.colStart, 1);
  assert.equal(swapped.find((b) => b.id === abilities.id)?.colStart, 3);

  const gapped = snapSheetBlockPosition(swapped, vitals.id, 3, 10);
  assert.equal(resolveSheetBlockGridLayout(gapped).hasGaps, true);

  const packed = packSheetBlocks(gapped);
  assert.equal(resolveSheetBlockGridLayout(packed).hasGaps, false);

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
  assert.equal(reflowed.wide.rowStart, 3);
  assert.ok(reflowed.left.rowStart !== 3 && reflowed.left.rowStart !== 4);
  assert.ok(reflowed.right.rowStart !== 3 && reflowed.right.rowStart !== 4);
});
