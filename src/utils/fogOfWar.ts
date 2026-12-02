import type { CustomMapGrid } from '../types/ttrpg.ts';

export interface FogRegionStats {
  foggedCount: number;
  totalCount: number;
  allFogged: boolean;
  anyFogged: boolean;
}

const FOG_KEY_PATTERN = /^\d+,\d+$/;

/**
 * Returns every cell key ("x,y") in the main grid bounds.
 */
export function getMainGridAllCellKeys(
  gridCols: number,
  gridRows: number
): string[] {
  const cols = Math.max(0, Math.floor(gridCols));
  const rows = Math.max(0, Math.floor(gridRows));
  const keys: string[] = [];
  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      keys.push(`${x},${y}`);
    }
  }
  return keys;
}

/**
 * Computes every primary-grid cell key ("x,y") overlapped by a CustomMapGrid.
 * Uses a >0.05 square overlap threshold on both axes so fractional coordinates
 * cover and reveal the exact same tile footprint without leaving stray edges.
 */
export function getGridCellKeysForCustomGrid(
  grid: CustomMapGrid,
  gridCols: number,
  gridRows: number
): string[] {
  const cols = Math.max(0, Math.floor(gridCols));
  const rows = Math.max(0, Math.floor(gridRows));
  if (cols === 0 || rows === 0) return [];

  const scale =
    typeof grid.cellScale === 'number' &&
    Number.isFinite(grid.cellScale) &&
    grid.cellScale > 0
      ? grid.cellScale
      : 1;
  const gx1 = grid.x;
  const gy1 = grid.y;
  const gx2 = grid.x + Math.max(1, grid.cols) * scale;
  const gy2 = grid.y + Math.max(1, grid.rows) * scale;

  const minX = Math.max(0, Math.floor(gx1));
  const maxX = Math.min(cols - 1, Math.ceil(gx2) - 1);
  const minY = Math.max(0, Math.floor(gy1));
  const maxY = Math.min(rows - 1, Math.ceil(gy2) - 1);

  const keys: string[] = [];
  for (let cx = minX; cx <= maxX; cx++) {
    const overlapX = Math.min(cx + 1, gx2) - Math.max(cx, gx1);
    if (overlapX <= 0.05) continue;
    for (let cy = minY; cy <= maxY; cy++) {
      const overlapY = Math.min(cy + 1, gy2) - Math.max(cy, gy1);
      if (overlapY <= 0.05) continue;
      keys.push(`${cx},${cy}`);
    }
  }
  return keys;
}

/**
 * Purely returns a new fog map with the specified keys concealed (hidden=true)
 * or revealed (hidden=false).
 */
export function applyFogToCellKeys(
  fog: Record<string, boolean> | undefined,
  keys: string[],
  hidden: boolean
): Record<string, boolean> {
  const next: Record<string, boolean> = { ...(fog ?? {}) };
  for (const key of keys) {
    if (!FOG_KEY_PATTERN.test(key)) continue;
    if (hidden) {
      next[key] = true;
    } else {
      delete next[key];
    }
  }
  return next;
}

/**
 * Summarizes how many tiles in a region are currently shrouded by Fog of War.
 */
export function getFogStatsForKeys(
  fog: Record<string, boolean> | undefined,
  keys: string[]
): FogRegionStats {
  const totalCount = keys.length;
  if (!fog || totalCount === 0) {
    return {
      foggedCount: 0,
      totalCount,
      allFogged: false,
      anyFogged: false,
    };
  }
  let foggedCount = 0;
  for (const key of keys) {
    if (fog[key]) foggedCount++;
  }
  return {
    foggedCount,
    totalCount,
    allFogged: totalCount > 0 && foggedCount === totalCount,
    anyFogged: foggedCount > 0,
  };
}

/**
 * Sanitizes an untrusted fog record from API/WebSocket/JSON import and optionally
 * prunes keys outside [0..gridCols-1] x [0..gridRows-1].
 */
export function sanitizeFogRecord(
  raw: unknown,
  gridCols?: number,
  gridRows?: number
): Record<string, boolean> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {};
  }
  const hasBounds =
    typeof gridCols === 'number' &&
    Number.isFinite(gridCols) &&
    typeof gridRows === 'number' &&
    Number.isFinite(gridRows);
  const maxCols = hasBounds ? Math.max(0, Math.floor(gridCols)) : Infinity;
  const maxRows = hasBounds ? Math.max(0, Math.floor(gridRows)) : Infinity;

  const clean: Record<string, boolean> = {};
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!value || !FOG_KEY_PATTERN.test(key)) continue;
    const [cx, cy] = key.split(',').map(Number);
    if (cx < 0 || cy < 0 || cx >= maxCols || cy >= maxRows) continue;
    clean[key] = true;
  }
  return clean;
}

