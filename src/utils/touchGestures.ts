/**
 * Pure multi-touch gesture and responsive tablet ergonomics utilities.
 * Keeps pinch-to-zoom, two-finger pan, touch hit-radius expansion,
 * and tablet viewport breakpoint heuristics deterministic and unit-testable.
 */

export interface TouchPoint {
  x: number;
  y: number;
}

export interface PinchMetrics {
  distance: number;
  centerX: number;
  centerY: number;
}

export interface PinchViewportInput {
  startDistance: number;
  currentDistance: number;
  startCenterX: number;
  startCenterY: number;
  currentCenterX: number;
  currentCenterY: number;
  startZoom: number;
  startPanX: number;
  startPanY: number;
  minZoom?: number;
  maxZoom?: number;
}

export interface PinchViewportResult {
  zoom: number;
  panX: number;
  panY: number;
}

export const TABLET_SIDEBAR_MIN_DESKTOP_WIDTH = 1280;

/**
 * Default the persistent desktop sidebar to open only on true desktop widths
 * (>= 1280px). On iPad/tablet landscape (1024px–1279px), starting collapsed
 * gives full-width room to the Character Sheet, Combat Table, and Map Editor
 * while keeping the one-tap sidebar toggle immediately accessible in the header.
 */
export function shouldDefaultSidebarOpen(viewportWidth: number): boolean {
  if (!Number.isFinite(viewportWidth)) return true;
  return viewportWidth >= TABLET_SIDEBAR_MIN_DESKTOP_WIDTH;
}

/**
 * Compute Euclidean distance and midpoint between two active touch pointers.
 */
export function computePinchMetrics(a: TouchPoint, b: TouchPoint): PinchMetrics {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return {
    distance: Math.hypot(dx, dy),
    centerX: (a.x + b.x) / 2,
    centerY: (a.y + b.y) / 2,
  };
}

/**
 * Compute clamped zoom and two-finger pan delta from a live pinch gesture.
 * Guards against zero-distance starts so NaN/Infinity never enter canvas state.
 */
export function computePinchZoomAndPan(
  input: PinchViewportInput
): PinchViewportResult {
  const minZoom = input.minZoom ?? 0.45;
  const maxZoom = input.maxZoom ?? 2.2;
  const safeStartDist = Math.max(8, input.startDistance);
  const safeCurrentDist = Math.max(1, input.currentDistance);
  const ratio = safeCurrentDist / safeStartDist;

  const rawZoom = input.startZoom * ratio;
  const clampedZoom = Math.max(minZoom, Math.min(maxZoom, rawZoom));

  const dx = input.currentCenterX - input.startCenterX;
  const dy = input.currentCenterY - input.startCenterY;

  return {
    zoom: +clampedZoom.toFixed(3),
    panX: +(input.startPanX + dx).toFixed(1),
    panY: +(input.startPanY + dy).toFixed(1),
  };
}

/**
 * Expand canvas corner/resize handle hit-test radii for fingers ('touch')
 * and styluses ('pen', e.g., Apple Pencil / S-Pen) so tablet manipulation
 * feels forgiving without altering crisp mouse precision.
 */
export function getPointerHitRadius(
  pointerType: string | undefined,
  mouseBaseRadius = 13
): number {
  if (pointerType === 'touch') {
    return Math.max(24, Math.round(mouseBaseRadius * 1.85));
  }
  if (pointerType === 'pen') {
    return Math.max(18, Math.round(mouseBaseRadius * 1.35));
  }
  return mouseBaseRadius;
}

/**
 * Detect whether a touch target (or its ancestor up to boundaryEl) is a form
 * control or horizontally scrollable container so parent swipe carousels yield
 * cleanly on phones and tablets.
 */
export function shouldYieldTouchSwipe(
  target: EventTarget | null,
  boundaryEl: HTMLElement | null
): boolean {
  if (!(target instanceof HTMLElement)) return false;

  if (
    target.closest(
      'input, textarea, select, [contenteditable="true"], [data-carousel-ignore-swipe="true"]'
    )
  ) {
    return true;
  }

  let el: HTMLElement | null = target;
  while (el && el !== boundaryEl) {
    if (el.scrollWidth > el.clientWidth + 4) {
      const style = window.getComputedStyle(el);
      if (style.overflowX === 'auto' || style.overflowX === 'scroll') {
        return true;
      }
    }
    el = el.parentElement;
  }

  return false;
}
