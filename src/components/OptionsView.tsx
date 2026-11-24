import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Link2,
  Moon,
  Sun,
  Swords,
  UserCheck,
  Users,
} from 'lucide-react';
import { SYSTEM_SHORT_LABELS } from '../engine/rulesMath';
import type { Campaign, CharacterSheet, TacticalMap } from '../types/ttrpg';

interface OptionsViewProps {
  initialJoinInput?: string;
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
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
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
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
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
    </div>
  );
};
