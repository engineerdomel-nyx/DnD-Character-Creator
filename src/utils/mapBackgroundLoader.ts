import type { CustomMapGrid, MapBackgroundFit } from '../types/ttrpg.ts';

export const MAX_MAP_BACKGROUND_BYTES = 25 * 1024 * 1024; // 25 MB upload limit
export const MAX_MAP_BACKGROUND_DIMENSION = 1920; // Downscale huge assets for smooth canvas + JSON sync

const IMAGE_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.bmp',
  '.svg',
]);

export interface MapBackgroundValidationResult {
  valid: boolean;
  fileType?: 'image' | 'pdf';
  error?: string;
}

export interface LoadedMapBackground {
  dataUrl: string;
  fileName: string;
  fileType: 'image' | 'pdf';
  width: number;
  height: number;
  pageCount: number;
  pageNumber: number;
}

export interface BackgroundDrawRect {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  dx: number;
  dy: number;
  dw: number;
  dh: number;
}

export interface BackgroundAlignmentTransform {
  gridCols?: number;
  gridRows?: number;
  offsetX?: number; // shift in grid-square units
  offsetY?: number; // shift in grid-square units
  scale?: number; // multiplier around base fit size (default 1)
}

export const MAP_GRID_MIN_COLS = 8;
export const MAP_GRID_MAX_COLS = 36;
export const MAP_GRID_MIN_ROWS = 8;
export const MAP_GRID_MAX_ROWS = 30;

/**
 * Pure validation helper for DM Map Background uploads (Image or PDF).
 */
export function validateMapBackgroundFile(file: {
  name: string;
  type?: string;
  size?: number;
}): MapBackgroundValidationResult {
  const name = (file.name || '').trim();
  const mime = (file.type || '').toLowerCase();
  const lowerName = name.toLowerCase();
  const extMatch = lowerName.match(/\.[a-z0-9]+$/);
  const ext = extMatch ? extMatch[0] : '';

  if (typeof file.size === 'number' && file.size > MAX_MAP_BACKGROUND_BYTES) {
    return {
      valid: false,
      error: 'File is too large (max 25 MB). Try a smaller image or PDF.',
    };
  }

  if (mime === 'application/pdf' || ext === '.pdf') {
    return { valid: true, fileType: 'pdf' };
  }

  if (mime.startsWith('image/') || IMAGE_EXTENSIONS.has(ext)) {
    return { valid: true, fileType: 'image' };
  }

  return {
    valid: false,
    error: 'Unsupported file format. Please choose an image (PNG, JPG, WebP, SVG) or a PDF file.',
  };
}

/**
 * Computes source & destination rectangles for drawing a map background onto a grid canvas
 * under 'stretch', 'contain', or 'cover' fit modes, with optional grid-relative alignment
 * offset (in grid squares) and scale multiplier.
 */
