import React, { useMemo, useState } from 'react';
import { Award, Check, Lock, Search } from 'lucide-react';
import type { ClassOption } from '../../data/characterBuilderData';
import type { AbilityScores, GameSystem } from '../../types/ttrpg';
import type { Level1SkillCapResult } from '../../engine/characterBuilder';
import {
  computeEditionSkillPreview,
  getEditionSkillCatalog,
} from '../../engine/builderWizardLogic';
import { formatSigned } from '../../engine/rulesMath';

interface BuilderSkillsStepProps {
  system: GameSystem;
  selectedClass: ClassOption;
  level: number;
  abilities: AbilityScores;
  skillCap: Level1SkillCapResult;
  selectedSkillIds: string[];
  expertiseSkillIds: string[];
  onToggleSkill: (skillId: string) => void;
  onToggleExpertise: (skillId: string) => void;
}

export const BuilderSkillsStep: React.FC<BuilderSkillsStepProps> = ({
  system,
  selectedClass,
  level,
  abilities,
  skillCap,
  selectedSkillIds,
  expertiseSkillIds,
  onToggleSkill,
  onToggleExpertise,
}) => {
  const [filterMode, setFilterMode] = useState<'all' | 'class' | 'trained'>('all');
  const [query, setQuery] = useState('');

  const classSkillIdSet = useMemo(() => {
    const ids = new Set<string>();
    for (const sk of selectedClass.classSkills) {
      ids.add(sk.id);
    }
    return ids;
  }, [selectedClass]);

  const editionCatalog = useMemo(() => {
    const base = getEditionSkillCatalog(system);
    const seen = new Set(base.map((s) => s.id));
    const extras = selectedClass.classSkills
      .filter((s) => !seen.has(s.id))
      .map((s) => ({ id: s.id, name: s.name, ability: s.ability }));
    return [...base, ...extras].sort((a, b) => a.name.localeCompare(b.name));
  }, [system, selectedClass]);

  const lockedSet = useMemo(() => new Set(skillCap.lockedSkillIds), [skillCap]);
  const bgSet = useMemo(() => new Set(skillCap.backgroundSkillIds), [skillCap]);
  const autoClassSet = useMemo(() => new Set(skillCap.autoClassSkillIds), [skillCap]);
  const selectedSet = useMemo(() => new Set(selectedSkillIds), [selectedSkillIds]);
  const expertiseSet = useMemo(() => new Set(expertiseSkillIds), [expertiseSkillIds]);

  const usedSelectablePicks = useMemo(
    () => selectedSkillIds.filter((id) => !lockedSet.has(id)).length,
    [selectedSkillIds, lockedSet]
  );

  const visibleSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    return editionCatalog.filter((sk) => {
      const isClassSkill = classSkillIdSet.has(sk.id);
      const isTrained = selectedSet.has(sk.id) || lockedSet.has(sk.id);
      if (filterMode === 'class' && !isClassSkill) return false;
      if (filterMode === 'trained' && !isTrained) return false;
      if (q && !sk.name.toLowerCase().includes(q) && !sk.ability.includes(q)) {
        return false;
      }
      return true;
    });
  }, [editionCatalog, classSkillIdSet, selectedSet, lockedSet, filterMode, query]);

  const remainingPicks = Math.max(0, skillCap.maxClassSkillPicks - usedSelectablePicks);

  return (
    <div className="space-y-5" data-testid="builder-skills-step">
      {/* Header & Edition Cap Summary */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Skill Selection
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Skills marked with <strong className="text-[#D99A32]">*</strong> are{' '}
              <strong className="text-slate-900 dark:text-slate-100">{selectedClass.name} Class Skills</strong>
              {system === 'pf1e'
                ? ' and automatically gain the +3 Class Skill bonus when trained.'
                : system === 'pf2e'
                  ? ' with automatic TEML proficiency scaling (Trained = 2 + Level).'
                  : ' eligible for your class proficiency picks.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <div className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] font-mono-tabular">
              <span className="text-slate-500 dark:text-slate-400">Selectable Picks: </span>
              <strong
                className={
                  remainingPicks === 0
                    ? 'text-[#16A34A] dark:text-[#4ADE80]'
                    : 'text-slate-900 dark:text-slate-100'
                }
              >
                {usedSelectablePicks} / {skillCap.maxClassSkillPicks}
              </strong>
            </div>

            {skillCap.maxExpertise > 0 && (
              <div className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] font-mono-tabular">
                <span className="text-slate-500 dark:text-slate-400">Expertise: </span>
                <strong className="text-slate-900 dark:text-slate-100">
                  {expertiseSkillIds.length} / {skillCap.maxExpertise}
                </strong>
              </div>
            )}
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-2.5">
          {skillCap.formulaLabel}
        </p>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1">
          <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden self-start">
            {(
              [
                ['all', `All (${editionCatalog.length})`],
                ['class', `Class Skills * (${classSkillIdSet.size})`],
                ['trained', 'Trained'],
              ] as const
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFilterMode(mode)}
                className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  filterMode === mode
                    ? 'bg-[#1A1820] text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      {/* Skills Grid / Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y divide-slate-200 dark:divide-slate-800 md:divide-y-0 md:gap-px bg-slate-200 dark:bg-slate-800">
          {visibleSkills.map((sk) => {
            const isClassSkill = classSkillIdSet.has(sk.id);
            const isLocked = lockedSet.has(sk.id);
            const isBg = bgSet.has(sk.id);
            const isAutoClass = autoClassSet.has(sk.id);
            const isTrained = isLocked || selectedSet.has(sk.id);
            const isExpert = expertiseSet.has(sk.id);

            const is5e = system === '5e-2014' || system === '5e-2024';
            const isBard = selectedClass.id.includes('bard');
            const canPickThisSkill =
              !isLocked &&
              (isTrained ||
                (remainingPicks > 0 && (!is5e || isBard || isClassSkill)));

            const preview = computeEditionSkillPreview({
              ability: sk.ability,
              isClassSkill,
              isTrained,
              isExpert,
              abilities,
              level,
              system,
            });

            return (
              <div
                key={sk.id}
                data-testid={`skill-row-${sk.id}`}
                className="bg-white dark:bg-slate-900 px-4 py-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <button
                    type="button"
                    disabled={isLocked || (!isTrained && !canPickThisSkill)}
                    aria-label={`Toggle ${sk.name}`}
                    onClick={() => onToggleSkill(sk.id)}
                    className={`w-6 h-6 rounded border flex items-center justify-center shrink-0 transition-colors ${
                      isLocked
                        ? 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-400 cursor-not-allowed'
                        : isTrained
                          ? 'bg-[#D99A32] border-[#D99A32] text-[#111014] cursor-pointer'
                          : canPickThisSkill
                            ? 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 hover:border-[#D99A32] cursor-pointer'
                            : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-40 cursor-not-allowed'
                    }`}
                  >
                    {isLocked ? (
                      <Lock className="w-3 h-3" />
                    ) : isTrained ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : null}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {sk.name}
                        {isClassSkill && (
                          <span
                            className="text-[#D99A32] font-bold ml-1"
                            title="Class Skill"
                          >
                            *
                          </span>
                        )}
                      </span>
                      <span className="text-[11px] font-mono-tabular uppercase text-slate-500 dark:text-slate-400">
                        ({sk.ability})
                      </span>
                      {isBg && (
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          · Background
                        </span>
                      )}
                      {isAutoClass && !isBg && (
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          · Class Auto
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                      {preview.breakdown}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {skillCap.maxExpertise > 0 && isTrained && (
                    <button
                      type="button"
                      onClick={() => onToggleExpertise(sk.id)}
                      disabled={
                        !isExpert &&
                        expertiseSkillIds.length >= skillCap.maxExpertise
                      }
                      title="Toggle Expertise (double proficiency)"
                      className={`px-2 py-1 rounded border text-[11px] font-semibold flex items-center gap-1 cursor-pointer disabled:opacity-40 ${
                        isExpert
                          ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                          : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Award className="w-3 h-3" />
                      Exp
                    </button>
                  )}

                  <span
                    className={`w-11 text-right font-mono-tabular text-sm font-bold ${
                      isTrained
                        ? 'text-[#16A34A] dark:text-[#4ADE80]'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {formatSigned(preview.total)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
