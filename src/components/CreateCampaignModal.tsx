import React, { useMemo, useState } from 'react';
import { BookOpen, Check, Layers, Map as MapIcon, Search, Sparkles, X } from 'lucide-react';
import { CAMPAIGN_MODULES } from '../data/campaignModulesData';
import {
  getCompatibleModuleCounts,
  isCrossEditionModule,
  isModuleCompatibleWithSystem,
  searchCampaignModules,
  type ModuleCompatibilityFilter,
} from '../engine/campaignModules';
import {
  coerceXpProgressionForSystem,
  getDefaultXpProgression,
  getXpProgressionOptions,
} from '../engine/experienceProgression';
import { SYSTEM_LABELS, SYSTEM_SHORT_LABELS } from '../engine/rulesMath';
import type {
  Campaign,
  CampaignModuleEntry,
  CampaignSourceType,
  ExperienceProgression,
  GameSystem,
} from '../types/ttrpg';

export interface CreateCampaignPayload {
  name: string;
  system: GameSystem;
  dmName: string;
  tableRole: 'GM' | 'Player';
  description: string;
  status: Campaign['status'];
  experienceProgression: ExperienceProgression;
  campaignType: CampaignSourceType;
  moduleId?: string;
  moduleTitle?: string;
  modulePublisher?: string;
  moduleLevelRange?: string;
  moduleSupportedSystems?: GameSystem[];
}

interface CreateCampaignModalProps {
  defaultSystem: GameSystem;
  defaultDmName: string;
  userRole: 'GM' | 'Player';
  onChangeUserRole: (role: 'GM' | 'Player') => void;
  onClose: () => void;
  onCreate: (payload: CreateCampaignPayload) => Promise<Campaign | null>;
}

const EDITION_OPTIONS: GameSystem[] = ['5e-2014', '5e-2024', 'pf1e', 'pf2e'];

