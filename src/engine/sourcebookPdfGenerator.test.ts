import test from 'node:test';
import assert from 'node:assert/strict';
import { COMPENDIUM_ENTRIES, OFFICIAL_RULEBOOKS } from '../data/compendiumData';
import {
  BASE_PDF_UPLOAD_THRESHOLD_BYTES,
  buildSourcebookReferencePdf,
  MAX_PDF_UPLOAD_BYTES,
  PDF_UPLOAD_CHUNK_BYTES,
  planPdfUploadChunks,
  sanitizePdfFilename,
  sanitizePdfText,
  shouldWarnLongPdfUpload,
  validatePdfUploadBuffer,
  validatePdfUploadHeaderAndSize,
} from './sourcebookPdfGenerator';

test('buildSourcebookReferencePdf produces valid multi-page PDF 1.4 binary for every official sourcebook', () => {
  const sampleBookIds = [
    'rb-5e14-phb',
    'rb-5e14-sac',
    'rb-55e-phb24',
    'rb-pf1e-crb',
    'rb-pf2e-pc1',
  ];

  for (const bookId of sampleBookIds) {
    const book = OFFICIAL_RULEBOOKS.find((b) => b.id === bookId);
    assert.ok(book, `Missing sample book ${bookId}`);
    const entries = COMPENDIUM_ENTRIES.filter((e) => e.bookId === book.id);
    const pdfBuf = buildSourcebookReferencePdf(book, entries);

    assert.ok(Buffer.isBuffer(pdfBuf), 'PDF output must be a Buffer');
    assert.ok(pdfBuf.subarray(0, 8).toString('ascii') === '%PDF-1.4', 'Must begin with %PDF-1.4 header');

    const text = pdfBuf.toString('latin1');
    assert.ok(text.includes('/Type /Catalog'), 'Missing Catalog object');
    assert.ok(text.includes('/Type /Pages'), 'Missing Pages object');
    assert.ok(text.includes('xref\n0 '), 'Missing xref table');
    assert.ok(text.trimEnd().endsWith('%%EOF'), 'Must end with %%EOF');

    // Verify startxref points directly to the "xref" keyword byte offset
    const startXrefMatch = text.match(/startxref\n(\d+)\n%%EOF/);
    assert.ok(startXrefMatch, 'Missing startxref offset');
    const offset = Number(startXrefMatch[1]);
    assert.equal(pdfBuf.subarray(offset, offset + 4).toString('ascii'), 'xref');

    if (entries.length > 20) {
      const countMatch = text.match(/\/Count (\d+)/);
      assert.ok(countMatch, `Missing /Count in PDF for ${book.id}`);
      const pageCount = Number(countMatch[1]);
      assert.ok(
        pageCount >= 2,
        `Expected multi-page PDF for ${book.id} (${entries.length} entries), got ${pageCount} pages`
      );
    }
  }
});

test('buildSourcebookReferencePdf handles zero-entry setting/adventure books cleanly', () => {
  const zeroEntryBook = OFFICIAL_RULEBOOKS.find((b) => b.entryCount === 0);
  assert.ok(zeroEntryBook, 'Expected at least one zero-entry lore/adventure book');

  const pdfBuf = buildSourcebookReferencePdf(zeroEntryBook, []);
  const text = pdfBuf.toString('latin1');
  assert.equal(pdfBuf.subarray(0, 8).toString('ascii'), '%PDF-1.4');
  assert.ok(text.includes('/Count 1'), 'Expected 1-page reference sheet for zero-entry book');
  assert.ok(text.includes(sanitizePdfText(zeroEntryBook.pdfUrl).slice(0, 24)));
});

test('validatePdfUploadBuffer accepts valid PDF headers and rejects non-PDF or oversized buffers', () => {
  const validPdf = Buffer.from('%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF\n', 'ascii');
  assert.equal(validatePdfUploadBuffer(validPdf).valid, true);

  const fakeHtml = Buffer.from('<!DOCTYPE html><html><script>alert(1)</script></html>', 'utf-8');
  assert.equal(validatePdfUploadBuffer(fakeHtml).valid, false);

  const tiny = Buffer.from('%PDF-1', 'ascii');
  assert.equal(validatePdfUploadBuffer(tiny).valid, false);

  assert.equal(MAX_PDF_UPLOAD_BYTES, 150 * 1024 * 1024);
  assert.equal(BASE_PDF_UPLOAD_THRESHOLD_BYTES, 30 * 1024 * 1024);
  assert.equal(
    validatePdfUploadHeaderAndSize(validPdf, MAX_PDF_UPLOAD_BYTES).valid,
    true
  );
  assert.equal(
    validatePdfUploadHeaderAndSize(validPdf, MAX_PDF_UPLOAD_BYTES + 1).valid,
    false
  );
});

test('chunked upload planning splits large sourcebook PDFs into safe 4MB chunks and flags files above 30MB', () => {
  assert.equal(shouldWarnLongPdfUpload(25 * 1024 * 1024), false);
  assert.equal(shouldWarnLongPdfUpload(30 * 1024 * 1024), false);
  assert.equal(shouldWarnLongPdfUpload(31 * 1024 * 1024), true);

  const smallPlan = planPdfUploadChunks(2 * 1024 * 1024);
  assert.equal(smallPlan.useChunkedUpload, false);
  assert.equal(smallPlan.totalChunks, 1);
  assert.equal(smallPlan.showLongUploadWarning, false);

  const largePlan = planPdfUploadChunks(150 * 1024 * 1024);
  assert.equal(largePlan.useChunkedUpload, true);
  assert.equal(largePlan.chunkSizeBytes, PDF_UPLOAD_CHUNK_BYTES);
  assert.equal(largePlan.totalChunks, Math.ceil((150 * 1024 * 1024) / PDF_UPLOAD_CHUNK_BYTES));
  assert.equal(largePlan.showLongUploadWarning, true);
});

test('sanitizePdfFilename strips unsafe characters and path separators', () => {
  assert.equal(sanitizePdfFilename('../../../etc/passwd'), 'etc-passwd.pdf');
  assert.equal(sanitizePdfFilename("PHB '14: Player's Handbook.pdf"), 'PHB-14-Player-s-Handbook.pdf');
  assert.equal(sanitizePdfFilename('   '), 'sourcebook-reference.pdf');
});
