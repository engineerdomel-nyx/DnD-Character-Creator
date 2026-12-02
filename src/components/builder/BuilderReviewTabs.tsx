import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  Heart,
  Shield,
  Sparkles,
  Swords,
  Zap,
} from 'lucide-react';
import type { CharacterSheet } from '../../types/ttrpg';
import type {
  BackgroundOption,
  ClassOption,
  RaceSpeciesOption,
  SubclassOption,
} from '../../data/characterBuilderData';
import type { BuilderTabId } from '../../engine/builderWizardLogic';
import { groupSpellsByLevel } from '../../engine/builderWizardLogic';
import {
  calculateArmorClass,
  calculateSkillBonus,
  calculateSpellcastingStats,
  formatSigned,
  getAbilityMod,
  SYSTEM_LABELS,
} from '../../engine/rulesMath';
import { ABILITY_ORDER } from '../../engine/characterBuilder';

interface BuilderReviewTabsProps {
  previewSheet: CharacterSheet;
  selectedRace: RaceSpeciesOption;
  selectedClass: ClassOption;
  selectedSubclass?: SubclassOption;
  selectedBg?: BackgroundOption;
  isSpellcaster: boolean;
  showFeatsTab: boolean;
  isEditing: boolean;
  onJumpToStep: (tab: BuilderTabId) => void;
  onSaveCharacter: () => void;
}

type ReviewSectionId =
  | 'overview'
  | 'race-class'
  | 'abilities'
  | 'details'
  | 'equipment'
  | 'spells'
  | 'skills'
  | 'feats';

