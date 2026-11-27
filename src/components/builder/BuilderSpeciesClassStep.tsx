import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Globe,
  Lock,
  Shield,
  Sparkles,
  Swords,
  Users,
} from 'lucide-react';
import {
  getLanguageCatalogForSystem,
  type ClassOption,
  type RaceSpeciesOption,
  type SubclassOption,
} from '../../data/characterBuilderData';
import type { AbilityKey } from '../../types/ttrpg';
import type {
  CharacterWizardDraft,
  LanguageCapResult,
} from '../../engine/characterBuilder';
import { ABILITY_ORDER } from '../../engine/characterBuilder';
import {
  getLevelGatedClassFeatures,
  getRaceAbilityModifierSummary,
} from '../../engine/builderWizardLogic';
import { SYSTEM_ABILITY_LABELS } from '../../engine/rulesMath';

interface BuilderSpeciesClassStepProps {
  draft: CharacterWizardDraft;
  racesForSystem: RaceSpeciesOption[];
  classesForSystem: ClassOption[];
  subclassesForClass: SubclassOption[];
  selectedRace: RaceSpeciesOption;
  selectedClass: ClassOption;
  selectedSubclass?: SubclassOption;
  languageCap: LanguageCapResult;
  finalIntScore: number;
  onSelectRace: (raceId: string) => void;
  onSelectClass: (classId: string) => void;
  onSelectSubclass: (subclassId: string) => void;
  onChangeLevel: (level: number) => void;
  onChangeHumanBonusAbility: (ab: AbilityKey) => void;
  onChangeVariantHumanAbilities?: (primary: AbilityKey, secondary: AbilityKey) => void;
  onToggleLanguage: (lang: string) => void;
  onChangeClassChoice: (choiceKey: string, value: string) => void;
}

