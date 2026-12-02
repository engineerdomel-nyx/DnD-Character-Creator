import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Flame,
  Plus,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  formatSpellDamageSummary,
  formatSpellLevelTitle,
  getAllowedSpellsForClass,
  getClassesForEdition,
  getMaxSpellLevelForClass,
  isSpellcastingClass,
} from '../data/classSpellLists';
import type { CatalogSpellEntry } from '../data/spellsData';
import { SYSTEM_LABELS } from '../engine/rulesMath';
import type { GameSystem } from '../types/ttrpg';

interface CustomSheetSpellPickerModalProps {
  system: GameSystem;
  characterClass: string;
  spellLevel: number;
  existingSpellNames: string[];
  onChangeClass: (nextClass: string) => void;
  onAddSpell: (spell: CatalogSpellEntry) => void;
  onClose: () => void;
}

export const CustomSheetSpellPickerModal: React.FC<
  CustomSheetSpellPickerModalProps
> = ({
  system,
  characterClass,
  spellLevel,
  existingSpellNames,
  onChangeClass,
  onAddSpell,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpellName, setSelectedSpellName] = useState<string | null>(null);

  const allowedSpells = useMemo(
    () => getAllowedSpellsForClass(system, characterClass, spellLevel),
    [system, characterClass, spellLevel]
  );

  const filteredSpells = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allowedSpells;
    return allowedSpells.filter(
      (sp) =>
        sp.name.toLowerCase().includes(q) ||
        sp.school.toLowerCase().includes(q) ||
        (sp.damageType ?? '').toLowerCase().includes(q) ||
        sp.description.toLowerCase().includes(q)
    );
  }, [allowedSpells, searchQuery]);

  const selectedSpell: CatalogSpellEntry | null = useMemo(() => {
    if (filteredSpells.length === 0) return null;
    if (selectedSpellName) {
      const match = filteredSpells.find((sp) => sp.name === selectedSpellName);
      if (match) return match;
    }
    return filteredSpells[0] ?? null;
  }, [filteredSpells, selectedSpellName]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    }
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [onClose]);

  const classesForEdition = getClassesForEdition(system);
  const existingSet = useMemo(
    () => new Set(existingSpellNames.map((n) => n.toLowerCase())),
    [existingSpellNames]
  );
  const casterEligible = isSpellcastingClass(system, characterClass);
  const maxSpellLvl = getMaxSpellLevelForClass(system, characterClass);
  const levelTitle = formatSpellLevelTitle(spellLevel, system);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Add ${levelTitle} for ${characterClass}`}
      data-testid="custom-sheet-spell-picker-modal"
      className="no-print fixed inset-0 z-[60] bg-[#060B14]/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[88dvh] flex flex-col bg-[#1A1820] text-[#F1E8D8] border border-[#2C456E] rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="shrink-0 px-4 sm:px-5 py-3.5 bg-[#111014] border-b border-[#363140] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#2F2A37] border border-[#D99A32]/50 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-[#E8B95C]" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base sm:text-lg font-bold text-white truncate">
                Select {levelTitle}
              </h2>
              <p className="text-xs text-[#A99E8D] truncate">
                {SYSTEM_LABELS[system]} · Filtered strictly to{' '}
                <strong className="text-[#E8B95C]">{characterClass}</strong> spell list
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label className="flex items-center gap-1.5 text-xs text-[#A99E8D]">
              <span className="hidden sm:inline">Class:</span>
              <select
                aria-label="Spell Picker Character Class"
                value={characterClass}
                onChange={(e) => {
                  onChangeClass(e.target.value);
                  setSelectedSpellName(null);
                }}
                className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[#363140] bg-[#242129] text-xs font-semibold text-[#F1E8D8]"
              >
                {classesForEdition.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              aria-label="Close Spell Picker"
              onClick={onClose}
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body: Left Class-Filtered Spell List + Right Full Stats & Description Preview */}
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
          {/* Left Column: Search + Allowed Spells */}
          <div className="md:col-span-5 flex flex-col min-h-0 border-b md:border-b-0 md:border-r border-[#363140] bg-[#0B1424]">
            <div className="p-3 border-b border-[#363140]/80 shrink-0">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#A99E8D] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  aria-label="Search class spells"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Search ${characterClass} ${levelTitle.toLowerCase()}...`}
                  className="w-full min-h-[36px] pl-8 pr-3 py-1 rounded-lg border border-[#363140] bg-[#132036] text-xs text-white placeholder:text-[#7A90B0]"
                />
              </div>
              <div className="mt-1.5 text-[11px] text-[#A99E8D] flex items-center justify-between">
                <span>
                  {filteredSpells.length}{' '}
                  {filteredSpells.length === 1 ? 'spell' : 'spells'} available
                </span>
                <span className="text-[#E8B95C] font-medium">{characterClass}</span>
              </div>
            </div>

            <div
              data-testid="spell-picker-list"
              className="flex-1 min-h-0 overflow-y-auto p-2 space-y-1.5"
            >
              {filteredSpells.length === 0 ? (
                <div className="p-4 text-center space-y-2">
                  <p className="text-xs text-[#D4C8B4] font-medium">
                    {!casterEligible
                      ? `${characterClass} does not have a standard class spell list in ${SYSTEM_LABELS[system]}.`
                      : spellLevel > maxSpellLvl
                        ? `${characterClass} spells in ${SYSTEM_LABELS[system]} go up to level ${maxSpellLvl}.`
                        : `No ${characterClass} spells found for ${levelTitle}.`}
                  </p>
                  <p className="text-[11px] text-[#A99E8D]">
                    Switch Character Class above or leave this block blank for handwritten printable spell lines.
                  </p>
                </div>
              ) : (
                filteredSpells.map((spell) => {
                  const isSelected = selectedSpell?.name === spell.name;
                  const alreadyAdded = existingSet.has(spell.name.toLowerCase());
                  const dmgSummary = formatSpellDamageSummary(spell);
                  return (
                    <button
                      key={spell.name}
                      type="button"
                      data-testid={`spell-option-${spell.name}`}
                      onClick={() => setSelectedSpellName(spell.name)}
                      className={`w-full text-left px-3 py-2 rounded-lg border transition-colors flex items-center justify-between gap-2 ${
                        isSelected
                          ? 'bg-[#1C3357] border-[#D99A32] text-white'
                          : 'bg-[#1A1820] border-[#223554] text-[#CBD5E1] hover:border-[#3A5A8C]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold truncate">
                          {spell.name}
                        </div>
                        <div className="text-[11px] text-[#A99E8D] truncate">
                          {spell.school}
                          {dmgSummary ? ` · ${dmgSummary}` : ''}
                        </div>
                      </div>
                      {alreadyAdded && (
                        <span className="shrink-0 inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-300 bg-emerald-950/60 border border-emerald-700/60 px-1.5 py-0.5 rounded">
                          <Check className="w-3 h-3" />
                          Added
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column: Full Spell Stats & Description Preview Before Adding */}
          <div
            data-testid="spell-picker-preview"
            className="md:col-span-7 flex flex-col min-h-0 bg-[#1A1820]"
          >
            {selectedSpell ? (
              <>
                <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-4">
                  <div className="border-b border-[#363140] pb-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                          {selectedSpell.name}
                        </h3>
                        <p className="text-xs text-[#E8B95C] font-medium mt-0.5">
                          {levelTitle} · {selectedSpell.school}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#A99E8D] bg-[#242129] border border-[#363140] px-2 py-1 rounded">
                        <BookOpen className="w-3 h-3 text-[#E8B95C]" />
                        {selectedSpell.sourceBook}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {selectedSpell.concentration && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-950/60 border border-amber-700/60 text-amber-200">
                          Concentration
                        </span>
                      )}
                      {selectedSpell.sustained && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-950/60 border border-amber-700/60 text-amber-200">
                          Sustained
                        </span>
                      )}
                      {selectedSpell.ritual && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-indigo-950/60 border border-indigo-700/60 text-indigo-200">
                          Ritual
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Full Stats Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    <div className="p-2.5 rounded-lg bg-[#242129] border border-[#363140]">
                      <div className="text-[10px] uppercase tracking-wider text-[#A99E8D]">
                        Casting Time
                      </div>
                      <div className="text-xs font-semibold text-white mt-0.5">
                        {selectedSpell.castingTime}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#242129] border border-[#363140]">
                      <div className="text-[10px] uppercase tracking-wider text-[#A99E8D]">
                        Range
                      </div>
                      <div className="text-xs font-semibold text-white mt-0.5">
                        {selectedSpell.range}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#242129] border border-[#363140]">
                      <div className="text-[10px] uppercase tracking-wider text-[#A99E8D]">
                        Save / Attack
                      </div>
                      <div className="text-xs font-semibold text-white mt-0.5">
                        {selectedSpell.saveType ?? 'None / Auto'}
                      </div>
                    </div>
                    {selectedSpell.damageDice && (
                      <div className="p-2.5 rounded-lg bg-rose-950/40 border border-rose-700/50">
                        <div className="text-[10px] uppercase tracking-wider text-rose-200 flex items-center gap-1">
                          <Flame className="w-3 h-3" />
                          Damage &amp; Type
                        </div>
                        <div className="text-xs font-bold font-mono-tabular text-white mt-0.5">
                          {formatSpellDamageSummary(selectedSpell)}
                        </div>
                      </div>
                    )}
                    {selectedSpell.healingDice && (
                      <div className="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-700/50">
                        <div className="text-[10px] uppercase tracking-wider text-emerald-200">
                          Healing
                        </div>
                        <div className="text-xs font-bold font-mono-tabular text-white mt-0.5">
                          {selectedSpell.healingDice}
                        </div>
                      </div>
                    )}
                    {selectedSpell.areaType && selectedSpell.areaType !== 'single' && (
                      <div className="p-2.5 rounded-lg bg-[#242129] border border-[#363140]">
                        <div className="text-[10px] uppercase tracking-wider text-[#A99E8D]">
                          Area
                        </div>
                        <div className="text-xs font-semibold text-white mt-0.5 capitalize">
                          {selectedSpell.areaSizeFt
                            ? `${selectedSpell.areaSizeFt}-ft ${selectedSpell.areaType}`
                            : selectedSpell.areaType}
                        </div>
                      </div>
                    )}
                    {selectedSpell.scalingDicePerLevel && (
                      <div className="p-2.5 rounded-lg bg-[#242129] border border-[#363140]">
                        <div className="text-[10px] uppercase tracking-wider text-[#A99E8D]">
                          Upcast / Heighten
                        </div>
                        <div className="text-xs font-semibold text-white mt-0.5 font-mono-tabular">
                          +{selectedSpell.scalingDicePerLevel} / lvl
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Full Description */}
                  <div className="p-3.5 rounded-lg bg-[#111014] border border-[#363140] space-y-1.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#E8B95C]">
                      Full Spell Description
                    </div>
                    <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">
                      {selectedSpell.description}
                    </p>
                  </div>

                  <p className="text-[11px] text-[#A99E8D]">
                    Once added, your sheet shows <strong className="text-white">{selectedSpell.name}</strong>
                    {formatSpellDamageSummary(selectedSpell) ? (
                      <>
                        {' '}and <strong className="text-white">{formatSpellDamageSummary(selectedSpell)}</strong>
                      </>
                    ) : null}{' '}
                    with a built-in drop-down to expand this full description anytime.
                  </p>
                </div>

                {/* Footer Action */}
                <div className="shrink-0 px-4 sm:px-5 py-3 bg-[#111014] border-t border-[#363140] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#363140] bg-[#242129] text-xs font-medium text-[#D4C8B4] hover:text-white"
                  >
                    Done
                  </button>
                  <button
                    type="button"
                    data-testid="confirm-add-spell-btn"
                    disabled={existingSet.has(selectedSpell.name.toLowerCase())}
                    onClick={() => onAddSpell(selectedSpell)}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs font-semibold"
                  >
                    {existingSet.has(selectedSpell.name.toLowerCase()) ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Already in Block
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        Add Spell to Block
                      </>
                    )}
                  </button>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center p-6 text-center text-xs text-[#A99E8D]">
                Select an allowed class spell on the left to inspect all stats and description.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
