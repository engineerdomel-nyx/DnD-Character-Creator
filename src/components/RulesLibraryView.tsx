import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Columns2,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Library,
  Link2,
  Plus,
  Search,
  Swords,
  X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  SYSTEM_LABELS,
  SYSTEM_SHORT_LABELS,
} from '../engine/rulesMath';
import { authFetch } from '../utils/authFetch';
import {
  COMPENDIUM_ENTRIES,
  EDITION_COMPARISONS,
  OFFICIAL_RULEBOOKS,
  type RulebookCategory,
  type RulebookMetadata,
} from '../data/compendiumData';
import type {
  CompendiumCategory,
  CompendiumEntry,
  EditionComparisonItem,
  GameSystem,
  SpellEntry,
} from '../types/ttrpg';
import {
  GildedCorners,
  MYTHOS_REALM_ART,
  RealmBannerBackdrop,
} from './OrnateFrameAccents';
import {
  SourcebookPdfModal,
  type UploadedPdfInfo,
} from './SourcebookPdfModal';

interface RulesLibraryViewProps {
  requestedViewMode?: 'entries' | 'compare' | 'books';
  requestedViewNonce?: number;
  onAddSpellToActiveCharacter: (spell: Omit<SpellEntry, 'id'>) => void;
  onSpawnMonsterOnMap: (
    monster: NonNullable<CompendiumEntry['monsterTemplate']>,
    system: GameSystem
  ) => void;
}

const CATEGORIES: ('all' | CompendiumCategory)[] = [
  'all',
  'Spells',
  'Classes',
  'Species & Ancestries',
  'Backgrounds',
  'Feats & Masteries',
  'Equipment',
  'Monsters',
  'Conditions',
  'Core Rules',
];

const BOOK_TYPES: ('all' | RulebookCategory)[] = [
  'all',
  'Core Rulebook',
  'Rules Expansion',
  'Setting & Lore',
  'Bestiary & Monsters',
  'Adventure & Anthology',
];

const EDITION_ORDER: GameSystem[] = ['5e-2014', '5e-2024', 'pf1e', 'pf2e'];
const CUSTOM_PDF_STORAGE_KEY = 'tome-custom-book-pdfs';
const ENTRIES_PAGE_SIZE = 60;

