import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  LayoutGrid,
  Link2,
  Printer,
  Swords,
  UserCheck,
  Users,
} from 'lucide-react';
import { SYSTEM_SHORT_LABELS } from '../engine/rulesMath';
import {
  GildedCorners,
  MYTHOS_REALM_ART,
  RealmBannerBackdrop,
} from './OrnateFrameAccents';
import type { Campaign, CharacterSheet, TacticalMap } from '../types/ttrpg';

interface OptionsViewProps {
  initialJoinInput?: string;
  userName: string;
  onChangeUserName: (name: string) => void;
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
  onOpenCustomSheetWindow: () => void;
}

export const OptionsView: React.FC<OptionsViewProps> = ({
  initialJoinInput = '',
  userName,
  onChangeUserName,
  characters,
  activeCharacterId,
  joinedCampaigns,
  savedMaps,
  onJoinCampaign,
  onEnterJoinedCampaign,
  onOpenCustomSheetWindow,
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
      <section className="mf-card rounded-xl overflow-hidden">
        <div className="relative border-b border-[#D99A32]/35 px-4 sm:px-5 py-4 sm:py-5 overflow-hidden">
          <RealmBannerBackdrop
            imageSrc={MYTHOS_REALM_ART.forgeOptions}
            tone="gold"
            variant="header"
            objectPosition="object-right"
          />
          <GildedCorners tone="gold" size="sm" />
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2CA74] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
              ◆ Player &amp; Tabletop Configuration
            </p>
            <h1 className="font-display text-xl sm:text-2xl font-bold mf-title-gold mt-0.5">
              Options &amp; Campaign Access
            </h1>
            <p className="text-sm text-[#E5DAC6] mt-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
              Join a Dungeon Master&apos;s campaign with a shareable invite link, manage your joined campaigns, or design a printable Custom Character Sheet.
            </p>
          </div>
        </div>
      </section>

      {/* Custom Character Sheet Launcher Card */}
      <section
        id="options-custom-sheet"
        className="mf-card rounded-xl overflow-hidden scroll-mt-20"
      >
        <GildedCorners tone="gold" size="sm" />
        <div className="tt-block-header px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#2E2110] border border-[#E8B95C]/70 shadow-[0_0_16px_rgba(217,154,50,0.32)] flex items-center justify-center shrink-0">
              <LayoutGrid className="w-4 h-4 text-[#FCE4A6]" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base sm:text-lg font-bold text-[#F6EEE0]">
                Custom Character Sheet
              </h2>
              <p className="text-xs text-[#B5A996]">
                Open the dedicated printable sheet window to arrange widget blocks (4×1, 4×2, 2×4, etc.) and drag corners to resize.
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="open-custom-character-sheet-btn"
            onClick={onOpenCustomSheetWindow}
            className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4 shrink-0" />
            Open Custom Character Sheet
          </button>
        </div>
        <div className="px-4 sm:px-5 py-3.5 text-xs sm:text-sm text-[#DFD3BF]">
          Add, snap, resize, and edit every character sheet section directly on a live printable sheet preview, then save, export JSON, or print.
        </div>
      </section>

      {/* Join Campaign Card */}
      <section
        id="options-join-campaign"
        className="mf-card rounded-xl overflow-hidden scroll-mt-20"
      >
        <GildedCorners tone="violet" size="sm" />
        <div className="tt-block-header px-4 sm:px-5 py-3.5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#2A1548] border border-[#B587EC]/70 shadow-[0_0_16px_rgba(147,91,212,0.38)] flex items-center justify-center shrink-0">
            <Link2 className="w-4 h-4 text-[#E4D2FA]" />
          </div>
          <div>
            <h2 className="font-display text-base sm:text-lg font-bold text-[#F6EEE0]">
              Join Campaign
            </h2>
            <p className="text-xs text-[#B5A996]">
              Enter the shareable campaign link or invite code provided by your Dungeon Master.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmitJoin} className="p-4 sm:p-5 space-y-4">
          <label className="block">
            <span className="text-xs font-medium text-[#D4C8B4]">
              Shareable Campaign Join Link or Invite Code
            </span>
            <input
              type="text"
              required
              aria-label="Shareable Campaign Join Link"
              value={joinLinkInput}
              onChange={(e) => setJoinLinkInput(e.target.value)}
              placeholder="Paste link (e.g. https://.../?join=VAELOR-5524) or code (VAELOR-5524)"
              className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#363140] bg-[#111014] font-mono-tabular text-xs sm:text-sm text-[#F1E8D8]"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-[#D4C8B4]">
                Your Player Name
              </span>
              <input
                type="text"
                value={userName}
                onChange={(e) => onChangeUserName(e.target.value)}
                placeholder="Player handle"
                className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#363140] bg-[#111014] text-sm text-[#F1E8D8]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#D4C8B4]">
                Character Joining the Party
              </span>
              <select
                aria-label="Character Joining Campaign"
                value={selectedCharId}
                onChange={(e) => setSelectedCharId(e.target.value)}
                className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#363140] bg-[#111014] text-sm text-[#F1E8D8]"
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
              className="px-3.5 py-2.5 rounded-lg bg-[#361509] border border-[#E85B24]/70 text-xs sm:text-sm text-[#FDB896]"
            >
              {joinError}
            </div>
          )}

          {joinedBanner && (
            <div
              role="status"
              className="px-4 py-3 rounded-lg bg-[#1A2820] border border-emerald-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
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
                className="min-h-[40px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold whitespace-nowrap shrink-0"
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
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-bold disabled:opacity-50 transition-all"
            >
              <UserCheck className="w-4 h-4" />
              {joining ? 'Joining Campaign...' : 'Join Campaign'}
            </button>
          </div>
        </form>
      </section>

      {/* Joined Campaigns List */}
      <section className="bg-[#242129] border border-[#363140] rounded-xl overflow-hidden">
        <div className="bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex items-center justify-between gap-2">
          <h2 className="font-display text-base sm:text-lg font-bold text-[#F1E8D8]">
            Your Joined Campaigns
          </h2>
          <span className="font-mono-tabular text-xs text-[#E8B95C]">
            {joinedCampaigns.length}{' '}
            {joinedCampaigns.length === 1 ? 'campaign' : 'campaigns'}
          </span>
        </div>

        <div className="p-4 sm:p-5">
          {joinedCampaigns.length === 0 ? (
            <p className="text-sm text-[#A99E8D]">
              You haven&apos;t joined a campaign via shareable link yet. Paste an invite link above to connect to a Dungeon Master&apos;s table.
            </p>
          ) : (
            <div className="divide-y divide-[#363140]">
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
                      <div className="text-xs text-[#A99E8D]">
                        <strong className="text-[#E8B95C]">
                          {SYSTEM_SHORT_LABELS[camp.system]}
                        </strong>{' '}
                        · DM: {camp.dmName} ·{' '}
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {camp.players.length} players
                        </span>
                      </div>
                      <div className="font-semibold text-[#F1E8D8] truncate mt-0.5">
                        {camp.name}
                      </div>
                      <p className="text-xs text-[#A99E8D] truncate mt-0.5">
                        {camp.description}
                      </p>
                      <div className="text-[11px] text-[#CEAEF5] mt-1 flex items-center gap-1.5">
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
                      className="w-full sm:w-auto min-h-[42px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold whitespace-nowrap shrink-0 transition-all"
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
    </div>
  );
};