export function computeBackgroundDrawRect(
  imgW: number,
  imgH: number,
  boxW: number,
  boxH: number,
  fit: MapBackgroundFit = 'stretch',
  alignment?: BackgroundAlignmentTransform
): BackgroundDrawRect {
  const safeImgW = Math.max(1, imgW);
  const safeImgH = Math.max(1, imgH);
  const safeBoxW = Math.max(1, boxW);
  const safeBoxH = Math.max(1, boxH);

  let base: BackgroundDrawRect;

  if (fit === 'stretch') {
    base = {
      sx: 0,
      sy: 0,
      sw: safeImgW,
      sh: safeImgH,
      dx: 0,
      dy: 0,
      dw: safeBoxW,
      dh: safeBoxH,
    };
  } else {
    const imgAspect = safeImgW / safeImgH;
    const boxAspect = safeBoxW / safeBoxH;

    if (fit === 'contain') {
      let dw = safeBoxW;
      let dh = safeBoxH;
      if (imgAspect > boxAspect) {
        dh = safeBoxW / imgAspect;
      } else {
        dw = safeBoxH * imgAspect;
      }
      base = {
        sx: 0,
        sy: 0,
        sw: safeImgW,
        sh: safeImgH,
        dx: (safeBoxW - dw) / 2,
        dy: (safeBoxH - dh) / 2,
        dw,
        dh,
      };
    } else {
      // 'cover': crop source image evenly to fill box without distortion
      let sw = safeImgW;
      let sh = safeImgH;
      if (imgAspect > boxAspect) {
        sw = safeImgH * boxAspect;
      } else {
        sh = safeImgW / boxAspect;
      }
      base = {
        sx: (safeImgW - sw) / 2,
        sy: (safeImgH - sh) / 2,
        sw,
        sh,
        dx: 0,
        dy: 0,
        dw: safeBoxW,
        dh: safeBoxH,
      };
    }
  }

  if (!alignment) {
    return base;
  }

  const rawScale =
    typeof alignment.scale === 'number' && Number.isFinite(alignment.scale)
      ? alignment.scale
      : 1;
  const scale = Math.max(0.25, Math.min(4, rawScale));
  const offsetX =
    typeof alignment.offsetX === 'number' && Number.isFinite(alignment.offsetX)
      ? alignment.offsetX
      : 0;
  const offsetY =
    typeof alignment.offsetY === 'number' && Number.isFinite(alignment.offsetY)
      ? alignment.offsetY
      : 0;

  if (scale === 1 && offsetX === 0 && offsetY === 0) {
    return base;
  }

  const cols =
    typeof alignment.gridCols === 'number' && alignment.gridCols > 0
      ? alignment.gridCols
      : 16;
  const rows =
    typeof alignment.gridRows === 'number' && alignment.gridRows > 0
      ? alignment.gridRows
      : 12;
  const cellW = safeBoxW / cols;
  const cellH = safeBoxH / rows;

  const scaledW = base.dw * scale;
  const scaledH = base.dh * scale;

  return {
    sx: base.sx,
    sy: base.sy,
    sw: base.sw,
    sh: base.sh,
    dx: base.dx + (base.dw - scaledW) / 2 + offsetX * cellW,
    dy: base.dy + (base.dh - scaledH) / 2 + offsetY * cellH,
    dw: scaledW,
    dh: scaledH,
  };
}

/**
 * Automatically selects optimal tactical grid dimensions (cols × rows) so the grid
 * closely matches the uploaded image's aspect ratio and covers the entire image cleanly.
 */
export function computeAutoGridForImage(
  imgW: number,
  imgH: number,
  options?: {
    minCols?: number;
    maxCols?: number;
    minRows?: number;
    maxRows?: number;
    targetMajor?: number;
  }
): { gridCols: number; gridRows: number } {
  const safeW = Math.max(1, imgW);
  const safeH = Math.max(1, imgH);
  const aspect = safeW / safeH;

  const minCols = options?.minCols ?? MAP_GRID_MIN_COLS;
  const maxCols = options?.maxCols ?? MAP_GRID_MAX_COLS;
  const minRows = options?.minRows ?? MAP_GRID_MIN_ROWS;
  const maxRows = options?.maxRows ?? MAP_GRID_MAX_ROWS;
  const targetMajor = options?.targetMajor ?? 20;

  const candidates = new Map<string, { gridCols: number; gridRows: number }>();

  for (let cols = minCols; cols <= maxCols; cols++) {
    const rows = Math.max(minRows, Math.min(maxRows, Math.round(cols / aspect)));
    candidates.set(`${cols}x${rows}`, { gridCols: cols, gridRows: rows });
  }
  for (let rows = minRows; rows <= maxRows; rows++) {
    const cols = Math.max(minCols, Math.min(maxCols, Math.round(rows * aspect)));
    candidates.set(`${cols}x${rows}`, { gridCols: cols, gridRows: rows });
  }

  let best = { gridCols: 16, gridRows: 12 };
  let bestScore = Number.POSITIVE_INFINITY;

  for (const cand of candidates.values()) {
    const gridAspect = cand.gridCols / cand.gridRows;
    const aspectErr = Math.abs(gridAspect - aspect) / aspect;
    const major = Math.max(cand.gridCols, cand.gridRows);
    const sizePenalty = Math.abs(major - targetMajor) / targetMajor;
    // Aspect ratio match dominates; size comfort breaks ties toward ~16–24 major squares
    const score = aspectErr * 10 + sizePenalty * 0.12;
    if (score < bestScore) {
      bestScore = score;
      best = cand;
    }
  }

  return best;
}

/**
 * Self-adjusts (expands) the grid dimensions whenever an aligned/scaled image extends
 * outside the active [0..gridCols] × [0..gridRows] bounds, while keeping the image's
 * drawn size in grid squares and fractional grid-line phase intact.
 */
