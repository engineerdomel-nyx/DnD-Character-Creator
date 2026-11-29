import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowBigUp,
  Bookmark,
  BookOpen,
  LayoutGrid,
  Plus,
  Search,
  Sparkles,
  Swords,
  X,
} from 'lucide-react';
import { CustomCharacterSheetBuilder } from './CustomCharacterSheetBuilder';
import {
  buildDefaultItemProperties,
  getEditionCategorySchema,
  HOMEBREW_EDITION_ORDER,
  summarizeItemProperties,
  toggleMultiselectValue,
} from '../data/homebrewEditionSchemas';
import {
  SYSTEM_LABELS,
  SYSTEM_SHORT_LABELS,
} from '../engine/rulesMath';
import type {
  GameSystem,
  HomebrewCategory,
  HomebrewEntry,
  SpellEntry,
} from '../types/ttrpg';

interface HomebrewStudioViewProps {
  activeSystem: GameSystem;
  authorDefault: string;
  onAddHomebrewSpellToCharacter: (spell: Omit<SpellEntry, 'id'>) => void;
  onAddHomebrewWeaponToCharacter: (entry: HomebrewEntry) => void;
}

const HB_CATEGORIES: HomebrewCategory[] = [
  'Weapon',
  'Armor',
  'Magic Weapon',
  'Magic Armor',
  'Spell',
  'Feat',
  'Class',
  'Subclass',
];

const CATEGORY_DESCRIPTIONS: Record<HomebrewCategory, string> = {
  Weapon:
    'Mundane melee and ranged armaments with edition-specific damage dice, critical ranges, traits, bulk/weight, and weapon masteries.',
  Armor:
    'Light, medium, heavy armor, and shields with base AC, DEX caps, armor check penalties, arcane spell failure, and bulk.',
  'Magic Weapon':
    'Enchanted weapons with enhancement bonuses, fundamental & property runes, caster level, aura, rarity, attunement, and crafting rules.',
  'Magic Armor':
    'Enchanted armor and runic shields with AC bonuses, resilient/potency runes, resistances, and construction requirements.',
  Spell:
    'Custom arcane, divine, occult, or primal spells with casting actions, components, traditions, saves, spell resistance, and heightening/upcasting.',
  Feat:
    'Origin, general, combat, class, skill, and epic boon feats with official edition categories, traits, and prerequisites.',
  Class:
    'Playable base classes with Hit Die, BAB/proficiency chassis, key attributes, saving throws, and weapon mastery progression.',
  Subclass:
    'Archetypes, Bloodlines, Instincts, Doctrines, Sacred Oaths, and Arcane Traditions tied to a parent class.',
};

