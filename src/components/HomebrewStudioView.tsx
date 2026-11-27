import React, { useEffect, useState } from 'react';
import {
  ArrowBigUp,
  Bookmark,
  Plus,
  Search,
  Sparkles,
  Swords,
  X,
} from 'lucide-react';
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

const EDITION_OPTIONS: GameSystem[] = ['5e-2014', '5e-2024', 'pf1e', 'pf2e'];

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

const CATEGORY_META: Record<
  HomebrewCategory,
  {
    description: string;
    tierLabel: string;
    tierPlaceholder: string;
    defaultTier: string;
    diceLabel: string;
    dicePlaceholder: string;
    defaultDice: string;
    statLabel: string;
    statPlaceholder: string;
    defaultStat: string;
  }
> = {
  Weapon: {
    description:
      'Mundane melee and ranged armaments, damage dice, mastery properties, and weapon traits.',
    tierLabel: 'Category / Cost',
    tierPlaceholder: 'e.g. Martial Melee · 25 gp',
    defaultTier: 'Martial Melee · 25 gp',
    diceLabel: 'Damage Dice',
    dicePlaceholder: 'e.g. 1d8 slashing',
    defaultDice: '1d8 slashing',
    statLabel: 'Properties / Mastery',
    statPlaceholder: 'e.g. Finesse · Vex',
    defaultStat: 'Finesse · Vex',
  },
  Armor: {
    description:
      'Mundane light, medium, heavy armor, and shields with base AC, DEX caps, and penalties.',
    tierLabel: 'Armor Type / Cost',
    tierPlaceholder: 'e.g. Medium Armor · 250 gp',
    defaultTier: 'Medium Armor · 250 gp',
    diceLabel: 'Bonus Effect (optional)',
    dicePlaceholder: 'e.g. DR 1/-',
    defaultDice: '',
    statLabel: 'Armor Class / Cap',
    statPlaceholder: 'e.g. AC 15 + DEX (max 2)',
    defaultStat: 'AC 15 + DEX (max 2)',
  },
  'Magic Weapon': {
    description:
      'Enchanted weapons with enhancement bonuses, elemental damage, attunement, and active powers.',
    tierLabel: 'Rarity / Item Level',
    tierPlaceholder: 'e.g. Rare · Requires Attunement',
    defaultTier: 'Rare · Requires Attunement',
    diceLabel: 'Damage & Elemental Dice',
    dicePlaceholder: 'e.g. 1d8+1 + 1d6 radiant',
    defaultDice: '1d8+1 + 1d6 radiant',
    statLabel: 'Enhancement / Traits',
    statPlaceholder: 'e.g. +1 · Reach · Graze',
    defaultStat: '+1 · Finesse',
  },
  'Magic Armor': {
    description:
      'Enchanted armor and runic shields with AC bonuses, damage resistances, and protective wards.',
    tierLabel: 'Rarity / Item Level',
    tierPlaceholder: 'e.g. Very Rare · Requires Attunement',
    defaultTier: 'Rare · Requires Attunement',
    diceLabel: 'Ward / Retaliation Dice (optional)',
    dicePlaceholder: 'e.g. 2d6 lightning',
    defaultDice: '',
    statLabel: 'Enhanced AC / Ward',
    statPlaceholder: 'e.g. AC 16 + DEX (max 2)',
    defaultStat: 'AC 16 + DEX (max 2)',
  },
  Spell: {
    description:
      'Custom arcane, divine, occult, or primal spells with casting times, saves, and heightening/upcasting.',
    tierLabel: 'Spell Level / Rank & School',
    tierPlaceholder: 'e.g. Level 3 Evocation',
    defaultTier: 'Level 3 Evocation',
    diceLabel: 'Damage / Healing Dice',
    dicePlaceholder: 'e.g. 4d8',
    defaultDice: '4d8',
    statLabel: 'Save / Attack Type',
    statPlaceholder: 'e.g. DEX Save',
    defaultStat: 'DEX Save',
  },
  Feat: {
    description:
      'Origin, general, combat, class, and skill feats with prerequisites and mechanical benefits.',
    tierLabel: 'Feat Type & Level / Prereq',
    tierPlaceholder: 'e.g. General Feat · Level 4+',
    defaultTier: 'General Feat · Level 4+',
    diceLabel: 'Bonus Dice (optional)',
    dicePlaceholder: 'e.g. +1d6',
    defaultDice: '',
    statLabel: 'Prerequisite / Save',
    statPlaceholder: 'e.g. STR 13+ · +1 STR',
    defaultStat: 'Level 4+',
  },
  Class: {
    description:
      'Full playable base classes with Hit Die, primary abilities, proficiencies, and core features.',
    tierLabel: 'Hit Die & Role',
    tierPlaceholder: 'e.g. d8 Hit Die · Half Caster',
    defaultTier: 'd8 Hit Die · Martial / Caster',
    diceLabel: 'Hit Die / Resource Die',
    dicePlaceholder: 'e.g. 1d8 Hit Die',
    defaultDice: '1d8 Hit Die',
    statLabel: 'Key Saves / Progression',
    statPlaceholder: 'e.g. CON / INT Saves',
    defaultStat: 'CON / INT Saves',
  },
  Subclass: {
    description:
      'Class specializations including Sacred Oaths, Primal Paths, Archetypes, Orders, and Traditions.',
    tierLabel: 'Parent Class & Unlock Level',
    tierPlaceholder: 'e.g. Paladin Subclass · Level 3',
    defaultTier: 'Paladin Subclass · Level 3',
    diceLabel: 'Feature Dice (optional)',
    dicePlaceholder: 'e.g. +1d6 radiant',
    defaultDice: '',
    statLabel: 'Parent Class / Tag',
    statPlaceholder: 'e.g. Paladin · Lvl 3',
    defaultStat: 'Level 3 Subclass',
  },
};