export const CreateCampaignModal: React.FC<CreateCampaignModalProps> = ({
  defaultSystem,
  defaultDmName,
  userRole,
  onChangeUserRole,
  onClose,
  onCreate,
}) => {
  const [campaignType, setCampaignType] =
    useState<CampaignSourceType>('module');
  const [system, setSystem] = useState<GameSystem>(defaultSystem);
  const [status, setStatus] = useState<Campaign['status']>('Active');
  const [experienceProgression, setExperienceProgression] =
    useState<ExperienceProgression>(() => getDefaultXpProgression(defaultSystem));
  const [dmName, setDmName] = useState(defaultDmName || 'Dungeon Master');
  const [tableRole, setTableRole] = useState<'GM' | 'Player'>(userRole);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [moduleQuery, setModuleQuery] = useState('');
  const [compatibility, setCompatibility] =
    useState<ModuleCompatibilityFilter>('all');
  const [selectedModule, setSelectedModule] =
    useState<CampaignModuleEntry | null>(null);
  const [moduleNotice, setModuleNotice] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const xpOptions = useMemo(() => getXpProgressionOptions(system), [system]);
  const selectedXpOption =
    xpOptions.find((opt) => opt.id === experienceProgression) ?? xpOptions[0];

  const counts = useMemo(
    () => getCompatibleModuleCounts(CAMPAIGN_MODULES, system),
    [system]
  );

  const matchingModules = useMemo(
    () =>
      searchCampaignModules(CAMPAIGN_MODULES, {
        system,
        query: moduleQuery,
        compatibility,
      }),
    [system, moduleQuery, compatibility]
  );

  function handleChangeSystem(nextSystem: GameSystem) {
    setSystem(nextSystem);
    setExperienceProgression((prev) =>
      coerceXpProgressionForSystem(nextSystem, prev)
    );
    setError('');
    if (
      selectedModule &&
      !isModuleCompatibleWithSystem(selectedModule, nextSystem)
    ) {
      const prevTitle = selectedModule.title;
      setSelectedModule(null);
      setModuleNotice(
        `"${prevTitle}" is not available for ${SYSTEM_LABELS[nextSystem]} — select a compatible module below.`
      );
      if (name === prevTitle) {
        setName('');
        setDescription('');
      }
    } else {
      setModuleNotice('');
    }
  }

  function handleSelectModule(mod: CampaignModuleEntry) {
    setSelectedModule(mod);
    setModuleNotice('');
    setError('');
    setName(mod.title);
    setDescription(
      `Module: ${mod.title} (${mod.publisher} · ${mod.setting} · ${mod.levelRange}). ${mod.summary}`
    );
  }

  function handleChangeCampaignType(nextType: CampaignSourceType) {
    setCampaignType(nextType);
    setError('');
    setModuleNotice('');
    if (nextType === 'homebrew' && selectedModule) {
      if (name === selectedModule.title) {
        setName('');
        setDescription('');
      }
      setSelectedModule(null);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (campaignType === 'module' && !selectedModule) {
      setError(
        'Select a compatible campaign module above, or switch to Homebrew Campaign.'
      );
      return;
    }
    if (!name.trim()) {
      setError('Campaign title is required.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      onChangeUserRole(tableRole);
      const created = await onCreate({
        name: name.trim(),
        system,
        dmName: dmName.trim() || 'Dungeon Master',
        tableRole,
        description: description.trim(),
        status,
        experienceProgression: coerceXpProgressionForSystem(
          system,
          experienceProgression
        ),
        campaignType,
        ...(campaignType === 'module' && selectedModule
          ? {
              moduleId: selectedModule.id,
              moduleTitle: selectedModule.title,
              modulePublisher: selectedModule.publisher,
              moduleLevelRange: selectedModule.levelRange,
              moduleSupportedSystems: selectedModule.supportedSystems,
            }
          : {}),
      });
      if (!created) {
        setError('Could not create campaign. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Create New Campaign"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1A1820] p-0 sm:p-4"
    >
      <div className="w-full max-w-2xl max-h-[92dvh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 pb-safe space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
              Create Campaign
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Choose an official or cross-edition campaign module, or build a custom homebrew campaign.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close create campaign modal"
            onClick={onClose}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Source Toggle: Published Module vs Homebrew Campaign */}
          <div className="space-y-1.5">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Campaign Source
            </span>
            <div
              role="radiogroup"
              aria-label="Campaign Source"
              className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-800"
            >
              <button
                type="button"
                role="radio"
                aria-checked={campaignType === 'module'}
                onClick={() => handleChangeCampaignType('module')}
                className={`min-h-[42px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  campaignType === 'module'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>Published Module</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={campaignType === 'homebrew'}
                onClick={() => handleChangeCampaignType('homebrew')}
                className={`min-h-[42px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  campaignType === 'homebrew'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>Homebrew Campaign</span>
              </button>
            </div>
          </div>

          {/* Edition & Status Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Rules Edition
              </span>
              <select
                aria-label="Rules Edition"
                value={system}
                onChange={(e) =>
                  handleChangeSystem(e.target.value as GameSystem)
                }
                className="mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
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
                Status
              </span>
              <select
                aria-label="Campaign Status"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as Campaign['status'])
                }
                className="mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="Active">Active</option>
                <option value="Preparing">Preparing</option>
                <option value="Paused">Paused</option>
              </select>
            </label>
          </div>

          {/* Experience Gain Progression Selector (Edition Core Rules) */}
          <div
            data-testid="campaign-xp-progression-section"
            className="space-y-1.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Experience Gain Progression ({SYSTEM_SHORT_LABELS[system]} Core Rules)
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {selectedXpOption?.ruleSummary}
              </span>
            </div>
            <div
              role="radiogroup"
              aria-label="Experience Gain Progression"
              className={`grid gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 ${
                xpOptions.length === 2 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'
              }`}
            >
              {xpOptions.map((opt) => {
                const active = experienceProgression === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    data-testid={`xp-progression-${opt.id}`}
                    onClick={() => setExperienceProgression(opt.id)}
                    className={`min-h-[38px] px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-[#D99A32] dark:text-[#111014]'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Edition-Filtered Campaign Module Search (Only when NOT Homebrew) */}
          {campaignType === 'module' && (
            <section
              aria-label="Campaign Module Search"
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1A1820] p-3.5 sm:p-4 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                  <BookOpen className="w-3.5 h-3.5 text-rose-700 dark:text-rose-400 shrink-0" />
                  <span>
                    Compatible Modules for {SYSTEM_LABELS[system]}
                  </span>
                </div>
                <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                  {counts.total} compatible ({counts.exclusive} exclusive ·{' '}
                  {counts.crossEdition} cross-edition)
                </span>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  aria-label="Search Campaign Modules"
                  value={moduleQuery}
                  onChange={(e) => setModuleQuery(e.target.value)}
                  placeholder={`Search ${SYSTEM_SHORT_LABELS[system]} & cross-edition modules by title, setting, or theme...`}
                  className="w-full min-h-[42px] pl-9 pr-9 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                />
                {moduleQuery && (
                  <button
                    type="button"
                    aria-label="Clear module search"
                    onClick={() => setModuleQuery('')}
                    className="w-7 h-7 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 absolute right-1.5 top-1/2 -translate-y-1/2"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Compatibility Scope Filter */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['all', `All Compatible (${counts.total})`],
                    [
                      'exclusive',
                      `${SYSTEM_SHORT_LABELS[system]} Only (${counts.exclusive})`,
                    ],
                    ['cross-edition', `Cross-Edition (${counts.crossEdition})`],
                  ] as [ModuleCompatibilityFilter, string][]
                ).map(([key, label]) => {
                  const active = compatibility === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCompatibility(key)}
                      className={`min-h-[34px] sm:min-h-[30px] px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-rose-700 text-white'
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {moduleNotice && (
                <p
                  role="status"
                  className="text-xs font-medium text-amber-800 dark:text-amber-300"
                >
                  {moduleNotice}
                </p>
              )}

              {/* Results List */}
              <div className="max-h-56 sm:max-h-64 overflow-y-auto rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
                {matchingModules.length === 0 ? (
                  <div className="p-4 text-center space-y-2">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      No {SYSTEM_LABELS[system]}-compatible modules match &ldquo;
                      {moduleQuery}&rdquo;. Modules exclusive to other editions are automatically hidden.
                    </p>
                    {moduleQuery && (
                      <button
                        type="button"
                        onClick={() => setModuleQuery('')}
                        className="text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline"
                      >
                        Reset search
                      </button>
                    )}
                  </div>
                ) : (
                  matchingModules.map((mod) => {
                    const isSelected = selectedModule?.id === mod.id;
                    const cross = isCrossEditionModule(mod);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSelectModule(mod)}
                        className={`w-full text-left px-3 py-2.5 transition-colors flex items-start justify-between gap-2.5 ${
                          isSelected
                            ? 'bg-rose-50/80 dark:bg-rose-950/40'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span
                              className={`text-sm font-semibold ${
                                isSelected
                                  ? 'text-rose-900 dark:text-rose-200'
                                  : 'text-slate-900 dark:text-slate-100'
                              }`}
                            >
                              {mod.title}
                            </span>
                            <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                              {mod.levelRange}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                            <span>{mod.publisher}</span>
                            <span aria-hidden="true">·</span>
                            <span>{mod.setting}</span>
                            <span aria-hidden="true">·</span>
                            {cross ? (
                              <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                                <Layers className="w-3 h-3 shrink-0" />
                                Cross-Edition:{' '}
                                {mod.supportedSystems
                                  .map((s) => SYSTEM_SHORT_LABELS[s])
                                  .join(' / ')}
                              </span>
                            ) : (
                              <span className="font-medium text-rose-700 dark:text-rose-400">
                                {SYSTEM_SHORT_LABELS[mod.supportedSystems[0]]}{' '}
                                Only
                              </span>
                            )}
                            {mod.books && mod.books.length > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono-tabular text-slate-700 dark:text-slate-300">
                                  {mod.books.length}{' '}
                                  {mod.books.length === 1 ? 'book' : 'books'}
                                </span>
                              </>
                            )}
                            {mod.mapFolios && mod.mapFolios.length > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono-tabular text-sky-700 dark:text-sky-400">
                                  {mod.mapFolios.reduce(
                                    (sum, f) => sum + f.maps.length,
                                    0
                                  )}{' '}
                                  folio{' '}
                                  {mod.mapFolios.reduce(
                                    (sum, f) => sum + f.maps.length,
                                    0
                                  ) === 1
                                    ? 'map'
                                    : 'maps'}
                                </span>
                              </>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                            {mod.summary}
                          </p>
                        </div>

                        <span
                          className={`mt-0.5 w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 border ${
                            isSelected
                              ? 'bg-rose-700 border-rose-700 text-white'
                              : 'border-slate-300 dark:border-slate-700 text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    );
                  })
                )}
              </div>

              {selectedModule && (
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-2.5">
                  <div className="text-xs text-emerald-800 dark:text-emerald-300 flex items-center justify-between gap-2">
                    <span className="truncate">
                      Selected module: <strong>{selectedModule.title}</strong> (
                      {selectedModule.levelRange})
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedModule(null)}
                      className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline shrink-0"
                    >
                      Clear
                    </button>
                  </div>

                  {selectedModule.books && selectedModule.books.length > 0 && (
                    <div className="space-y-1">
                      <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        Included Campaign Books ({selectedModule.books.length})
                      </div>
                      <ol className="space-y-1 text-xs text-slate-700 dark:text-slate-300 max-h-32 overflow-y-auto pr-1">
                        {selectedModule.books.map((bk) => (
                          <li
                            key={bk.volumeNumber}
                            className="flex items-baseline justify-between gap-2"
                          >
                            <span className="truncate">
                              <span className="font-mono-tabular text-slate-400 mr-1.5">
                                {bk.volumeNumber}.
                              </span>
                              <span className="font-medium">{bk.title}</span>
                            </span>
                            <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                              {bk.levelRange}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {selectedModule.mapFolios &&
                    selectedModule.mapFolios.length > 0 && (
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-400">
                          <MapIcon className="w-3 h-3 shrink-0" />
                          <span>
                            Associated Map Folios (Auto-Added to Campaign Maps)
                          </span>
                        </div>
                        <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                          {selectedModule.mapFolios.map((folio) => (
                            <li key={folio.id} className="space-y-0.5">
                              <div className="font-medium text-slate-900 dark:text-slate-100">
                                {folio.title}{' '}
                                <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                                  ({folio.maps.length}{' '}
                                  {folio.maps.length === 1 ? 'map' : 'maps'})
                                </span>
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                {folio.maps.map((m) => m.name).join(' · ')}
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>
              )}
            </section>
          )}

          {error && (
            <p
              role="alert"
              className="text-xs font-medium text-rose-700 dark:text-rose-400"
            >
              {error}
            </p>
          )}

          <label className="block">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Campaign Title
            </span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={
                campaignType === 'module'
                  ? 'Auto-filled when you pick a module (or customize)...'
                  : 'e.g. Crown of the Obsidian Spire'
              }
              className="mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
            />
          </label>

          {/* DM Profile & Table Role (Available exclusively when DM creates a campaign) */}
          <section
            data-testid="create-campaign-profile-role"
            className="rounded-xl border border-[#363140] bg-[#1A1820] overflow-hidden"
          >
            <div className="bg-[#111014] border-b border-[#363140] px-3.5 py-2.5">
              <h3 className="font-display text-xs sm:text-sm font-bold text-[#E8B95C]">
                Profile &amp; Table Role
              </h3>
              <p className="text-[11px] text-[#A99E8D] mt-0.5">
                Configure your Dungeon Master display name and default tabletop visibility role for this campaign.
              </p>
            </div>
            <div className="p-3.5 space-y-3">
              <label className="block">
                <span className="text-xs font-medium text-[#D4C8B4]">
                  Dungeon Master Display Name
                </span>
                <input
                  type="text"
                  aria-label="Dungeon Master Display Name"
                  value={dmName}
                  onChange={(e) => setDmName(e.target.value)}
                  className="mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-[#363140] bg-[#242129] text-sm text-[#F1E8D8]"
                />
              </label>

              <div className="rounded-lg bg-[#242129] border border-[#363140] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div>
                  <div className="text-xs sm:text-sm font-semibold text-[#F1E8D8]">
                    Default Table Role
                  </div>
                  <div className="text-[11px] text-[#A99E8D]">
                    Controls Fog of War &amp; GM visibility on the tactical battlemap.
                  </div>
                </div>
                <div
                  role="radiogroup"
                  aria-label="Default Table Role"
                  className="flex items-center gap-1 p-1 rounded-lg bg-[#111014] border border-[#363140] shrink-0"
                >
                  {(['GM', 'Player'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      role="radio"
                      aria-checked={tableRole === r}
                      onClick={() => {
                        setTableRole(r);
                        onChangeUserRole(r);
                      }}
                      className={`min-h-[36px] px-3.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                        tableRole === r
                          ? 'bg-[#D99A32] text-[#111014]'
                          : 'text-[#A99E8D] hover:text-[#F1E8D8]'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <label className="block">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Campaign Premise &amp; Notes
            </span>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Setting overview, starting town, house rules, or session schedule..."
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
            />
          </label>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-5 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800 disabled:opacity-50"
            >
              {submitting ? 'Creating...' : 'Create & Generate Join Link'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
