import type { TerrainType } from '../types/ttrpg';

export const MAP_SIZE_PRESETS: { label: string; cols: number; rows: number }[] = [
  { label: 'Small (12×10)', cols: 12, rows: 10 },
  { label: 'Medium (16×12)', cols: 16, rows: 12 },
  { label: 'Large (20×16)', cols: 20, rows: 16 },
  { label: 'Huge (26×20)', cols: 26, rows: 20 },
  { label: 'Colossal (32×24)', cols: 32, rows: 24 },
];

export interface TerrainPaletteItem {
  type: TerrainType;
  label: string;
  shortLabel: string;
  group: 'Structure' | 'Obstacle' | 'Terrain';
  swatch: string;
}

export const TERRAIN_PALETTE: TerrainPaletteItem[] = [
  { type: 'wall', label: 'Stone Wall', shortLabel: 'Wall', group: 'Structure', swatch: '#475569' },
  { type: 'door', label: 'Door', shortLabel: 'Door', group: 'Structure', swatch: '#92400e' },
  { type: 'locked-door', label: 'Locked Door', shortLabel: 'Locked', group: 'Structure', swatch: '#78350f' },
  { type: 'pillar', label: 'Pillar', shortLabel: 'Pillar', group: 'Obstacle', swatch: '#64748b' },
  { type: 'tree', label: 'Tree / Foliage', shortLabel: 'Tree', group: 'Obstacle', swatch: '#15803d' },
  { type: 'boulder', label: 'Boulder', shortLabel: 'Boulder', group: 'Obstacle', swatch: '#57534e' },
  { type: 'pit', label: 'Pit / Chasm', shortLabel: 'Pit', group: 'Obstacle', swatch: '#0f172a' },
  { type: 'difficult', label: 'Difficult Terrain', shortLabel: 'Difficult', group: 'Terrain', swatch: '#b45309' },
  { type: 'water', label: 'Deep Water', shortLabel: 'Water', group: 'Terrain', swatch: '#0284c7' },
  { type: 'hazard', label: 'Fire / Hazard', shortLabel: 'Hazard', group: 'Terrain', swatch: '#dc2626' },
  { type: 'none', label: 'Erase Tile', shortLabel: 'Erase', group: 'Terrain', swatch: '#e2e8f0' },
];

