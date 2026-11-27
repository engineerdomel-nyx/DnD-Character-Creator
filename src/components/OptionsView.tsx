import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Link2,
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
      <section className="bg-[#152238] border border-[#263B5E] rounded-xl overflow-hidden">
        <div className="bg-[#0F1A2C] border-b border-[#263B5E] px-4 sm:px-5 py-3.5">
          <p className="text-xs font-semibold text-[#E5B85B]">
            Player &amp; Tabletop Configuration
          </p>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-[#F1F5F9] mt-0.5">
            Options &amp; Campaign Access
          </h1>
        </div>
        <div className="px-4 sm:px-5 py-3.5">
          <p className="text-sm text-[#C2D0E3]">
            Join a Dungeon Master&apos;s campaign with a shareable invite link, manage your joined campaigns, and configure your default tabletop role.
          </p>
        </div>
      </section>

      {/* Join Campaign Card */}
      <section
        id="options-join-campaign"
        className="bg-[#152238] border border-[#263B5E] rounded-xl overflow-hidden scroll-mt-20"
      >
        <div className="bg-[#0F1A2C] border-b border-[#263B5E] px-4 sm:px-5 py-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#1C2D4A] border border-[#263B5E] flex items-center justify-center shrink-0">
            <Link2 className="w-4 h-4 text-[#E5B85B]" />
          </div>
          <div>
            <h2 className="font-display text-base sm:text-lg font-bold text-[#F1F5F9]">
              Join Campaign
            </h2>
            <p className="text-xs text-[#94A8C4]">
              Enter the shareable campaign link or invite code provided by your Dungeon Master.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmitJoin} className="p-4 sm:p-5 space-y-4">
          <label className="block">
            <span className="text-xs font-medium text-[#C2D0E3]">
              Shareable Campaign Join Link or Invite Code
            </span>
            <input
              type="text"
              required
              aria-label="Shareable Campaign Join Link"
              value={joinLinkInput}
              onChange={(e) => setJoinLinkInput(e.target.value)}
              placeholder="Paste link (e.g. https://.../?join=VAELOR-5524) or code (VAELOR-5524)"
              className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#263B5E] bg-[#0B111E] font-mono-tabular text-xs sm:text-sm text-[#F1F5F9]"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-[#C2D0E3]">
                Your Player Name
              </span>
              <input
                type="text"
                value={userName}
                onChange={(e) => onChangeUserName(e.target.value)}
                placeholder="Player handle"
                className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#263B5E] bg-[#0B111E] text-sm text-[#F1F5F9]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#C2D0E3]">
                Character Joining the Party
              </span>
              <select
                aria-label="Character Joining Campaign"
                value={selectedCharId}
                onChange={(e) => setSelectedCharId(e.target.value)}
                className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#263B5E] bg-[#0B111E] text-sm text-[#F1F5F9]"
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
              className="px-3.5 py-2.5 rounded-lg bg-[#2A1622] border border-red-700/70 text-xs sm:text-sm text-red-200"
            >
              {joinError}
            </div>
          )}

          {joinedBanner && (
            <div
              role="status"
              className="px-4 py-3 rounded-lg bg-[#102E24] border border-emerald-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-2 text-xs sm:text-sm text-emerald-200">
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
                className="min-h-[40px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold whitespace-nowrap shrink-0"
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
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-[#D4A243] hover:bg-[#E5B85B] text-[#0B111E] text-sm font-bold disabled:opacity-50 transition-colors"
            >
              <UserCheck className="w-4 h-4" />
              {joining ? 'Joining Campaign...' : 'Join Campaign'}
            </button>
          </div>
        </form>
      </section>

      {/* Joined Campaigns List */}
      <section className="bg-[#152238] border border-[#263B5E] rounded-xl overflow-hidden">
        <div className="bg-[#0F1A2C] border-b border-[#263B5E] px-4 sm:px-5 py-3 flex items-center justify-between gap-2">
          <h2 className="font-display text-base sm:text-lg font-bold text-[#F1F5F9]">
            Your Joined Campaigns
          </h2>
          <span className="font-mono-tabular text-xs text-[#E5B85B]">
            {joinedCampaigns.length}{' '}
            {joinedCampaigns.length === 1 ? 'campaign' : 'campaigns'}
          </span>
        </div>

        <div className="p-4 sm:p-5">
          {joinedCampaigns.length === 0 ? (
            <p className="text-sm text-[#94A8C4]">
              You haven&apos;t joined a campaign via shareable link yet. Paste an invite link above to connect to a Dungeon Master&apos;s table.
            </p>
          ) : (
            <div className="divide-y divide-[#263B5E]">
              {joinedCampaigns.map((camp) => {
                const allowedMaps = savedMaps.filter(
                  (m) => m.campaignId === camp.id && m.visibleToPlayers !== false
                );
                return (
                  <div
                    key={camp.id}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs text-[#94A8C4]">
                        <strong className="text-[#E5B85B]">
                          {SYSTEM_SHORT_LABELS[camp.system]}
                        </strong>{' '}
                        · DM: {camp.dmName} ·{' '}
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {camp.players.length} players
                        </span>
                      </div>
                      <div className="font-semibold text-[#F1F5F9] truncate mt-0.5">
                        {camp.name}
                      </div>
                      <p className="text-xs text-[#94A8C4] truncate mt-0.5">
                        {camp.description}
                      </p>
                      <div className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1.5">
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
                      className="w-full sm:w-auto min-h-[42px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1D5FB8] hover:bg-[#2573D9] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                    >
                      <Swords className="w-3.5 h-3.5" />
                      Open Combat Table
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Tabletop Role Preferences (Light/Dark toggle removed — unified crest theme) */}
      <section
        id="options-profile-theme"
        className="bg-[#152238] border border-[#263B5E] rounded-xl overflow-hidden scroll-mt-20"
      >
        <div className="bg-[#0F1A2C] border-b border-[#263B5E] px-4 sm:px-5 py-3">
          <h2 className="font-display text-base sm:text-lg font-bold text-[#F1F5F9]">
            Tabletop Role &amp; Visibility
          </h2>
        </div>

        <div className="p-4 sm:p-5">
          <div className="rounded-lg bg-[#1C2D4A] border border-[#263B5E] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-[#F1F5F9]">
                Default Table Role
              </div>
              <div className="text-xs text-[#94A8C4]">
                Controls Fog of War &amp; GM visibility on the tactical battlemap.
              </div>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0F1A2C] border border-[#263B5E] shrink-0">
              {(['GM', 'Player'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => onChangeUserRole(r)}
                  className={`min-h-[36px] px-3.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                    userRole === r
                      ? 'bg-[#D4A243] text-[#0B111E]'
                      : 'text-[#94A8C4] hover:text-[#F1F5F9]'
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
