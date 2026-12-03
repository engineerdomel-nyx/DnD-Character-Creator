import type { CompendiumCategory, CompendiumEntry, GameSystem } from '../types/ttrpg.ts';
import type { RulebookMetadata } from '../data/sourcebooksData.ts';

export const BASE_PDF_UPLOAD_THRESHOLD_BYTES = 30 * 1024 * 1024; // 30 MB base threshold before showing long-upload warning
export const MAX_PDF_UPLOAD_BYTES = 150 * 1024 * 1024; // 150 MB max per uploaded rulebook PDF (via chunked streaming)
export const PDF_UPLOAD_CHUNK_BYTES = 4 * 1024 * 1024; // 4 MB chunks (safe under Cloud Run 32 MiB HTTP/1.1 limit)
const PDF_MAGIC_HEADER = Buffer.from('%PDF-', 'ascii');

const SYSTEM_TITLES: Record<GameSystem, string> = {
  '5e-2014': 'Dungeons & Dragons 5th Edition (2014)',
  '5e-2024': 'Dungeons & Dragons 5.5 / 2024 Core Rules',
  pf1e: 'Pathfinder First Edition (OGL)',
  pf2e: 'Pathfinder Second Edition (Remaster / ORC)',
};

const CATEGORY_ORDER: CompendiumCategory[] = [
  'Core Rules',
  'Classes',
  'Species & Ancestries',
  'Backgrounds',
  'Feats & Masteries',
  'Spells',
  'Equipment',
  'Conditions',
  'Monsters',
];

export interface PdfValidationResult {
  valid: boolean;
  error?: string;
}

export interface PdfChunkUploadPlan {
  totalBytes: number;
  chunkSizeBytes: number;
  totalChunks: number;
  useChunkedUpload: boolean;
  showLongUploadWarning: boolean;
}

export function shouldWarnLongPdfUpload(sizeBytes: number): boolean {
  return Number.isFinite(sizeBytes) && sizeBytes > BASE_PDF_UPLOAD_THRESHOLD_BYTES;
}

export function planPdfUploadChunks(
  totalBytes: number,
  chunkSizeBytes = PDF_UPLOAD_CHUNK_BYTES
): PdfChunkUploadPlan {
  const safeBytes = Math.max(0, Math.floor(Number.isFinite(totalBytes) ? totalBytes : 0));
  const safeChunkSize = Math.max(256 * 1024, Math.floor(chunkSizeBytes));
  const totalChunks = safeBytes > 0 ? Math.ceil(safeBytes / safeChunkSize) : 0;
  return {
    totalBytes: safeBytes,
    chunkSizeBytes: safeChunkSize,
    totalChunks,
    useChunkedUpload: safeBytes > safeChunkSize,
    showLongUploadWarning: shouldWarnLongPdfUpload(safeBytes),
  };
}

/**
 * Validates total declared byte length and initial %PDF- signature without buffering 150 MB in RAM.
 */
export function validatePdfUploadHeaderAndSize(
  headerBuf: Buffer,
  totalBytes: number,
  maxBytes = MAX_PDF_UPLOAD_BYTES
): PdfValidationResult {
  if (!Number.isFinite(totalBytes) || totalBytes < 16) {
    return { valid: false, error: 'Uploaded file is empty or too small to be a valid PDF.' };
  }
  if (totalBytes > maxBytes) {
    return {
      valid: false,
      error: `PDF exceeds maximum upload size of ${Math.round(maxBytes / (1024 * 1024))} MB.`,
    };
  }
  if (!Buffer.isBuffer(headerBuf) || headerBuf.length < 5 || !headerBuf.subarray(0, 5).equals(PDF_MAGIC_HEADER)) {
    return { valid: false, error: 'Invalid file format: file does not begin with %PDF- signature.' };
  }
  return { valid: true };
}

/**
 * Validates that an uploaded buffer is a real PDF document within allowed size bounds.
 */
export function validatePdfUploadBuffer(
  buf: Buffer,
  maxBytes = MAX_PDF_UPLOAD_BYTES
): PdfValidationResult {
  if (!Buffer.isBuffer(buf) || buf.length < 16) {
    return { valid: false, error: 'Uploaded file is empty or too small to be a valid PDF.' };
  }
  return validatePdfUploadHeaderAndSize(buf, buf.length, maxBytes);
}

