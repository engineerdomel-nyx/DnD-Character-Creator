import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createCustomSheetFromPreset,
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
  // Place a 2-row block starting at row 7.5 (which would straddle row 8 -> row 9 page break)
  let blocks = setBlockGridSize(sheet.blocks, sheet.blocks[0].id, 4, 2);
  const movedId = blocks[1].id;
  const movedColSpan = blocks[1].colSpan;
  const movedRowSpan = blocks[1].rowSpan;
  blocks = snapSheetBlockPosition(blocks, movedId, 1.5, 7.5);
  const layout = resolveSheetBlockGridLayout(blocks);
  const pages = paginateSheetBlocksForLetter(blocks, layout.placements);

  assert.ok(pages.length >= 2, 'Expected at least 2 US Letter pages');
  // Find the straddling block — it must be bumped cleanly to page 2 row 1 rather than sliced
  const page2Entry = pages[1].blocks.find((entry) => entry.block.id === movedId);
  assert.ok(page2Entry, 'Straddling block should start cleanly on Page 2');
  assert.equal(page2Entry.pageRowStart, 1);
  assert.equal(page2Entry.placement.colStart, 1.5);
  assert.equal(page2Entry.placement.colSpan, movedColSpan);
  assert.equal(page2Entry.placement.rowSpan, movedRowSpan);

  // Verify zero overlapping blocks on every page
  for (const page of pages) {
    const used = new Set<string>();
    for (const entry of page.blocks) {
      const c0 = Math.round((entry.placement.colStart - 1) * 2);
      const cs = Math.round(entry.placement.colSpan * 2);
      const r0 = Math.round((entry.pageRowStart - 1) * 2);
      const rs = Math.round(entry.placement.rowSpan * 2);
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

test('buildPrintableCustomSheetHtml produces XSS-safe 8.5x11 Letterhead HTML with half-snap tracks and write-in lines', () => {
  const sheet = createCustomSheetFromPreset(
    'Valen <Script> Sheet',
    '5e-2024',
    'Tester',
    'combat'
  );
  sheet.blocks = setBlockGridSize(sheet.blocks, sheet.blocks[1].id, 1.5, 1.5);
  sheet.blocks = snapSheetBlockPosition(sheet.blocks, sheet.blocks[1].id, 1.5, 3.5);
  const layout = resolveSheetBlockGridLayout(sheet.blocks);
  const pages = paginateSheetBlocksForLetter(sheet.blocks, layout.placements);

  const html = buildPrintableCustomSheetHtml(sheet, 'Wizard', pages);
  assert.ok(html.includes('size: letter portrait;'));
  assert.ok(html.includes('grid-template-columns: repeat(8, minmax(0, 1fr))'));
  assert.ok(html.includes('Valen &lt;Script&gt; Sheet'));
  assert.ok(!html.includes('<Script>'));
  // Block at colStart=1.5 (track 2), colSpan=1.5 (span 3)
  assert.ok(html.includes('grid-column:2 / span 3;'));
  assert.ok(html.includes('Page 1 of'));
});
