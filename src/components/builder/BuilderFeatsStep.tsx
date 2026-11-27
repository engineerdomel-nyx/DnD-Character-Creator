import React from 'react';
import { Award, Shield } from 'lucide-react';
import type { GameSystem } from '../../types/ttrpg';
import {
  getEligibleFeatsForSlot,
  type FeatAllocationResult,
} from '../../engine/builderWizardLogic';
import { ALL_FEAT_OPTIONS } from '../../data/featsData';

interface BuilderFeatsStepProps {
  system: GameSystem;
  allocation: FeatAllocationResult;
  selectedFeats: string[];
  onChangeFeatSlot: (slotIndex: number, featId: string) => void;
}

export const BuilderFeatsStep: React.FC<BuilderFeatsStepProps> = ({
  system,
  allocation,
  selectedFeats,
  onChangeFeatSlot,
}) => {
  return (
    <div className="space-y-5" data-testid="builder-feats-step">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Award className="w-5 h-5 text-[#1D5FB8]" />
              Feat Selection
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {allocation.explanation}
            </p>
          </div>
          <span className="text-xs font-mono-tabular font-semibold text-slate-500 dark:text-slate-400">
            {selectedFeats.filter(Boolean).length} / {allocation.standaloneSlots.length} selected
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {allocation.standaloneSlots.map((slot, idx) => {
          const eligible = getEligibleFeatsForSlot(system, slot);
          const chosenId = selectedFeats[idx] ?? '';
          const chosenFeat = ALL_FEAT_OPTIONS.find(
            (f) => f.id === chosenId || f.name === chosenId
          );

          return (
            <section
              key={slot.slotKey}
              data-testid={`feat-slot-${idx}`}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden"
            >
              {/* Dropdown Header matching Class selection style */}
              <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                  <div className="w-10 h-10 rounded-lg bg-[#1D5FB8]/10 border border-[#1D5FB8]/30 flex items-center justify-center shrink-0">
                    <Shield className="w-5 h-5 text-[#1D5FB8]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {slot.label} · {slot.sourceReason}
                    </p>
                    <select
                      aria-label={slot.label}
                      data-testid={`feat-select-${idx}`}
                      value={chosenFeat?.id ?? ''}
                      onChange={(e) => onChangeFeatSlot(idx, e.target.value)}
                      className="mt-1 w-full max-w-xl rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1D5FB8]/40 cursor-pointer"
                    >
                      <option value="">— Choose a Feat —</option>
                      {eligible.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name} ({f.category})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {chosenFeat && (
                  <div className="text-right shrink-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {chosenFeat.category} Feat
                    </p>
                    {chosenFeat.sourceBook && (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {chosenFeat.sourceBook}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Selected Feat Description Underneath */}
              <div className="p-4 sm:p-5 bg-slate-50/70 dark:bg-slate-800/40">
                {chosenFeat ? (
                  <div className="space-y-2">
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {chosenFeat.summary}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                      {chosenFeat.prerequisites && (
                        <span>
                          <strong className="text-slate-900 dark:text-slate-100">
                            Prerequisites:
                          </strong>{' '}
                          {chosenFeat.prerequisites}
                        </span>
                      )}
                      {chosenFeat.hpPerLevelBonus && (
                        <span className="font-mono-tabular text-[#16A34A] dark:text-[#4ADE80] font-semibold">
                          +{chosenFeat.hpPerLevelBonus} HP / level
                        </span>
                      )}
                      {chosenFeat.acBonus && (
                        <span className="font-mono-tabular text-[#16A34A] dark:text-[#4ADE80] font-semibold">
                          +{chosenFeat.acBonus} AC
                        </span>
                      )}
                      {chosenFeat.initiativeBonus && (
                        <span className="font-mono-tabular text-[#16A34A] dark:text-[#4ADE80] font-semibold">
                          +{chosenFeat.initiativeBonus} Initiative
                        </span>
                      )}
                      {chosenFeat.abilityBonus && (
                        <span className="font-mono-tabular text-[#16A34A] dark:text-[#4ADE80] font-semibold">
                          {Object.entries(chosenFeat.abilityBonus)
                            .map(([k, v]) => `+${v} ${k.toUpperCase()}`)
                            .join(', ')}
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                    Select a feat from the dropdown above to inspect its rules, prerequisites, and mechanical bonuses.
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
