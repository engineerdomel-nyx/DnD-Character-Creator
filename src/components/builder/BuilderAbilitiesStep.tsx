import React from 'react';
import { Dices, RefreshCw, Sparkles, Star } from 'lucide-react';
import type { ClassOption } from '../../data/characterBuilderData';
import {
  ABILITY_ORDER,
  getPointBuyBudget,
  getPointBuyCost,
  getTotalPointBuySpent,
  STANDARD_ARRAY,
  type AbilityMethod,
  type CharacterWizardDraft,
  type RolledScoreSet,
} from '../../engine/characterBuilder';
import {
  formatSigned,
  getAbilityMod,
  SYSTEM_ABILITY_LABELS,
} from '../../engine/rulesMath';
import type { AbilityKey, AbilityScores } from '../../types/ttrpg';

interface BuilderAbilitiesStepProps {
  draft: CharacterWizardDraft;
  selectedClass: ClassOption;
  editionBonuses: AbilityScores;
  finalAbilities: AbilityScores;
  rolledPool: RolledScoreSet[];
  slotAssignment: Record<AbilityKey, number>;
  onChangeMethod: (method: AbilityMethod) => void;
  onAssignSlot: (ab: AbilityKey, slotIndex: number) => void;
  onRerollAll: () => void;
  onRerollSingleSet: (idx: number) => void;
  onAutoAssignClassBest: () => void;
  onAdjustPointBuy: (ab: AbilityKey, delta: number) => void;
  onSetManualAbility: (ab: AbilityKey, score: number) => void;
}

const ABILITY_FULL_NAMES: Record<AbilityKey, string> = {
  str: 'Strength',
  dex: 'Dexterity',
  con: 'Constitution',
  int: 'Intelligence',
  wis: 'Wisdom',
  cha: 'Charisma',
};

