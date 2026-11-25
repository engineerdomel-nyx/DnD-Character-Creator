import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Link2,
  Moon,
  RefreshCw,
  Sun,
  Swords,
  Terminal,
  UserCheck,
  Users,
} from 'lucide-react';
import { SYSTEM_SHORT_LABELS } from '../engine/rulesMath';
import {
  readWindowShareLinkParams,
  type DmSectionTab,
  type ParsedShareLinkState,
  type WorkspaceTab,
} from '../engine/shareLinkParams';
import type { Campaign, CharacterSheet, TacticalMap } from '../types/ttrpg';

interface OptionsViewProps {
  initialJoinInput?: string;
  initialShareLink?: ParsedShareLinkState;
  activeTab?: WorkspaceTab;
  activeDmSection?: DmSectionTab;
  activeRoomId?: string;
  allCampaigns?: Campaign[];
  userName: string;
  onChangeUserName: (name: string) => void;
  userRole: 'GM' | 'Player';
  onChangeUserRole: (role: 'GM' | 'Player') => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  characters: CharacterSheet[];
  activeCharacterId: string;
  joinedCampaigns: Campaign[];
  savedMaps: TacticalMap[];
  onJoinCampaign: (payload: {
    joinLinkOrCode: string;
    playerName: string;
    characterId?: string;
    characterName?: string;
  }) => Promise<{ campaign?: Campaign; error?: string }>;
  onEnterJoinedCampaign: (campaign: Campaign) => void;
}