/**
 * Produces a safe ASCII download filename ending in .pdf.
 */
export function sanitizePdfFilename(raw: string): string {
  const cleaned = raw
    .replace(/[^A-Za-z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[-.]+|[-.]+$/g, '')
    .slice(0, 90);
  const base = cleaned || 'sourcebook-reference';
  return base.toLowerCase().endsWith('.pdf') ? base : `${base}.pdf`;
}

/**
 * Normalizes Unicode punctuation to clean PDF WinAnsi/ASCII text and escapes PDF string literals.
 */
export function sanitizePdfText(input: string): string {
  const normalized = input
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    .replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/[\u2022\u00B7]/g, '*')
    .replace(/\u00D7/g, 'x')
    .replace(/\u00B1/g, '+/-')
    .replace(/\u2192/g, '->')
    .replace(/\u2190/g, '<-')
    .replace(/\u00A0/g, ' ')
    .replace(/[\r\n\t]+/g, ' ')
    // Strip characters outside printable ASCII (0x20-0x7E)
    .replace(/[^\x20-\x7E]/g, '');

  return normalized
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function normalizeRawForWrap(input: string): string {
  return input
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    .replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/[\u2022\u00B7]/g, '*')
    .replace(/\u00D7/g, 'x')
    .replace(/\u00B1/g, '+/-')
    .replace(/\u2192/g, '->')
    .replace(/\u2190/g, '<-')
    .replace(/\u00A0/g, ' ')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[^\x20-\x7E]/g, '')
    .trim();
}

function wrapText(text: string, maxChars: number): string[] {
  const clean = normalizeRawForWrap(text);
  if (!clean) return [];
  const words = clean.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      if (word.length <= maxChars) {
        current = word;
      } else {
        // Hard-break long tokens like URLs
        let rest = word;
        while (rest.length > maxChars) {
          lines.push(rest.slice(0, maxChars));
          rest = rest.slice(maxChars);
        }
        current = rest;
      }
      continue;
    }

    if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      if (word.length <= maxChars) {
        current = word;
      } else {
        let rest = word;
        while (rest.length > maxChars) {
          lines.push(rest.slice(0, maxChars));
          rest = rest.slice(maxChars);
        }
        current = rest;
      }
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface PageDraft {
  ops: string[];
}

const PAGE_WIDTH = 612;
const PAGE_HEIGHT = 792;
const MARGIN_X = 46;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;
const TOP_Y = 742;
const BOTTOM_Y = 58;

/**
 * Generates a complete, multi-page, standards-compliant PDF 1.4 Reference Document
 * for any official sourcebook in the catalog, including all indexed rules, spells,
 * classes, species, feats, magic items, monsters, and official publisher links.
 */