export const BuilderAbilitiesStep: React.FC<BuilderAbilitiesStepProps> = ({
  draft,
  selectedClass,
  editionBonuses,
  finalAbilities,
  rolledPool,
  slotAssignment,
  onChangeMethod,
  onAssignSlot,
  onRerollAll,
  onRerollSingleSet,
  onAutoAssignClassBest,
  onAdjustPointBuy,
  onSetManualAbility,
}) => {
  const { budget: pbBudget, min: pbMin, max: pbMax } = getPointBuyBudget(draft.system);
  const pbSpent = getTotalPointBuySpent(draft.baseAbilities, draft.system);
  const pbRemaining = pbBudget - pbSpent;

  const isKeyAbility = (ab: AbilityKey) =>
    ab === selectedClass.keyAbility || ab === selectedClass.castingAbility;

  const poolValues =
    draft.abilityMethod === 'rolled'
      ? rolledPool.map((r) => r.total)
      : STANDARD_ARRAY;

  return (
    <div className="space-y-5" data-testid="builder-abilities-step">
      {/* Generation Method Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Ability Scores
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Important abilities for{' '}
              <strong className="text-slate-900 dark:text-slate-100">{selectedClass.name}</strong> are marked with{' '}
              <Star className="w-3 h-3 inline text-amber-500 fill-amber-500" />.
              Choose a generation method and assign your base scores below.
            </p>
          </div>

          <button
            type="button"
            onClick={onAutoAssignClassBest}
            className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5 whitespace-nowrap self-start md:self-auto cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D99A32]" />
            Optimize for {selectedClass.name}
          </button>
        </div>

        {/* Generation Method Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(
            [
              ['standard-array', 'Standard Array', '15, 14, 13, 12, 10, 8'],
              ['rolled', 'Roll 4d6 Drop Lowest', 'Reroll 1s automatically'],
              ['point-buy', 'Point Buy', `${pbBudget} pt budget`],
              ['manual', 'Manual Entry', 'Enter any scores 3–20'],
            ] as const
          ).map(([method, title, desc]) => {
            const active = draft.abilityMethod === method;
            return (
              <button
                key={method}
                type="button"
                onClick={() => onChangeMethod(method)}
                className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#D99A32] bg-[#D99A32]/8 dark:bg-[#D99A32]/15 text-slate-900 dark:text-slate-100'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{title}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{desc}</p>
              </button>
            );
          })}
        </div>

        {/* Point Buy Budget Readout */}
        {draft.abilityMethod === 'point-buy' && (
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3 flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">
              Point Buy Budget ({pbMin}–{pbMax} base range)
            </span>
            <span
              className={`font-mono-tabular font-bold text-sm ${
                pbRemaining < 0
                  ? 'text-red-500'
                  : pbRemaining === 0
                    ? 'text-[#16A34A] dark:text-[#4ADE80]'
                    : 'text-slate-900 dark:text-slate-100'
              }`}
            >
              {pbRemaining} / {pbBudget} points remaining
            </span>
          </div>
        )}

        {/* Rolled 4d6 Pool Display */}
        {draft.abilityMethod === 'rolled' && (
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <Dices className="w-4 h-4 text-[#D99A32]" />
                Rolled Pool (4d6, reroll 1s, drop lowest)
              </p>
              <button
                type="button"
                onClick={onRerollAll}
                className="px-3 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Roll All 6
              </button>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {rolledPool.map((set, idx) => (
                <div
                  key={set.id}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 text-center"
                >
                  <p className="font-mono-tabular text-lg font-bold text-slate-900 dark:text-slate-100">
                    {set.total}
                  </p>
                  <p className="text-[10px] font-mono-tabular text-slate-500 dark:text-slate-400">
                    [{set.finalDice.join(', ')}]
                  </p>
                  <button
                    type="button"
                    onClick={() => onRerollSingleSet(idx)}
                    className="mt-1 text-[10px] font-semibold text-[#D99A32] hover:underline cursor-pointer"
                  >
                    Reroll
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Ability Score Cards Grid — Bright Green Modifiers, NO Languages here */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ABILITY_ORDER.map((ab) => {
          const base = draft.baseAbilities[ab];
          const bonus = editionBonuses[ab];
          const total = finalAbilities[ab];
          const mod = getAbilityMod(total);
          const important = isKeyAbility(ab);
          const isPrimary = ab === selectedClass.keyAbility;

          return (
            <div
              key={ab}
              data-testid={`ability-card-${ab}`}
              className={`bg-white dark:bg-slate-900 border shadow-sm rounded-xl p-4 space-y-3 ${
                important
                  ? 'border-amber-500/80 ring-1 ring-amber-500/40'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      {ABILITY_FULL_NAMES[ab]}
                    </h3>
                    <span className="text-xs font-mono-tabular font-bold text-slate-500 dark:text-slate-400">
                      ({SYSTEM_ABILITY_LABELS[ab]})
                    </span>
                  </div>
                  {important && (
                    <p className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1 mt-0.5">
                      <Star className="w-3 h-3 fill-current" />
                      {isPrimary
                        ? `Key ${selectedClass.name} Ability`
                        : `${selectedClass.name} Casting Ability`}
                    </p>
                  )}
                </div>

                {/* Bright Green Modifier Readout */}
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Modifier
                  </p>
                  <p
                    data-testid={`ability-mod-${ab}`}
                    className="font-mono-tabular text-2xl font-extrabold text-[#16A34A] dark:text-[#4ADE80] leading-none mt-0.5"
                  >
                    {formatSigned(mod)}
                  </p>
                </div>
              </div>

              {/* Base Score Control */}
              <div>
                {draft.abilityMethod === 'standard-array' ||
                draft.abilityMethod === 'rolled' ? (
                  <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Base Score
                    <select
                      aria-label={`${ABILITY_FULL_NAMES[ab]} base score`}
                      value={slotAssignment[ab]}
                      onChange={(e) => onAssignSlot(ab, Number(e.target.value))}
                      className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono-tabular text-sm font-bold text-slate-900 dark:text-slate-100 cursor-pointer"
                    >
                      {poolValues.map((val, idx) => (
                        <option key={`${ab}-slot-${idx}`} value={idx}>
                          {val} (Slot #{idx + 1})
                        </option>
                      ))}
                    </select>
                  </label>
                ) : draft.abilityMethod === 'point-buy' ? (
                  <div className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] px-3 py-1.5">
                    <button
                      type="button"
                      disabled={base <= pbMin}
                      onClick={() => onAdjustPointBuy(ab, -1)}
                      className="w-8 h-8 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-bold text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                    >
                      −
                    </button>
                    <div className="text-center">
                      <p className="font-mono-tabular text-base font-bold text-slate-900 dark:text-slate-100">
                        {base}
                      </p>
                      <p className="text-[10px] font-mono-tabular text-slate-500 dark:text-slate-400">
                        Cost: {getPointBuyCost(base, draft.system)} pts
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={base >= pbMax}
                      onClick={() => onAdjustPointBuy(ab, 1)}
                      className="w-8 h-8 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-bold text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Manual Base Score (3–20)
                    <input
                      type="number"
                      min={3}
                      max={20}
                      value={base}
                      onChange={(e) =>
                        onSetManualAbility(
                          ab,
                          Math.max(3, Math.min(20, Number(e.target.value) || 10))
                        )
                      }
                      className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono-tabular text-sm font-bold text-slate-900 dark:text-slate-100"
                    />
                  </label>
                )}
              </div>

              {/* Breakdown Footer */}
              <div className="pt-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-mono-tabular">
                <span className="text-slate-500 dark:text-slate-400">
                  Base {base}
                  {bonus !== 0 ? ` ${formatSigned(bonus)} bonus` : ''}
                </span>
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  Total {total}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