export const HomebrewStudioView: React.FC<HomebrewStudioViewProps> = ({
  activeSystem,
  authorDefault,
  onAddHomebrewSpellToCharacter,
  onAddHomebrewWeaponToCharacter,
}) => {
  const [studioMode, setStudioMode] = useState<'repository' | 'custom-sheet'>(
    'repository'
  );
  const [items, setItems] = useState<HomebrewEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [systemFilter, setSystemFilter] = useState<GameSystem>(activeSystem);
  const [categoryFilter, setCategoryFilter] =
    useState<HomebrewCategory>('Weapon');
  const [sortBy, setSortBy] = useState<'popular' | 'newest'>('popular');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tome_hb_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Form state with structured sourcebook characteristic values per edition
  const [title, setTitle] = useState('');
  const [system, setSystem] = useState<GameSystem>(activeSystem);
  const [category, setCategory] = useState<HomebrewCategory>('Weapon');
  const [author, setAuthor] = useState(authorDefault || 'Community Creator');
  const [itemProperties, setItemProperties] = useState<Record<string, string>>(
    () => buildDefaultItemProperties(activeSystem, 'Weapon')
  );
  const [summary, setSummary] = useState('');
  const [mechanicsText, setMechanicsText] = useState('');
  const [formError, setFormError] = useState('');

  const activeSchema = useMemo(
    () => getEditionCategorySchema(system, category),
    [system, category]
  );

  const derivedStats = useMemo(
    () => summarizeItemProperties(system, category, itemProperties),
    [system, category, itemProperties]
  );

  function openCreateModal() {
    setSystem(systemFilter);
    setCategory(categoryFilter);
    setItemProperties(buildDefaultItemProperties(systemFilter, categoryFilter));
    setFormError('');
    setShowCreateModal(true);
  }

  function handleFormEditionChange(nextSystem: GameSystem) {
    setSystem(nextSystem);
    setItemProperties(buildDefaultItemProperties(nextSystem, category));
  }

  function handleFormCategoryChange(nextCategory: HomebrewCategory) {
    setCategory(nextCategory);
    setItemProperties(buildDefaultItemProperties(system, nextCategory));
  }

  function handlePropertyChange(fieldId: string, nextValue: string) {
    setItemProperties((prev) => ({
      ...prev,
      [fieldId]: nextValue,
    }));
  }

  async function loadHomebrew(signal?: AbortSignal) {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        system: systemFilter,
        category: categoryFilter,
        q: searchQuery,
        sort: sortBy,
      });
      const res = await fetch(`/api/homebrew?${params.toString()}`, { signal });
      if (!res.ok) throw new Error('Failed to load homebrew');
      const data = await res.json();
      if (!signal?.aborted) {
        setItems(data.items ?? []);
      }
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        console.error(err);
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    if (studioMode !== 'repository') return;
    const controller = new AbortController();
    const delayMs = searchQuery.trim().length > 0 ? 150 : 0;
    const timer = window.setTimeout(() => {
      loadHomebrew(controller.signal);
    }, delayMs);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [systemFilter, categoryFilter, sortBy, searchQuery, studioMode]);

  async function handleUpvote(id: string) {
    try {
      const res = await fetch(`/api/homebrew/${id}/upvote`, { method: 'POST' });
      if (!res.ok) return;
      const data = await res.json();
      setItems((prev) =>
        prev.map((it) => (it.id === id ? data.item : it))
      );
    } catch (err) {
      console.error(err);
    }
  }

  function toggleBookmark(id: string) {
    setBookmarks((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id];
      try {
        localStorage.setItem('tome_hb_bookmarks', JSON.stringify(next));
      } catch {
        // Ignore storage errors in sandboxed/private browsing contexts
      }
      return next;
    });
  }

  async function handleCreateSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) {
      setFormError('Title and summary are required to publish.');
      return;
    }
    setFormError('');
    try {
      const cleanedProps: Record<string, string> = {};
      for (const pair of derivedStats.labeledPairs) {
        cleanedProps[pair.label] = pair.value;
      }

      const res = await fetch('/api/homebrew', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          system,
          category,
          author: author.trim() || 'Community Creator',
          levelOrCr: derivedStats.levelOrCr,
          damageDice: derivedStats.damageDice,
          saveOrAc: derivedStats.saveOrAc,
          itemProperties: cleanedProps,
          summary: summary.trim(),
          mechanicsText: mechanicsText.trim() || summary.trim(),
        }),
      });
      if (!res.ok) {
        const errData = await res.json();
        setFormError(errData.error || 'Failed to publish homebrew.');
        return;
      }
      const data = await res.json();
      if (systemFilter === system && categoryFilter === category) {
        setItems((prev) => [data.item, ...prev]);
      } else {
        setSystemFilter(system);
        setCategoryFilter(category);
      }
      setShowCreateModal(false);
      setTitle('');
      setSummary('');
      setMechanicsText('');
      setFeedback(
        `Published "${data.item.title}" (${SYSTEM_SHORT_LABELS[data.item.system as GameSystem]} ${data.item.category}) to Community Homebrew.`
      );
      window.setTimeout(() => setFeedback(''), 3500);
    } catch (err) {
      console.error(err);
      setFormError('Network error while publishing.');
    }
  }

  if (studioMode === 'custom-sheet') {
    return (
      <CustomCharacterSheetBuilder
        defaultSystem={systemFilter}
        defaultAuthor={authorDefault}
        onBack={() => setStudioMode('repository')}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-rose-700 dark:text-rose-400">
              Community Shared Content Repository
            </p>
            <h1 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
              Homebrew Studio
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Build edition-accurate weapons, armor, magic gear, spells, feats, classes, subclasses, and modular Custom Character Sheets across PF1e, PF2e, 5e, and 5.5e.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="open-custom-character-sheet-btn"
              onClick={() => setStudioMode('custom-sheet')}
              className="min-h-[44px] sm:min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#D4A243]/80 bg-[#0F1A2C] text-[#E5B85B] hover:bg-[#1C2D4A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <LayoutGrid className="w-4 h-4 shrink-0" />
              Custom Character Sheet
            </button>

            <button
              type="button"
              data-testid="open-create-homebrew-btn"
              onClick={openCreateModal}
              className="min-h-[44px] sm:min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4 shrink-0" />
              Create {categoryFilter}
            </button>
          </div>
        </div>

        {/* Filters — Ordered PF1e -> PF2e -> 5e -> 5.5e */}
        <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                aria-label={`Search ${SYSTEM_SHORT_LABELS[systemFilter]} ${categoryFilter} homebrew`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${SYSTEM_SHORT_LABELS[systemFilter]} ${categoryFilter.toLowerCase()} entries or authors...`}
                className="w-full min-h-[42px] sm:min-h-0 pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <div
                role="tablist"
                aria-label="Homebrew Edition"
                className="w-full sm:w-auto flex flex-nowrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-x-auto no-scrollbar"
              >
                {HOMEBREW_EDITION_ORDER.map((sys) => (
                  <button
                    key={sys}
                    type="button"
                    role="tab"
                    aria-selected={systemFilter === sys}
                    onClick={() => setSystemFilter(sys)}
                    className={`min-h-[38px] sm:min-h-[32px] flex-1 sm:flex-initial px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      systemFilter === sys
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {SYSTEM_SHORT_LABELS[sys]}
                  </button>
                ))}
              </div>

              <select
                aria-label="Sort homebrew"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'popular' | 'newest')
                }
                className="min-h-[42px] sm:min-h-[38px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium"
              >
                <option value="popular">Most Upvoted</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <div
              role="tablist"
              aria-label="Homebrew Category"
              className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0"
            >
              {HB_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={categoryFilter === cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`min-h-[38px] sm:min-h-[32px] px-3 py-1 rounded-md text-xs font-medium border whitespace-nowrap shrink-0 transition-colors ${
                    categoryFilter === cat
                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              <strong className="text-slate-800 dark:text-slate-200">
                {SYSTEM_LABELS[systemFilter]} · {categoryFilter}:
              </strong>{' '}
              {CATEGORY_DESCRIPTIONS[categoryFilter]}
            </p>
          </div>
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className="px-4 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-sm font-medium text-emerald-900 dark:text-emerald-200"
        >
          {feedback}
        </div>
      )}

      {/* Homebrew Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-44 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-pulse"
            />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-medium text-slate-800 dark:text-slate-200">
            No {SYSTEM_SHORT_LABELS[systemFilter]} {categoryFilter.toLowerCase()} entries match your search.
          </p>
          <button
            type="button"
            onClick={openCreateModal}
            className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800"
          >
            <Plus className="w-4 h-4" />
            Publish {SYSTEM_SHORT_LABELS[systemFilter]} {categoryFilter}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => {
            const isBookmarked = bookmarks.includes(item.id);
            const propEntries = item.itemProperties
              ? Object.entries(item.itemProperties)
              : [];

            return (
              <article
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="truncate">
                      <strong className="text-rose-700 dark:text-rose-400">
                        {SYSTEM_SHORT_LABELS[item.system]}
                      </strong>{' '}
                      · {item.category} · {item.levelOrCr}
                    </span>
                    <span className="font-mono-tabular shrink-0">{item.createdAt}</span>
                  </div>

                  <div>
                    <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                      {item.title}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      by {item.author}
                      {item.damageDice ? ` · ${item.damageDice}` : ''}
                      {item.saveOrAc ? ` · ${item.saveOrAc}` : ''}
                    </p>
                  </div>

                  {propEntries.length > 0 && (
                    <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                      {propEntries.map(([label, val]) => (
                        <div key={label} className="min-w-0">
                          <dt className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {label}
                          </dt>
                          <dd className="font-medium text-slate-800 dark:text-slate-200 font-mono-tabular break-words">
                            {val}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {item.summary}
                  </p>
                  {item.mechanicsText && item.mechanicsText !== item.summary && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                      {item.mechanicsText}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Upvote ${item.title}`}
                      onClick={() => handleUpvote(item.id)}
                      className="min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <ArrowBigUp className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                      {item.upvotes}
                    </button>
                    <button
                      type="button"
                      aria-label={`Bookmark ${item.title}`}
                      onClick={() => toggleBookmark(item.id)}
                      className={`min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium ${
                        isBookmarked
                          ? 'border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-700'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      {isBookmarked ? 'Saved' : 'Save'}
                    </button>
                  </div>

                  {item.category === 'Spell' && (
                    <button
                      type="button"
                      onClick={() => {
                        onAddHomebrewSpellToCharacter({
                          name: item.title,
                          baseLevel:
                            parseInt(item.levelOrCr.match(/\d+/)?.[0] ?? '1', 10) || 1,
                          school:
                            item.itemProperties?.['School of Magic'] ||
                            item.itemProperties?.['School & Subschool / Descriptors'] ||
                            'Homebrew',
                          castingTime:
                            item.itemProperties?.['Casting Time'] ||
                            item.itemProperties?.['Cast Actions'] ||
                            '1 Action',
                          range:
                            item.itemProperties?.['Range'] ||
                            item.itemProperties?.['Range & Area'] ||
                            item.itemProperties?.['Range / Area / Targets'] ||
                            '60 ft',
                          areaType: 'single',
                          damageDice: item.damageDice || '3d8',
                          scalingDicePerLevel: '1d8',
                          scalingStep: 1,
                          damageType: 'force',
                          description: item.mechanicsText,
                          system: item.system,
                        });
                        setFeedback(`Added homebrew spell "${item.title}" to your active character.`);
                      }}
                      className="min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-rose-700 text-xs font-medium hover:bg-rose-800"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Add to Spellbook
                    </button>
                  )}

                  {(item.category === 'Weapon' ||
                    item.category === 'Magic Weapon') && (
                    <button
                      type="button"
                      onClick={() => {
                        onAddHomebrewWeaponToCharacter(item);
                        setFeedback(
                          `Added "${item.title}" to your active character's weapons.`
                        );
                      }}
                      className="min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-rose-700 text-xs font-medium hover:bg-rose-800"
                    >
                      <Swords className="w-3.5 h-3.5" />
                      Add to Weapons
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Create & Publish Homebrew Modal (Edition-Accurate Sourcebook Characteristics) */}
      {showCreateModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Create Homebrew Content"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#05080F]/80 p-0 sm:p-4"
        >
          <form
            onSubmit={handleCreateSubmit}
            className="w-full max-w-3xl max-h-[92dvh] sm:max-h-[90dvh] flex flex-col overflow-hidden rounded-t-2xl sm:rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
          >
            {/* Stationary Modal Header */}
            <div className="shrink-0 flex items-center justify-between gap-2 px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
                  Publish Community Homebrew
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Select an edition (PF1e, PF2e, 5e, or 5.5e) to populate every sourcebook characteristic for your creation.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setShowCreateModal(false)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-4 space-y-4">
              {formError && (
                <p className="text-xs font-medium text-rose-700 dark:text-rose-400">
                  {formError}
                </p>
              )}

              {/* Edition Selector Tabs in Requested Order: PF1e -> PF2e -> 5e -> 5.5e */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  1. Choose Edition Source Material (PF1e → PF2e → 5e → 5.5e)
                </span>
                <div
                  role="tablist"
                  aria-label="Creation Edition"
                  className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-[#0F1A2C] border border-slate-200 dark:border-slate-800"
                >
                  {HOMEBREW_EDITION_ORDER.map((sys) => (
                    <button
                      key={sys}
                      type="button"
                      role="tab"
                      data-testid={`create-edition-${sys}`}
                      aria-selected={system === sys}
                      onClick={() => handleFormEditionChange(sys)}
                      className={`min-h-[38px] px-2.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                        system === sys
                          ? 'bg-rose-700 text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      {SYSTEM_SHORT_LABELS[sys]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Core Title, Author, Category */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block sm:col-span-1">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Creation Title
                  </span>
                  <input
                    type="text"
                    required
                    data-testid="homebrew-title-input"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={`e.g. Custom ${category}`}
                    className="mt-1 w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Category
                  </span>
                  <select
                    aria-label="Creation Category"
                    value={category}
                    onChange={(e) =>
                      handleFormCategoryChange(e.target.value as HomebrewCategory)
                    }
                    className="mt-1 w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                  >
                    {HB_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Author Handle
                  </span>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="mt-1 w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                  />
                </label>
              </div>

              {/* Sourcebook Edition-Specific Characteristics Panel */}
              <div
                data-testid="edition-source-characteristics"
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0F1A2C] p-3.5 sm:p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#E5B85B]">
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span data-testid="edition-source-reference">
                      {activeSchema.sourceReference}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                    {activeSchema.fields.length} properties
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {activeSchema.fields.map((field) => {
                    const val = itemProperties[field.id] ?? '';
                    const spanClass = field.wide
                      ? 'sm:col-span-2 lg:col-span-3'
                      : '';

                    if (field.kind === 'select') {
                      return (
                        <label key={field.id} className={`block ${spanClass}`}>
                          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                            {field.label}
                          </span>
                          <select
                            aria-label={field.label}
                            value={val}
                            onChange={(e) =>
                              handlePropertyChange(field.id, e.target.value)
                            }
                            className="mt-1 w-full min-h-[40px] px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm"
                          >
                            {(field.options ?? []).map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </label>
                      );
                    }

                    if (field.kind === 'multiselect') {
                      const selectedSet = new Set(
                        val
                          .split(',')
                          .map((s) => s.trim().toLowerCase())
                          .filter(Boolean)
                      );
                      return (
                        <div key={field.id} className={`space-y-1.5 ${spanClass}`}>
                          <label className="block">
                            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                              {field.label}
                            </span>
                            <input
                              type="text"
                              aria-label={field.label}
                              value={val}
                              onChange={(e) =>
                                handlePropertyChange(field.id, e.target.value)
                              }
                              placeholder="Tap traits below or type custom comma-separated traits..."
                              className="mt-1 w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm"
                            />
                          </label>
                          <div className="flex flex-wrap gap-1.5">
                            {(field.options ?? []).map((opt) => {
                              const active = selectedSet.has(opt.toLowerCase());
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() =>
                                    handlePropertyChange(
                                      field.id,
                                      toggleMultiselectValue(val, opt)
                                    )
                                  }
                                  className={`min-h-[32px] px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                                    active
                                      ? 'bg-rose-700 text-white border-rose-600'
                                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-[#D4A243]'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <label key={field.id} className={`block ${spanClass}`}>
                        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                          {field.label}
                        </span>
                        <input
                          type="text"
                          aria-label={field.label}
                          value={val}
                          onChange={(e) =>
                            handlePropertyChange(field.id, e.target.value)
                          }
                          placeholder={field.placeholder}
                          className={`mt-1 w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm ${
                            field.monospace ? 'font-mono-tabular' : ''
                          }`}
                        />
                      </label>
                    );
                  })}
                </div>
              </div>

              <label className="block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  Short Summary
                </span>
                <input
                  type="text"
                  required
                  data-testid="homebrew-summary-input"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="One-sentence pitch of what this creation does."
                  className="mt-1 w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  Full Mechanical Rules &amp; Scaling
                </span>
                <textarea
                  rows={3}
                  value={mechanicsText}
                  onChange={(e) => setMechanicsText(e.target.value)}
                  placeholder="Describe special effects, triggers, lore, or level-by-level scaling..."
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                />
              </label>

              {/* Live Stat Block Preview */}
              {title.trim() && (
                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="text-xs text-rose-700 dark:text-rose-400 font-medium">
                    Preview · {SYSTEM_SHORT_LABELS[system]} · {category} ·{' '}
                    {derivedStats.levelOrCr}
                  </div>
                  <div className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                    {title}
                  </div>
                  {derivedStats.labeledPairs.length > 0 && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
                      {derivedStats.labeledPairs.slice(0, 6).map((p) => (
                        <span key={p.label}>
                          <strong className="text-slate-800 dark:text-slate-200">
                            {p.label}:
                          </strong>{' '}
                          <span className="font-mono-tabular">{p.value}</span>
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {mechanicsText || summary}
                  </p>
                </div>
              )}
            </div>

            {/* Stationary Modal Footer */}
            <div className="shrink-0 flex flex-col-reverse sm:flex-row sm:justify-end gap-2 px-4 sm:px-6 py-3.5 pb-safe border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                type="submit"
                data-testid="homebrew-create-submit"
                className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-5 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800 whitespace-nowrap"
              >
                Publish to Database
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