export const BuilderReviewTabs: React.FC<BuilderReviewTabsProps> = ({
  previewSheet,
  selectedRace,
  selectedClass,
  selectedSubclass,
  selectedBg,
  isSpellcaster,
  showFeatsTab,
  isEditing,
  onJumpToStep,
  onSaveCharacter,
}) => {
  const [activeReviewTab, setActiveReviewTab] = useState<ReviewSectionId>('overview');

  const ac = useMemo(() => calculateArmorClass(previewSheet), [previewSheet]);
  const spellStats = useMemo(
    () => calculateSpellcastingStats(previewSheet),
    [previewSheet]
  );
  const initMod = getAbilityMod(previewSheet.abilities.dex);

  const classSkillIds = useMemo(
    () => new Set(selectedClass.classSkills.map((s) => s.id)),
    [selectedClass]
  );

  const groupedSpells = useMemo(
    () => groupSpellsByLevel(previewSheet.spells, previewSheet.system),
    [previewSheet.spells, previewSheet.system]
  );

  const reviewTabs = useMemo(() => {
    const items: { id: ReviewSectionId; label: string }[] = [
      { id: 'overview', label: 'Overview' },
      { id: 'race-class', label: 'Race & Class' },
      { id: 'abilities', label: 'Ability Scores' },
      { id: 'details', label: 'Basic Details' },
      { id: 'equipment', label: 'Equipment' },
    ];
    if (isSpellcaster) {
      items.push({ id: 'spells', label: `Spells (${previewSheet.spells.length})` });
    }
    items.push({ id: 'skills', label: 'Skills & Languages' });
    items.push({ id: 'feats', label: 'Feats & Features' });
    return items;
  }, [isSpellcaster, previewSheet.spells.length]);

  const inventory = previewSheet.inventory ?? [];
  const armorItems = inventory.filter((i) => i.category === 'armor');
  const shieldItems = inventory.filter((i) => i.category === 'shield');
  const weaponItems = inventory.filter((i) => i.category === 'weapon');
  const backpackItems = inventory.filter(
    (i) => i.category !== 'armor' && i.category !== 'shield' && i.category !== 'weapon'
  );

  return (
    <div className="space-y-5" data-testid="builder-review-tabs">
      {/* Character Summary Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-center gap-4 min-w-0">
          <img
            src={previewSheet.portraitUrl}
            alt={previewSheet.name || 'Character portrait'}
            className="w-16 h-16 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
          />
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {SYSTEM_LABELS[previewSheet.system]} · Level {previewSheet.level}
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 truncate">
              {previewSheet.name || 'Unnamed Hero'}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
              {previewSheet.ancestry} · {previewSheet.className}
              {selectedBg ? ` · ${selectedBg.name}` : ''}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] text-center min-w-[74px]">
            <p className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
              <Heart className="w-3 h-3 text-[#D99A32]" /> HP
            </p>
            <p className="font-mono-tabular text-lg font-bold text-slate-900 dark:text-slate-100">
              {previewSheet.hp.max}
            </p>
          </div>
          <div className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] text-center min-w-[74px]">
            <p className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
              <Shield className="w-3 h-3 text-sky-500" /> AC
            </p>
            <p className="font-mono-tabular text-lg font-bold text-slate-900 dark:text-slate-100">
              {ac.standard}
            </p>
          </div>
          <div className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] text-center min-w-[74px]">
            <p className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
              <Zap className="w-3 h-3 text-amber-500" /> Init
            </p>
            <p className="font-mono-tabular text-lg font-bold text-[#16A34A] dark:text-[#4ADE80]">
              {formatSigned(initMod)}
            </p>
          </div>
          <button
            type="button"
            data-testid="review-save-character-btn"
            onClick={onSaveCharacter}
            className="px-5 py-3 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] font-semibold text-sm flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            {isEditing ? 'Save Changes & Open Sheet' : 'Create & Open Sheet'}
          </button>
        </div>
      </div>

      {/* Review Sub-Tabs */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden">
        <div
          role="tablist"
          aria-label="Review character sections"
          className="flex items-center gap-1 px-3 pt-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50 dark:bg-[#2F2A37]"
        >
          {reviewTabs.map((tab) => {
            const active = activeReviewTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                data-testid={`review-tab-${tab.id}`}
                onClick={() => setActiveReviewTab(tab.id)}
                className={`px-3.5 py-2.5 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'border-[#D99A32] text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 rounded-t-lg'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Review Tab Content */}
        <div className="p-5">
          {activeReviewTab === 'overview' && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
                {ABILITY_ORDER.map((ab) => {
                  const score = previewSheet.abilities[ab];
                  const mod = getAbilityMod(score);
                  return (
                    <div
                      key={ab}
                      className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3 text-center"
                    >
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {ab}
                      </p>
                      <p className="font-mono-tabular text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                        {score}
                      </p>
                      <p className="font-mono-tabular text-sm font-extrabold text-[#16A34A] dark:text-[#4ADE80]">
                        {formatSigned(mod)}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5 space-y-1">
                  <p className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Combat Vitals
                  </p>
                  <p className="text-slate-900 dark:text-slate-100">
                    Speed: <strong className="font-mono-tabular">{previewSheet.speed} ft</strong>
                  </p>
                  <p className="text-slate-900 dark:text-slate-100">
                    AC Breakdown: <span className="text-slate-500 dark:text-slate-400">{ac.breakdown}</span>
                  </p>
                  {previewSheet.bab !== undefined && (
                    <p className="text-slate-900 dark:text-slate-100">
                      Base Attack Bonus:{' '}
                      <strong className="font-mono-tabular">
                        {formatSigned(previewSheet.bab)}
                      </strong>
                    </p>
                  )}
                </div>

                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5 space-y-1">
                  <p className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Languages & Wealth
                  </p>
                  <p className="text-slate-900 dark:text-slate-100">
                    Languages:{' '}
                    <span className="text-slate-500 dark:text-slate-400">
                      {(previewSheet.languages ?? []).join(', ') || 'Common'}
                    </span>
                  </p>
                  <p className="text-slate-900 dark:text-slate-100">
                    Gold:{' '}
                    <strong className="font-mono-tabular">
                      {previewSheet.goldPieces ?? 0} gp
                    </strong>
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5 space-y-1">
                  <p className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {isSpellcaster ? 'Spellcasting' : 'Martial Focus'}
                  </p>
                  {isSpellcaster ? (
                    <>
                      <p className="text-slate-900 dark:text-slate-100">
                        Save DC:{' '}
                        <strong className="font-mono-tabular">
                          {spellStats.spellSaveDc}
                        </strong>
                        {' · '}Attack:{' '}
                        <strong className="font-mono-tabular text-[#16A34A] dark:text-[#4ADE80]">
                          {formatSigned(spellStats.spellAttackBonus)}
                        </strong>
                      </p>
                      <p className="text-slate-500 dark:text-slate-400">
                        {previewSheet.spells.length} spells prepared/known
                      </p>
                    </>
                  ) : (
                    <p className="text-slate-500 dark:text-slate-400">
                      Non-spellcasting martial build · {previewSheet.weapons.length} ready strike(s).
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeReviewTab === 'race-class' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Race / Species & Class Selections
                </h3>
                <button
                  type="button"
                  onClick={() => onJumpToStep('species-class')}
                  className="text-xs font-semibold text-[#D99A32] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit Step 1
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 space-y-2">
                  <p className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">
                    Race / Species
                  </p>
                  <p className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {selectedRace.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Size {selectedRace.size} · Speed {selectedRace.speed} ft
                    {selectedRace.darkvisionFt ? ` · Darkvision ${selectedRace.darkvisionFt} ft` : ''}
                  </p>
                  <ul className="space-y-1 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
                    {selectedRace.traits.map((t) => (
                      <li key={t.name}>
                        <strong className="text-slate-900 dark:text-slate-100">{t.name}:</strong>{' '}
                        <span className="text-slate-600 dark:text-slate-400">{t.summary}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 space-y-2">
                  <p className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">
                    {previewSheet.system === 'pf1e' ? 'Class' : 'Class & Subclass'}
                  </p>
                  <p className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {selectedClass.name} (Level {previewSheet.level})
                  </p>
                  {previewSheet.system !== 'pf1e' &&
                    selectedSubclass &&
                    previewSheet.level >= selectedSubclass.unlockLevel && (
                      <p className="text-xs font-semibold text-[#D99A32]">
                        Subclass: {selectedSubclass.name}
                      </p>
                    )}
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {selectedClass.sourceBook}
                    {previewSheet.system !== 'pf1e' && selectedClass.subclassLabel
                      ? ` · ${selectedClass.subclassLabel}`
                      : ''}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                    Hit Die: d{selectedClass.hitDie} · Key Ability:{' '}
                    {selectedClass.keyAbility.toUpperCase()}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeReviewTab === 'abilities' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Final Ability Scores & Modifiers
                </h3>
                <button
                  type="button"
                  onClick={() => onJumpToStep('abilities')}
                  className="text-xs font-semibold text-[#D99A32] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit Ability Scores
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {ABILITY_ORDER.map((ab) => {
                  const total = previewSheet.abilities[ab];
                  const mod = getAbilityMod(total);
                  const isKey = ab === selectedClass.keyAbility;
                  return (
                    <div
                      key={ab}
                      className={`rounded-lg border p-3.5 text-center ${
                        isKey
                          ? 'border-amber-500/70 bg-amber-50/40 dark:bg-amber-950/20'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37]'
                      }`}
                    >
                      <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                        {ab} {isKey ? '★' : ''}
                      </p>
                      <p className="font-mono-tabular text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                        {total}
                      </p>
                      <p className="font-mono-tabular text-base font-extrabold text-[#16A34A] dark:text-[#4ADE80]">
                        {formatSigned(mod)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeReviewTab === 'details' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Basic Details & Background
                </h3>
                <button
                  type="button"
                  onClick={() => onJumpToStep('details')}
                  className="text-xs font-semibold text-[#D99A32] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit Basic Details
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 space-y-1.5">
                  <p>
                    <span className="text-slate-500 dark:text-slate-400">Name:</span>{' '}
                    <strong className="text-slate-900 dark:text-slate-100">
                      {previewSheet.name || '—'}
                    </strong>
                  </p>
                  <p>
                    <span className="text-slate-500 dark:text-slate-400">Alignment:</span>{' '}
                    <strong className="text-slate-900 dark:text-slate-100">
                      {previewSheet.biographical?.alignment || '—'}
                    </strong>
                  </p>
                  <p>
                    <span className="text-slate-500 dark:text-slate-400">
                      Age / Height / Weight:
                    </span>{' '}
                    <strong className="text-slate-900 dark:text-slate-100">
                      {[
                        previewSheet.biographical?.age,
                        previewSheet.biographical?.height,
                        previewSheet.biographical?.weight,
                      ]
                        .filter(Boolean)
                        .join(' · ') || '—'}
                    </strong>
                  </p>
                  {previewSheet.biographical?.deity && (
                    <p>
                      <span className="text-slate-500 dark:text-slate-400">Deity:</span>{' '}
                      <strong className="text-slate-900 dark:text-slate-100">
                        {previewSheet.biographical.deity}
                      </strong>
                    </p>
                  )}
                  {previewSheet.biographical?.homeland && (
                    <p>
                      <span className="text-slate-500 dark:text-slate-400">Homeland:</span>{' '}
                      <strong className="text-slate-900 dark:text-slate-100">
                        {previewSheet.biographical.homeland}
                      </strong>
                    </p>
                  )}
                </div>
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 space-y-1.5">
                  <p className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">
                    Background & Origin
                  </p>
                  <p className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {selectedBg?.name ?? 'None selected'}
                  </p>
                  {selectedBg && (
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {selectedBg.summary}
                    </p>
                  )}
                  {previewSheet.biographical?.originFeat && (
                    <p className="text-xs text-slate-900 dark:text-slate-100 pt-1">
                      Origin Feat: <strong>{previewSheet.biographical.originFeat}</strong>
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeReviewTab === 'equipment' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Swords className="w-4 h-4 text-[#D99A32]" />
                  Equipment & Gold ({previewSheet.goldPieces ?? 0} gp)
                </h3>
                <button
                  type="button"
                  onClick={() => onJumpToStep('equipment')}
                  className="text-xs font-semibold text-[#D99A32] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit Equipment
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {[
                  { label: 'Armor', list: armorItems },
                  { label: 'Shields', list: shieldItems },
                  { label: 'Weapons', list: weaponItems },
                  { label: 'Backpack & Gear', list: backpackItems },
                ].map((group) => (
                  <div
                    key={group.label}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-3.5 space-y-1.5"
                  >
                    <p className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {group.label} ({group.list.length})
                    </p>
                    {group.list.length === 0 ? (
                      <p className="text-slate-500 dark:text-slate-400 italic">None</p>
                    ) : (
                      group.list.map((item) => (
                        <div key={item.id} className="flex justify-between gap-2">
                          <span className="text-slate-900 dark:text-slate-100 font-medium">
                            {item.name}
                            {item.quantity > 1 ? ` ×${item.quantity}` : ''}
                            {item.equipped ? ' (Equipped)' : ''}
                          </span>
                          <span className="font-mono-tabular text-slate-500 dark:text-slate-400">
                            {item.weightLb} lb
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeReviewTab === 'spells' && isSpellcaster && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D99A32]" />
                  Selected Spells by Level
                </h3>
                <button
                  type="button"
                  onClick={() => onJumpToStep('spells')}
                  className="text-xs font-semibold text-[#D99A32] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit Spells
                </button>
              </div>
              {groupedSpells.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400 italic">
                  No spells selected.
                </p>
              ) : (
                <div className="space-y-3">
                  {groupedSpells.map((g) => (
                    <div
                      key={g.level}
                      className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-3.5 space-y-1.5"
                    >
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                        {g.label}
                      </p>
                      <div className="divide-y divide-slate-200 dark:divide-slate-800">
                        {g.spells.map((sp) => (
                          <div
                            key={sp.id}
                            className="py-1.5 flex items-center justify-between gap-2 text-xs"
                          >
                            <span className="font-semibold text-slate-900 dark:text-slate-100">
                              {sp.name}
                            </span>
                            <span className="text-slate-500 dark:text-slate-400">
                              {sp.school} · {sp.castingTime} · {sp.range}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeReviewTab === 'skills' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Trained Skills & Languages
                </h3>
                <button
                  type="button"
                  onClick={() => onJumpToStep('skills')}
                  className="text-xs font-semibold text-[#D99A32] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit Skills
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {previewSheet.skills
                  .filter((s) => s.rank !== 'untrained')
                  .map((sk) => {
                    const total = calculateSkillBonus(previewSheet, sk);
                    const isClass = sk.isClassSkill || classSkillIds.has(sk.id);
                    return (
                      <div
                        key={sk.id}
                        className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] px-3 py-2 flex items-center justify-between text-xs"
                      >
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {sk.name}
                          {isClass && <span className="text-[#D99A32] ml-0.5">*</span>}
                        </span>
                        <span className="font-mono-tabular font-bold text-[#16A34A] dark:text-[#4ADE80]">
                          {formatSigned(total)}
                        </span>
                      </div>
                    );
                  })}
              </div>
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
                <strong className="text-slate-900 dark:text-slate-100">Languages:</strong>{' '}
                <span className="text-slate-500 dark:text-slate-400">
                  {(previewSheet.languages ?? []).join(', ') || 'Common'}
                </span>
              </div>
            </div>
          )}

          {activeReviewTab === 'feats' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Feats & Unlocked Features
                </h3>
                {showFeatsTab && (
                  <button
                    type="button"
                    onClick={() => onJumpToStep('feats')}
                    className="text-xs font-semibold text-[#D99A32] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit Feats
                  </button>
                )}
              </div>
              {previewSheet.feats && previewSheet.feats.length > 0 && (
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3.5 space-y-1">
                  <p className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">
                    Selected Feats
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {previewSheet.feats.join(' · ')}
                  </p>
                </div>
              )}
              <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
                {previewSheet.features.map((f, i) => (
                  <div key={`${f.name}-${i}`} className="p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {f.name}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {f.source}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      {f.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
