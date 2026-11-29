import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computePinchMetrics,
  computePinchZoomAndPan,
  getPointerHitRadius,
  shouldDefaultSidebarOpen,
} from './touchGestures';

test('shouldDefaultSidebarOpen collapses sidebar on tablet widths and opens on desktop', () => {
  assert.equal(shouldDefaultSidebarOpen(390), false);
  assert.equal(shouldDefaultSidebarOpen(768), false);
  assert.equal(shouldDefaultSidebarOpen(1024), false);
  assert.equal(shouldDefaultSidebarOpen(1180), false);
  assert.equal(shouldDefaultSidebarOpen(1279), false);
  assert.equal(shouldDefaultSidebarOpen(1280), true);
  assert.equal(shouldDefaultSidebarOpen(1440), true);
});

test('computePinchMetrics computes exact distance and midpoint', () => {
  const m = computePinchMetrics({ x: 100, y: 100 }, { x: 160, y: 180 });
  assert.equal(m.distance, 100);
  assert.equal(m.centerX, 130);
  assert.equal(m.centerY, 140);
});

test('computePinchZoomAndPan zooms in, zooms out, pans, and clamps safely', () => {
  const zoomedIn = computePinchZoomAndPan({
    startDistance: 100,
    currentDistance: 150,
    startCenterX: 200,
    startCenterY: 200,
    currentCenterX: 240,
    currentCenterY: 175,
    startZoom: 1,
    startPanX: 10,
    startPanY: -5,
    minZoom: 0.45,
    maxZoom: 2.2,
  });
  assert.equal(zoomedIn.zoom, 1.5);
  assert.equal(zoomedIn.panX, 50);
  assert.equal(zoomedIn.panY, -30);

  // Extreme pinch-out clamps to maxZoom without overflow
  const clampedMax = computePinchZoomAndPan({
    startDistance: 50,
    currentDistance: 500,
    startCenterX: 0,
    startCenterY: 0,
    currentCenterX: 0,
    currentCenterY: 0,
    startZoom: 1,
    startPanX: 0,
    startPanY: 0,
    minZoom: 0.45,
    maxZoom: 2.2,
  });
  assert.equal(clampedMax.zoom, 2.2);

  // Zero-distance start never produces NaN or Infinity
  const zeroSafe = computePinchZoomAndPan({
    startDistance: 0,
    currentDistance: 0,
    startCenterX: 100,
    startCenterY: 100,
    currentCenterX: 100,
    currentCenterY: 100,
    startZoom: 1,
    startPanX: 0,
    startPanY: 0,
    minZoom: 0.5,
    maxZoom: 2.2,
  });
  assert.ok(Number.isFinite(zeroSafe.zoom));
  assert.equal(zeroSafe.zoom, 0.5);
});

test('getPointerHitRadius expands hit zones for finger touch and stylus pen', () => {
  assert.equal(getPointerHitRadius('mouse', 13), 13);
  assert.equal(getPointerHitRadius(undefined, 13), 13);
  assert.ok(getPointerHitRadius('pen', 13) >= 18);
  assert.ok(getPointerHitRadius('touch', 13) >= 24);
  assert.ok(getPointerHitRadius('touch', 14) > getPointerHitRadius('pen', 14));
});
