import React from 'react';
import { BookOpen, Dices, UserCheck } from 'lucide-react';
import {
  ORIGIN_FEATS_2024,
  PORTRAIT_OPTIONS,
  type BackgroundOption,
  type ClassOption,
} from '../../data/characterBuilderData';
import type { AbilityKey } from '../../types/ttrpg';
import type { CharacterWizardDraft } from '../../engine/characterBuilder';
import { SYSTEM_ABILITY_LABELS } from '../../engine/rulesMath';

interface BuilderBasicDetailsStepProps {
  draft: CharacterWizardDraft;
  backgroundsForSystem: BackgroundOption[];
  selectedBg?: BackgroundOption;
  selectedClass: ClassOption;
  onUpdateDraft: (patch: Partial<CharacterWizardDraft>) => void;
  onSelectBackground: (bgId: string) => void;
  onRollLevelHp: (level: number) => void;
}

const ALIGNMENT_OPTIONS = [
  'Lawful Good',
  'Neutral Good',
  'Chaotic Good',
  'Lawful Neutral',
  'True Neutral',
  'Chaotic Neutral',
  'Lawful Evil',
  'Neutral Evil',
  'Chaotic Evil',
];

export const BuilderBasicDetailsStep: React.FC<BuilderBasicDetailsStepProps> = ({
  draft,
  backgroundsForSystem,
  selectedBg,
  selectedClass,
  onUpdateDraft,
  onSelectBackground,
  onRollLevelHp,
}) => {
  const showRolledHp =
    draft.preferences?.hpMode === 'rolled' && draft.level > 1;

  return (
    <div className="space-y-6" data-testid="builder-details-step">
      {/* 1. Character Identity & Biographical Details */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-4 sm:p-5 space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D99A32]/10 border border-[#D99A32]/30 flex items-center justify-center shrink-0">
            <UserCheck className="w-5 h-5 text-[#D99A32]" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Basic Details
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Set your character’s name, portrait, physical profile, alignment, and origin.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-6">
            <label
              htmlFor="builder-character-name"
              className="block text-xs font-bold text-slate-900 dark:text-slate-100 mb-1"
            >
              Character Name
            </label>
            <input
              id="builder-character-name"
              data-testid="character-name-input"
              type="text"
              value={draft.name}
              onChange={(e) => onUpdateDraft({ name: e.target.value })}
              placeholder="e.g., Valeros Ironblade, Lyra Dawnstar..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
          </div>

          <div className="md:col-span-6">
            <label
              htmlFor="builder-alignment"
              className="block text-xs font-bold text-slate-900 dark:text-slate-100 mb-1"
            >
              Alignment
            </label>
            <select
              id="builder-alignment"
              value={draft.alignment}
              onChange={(e) => onUpdateDraft({ alignment: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 cursor-pointer"
            >
              {ALIGNMENT_OPTIONS.map((al) => (
                <option key={al} value={al}>
                  {al}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4">
            <label className="block text-xs font-bold text-slate-900 dark:text-slate-100 mb-1">
              Age
            </label>
            <input
              type="text"
              value={draft.age}
              onChange={(e) => onUpdateDraft({ age: e.target.value })}
              placeholder="25"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
          </div>

          <div className="md:col-span-4">
            <label className="block text-xs font-bold text-slate-900 dark:text-slate-100 mb-1">
              Height
            </label>
            <input
              type="text"
              value={draft.height}
              onChange={(e) => onUpdateDraft({ height: e.target.value })}
              placeholder="5 ft 10 in"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
          </div>

          <div className="md:col-span-4">
            <label className="block text-xs font-bold text-slate-900 dark:text-slate-100 mb-1">
              Weight
            </label>
            <input
              type="text"
              value={draft.weight}
              onChange={(e) => onUpdateDraft({ weight: e.target.value })}
              placeholder="165 lbs"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
          </div>

          <div className="md:col-span-6">
            <label className="block text-xs font-bold text-slate-900 dark:text-slate-100 mb-1">
              Deity / Faith (Optional)
            </label>
            <input
              type="text"
              value={draft.deity}
              onChange={(e) => onUpdateDraft({ deity: e.target.value })}
              placeholder={
                draft.system === 'pf2e'
                  ? 'Sarenrae, Desna, Torag...'
                  : 'Pelor, Selûne, Tymora...'
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
          </div>

          <div className="md:col-span-6">
            <label className="block text-xs font-bold text-slate-900 dark:text-slate-100 mb-1">
              Homeland / Region (Optional)
            </label>
            <input
              type="text"
              value={draft.homeland}
              onChange={(e) => onUpdateDraft({ homeland: e.target.value })}
              placeholder="Waterdeep, Absalom, Varisia..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* PF1e Favored Class Bonus */}
        {draft.system === 'pf1e' && (
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                PF1e Favored Class Bonus ({selectedClass.name})
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Gain +1 Hit Point or +1 Skill Rank at every level in your favored class.
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden shrink-0">
              <button
                type="button"
                onClick={() => onUpdateDraft({ favoredClassBonus: 'hp' })}
                className={`px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  draft.favoredClassBonus === 'hp'
                    ? 'bg-[#1A1820] text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                +1 HP / Lvl
              </button>
              <button
                type="button"
                onClick={() => onUpdateDraft({ favoredClassBonus: 'skill' })}
                className={`px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  draft.favoredClassBonus === 'skill'
                    ? 'bg-[#1A1820] text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                +1 Skill Rank / Lvl
              </button>
            </div>
          </div>
        )}

        {/* Portrait Picker */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
            Character Portrait
          </p>
          <div className="flex flex-wrap gap-2.5">
            {PORTRAIT_OPTIONS.map((p) => {
              const active = draft.portraitUrl === p.url;
              return (
                <button
                  key={p.url}
                  type="button"
                  onClick={() => onUpdateDraft({ portraitUrl: p.url })}
                  className={`flex items-center gap-2 pr-3 pl-1 py-1 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#D99A32] bg-[#D99A32]/10 text-slate-900 dark:text-slate-100'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <img
                    src={p.url}
                    alt={p.label}
                    className="w-8 h-8 rounded object-cover"
                  />
                  <span className="text-xs font-semibold">{p.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Rolled HP per Level (when Preferences HP Mode = Rolled) */}
        {showRolledHp && (
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-4 space-y-2.5">
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              <Dices className="w-4 h-4 text-[#D99A32]" />
              Rolled Hit Die per Level (d{selectedClass.hitDie})
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2">
              {Array.from({ length: draft.level - 1 }, (_, i) => i + 2).map((lvl) => (
                <div
                  key={lvl}
                  className="flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs"
                >
                  <span className="font-semibold text-slate-500 dark:text-slate-400">
                    L{lvl}
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={selectedClass.hitDie}
                    value={
                      draft.customHpByLevel?.[lvl] ??
                      Math.floor(selectedClass.hitDie / 2) + 1
                    }
                    onChange={(e) =>
                      onUpdateDraft({
                        customHpByLevel: {
                          ...(draft.customHpByLevel ?? {}),
                          [lvl]: Math.max(
                            1,
                            Math.min(selectedClass.hitDie, Number(e.target.value) || 1)
                          ),
                        },
                      })
                    }
                    className="w-10 text-center font-mono-tabular font-bold bg-transparent text-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => onRollLevelHp(lvl)}
                    className="text-[10px] font-bold text-[#D99A32] hover:underline cursor-pointer"
                  >
                    Roll
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 2. BACKGROUND & ORIGIN (Dropdown style matching Class selection + Description Underneath) */}
      {backgroundsForSystem.length > 0 && (
        <section
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden"
          data-testid="background-dropdown-card"
        >
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
              <div className="w-11 h-11 rounded-xl bg-[#D99A32]/10 border border-[#D99A32]/30 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-[#D99A32]" />
              </div>
              <div className="min-w-0 flex-1">
                <label
                  htmlFor="builder-background-select"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Choose Background & Origin
                </label>
                <select
                  id="builder-background-select"
                  data-testid="background-select-dropdown"
                  value={selectedBg?.id ?? ''}
                  onChange={(e) => onSelectBackground(e.target.value)}
                  className="mt-1 w-full max-w-xl rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-display text-lg font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#D99A32]/40 cursor-pointer"
                >
                  {backgroundsForSystem.map((bg) => (
                    <option key={bg.id} value={bg.id}>
                      {bg.name} ({bg.sourceCode})
                    </option>
                  ))}
                </select>
                {selectedBg && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                    {selectedBg.sourceBook}
                    {selectedBg.originFeat
                      ? ` · Origin Feat: ${selectedBg.originFeat}`
                      : ''}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Background Description & Grants Underneath */}
          {selectedBg && (
            <div className="p-4 sm:p-5 space-y-4">
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedBg.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {selectedBg.trainedSkills.length > 0 && (
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3">
                    <p className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Granted Skills
                    </p>
                    <p className="text-slate-900 dark:text-slate-100 font-semibold mt-1">
                      {selectedBg.trainedSkills
                        .map((s) =>
                          s
                            .split('-')
                            .map((w) => w[0].toUpperCase() + w.slice(1))
                            .join(' ')
                        )
                        .join(', ')}
                    </p>
                  </div>
                )}

                {selectedBg.toolProficiencies &&
                  selectedBg.toolProficiencies.length > 0 && (
                    <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3">
                      <p className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Tool Proficiencies
                      </p>
                      <p className="text-slate-900 dark:text-slate-100 font-semibold mt-1">
                        {selectedBg.toolProficiencies.join(', ')}
                      </p>
                    </div>
                  )}

                {selectedBg.languagesGranted && (
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3">
                    <p className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Languages Granted
                    </p>
                    <p className="text-slate-900 dark:text-slate-100 font-semibold mt-1">
                      {selectedBg.languagesGranted}
                    </p>
                  </div>
                )}

                {selectedBg.startingEquipment && (
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3">
                    <p className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Starting Equipment
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {selectedBg.startingEquipment}
                    </p>
                  </div>
                )}

                {selectedBg.featureName && (
                  <div className="md:col-span-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3">
                    <p className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Background Feature: {selectedBg.featureName}
                    </p>
                  </div>
                )}
              </div>

              {/* 5.5e (2024) Origin Ability Score Spread & Custom Origin Feat */}
              {draft.system === '5e-2024' && selectedBg.abilityOptions.length >= 2 && (
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-4 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      2024 Background Ability Score Bonuses
                    </p>
                    <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => onUpdateDraft({ bgAbilitySpread: '2-1' })}
                        className={`px-3 py-1 text-xs font-semibold cursor-pointer ${
                          (draft.bgAbilitySpread ?? '2-1') === '2-1'
                            ? 'bg-[#1A1820] text-white'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        +2 / +1
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateDraft({ bgAbilitySpread: '1-1-1' })}
                        className={`px-3 py-1 text-xs font-semibold cursor-pointer ${
                          draft.bgAbilitySpread === '1-1-1'
                            ? 'bg-[#1A1820] text-white'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        +1 / +1 / +1
                      </button>
                    </div>
                  </div>

                  {(draft.bgAbilitySpread ?? '2-1') === '2-1' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="text-xs text-slate-500 dark:text-slate-400">
                        +2 Ability
                        <select
                          value={draft.bgPrimaryAbility ?? selectedBg.abilityOptions[0]}
                          onChange={(e) =>
                            onUpdateDraft({
                              bgPrimaryAbility: e.target.value as AbilityKey,
                            })
                          }
                          className="mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer"
                        >
                          {selectedBg.abilityOptions.map((ab) => (
                            <option key={ab} value={ab}>
                              +2 {SYSTEM_ABILITY_LABELS[ab]}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="text-xs text-slate-500 dark:text-slate-400">
                        +1 Ability
                        <select
                          value={
                            draft.bgSecondaryAbility ??
                            selectedBg.abilityOptions.find(
                              (a) => a !== (draft.bgPrimaryAbility ?? selectedBg.abilityOptions[0])
                            ) ??
                            selectedBg.abilityOptions[1]
                          }
                          onChange={(e) =>
                            onUpdateDraft({
                              bgSecondaryAbility: e.target.value as AbilityKey,
                            })
                          }
                          className="mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer"
                        >
                          {selectedBg.abilityOptions
                            .filter(
                              (ab) =>
                                ab !==
                                (draft.bgPrimaryAbility ?? selectedBg.abilityOptions[0])
                            )
                            .map((ab) => (
                              <option key={ab} value={ab}>
                                +1 {SYSTEM_ABILITY_LABELS[ab]}
                              </option>
                            ))}
                        </select>
                      </label>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Applies +1 to each of:{' '}
                      <strong className="text-slate-900 dark:text-slate-100">
                        {selectedBg.abilityOptions
                          .slice(0, 3)
                          .map((a) => SYSTEM_ABILITY_LABELS[a])
                          .join(', ')}
                      </strong>
                      .
                    </p>
                  )}

                  {selectedBg.originFeat === 'Choose Any Origin Feat' && (
                    <label className="block text-xs text-slate-500 dark:text-slate-400 pt-1">
                      Select Origin Feat (2014→2024 Compatibility)
                      <select
                        value={draft.customOriginFeat ?? 'Alert'}
                        onChange={(e) =>
                          onUpdateDraft({ customOriginFeat: e.target.value })
                        }
                        className="mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer"
                      >
                        {ORIGIN_FEATS_2024.map((feat) => (
                          <option key={feat.name} value={feat.name}>
                            {feat.name} — {feat.summary}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                </div>
              )}

              {/* PF2e Background Ability Boost */}
              {draft.system === 'pf2e' && selectedBg.abilityOptions.length > 0 && (
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    PF2e Background Ability Boost (+2)
                  </span>
                  <select
                    value={draft.bgPrimaryAbility ?? selectedBg.abilityOptions[0]}
                    onChange={(e) =>
                      onUpdateDraft({
                        bgPrimaryAbility: e.target.value as AbilityKey,
                      })
                    }
                    className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer"
                  >
                    {selectedBg.abilityOptions.map((ab) => (
                      <option key={ab} value={ab}>
                        +2 {SYSTEM_ABILITY_LABELS[ab]}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