function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function queryLocalRulesArchive(filters: {
  system: 'all' | GameSystem;
  category: 'all' | CompendiumCategory;
  book: string;
  bookType: 'all' | RulebookCategory;
  query: string;
}) {
  const q = filters.query.trim().toLowerCase();
  const entries = COMPENDIUM_ENTRIES.filter((entry) => {
    if (filters.system !== 'all' && entry.system !== filters.system) return false;
    if (filters.category !== 'all' && entry.category !== filters.category) return false;
    if (filters.book !== 'all' && entry.bookId !== filters.book) return false;
    if (q) {
      const hay = [
        entry.title,
        entry.summary,
        entry.sourceBook,
        ...entry.mechanics,
        ...entry.tags,
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const allSystemBooks = OFFICIAL_RULEBOOKS.filter(
    (b) => filters.system === 'all' || b.system === filters.system
  );

  const books = allSystemBooks.filter((b) => {
    if (filters.bookType !== 'all' && b.bookType !== filters.bookType) return false;
    if (q) {
      const hay = [
        b.title,
        b.shortCode,
        b.bookType,
        b.scopeSummary,
        ...b.highlights,
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return {
    entries,
    books,
    allSystemBooks,
    totalBooksCount: OFFICIAL_RULEBOOKS.length,
    comparisons: EDITION_COMPARISONS,
  };
}

function loadCustomBookPdfs(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(CUSTOM_PDF_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const clean: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === 'string' && isSafeHttpUrl(v)) {
        clean[k] = v.trim();
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export const RulesLibraryView: React.FC<RulesLibraryViewProps> = ({
  requestedViewMode,
  requestedViewNonce,
  onAddSpellToActiveCharacter,
  onSpawnMonsterOnMap,
}) => {
  const [systemFilter, setSystemFilter] = useState<'all' | GameSystem>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CompendiumCategory>('all');
  const [bookFilter, setBookFilter] = useState<string>('all');
  const [bookTypeFilter, setBookTypeFilter] = useState<'all' | RulebookCategory>('all');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'entries' | 'compare' | 'books'>(
    requestedViewMode ?? 'entries'
  );

  useEffect(() => {
    if (requestedViewMode) {
      setViewMode(requestedViewMode);
    }
  }, [requestedViewMode, requestedViewNonce]);
  const [entries, setEntries] = useState<CompendiumEntry[]>([]);
  const [books, setBooks] = useState<RulebookMetadata[]>([]);
  const [allSystemBooks, setAllSystemBooks] = useState<RulebookMetadata[]>([]);
  const [totalBooksCount, setTotalBooksCount] = useState<number>(0);
  const [comparisons, setComparisons] = useState<EditionComparisonItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [visibleLimit, setVisibleLimit] = useState<number>(ENTRIES_PAGE_SIZE);
  const [customPdfs, setCustomPdfs] = useState<Record<string, string>>(() =>
    loadCustomBookPdfs()
  );
  const [editingPdfBookId, setEditingPdfBookId] = useState<string | null>(null);
  const [pdfDraftUrl, setPdfDraftUrl] = useState<string>('');
  const [pdfError, setPdfError] = useState<string>('');
  const { user, isSignedIn } = useAuth();
  const [activePdfBook, setActivePdfBook] = useState<RulebookMetadata | null>(null);
  const [uploadedPdfs, setUploadedPdfs] = useState<Record<string, UploadedPdfInfo>>({});

  useEffect(() => {
    if (!isSignedIn || !user) {
      setUploadedPdfs({});
      return;
    }
    let active = true;
    authFetch('/api/sourcebooks/pdfs')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.uploaded && typeof data.uploaded === 'object') {
          setUploadedPdfs(data.uploaded);
        }
      })
      .catch(() => {
        // Non-blocking optional uploaded manifest fetch
      });
    return () => {
      active = false;
    };
  }, [isSignedIn, user?.uid]);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function fetchRules() {
      const applyLocalFallback = () => {
        const localData = queryLocalRulesArchive({
          system: systemFilter,
          category: categoryFilter,
          book: bookFilter,
          bookType: bookTypeFilter,
          query,
        });
        if (active) {
          setEntries(localData.entries);
          setBooks(localData.books);
          setAllSystemBooks(localData.allSystemBooks);
          setTotalBooksCount(localData.totalBooksCount);
          setComparisons(localData.comparisons);
        }
      };

      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        applyLocalFallback();
        if (active) setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const params = new URLSearchParams({
          system: systemFilter,
          category: categoryFilter,
          book: bookFilter,
          bookType: bookTypeFilter,
          q: query,
        });
        const res = await fetch(`/api/rules?${params.toString()}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('Failed to query rules library');
        const data = await res.json();
        if (active) {
          setEntries(data.entries ?? []);
          setBooks(data.books ?? []);
          setAllSystemBooks(data.allSystemBooks ?? data.books ?? []);
          setTotalBooksCount(data.totalBooksCount ?? (data.books?.length ?? 0));
          setComparisons(data.comparisons ?? []);
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          applyLocalFallback();
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    const delayMs = query.trim().length > 0 ? 150 : 0;
    const timer = window.setTimeout(() => {
      fetchRules();
    }, delayMs);
    setVisibleLimit(ENTRIES_PAGE_SIZE);
    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [systemFilter, categoryFilter, bookFilter, bookTypeFilter, query]);

  const activeBookMeta = useMemo(
    () => allSystemBooks.find((b) => b.id === bookFilter),
    [allSystemBooks, bookFilter]
  );

  const groupedBooksByEdition = useMemo(() => {
    const editions =
      systemFilter === 'all' ? EDITION_ORDER : [systemFilter];
    return editions
      .map((sys) => ({
        system: sys,
        items: books.filter((b) => b.system === sys),
      }))
      .filter((group) => group.items.length > 0);
  }, [books, systemFilter]);

  const visibleEntries = useMemo(
    () => entries.slice(0, visibleLimit),
    [entries, visibleLimit]
  );

  function notifyAction(msg: string) {
    setFeedbackMsg(msg);
    window.setTimeout(() => setFeedbackMsg(''), 3000);
  }

  function handleChangeSystem(nextSystem: 'all' | GameSystem) {
    setSystemFilter(nextSystem);
    setBookFilter('all');
  }

  async function handleDownloadSourcebookPdf(book: RulebookMetadata) {
    try {
      const res = await authFetch(
        `/api/sourcebooks/${encodeURIComponent(book.id)}/pdf?download=1`
      );
      if (!res.ok) {
        notifyAction(`Unable to download PDF for ${book.shortCode}.`);
        return;
      }
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download =
        uploadedPdfs[book.id]?.fileName ||
        `${book.shortCode}-${book.title}-Reference.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch {
      notifyAction(`Unable to download PDF for ${book.shortCode}.`);
    }
  }

  function persistCustomPdfs(next: Record<string, string>) {
    setCustomPdfs(next);
    try {
      window.localStorage.setItem(CUSTOM_PDF_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }
  }

  function handleSaveCustomPdf(book: RulebookMetadata) {
    const trimmed = pdfDraftUrl.trim();
    if (!trimmed) {
      const next = { ...customPdfs };
      delete next[book.id];
      persistCustomPdfs(next);
      setEditingPdfBookId(null);
      setPdfError('');
      notifyAction(`Restored official PDF link for ${book.shortCode}.`);
      return;
    }
    if (!isSafeHttpUrl(trimmed)) {
      setPdfError('Enter a valid https:// or http:// PDF URL.');
      return;
    }
    persistCustomPdfs({ ...customPdfs, [book.id]: trimmed });
    setEditingPdfBookId(null);
    setPdfError('');
    notifyAction(`Saved custom PDF link for ${book.title}.`);
  }

  return (
    <div className="space-y-6">
      {/* Header & Search */}
      <section className="mf-card rounded-xl overflow-hidden">
        <div className="relative p-4 sm:p-5 border-b border-[#935BD4]/30 overflow-hidden">
          <RealmBannerBackdrop
            imageSrc={MYTHOS_REALM_ART.arcaneArchive}
            tone="violet"
            variant="header"
            objectPosition="object-right"
          />
          <GildedCorners tone="violet" size="sm" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#CEAEF5] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                ◆ Searchable Multi-Edition Cloud Archive
              </p>
              <h1 className="font-display text-xl sm:text-2xl font-bold mf-title-gold mt-0.5">
                Official Rules Compendium
              </h1>
              <p className="text-sm text-[#E5DAC6] mt-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                Query Core Rulebooks and complementary expansions across D&amp;D 5e (2014), D&amp;D 5.5 (2024), Pathfinder 1e, and Pathfinder 2e Remaster.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Rules Compendium Views"
              className="w-full md:w-auto flex flex-nowrap items-center gap-1 p-1 rounded-lg bg-[#16131D]/90 overflow-x-auto no-scrollbar shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'entries'}
                onClick={() => setViewMode('entries')}
                className={`min-h-[42px] sm:min-h-[38px] flex-1 md:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'entries'
                    ? 'text-[#FCE9BE]'
                    : 'text-[#B5A996] hover:text-[#F1E8D8]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                Rules Search
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'compare'}
                onClick={() => setViewMode('compare')}
                className={`min-h-[42px] sm:min-h-[38px] flex-1 md:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'compare'
                    ? 'text-[#FCE9BE]'
                    : 'text-[#B5A996] hover:text-[#F1E8D8]'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5 shrink-0" />
                Compare Editions
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'books'}
                onClick={() => setViewMode('books')}
                className={`min-h-[42px] sm:min-h-[38px] flex-1 md:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'books'
                    ? 'text-[#FCE9BE]'
                    : 'text-[#B5A996] hover:text-[#F1E8D8]'
                }`}
              >
                <Library className="w-3.5 h-3.5 shrink-0" />
                Sourcebooks ({totalBooksCount || books.length})
              </button>
            </div>
          </div>
        </div>

        {/* Search & System Filters (Entries & Books Modes) */}
        {(viewMode === 'entries' || viewMode === 'books') && (
          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex flex-col lg:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  aria-label={
                    viewMode === 'books'
                      ? 'Search official sourcebooks and supplements'
                      : 'Search official rules'
                  }
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    viewMode === 'books'
                      ? "Search sourcebooks (e.g., Xanathar, Tasha, Advanced Player's Guide, Secrets of Magic, Rage of Elements)..."
                      : 'Search spells, classes, subclasses, feats, masteries, monsters...'
                  }
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="w-full lg:w-auto flex flex-nowrap sm:flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-x-auto no-scrollbar shrink-0">
                {(['all', '5e-2014', '5e-2024', 'pf1e', 'pf2e'] as const).map(
                  (sys) => (
                    <button
                      key={sys}
                      type="button"
                      onClick={() => handleChangeSystem(sys)}
                      className={`min-h-[40px] sm:min-h-[34px] px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        systemFilter === sys
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {sys === 'all' ? 'All Systems' : SYSTEM_SHORT_LABELS[sys]}
                    </button>
                  )
                )}
              </div>
            </div>

            {viewMode === 'entries' && (
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`min-h-[38px] sm:min-h-[30px] px-3 py-1 rounded-md text-xs font-medium border whitespace-nowrap shrink-0 ${
                        categoryFilter === cat
                          ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {cat === 'all' ? 'All Categories' : cat}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto shrink-0">
                  <label
                    htmlFor="compendium-sourcebook-select"
                    className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap"
                  >
                    Sourcebook:
                  </label>
                  <select
                    id="compendium-sourcebook-select"
                    aria-label="Filter by Sourcebook"
                    value={bookFilter}
                    onChange={(e) => setBookFilter(e.target.value)}
                    className="flex-1 md:flex-initial md:max-w-[280px] min-h-[42px] sm:min-h-[34px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200"
                  >
                    <option value="all">
                      All Sourcebooks ({allSystemBooks.length})
                    </option>
                    {allSystemBooks.map((book) => (
                      <option key={book.id} value={book.id}>
                        [{book.shortCode}] {book.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {viewMode === 'books' && (
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5">
                <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
                  {BOOK_TYPES.map((bt) => (
                    <button
                      key={bt}
                      type="button"
                      onClick={() => setBookTypeFilter(bt)}
                      className={`min-h-[38px] sm:min-h-[30px] px-3 py-1 rounded-md text-xs font-medium border whitespace-nowrap shrink-0 ${
                        bookTypeFilter === bt
                          ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {bt === 'all' ? 'All Book Types' : bt}
                    </button>
                  ))}
                </div>
                <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  Showing {books.length} of {totalBooksCount || books.length} books
                </span>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Active Sourcebook Filter Banner in Entries View */}
      {viewMode === 'entries' && activeBookMeta && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900 text-xs">
          <div className="space-y-0.5 min-w-0 flex-1">
            <div className="font-semibold text-slate-900 dark:text-slate-100">
              Filtering by [{activeBookMeta.shortCode}] {activeBookMeta.title}
            </div>
            <div className="text-slate-600 dark:text-slate-400">
              {activeBookMeta.scopeSummary}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActivePdfBook(activeBookMeta)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-rose-700 hover:bg-rose-800 text-white font-medium whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              Read PDF Document
            </button>
            <button
              type="button"
              onClick={() => void handleDownloadSourcebookPdf(activeBookMeta)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </button>
            <a
              href={customPdfs[activeBookMeta.id] || activeBookMeta.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              {customPdfs[activeBookMeta.id] ? 'Custom URL' : activeBookMeta.pdfLabel}
              <ExternalLink className="w-3 h-3" />
            </a>
            {activeBookMeta.referenceUrl && (
              <a
                href={activeBookMeta.referenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                {activeBookMeta.referenceLabel ?? 'Official Reference'}
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setBookFilter('all')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <X className="w-3.5 h-3.5" />
              Clear book filter
            </button>
          </div>
        </div>
      )}

      {feedbackMsg && (
        <div
          role="status"
          className="px-4 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-sm font-medium text-emerald-900 dark:text-emerald-200"
        >
          {feedbackMsg}
        </div>
      )}

      {/* Mode 1: Compendium Entries */}
      {viewMode === 'entries' && (
        <>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-44 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-pulse"
                />
              ))}
            </div>
          ) : entries.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
              <p className="text-base font-medium text-slate-800 dark:text-slate-200">
                {activeBookMeta
                  ? `No indexed entries match current filters in ${activeBookMeta.title}.`
                  : `No official entries match "${query}"`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSystemFilter('all');
                  setCategoryFilter('all');
                  setBookFilter('all');
                }}
                className="text-sm font-medium text-rose-700 dark:text-rose-400 hover:underline"
              >
                Reset search &amp; filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono-tabular">
                  Showing {visibleEntries.length.toLocaleString()} of{' '}
                  {entries.length.toLocaleString()} indexed rules entries
                </span>
                {entries.length > visibleLimit && (
                  <span>Use search or category filters to narrow further</span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {visibleEntries.map((entry) => (
                  <article
                    key={entry.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-rose-700 dark:text-rose-400">
                          {SYSTEM_SHORT_LABELS[entry.system]}
                        </span>{' '}
                        · {entry.category} · {entry.sourceBook}
                      </div>
                      <div>
                        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                          {entry.title}
                        </h2>
                        {entry.levelOrCr && (
                          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                            {entry.levelOrCr}
                          </p>
                        )}
                      </div>
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {entry.summary}
                      </p>
                      <ul className="space-y-1 pt-1 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                        {entry.mechanics.map((m, idx) => (
                          <li key={idx}>• {m}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-xs text-slate-400 truncate">
                        {entry.tags.join(' · ')}
                      </span>

                      {entry.spellTemplate && (
                        <button
                          type="button"
                          onClick={() => {
                            onAddSpellToActiveCharacter(entry.spellTemplate!);
                            notifyAction(
                              `Added ${entry.title} to your active character's spellbook.`
                            );
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-rose-700 text-xs font-medium hover:bg-rose-800 whitespace-nowrap shrink-0"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add to Character
                        </button>
                      )}

                      {entry.monsterTemplate && (
                        <button
                          type="button"
                          onClick={() => {
                            onSpawnMonsterOnMap(entry.monsterTemplate!, entry.system);
                            notifyAction(
                              `Spawned ${entry.monsterTemplate!.name} onto the Combat Table.`
                            );
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-rose-700 text-xs font-medium hover:bg-rose-800 whitespace-nowrap shrink-0"
                        >
                          <Swords className="w-3.5 h-3.5" />
                          Spawn on Map
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              {entries.length > visibleLimit && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((prev) => prev + ENTRIES_PAGE_SIZE)}
                    className="min-h-[42px] px-5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Load {Math.min(ENTRIES_PAGE_SIZE, entries.length - visibleLimit)} More Entries ({entries.length - visibleLimit} remaining)
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Mode 2: Side-by-Side Edition Comparison */}
      {viewMode === 'compare' && (
        <div className="space-y-5">
          {comparisons.map((cmp) => (
            <section
              key={cmp.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
            >
              <div>
                <span className="text-xs font-medium text-rose-700 dark:text-rose-400">
                  {cmp.category} Comparison
                </span>
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {cmp.topic}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800">
                {(['5e-2014', '5e-2024', 'pf1e', 'pf2e'] as GameSystem[]).map(
                  (sys, idx) => {
                    const ed = cmp.editions[sys];
                    return (
                      <div
                        key={sys}
                        className={idx > 0 ? 'pt-3 md:pt-0 md:pl-4' : ''}
                      >
                        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {SYSTEM_LABELS[sys]}
                        </div>
                        <div className="font-semibold text-sm text-slate-900 dark:text-slate-100 mt-1">
                          {ed.title}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                          {ed.ruleSummary}
                        </p>
                        <div className="mt-2.5 text-xs font-mono-tabular text-rose-700 dark:text-rose-400">
                          {ed.keyFormula}
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Mode 3: Official Core & Complementary Sourcebooks Index */}
      {viewMode === 'books' && (
        <div className="space-y-8">
          {groupedBooksByEdition.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
              <p className="text-base font-medium text-slate-800 dark:text-slate-200">
                No sourcebooks match your current search or filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSystemFilter('all');
                  setBookTypeFilter('all');
                }}
                className="text-sm font-medium text-rose-700 dark:text-rose-400 hover:underline"
              >
                Reset sourcebook filters
              </button>
            </div>
          ) : (
            groupedBooksByEdition.map((group) => (
              <section key={group.system} className="space-y-3">
                <div className="flex items-baseline justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                  <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                    {SYSTEM_LABELS[group.system]}
                  </h2>
                  <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                    {group.items.length}{' '}
                    {group.items.length === 1 ? 'Book' : 'Core & Complementary Books'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {group.items.map((book) => {
                    const customPdf = customPdfs[book.id];
                    const effectivePdfUrl = customPdf || book.pdfUrl;
                    const isEditingPdf = editingPdfBookId === book.id;
                    return (
                      <article
                        key={book.id}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-2">
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            <span className="font-mono-tabular font-semibold text-slate-700 dark:text-slate-200">
                              {book.shortCode}
                            </span>{' '}
                            ·{' '}
                            <span
                              className={
                                book.bookType === 'Core Rulebook'
                                  ? 'font-medium text-rose-700 dark:text-rose-400'
                                  : 'font-medium text-sky-700 dark:text-sky-400'
                              }
                            >
                              {book.bookType}
                            </span>{' '}
                            · {book.editionYear} · {book.license}
                          </div>

                          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                            {book.title}
                          </h3>

                          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            {book.scopeSummary}
                          </p>

                          <div className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                            {book.highlights.join(' · ')}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setActivePdfBook(book)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-900 dark:bg-rose-700 text-white font-medium hover:bg-rose-800 whitespace-nowrap"
                            >
                              {uploadedPdfs[book.id] ? (
                                <FileCheck2 className="w-3.5 h-3.5 shrink-0 text-emerald-300" />
                              ) : (
                                <FileText className="w-3.5 h-3.5 shrink-0" />
                              )}
                              {uploadedPdfs[book.id] ? 'Read Uploaded PDF' : 'Read PDF'}
                            </button>

                            <button
                              type="button"
                              onClick={() => void handleDownloadSourcebookPdf(book)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                            >
                              <Download className="w-3.5 h-3.5 shrink-0" />
                              Download PDF
                            </button>

                            <a
                              href={effectivePdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300 font-medium hover:bg-rose-100 dark:hover:bg-rose-900/50 whitespace-nowrap"
                            >
                              {customPdf ? 'Custom PDF' : book.pdfLabel}
                              <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>

                            {book.referenceUrl && (
                              <a
                                href={book.referenceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                              >
                                {book.referenceLabel ?? 'Official Rules'}
                                <ExternalLink className="w-3 h-3 shrink-0" />
                              </a>
                            )}

                            <button
                              type="button"
                              onClick={() => {
                                if (isEditingPdf) {
                                  setEditingPdfBookId(null);
                                  setPdfError('');
                                } else {
                                  setEditingPdfBookId(book.id);
                                  setPdfDraftUrl(customPdf ?? '');
                                  setPdfError('');
                                }
                              }}
                              className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                            >
                              <Link2 className="w-3.5 h-3.5 shrink-0" />
                              {customPdf ? 'Edit PDF URL' : 'Attach PDF'}
                            </button>
                          </div>

                          {isEditingPdf && (
                            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                              <div className="flex flex-col sm:flex-row gap-2">
                                <input
                                  type="url"
                                  aria-label={`Custom PDF URL for ${book.title}`}
                                  value={pdfDraftUrl}
                                  onChange={(e) => {
                                    setPdfDraftUrl(e.target.value);
                                    setPdfError('');
                                  }}
                                  placeholder="https://example.com/my-rulebook.pdf (leave blank to reset)"
                                  className="flex-1 px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleSaveCustomPdf(book)}
                                  className="px-3 py-1.5 rounded bg-slate-900 dark:bg-rose-700 text-white font-medium whitespace-nowrap"
                                >
                                  Save URL
                                </button>
                              </div>
                              {pdfError && (
                                <p className="text-[11px] text-rose-600 dark:text-rose-400">
                                  {pdfError}
                                </p>
                              )}
                            </div>
                          )}

                          <div className="flex items-center justify-between gap-3 pt-1">
                            <span className="font-mono-tabular text-slate-500 dark:text-slate-400">
                              {book.entryCount > 0
                                ? `${book.entryCount} indexed ${book.entryCount === 1 ? 'entry' : 'entries'}`
                                : 'Available as Builder Source'}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setQuery('');
                                setCategoryFilter('all');
                                setSystemFilter(book.system);
                                setBookFilter(book.entryCount > 0 ? book.id : 'all');
                                setViewMode('entries');
                              }}
                              className="font-medium text-rose-700 dark:text-rose-400 hover:underline whitespace-nowrap"
                            >
                              {book.entryCount > 0
                                ? `Browse ${book.shortCode} Entries`
                                : `Browse ${SYSTEM_SHORT_LABELS[book.system]} Entries`}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>
      )}

      {activePdfBook && (
        <SourcebookPdfModal
          book={activePdfBook}
          uploadedPdf={uploadedPdfs[activePdfBook.id]}
          customExternalUrl={customPdfs[activePdfBook.id]}
          onClose={() => setActivePdfBook(null)}
          onUploadedPdfChange={(bookId, info) => {
            setUploadedPdfs((prev) => {
              const next = { ...prev };
              if (info) next[bookId] = info;
              else delete next[bookId];
              return next;
            });
          }}
        />
      )}
    </div>
  );
};