export function getColumnLabel(index: number): string {
  let n = index;
  let label = '';
  do {
    label = String.fromCharCode(65 + (n % 26)) + label;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return label;
}

export function drawTerrainTile(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  cellSize: number,
  terrain: TerrainType,
  isDarkMode: boolean
) {
  if (terrain === 'wall') {
    ctx.fillStyle = isDarkMode ? '#334155' : '#475569';
    ctx.fillRect(px + 1, py + 1, cellSize - 2, cellSize - 2);
    ctx.strokeStyle = isDarkMode ? '#1e293b' : '#334155';
    ctx.lineWidth = Math.max(1, cellSize * 0.034);
    ctx.strokeRect(px + 3, py + 3, cellSize - 6, cellSize - 6);
    ctx.beginPath();
    ctx.moveTo(px + 3, py + cellSize / 2);
    ctx.lineTo(px + cellSize - 3, py + cellSize / 2);
    ctx.stroke();
  } else if (terrain === 'door' || terrain === 'locked-door') {
    const jambW = Math.max(3, Math.round(cellSize * 0.16));
    const jambH = Math.max(6, Math.round(cellSize * 0.27));
    const leafH = Math.max(4, Math.round(cellSize * 0.18));
    ctx.fillStyle = isDarkMode ? '#334155' : '#475569';
    ctx.fillRect(px + 1, py + cellSize / 2 - jambH / 2, jambW, jambH);
    ctx.fillRect(px + cellSize - jambW - 1, py + cellSize / 2 - jambH / 2, jambW, jambH);
    ctx.fillStyle = terrain === 'locked-door' ? '#78350f' : '#b45309';
    ctx.fillRect(px + jambW, py + cellSize / 2 - leafH / 2, cellSize - jambW * 2, leafH);
    ctx.strokeStyle = terrain === 'locked-door' ? '#cbd5e1' : '#fef3c7';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(px + jambW, py + cellSize / 2 - leafH / 2, cellSize - jambW * 2, leafH);
    if (terrain === 'door') {
      ctx.strokeStyle = isDarkMode ? 'rgba(251, 191, 36, 0.45)' : 'rgba(180, 83, 9, 0.4)';
      ctx.beginPath();
      ctx.arc(px + jambW + 1, py + cellSize / 2, cellSize * 0.42, -Math.PI / 2, 0);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(px + cellSize / 2, py + cellSize / 2, Math.max(2, cellSize * 0.075), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (terrain === 'pillar') {
    ctx.fillStyle = isDarkMode ? '#475569' : '#64748b';
    ctx.beginPath();
    ctx.arc(px + cellSize / 2, py + cellSize / 2, cellSize * 0.34, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDarkMode ? '#94a3b8' : '#334155';
    ctx.lineWidth = Math.max(1.2, cellSize * 0.045);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(px + cellSize / 2, py + cellSize / 2, cellSize * 0.16, 0, Math.PI * 2);
    ctx.stroke();
  } else if (terrain === 'tree') {
    ctx.fillStyle = isDarkMode ? 'rgba(21, 128, 61, 0.72)' : 'rgba(22, 163, 74, 0.58)';
    ctx.beginPath();
    ctx.arc(px + cellSize / 2, py + cellSize / 2, cellSize * 0.38, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDarkMode ? '#4ade80' : '#166534';
    ctx.lineWidth = Math.max(1.2, cellSize * 0.035);
    ctx.stroke();
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.arc(px + cellSize / 2, py + cellSize / 2, Math.max(2, cellSize * 0.09), 0, Math.PI * 2);
    ctx.fill();
  } else if (terrain === 'boulder') {
    ctx.fillStyle = isDarkMode ? '#57534e' : '#78716c';
    ctx.beginPath();
    ctx.moveTo(px + cellSize * 0.23, py + cellSize * 0.27);
    ctx.lineTo(px + cellSize * 0.8, py + cellSize * 0.18);
    ctx.lineTo(px + cellSize * 0.86, py + cellSize * 0.75);
    ctx.lineTo(px + cellSize * 0.3, py + cellSize * 0.84);
    ctx.lineTo(px + cellSize * 0.14, py + cellSize * 0.61);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = isDarkMode ? '#a8a29e' : '#44403c';
    ctx.lineWidth = Math.max(1.2, cellSize * 0.034);
    ctx.stroke();
  } else if (terrain === 'pit') {
    const pad = Math.max(2, cellSize * 0.07);
    ctx.fillStyle = isDarkMode ? '#020617' : '#0f172a';
    ctx.fillRect(px + pad, py + pad, cellSize - pad * 2, cellSize - pad * 2);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.2;
    const pad2 = cellSize * 0.16;
    const pad3 = cellSize * 0.27;
    ctx.strokeRect(px + pad2, py + pad2, cellSize - pad2 * 2, cellSize - pad2 * 2);
    ctx.strokeRect(px + pad3, py + pad3, cellSize - pad3 * 2, cellSize - pad3 * 2);
  } else if (terrain === 'difficult') {
    ctx.fillStyle = isDarkMode ? 'rgba(180, 83, 9, 0.38)' : 'rgba(217, 119, 6, 0.22)';
    ctx.fillRect(px, py, cellSize, cellSize);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 1.2;
    const pad = cellSize * 0.18;
    ctx.beginPath();
    ctx.moveTo(px + pad, py + pad);
    ctx.lineTo(px + cellSize - pad, py + cellSize - pad);
    ctx.moveTo(px + cellSize - pad, py + pad);
    ctx.lineTo(px + pad, py + cellSize - pad);
    ctx.stroke();
  } else if (terrain === 'water') {
    ctx.fillStyle = isDarkMode ? 'rgba(2, 132, 199, 0.35)' : 'rgba(14, 165, 233, 0.24)';
    ctx.fillRect(px, py, cellSize, cellSize);
    ctx.strokeStyle = isDarkMode ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 1.2;
    const pad = cellSize * 0.16;
    ctx.beginPath();
    ctx.moveTo(px + pad, py + cellSize * 0.4);
    ctx.quadraticCurveTo(px + cellSize * 0.5, py + cellSize * 0.28, px + cellSize - pad, py + cellSize * 0.4);
    ctx.moveTo(px + pad, py + cellSize * 0.68);
    ctx.quadraticCurveTo(px + cellSize * 0.5, py + cellSize * 0.56, px + cellSize - pad, py + cellSize * 0.68);
    ctx.stroke();
  } else if (terrain === 'hazard') {
    ctx.fillStyle = isDarkMode ? 'rgba(220, 38, 38, 0.42)' : 'rgba(239, 68, 68, 0.24)';
    ctx.fillRect(px, py, cellSize, cellSize);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 1.4;
    const pad = cellSize * 0.2;
    ctx.beginPath();
    ctx.moveTo(px + cellSize / 2, py + pad);
    ctx.lineTo(px + cellSize - pad, py + cellSize / 2);
    ctx.lineTo(px + cellSize / 2, py + cellSize - pad);
    ctx.lineTo(px + pad, py + cellSize / 2);
    ctx.closePath();
    ctx.stroke();
  }
}

export interface GridCoord {
  x: number;
  y: number;
}

/** Bresenham grid line for drawing straight walls, rivers, or roads. */
export function getLineCells(start: GridCoord, end: GridCoord): GridCoord[] {
  const cells: GridCoord[] = [];
  let x0 = start.x;
  let y0 = start.y;
  const x1 = end.x;
  const y1 = end.y;
  const dx = Math.abs(x1 - x0);
  const dy = Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx - dy;

  while (true) {
    cells.push({ x: x0, y: y0 });
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * err;
    if (e2 > -dy) {
      err -= dy;
      x0 += sx;
    }
    if (e2 < dx) {
      err += dx;
      y0 += sy;
    }
  }
  return cells;
}

/** Hollow rectangle perimeter for quickly sketching dungeon rooms & buildings. */
export function getRectBorderCells(start: GridCoord, end: GridCoord): GridCoord[] {
  const minX = Math.min(start.x, end.x);
  const maxX = Math.max(start.x, end.x);
  const minY = Math.min(start.y, end.y);
  const maxY = Math.max(start.y, end.y);
  const cells: GridCoord[] = [];
  for (let x = minX; x <= maxX; x++) {
    for (let y = minY; y <= maxY; y++) {
      if (x === minX || x === maxX || y === minY || y === maxY) {
        cells.push({ x, y });
      }
    }
  }
  return cells;
}

/** Solid filled rectangle for water pools, forest patches, or floor clearing. */
export function getRectFillCells(start: GridCoord, end: GridCoord): GridCoord[] {
  const minX = Math.min(start.x, end.x);
  const maxX = Math.max(start.x, end.x);
  const minY = Math.min(start.y, end.y);
  const maxY = Math.max(start.y, end.y);
  const cells: GridCoord[] = [];
  for (let x = minX; x <= maxX; x++) {
    for (let y = minY; y <= maxY; y++) {
      cells.push({ x, y });
    }
  }
  return cells;
}

/** Contiguous 4-directional flood fill for filling rooms, lakes, or erasing regions. */
export function getFloodFillCells(
  start: GridCoord,
  cols: number,
  rows: number,
  terrain: Record<string, TerrainType>,
  replacement: TerrainType
): GridCoord[] {
  const targetType: TerrainType = terrain[`${start.x},${start.y}`] ?? 'none';
  if (targetType === replacement) return [];

  const visited = new Set<string>();
  const queue: GridCoord[] = [start];
  const result: GridCoord[] = [];

  while (queue.length > 0) {
    const curr = queue.shift()!;
    const key = `${curr.x},${curr.y}`;
    if (visited.has(key)) continue;
    if (curr.x < 0 || curr.y < 0 || curr.x >= cols || curr.y >= rows) continue;
    const currType: TerrainType = terrain[key] ?? 'none';
    if (currType !== targetType) continue;

    visited.add(key);
    result.push(curr);
    queue.push(
      { x: curr.x + 1, y: curr.y },
      { x: curr.x - 1, y: curr.y },
      { x: curr.x, y: curr.y + 1 },
      { x: curr.x, y: curr.y - 1 }
    );
  }

  return result;
}
