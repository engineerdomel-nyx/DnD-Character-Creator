import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  clampBackgroundScale,
  computeAutoGridForImage,
  computeBackgroundDrawRect,
  computeGridBoundsForCustomGrids,
  computeScaleFromCornerDrag,
  createCustomMapGrid,
  expandGridToCoverAlignedImage,
  hitTestCustomMapGrid,
  sanitizeCustomMapGrids,
} from './mapBackgroundLoader.ts';

describe('Map Background Auto-Grid & Alignment Math', () => {
  it('computes accurate grid dimensions matching landscape, portrait, square, and wide image aspect ratios', () => {
    // 2:1 landscape
    const wide2to1 = computeAutoGridForImage(1600, 800);
    assert.equal(wide2to1.gridCols / wide2to1.gridRows, 2);
    assert.ok(wide2to1.gridCols >= 8 && wide2to1.gridCols <= 36);
    assert.ok(wide2to1.gridRows >= 8 && wide2to1.gridRows <= 30);

    // 16:9 widescreen
    const hd = computeAutoGridForImage(1920, 1080);
    assert.ok(Math.abs(hd.gridCols / hd.gridRows - 16 / 9) < 0.05);

    // 4:3 standard
    const fourThree = computeAutoGridForImage(1600, 1200);
    assert.ok(Math.abs(fourThree.gridCols / fourThree.gridRows - 4 / 3) < 0.02);

    // 1:1 square
    const sq = computeAutoGridForImage(1200, 1200);
    assert.equal(sq.gridCols, sq.gridRows);

    // 1:2 portrait
    const portrait = computeAutoGridForImage(1000, 2000);
    assert.equal(portrait.gridCols * 2, portrait.gridRows);
  });

  it('applies grid-relative alignment offset and scale cleanly without breaking default behavior', () => {
    const base = computeBackgroundDrawRect(1600, 1200, 640, 480, 'contain');
    const identity = computeBackgroundDrawRect(1600, 1200, 640, 480, 'contain', {
      gridCols: 16,
      gridRows: 12,
      offsetX: 0,
      offsetY: 0,
      scale: 1,
    });
    assert.deepEqual(identity, base);

    // Shift by +0.5 col (+20px) and -0.25 row (-10px) on a 16x12 grid (cellSize = 40px)
    const shifted = computeBackgroundDrawRect(1600, 1200, 640, 480, 'contain', {
      gridCols: 16,
      gridRows: 12,
      offsetX: 0.5,
      offsetY: -0.25,
      scale: 1,
    });
    assert.equal(shifted.dw, 640);
    assert.equal(shifted.dh, 480);
    assert.equal(shifted.dx, 20);
    assert.equal(shifted.dy, -10);
  });

  it('self-adjusts (expands) the grid to cover 100% of an offset or scaled image while preserving alignment phase', () => {
    // Start with a 4:3 image perfectly fitting a 16x12 grid, then drag right +0.4 sq and up -0.25 sq
    const expanded = expandGridToCoverAlignedImage({
      imgW: 1600,
      imgH: 1200,
      gridCols: 16,
      gridRows: 12,
      fit: 'contain',
      offsetX: 0.4,
      offsetY: -0.25,
      scale: 1,
    });

    assert.equal(expanded.adjusted, true);
    assert.equal(expanded.gridCols, 17);
    assert.equal(expanded.gridRows, 13);

    // Verify rendered rectangle on the expanded grid covers the whole image inside [0..17] x [0..13]
    const finalRect = computeBackgroundDrawRect(
      1600,
      1200,
      expanded.gridCols,
      expanded.gridRows,
      expanded.fit,
      {
        gridCols: expanded.gridCols,
        gridRows: expanded.gridRows,
        offsetX: expanded.offsetX,
        offsetY: expanded.offsetY,
        scale: expanded.scale,
      }
    );

    assert.ok(finalRect.dx >= -0.02, `dx should be >= 0, got ${finalRect.dx}`);
    assert.ok(finalRect.dy >= -0.02, `dy should be >= 0, got ${finalRect.dy}`);
    assert.ok(
      finalRect.dx + finalRect.dw <= expanded.gridCols + 0.02,
      `right edge ${finalRect.dx + finalRect.dw} must fit within ${expanded.gridCols}`
    );
    assert.ok(
      finalRect.dy + finalRect.dh <= expanded.gridRows + 0.02,
      `bottom edge ${finalRect.dy + finalRect.dh} must fit within ${expanded.gridRows}`
    );

    // Image dimensions in grid squares should remain 16x12
    assert.ok(Math.abs(finalRect.dw - 16) < 0.05);
    assert.ok(Math.abs(finalRect.dh - 12) < 0.05);

    // Fractional grid alignment phase should stay identical (dx mod 1 ≈ 0.4, dy mod 1 ≈ 0.75)
    const mod1 = (n: number) => ((n % 1) + 1) % 1;
    assert.ok(Math.abs(mod1(finalRect.dx) - 0.4) < 0.02);
    assert.ok(Math.abs(mod1(finalRect.dy) - 0.75) < 0.02);
  });

  it('expands the grid when the user scales up an uploaded map so the whole image remains covered', () => {
    const expanded = expandGridToCoverAlignedImage({
      imgW: 1600,
      imgH: 1200,
      gridCols: 16,
      gridRows: 12,
      fit: 'contain',
      offsetX: 0,
      offsetY: 0,
      scale: 1.25,
    });

    assert.equal(expanded.adjusted, true);
    assert.ok(expanded.gridCols >= 20);
    assert.ok(expanded.gridRows >= 15);
  });

  it('shrinks and grows background scale smoothly via corner handle drag and clamps within 25%–300%', () => {
    assert.equal(clampBackgroundScale(0.1), 0.25);
    assert.equal(clampBackgroundScale(5.5), 3.0);

    // Drag corner outward to double distance from center -> 2x scale
    const grown = computeScaleFromCornerDrag({
      centerX: 200,
      centerY: 150,
      startX: 300,
      startY: 150,
      currentX: 400,
      currentY: 150,
      startScale: 1,
    });
    assert.equal(grown, 2);

    // Drag corner inward to half distance from center -> 0.5x scale
    const shrunk = computeScaleFromCornerDrag({
      centerX: 200,
      centerY: 150,
      startX: 300,
      startY: 150,
      currentX: 250,
      currentY: 150,
      startScale: 1,
    });
    assert.equal(shrunk, 0.5);
  });

  it('inserts, cascades, sanitizes, expands bounds, and hit-tests multiple custom map grids', () => {
    const g1 = createCustomMapGrid([], 20, 12);
    const g2 = createCustomMapGrid([g1], 20, 12);
    assert.notEqual(g1.id, g2.id);
    assert.notEqual(g1.color, g2.color);
    assert.notEqual(g1.x, g2.x); // cascaded into distinct area

    // Sanitize clamps out-of-range inputs cleanly
    const clean = sanitizeCustomMapGrids([
      {
        id: 'wing-a',
        label: 'East Wing',
        x: 15,
        y: 8,
        cols: 10,
        rows: 8,
        cellScale: 1,
        color: '#38BDF8',
      },
      {
        id: 'bad-vals',
        label: '',
        x: 999,
        y: -999,
        cols: 1,
        rows: 99,
        cellScale: 10,
        color: 'invalid',
      },
    ]);
    assert.equal(clean.length, 2);
    assert.equal(clean[1].cols, 2);
    assert.equal(clean[1].rows, 30);
    assert.equal(clean[1].cellScale, 2.5);
    assert.ok(clean[1].color.startsWith('#'));

    // Bounds expansion covers custom grids extending past 20x12
    const bounds = computeGridBoundsForCustomGrids(20, 12, [clean[0]]);
    assert.equal(bounds.expanded, true);
    assert.equal(bounds.gridCols, 25);
    assert.equal(bounds.gridRows, 16);

    // Hit-test detects bottom-right resize handle vs interior body
    const hitCorner = hitTestCustomMapGrid(
      (clean[0].x + clean[0].cols) * 40,
      (clean[0].y + clean[0].rows) * 40,
      [clean[0]],
      40
    );
    assert.equal(hitCorner?.grid.id, 'wing-a');
    assert.equal(hitCorner?.handle, 'se');

    const hitBody = hitTestCustomMapGrid(
      (clean[0].x + 2) * 40,
      (clean[0].y + 2) * 40,
      [clean[0]],
      40
    );
    assert.equal(hitBody?.grid.id, 'wing-a');
    assert.equal(hitBody?.handle, 'body');
  });
});
