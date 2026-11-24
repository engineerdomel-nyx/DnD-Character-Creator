import React, { useMemo, useState } from 'react';
import {
  MapPin,
  PackagePlus,
  Plus,
  Radio,
  ScrollText,
  Shield,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { calculateArmorClass, SYSTEM_SHORT_LABELS } from '../engine/rulesMath';
import type {
  Campaign,
  CharacterSheet,
  ConnectedRoomUser,
  MapToken,
} from '../types/ttrpg';
import type { InspectorTab } from './DmCharacterInspectorModal';

interface DmPartySummarySectionProps {
  campaigns: Campaign[];
  activeCampaign?: Campaign;
  characters: CharacterSheet[];
  placedTokens?: MapToken[];
  connectedUsers?: ConnectedRoomUser[];
  onInspectCharacter: (
    character: CharacterSheet,
    tab: InspectorTab,
    playerName?: string
  ) => void;
  onQuickRemoveCondition: (character: CharacterSheet, condName: string) => void;
  onPlaceCharacterOnMap?: (character: CharacterSheet, playerName?: string) => void;
  onAssignCharacterToCampaign?: (
    campaignId: string,
    characterId: string,
    playerName?: string
  ) => Promise<void>;
}

export const DmPartySummarySection: React.FC<DmPartySummarySectionProps> = ({
  activeCampaign,
  characters,
  placedTokens = [],
  connectedUsers = [],
  onInspectCharacter,
  onQuickRemoveCondition,
  onPlaceCharacterOnMap,
  onAssignCharacterToCampaign,
}) => {
  const [assignCharId, setAssignCharId] = useState<string>('');
  const [assigning, setAssigning] = useState(false);

  const partyRows = useMemo(() => {
    if (!activeCampaign) return [];
    return activeCampaign.players
      .map((pl, idx) => {
        const char = characters.find(
          (c) =>
            c.id === pl.characterId ||
            (pl.characterName &&
              c.name.toLowerCase() === pl.characterName.toLowerCase())
        );
        if (!char) return null;
        const isOnline = connectedUsers.some(
          (u) =>
            (u.characterId && u.characterId === char.id) ||
            u.name.toLowerCase() === pl.playerName.toLowerCase()
        );
        return {
          rowKey: `${activeCampaign.id}:${pl.id || idx}:${char.id}`,
          character: char,
          playerName: pl.playerName,
          isOnline,
        };
      })
      .filter(
        (
          row
        ): row is {
          rowKey: string;
          character: CharacterSheet;
          playerName: string;
          isOnline: boolean;
        } => row !== null
      );
  }, [activeCampaign, characters, connectedUsers]);

  const otherCharacters = useMemo(() => {
    if (!activeCampaign) return [];
    const inCampaignIds = new Set(
      activeCampaign.players.map((p) => p.characterId).filter(Boolean)
    );
    return characters.filter((c) => !inCampaignIds.has(c.id));
  }, [activeCampaign, characters]);

  async function handleAssignSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!activeCampaign || !assignCharId || !onAssignCharacterToCampaign) return;
    setAssigning(true);
    try {
      await onAssignCharacterToCampaign(activeCampaign.id, assignCharId);
      setAssignCharId('');
    } finally {
      setAssigning(false);
    }
  }

  return (
    <section
      aria-label="DM Party Character Summary"
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3.5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Users className="w-4 h-4 text-rose-700 dark:text-rose-400" />
            {activeCampaign
              ? `${activeCampaign.name} — Party Summary (${partyRows.length})`
              : 'Party Character Summary'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Live overview of every character placed in this campaign: name, Armor Class (AC), live connection status, and status effects.
          </p>
        </div>

        {activeCampaign &&
          onAssignCharacterToCampaign &&
          otherCharacters.length > 0 && (
            <form
              onSubmit={handleAssignSubmit}
              className="flex flex-wrap items-center gap-1.5"
            >
              <select
                aria-label="Place character into this campaign"
                value={assignCharId}
                onChange={(e) => setAssignCharId(e.target.value)}
                className="min-h-[36px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium"
              >
                <option value="">Move character into campaign...</option>
                {otherCharacters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({SYSTEM_SHORT_LABELS[c.system]} Lvl {c.level})
                  </option>
                ))}
              </select>
              <button
                type="submit"
                disabled={!assignCharId || assigning}
                className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-900 dark:bg-rose-700 text-white text-xs font-medium hover:bg-rose-800 disabled:opacity-40 whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                Place Here
              </button>
            </form>
          )}
      </div>

      {partyRows.length === 0 ? (
        <p className="text-xs text-slate-500 dark:text-slate-400 py-2">
          No characters are placed in this campaign yet. Place a character above or share the campaign invite link with players.
        </p>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {partyRows.map(({ rowKey, character, playerName, isOnline }) => {
            const ac = calculateArmorClass(character);
            const isPlaced = placedTokens.some(
              (t) =>
                t.characterId === character.id || t.id === `tok-${character.id}`
            );

            return (
              <div
                key={rowKey}
                className="py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
              >
                {/* Left: Name + AC + Status Effects */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 min-w-0 flex-1">
                  {/* Character Name */}
                  <div className="min-w-0 sm:w-56 shrink-0">
                    <div className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate flex items-center gap-1.5">
                      <span className="truncate">{character.name}</span>
                      {isOnline && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                          <Radio className="w-3 h-3" />
                          Online
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {playerName ? `${playerName} · ` : ''}
                      {SYSTEM_SHORT_LABELS[character.system]} Lvl {character.level}{' '}
                      {character.className}
                    </div>
                  </div>

                  {/* Armor Class & HP */}
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        AC
                      </span>
                      <span
                        data-testid={`dm-summary-ac-${character.id}`}
                        className="font-mono-tabular text-sm font-bold text-slate-900 dark:text-slate-100"
                      >
                        {ac.standard}
                      </span>
                    </div>
                    <div className="text-xs font-mono-tabular text-slate-600 dark:text-slate-400">
                      HP {character.hp.current}/{character.hp.max}
                    </div>
                  </div>

                  {/* Status Effects */}
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] text-slate-400 mb-0.5 sm:hidden">
                      Status Effects
                    </div>
                    {character.conditions.length === 0 ? (
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        No status effects
                      </span>
                    ) : (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        {character.conditions.map((cond) => (
                          <span
                            key={`${rowKey}:${cond.name}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-amber-800 dark:text-amber-300"
                          >
                            <span>
                              {cond.name}
                              {cond.value !== undefined ? ` ${cond.value}` : ''}
                            </span>
                            <button
                              type="button"
                              aria-label={`Remove ${cond.name} from ${character.name}`}
                              onClick={() =>
                                onQuickRemoveCondition(character, cond.name)
                              }
                              className="p-0.5 rounded hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-700 dark:text-amber-300"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: DM Action Controls */}
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onInspectCharacter(character, 'sheet', playerName)
                    }
                    className="min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    <ScrollText className="w-3.5 h-3.5" />
                    Full Sheet
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onInspectCharacter(character, 'conditions', playerName)
                    }
                    className="min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40 whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Conditions
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onInspectCharacter(character, 'items', playerName)
                    }
                    className="min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    <PackagePlus className="w-3.5 h-3.5" />
                    Add Item
                  </button>
                  {onPlaceCharacterOnMap && (
                    <button
                      type="button"
                      onClick={() => onPlaceCharacterOnMap(character, playerName)}
                      className="min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-slate-800 hover:bg-rose-700 text-white text-xs font-medium whitespace-nowrap"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      {isPlaced ? 'Sync Token' : 'Place on Map'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