export function expandGridToCoverAlignedImage(params: {
  imgW: number;
  imgH: number;
  gridCols: number;
  gridRows: number;
  fit: MapBackgroundFit;
  offsetX: number;
  offsetY: number;
  scale: number;
  minCols?: number;
  maxCols?: number;
  minRows?: number;
  maxRows?: number;
}): {
  gridCols: number;
  gridRows: number;
  offsetX: number;
  offsetY: number;
  scale: number;
  fit: MapBackgroundFit;
  adjusted: boolean;
} {
  const minCols = params.minCols ?? MAP_GRID_MIN_COLS;
  const maxCols = params.maxCols ?? MAP_GRID_MAX_COLS;
  const minRows = params.minRows ?? MAP_GRID_MIN_ROWS;
  const maxRows = params.maxRows ?? MAP_GRID_MAX_ROWS;
  const eps = 0.015;

  const rect = computeBackgroundDrawRect(
    params.imgW,
    params.imgH,
    params.gridCols,
    params.gridRows,
    params.fit,
    {
      gridCols: params.gridCols,
      gridRows: params.gridRows,
      offsetX: params.offsetX,
      offsetY: params.offsetY,
      scale: params.scale,
    }
  );

  const extraLeft = rect.dx < -eps ? Math.ceil(-rect.dx - eps) : 0;
  const extraTop = rect.dy < -eps ? Math.ceil(-rect.dy - eps) : 0;
  const neededCols = Math.ceil(rect.dx + extraLeft + rect.dw - eps);
  const neededRows = Math.ceil(rect.dy + extraTop + rect.dh - eps);

  const targetCols = Math.max(
    minCols,
    Math.min(maxCols, Math.max(params.gridCols + extraLeft, neededCols))
  );
  const targetRows = Math.max(
    minRows,
    Math.min(maxRows, Math.max(params.gridRows + extraTop, neededRows))
  );

  const needsAdjustment =
    targetCols !== params.gridCols ||
    targetRows !== params.gridRows ||
    extraLeft > 0 ||
    extraTop > 0;

  if (!needsAdjustment) {
    return {
      gridCols: params.gridCols,
      gridRows: params.gridRows,
      offsetX: +params.offsetX.toFixed(3),
      offsetY: +params.offsetY.toFixed(3),
      scale: +params.scale.toFixed(4),
      fit: params.fit,
      adjusted: false,
    };
  }

  // Use 'contain' for aspect-preserving remapping so width & height keep exact square dimensions
  const nextFit: MapBackgroundFit =
    params.fit === 'stretch' ? 'stretch' : 'contain';
  const nextBase = computeBackgroundDrawRect(
    params.imgW,
    params.imgH,
    targetCols,
    targetRows,
    nextFit
  );

  // Preserve exact image square dimensions if possible within max bounds
  const nextScaleRaw = nextFit === 'stretch'
    ? Math.max(rect.dw / Math.max(0.01, nextBase.dw), rect.dh / Math.max(0.01, nextBase.dh))
    : rect.dw / Math.max(0.01, nextBase.dw);
  const nextScale = Math.max(0.25, Math.min(4, nextScaleRaw));

  const nextScaledW = nextBase.dw * nextScale;
  const nextScaledH = nextBase.dh * nextScale;
  const centeredLeft = nextBase.dx + (nextBase.dw - nextScaledW) / 2;
  const centeredTop = nextBase.dy + (nextBase.dh - nextScaledH) / 2;

  const targetLeft = rect.dx + extraLeft;
  const targetTop = rect.dy + extraTop;

  const nextOffsetX = targetLeft - centeredLeft;
  const nextOffsetY = targetTop - centeredTop;

  return {
    gridCols: targetCols,
    gridRows: targetRows,
    offsetX: +nextOffsetX.toFixed(3),
    offsetY: +nextOffsetY.toFixed(3),
    scale: +nextScale.toFixed(4),
    fit: nextFit,
    adjusted: true,
  };
}

export const MAP_BG_MIN_SCALE = 0.25;
export const MAP_BG_MAX_SCALE = 3.0;

export const CUSTOM_GRID_COLORS = [
  '#38BDF8', // Sky / Cyan
  '#34D399', // Emerald
  '#E5B85B', // Crest Gold
  '#F472B6', // Rose
  '#A78BFA', // Violet
  '#FB923C', // Warm Amber
] as const;

