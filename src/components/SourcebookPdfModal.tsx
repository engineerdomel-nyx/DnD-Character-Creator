import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  COMPENDIUM_ENTRIES,
  type RulebookMetadata,
} from '../data/compendiumData';
import { SYSTEM_LABELS } from '../engine/rulesMath';
import type { CompendiumCategory, CompendiumEntry } from '../types/ttrpg';
import { authFetch } from '../utils/authFetch';

export interface UploadedPdfInfo {
  fileName: string;
  sizeBytes: number;
  uploadedAt: string;
}

interface SourcebookPdfModalProps {
  book: RulebookMetadata;
  uploadedPdf?: UploadedPdfInfo;
  customExternalUrl?: string;
  onClose: () => void;
  onUploadedPdfChange: (bookId: string, info: UploadedPdfInfo | null) => void;
}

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

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const SourcebookPdfModal: React.FC<SourcebookPdfModalProps> = ({
  book,
  uploadedPdf,
  customExternalUrl,
  onClose,
  onUploadedPdfChange,
}) => {
  const { isSignedIn } = useAuth();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [cacheBust, setCacheBust] = useState<number>(() => Date.now());
  const [uploading, setUploading] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [readerTab, setReaderTab] = useState<'document' | 'embed'>(() =>
    uploadedPdf ? 'embed' : 'document'
  );
  const [docSearch, setDocSearch] = useState('');
  const [docCategory, setDocCategory] = useState<'all' | CompendiumCategory>('all');
  const [authBlobUrl, setAuthBlobUrl] = useState<string | null>(null);

  const pdfEndpoint = `/api/sourcebooks/${encodeURIComponent(book.id)}/pdf`;
  const inlinePdfHref = authBlobUrl ?? `${pdfEndpoint}?v=${cacheBust}`;
  const downloadHref = authBlobUrl ?? `${pdfEndpoint}?download=1&v=${cacheBust}`;
  const officialHref = customExternalUrl || book.pdfUrl;

  // Fetch user-owned uploaded PDF bytes with Firebase Bearer token so private PDFs load cleanly
  useEffect(() => {
    if (!uploadedPdf || !isSignedIn) {
      setAuthBlobUrl(null);
      return;
    }
    let active = true;
    let createdUrl: string | null = null;
    authFetch(`${pdfEndpoint}?v=${cacheBust}`)
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (!active || !blob) return;
        createdUrl = URL.createObjectURL(blob);
        setAuthBlobUrl(createdUrl);
      })
      .catch(() => {
        if (active) setAuthBlobUrl(null);
      });
    return () => {
      active = false;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, [uploadedPdf, isSignedIn, pdfEndpoint, cacheBust]);

  const bookEntries = useMemo(
    () => COMPENDIUM_ENTRIES.filter((entry) => entry.bookId === book.id),
    [book.id]
  );

  const availableCategories = useMemo(() => {
    const present = new Set(bookEntries.map((e) => e.category));
    return CATEGORY_ORDER.filter((cat) => present.has(cat));
  }, [bookEntries]);

  const filteredEntries = useMemo(() => {
    const q = docSearch.trim().toLowerCase();
    return bookEntries.filter((entry) => {
      if (docCategory !== 'all' && entry.category !== docCategory) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.mechanics.some((m) => m.toLowerCase().includes(q)) ||
        entry.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [bookEntries, docCategory, docSearch]);

  const groupedEntries = useMemo(() => {
    const map = new Map<CompendiumCategory, CompendiumEntry[]>();
    for (const entry of filteredEntries) {
      const list = map.get(entry.category) ?? [];
      list.push(entry);
      map.set(entry.category, list);
    }
    return CATEGORY_ORDER.filter((cat) => (map.get(cat)?.length ?? 0) > 0).map((cat) => ({
      category: cat,
      items: map.get(cat)!,
    }));
  }, [filteredEntries]);

  const handleFileSelected = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setErrorMessage(null);
    setStatusMessage(null);

    if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
      setErrorMessage('Please select a valid .pdf file.');
      return;
    }

    if (file.size > 35 * 1024 * 1024) {
      setErrorMessage('PDF file exceeds the 35 MB upload limit.');
      return;
    }

    if (!isSignedIn) {
      setErrorMessage('Sign in with Google to upload your own private sourcebook PDF.');
      return;
    }

    setUploading(true);
    try {
      const arrayBuf = await file.arrayBuffer();
      const res = await authFetch(pdfEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/pdf',
          'X-File-Name': encodeURIComponent(file.name),
        },
        body: arrayBuf,
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data?.error || 'Failed to upload PDF document.');
        return;
      }
      onUploadedPdfChange(book.id, data.uploaded);
      setCacheBust(Date.now());
      setStatusMessage(`Uploaded "${data.uploaded.fileName}" privately to your account for ${book.shortCode}.`);
    } catch {
      setErrorMessage('Network error while uploading PDF.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveUploadedPdf = async () => {
    if (!isSignedIn) {
      setErrorMessage('Sign in with Google to manage your uploaded PDFs.');
      return;
    }
    setErrorMessage(null);
    setStatusMessage(null);
    setRemoving(true);
    try {
      const res = await authFetch(pdfEndpoint, { method: 'DELETE' });
      if (!res.ok) {
        setErrorMessage('Unable to remove uploaded PDF.');
        return;
      }
      onUploadedPdfChange(book.id, null);
      setCacheBust(Date.now());
      setReaderTab('document');
      setStatusMessage(`Reverted ${book.shortCode} to its built-in Reference PDF.`);
    } catch {
      setErrorMessage('Network error while removing uploaded PDF.');
    } finally {
      setRemoving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`PDF Document Viewer — ${book.title}`}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-6xl h-[92vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header & Actions */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-[#1A1820]">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono-tabular font-semibold px-2 py-0.5 rounded bg-slate-900 text-white dark:bg-rose-700">
                {book.shortCode}
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {book.bookType} · {book.editionYear}
              </span>
              {uploadedPdf ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-medium">
                  <FileCheck2 className="w-3.5 h-3.5" />
                  Uploaded PDF ({formatFileSize(uploadedPdf.sizeBytes)})
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 font-medium">
                  <FileText className="w-3.5 h-3.5" />
                  Built-In Reference PDF ({bookEntries.length} entries)
                </span>
              )}
            </div>
            <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 truncate mt-1">
              {book.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={downloadHref}
              download
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-rose-700 text-white text-xs font-medium hover:bg-rose-800 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              Download PDF
            </a>

            <a
              href={inlinePdfHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              Open PDF File
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              aria-label={`Upload PDF file for ${book.title}`}
              className="hidden"
              onChange={handleFileSelected}
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap disabled:opacity-50"
            >
              <Upload className="w-3.5 h-3.5 shrink-0" />
              {uploading ? 'Uploading...' : uploadedPdf ? 'Replace PDF' : 'Upload My PDF'}
            </button>

            {uploadedPdf && (
              <button
                type="button"
                disabled={removing}
                onClick={handleRemoveUploadedPdf}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 py-1.5 rounded-lg border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium hover:bg-rose-50 dark:hover:bg-rose-950/40 whitespace-nowrap disabled:opacity-50"
              >
                <Trash2 className="w-3.5 h-3.5 shrink-0" />
                {removing ? 'Removing...' : 'Revert'}
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close PDF viewer"
              className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sub-Toolbar: Document Reader vs Native PDF Embed */}
        <div className="px-4 sm:px-5 py-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5">
            <button
              type="button"
              onClick={() => setReaderTab('document')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-colors ${
                readerTab === 'document'
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              PDF Page Preview ({bookEntries.length})
            </button>
            <button
              type="button"
              onClick={() => setReaderTab('embed')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-colors ${
                readerTab === 'embed'
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Native PDF Embed
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={officialHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400 font-medium hover:underline whitespace-nowrap"
            >
              {customExternalUrl ? 'Open Custom PDF URL' : book.pdfLabel}
              <ExternalLink className="w-3 h-3" />
            </a>
            {book.referenceUrl && (
              <>
                <span className="text-slate-300 dark:text-slate-700">·</span>
                <a
                  href={book.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 font-medium hover:underline whitespace-nowrap"
                >
                  {book.referenceLabel ?? 'Official Reference'}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </>
            )}
          </div>
        </div>

        {/* Status / Error Banner */}
        {(statusMessage || errorMessage) && (
          <div
            className={`px-4 py-2 text-xs font-medium border-b ${
              errorMessage
                ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300'
                : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
            }`}
          >
            {errorMessage || statusMessage}
          </div>
        )}

        {/* Reader Body */}
        {readerTab === 'document' ? (
          <div className="flex-1 overflow-y-auto bg-slate-200/80 dark:bg-slate-950 p-3 sm:p-6">
            {/* US-Letter Styled Reference PDF Sheet */}
            <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-xl shadow-md border border-slate-300/80 dark:border-slate-800 overflow-hidden">
              {/* Cover Banner mirroring the downloadable PDF */}
              <div className="bg-slate-950 text-white px-6 sm:px-8 py-6 border-b-4 border-rose-700">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-rose-300">
                  {SYSTEM_LABELS[book.system]} · {book.bookType}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1.5 leading-tight">
                  {book.title}
                </h3>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300 font-mono-tabular">
                  <span>Code: {book.shortCode}</span>
                  <span>Released: {book.editionYear}</span>
                  <span>License: {book.license}</span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                {/* Uploaded PDF Highlight Banner */}
                {uploadedPdf && (
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-emerald-900 dark:text-emerald-200">
                      <div className="font-semibold">
                        Custom Uploaded PDF Active: {uploadedPdf.fileName}
                      </div>
                      <div className="mt-0.5 opacity-90">
                        Downloading or opening this book serves your uploaded PDF ({formatFileSize(uploadedPdf.sizeBytes)}).
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReaderTab('embed')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-medium whitespace-nowrap"
                    >
                      Open Uploaded PDF Embed
                    </button>
                  </div>
                )}

                {/* Overview & Highlights */}
                <section className="space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                    Sourcebook Overview &amp; Reference Summary
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {book.scopeSummary}
                  </p>
                  {book.highlights.length > 0 && (
                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                      {book.highlights.map((hl, idx) => (
                        <li
                          key={idx}
                          className="text-xs px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium"
                        >
                          {hl}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>

                {/* Official PDF & Digital Source Links */}
                <section className="p-4 rounded-xl bg-slate-50 dark:bg-[#1A1820] border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    Official Publisher PDF &amp; Local Document Options
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <a
                      href={downloadHref}
                      download
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900 dark:bg-rose-700 text-white font-medium hover:bg-rose-800"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download Complete Reference .PDF
                    </a>
                    <a
                      href={officialHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300 font-medium hover:bg-rose-100"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      {customExternalUrl ? 'Custom External PDF' : book.pdfLabel}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    {book.referenceUrl && (
                      <a
                        href={book.referenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100"
                      >
                        {book.referenceLabel ?? 'Official Reference'}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </section>

                {/* Indexed Rules Content inside the PDF */}
                <section className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                      Indexed Rules Content ({bookEntries.length}{' '}
                      {bookEntries.length === 1 ? 'Entry' : 'Entries'})
                    </h4>

                    {bookEntries.length > 0 && (
                      <div className="relative w-full sm:w-64">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="search"
                          aria-label="Search inside this PDF document"
                          value={docSearch}
                          onChange={(e) => setDocSearch(e.target.value)}
                          placeholder="Search inside document..."
                          className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                        />
                      </div>
                    )}
                  </div>

                  {availableCategories.length > 1 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setDocCategory('all')}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                          docCategory === 'all'
                            ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        All Sections ({bookEntries.length})
                      </button>
                      {availableCategories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setDocCategory(cat)}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                            docCategory === cat
                              ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                              : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  )}

                  {bookEntries.length === 0 ? (
                    <div className="p-5 rounded-xl bg-slate-50 dark:bg-[#1A1820] border border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      This official sourcebook is included in your {SYSTEM_LABELS[book.system]} library with a downloadable cover &amp; reference PDF sheet. Click <strong>Download PDF</strong> to save its reference PDF, open the official publisher link above, or click <strong>Upload My PDF</strong> to attach your own retail PDF copy for full inline reading.
                    </div>
                  ) : groupedEntries.length === 0 ? (
                    <p className="text-sm text-slate-500 dark:text-slate-400 py-4 text-center">
                      No entries match &ldquo;{docSearch}&rdquo; inside this sourcebook.
                    </p>
                  ) : (
                    <div className="space-y-6">
                      {groupedEntries.map((group) => (
                        <div key={group.category} className="space-y-3">
                          <div className="flex items-center justify-between px-3 py-1.5 rounded-md bg-slate-100 dark:bg-slate-800 border-l-4 border-rose-700">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                              {group.category}
                            </span>
                            <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                              {group.items.length}
                            </span>
                          </div>

                          <div className="divide-y divide-slate-100 dark:divide-slate-800">
                            {group.items.map((entry) => (
                              <div key={entry.id} className="py-3 space-y-1.5">
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <h5 className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                                    {entry.title}
                                  </h5>
                                  {entry.levelOrCr && (
                                    <span className="font-mono-tabular text-[11px] text-rose-700 dark:text-rose-400 font-medium">
                                      {entry.levelOrCr}
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                  {entry.summary}
                                </p>
                                {entry.mechanics.length > 0 && (
                                  <ul className="space-y-0.5 pl-3 text-xs text-slate-600 dark:text-slate-400">
                                    {entry.mechanics.slice(0, 6).map((m, idx) => (
                                      <li key={idx}>• {m}</li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 bg-slate-200 dark:bg-slate-950 relative flex flex-col">
            <object
              key={inlinePdfHref}
              data={inlinePdfHref}
              type="application/pdf"
              aria-label={`${book.title} Native PDF Embed`}
              className="w-full flex-1"
            >
              <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
                <FileText className="w-10 h-10 text-rose-600 dark:text-rose-400" />
                <div className="space-y-1 max-w-md">
                  <p className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                    Your browser doesn&apos;t display inline PDF plugins inside this frame.
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Open the PDF directly in a new tab, download the .PDF file to your device, or switch to PDF Page Preview to read every rule inline.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <a
                    href={downloadHref}
                    download
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-rose-700 text-white text-xs font-medium"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PDF
                  </a>
                  <button
                    type="button"
                    onClick={() => setReaderTab('document')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs font-medium"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Switch to Page Preview
                  </button>
                </div>
              </div>
            </object>
          </div>
        )}
      </div>
    </div>
  );
};
