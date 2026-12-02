import React, { useMemo, useState } from 'react';
import { BookOpen, Plus, Search, Sparkles, Trash2 } from 'lucide-react';
import {
  SPELL_CATALOG,
  type ClassOption,
} from '../../data/characterBuilderData';
import type { GameSystem, SpellEntry } from '../../types/ttrpg';
import { groupSpellsByLevel } from '../../engine/builderWizardLogic';
import { formatSigned } from '../../engine/rulesMath';

interface BuilderSpellsStepProps {
  system: GameSystem;
  selectedClass: ClassOption;
  level: number;
  selectedSpellNames: string[];
  spellSaveDc: number;
  spellAttackBonus: number;
  spellSlots: { level: number; max: number }[];
  allowHomebrew: boolean;
  homebrewSpells: SpellEntry[];
  onToggleSpell: (spellName: string) => void;
  onAddSpell: (spellName: string) => void;
  onRestoreDefaults: () => void;
  onCreateHomebrewSpell?: (spell: SpellEntry) => void;
}

export const BuilderSpellsStep: React.FC<BuilderSpellsStepProps> = ({
  system,
  selectedClass,
  level,
  selectedSpellNames,
  spellSaveDc,
  spellAttackBonus,
  spellSlots,
  allowHomebrew,
  homebrewSpells,
  onToggleSpell,
  onAddSpell,
  onRestoreDefaults,
  onCreateHomebrewSpell,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<'all' | number>('all');
  const [pickerSpellName, setPickerSpellName] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);

  // Custom homebrew spell inputs
  const [customName, setCustomName] = useState('');
  const [customLevel, setCustomLevel] = useState(1);
  const [customSchool, setCustomSchool] = useState('Evocation');
  const [customRange, setCustomRange] = useState('60 ft');
  const [customDamage, setCustomDamage] = useState('2d6');
  const [customSummary, setCustomSummary] = useState('');

  // Deduplicated pool of all available spells for this edition
  const allAvailableSpells = useMemo(() => {
    const map = new Map<string, Omit<SpellEntry, 'id'>>();
    for (const sp of selectedClass.startingSpells) {
      map.set(sp.name, sp);
    }
    for (const sp of SPELL_CATALOG) {
      if (sp.system === system && !map.has(sp.name)) {
        map.set(sp.name, sp);
      }
    }
    if (allowHomebrew) {
      for (const sp of homebrewSpells) {
        if (sp.system === system && !map.has(sp.name)) {
          map.set(sp.name, sp);
        }
      }
    }
    return [...map.values()].sort(
      (a, b) => a.baseLevel - b.baseLevel || a.name.localeCompare(b.name)
    );
  }, [selectedClass, system, allowHomebrew, homebrewSpells]);

  const maxAccessibleSpellLevel = useMemo(() => {
    const highestSlot = spellSlots.reduce((m, s) => Math.max(m, s.level), 0);
    return Math.max(1, highestSlot, Math.ceil(level / 2));
  }, [spellSlots, level]);

  const availableLevels = useMemo(() => {
    const set = new Set<number>();
    allAvailableSpells.forEach((s) => set.add(s.baseLevel));
    return [...set].sort((a, b) => a - b);
  }, [allAvailableSpells]);

  const filteredSelectorSpells = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allAvailableSpells.filter((sp) => {
      if (levelFilter !== 'all' && sp.baseLevel !== levelFilter) return false;
      if (!q) return true;
      return (
        sp.name.toLowerCase().includes(q) ||
        sp.school.toLowerCase().includes(q) ||
        sp.description.toLowerCase().includes(q)
      );
    });
  }, [allAvailableSpells, levelFilter, searchQuery]);

  const activePreviewSpell = useMemo(() => {
    return (
      filteredSelectorSpells.find((s) => s.name === pickerSpellName) ??
      filteredSelectorSpells[0]
    );
  }, [filteredSelectorSpells, pickerSpellName]);

  const selectedSpellObjects = useMemo(() => {
    return selectedSpellNames
      .map((name) => allAvailableSpells.find((s) => s.name === name))
      .filter((x): x is Omit<SpellEntry, 'id'> => Boolean(x));
  }, [selectedSpellNames, allAvailableSpells]);

  const groupedSelectedSpells = useMemo(
    () => groupSpellsByLevel(selectedSpellObjects, system),
    [selectedSpellObjects, system]
  );

  const isPreviewAlreadySelected = activePreviewSpell
    ? selectedSpellNames.includes(activePreviewSpell.name)
    : false;

  const handleSaveHomebrew = () => {
    const trimmed = customName.trim();
    if (!trimmed || !onCreateHomebrewSpell) return;
    const entry: SpellEntry = {
      id: `hb-sp-${Date.now()}`,
      name: trimmed,
      system,
      baseLevel: Math.max(0, Math.min(9, customLevel)),
      school: customSchool || 'Evocation',
      castingTime: system === 'pf2e' ? '2 Actions' : '1 Action',
      range: customRange || '60 ft',
      damageDice: customDamage.trim() || undefined,
      description: customSummary.trim() || 'Custom homebrew spell.',
    };
    onCreateHomebrewSpell(entry);
    onAddSpell(entry.name);
    setCustomName('');
    setCustomSummary('');
    setShowCustomForm(false);
  };

  return (
    <div className="space-y-5" data-testid="builder-spells-step">
      {/* Spellcasting Summary Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#6A32A8]" />
            Spell Selection
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Choose spells from the selector below. Your selected spells appear in the grouped Spellbook block separated by spell level.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37]">
            <span className="text-slate-500 dark:text-slate-400">Spell Save DC </span>
            <strong className="font-mono-tabular text-sm text-slate-900 dark:text-slate-100">
              {spellSaveDc}
            </strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37]">
            <span className="text-slate-500 dark:text-slate-400">Spell Attack </span>
            <strong className="font-mono-tabular text-sm text-[#16A34A] dark:text-[#4ADE80]">
              {formatSigned(spellAttackBonus)}
            </strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37]">
            <span className="text-slate-500 dark:text-slate-400">
              Max {system === 'pf2e' ? 'Rank' : 'Level'}{' '}
            </span>
            <strong className="font-mono-tabular text-sm text-slate-900 dark:text-slate-100">
              {maxAccessibleSpellLevel}
            </strong>
          </div>
        </div>
      </div>

      {/* Block 1: Spell Selector (Dropdown + Preview, NOT one giant list) */}
      <section
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-4 sm:p-5 space-y-4"
        data-testid="spell-selector-block"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Choose Spells to Add
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Filter by spell level or name, preview the spell details, and add it to your spellbook.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {selectedClass.startingSpells.length > 0 && (
              <button
                type="button"
                onClick={onRestoreDefaults}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
              >
                Load {selectedClass.name} Defaults
              </button>
            )}
            {allowHomebrew && onCreateHomebrewSpell && (
              <button
                type="button"
                onClick={() => setShowCustomForm((prev) => !prev)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
              >
                {showCustomForm ? 'Close Custom Spell' : '+ Custom Spell'}
              </button>
            )}
          </div>
        </div>

        {/* Search & Level Filter Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-3">
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Filter by {system === 'pf2e' ? 'Rank' : 'Level'}
            </label>
            <select
              aria-label="Filter spells by level"
              value={levelFilter === 'all' ? 'all' : String(levelFilter)}
              onChange={(e) => {
                const v = e.target.value;
                setLevelFilter(v === 'all' ? 'all' : Number(v));
              }}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-900 dark:text-slate-100 cursor-pointer"
            >
              <option value="all">All Levels ({allAvailableSpells.length})</option>
              {availableLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === 0
                    ? 'Level 0 (Cantrips)'
                    : `${system === 'pf2e' ? 'Rank' : 'Level'} ${lvl}`}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Search Spells
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Fireball, Shield..."
                className="w-full pl-8 pr-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="md:col-span-6">
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Select Spell ({filteredSelectorSpells.length} available)
            </label>
            <div className="flex gap-2">
              <select
                aria-label="Select a spell to add"
                data-testid="spell-picker-select"
                value={activePreviewSpell?.name ?? ''}
                onChange={(e) => setPickerSpellName(e.target.value)}
                className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-900 dark:text-slate-100 cursor-pointer"
              >
                {filteredSelectorSpells.length === 0 && (
                  <option value="">No matching spells</option>
                )}
                {filteredSelectorSpells.map((sp) => (
                  <option key={sp.name} value={sp.name}>
                    [{sp.baseLevel === 0 ? 'Cantrip' : `L${sp.baseLevel}`}] {sp.name} — {sp.school}
                    {selectedSpellNames.includes(sp.name) ? ' ✓' : ''}
                  </option>
                ))}
              </select>

              <button
                type="button"
                data-testid="add-selected-spell-btn"
                disabled={!activePreviewSpell}
                onClick={() => {
                  if (!activePreviewSpell) return;
                  if (isPreviewAlreadySelected) {
                    onToggleSpell(activePreviewSpell.name);
                  } else {
                    onAddSpell(activePreviewSpell.name);
                  }
                }}
                className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-40 ${
                  isPreviewAlreadySelected
                    ? 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 hover:text-red-500'
                    : 'bg-[#6A32A8] hover:bg-[#7D42BF] text-[#F1E8D8]'
                }`}
              >
                {isPreviewAlreadySelected ? (
                  <>
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" />
                    Add Spell
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Selected Picker Preview Underneath */}
        {activePreviewSpell && (
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3.5 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-sm text-slate-900 dark:text-slate-100">
                  {activePreviewSpell.name}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  · {activePreviewSpell.baseLevel === 0 ? 'Cantrip' : `Level ${activePreviewSpell.baseLevel}`} {activePreviewSpell.school}
                </span>
              </div>
              <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                {activePreviewSpell.castingTime} · Range {activePreviewSpell.range}
                {activePreviewSpell.damageDice ? ` · ${activePreviewSpell.damageDice}` : ''}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {activePreviewSpell.description}
            </p>
          </div>
        )}

        {/* Optional Homebrew Spell Creator */}
        {showCustomForm && allowHomebrew && onCreateHomebrewSpell && (
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Create Homebrew Spell
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Spell name..."
                className="sm:col-span-2 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
              />
              <select
                value={customLevel}
                onChange={(e) => setCustomLevel(Number(e.target.value))}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
              >
                <option value={0}>Level 0 (Cantrip)</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                  <option key={n} value={n}>
                    Level {n}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={customSchool}
                onChange={(e) => setCustomSchool(e.target.value)}
                placeholder="School"
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              <input
                type="text"
                value={customRange}
                onChange={(e) => setCustomRange(e.target.value)}
                placeholder="Range (e.g. 60 ft)"
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
              />
              <input
                type="text"
                value={customDamage}
                onChange={(e) => setCustomDamage(e.target.value)}
                placeholder="Damage (e.g. 2d6)"
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
              />
              <input
                type="text"
                value={customSummary}
                onChange={(e) => setCustomSummary(e.target.value)}
                placeholder="Effect description..."
                className="sm:col-span-2 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
              />
            </div>
            <button
              type="button"
              disabled={!customName.trim()}
              onClick={handleSaveHomebrew}
              className="px-3.5 py-1.5 rounded-lg bg-[#6A32A8] hover:bg-[#7D42BF] disabled:opacity-40 text-white text-xs font-semibold cursor-pointer"
            >
              Add Custom Spell
            </button>
          </div>
        )}
      </section>

      {/* Block 2: Separate Selected Spells Block grouped by Level (0 Cantrips, 1, 2, ...) */}
      <section
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden"
        data-testid="selected-spells-grouped-block"
      >
        <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#6A32A8]" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Selected Spells by Level
            </h3>
          </div>
          <span className="text-xs font-mono-tabular font-semibold text-slate-500 dark:text-slate-400">
            {selectedSpellObjects.length} total selected
          </span>
        </div>

        <div className="p-4 sm:p-5 space-y-5">
          {groupedSelectedSpells.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 italic text-center py-6">
              No spells selected yet. Use the spell selector above to add cantrips and leveled spells.
            </p>
          ) : (
            groupedSelectedSpells.map((group) => (
              <div
                key={group.level}
                data-testid={`selected-spell-level-${group.level}`}
                className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden"
              >
                <div className="px-3.5 py-2 bg-slate-50 dark:bg-[#2F2A37] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                    {group.label}
                  </h4>
                  <span className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                    {group.spells.length} {group.spells.length === 1 ? 'spell' : 'spells'}
                  </span>
                </div>

                <div className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {group.spells.map((sp) => (
                    <div
                      key={sp.name}
                      className="px-3.5 py-2.5 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {sp.name}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {sp.school} · {sp.castingTime} · {sp.range}
                          </span>
                          {sp.damageDice && (
                            <span className="text-xs font-mono-tabular font-semibold text-[#6A32A8]">
                              {sp.damageDice}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                          {sp.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        aria-label={`Remove ${sp.name}`}
                        onClick={() => onToggleSpell(sp.name)}
                        className="p-1.5 rounded text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