/**
 * Renders the Fog of War layer onto a 2D tactical map canvas.
 * - Player view: solid opaque shroud (#020617) completely concealing terrain, art,
 *   custom grids, and tokens.
 * - GM / Map Editor view: unmistakable translucent dark mist with diagonal hatch
 *   lines and crisp fog-to-clear borders so the DM sees both the shroud and the
 *   underlying map clearly.
 */
export function drawFogOfWarLayer(
  ctx: CanvasRenderingContext2D,
  fog: Record<string, boolean> | undefined,
  gridCols: number,
  gridRows: number,
  cellSize: number,
  options?: {
    viewerRole?: 'GM' | 'Player';
    isDarkMode?: boolean;
    compact?: boolean;
  }
): void {
  if (!fog) return;
  const entries = Object.entries(fog);
  if (entries.length === 0) return;

  const viewerRole = options?.viewerRole ?? 'GM';
  const compact = options?.compact ?? false;
  const isPlayer = viewerRole === 'Player';

  ctx.save();

  if (isPlayer) {
    ctx.fillStyle = '#020617';
    for (const [key, isFog] of entries) {
      if (!isFog) continue;
      const [cx, cy] = key.split(',').map(Number);
      if (
        Number.isNaN(cx) ||
        Number.isNaN(cy) ||
        cx < 0 ||
        cy < 0 ||
        cx >= gridCols ||
        cy >= gridRows
      ) {
        continue;
      }
      // Slight 0.6px bleed prevents hairline gaps on fractional DPR scaling
      ctx.fillRect(
        cx * cellSize - 0.3,
        cy * cellSize - 0.3,
        cellSize + 0.6,
        cellSize + 0.6
      );
    }
    ctx.restore();
    return;
  }

  // GM / Editor semi-transparent dark shroud + diagonal hatch + exposed edges
  const visibleCells: Array<{ cx: number; cy: number }> = [];
  ctx.fillStyle = 'rgba(4, 9, 20, 0.66)';

  for (const [key, isFog] of entries) {
    if (!isFog) continue;
    const [cx, cy] = key.split(',').map(Number);
    if (
      Number.isNaN(cx) ||
      Number.isNaN(cy) ||
      cx < 0 ||
      cy < 0 ||
      cx >= gridCols ||
      cy >= gridRows
    ) {
      continue;
    }
    visibleCells.push({ cx, cy });
    ctx.fillRect(cx * cellSize, cy * cellSize, cellSize, cellSize);
  }

  if (visibleCells.length === 0) {
    ctx.restore();
    return;
  }

  // Diagonal hatch pattern for immediate visual contrast on dark or bright maps
  if (!compact && cellSize >= 14) {
    const step = Math.max(8, Math.round(cellSize / 3));
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    for (const { cx, cy } of visibleCells) {
      const x0 = cx * cellSize;
      const y0 = cy * cellSize;
      const x1 = x0 + cellSize;
      const y1 = y0 + cellSize;

      // Draw clipped diagonal lines inside [x0, x1] x [y0, y1]
      for (let d = -cellSize + step; d < cellSize; d += step) {
        const sx = d < 0 ? x0 : x0 + d;
        const sy = d < 0 ? y0 - d : y0;
        const ex = d < 0 ? x1 + d : x1;
        const ey = d < 0 ? y1 : y1 - d;
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
      }
    }
    ctx.stroke();
  }

  // Crisp boundary lines wherever a fogged tile meets a clear tile
  ctx.strokeStyle = compact
    ? 'rgba(203, 213, 225, 0.4)'
    : 'rgba(212, 162, 67, 0.55)';
  ctx.lineWidth = compact ? 1 : 1.75;
  ctx.beginPath();
  for (const { cx, cy } of visibleCells) {
    const x0 = cx * cellSize;
    const y0 = cy * cellSize;
    const x1 = x0 + cellSize;
    const y1 = y0 + cellSize;

    if (cy > 0 && !fog[`${cx},${cy - 1}`]) {
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y0);
    }
    if (cy < gridRows - 1 && !fog[`${cx},${cy + 1}`]) {
      ctx.moveTo(x0, y1);
      ctx.lineTo(x1, y1);
    }
    if (cx > 0 && !fog[`${cx - 1},${cy}`]) {
      ctx.moveTo(x0, y0);
      ctx.lineTo(x0, y1);
    }
    if (cx < gridCols - 1 && !fog[`${cx + 1},${cy}`]) {
      ctx.moveTo(x1, y0);
      ctx.lineTo(x1, y1);
    }
  }
  ctx.stroke();

  ctx.restore();
}
