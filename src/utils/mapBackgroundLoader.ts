import type { MapBackgroundFit } from '../types/ttrpg.ts';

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
 * under 'stretch', 'contain', or 'cover' fit modes.
 */
export function computeBackgroundDrawRect(
  imgW: number,
  imgH: number,
  boxW: number,
  boxH: number,
  fit: MapBackgroundFit = 'stretch'
): BackgroundDrawRect {
  const safeImgW = Math.max(1, imgW);
  const safeImgH = Math.max(1, imgH);
  const safeBoxW = Math.max(1, boxW);
  const safeBoxH = Math.max(1, boxH);

  if (fit === 'stretch') {
    return {
      sx: 0,
      sy: 0,
      sw: safeImgW,
      sh: safeImgH,
      dx: 0,
      dy: 0,
      dw: safeBoxW,
      dh: safeBoxH,
    };
  }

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
    return {
      sx: 0,
      sy: 0,
      sw: safeImgW,
      sh: safeImgH,
      dx: (safeBoxW - dw) / 2,
      dy: (safeBoxH - dh) / 2,
      dw,
      dh,
    };
  }

  // 'cover': crop source image evenly to fill box without distortion
  let sw = safeImgW;
  let sh = safeImgH;
  if (imgAspect > boxAspect) {
    sw = safeImgH * boxAspect;
  } else {
    sh = safeImgW / boxAspect;
  }
  return {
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
