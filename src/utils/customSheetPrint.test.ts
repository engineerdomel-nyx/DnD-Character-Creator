import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addSubBlockToBlock,
  createCustomSheetFromPreset,
  createSpellLevelBlock,
  resolveSheetBlockGridLayout,
  setBlockGridSize,
  snapSheetBlockPosition,
} from './customSheetBlocks';
import {
  buildPrintableCustomSheetHtml,
  LETTER_PAGE_HEIGHT_PX,
  LETTER_PAGE_WIDTH_PX,
  LETTER_ROWS_PER_PAGE,
  paginateSheetBlocksForLetter,
} from './customSheetPrint';

test('US Letter constants match 8.5x11 inches at 96 DPI', () => {
  assert.equal(LETTER_PAGE_WIDTH_PX, 816);
  assert.equal(LETTER_PAGE_HEIGHT_PX, 1056);
  assert.equal(LETTER_ROWS_PER_PAGE, 8);
});

test('paginateSheetBlocksForLetter splits multi-page sheets cleanly without slicing straddling blocks', () => {
  const sheet = createCustomSheetFromPreset('Hero Sheet', '5e-2024', 'Tester', 'combat');
  let blocks = setBlockGridSize(sheet.blocks, sheet.blocks[0].id, 4, 2);
  const movedId = blocks[1].id;
  const movedColSpan = blocks[1].colSpan;
  const movedRowSpan = blocks[1].rowSpan;
  blocks = snapSheetBlockPosition(blocks, movedId, 1.5, 7.5);
  const layout = resolveSheetBlockGridLayout(blocks);
  const pages = paginateSheetBlocksForLetter(blocks, layout.placements);

  assert.ok(pages.length >= 2, 'Expected at least 2 US Letter pages');
  const page2Entry = pages[1].blocks.find((entry) => entry.block.id === movedId);
  assert.ok(page2Entry, 'Straddling block should start cleanly on Page 2');
  assert.equal(page2Entry.pageRowStart, 1);
  assert.equal(page2Entry.placement.colStart, 1.5);
  assert.equal(page2Entry.placement.colSpan, movedColSpan);
  assert.equal(page2Entry.placement.rowSpan, movedRowSpan);

  // Verify zero overlapping blocks on every page at quarter-track precision
  for (const page of pages) {
    const used = new Set<string>();
    for (const entry of page.blocks) {
      const c0 = Math.round((entry.placement.colStart - 1) * 4);
      const cs = Math.round(entry.placement.colSpan * 4);
      const r0 = Math.round((entry.pageRowStart - 1) * 4);
      const rs = Math.round(entry.placement.rowSpan * 4);
      for (let r = r0; r < r0 + rs; r++) {
        for (let c = c0; c < c0 + cs; c++) {
          const key = `${c},${r}`;
          assert.equal(used.has(key), false, `Overlap at page ${page.pageNumber} cell ${key}`);
          used.add(key);
        }
      }
    }
  }
});

test('buildPrintableCustomSheetHtml produces XSS-safe 8.5x11 HTML with quarter tracks, header Known/Slots, Prepared dots, Sub-Blocks, and NO Details dropdown', () => {
  const sheet = createCustomSheetFromPreset(
    'Valen <Script> Sheet',
    '5e-2024',
    'Tester',
    'combat'
  );
  sheet.blocks = setBlockGridSize(sheet.blocks, sheet.blocks[1].id, 1.5, 1.5);
  sheet.blocks = snapSheetBlockPosition(sheet.blocks, sheet.blocks[1].id, 1.5, 3.5);
  sheet.blocks = addSubBlockToBlock(sheet.blocks, sheet.blocks[0].id, 'Class Features');

  const spellBlk = {
    ...createSpellLevelBlock('5e-2024', 1, 'p1'),
    spellsKnownCount: '4',
    spellSlotsTotal: '3',
    spells: [
      {
        id: 'sp-mm',
        name: 'Magic Missile',
        baseLevel: 1,
        school: 'Evocation',
        castingTime: '1 Action',
        range: '120 ft',
        damageDice: '3d4+3',
        damageType: 'force',
        prepared: true,
        description: 'Three glowing darts of magical force.',
        colSpan: 2,
        rowSpan: 1,
      },
    ],
  };
  sheet.blocks = [...sheet.blocks, spellBlk];

  const layout = resolveSheetBlockGridLayout(sheet.blocks);
  const pages = paginateSheetBlocksForLetter(sheet.blocks, layout.placements);

  const html = buildPrintableCustomSheetHtml(sheet, 'Wizard', pages);
  assert.ok(html.includes('size: letter portrait;'));
  assert.ok(html.includes('grid-template-columns: repeat(16, minmax(0, 1fr))'));
  assert.ok(html.includes('Valen &lt;Script&gt; Sheet'));
  assert.ok(!html.includes('<Script>'));
  // Block at colStart=1.5 (quarter track 3), colSpan=1.5 (span 6)
  assert.ok(html.includes('grid-column:3 / span 6;'));
  // Known & Slots rendered on right side of block header
  assert.ok(html.includes('Known: <strong>4</strong>'));
  assert.ok(html.includes('Slots: <strong>3</strong>'));
  // Prepared dot rendered for Wizard (prepared caster)
  assert.ok(html.includes('prep-dot filled'));
  // Sub-block rendered cleanly
  assert.ok(html.includes('Class Features'));
  // Details dropdown NEVER appears in printable output
  assert.ok(!html.includes('toggle-spell-desc'));
  assert.ok(!html.includes('>Details<'));
  assert.ok(html.includes('Page 1 of'));
});