export const HomebrewStudioView: React.FC<HomebrewStudioViewProps> = ({
  activeSystem,
  authorDefault,
  onAddHomebrewSpellToCharacter,
  onAddHomebrewWeaponToCharacter,
}) => {
  const [items, setItems] = useState<HomebrewEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [systemFilter, setSystemFilter] = useState<GameSystem>(activeSystem);
  const [categoryFilter, setCategoryFilter] = useState<HomebrewCategory>('Weapon');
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

  // Form state
  const [title, setTitle] = useState('');
  const [system, setSystem] = useState<GameSystem>(activeSystem);
  const [category, setCategory] = useState<HomebrewCategory>('Weapon');
  const [author, setAuthor] = useState(authorDefault || 'Community Creator');
  const [levelOrCr, setLevelOrCr] = useState(CATEGORY_META.Weapon.defaultTier);
  const [damageDice, setDamageDice] = useState(CATEGORY_META.Weapon.defaultDice);
  const [saveOrAc, setSaveOrAc] = useState(CATEGORY_META.Weapon.defaultStat);
  const [summary, setSummary] = useState('');
  const [mechanicsText, setMechanicsText] = useState('');
  const [formError, setFormError] = useState('');

  function openCreateModal() {
    const meta = CATEGORY_META[categoryFilter];
    setSystem(systemFilter);
    setCategory(categoryFilter);
    setLevelOrCr(meta.defaultTier);
    setDamageDice(meta.defaultDice);
    setSaveOrAc(meta.defaultStat);
    setFormError('');
    setShowCreateModal(true);
  }

  function handleFormCategoryChange(nextCategory: HomebrewCategory) {
    setCategory(nextCategory);
    const meta = CATEGORY_META[nextCategory];
    setLevelOrCr(meta.defaultTier);
    setDamageDice(meta.defaultDice);
    setSaveOrAc(meta.defaultStat);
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
    const controller = new AbortController();
    const delayMs = searchQuery.trim().length > 0 ? 150 : 0;
    const timer = window.setTimeout(() => {
      loadHomebrew(controller.signal);
    }, delayMs);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [systemFilter, categoryFilter, sortBy, searchQuery]);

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
      const res = await fetch('/api/homebrew', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          system,
          category,
          author: author.trim() || 'Community Creator',
          levelOrCr: levelOrCr.trim(),
          damageDice: damageDice.trim(),
          saveOrAc: saveOrAc.trim(),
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
      setFeedback(`Published "${data.item.title}" (${data.item.category}) to Community Homebrew.`);
      window.setTimeout(() => setFeedback(''), 3500);
    } catch (err) {
      console.error(err);
      setFormError('Network error while publishing.');
    }
  }

  const activeCategoryMeta = CATEGORY_META[categoryFilter];
  const formCategoryMeta = CATEGORY_META[category];

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-rose-700 dark:text-rose-400">
              Community Shared Content Repository
            </p>
            <h1 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
              Homebrew Studio
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Browse, upvote, save, and publish custom weapons, armor, magic gear, spells, feats, classes, and subclasses by edition.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="w-full sm:w-auto min-h-[44px] sm:min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            Create {categoryFilter}
          </button>
        </div>

        {/* Filters — Strictly 4 Editions & 8 Clarified Homebrew Parts (No "All") */}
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
                {EDITION_OPTIONS.map((sys) => (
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
              {activeCategoryMeta.description}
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
            return (
              <article
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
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
                          school: 'Homebrew',
                          castingTime: '1 Action',
                          range: '60 ft',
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

      {/* Create & Publish Homebrew Modal */}
      {showCreateModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Create Homebrew Content"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0F1A2C] p-0 sm:p-4"
        >
          <div className="w-full max-w-2xl max-h-[92vh] sm:max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 pb-safe space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
                Publish Community Homebrew
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setShowCreateModal(false)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              {formError && (
                <p className="text-xs font-medium text-rose-700 dark:text-rose-400">
                  {formError}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Creation Title
                  </span>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={`e.g. Custom ${category}`}
                    className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Author Handle
                  </span>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Target Ruleset
                  </span>
                  <select
                    value={system}
                    onChange={(e) => setSystem(e.target.value as GameSystem)}
                    className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                  >
                    {EDITION_OPTIONS.map((sys) => (
                      <option key={sys} value={sys}>
                        {SYSTEM_LABELS[sys]}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Category
                  </span>
                  <select
                    value={category}
                    onChange={(e) =>
                      handleFormCategoryChange(e.target.value as HomebrewCategory)
                    }
                    className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                  >
                    {HB_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {formCategoryMeta.tierLabel}
                  </span>
                  <input
                    type="text"
                    value={levelOrCr}
                    onChange={(e) => setLevelOrCr(e.target.value)}
                    placeholder={formCategoryMeta.tierPlaceholder}
                    className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {formCategoryMeta.diceLabel}
                  </span>
                  <input
                    type="text"
                    value={damageDice}
                    onChange={(e) => setDamageDice(e.target.value)}
                    placeholder={formCategoryMeta.dicePlaceholder}
                    className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono-tabular"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {formCategoryMeta.statLabel}
                  </span>
                  <input
                    type="text"
                    value={saveOrAc}
                    onChange={(e) => setSaveOrAc(e.target.value)}
                    placeholder={formCategoryMeta.statPlaceholder}
                    className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  Short Summary
                </span>
                <input
                  type="text"
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="One-sentence pitch of what this creation does."
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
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
                  placeholder="Include properties, attunement, casting time, prerequisites, or level-by-level features..."
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                />
              </label>

              {/* Live Stat Block Preview */}
              {title.trim() && (
                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="text-xs text-rose-700 dark:text-rose-400 font-medium">
                    Preview · {SYSTEM_SHORT_LABELS[system]} · {category} · {levelOrCr}
                  </div>
                  <div className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                    {title}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {mechanicsText || summary}
                  </p>
                </div>
              )}

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-5 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800"
                >
                  Publish to Database
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