export function buildSourcebookReferencePdf(
  book: RulebookMetadata,
  entries: CompendiumEntry[]
): Buffer {
  const pages: PageDraft[] = [];
  let currentPage: PageDraft = { ops: [] };
  let cursorY = TOP_Y;

  const startNewPage = () => {
    pages.push(currentPage);
    currentPage = { ops: [] };
    cursorY = TOP_Y;
    // Running header on continuation pages
    currentPage.ops.push(
      '0.45 0.49 0.55 rg',
      `BT /F1 8.5 Tf ${MARGIN_X} 768 Td (${sanitizePdfText(`${book.shortCode}  *  ${book.title}`)}) Tj ET`,
      `0.85 0.87 0.90 RG 0.6 w ${MARGIN_X} 760 m ${PAGE_WIDTH - MARGIN_X} 760 l S`
    );
  };

  const ensureSpace = (neededPt: number) => {
    if (cursorY - neededPt < BOTTOM_Y) {
      startNewPage();
    }
  };

  const drawTextLine = (
    text: string,
    opts: {
      font?: 'F1' | 'F2' | 'F3' | 'F4';
      size?: number;
      x?: number;
      color?: string;
      lineHeight?: number;
    } = {}
  ) => {
    const font = opts.font ?? 'F1';
    const size = opts.size ?? 10;
    const x = opts.x ?? MARGIN_X;
    const color = opts.color ?? '0.12 0.16 0.23 rg';
    const lineHeight = opts.lineHeight ?? Math.round(size * 1.42);
    ensureSpace(lineHeight);
    currentPage.ops.push(
      color,
      `BT /${font} ${size} Tf ${x} ${cursorY} Td (${sanitizePdfText(text)}) Tj ET`
    );
    cursorY -= lineHeight;
  };

  const drawParagraph = (
    text: string,
    opts: {
      font?: 'F1' | 'F2' | 'F3' | 'F4';
      size?: number;
      x?: number;
      color?: string;
      maxChars?: number;
      lineHeight?: number;
    } = {}
  ) => {
    const size = opts.size ?? 9.5;
    const x = opts.x ?? MARGIN_X;
    const availWidth = PAGE_WIDTH - MARGIN_X - x;
    const maxChars = opts.maxChars ?? Math.max(30, Math.floor(availWidth / (size * 0.51)));
    const lines = wrapText(text, maxChars);
    for (const line of lines) {
      drawTextLine(line, { ...opts, x, size });
    }
  };

  const drawDivider = (gapBefore = 4, gapAfter = 10) => {
    cursorY -= gapBefore;
    ensureSpace(gapAfter + 6);
    currentPage.ops.push(
      `0.84 0.87 0.91 RG 0.7 w ${MARGIN_X} ${cursorY} m ${PAGE_WIDTH - MARGIN_X} ${cursorY} l S`
    );
    cursorY -= gapAfter;
  };

  // =========================================================================
  // PAGE 1 — Cover Banner & Sourcebook Metadata Sheet
  // =========================================================================
  // Deep slate cover banner
  currentPage.ops.push(
    '0.07 0.10 0.18 rg',
    `0 660 ${PAGE_WIDTH} 132 re f`,
    // Crimson editorial stripe
    '0.74 0.09 0.24 rg',
    `0 655 ${PAGE_WIDTH} 5 re f`
  );

  // Header metadata tag
  currentPage.ops.push(
    '0.96 0.78 0.82 rg',
    `BT /F2 9 Tf ${MARGIN_X} 762 Td (${sanitizePdfText(`${SYSTEM_TITLES[book.system]}  |  ${book.bookType.toUpperCase()}`)}) Tj ET`
  );

  // Book Title (wrap cleanly up to 2 lines inside banner)
  const titleLines = wrapText(book.title, 44).slice(0, 2);
  let bannerY = 732;
  for (const tLine of titleLines) {
    currentPage.ops.push(
      '1 1 1 rg',
      `BT /F3 21 Tf ${MARGIN_X} ${bannerY} Td (${sanitizePdfText(tLine)}) Tj ET`
    );
    bannerY -= 25;
  }

  // Subtitle line inside banner
  currentPage.ops.push(
    '0.78 0.83 0.90 rg',
    `BT /F1 9.5 Tf ${MARGIN_X} 674 Td (${sanitizePdfText(`Source Code: ${book.shortCode}   *   Released: ${book.editionYear}   *   License: ${book.license}`)}) Tj ET`
  );

  cursorY = 632;

  // Sourcebook Summary Box
  drawTextLine('SOURCEBOOK OVERVIEW & REFERENCE SUMMARY', {
    font: 'F2',
    size: 10.5,
    color: '0.74 0.09 0.24 rg',
    lineHeight: 16,
  });
  drawParagraph(book.scopeSummary, {
    font: 'F1',
    size: 10,
    color: '0.15 0.19 0.26 rg',
    lineHeight: 14.5,
  });
  cursorY -= 6;

  // Highlights
  if (book.highlights.length > 0) {
    drawTextLine('Key Highlights:', {
      font: 'F2',
      size: 9.5,
      color: '0.12 0.16 0.23 rg',
      lineHeight: 14,
    });
    for (const hl of book.highlights) {
      drawParagraph(`* ${hl}`, {
        font: 'F1',
        size: 9.5,
        x: MARGIN_X + 10,
        color: '0.22 0.27 0.34 rg',
        lineHeight: 13.5,
      });
    }
    cursorY -= 6;
  }

  drawDivider(2, 10);

  // Official Publisher PDF & Digital Links Section
  drawTextLine('OFFICIAL PUBLISHER PDF & DIGITAL LINKS', {
    font: 'F2',
    size: 10,
    color: '0.74 0.09 0.24 rg',
    lineHeight: 15,
  });
  drawParagraph(`Official PDF / Store (${book.pdfLabel}): ${book.pdfUrl}`, {
    font: 'F4',
    size: 8.5,
    color: '0.12 0.24 0.48 rg',
    lineHeight: 13,
  });
  if (book.referenceUrl) {
    drawParagraph(
      `Official Rules Reference (${book.referenceLabel ?? 'Official Reference'}): ${book.referenceUrl}`,
      {
        font: 'F4',
        size: 8.5,
        color: '0.12 0.24 0.48 rg',
        lineHeight: 13,
      }
    );
  }
  drawParagraph(
    'Note: You can also upload your own legally owned commercial PDF for this book directly in MythosForge to view the full retail book inline inside the app.',
    {
      font: 'F1',
      size: 8.5,
      color: '0.38 0.43 0.50 rg',
      lineHeight: 12.5,
    }
  );

  drawDivider(4, 12);

  // Group entries by category in logical order
  const grouped = new Map<CompendiumCategory, CompendiumEntry[]>();
  for (const entry of entries) {
    const list = grouped.get(entry.category) ?? [];
    list.push(entry);
    grouped.set(entry.category, list);
  }

  const orderedCategories = CATEGORY_ORDER.filter((cat) => (grouped.get(cat)?.length ?? 0) > 0);

  // Contents Summary Table
  drawTextLine(
    `INDEXED RULES MATERIAL (${entries.length} ${entries.length === 1 ? 'ENTRY' : 'ENTRIES'})`,
    {
      font: 'F2',
      size: 10.5,
      color: '0.10 0.14 0.22 rg',
      lineHeight: 16,
    }
  );

  if (orderedCategories.length === 0) {
    drawParagraph(
      `This sourcebook is enabled in the MythosForge ${SYSTEM_TITLES[book.system]} Character Builder and Campaign Manager as an official source toggle. Use the official publisher PDF link above or upload your own retail PDF copy of "${book.title}" to read the full publication directly inside the built-in PDF viewer.`,
      {
        font: 'F1',
        size: 9.5,
        color: '0.24 0.29 0.36 rg',
        lineHeight: 14,
      }
    );
  } else {
    const tocSummary = orderedCategories
      .map((cat) => `${cat} (${grouped.get(cat)!.length})`)
      .join('  *  ');
    drawParagraph(`Included Sections: ${tocSummary}`, {
      font: 'F1',
      size: 9,
      color: '0.32 0.37 0.45 rg',
      lineHeight: 13.5,
    });
    cursorY -= 8;

    for (const cat of orderedCategories) {
      const catEntries = grouped.get(cat)!;
      ensureSpace(46);

      // Category section header bar
      currentPage.ops.push(
        '0.95 0.96 0.98 rg',
        `${MARGIN_X} ${cursorY - 5} ${CONTENT_WIDTH} 20 re f`,
        '0.74 0.09 0.24 rg',
        `${MARGIN_X} ${cursorY - 5} 3.5 20 re f`
      );
      currentPage.ops.push(
        '0.08 0.11 0.18 rg',
        `BT /F2 11 Tf ${MARGIN_X + 10} ${cursorY + 1} Td (${sanitizePdfText(`${cat.toUpperCase()}  (${catEntries.length})`)}) Tj ET`
      );
      cursorY -= 24;

      for (const entry of catEntries) {
        ensureSpace(44);
        const headingLine = entry.levelOrCr
          ? `${entry.title}  [${entry.levelOrCr}]`
          : entry.title;
        drawTextLine(headingLine, {
          font: 'F2',
          size: 10,
          color: '0.09 0.13 0.20 rg',
          lineHeight: 14,
        });

        drawParagraph(entry.summary, {
          font: 'F1',
          size: 9,
          x: MARGIN_X + 6,
          color: '0.22 0.27 0.34 rg',
          lineHeight: 12.5,
        });

        for (const mech of entry.mechanics.slice(0, 6)) {
          drawParagraph(`- ${mech}`, {
            font: 'F1',
            size: 8.5,
            x: MARGIN_X + 14,
            color: '0.30 0.35 0.42 rg',
            lineHeight: 11.8,
          });
        }

        if (entry.tags.length > 0) {
          drawParagraph(`Tags: ${entry.tags.join(', ')}`, {
            font: 'F4',
            size: 7.5,
            x: MARGIN_X + 6,
            color: '0.45 0.50 0.57 rg',
            lineHeight: 11,
          });
        }

        cursorY -= 6;
      }

      cursorY -= 6;
    }
  }

  pages.push(currentPage);

  // Add running footers with final page count to every page
  const totalPages = pages.length;
  for (let i = 0; i < totalPages; i += 1) {
    const p = pages[i];
    p.ops.push(
      `0.85 0.87 0.90 RG 0.6 w ${MARGIN_X} 42 m ${PAGE_WIDTH - MARGIN_X} 42 l S`,
      '0.45 0.50 0.56 rg',
      `BT /F1 8 Tf ${MARGIN_X} 29 Td (${sanitizePdfText(`MythosForge Reference PDF  *  ${book.title}`)}) Tj ET`,
      `BT /F1 8 Tf ${PAGE_WIDTH - MARGIN_X - 60} 29 Td (${sanitizePdfText(`Page ${i + 1} of ${totalPages}`)}) Tj ET`
    );
  }

  // =========================================================================
  // Assemble Standards-Compliant PDF 1.4 Binary Document
  // =========================================================================
  // Object IDs:
  // 1: Catalog
  // 2: Pages
  // 3: Font F1 (Helvetica)
  // 4: Font F2 (Helvetica-Bold)
  // 5: Font F3 (Times-Bold)
  // 6: Font F4 (Courier)
  // 7..: Alternating Content Stream & Page objects for each page
  const objects: string[] = [];
  const pageObjectIds: number[] = [];

  const firstDynamicObjId = 7;
  for (let i = 0; i < totalPages; i += 1) {
    pageObjectIds.push(firstDynamicObjId + i * 2 + 1);
  }

  objects.push(
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjectIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${totalPages} >>\nendobj\n`,
    '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>\nendobj\n'
  );

  for (let i = 0; i < totalPages; i += 1) {
    const contentObjId = firstDynamicObjId + i * 2;
    const pageObjId = contentObjId + 1;
    const streamBody = pages[i].ops.join('\n') + '\n';
    const streamLen = Buffer.byteLength(streamBody, 'latin1');

    objects.push(
      `${contentObjId} 0 obj\n<< /Length ${streamLen} >>\nstream\n${streamBody}endstream\nendobj\n`,
      `${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R /F4 6 0 R >> >> /Contents ${contentObjId} 0 R >>\nendobj\n`
    );
  }

  const infoObjId = firstDynamicObjId + totalPages * 2;
  objects.push(
    `${infoObjId} 0 obj\n<< /Title (${sanitizePdfText(book.title)}) /Author (MythosForge Compendium) /Subject (${sanitizePdfText(`${SYSTEM_TITLES[book.system]} - ${book.bookType}`)}) /Creator (MythosForge PDF Engine) >>\nendobj\n`
  );

  const chunks: Buffer[] = [];
  const offsets: number[] = [0]; // Object 0 is free head
  const headerBuf = Buffer.from('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n', 'latin1');
  chunks.push(headerBuf);
  let currentByteOffset = headerBuf.length;

  for (const objStr of objects) {
    offsets.push(currentByteOffset);
    const objBuf = Buffer.from(objStr, 'latin1');
    chunks.push(objBuf);
    currentByteOffset += objBuf.length;
  }

  const xrefOffset = currentByteOffset;
  const totalObjects = objects.length + 1;
  const xrefLines = [`xref\n0 ${totalObjects}\n0000000000 65535 f \n`];
  for (let i = 1; i < offsets.length; i += 1) {
    xrefLines.push(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }

  const trailer =
    `trailer\n<< /Size ${totalObjects} /Root 1 0 R /Info ${infoObjId} 0 R >>\n` +
    `startxref\n${xrefOffset}\n%%EOF\n`;

  chunks.push(Buffer.from(xrefLines.join('') + trailer, 'latin1'));
  return Buffer.concat(chunks);
}
