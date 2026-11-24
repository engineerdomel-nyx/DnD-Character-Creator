import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  MapPin,
  Plus,
  Search,
  Swords,
  X,
} from 'lucide-react';
import { MONSTER_CODEX } from '../data/monsterCodexData';
import {
  getCodexBooksForSystem,
  getCreatureTypes,
  searchMonsterCodex,
  toStagedMonster,
} from '../engine/monsterCodex';
import { SYSTEM_LABELS, SYSTEM_SHORT_LABELS } from '../engine/rulesMath';
import type {
  CreatureType,
  GameSystem,
  MonsterCodexEntry,
  StagedMonsterEntry,
} from '../types/ttrpg';

interface MonsterCodexSearchPanelProps {
  defaultSystem: GameSystem;
  campaignName?: string;
  onDeckMonsters: StagedMonsterEntry[];
  onStageMonster: (monster: StagedMonsterEntry) => void;
  onPlaceMonsterNow?: (monster: StagedMonsterEntry) => void;
  mode?: 'embedded' | 'modal';
  onClose?: () => void;
}

const EDITION_OPTIONS: { value: GameSystem | 'all'; label: string }[] = [
  { value: 'all', label: 'All Editions (4)' },
  { value: '5e-2024', label: SYSTEM_LABELS['5e-2024'] },
  { value: '5e-2014', label: SYSTEM_LABELS['5e-2014'] },
  { value: 'pf2e', label: SYSTEM_LABELS.pf2e },
  { value: 'pf1e', label: SYSTEM_LABELS.pf1e },
];

