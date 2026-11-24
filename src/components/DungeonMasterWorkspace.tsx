import React, { useState } from 'react';
import {
  Check,
  Copy,
  Flag,
  Link2,
  Plus,
  Sparkles,
  Swords,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { CombatTableView } from './CombatTableView';
import { HomebrewStudioView } from './HomebrewStudioView';
import type { PresetMapDefinition } from '../data/seedCharacters';
import { SYSTEM_LABELS, SYSTEM_SHORT_LABELS } from '../engine/rulesMath';
import type {
  AoETemplate,
  Campaign,
  CombatRoomState,
  GameSystem,
  HomebrewEntry,
  MapToken,
  SpellEntry,
  TerrainType,
} from '../types/ttrpg';

export type DmSectionTab = 'combat' | 'campaigns' | 'homebrew';

interface DungeonMasterWorkspaceProps {
  activeSection: DmSectionTab;
  onChangeSection: (section: DmSectionTab) => void;
  activeSystem: GameSystem;
  authorDefault: string;
  // Campaigns
  campaigns: Campaign[];
  onCreateCampaign: (payload: {
    name: string;
    system: GameSystem;
    dmName: string;
    description: string;
    status: Campaign['status'];
  }) => Promise<Campaign | null>;
  onDeleteCampaign: (id: string) => Promise<void>;
  onLaunchCampaignTable: (campaign: Campaign) => void;
  // Combat Table props
  room: CombatRoomState | null;
  connected: boolean;
  roomId: string;
  onChangeRoomId: (roomId: string) => void;
  userName: string;
  userRole: 'GM' | 'Player';
  onChangeUserRole: (role: 'GM' | 'Player') => void;
  savedMaps: PresetMapDefinition[];
  onSaveMap: (map: Omit<PresetMapDefinition, 'id'>) => Promise<void>;
  onMoveToken: (tokenId: string, x: number, y: number) => void;
  onUpsertToken: (token: MapToken) => void;
  onDeleteToken: (tokenId: string) => void;
  onPaintTerrain: (key: string, terrain: TerrainType) => void;
  onToggleFog: (key: string, hidden: boolean) => void;
  onClearFog: () => void;
  onAddAoE: (aoe: AoETemplate) => void;
  onClearAoEs: () => void;
  onLoadMapPreset: (payload: {
    name: string;
    gridCols: number;
    gridRows: number;
    terrain: Record<string, TerrainType>;
  }) => void;
  onResizeMap: (gridCols: number, gridRows: number) => void;
  onClearTerrain: () => void;
  onChangeSystem: (system: GameSystem) => void;
  onNextTurn: () => void;
  onRollInitiative: () => void;
  isDarkMode: boolean;
  // Homebrew props
  onAddHomebrewSpellToCharacter: (spell: Omit<SpellEntry, 'id'>) => void;
  onAddHomebrewWeaponToCharacter: (entry: HomebrewEntry) => void;
}

const EDITION_OPTIONS: GameSystem[] = ['5e-2014', '5e-2024', 'pf1e', 'pf2e'];

export function buildCampaignJoinUrl(inviteCode: string): string {
  if (typeof window === 'undefined') {
    return `/?join=${encodeURIComponent(inviteCode)}`;
  }
  return `${window.location.origin}/?join=${encodeURIComponent(inviteCode)}`;
}

export const DungeonMasterWorkspace: React.FC<DungeonMasterWorkspaceProps> = ({
  activeSection,
  onChangeSection,
  activeSystem,
  authorDefault,
  campaigns,
  onCreateCampaign,
  onDeleteCampaign,
  onLaunchCampaignTable,
  room,
  connected,
  roomId,
  onChangeRoomId,
  userName,
  userRole,
  onChangeUserRole,
  savedMaps,
  onSaveMap,
  onMoveToken,
  onUpsertToken,
  onDeleteToken,
  onPaintTerrain,
  onToggleFog,
  onClearFog,
  onAddAoE,
  onClearAoEs,
  onLoadMapPreset,
  onResizeMap,
  onClearTerrain,
  onChangeSystem,
  onNextTurn,
  onRollInitiative,
  isDarkMode,
  onAddHomebrewSpellToCharacter,
  onAddHomebrewWeaponToCharacter,
}) => {
  const [showCreateCampaign, setShowCreateCampaign] = useState(false);
  const [campName, setCampName] = useState('');
  const [campSystem, setCampSystem] = useState<GameSystem>(activeSystem);
  const [campDmName, setCampDmName] = useState(userName || 'Dungeon Master');
  const [campDesc, setCampDesc] = useState('');
  const [campStatus, setCampStatus] = useState<Campaign['status']>('Active');
  const [campError, setCampError] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  async function handleCopyJoinLink(campaign: Campaign) {
    const link = buildCampaignJoinUrl(campaign.inviteCode);
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = link;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(campaign.id);
    setStatusMessage(
      `Copied shareable join link for "${campaign.name}". Players can paste it in Options → Join Campaign.`
    );
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === campaign.id ? null : curr));
    }, 2200);
    window.setTimeout(() => setStatusMessage(''), 4000);
  }

  async function handleCreateCampaignSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!campName.trim()) {
      setCampError('Campaign title is required.');
      return;
    }
    setCampError('');
    const created = await onCreateCampaign({
      name: campName.trim(),
      system: campSystem,
      dmName: campDmName.trim() || 'Dungeon Master',
      description: campDesc.trim(),
      status: campStatus,
    });
    if (created) {
      setShowCreateCampaign(false);
      setCampName('');
      setCampDesc('');
      setStatusMessage(
        `Created campaign "${created.name}" with shareable join code ${created.inviteCode}.`
      );
      window.setTimeout(() => setStatusMessage(''), 4000);
    } else {
      setCampError('Could not create campaign. Please try again.');
    }
  }

  return (
    <div className="space-y-5">
      {/* Unified Dungeon Master Area Header & Section Switcher */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-rose-700 dark:text-rose-400">
            Dungeon Master Command Suite
          </p>
          <h1 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
            Dungeon Master Area
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Run tactical encounters with custom map sizes and obstacles, manage campaigns &amp; player invite links, and craft homebrew content.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Dungeon Master Sections"
          className="w-full lg:w-auto grid grid-cols-3 sm:flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 shrink-0"
        >
          {(
            [
              ['combat', 'Combat Table', 'Combat', Swords],
              ['campaigns', `Campaigns (${campaigns.length})`, `Campaigns (${campaigns.length})`, Flag],
              ['homebrew', 'Homebrew Studio', 'Homebrew', Sparkles],
            ] as const
          ).map(([id, label, shortLabel, Icon]) => {
            const active = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeSection(id)}
                className={`min-h-[42px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">{label}</span>
                <span className="sm:hidden truncate">{shortLabel}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 1: Tactical Combat Table */}
      {activeSection === 'combat' && (
        <CombatTableView
          room={room}
          connected={connected}
          roomId={roomId}
          onChangeRoomId={onChangeRoomId}
          userName={userName}
          userRole={userRole}
          onChangeUserRole={onChangeUserRole}
          savedMaps={savedMaps}
          onSaveMap={onSaveMap}
          onMoveToken={onMoveToken}
          onUpsertToken={onUpsertToken}
          onDeleteToken={onDeleteToken}
          onPaintTerrain={onPaintTerrain}
          onToggleFog={onToggleFog}
          onClearFog={onClearFog}
          onAddAoE={onAddAoE}
          onClearAoEs={onClearAoEs}
          onLoadMapPreset={onLoadMapPreset}
          onResizeMap={onResizeMap}
          onClearTerrain={onClearTerrain}
          onChangeSystem={onChangeSystem}
          onNextTurn={onNextTurn}
          onRollInitiative={onRollInitiative}
          isDarkMode={isDarkMode}
        />
      )}

      {/* Section 2: DM Campaigns & Shareable Invite Links */}
      {activeSection === 'campaigns' && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
                Campaigns You Run
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                Create campaigns, track joined players, launch each campaign&apos;s battlemap, and copy a shareable join link for players.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setCampSystem(activeSystem);
                setCampError('');
                setShowCreateCampaign(true);
              }}
              className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              New Campaign
            </button>
          </div>

          {statusMessage && (
            <div
              role="status"
              className="px-4 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-sm font-medium text-emerald-900 dark:text-emerald-200"
            >
              {statusMessage}
            </div>
          )}

          {campaigns.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
              <p className="text-base font-medium text-slate-800 dark:text-slate-200">
                You haven&apos;t created any campaigns yet.
              </p>
              <button
                type="button"
                onClick={() => setShowCreateCampaign(true)}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800"
              >
                <Plus className="w-4 h-4" />
                Create First Campaign
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {campaigns.map((camp) => {
                const joinUrl = buildCampaignJoinUrl(camp.inviteCode);
                const isCopied = copiedId === camp.id;
                const isActiveRoom = roomId === camp.roomId;

                return (
                  <article
                    key={camp.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            <strong className="text-rose-700 dark:text-rose-400">
                              {SYSTEM_SHORT_LABELS[camp.system]}
                            </strong>{' '}
                            · {camp.status} · DM: {camp.dmName}
                          </div>
                          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100 mt-0.5 truncate">
                            {camp.name}
                          </h3>
                        </div>
                        <button
                          type="button"
                          aria-label={`Delete campaign ${camp.name}`}
                          onClick={() => onDeleteCampaign(camp.id)}
                          className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-700 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {camp.description}
                      </p>

                      {/* Shareable Player Join Link Box */}
                      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200">
                            <Link2 className="w-3.5 h-3.5 text-rose-700 dark:text-rose-400" />
                            Shareable Player Join Link
                          </span>
                          <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                            Code: {camp.inviteCode}
                          </span>
                        </div>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                          <input
                            type="text"
                            readOnly
                            aria-label={`Shareable join link for ${camp.name}`}
                            value={joinUrl}
                            onFocus={(e) => e.currentTarget.select()}
                            className="flex-1 min-w-0 px-2.5 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono-tabular text-xs text-slate-700 dark:text-slate-200"
                          />
                          <button
                            type="button"
                            onClick={() => handleCopyJoinLink(camp)}
                            className={`min-h-[40px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                              isCopied
                                ? 'bg-emerald-700 text-white'
                                : 'bg-slate-900 text-white dark:bg-rose-700 hover:bg-rose-800'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                Copied Link
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copy Join Link
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Joined Players List */}
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                          <Users className="w-3.5 h-3.5 text-slate-400" />
                          <span>
                            Party Roster ({camp.players.length}{' '}
                            {camp.players.length === 1 ? 'player' : 'players'})
                          </span>
                        </div>
                        {camp.players.length === 0 ? (
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            No players have joined yet — share the invite link above.
                          </p>
                        ) : (
                          <ul className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                            {camp.players.map((pl) => (
                              <li
                                key={pl.id}
                                className="py-1.5 flex items-center justify-between gap-2"
                              >
                                <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                                  {pl.playerName}
                                  {pl.characterName ? (
                                    <span className="font-normal text-slate-500 dark:text-slate-400">
                                      {' '}
                                      · {pl.characterName}
                                    </span>
                                  ) : null}
                                </span>
                                <span className="font-mono-tabular text-[11px] text-slate-400 shrink-0">
                                  Joined {pl.joinedAt}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                        Room: {camp.roomId}
                      </span>
                      <button
                        type="button"
                        onClick={() => onLaunchCampaignTable(camp)}
                        className="min-h-[42px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1B9AF0] hover:bg-[#1484D1] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <Swords className="w-3.5 h-3.5" />
                        {isActiveRoom
                          ? 'Open Active Battlemap'
                          : 'Launch Combat Table'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Create Campaign Modal */}
          {showCreateCampaign && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Create New Campaign"
              className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 p-0 sm:p-4"
            >
              <div className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 pb-safe space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
                    Create Campaign
                  </h2>
                  <button
                    type="button"
                    aria-label="Close create campaign modal"
                    onClick={() => setShowCreateCampaign(false)}
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleCreateCampaignSubmit} className="space-y-4">
                  {campError && (
                    <p className="text-xs font-medium text-rose-700 dark:text-rose-400">
                      {campError}
                    </p>
                  )}

                  <label className="block">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      Campaign Title
                    </span>
                    <input
                      type="text"
                      required
                      value={campName}
                      onChange={(e) => setCampName(e.target.value)}
                      placeholder="e.g. Crown of the Obsidian Spire"
                      className="mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                    />
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="block">
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                        Rules Edition
                      </span>
                      <select
                        value={campSystem}
                        onChange={(e) => setCampSystem(e.target.value as GameSystem)}
                        className="mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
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
                        value={campStatus}
                        onChange={(e) =>
                          setCampStatus(e.target.value as Campaign['status'])
                        }
                        className="mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                      >
                        <option value="Active">Active</option>
                        <option value="Preparing">Preparing</option>
                        <option value="Paused">Paused</option>
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      Dungeon Master Name
                    </span>
                    <input
                      type="text"
                      value={campDmName}
                      onChange={(e) => setCampDmName(e.target.value)}
                      className="mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      Campaign Premise &amp; Notes
                    </span>
                    <textarea
                      rows={3}
                      value={campDesc}
                      onChange={(e) => setCampDesc(e.target.value)}
                      placeholder="Setting overview, starting town, house rules, or session schedule..."
                      className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                    />
                  </label>

                  <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowCreateCampaign(false)}
                      className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-5 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800"
                    >
                      Create &amp; Generate Join Link
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Section 3: Community Homebrew Studio */}
      {activeSection === 'homebrew' && (
        <HomebrewStudioView
          activeSystem={activeSystem}
          authorDefault={authorDefault}
          onAddHomebrewSpellToCharacter={onAddHomebrewSpellToCharacter}
          onAddHomebrewWeaponToCharacter={onAddHomebrewWeaponToCharacter}
        />
      )}
    </div>
  );
};