export const BuilderSpeciesClassStep: React.FC<BuilderSpeciesClassStepProps> = ({
  draft,
  racesForSystem,
  classesForSystem,
  subclassesForClass,
  selectedRace,
  selectedClass,
  selectedSubclass,
  languageCap,
  finalIntScore,
  onSelectRace,
  onSelectClass,
  onSelectSubclass,
  onChangeLevel,
  onChangeHumanBonusAbility,
  onChangeVariantHumanAbilities,
  onToggleLanguage,
  onChangeClassChoice,
}) => {
  const [showUpcomingFeatures, setShowUpcomingFeatures] = useState(false);

  const gatedClass = useMemo(
    () =>
      getLevelGatedClassFeatures({
        cls: selectedClass,
        subclass: selectedSubclass,
        level: draft.level,
      }),
    [selectedClass, selectedSubclass, draft.level]
  );

  const minSubclassLevel = useMemo(() => {
    if (subclassesForClass.length === 0) return null;
    return Math.min(...subclassesForClass.map((s) => s.unlockLevel));
  }, [subclassesForClass]);

  const isSubclassUnlocked =
    minSubclassLevel !== null && draft.level >= minSubclassLevel;

  const languageCatalog = useMemo(
    () => getLanguageCatalogForSystem(draft.system),
    [draft.system]
  );

  const currentLanguages = draft.selectedLanguages ?? languageCap.fixedLanguages;
  const fixedLangSet = useMemo(
    () => new Set(languageCap.fixedLanguages),
    [languageCap.fixedLanguages]
  );
  const optionalRemaining = Math.max(
    0,
    languageCap.totalMaxLanguages - currentLanguages.length
  );

  const isVariantHuman5e14 =
    draft.system === '5e-2014' && selectedRace.id === '5e14-variant-human';

  const needsFlexibleRacialBonus =
    (draft.system === 'pf1e' &&
      (selectedRace.id === 'pf1e-human' ||
        selectedRace.id === 'pf1e-half-elf' ||
        selectedRace.id === 'pf1e-half-orc')) ||
    (draft.system === '5e-2014' && selectedRace.id === '5e14-custom-lineage');

  const vhPrimary: AbilityKey =
    draft.bgPrimaryAbility ?? selectedClass.keyAbility;
  const vhSecondary: AbilityKey =
    draft.bgSecondaryAbility && draft.bgSecondaryAbility !== vhPrimary
      ? draft.bgSecondaryAbility
      : ABILITY_ORDER.find((a) => a !== vhPrimary) ?? 'con';

  const selectedRaceModifierSummary = useMemo(
    () => getRaceAbilityModifierSummary(selectedRace, draft.system),
    [selectedRace, draft.system]
  );

  const systemLabel =
    draft.system === 'pf2e'
      ? 'Ancestry'
      : draft.system === '5e-2024'
        ? 'Species'
        : 'Race';

  return (
    <div className="space-y-6" data-testid="builder-species-class-step">
      {/* 1. RACE / SPECIES SELECTION (Dropdown style matching Class selection) */}
      <section
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden"
        data-testid="race-dropdown-card"
      >
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
            <div className="w-11 h-11 rounded-xl bg-[#1D5FB8]/10 border border-[#1D5FB8]/30 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-[#1D5FB8]" />
            </div>
            <div className="min-w-0 flex-1">
              <label
                htmlFor="builder-race-select"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
              >
                Choose {systemLabel}
              </label>
              <select
                id="builder-race-select"
                data-testid="race-select-dropdown"
                value={selectedRace.id}
                onChange={(e) => onSelectRace(e.target.value)}
                className="mt-1 w-full max-w-xl min-h-[44px] sm:min-h-0 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-display text-sm sm:text-lg font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1D5FB8]/40 cursor-pointer"
              >
                {racesForSystem.map((r) => {
                  const modSummary = getRaceAbilityModifierSummary(r, draft.system);
                  const suffix = modSummary.isBackgroundDriven
                    ? ''
                    : ` — ${modSummary.inlineText}`;
                  return (
                    <option key={r.id} value={r.id}>
                      {r.name} ({r.sourceCode}){suffix}
                    </option>
                  );
                })}
              </select>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                {selectedRace.sourceBook} · Size {selectedRace.size} · Speed{' '}
                <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                  {selectedRace.speed} ft
                </span>
                {selectedRace.ancestryHp
                  ? ` · Ancestry HP ${selectedRace.ancestryHp}`
                  : ''}
              </p>
            </div>
          </div>
        </div>

        {/* Race Description + Ability Score Modifiers + All Racial Traits Underneath */}
        <div className="p-4 sm:p-5 space-y-4">
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {selectedRace.creatureType ? `${selectedRace.creatureType} · ` : ''}
            Size {selectedRace.size} · Base Speed {selectedRace.speed} ft
            {selectedRace.darkvisionFt ? ` · Darkvision ${selectedRace.darkvisionFt} ft` : ''}
            {selectedRace.languages.length > 0 ? ` · Base Languages: ${selectedRace.languages.join(', ')}` : ''}.
          </p>

          {/* Racial / Species Ability Score Modifiers */}
          <div
            className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1C2D4A] p-3.5 space-y-2"
            data-testid="race-ability-modifiers"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                {systemLabel} Ability Score Modifiers
              </h3>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {selectedRaceModifierSummary.isBackgroundDriven
                  ? '5e (2024) Rules'
                  : 'Applied Automatically'}
              </span>
            </div>

            {selectedRaceModifierSummary.items.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2">
                {selectedRaceModifierSummary.items.map((mod, idx) => {
                  const badgeKind = mod.isPenalty
                    ? 'negative'
                    : mod.isFlexible
                      ? 'flexible'
                      : 'positive';
                  return (
                    <span
                      key={`${mod.key}-${idx}`}
                      data-testid={`race-mod-badge-${badgeKind}`}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-bold font-mono-tabular ${
                        badgeKind === 'positive'
                          ? 'border-emerald-300 dark:border-emerald-700/60 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                          : badgeKind === 'negative'
                            ? 'border-rose-300 dark:border-rose-700/60 bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300'
                            : 'border-sky-300 dark:border-sky-700/60 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                      }`}
                    >
                      {mod.label}
                    </span>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                {selectedRaceModifierSummary.inlineText}
              </p>
            )}

            {selectedRaceModifierSummary.hintText && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {selectedRaceModifierSummary.hintText}
              </p>
            )}
          </div>

          {isVariantHuman5e14 && onChangeVariantHumanAbilities && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1C2D4A] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  Variant Human Ability Score Increases (+1 / +1)
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Choose two different ability scores to each increase by +1 (PHB p. 31).
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <select
                  aria-label="Variant Human first +1 ability"
                  data-testid="vh-primary-ability"
                  value={vhPrimary}
                  onChange={(e) => {
                    const nextP = e.target.value as AbilityKey;
                    const nextS =
                      vhSecondary === nextP
                        ? ABILITY_ORDER.find((a) => a !== nextP) ?? 'con'
                        : vhSecondary;
                    onChangeVariantHumanAbilities(nextP, nextS);
                  }}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer"
                >
                  {ABILITY_ORDER.map((ab) => (
                    <option key={ab} value={ab}>
                      +1 {SYSTEM_ABILITY_LABELS[ab]}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Variant Human second +1 ability"
                  data-testid="vh-secondary-ability"
                  value={vhSecondary}
                  onChange={(e) => {
                    const nextS = e.target.value as AbilityKey;
                    onChangeVariantHumanAbilities(vhPrimary, nextS);
                  }}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer"
                >
                  {ABILITY_ORDER.filter((ab) => ab !== vhPrimary).map((ab) => (
                    <option key={ab} value={ab}>
                      +1 {SYSTEM_ABILITY_LABELS[ab]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {needsFlexibleRacialBonus && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1C2D4A] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  Flexible {systemLabel} Ability Bonus (+2)
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Choose which ability score receives your +2 {systemLabel.toLowerCase()} bonus.
                </p>
              </div>
              <select
                aria-label="Flexible racial ability bonus"
                value={draft.humanBonusAbility ?? selectedClass.keyAbility}
                onChange={(e) =>
                  onChangeHumanBonusAbility(e.target.value as AbilityKey)
                }
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer"
              >
                {ABILITY_ORDER.map((ab) => (
                  <option key={ab} value={ab}>
                    +2 {SYSTEM_ABILITY_LABELS[ab]}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* All Racial Traits */}
          <div className="space-y-2.5" data-testid="racial-traits-list">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {systemLabel} Traits ({selectedRace.traits.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {selectedRace.traits.map((trait) => (
                <div
                  key={trait.name}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1C2D4A] p-3.5"
                >
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {trait.name}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {trait.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Base & INT Bonus Languages (Auto-assigned from Race + Bonus per Edition/INT) */}
          <div
            className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1C2D4A] p-4 space-y-3"
            data-testid="step1-languages-panel"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#1D5FB8] shrink-0" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                    Languages (Auto-Assigned from {systemLabel} + INT Bonus)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {languageCap.formulaLabel} (Current INT:{' '}
                    <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                      {finalIntScore}
                    </span>
                    )
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                {currentLanguages.length} / {languageCap.totalMaxLanguages} Languages
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {languageCatalog.map((lang) => {
                const isFixed = fixedLangSet.has(lang);
                const isSelected = isFixed || currentLanguages.includes(lang);
                const disabled = isFixed || (!isSelected && optionalRemaining <= 0);
                return (
                  <button
                    key={lang}
                    type="button"
                    disabled={disabled}
                    onClick={() => onToggleLanguage(lang)}
                    className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                      isFixed
                        ? 'border-emerald-600/40 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 cursor-default'
                        : isSelected
                          ? 'border-[#1D5FB8] bg-[#1D5FB8]/10 text-slate-900 dark:text-slate-100 cursor-pointer'
                          : disabled
                            ? 'border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-[#152238] text-slate-400 dark:text-slate-600 cursor-not-allowed'
                            : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500 cursor-pointer'
                    }`}
                  >
                    {isFixed ? (
                      <Lock className="w-3 h-3" />
                    ) : isSelected ? (
                      <Check className="w-3 h-3 text-[#1D5FB8]" />
                    ) : null}
                    {lang}
                    {isFixed && (
                      <span className="text-[10px] opacity-80">(Base)</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLASS SELECTION (Dropdown style + Level Selector + Level-Gated Features) */}
      <section
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden"
        data-testid="class-dropdown-card"
      >
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
            <div className="w-11 h-11 rounded-xl bg-[#1D5FB8]/10 border border-[#1D5FB8]/30 flex items-center justify-center shrink-0">
              <Swords className="w-5 h-5 text-[#1D5FB8]" />
            </div>
            <div className="min-w-0 flex-1">
              <label
                htmlFor="builder-class-select"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
              >
                Choose Class
              </label>
              <select
                id="builder-class-select"
                data-testid="class-select-dropdown"
                value={selectedClass.id}
                onChange={(e) => onSelectClass(e.target.value)}
                className="mt-1 w-full max-w-xl min-h-[44px] sm:min-h-0 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-display text-sm sm:text-lg font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1D5FB8]/40 cursor-pointer"
              >
                {classesForSystem.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} (d{c.hitDie})
                  </option>
                ))}
              </select>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                Hit Die d{selectedClass.hitDie} · Primary Ability:{' '}
                <strong className="text-slate-900 dark:text-slate-100">
                  {SYSTEM_ABILITY_LABELS[selectedClass.keyAbility]}
                </strong>
                {selectedClass.isFullCaster
                  ? ' · Full Spellcaster'
                  : selectedClass.isHalfCaster
                    ? ' · Half Spellcaster'
                    : ' · Martial Class'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label
              htmlFor="builder-level-select"
              className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Level
            </label>
            <select
              id="builder-level-select"
              data-testid="level-select-dropdown"
              value={draft.level}
              onChange={(e) => onChangeLevel(Number(e.target.value))}
              className="min-h-[44px] sm:min-h-0 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono-tabular text-sm font-bold text-slate-900 dark:text-slate-100 cursor-pointer"
            >
              {Array.from({ length: 20 }, (_, i) => i + 1).map((lvl) => (
                <option key={lvl} value={lvl}>
                  Level {lvl}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-5">
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {selectedClass.sourceBook} ({selectedClass.sourceCode})
            {draft.system !== 'pf1e' && selectedClass.subclassLabel
              ? ` · ${selectedClass.subclassLabel}`
              : ''}{' '}
            · Starting Armor: {selectedClass.armorSetup.label}.
          </p>

          {/* Subclass Selector — Strictly Level-Gated (Not Applicable to Pathfinder 1e) */}
          {draft.system !== 'pf1e' && subclassesForClass.length > 0 && (
            <div
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1C2D4A] p-4 space-y-2"
              data-testid="subclass-selector-section"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <label
                  htmlFor="builder-subclass-select"
                  className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 flex items-center gap-1.5"
                >
                  {isSubclassUnlocked ? (
                    <Sparkles className="w-3.5 h-3.5 text-[#1D5FB8]" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                  )}
                  Subclass / Archetype
                </label>
                {!isSubclassUnlocked && minSubclassLevel !== null && (
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Unlocks at Level {minSubclassLevel}
                  </span>
                )}
              </div>

              {isSubclassUnlocked ? (
                <>
                  <select
                    id="builder-subclass-select"
                    data-testid="subclass-select-dropdown"
                    value={selectedSubclass?.id ?? ''}
                    onChange={(e) => onSelectSubclass(e.target.value)}
                    className="w-full min-w-0 max-w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-900 dark:text-slate-100 cursor-pointer"
                  >
                    {subclassesForClass.map((sub) => (
                      <option key={sub.id} value={sub.id}>
                        {sub.name} ({sub.sourceCode})
                      </option>
                    ))}
                  </select>
                  {selectedSubclass && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {selectedSubclass.summary}
                    </p>
                  )}
                </>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                  {selectedClass.name} chooses a subclass at Level {minSubclassLevel}. Raise your character level to {minSubclassLevel}+ to unlock subclass selection and features.
                </p>
              )}
            </div>
          )}

          {/* Level-Gated Interactive Class Choices (Fighting Style, Weapon Mastery, Class-Level ASI/Feats <= draft.level) */}
          {gatedClass.unlockedChoices.length > 0 && (
            <div className="space-y-3" data-testid="unlocked-class-choices">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#1D5FB8]" />
                Class Feature Selections (Unlocked up to Level {draft.level})
              </h3>
              <div className="space-y-3">
                {gatedClass.unlockedChoices.map((choice) => {
                  const selectedVal = draft.selectedClassChoices?.[choice.key] ?? '';
                  const chosenOpt = choice.options.find(
                    (o) => o.value === selectedVal
                  );
                  return (
                    <div
                      key={choice.key}
                      data-testid={`class-choice-${choice.key}`}
                      className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1C2D4A] p-3.5 space-y-2"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <label
                          htmlFor={`choice-${choice.key}`}
                          className="text-xs font-bold text-slate-900 dark:text-slate-100"
                        >
                          {choice.label}
                        </label>
                        <span className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                          Level {choice.unlockLevel} Feature
                        </span>
                      </div>
                      <select
                        id={`choice-${choice.key}`}
                        value={selectedVal}
                        onChange={(e) =>
                          onChangeClassChoice(choice.key, e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-900 dark:text-slate-100 cursor-pointer"
                      >
                        <option value="">— Select Option —</option>
                        {choice.options.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {chosenOpt && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {chosenOpt.summary}
                          {chosenOpt.sourceCode ? ` (${chosenOpt.sourceCode})` : ''}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* All Unlocked Class Features (1..draft.level) */}
          <div className="space-y-2.5" data-testid="unlocked-class-features-list">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Unlocked Class Features (Level 1–{draft.level} ·{' '}
              {gatedClass.unlockedFeatures.length})
            </h3>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
              {gatedClass.unlockedFeatures.map((feat, idx) => (
                <div
                  key={`${feat.name}-${feat.level}-${idx}`}
                  className="p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {feat.name}
                    </span>
                    <span className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                      Lvl {feat.level} · {feat.source}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {feat.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Read-Only Locked Higher-Level Preview (> draft.level) */}
          {gatedClass.lockedUpcomingFeatures.length > 0 && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 overflow-hidden">
              <button
                type="button"
                onClick={() => setShowUpcomingFeatures((prev) => !prev)}
                className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  Higher-Level Features (Locked until Level {draft.level + 1}+ ·{' '}
                  {gatedClass.lockedUpcomingFeatures.length})
                </span>
                {showUpcomingFeatures ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              {showUpcomingFeatures && (
                <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-[#152238]">
                  {gatedClass.lockedUpcomingFeatures.map((f, idx) => (
                    <div
                      key={`${f.name}-${f.level}-${idx}`}
                      className="px-4 py-2.5 opacity-75"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {f.name}
                        </span>
                        <span className="font-mono-tabular text-slate-500 dark:text-slate-400">
                          Unlocks Lvl {f.level}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {f.summary}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