export const MonsterCodexSearchPanel: React.FC<MonsterCodexSearchPanelProps> = ({
  defaultSystem,
  campaignName,
  onDeckMonsters,
  onStageMonster,
  onPlaceMonsterNow,
  mode = 'embedded',
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const [systemFilter, setSystemFilter] = useState<GameSystem | 'all'>(
    defaultSystem
  );
  const [sourceBookFilter, setSourceBookFilter] = useState<string>('all');
  const [creatureTypeFilter, setCreatureTypeFilter] = useState<
    CreatureType | 'all'
  >('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [recentAction, setRecentAction] = useState<string>('');

  useEffect(() => {
    setSystemFilter(defaultSystem);
    setSourceBookFilter('all');
  }, [defaultSystem]);

  const availableBooks = useMemo(
    () => getCodexBooksForSystem(MONSTER_CODEX, systemFilter),
    [systemFilter]
  );

  const creatureTypes = useMemo(() => getCreatureTypes(MONSTER_CODEX), []);

  useEffect(() => {
    if (
      sourceBookFilter !== 'all' &&
      !availableBooks.includes(sourceBookFilter)
    ) {
      setSourceBookFilter('all');
    }
  }, [availableBooks, sourceBookFilter]);

  const results = useMemo(
    () =>
      searchMonsterCodex(MONSTER_CODEX, {
        query,
        system: systemFilter,
        sourceBook: sourceBookFilter,
        creatureType: creatureTypeFilter,
      }),
    [query, systemFilter, sourceBookFilter, creatureTypeFilter]
  );

  const stagedQtyById = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of onDeckMonsters) {
      map.set(item.monsterId, item.quantity);
    }
    return map;
  }, [onDeckMonsters]);

  function flashFeedback(msg: string) {
    setRecentAction(msg);
    window.setTimeout(() => {
      setRecentAction((curr) => (curr === msg ? '' : curr));
    }, 2800);
  }

  function handleStage(entry: MonsterCodexEntry) {
    const staged = toStagedMonster(entry, 1);
    onStageMonster(staged);
    flashFeedback(`Added ${entry.name} to On Deck`);
  }

  function handlePlace(entry: MonsterCodexEntry) {
    if (!onPlaceMonsterNow) return;
    const staged = toStagedMonster(entry, 1);
    onPlaceMonsterNow(staged);
    flashFeedback(`Placed ${entry.name} onto battlemap`);
  }

  const panelBody = (
    <div className="flex flex-col h-full min-h-0">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="min-w-0">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            DM Bestiary Search · {MONSTER_CODEX.length} creatures across{' '}
            {getCodexBooksForSystem(MONSTER_CODEX, 'all').length} codex books
          </div>
          <h3 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 mt-0.5 truncate">
            Monster Codex{campaignName ? ` · ${campaignName}` : ''}
          </h3>
        </div>
        {mode === 'modal' && onClose && (
          <button
            type="button"
            aria-label="Close Monster Codex"
            onClick={onClose}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Search & Multi-Edition Codex Filters */}
      <div className="py-3 space-y-2.5 border-b border-slate-200 dark:border-slate-800">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            aria-label="Search Monster Codex"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search creatures by name, CR/level, type, codex book, or ability..."
            className="w-full min-h-[42px] sm:min-h-[38px] pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <label className="block">
            <span className="sr-only">Filter by Edition</span>
            <select
              aria-label="Codex Edition"
              value={systemFilter}
              onChange={(e) =>
                setSystemFilter(e.target.value as GameSystem | 'all')
              }
              className="w-full min-h-[40px] sm:min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200"
            >
              {EDITION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="sr-only">Filter by Monster Codex Book</span>
            <select
              aria-label="Monster Codex Book"
              value={sourceBookFilter}
              onChange={(e) => setSourceBookFilter(e.target.value)}
              className="w-full min-h-[40px] sm:min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200"
            >
              <option value="all">
                All Codex Books ({availableBooks.length})
              </option>
              {availableBooks.map((book) => (
                <option key={book} value={book}>
                  {book}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="sr-only">Filter by Creature Type</span>
            <select
              aria-label="Creature Type"
              value={creatureTypeFilter}
              onChange={(e) =>
                setCreatureTypeFilter(e.target.value as CreatureType | 'all')
              }
              className="w-full min-h-[40px] sm:min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200"
            >
              <option value="all">All Creature Types</option>
              {creatureTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-mono-tabular">
            Showing {results.length} matching{' '}
            {results.length === 1 ? 'creature' : 'creatures'}
          </span>
          {recentAction && (
            <span
              role="status"
              className="font-medium text-emerald-700 dark:text-emerald-400"
            >
              {recentAction}
            </span>
          )}
        </div>
      </div>

      {/* Results List */}
      <div
        className={`flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 ${
          mode === 'embedded' ? 'max-h-[400px]' : 'max-h-[58vh]'
        }`}
      >
        {results.length === 0 ? (
          <div className="py-10 px-4 text-center space-y-2">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              No creatures matched your codex search.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSystemFilter('all');
                setSourceBookFilter('all');
                setCreatureTypeFilter('all');
              }}
              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Show All Editions &amp; Codex Books
            </button>
          </div>
        ) : (
          results.map((entry) => {
            const onDeckQty = stagedQtyById.get(entry.id) ?? 0;
            const isExpanded = expandedId === entry.id;
            return (
              <div key={entry.id} className="py-3 px-1 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: entry.color }}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId((curr) =>
                            curr === entry.id ? null : entry.id
                          )
                        }
                        aria-expanded={isExpanded}
                        className="font-semibold text-sm text-slate-900 dark:text-slate-100 hover:text-rose-700 dark:hover:text-rose-400 text-left truncate inline-flex items-center gap-1"
                      >
                        <span className="truncate">{entry.name}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        )}
                      </button>
                      {onDeckQty > 0 && (
                        <span className="text-xs font-mono-tabular font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                          · {onDeckQty} on deck
                        </span>
                      )}
                    </div>

                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                      <span className="font-mono-tabular font-semibold text-slate-700 dark:text-slate-300">
                        {entry.crOrLevel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {entry.size} {entry.creatureType}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">
                        AC {entry.ac} / HP {entry.hpMax} / Init{' '}
                        {entry.initMod >= 0 ? `+${entry.initMod}` : entry.initMod}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {SYSTEM_SHORT_LABELS[entry.system]} · {entry.sourceBook}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleStage(entry)}
                      aria-label={`Add ${entry.name} to On Deck`}
                      className="min-h-[40px] sm:min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      On Deck
                    </button>

                    {onPlaceMonsterNow && (
                      <button
                        type="button"
                        onClick={() => handlePlace(entry)}
                        aria-label={`Place ${entry.name} on Map`}
                        className="min-h-[40px] sm:min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold whitespace-nowrap transition-colors"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        Place Now
                      </button>
                    )}
                  </div>
                </div>

                {isExpanded && (
                  <div className="pl-4.5 text-xs text-slate-600 dark:text-slate-300 space-y-1">
                    <p>{entry.summary}</p>
                    <p className="font-mono-tabular text-[11px] text-slate-700 dark:text-slate-200">
                      <strong>Actions:</strong> {entry.actionsSummary}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Speed {entry.speed} · Footprint{' '}
                      <span className="font-mono-tabular">
                        {entry.sizeSquares}×{entry.sizeSquares} sq
                      </span>{' '}
                      · Source: <BookOpen className="w-3 h-3 inline -mt-0.5" />{' '}
                      {entry.sourceBook}
                    </p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );

  if (mode === 'modal') {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="DM Monster Codex Search"
        className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        onClick={(e) => {
          if (e.target === e.currentTarget && onClose) onClose();
        }}
      >
        <div className="w-full sm:max-w-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-t-2xl sm:rounded-2xl p-4 sm:p-5 max-h-[90vh] flex flex-col">
          {panelBody}
          <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Swords className="w-3.5 h-3.5 text-rose-700 dark:text-rose-400" />
              Stage enemies On Deck or drop them straight onto the active map.
            </span>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-slate-800 text-xs font-medium whitespace-nowrap"
              >
                Done
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
      {panelBody}
    </div>
  );
};