export function clampBackgroundScale(scale: number): number {
  if (!Number.isFinite(scale)) return 1;
  return +Math.max(MAP_BG_MIN_SCALE, Math.min(MAP_BG_MAX_SCALE, scale)).toFixed(3);
}

/**
 * Computes a smooth proportional background scale when dragging any corner resize handle
 * around the drawn image's center point.
 */
export function computeScaleFromCornerDrag(params: {
  centerX: number;
  centerY: number;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  startScale: number;
}): number {
  const startDist = Math.hypot(
    params.startX - params.centerX,
    params.startY - params.centerY
  );
  if (startDist < 8) return clampBackgroundScale(params.startScale);
  const currentDist = Math.hypot(
    params.currentX - params.centerX,
    params.currentY - params.centerY
  );
  const ratio = currentDist / startDist;
  return clampBackgroundScale(params.startScale * ratio);
}

/**
 * Creates a newly inserted CustomMapGrid placed cleanly inside the active map bounds
 * without piling directly on top of existing custom grids.
 */
export function createCustomMapGrid(
  existingGrids: CustomMapGrid[],
  gridCols: number,
  gridRows: number,
  overrides?: Partial<CustomMapGrid>
): CustomMapGrid {
  const index = existingGrids.length;
  const defaultCols = Math.max(4, Math.min(8, Math.floor(gridCols / 2)));
  const defaultRows = Math.max(4, Math.min(6, Math.floor(gridRows / 2)));
  const cols = Math.max(2, Math.min(MAP_GRID_MAX_COLS, Math.round(overrides?.cols ?? defaultCols)));
  const rows = Math.max(2, Math.min(MAP_GRID_MAX_ROWS, Math.round(overrides?.rows ?? defaultRows)));
  const cellScale =
    typeof overrides?.cellScale === 'number' && Number.isFinite(overrides.cellScale)
      ? Math.max(0.5, Math.min(2.5, +overrides.cellScale.toFixed(2)))
      : 1;

  // Cascade placement across distinct quadrants / areas so multiple grids are immediately visible
  const spanW = cols * cellScale;
  const spanH = rows * cellScale;
  const maxOriginX = Math.max(0, gridCols - spanW);
  const maxOriginY = Math.max(0, gridRows - spanH);
  const slots = [
    { x: Math.min(1, maxOriginX), y: Math.min(1, maxOriginY) },
    { x: Math.max(0, maxOriginX - 1), y: Math.min(1, maxOriginY) },
    { x: Math.min(1, maxOriginX), y: Math.max(0, maxOriginY - 1) },
    { x: Math.max(0, maxOriginX - 1), y: Math.max(0, maxOriginY - 1) },
  ];
  const slot = slots[index % slots.length];
  const stepNudge = Math.floor(index / slots.length) * 1.5;

  const x =
    typeof overrides?.x === 'number' && Number.isFinite(overrides.x)
      ? +overrides.x.toFixed(2)
      : +Math.min(maxOriginX, slot.x + stepNudge).toFixed(2);
  const y =
    typeof overrides?.y === 'number' && Number.isFinite(overrides.y)
      ? +overrides.y.toFixed(2)
      : +Math.min(maxOriginY, slot.y + stepNudge).toFixed(2);

  return {
    id:
      overrides?.id ||
      `cgrid-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    label: (overrides?.label || `Custom Grid ${index + 1}`).trim() || `Custom Grid ${index + 1}`,
    x,
    y,
    cols,
    rows,
    cellScale,
    color: overrides?.color || CUSTOM_GRID_COLORS[index % CUSTOM_GRID_COLORS.length],
    opacity:
      typeof overrides?.opacity === 'number' && Number.isFinite(overrides.opacity)
        ? Math.max(0.2, Math.min(1, +overrides.opacity.toFixed(2)))
        : 0.85,
    visible: overrides?.visible !== false,
  };
}

/**
 * Validates and clamps an array of CustomMapGrid entries (safe for JSON import and API payloads).
 */
export function sanitizeCustomMapGrids(raw: unknown): CustomMapGrid[] {
  if (!Array.isArray(raw)) return [];
  const result: CustomMapGrid[] = [];
  for (let i = 0; i < Math.min(20, raw.length); i++) {
    const item = raw[i];
    if (!item || typeof item !== 'object') continue;
    const obj = item as Partial<CustomMapGrid>;
    const id =
      typeof obj.id === 'string' && obj.id.trim()
        ? obj.id.trim().slice(0, 64)
        : `cgrid-${i + 1}`;
    const label =
      typeof obj.label === 'string' && obj.label.trim()
        ? obj.label.trim().slice(0, 48)
        : `Custom Grid ${i + 1}`;
    const x =
      typeof obj.x === 'number' && Number.isFinite(obj.x)
        ? +Math.max(-10, Math.min(MAP_GRID_MAX_COLS, obj.x)).toFixed(2)
        : 0;
    const y =
      typeof obj.y === 'number' && Number.isFinite(obj.y)
        ? +Math.max(-10, Math.min(MAP_GRID_MAX_ROWS, obj.y)).toFixed(2)
        : 0;
    const cols =
      typeof obj.cols === 'number' && Number.isFinite(obj.cols)
        ? Math.max(2, Math.min(MAP_GRID_MAX_COLS, Math.round(obj.cols)))
        : 6;
    const rows =
      typeof obj.rows === 'number' && Number.isFinite(obj.rows)
        ? Math.max(2, Math.min(MAP_GRID_MAX_ROWS, Math.round(obj.rows)))
        : 6;
    const cellScale =
      typeof obj.cellScale === 'number' && Number.isFinite(obj.cellScale)
        ? +Math.max(0.5, Math.min(2.5, obj.cellScale)).toFixed(2)
        : 1;
    const color =
      typeof obj.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(obj.color.trim())
        ? obj.color.trim()
        : CUSTOM_GRID_COLORS[i % CUSTOM_GRID_COLORS.length];
    const opacity =
      typeof obj.opacity === 'number' && Number.isFinite(obj.opacity)
        ? +Math.max(0.2, Math.min(1, obj.opacity)).toFixed(2)
        : 0.85;

    result.push({
      id,
      label,
      x,
      y,
      cols,
      rows,
      cellScale,
      color,
      opacity,
      visible: obj.visible !== false,
    });
  }
  return result;
}

/**
 * Computes expanded primary grid bounds if any visible CustomMapGrid extends past the right
 * or bottom edge of the current map board (clamped to server limits 36×30).
 */
export function computeGridBoundsForCustomGrids(
  gridCols: number,
  gridRows: number,
  customGrids: CustomMapGrid[]
): { gridCols: number; gridRows: number; expanded: boolean } {
  let targetCols = Math.max(MAP_GRID_MIN_COLS, Math.min(MAP_GRID_MAX_COLS, Math.round(gridCols)));
  let targetRows = Math.max(MAP_GRID_MIN_ROWS, Math.min(MAP_GRID_MAX_ROWS, Math.round(gridRows)));

  for (const g of customGrids) {
    if (g.visible === false) continue;
    const rightEdge = Math.ceil(g.x + g.cols * g.cellScale);
    const bottomEdge = Math.ceil(g.y + g.rows * g.cellScale);
    if (rightEdge > targetCols) {
      targetCols = Math.min(MAP_GRID_MAX_COLS, rightEdge);
    }
    if (bottomEdge > targetRows) {
      targetRows = Math.min(MAP_GRID_MAX_ROWS, bottomEdge);
    }
  }

  return {
    gridCols: targetCols,
    gridRows: targetRows,
    expanded: targetCols !== gridCols || targetRows !== gridRows,
  };
}

/**
 * Hit-tests board-space pixel coordinates (px, py) against visible custom grids (top-most first).
 * Returns whether the user grabbed the bottom-right resize handle ('se') or the grid body ('body').
 */
export function hitTestCustomMapGrid(
  px: number,
  py: number,
  customGrids: CustomMapGrid[],
  cellSize: number,
  handleRadius = 11
): { grid: CustomMapGrid; handle: 'se' | 'body' } | null {
  for (let i = customGrids.length - 1; i >= 0; i--) {
    const g = customGrids[i];
    if (g.visible === false) continue;
    const gx = g.x * cellSize;
    const gy = g.y * cellSize;
    const gw = g.cols * g.cellScale * cellSize;
    const gh = g.rows * g.cellScale * cellSize;

    // Check bottom-right resize handle first
    if (Math.hypot(px - (gx + gw), py - (gy + gh)) <= handleRadius) {
      return { grid: g, handle: 'se' };
    }
    if (px >= gx && px <= gx + gw && py >= gy && py <= gy + gh) {
      return { grid: g, handle: 'body' };
    }
  }
  return null;
}

/**
 * Shared canvas renderer for custom area grids across MapBackgroundAlignModal,
 * MapEditorView, MiniMapPreview, and CombatTableView.
 */
export function drawCustomMapGrids(
  ctx: CanvasRenderingContext2D,
  customGrids: CustomMapGrid[] | undefined,
  cellSize: number,
  options?: {
    selectedId?: string | null;
    showLabels?: boolean;
    showHandles?: boolean;
  }
): void {
  if (!customGrids || customGrids.length === 0) return;
  const showLabels = options?.showLabels !== false;
  const showHandles = options?.showHandles === true;

  for (const g of customGrids) {
    if (g.visible === false) continue;
    const isSelected = Boolean(options?.selectedId && options.selectedId === g.id);
    const gx = g.x * cellSize;
    const gy = g.y * cellSize;
    const sq = cellSize * g.cellScale;
    const gw = g.cols * sq;
    const gh = g.rows * sq;
    const alpha = g.opacity ?? 0.85;

    ctx.save();

    // Subtle tinted area backdrop so multiple grid zones are easy to distinguish
    ctx.globalAlpha = isSelected ? 0.14 : 0.06;
    ctx.fillStyle = g.color;
    ctx.fillRect(gx, gy, gw, gh);

    // Interior grid lines
    ctx.globalAlpha = Math.max(0.25, alpha * 0.82);
    ctx.strokeStyle = g.color;
    ctx.lineWidth = isSelected ? 1.25 : 1;
    for (let cx = 0; cx <= g.cols; cx++) {
      ctx.beginPath();
      ctx.moveTo(gx + cx * sq, gy);
      ctx.lineTo(gx + cx * sq, gy + gh);
      ctx.stroke();
    }
    for (let cy = 0; cy <= g.rows; cy++) {
      ctx.beginPath();
      ctx.moveTo(gx, gy + cy * sq);
      ctx.lineTo(gx + gw, gy + cy * sq);
      ctx.stroke();
    }

    // Crisp outer boundary frame
    ctx.globalAlpha = Math.min(1, alpha + 0.15);
    ctx.strokeStyle = g.color;
    ctx.lineWidth = isSelected ? 2.5 : 1.75;
    ctx.strokeRect(gx, gy, gw, gh);

    // Solid dark label tag at top-left of custom grid
    if (showLabels && cellSize >= 14) {
      const tagText = `${g.label} (${g.cols}×${g.rows})`;
      ctx.font = 'bold 10px "Inter", system-ui, sans-serif';
      const textW = ctx.measureText(tagText).width;
      const padX = 6;
      const tagH = 16;
      const tagW = textW + padX * 2;
      const tagY = gy >= tagH + 2 ? gy - tagH - 1 : gy + 2;
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = '#0B111E';
      ctx.fillRect(gx, tagY, tagW, tagH);
      ctx.strokeStyle = g.color;
      ctx.lineWidth = 1;
      ctx.strokeRect(gx, tagY, tagW, tagH);
      ctx.fillStyle = g.color;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(tagText, gx + padX, tagY + tagH / 2 + 0.5);
    }

    // Interactive bottom-right resize handle when selected in editor/alignment preview
    if (showHandles && isSelected) {
      const hs = 10;
      ctx.globalAlpha = 1;
      ctx.fillStyle = g.color;
      ctx.fillRect(gx + gw - hs / 2, gy + gh - hs / 2, hs, hs);
      ctx.strokeStyle = '#0B111E';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(gx + gw - hs / 2, gy + gh - hs / 2, hs, hs);
    }

    ctx.restore();
  }
}

/**
 * Computes scaled target dimensions preserving aspect ratio within maxDim.
 */
export function computeScaledDimensions(
  width: number,
  height: number,
  maxDim = MAX_MAP_BACKGROUND_DIMENSION
): { width: number; height: number } {
  const safeW = Math.max(1, Math.round(width));
  const safeH = Math.max(1, Math.round(height));
  if (safeW <= maxDim && safeH <= maxDim) {
    return { width: safeW, height: safeH };
  }
  const scale = maxDim / Math.max(safeW, safeH);
  return {
    width: Math.max(1, Math.round(safeW * scale)),
    height: Math.max(1, Math.round(safeH * scale)),
  };
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.readAsDataURL(file);
  });
}

function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode image file.'));
    img.src = src;
  });
}

async function loadImageBackground(file: File): Promise<LoadedMapBackground> {
  const rawUrl = await readFileAsDataUrl(file);
  const img = await loadHtmlImage(rawUrl);
  const natW = img.naturalWidth || img.width || 1024;
  const natH = img.naturalHeight || img.height || 768;
  const scaled = computeScaledDimensions(natW, natH);

  // If already reasonably sized and PNG/JPEG/WebP, keep compact re-encoded output
  const canvas = document.createElement('canvas');
  canvas.width = scaled.width;
  canvas.height = scaled.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return {
      dataUrl: rawUrl,
      fileName: file.name,
      fileType: 'image',
      width: natW,
      height: natH,
      pageCount: 1,
      pageNumber: 1,
    };
  }
  ctx.drawImage(img, 0, 0, scaled.width, scaled.height);
  const isPngOrSvg =
    file.type === 'image/png' ||
    file.type === 'image/svg+xml' ||
    file.name.toLowerCase().endsWith('.png') ||
    file.name.toLowerCase().endsWith('.svg');

  // Prefer JPEG 0.86 for large photographic battlemaps, PNG for transparent/line-art maps (fallback to JPEG if huge)
  let dataUrl = canvas.toDataURL(isPngOrSvg ? 'image/png' : 'image/jpeg', 0.86);
  if (dataUrl.length > 3_500_000) {
    dataUrl = canvas.toDataURL('image/jpeg', 0.82);
  }

  return {
    dataUrl,
    fileName: file.name,
    fileType: 'image',
    width: scaled.width,
    height: scaled.height,
    pageCount: 1,
    pageNumber: 1,
  };
}

let pdfWorkerConfigured = false;

async function loadPdfBackground(
  file: File,
  requestedPage = 1
): Promise<LoadedMapBackground> {
  const pdfjs = await import('pdfjs-dist');
  if (!pdfWorkerConfigured) {
    const workerModule = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
    pdfjs.GlobalWorkerOptions.workerSrc = workerModule.default;
    pdfWorkerConfigured = true;
  }

  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(buffer) });
  const pdfDoc = await loadingTask.promise;

  try {
    const pageCount = Math.max(1, pdfDoc.numPages);
    const pageNumber = Math.max(1, Math.min(pageCount, Math.floor(requestedPage || 1)));
    const page = await pdfDoc.getPage(pageNumber);

    const baseViewport = page.getViewport({ scale: 1 });
    const targetScale = Math.min(
      2.2,
      MAX_MAP_BACKGROUND_DIMENSION / Math.max(baseViewport.width, baseViewport.height, 1)
    );
    const viewport = page.getViewport({ scale: Math.max(1, targetScale) });

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(viewport.width));
    canvas.height = Math.max(1, Math.round(viewport.height));
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Browser canvas context unavailable for PDF rendering.');
    }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({
      canvasContext: ctx,
      canvas,
      viewport,
    }).promise;

    let dataUrl = canvas.toDataURL('image/jpeg', 0.88);
    if (dataUrl.length > 3_500_000) {
      dataUrl = canvas.toDataURL('image/jpeg', 0.78);
    }

    return {
      dataUrl,
      fileName: file.name,
      fileType: 'pdf',
      width: canvas.width,
      height: canvas.height,
      pageCount,
      pageNumber,
    };
  } finally {
    try {
      const maybeDestroy = (pdfDoc as { destroy?: () => Promise<void> }).destroy;
      if (typeof maybeDestroy === 'function') {
        await maybeDestroy.call(pdfDoc);
      } else if (typeof loadingTask.destroy === 'function') {
        await loadingTask.destroy();
      }
    } catch {
      // Ignore non-fatal PDF worker cleanup errors after successful page render
    }
  }
}

/**
 * Loads an uploaded image or PDF file into a crisp data URL ready for tactical canvas rendering.
 */
export async function loadMapBackgroundFromFile(
  file: File,
  pageNumber = 1
): Promise<LoadedMapBackground> {
  const check = validateMapBackgroundFile(file);
  if (!check.valid) {
    throw new Error(check.error || 'Invalid map background file.');
  }
  if (check.fileType === 'pdf') {
    return loadPdfBackground(file, pageNumber);
  }
  return loadImageBackground(file);
}