export const OptionsView: React.FC<OptionsViewProps> = ({
  initialJoinInput = '',
  initialShareLink,
  activeTab = 'options',
  activeDmSection = 'combat',
  activeRoomId = 'table-alpha',
  allCampaigns = [],
  userName,
  onChangeUserName,
  userRole,
  onChangeUserRole,
  isDarkMode,
  onToggleDarkMode,
  characters,
  activeCharacterId,
  joinedCampaigns,
  savedMaps,
  onJoinCampaign,
  onEnterJoinedCampaign,
}) => {
  const [joinLinkInput, setJoinLinkInput] = useState(initialJoinInput);
  const [selectedCharId, setSelectedCharId] = useState(
    activeCharacterId || characters[0]?.id || ''
  );
  const [joining, setJoining] = useState(false);
  const [joinError, setJoinError] = useState('');
  const [joinedBanner, setJoinedBanner] = useState<Campaign | null>(null);
  const [liveShareParams, setLiveShareParams] = useState<ParsedShareLinkState>(() =>
    readWindowShareLinkParams()
  );
  const [consoleLogCount, setConsoleLogCount] = useState(0);

  const effectiveInitialState = initialShareLink ?? liveShareParams;

  const matchedJoinCampaign = useMemo(() => {
    const code = liveShareParams.params.join?.toUpperCase();
    if (!code) return null;
    return (
      allCampaigns.find(
        (c) =>
          c.inviteCode.toUpperCase() === code ||
          c.roomId.toUpperCase() === code ||
          c.id.toUpperCase() === code
      ) ?? null
    );
  }, [allCampaigns, liveShareParams.params.join]);

  const emitDiagnosticLog = useCallback(
    (snapshot: ParsedShareLinkState, trigger: string) => {
      console.info('[Tome & Table · Options URLSearchParams]', {
        trigger,
        url: typeof window !== 'undefined' ? window.location.href : '',
        rawSearch: snapshot.rawSearch,
        rawHash: snapshot.rawHash,
        source: snapshot.source,
        monitoredParams: {
          join: snapshot.params.join,
          room: snapshot.params.room,
          tab: snapshot.params.tab,
        },
        allEntries: snapshot.allEntries,
        resolvedInitialState: effectiveInitialState.resolved,
        currentRuntimeState: {
          activeTab,
          activeDmSection,
          activeRoomId,
          userRole,
        },
      });
      setConsoleLogCount((c) => c + 1);
    },
    [activeDmSection, activeRoomId, activeTab, effectiveInitialState.resolved, userRole]
  );

  // Sync live URLSearchParams on mount and browser navigation events
  useEffect(() => {
    const refresh = (trigger: string) => {
      const next = readWindowShareLinkParams();
      setLiveShareParams(next);
      emitDiagnosticLog(next, trigger);
    };
    refresh('options-mount');

    const handleUrlChange = () => refresh('url-change');
    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);
    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
    };
  }, [emitDiagnosticLog]);

  useEffect(() => {
    if (initialJoinInput) {
      setJoinLinkInput(initialJoinInput);
    }
  }, [initialJoinInput]);

  useEffect(() => {
    if (!selectedCharId && characters.length > 0) {
      setSelectedCharId(activeCharacterId || characters[0].id);
    }
  }, [activeCharacterId, characters, selectedCharId]);

  async function handleSubmitJoin(e: React.FormEvent) {
    e.preventDefault();
    if (!joinLinkInput.trim()) {
      setJoinError('Paste a shareable campaign link or invite code first.');
      return;
    }
    setJoining(true);
    setJoinError('');
    setJoinedBanner(null);

    const chosenChar = characters.find((c) => c.id === selectedCharId);
    const result = await onJoinCampaign({
      joinLinkOrCode: joinLinkInput.trim(),
      playerName: userName.trim() || 'Adventurer',
      characterId: chosenChar?.id,
      characterName: chosenChar?.name,
    });

    setJoining(false);
    if (result.error) {
      setJoinError(result.error);
      return;
    }
    if (result.campaign) {
      setJoinedBanner(result.campaign);
      setJoinLinkInput('');
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Page Header */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5">
        <p className="text-xs font-medium text-rose-700 dark:text-rose-400">
          Player &amp; App Configuration
        </p>
        <h1 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
          Options &amp; Campaign Access
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Join a Dungeon Master&apos;s campaign with a shareable invite link, manage your joined campaigns, and configure app preferences.
        </p>
      </section>

      {/* Join Campaign Card */}
      <section
        id="options-join-campaign"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4 scroll-mt-20"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 flex items-center justify-center shrink-0">
            <Link2 className="w-5 h-5 text-rose-700 dark:text-rose-400" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              Join Campaign
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Enter the shareable campaign link (or invite code) provided by your Dungeon Master to join their party and battlemap.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmitJoin} className="space-y-4">
          <label className="block">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
              Shareable Campaign Join Link or Invite Code
            </span>
            <input
              type="text"
              required
              aria-label="Shareable Campaign Join Link"
              value={joinLinkInput}
              onChange={(e) => setJoinLinkInput(e.target.value)}
              placeholder="Paste link (e.g. https://.../?join=VAELOR-5524) or code (VAELOR-5524)"
              className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono-tabular text-xs sm:text-sm text-slate-900 dark:text-slate-100"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Your Player Name
              </span>
              <input
                type="text"
                value={userName}
                onChange={(e) => onChangeUserName(e.target.value)}
                placeholder="Player handle"
                className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Character Joining the Party
              </span>
              <select
                aria-label="Character Joining Campaign"
                value={selectedCharId}
                onChange={(e) => setSelectedCharId(e.target.value)}
                className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
              >
                {characters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({SYSTEM_SHORT_LABELS[c.system]} · Lvl {c.level})
                  </option>
                ))}
              </select>
            </label>
          </div>

          {joinError && (
            <div
              role="alert"
              className="px-3.5 py-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs sm:text-sm text-rose-800 dark:text-rose-200"
            >
              {joinError}
            </div>
          )}

          {joinedBanner && (
            <div
              role="status"
              className="px-4 py-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-2 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                <span>
                  Joined <strong>{joinedBanner.name}</strong> (
                  {SYSTEM_SHORT_LABELS[joinedBanner.system]} · DM:{' '}
                  {joinedBanner.dmName}).
                </span>
              </div>
              <button
                type="button"
                onClick={() => onEnterJoinedCampaign(joinedBanner)}
                className="min-h-[40px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold whitespace-nowrap shrink-0"
              >
                <Swords className="w-3.5 h-3.5" />
                Enter Campaign Table
              </button>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={joining}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-sm font-semibold disabled:opacity-50 transition-colors"
            >
              <UserCheck className="w-4 h-4" />
              {joining ? 'Joining Campaign...' : 'Join Campaign'}
            </button>
          </div>
        </form>
      </section>

      {/* Joined Campaigns List */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            Your Joined Campaigns
          </h2>
          <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
            {joinedCampaigns.length}{' '}
            {joinedCampaigns.length === 1 ? 'campaign' : 'campaigns'}
          </span>
        </div>

        {joinedCampaigns.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            You haven&apos;t joined a campaign via shareable link yet. Paste an invite link above to connect to a Dungeon Master&apos;s table.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {joinedCampaigns.map((camp) => {
              const allowedMaps = savedMaps.filter(
                (m) => m.campaignId === camp.id && m.visibleToPlayers !== false
              );
              return (
                <div
                  key={camp.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      <strong className="text-rose-700 dark:text-rose-400">
                        {SYSTEM_SHORT_LABELS[camp.system]}
                      </strong>{' '}
                      · DM: {camp.dmName} ·{' '}
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {camp.players.length} players
                      </span>
                    </div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100 truncate mt-0.5">
                      {camp.name}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {camp.description}
                    </p>
                    <div className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-1 flex items-center gap-1.5">
                      <Eye className="w-3 h-3 shrink-0" />
                      <span className="truncate">
                        {allowedMaps.length > 0
                          ? `DM-allowed maps (${allowedMaps.length}): ${allowedMaps
                              .map((m) => m.name)
                              .join(', ')}`
                          : 'Waiting for DM to allow campaign maps'}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onEnterJoinedCampaign(camp)}
                    className="w-full sm:w-auto min-h-[42px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-[#1B9AF0] hover:bg-rose-700 dark:hover:bg-[#1484D1] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                  >
                    <Swords className="w-3.5 h-3.5" />
                    Open Combat Table
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* General Display & Tabletop Options */}
      <section
        id="options-profile-theme"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4 scroll-mt-20"
      >
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
          App &amp; Tabletop Preferences
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Display Theme
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Switch between Light Parchment and Dark Mode.
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleDarkMode}
              className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              {isDarkMode ? (
                <>
                  <Sun className="w-4 h-4" />
                  Light Mode
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" />
                  Dark Mode
                </>
              )}
            </button>
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Default Table Role
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Controls Fog of War &amp; GM visibility on the map.
              </div>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 shrink-0">
              {(['GM', 'Player'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => onChangeUserRole(r)}
                  className={`min-h-[36px] px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    userRole === r
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Share Link & URLSearchParams Diagnostics */}
      <section
        id="options-share-diagnostics"
        aria-label="Share Link URL Parameter Diagnostics"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
              <Terminal className="w-4 h-4 text-slate-700 dark:text-slate-300" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                Share Link &amp; URLSearchParams Diagnostics
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Live readout of parsed <code className="font-mono-tabular">URLSearchParams</code> monitoring{' '}
                <code className="font-mono-tabular">join</code>, <code className="font-mono-tabular">room</code>, and{' '}
                <code className="font-mono-tabular">tab</code> plus initial state resolution.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                const refreshed = readWindowShareLinkParams();
                setLiveShareParams(refreshed);
                emitDiagnosticLog(refreshed, 'manual-refresh');
              }}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh Params
            </button>
            <button
              type="button"
              onClick={() => emitDiagnosticLog(liveShareParams, 'manual-console-log')}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-medium transition-colors"
            >
              <Terminal className="w-3.5 h-3.5" />
              Log to Console
            </button>
          </div>
        </div>

        {/* Monitored Parameters: join, room, tab */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(
            [
              {
                key: 'join',
                label: 'join',
                value: liveShareParams.params.join,
                hint: matchedJoinCampaign
                  ? `Matches "${matchedJoinCampaign.name}"`
                  : liveShareParams.params.join
                    ? 'No loaded campaign matches this code'
                    : 'Routes to Options & prefills invite code',
              },
              {
                key: 'room',
                label: 'room',
                value: liveShareParams.params.room,
                hint: `Active room: ${activeRoomId}`,
              },
              {
                key: 'tab',
                label: 'tab',
                value: liveShareParams.params.tab,
                hint: `Initial target: ${effectiveInitialState.resolved.tab}${
                  effectiveInitialState.resolved.tab === 'dm'
                    ? ` (${effectiveInitialState.resolved.dmSection})`
                    : ''
                }`,
              },
            ] as const
          ).map((item) => (
            <div
              key={item.key}
              data-testid={`diag-param-${item.key}`}
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tabular text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ?{item.label}
                </span>
                <span
                  className={`font-mono-tabular text-[11px] px-1.5 py-0.5 rounded ${
                    item.value
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                      : 'bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {item.value ? 'detected' : 'not set'}
                </span>
              </div>
              <div className="font-mono-tabular text-sm font-semibold text-slate-900 dark:text-slate-100 break-all">
                {item.value ?? '(not set)'}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {item.hint}
              </div>
            </div>
          ))}
        </div>

        {/* Initial State Resolution & Raw URLSearchParams */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Initial State Resolution
              </h3>
              <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                source: {effectiveInitialState.source}
              </span>
            </div>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
              <dt className="text-slate-500 dark:text-slate-400">Resolved Tab</dt>
              <dd className="font-mono-tabular font-medium text-slate-900 dark:text-slate-100">
                {effectiveInitialState.resolved.tab}
              </dd>
              <dt className="text-slate-500 dark:text-slate-400">DM Section</dt>
              <dd className="font-mono-tabular font-medium text-slate-900 dark:text-slate-100">
                {effectiveInitialState.resolved.dmSection}
              </dd>
              <dt className="text-slate-500 dark:text-slate-400">Resolved Room</dt>
              <dd className="font-mono-tabular font-medium text-slate-900 dark:text-slate-100 break-all">
                {effectiveInitialState.resolved.roomId}
              </dd>
              <dt className="text-slate-500 dark:text-slate-400">Resolved Role</dt>
              <dd className="font-mono-tabular font-medium text-slate-900 dark:text-slate-100">
                {effectiveInitialState.resolved.role}
              </dd>
            </dl>
            <p className="text-xs text-slate-600 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800">
              {effectiveInitialState.resolved.reason}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                All Parsed URLSearchParams ({liveShareParams.allEntries.length})
              </h3>
              <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                console logs: {consoleLogCount}
              </span>
            </div>
            <div className="font-mono-tabular text-[11px] text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-950 rounded-md px-2.5 py-1.5 border border-slate-200/80 dark:border-slate-800 break-all">
              search: {liveShareParams.rawSearch || '(empty)'}
              {liveShareParams.rawHash ? ` | hash: ${liveShareParams.rawHash}` : ''}
            </div>
            {liveShareParams.allEntries.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No query parameters present in the current URL. Open a share link such as{' '}
                <code className="font-mono-tabular">?join=VAELOR-5524&amp;room=table-alpha&amp;tab=options</code>{' '}
                to verify live parameter capture.
              </p>
            ) : (
              <div className="max-h-32 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 rounded-md border border-slate-200/80 dark:border-slate-800">
                {liveShareParams.allEntries.map((entry, idx) => (
                  <div
                    key={`${entry.key}-${idx}`}
                    className="px-2.5 py-1.5 flex items-center justify-between gap-3 text-xs font-mono-tabular"
                  >
                    <span className="font-semibold text-rose-700 dark:text-rose-400">
                      {entry.key}
                    </span>
                    <span className="text-slate-800 dark:text-slate-200 break-all text-right">
                      {entry.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
