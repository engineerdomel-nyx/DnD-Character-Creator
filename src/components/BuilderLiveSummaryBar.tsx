import React from 'react';
import { Check } from 'lucide-react';
import type { ClassOption, RaceSpeciesOption } from '../data/characterBuilderData';
import { ABILITY_ORDER, type CharacterWizardDraft } from '../engine/characterBuilder';
import {
  formatSigned,
  getAbilityMod,
  SYSTEM_ABILITY_LABELS,
  SYSTEM_SHORT_LABELS,
} from '../engine/rulesMath';
import type { AbilityKey, CharacterSheet } from '../types/ttrpg';
import type { BuilderTabId } from '../engine/builderWizardLogic';

interface BuilderLiveSummaryBarProps {
  draft: CharacterWizardDraft;
  previewSheet: CharacterSheet;
  selectedClass: ClassOption;
  selectedRace: RaceSpeciesOption;
  activeTab: BuilderTabId;
  completedTabs: Partial<Record<BuilderTabId, boolean>>;
  visibleTabIds: BuilderTabId[];
  onJumpToTab: (tab: BuilderTabId) => void;
}

export const BuilderLiveSummaryBar: React.FC<BuilderLiveSummaryBarProps> = ({
  draft,
  previewSheet,
  selectedClass,
  selectedRace,
  activeTab,
  completedTabs,
  visibleTabIds,
  onJumpToTab,
}) => {
  const totalTabs = Math.max(1, visibleTabIds.length);
  const completedCount = visibleTabIds.filter((id) => Boolean(completedTabs[id])).length;
  const allComplete = completedCount >= totalTabs;
  const pct = Math.min(100, Math.round((completedCount / totalTabs) * 100));
  const progressWidthClass =
    pct >= 100
      ? 'w-full'
      : pct >= 84
        ? 'w-5/6'
        : pct >= 66
          ? 'w-2/3'
          : pct >= 50
            ? 'w-1/2'
            : pct >= 33
              ? 'w-1/3'
              : pct >= 16
                ? 'w-1/6'
                : 'w-0';

  const isKeyOrCasting = (ab: AbilityKey) =>
    ab === selectedClass.keyAbility || ab === selectedClass.castingAbility;

  return (
    <section
      aria-label="Live Character Summary"
      className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 sm:py-2.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 lg:gap-3">
        {/* Left Zone: Live Class, Level, Species & Tab Completion Progress */}
        <div className="flex flex-wrap items-center justify-between lg:justify-start gap-x-4 sm:gap-x-5 gap-y-1 min-w-0">
          <button
            type="button"
            onClick={() => onJumpToTab('species-class')}
            title="Jump to Race & Class"
            className={`group text-left rounded-md px-1.5 sm:px-2 py-1 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800/70 focus-visible:outline-2 focus-visible:outline-[#D99A32] min-w-0 cursor-pointer ${
              activeTab === 'species-class'
                ? 'bg-sky-50/70 dark:bg-sky-950/30'
                : ''
            }`}
          >
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                {previewSheet.className}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                ·
              </span>
              <span className="font-mono-tabular text-sm font-semibold text-[#D99A32] whitespace-nowrap">
                Level {draft.level}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
              <span className="whitespace-nowrap">
                {SYSTEM_SHORT_LABELS[draft.system]}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{selectedRace.name}</span>
              {draft.name.trim() && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="truncate text-slate-700 dark:text-slate-300 font-medium">
                    {draft.name.trim()}
                  </span>
                </>
              )}
            </div>
          </button>

          <div
            aria-hidden="true"
            className="hidden lg:block h-7 w-px bg-slate-200 dark:bg-slate-800 shrink-0"
          />

          {/* Step Completion Progress */}
          <button
            type="button"
            onClick={() => onJumpToTab('review')}
            title="Jump to Review & Sheet"
            className="flex flex-col items-start gap-1 rounded-md px-1.5 sm:px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors focus-visible:outline-2 focus-visible:outline-[#D99A32] shrink-0 cursor-pointer"
          >
            <div className="flex items-center gap-1.5 text-xs whitespace-nowrap">
              {allComplete && (
                <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              )}
              <span
                className={`font-mono-tabular font-semibold ${
                  allComplete
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-700 dark:text-slate-200'
                }`}
              >
                {completedCount}/{totalTabs}
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {allComplete ? 'Steps Ready' : 'Steps Completed'}
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Builder step completion"
              aria-valuenow={completedCount}
              aria-valuemin={0}
              aria-valuemax={totalTabs}
              className="w-28 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden"
            >
              <div
                className={`h-full transition-all duration-200 ${progressWidthClass} ${
                  allComplete ? 'bg-emerald-500' : 'bg-[#D99A32]'
                }`}
              />
            </div>
          </button>
        </div>

        {/* Right Zone: Live Ability Score Modifiers (Bright Green) & Final Scores */}
        <div
          role="group"
          aria-label="Live Ability Score Modifiers"
          className={`w-full lg:w-auto grid grid-cols-6 divide-x divide-slate-200 dark:divide-slate-800 rounded-lg border overflow-hidden shrink-0 ${
            activeTab === 'abilities'
              ? 'border-emerald-500/70 bg-emerald-50/30 dark:bg-emerald-950/20'
              : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1A1820]'
          }`}
        >
          {ABILITY_ORDER.map((ab) => {
            const score = previewSheet.abilities[ab];
            const mod = getAbilityMod(score);
            const signedMod = formatSigned(mod);
            const label = SYSTEM_ABILITY_LABELS[ab];
            const emphasized = isKeyOrCasting(ab);

            return (
              <button
                key={ab}
                type="button"
                onClick={() => onJumpToTab('abilities')}
                aria-label={`${label} modifier ${signedMod}, total score ${score}`}
                title={`Edit ${label} (${score} / ${signedMod})`}
                className="min-h-[44px] min-w-0 px-1 sm:min-w-[66px] sm:px-2 py-1 flex flex-col items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-emerald-500 cursor-pointer"
              >
                <span
                  className={`text-[10px] font-semibold tracking-wider leading-none ${
                    emphasized
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {label}
                  {emphasized ? '★' : ''}
                </span>
                <span className="font-mono-tabular text-sm sm:text-[15px] font-extrabold leading-tight mt-0.5 text-[#16A34A] dark:text-[#4ADE80]">
                  {signedMod}
                </span>
                <span className="font-mono-tabular text-[10px] text-slate-500 dark:text-slate-400 leading-none">
                  {score}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
