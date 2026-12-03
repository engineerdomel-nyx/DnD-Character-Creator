import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Brush,
  Check,
  Copy,
  Eye,
  EyeOff,
  Flag,
  Link2,
  Map as MapIcon,
  MapPin,
  Minus,
  PackagePlus,
  Plus,
  ScrollText,
  Sparkles,
  Swords,
  Trash2,
  UserMinus,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { CombatTableView } from './CombatTableView';
import {
  CreateCampaignModal,
  type CreateCampaignPayload,
} from './CreateCampaignModal';
import {
  DmCharacterInspectorModal,
  type InspectorTab,
} from './DmCharacterInspectorModal';
import { DmPartySummarySection } from './DmPartySummarySection';
import { HomebrewStudioView } from './HomebrewStudioView';
import { MapEditorView } from './MapEditorView';
import { MonsterCodexSearchPanel } from './MonsterCodexSearchPanel';
import { NpcCodexSearchPanel } from './NpcCodexSearchPanel';
import {
  GildedCorners,
  MYTHOS_REALM_ART,
  RealmBannerBackdrop,
} from './OrnateFrameAccents';
import type { PresetMapDefinition } from '../data/seedCharacters';
import {
  addMonsterToOnDeck,
  removeMonsterFromOnDeck,
  totalOnDeckCount,
  updateOnDeckQuantity,
} from '../engine/monsterCodex';
import { formatXpProgressionLabel } from '../engine/experienceProgression';
import {
  calculateArmorClass,
  getAbilityMod,
  SYSTEM_LABELS,
  SYSTEM_SHORT_LABELS,
} from '../engine/rulesMath';
import type {
  AoETemplate,
  Campaign,
  CharacterSheet,
  CombatRoomState,
  ConnectedRoomUser,
  CustomMapGrid,
  GameSystem,
  HomebrewEntry,
  MapBackgroundFit,
  MapToken,
  SpellEntry,
  StagedMonsterEntry,
  TacticalMap,
  TerrainType,
} from '../types/ttrpg';

export type DmSectionTab = 'combat' | 'map-editor' | 'campaigns' | 'homebrew';

interface DungeonMasterWorkspaceProps {
  activeSection: DmSectionTab;
  onChangeSection: (section: DmSectionTab) => void;
  activeSystem: GameSystem;
  authorDefault: string;
  // Characters (for DM inspection, item granting, condition modifiers, party summary)
  characters: CharacterSheet[];
  activeCharacterId?: string;
  onUpdateCharacter: (updated: CharacterSheet) => Promise<void> | void;
  // Campaigns
  campaigns: Campaign[];
  selectedCampaignId: string;
  onSelectCampaign: (campaign: Campaign) => void;
  roomPresence: Record<string, ConnectedRoomUser[]>;
  onAssignCharacterToCampaign: (
    campaignId: string,
    characterId: string,
    playerName?: string
  ) => Promise<void>;
  onCreateCampaign: (payload: CreateCampaignPayload) => Promise<Campaign | null>;
  onToggleCampaignBook?: (
    campaignId: string,
    volumeNumber: number,
    completed: boolean
  ) => Promise<void> | void;
  onDeleteCampaign: (id: string) => Promise<void>;
  onRemoveCampaignPlayer: (campaignId: string, playerId: string) => Promise<void>;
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
  onSaveMap: (map: Omit<PresetMapDefinition, 'id'>) => Promise<TacticalMap | null>;
  onUpdateMap: (id: string, map: Partial<TacticalMap>) => Promise<TacticalMap | null>;
  onDeleteMap: (id: string) => Promise<void>;
  onPushMapToCampaign: (
    map: Pick<
      TacticalMap,
      | 'name'
      | 'gridCols'
      | 'gridRows'
      | 'terrain'
      | 'fog'
      | 'backgroundImageUrl'
      | 'backgroundFileName'
      | 'backgroundFileType'
      | 'backgroundOpacity'
      | 'backgroundFit'
      | 'backgroundOffsetX'
      | 'backgroundOffsetY'
      | 'backgroundScale'
      | 'customGrids'
    > & {
      id?: string;
      visibleToPlayers?: boolean;
      stagedMonsters?: StagedMonsterEntry[];
    },
    campaign?: Campaign
  ) => Promise<void>;
  onMoveToken: (tokenId: string, x: number, y: number) => void;
  onUpsertToken: (token: MapToken) => void;
  onDeleteToken: (tokenId: string) => void;
  onPaintTerrain: (key: string, terrain: TerrainType) => void;
  onToggleFog: (key: string, hidden: boolean) => void;
  onCoverAllFog: () => void;
  onClearFog: () => void;
  onSetFogRegion: (keys: string[], hidden: boolean) => void;
  onSetMapPlayerVisibility: (visible: boolean) => void;
  onAddAoE: (aoe: AoETemplate) => void;
  onClearAoEs: () => void;
  onLoadMapPreset: (payload: {
    id?: string;
    name: string;
    gridCols: number;
    gridRows: number;
    terrain: Record<string, TerrainType>;
    fog?: Record<string, boolean>;
    visibleToPlayers?: boolean;
    stagedMonsters?: StagedMonsterEntry[];
    backgroundImageUrl?: string;
    backgroundFileName?: string;
    backgroundFileType?: 'image' | 'pdf';
    backgroundOpacity?: number;
    backgroundFit?: MapBackgroundFit;
    backgroundOffsetX?: number;
    backgroundOffsetY?: number;
    backgroundScale?: number;
    customGrids?: CustomMapGrid[];
  }) => void;
  onUpsertOnDeckMonster: (monster: StagedMonsterEntry, delta?: number) => void;
  onRemoveOnDeckMonster: (monsterId: string) => void;
  onPlaceOnDeckMonster: (
    monster: StagedMonsterEntry,
    coords?: { x: number; y: number },
    consume?: boolean
  ) => void;
  onUpdateCampaignOnDeck: (
    campaignId: string,
    onDeckMonsters: StagedMonsterEntry[]
  ) => Promise<void>;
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
  characters,
  activeCharacterId,
  onUpdateCharacter,
  campaigns,
  selectedCampaignId,
  onSelectCampaign,
  roomPresence,
  onAssignCharacterToCampaign,
  onCreateCampaign,
  onToggleCampaignBook,
  onDeleteCampaign,
  onRemoveCampaignPlayer,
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
  onUpdateMap,
  onDeleteMap,
  onPushMapToCampaign,
  onMoveToken,
  onUpsertToken,
  onDeleteToken,
  onPaintTerrain,
  onToggleFog,
  onCoverAllFog,
  onClearFog,
  onSetFogRegion,
  onSetMapPlayerVisibility,
  onAddAoE,
  onClearAoEs,
  onLoadMapPreset,
  onUpsertOnDeckMonster,
  onRemoveOnDeckMonster,
  onPlaceOnDeckMonster,
  onUpdateCampaignOnDeck,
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
  const [showMonsterCodexModal, setShowMonsterCodexModal] = useState(false);
  const [showNpcCodexModal, setShowNpcCodexModal] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [inspecting, setInspecting] = useState<{
    characterId: string;
    tab: InspectorTab;
    playerName?: string;
  } | null>(null);
  const [mapEditorDraft, setMapEditorDraft] = useState<{
    id?: string;
    name: string;
    description: string;
    gridCols: number;
    gridRows: number;
    terrain: Record<string, TerrainType>;
    fog?: Record<string, boolean>;
    campaignId?: string;
    visibleToPlayers?: boolean;
    stagedMonsters?: StagedMonsterEntry[];
    backgroundImageUrl?: string;
    backgroundFileName?: string;
    backgroundFileType?: 'image' | 'pdf';
    backgroundOpacity?: number;
    backgroundFit?: MapBackgroundFit;
    backgroundOffsetX?: number;
    backgroundOffsetY?: number;
    backgroundScale?: number;
    customGrids?: CustomMapGrid[];
  } | null>(null);

  useEffect(() => {
    if (userRole !== 'GM') {
      if (showMonsterCodexModal) setShowMonsterCodexModal(false);
      if (showNpcCodexModal) setShowNpcCodexModal(false);
    }
  }, [userRole, showMonsterCodexModal, showNpcCodexModal]);

  const selectedCampaign = useMemo(
    () =>
      campaigns.find((c) => c.id === selectedCampaignId) ??
      campaigns.find((c) => c.roomId === roomId) ??
      campaigns[0],
    [campaigns, selectedCampaignId, roomId]
  );

  const activeOnDeckMonsters = useMemo<StagedMonsterEntry[]>(() => {
    if (room && selectedCampaign && room.roomId === selectedCampaign.roomId) {
      return room.onDeckMonsters ?? selectedCampaign.onDeckMonsters ?? [];
    }
    return selectedCampaign?.onDeckMonsters ?? room?.onDeckMonsters ?? [];
  }, [room, selectedCampaign]);

  const activeOnDeckCount = useMemo(
    () => totalOnDeckCount(activeOnDeckMonsters),
    [activeOnDeckMonsters]
  );

  function handleStageMonsterForCampaign(staged: StagedMonsterEntry) {
    if (userRole !== 'GM') return;
    if (selectedCampaign && room && room.roomId === selectedCampaign.roomId) {
      onUpsertOnDeckMonster(staged, 1);
      return;
    }
    if (selectedCampaign) {
      const next = addMonsterToOnDeck(
        selectedCampaign.onDeckMonsters ?? [],
        staged,
        1
      );
      void onUpdateCampaignOnDeck(selectedCampaign.id, next);
      return;
    }
    onUpsertOnDeckMonster(staged, 1);
  }

  function handleAdjustCampaignOnDeckQty(
    monster: StagedMonsterEntry,
    delta: number
  ) {
    if (userRole !== 'GM') return;
    if (selectedCampaign && room && room.roomId === selectedCampaign.roomId) {
      onUpsertOnDeckMonster(monster, delta);
      return;
    }
    if (selectedCampaign) {
      const next = updateOnDeckQuantity(
        selectedCampaign.onDeckMonsters ?? [],
        monster.monsterId,
        delta
      );
      void onUpdateCampaignOnDeck(selectedCampaign.id, next);
      return;
    }
    onUpsertOnDeckMonster(monster, delta);
  }

  function handleRemoveCampaignOnDeck(monsterId: string) {
    if (userRole !== 'GM') return;
    if (selectedCampaign && room && room.roomId === selectedCampaign.roomId) {
      onRemoveOnDeckMonster(monsterId);
      return;
    }
    if (selectedCampaign) {
      const next = removeMonsterFromOnDeck(
        selectedCampaign.onDeckMonsters ?? [],
        monsterId
      );
      void onUpdateCampaignOnDeck(selectedCampaign.id, next);
      return;
    }
    onRemoveOnDeckMonster(monsterId);
  }

  function handlePlaceMonsterNowFromCodex(staged: StagedMonsterEntry) {
    if (userRole !== 'GM') return;
    onPlaceOnDeckMonster(staged, undefined, false);
    setStatusMessage(
      `Placed ${staged.name} (AC ${staged.ac}, HP ${staged.hpMax}) directly onto ${
        selectedCampaign?.name ?? 'the active'
      } Combat Table.`
    );
    window.setTimeout(() => setStatusMessage(''), 3600);
  }

  function handleDropOnDeckToCombatTable(staged: StagedMonsterEntry) {
    if (userRole !== 'GM') return;
    if (selectedCampaign && roomId !== selectedCampaign.roomId) {
      onChangeRoomId(selectedCampaign.roomId);
    }
    onPlaceOnDeckMonster(staged, undefined, true);
    setStatusMessage(
      `Dropped ${staged.name} from On Deck onto ${
        selectedCampaign?.name ?? 'the'
      } Combat Table.`
    );
    window.setTimeout(() => setStatusMessage(''), 3600);
    onChangeSection('combat');
  }

  function getConnectedUsersForCampaign(camp?: Campaign): ConnectedRoomUser[] {
    if (!camp) return [];
    if (room && room.roomId === camp.roomId) {
      return room.connectedUsers;
    }
    return roomPresence[camp.roomId] ?? [];
  }

  const selectedCampaignConnectedUsers = useMemo(
    () => getConnectedUsersForCampaign(selectedCampaign),
    [selectedCampaign, room, roomPresence]
  );

  const selectedCampaignMaps = useMemo(
    () =>
      selectedCampaign
        ? savedMaps.filter((m) => m.campaignId === selectedCampaign.id)
        : [],
    [savedMaps, selectedCampaign]
  );

  const inspectedCharacter = useMemo(
    () =>
      inspecting
        ? characters.find((c) => c.id === inspecting.characterId) ?? null
        : null,
    [inspecting, characters]
  );

  function handleInspectCharacter(
    character: CharacterSheet,
    tab: InspectorTab,
    playerName?: string
  ) {
    setInspecting({ characterId: character.id, tab, playerName });
  }

  function handleQuickRemoveCondition(
    character: CharacterSheet,
    condName: string
  ) {
    onUpdateCharacter({
      ...character,
      conditions: character.conditions.filter((c) => c.name !== condName),
    });
  }

  function handlePlaceCharacterOnMap(
    character: CharacterSheet,
    playerName?: string
  ) {
    const acSummary = calculateArmorClass(character);
    const existing = room?.tokens.find(
      (t) => t.characterId === character.id || t.id === `tok-${character.id}`
    );
    const dexMod = getAbilityMod(character.abilities.dex);
    onUpsertToken({
      id: existing?.id ?? `tok-${character.id}`,
      characterId: character.id,
      ownerName: playerName ?? existing?.ownerName,
      name: character.name,
      kind: 'pc',
      system: character.system,
      x: existing?.x ?? 3,
      y: existing?.y ?? 7,
      sizeSquares: existing?.sizeSquares ?? 1,
      color: existing?.color ?? '#1d4ed8',
      hpCurrent: character.hp.current,
      hpMax: character.hp.max,
      ac: acSummary.standard,
      initiative: existing?.initiative ?? 10 + dexMod,
      initMod: dexMod,
      actionsRemaining:
        existing?.actionsRemaining ?? (character.system === 'pf2e' ? 3 : 1),
      maxActions: character.system === 'pf2e' ? 3 : 1,
      conditions: character.conditions,
      portraitUrl: character.portraitUrl,
    });
    setStatusMessage(
      existing
        ? `Synced ${character.name}'s token stats (AC ${acSummary.standard}) on the Combat Table.`
        : `Placed ${character.name} on the Combat Table so their player can move them.`
    );
    window.setTimeout(() => setStatusMessage(''), 3600);
    onChangeSection('combat');
  }

  function openNewMapForCampaign(camp: Campaign) {
    setMapEditorDraft({
      name: `${camp.name} — Encounter Map`,
      description: `Custom tactical battlemap for ${camp.name}`,
      gridCols: 16,
      gridRows: 12,
      terrain: {},
      fog: {},
      campaignId: camp.id,
      visibleToPlayers: true,
      stagedMonsters: [],
    });
    onChangeSection('map-editor');
  }

  function openExistingMapInEditor(map: TacticalMap) {
    setMapEditorDraft({
      id: map.id,
      name: map.name,
      description: map.description,
      gridCols: map.gridCols,
      gridRows: map.gridRows,
      terrain: { ...map.terrain },
      fog: map.fog ? { ...map.fog } : {},
      campaignId: map.campaignId,
      visibleToPlayers: map.visibleToPlayers !== false,
      stagedMonsters: map.stagedMonsters ? [...map.stagedMonsters] : [],
      backgroundImageUrl: map.backgroundImageUrl,
      backgroundFileName: map.backgroundFileName,
      backgroundFileType: map.backgroundFileType,
      backgroundOpacity: map.backgroundOpacity,
      backgroundFit: map.backgroundFit,
      backgroundOffsetX: map.backgroundOffsetX,
      backgroundOffsetY: map.backgroundOffsetY,
      backgroundScale: map.backgroundScale,
      customGrids: map.customGrids ? map.customGrids.map((g) => ({ ...g })) : [],
    });
    onChangeSection('map-editor');
  }

  function openActiveRoomInMapEditor() {
    if (!room) {
      onChangeSection('map-editor');
      return;
    }
    const matchingCampaign =
      selectedCampaign ?? campaigns.find((c) => c.roomId === room.roomId);
    setMapEditorDraft({
      id: room.activeMapId,
      name: room.name,
      description: matchingCampaign
        ? `Edited from ${matchingCampaign.name} Combat Table`
        : 'Edited from Combat Table',
      gridCols: room.gridCols,
      gridRows: room.gridRows,
      terrain: { ...room.terrain },
      fog: room.fog ? { ...room.fog } : {},
      campaignId: matchingCampaign?.id,
      visibleToPlayers: room.playersCanViewMap !== false,
      stagedMonsters: room.onDeckMonsters ? [...room.onDeckMonsters] : [],
      backgroundImageUrl: room.backgroundImageUrl,
      backgroundFileName: room.backgroundFileName,
      backgroundFileType: room.backgroundFileType,
      backgroundOpacity: room.backgroundOpacity,
      backgroundFit: room.backgroundFit,
      backgroundOffsetX: room.backgroundOffsetX,
      backgroundOffsetY: room.backgroundOffsetY,
      backgroundScale: room.backgroundScale,
      customGrids: room.customGrids ? room.customGrids.map((g) => ({ ...g })) : [],
    });
    onChangeSection('map-editor');
  }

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

  async function handleCreateCampaignSubmit(payload: CreateCampaignPayload) {
    const created = await onCreateCampaign(payload);
    if (created) {
      setShowCreateCampaign(false);
      onSelectCampaign(created);
      setStatusMessage(
        created.moduleTitle
          ? `Created campaign "${created.name}" (${created.moduleTitle}) with join code ${created.inviteCode}.`
          : `Created and selected campaign "${created.name}" with shareable join code ${created.inviteCode}.`
      );
      window.setTimeout(() => setStatusMessage(''), 4000);
    }
    return created;
  }

  return (
    <div className="space-y-5">
      {/* Unified Dungeon Master Area Header & Section Switcher */}
      <section className="mf-card relative rounded-xl overflow-hidden p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <RealmBannerBackdrop
          imageSrc={MYTHOS_REALM_ART.dmWarroom}
          tone="ember"
          variant="header"
          objectPosition="object-center"
        />
        <GildedCorners tone="ember" size="sm" />
        <div className="relative z-10 min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FA9466] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
            ◆ Dungeon Master Command Suite
          </p>
          <h1 className="font-display text-xl sm:text-2xl font-bold mf-title-gold mt-0.5">
            Dungeon Master Area
          </h1>
          <p className="text-sm text-[#E5DAC6] mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
            Run tactical encounters, build &amp; assign custom maps on phone, tablet, or desktop, manage campaigns &amp; invite links, and craft homebrew.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Dungeon Master Sections"
          className="relative z-10 w-full xl:w-auto grid grid-cols-2 sm:flex items-center gap-1 p-1 rounded-lg bg-[#16131D]/90 shrink-0"
        >
          {(
            [
              ['combat', 'Combat Table', 'Combat', Swords],
              ['map-editor', 'Map Editor', 'Map Editor', MapIcon],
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

      {/* Persistent Selectable Campaign Bar (Hidden in Homebrew Studio) */}
      {campaigns.length > 0 && activeSection !== 'homebrew' && (
        <section
          aria-label="Active Campaign Selector"
          data-testid="selected-campaign-bar"
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 sm:p-4 space-y-2.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
              <Flag className="w-3.5 h-3.5 text-rose-700 dark:text-rose-400 shrink-0" />
              <span>Selected Campaign</span>
              {selectedCampaign && (
                <span className="font-normal text-slate-500 dark:text-slate-400">
                  · Room{' '}
                  <span className="font-mono-tabular">
                    {selectedCampaign.roomId}
                  </span>
                </span>
              )}
            </div>
            {selectedCampaign && (
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-tabular text-slate-600 dark:text-slate-400">
                  {selectedCampaignMaps.length}{' '}
                  {selectedCampaignMaps.length === 1 ? 'map' : 'maps'} ·{' '}
                  {selectedCampaign.players.length}{' '}
                  {selectedCampaign.players.length === 1
                    ? 'character'
                    : 'characters'}{' '}
                  ·{' '}
                  <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                    {selectedCampaignConnectedUsers.length} online
                  </span>
                  {userRole === 'GM' && activeOnDeckCount > 0 ? (
                    <span className="text-rose-700 dark:text-rose-400 font-semibold">
                      {' '}
                      · {activeOnDeckCount} on deck
                    </span>
                  ) : null}
                </span>

                {userRole === 'GM' && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setShowMonsterCodexModal(true)}
                      className="min-h-[40px] lg:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-medium transition-colors whitespace-nowrap"
                    >
                      <BookOpen className="w-3.5 h-3.5 shrink-0" />
                      <span>Add Creature</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowNpcCodexModal(true)}
                      className="min-h-[40px] lg:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-sky-700 dark:hover:bg-sky-600 text-white text-xs font-medium transition-colors whitespace-nowrap"
                    >
                      <UserPlus className="w-3.5 h-3.5 shrink-0" />
                      <span>Add NPC</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {campaigns.map((camp) => {
              const isSelected = selectedCampaign?.id === camp.id;
              const campMapsCount = savedMaps.filter(
                (m) => m.campaignId === camp.id
              ).length;
              const campConnected = getConnectedUsersForCampaign(camp);
              const campPlayersOnline = campConnected.filter(
                (u) => u.role === 'Player'
              ).length;

              return (
                <button
                  key={camp.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectCampaign(camp)}
                  className={`min-h-[42px] sm:min-h-[38px] max-w-full inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-left text-xs transition-colors ${
                    isSelected
                      ? 'border-rose-700 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-100 font-semibold'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-[#1A1820] text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      campConnected.length > 0
                        ? 'bg-emerald-500'
                        : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                  />
                  <span className="truncate">{camp.name}</span>
                  <span className="font-mono-tabular text-[11px] opacity-75 shrink-0">
                    {SYSTEM_SHORT_LABELS[camp.system]} · {campMapsCount}m ·{' '}
                    {camp.players.length}p
                    {campPlayersOnline > 0
                      ? ` · ${campPlayersOnline} live`
                      : ''}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Section 1: Tactical Combat Table + Live DM Party Summary */}
      {activeSection === 'combat' && (
        <div className="space-y-5">
          <CombatTableView
            room={room}
            connected={connected}
            roomId={roomId}
            onChangeRoomId={onChangeRoomId}
            userName={userName}
            userRole={userRole}
            onChangeUserRole={onChangeUserRole}
            activeCharacterId={activeCharacterId}
            activeCampaign={selectedCampaign}
            savedMaps={savedMaps}
            onSaveMap={async (map) => {
              await onSaveMap(map);
            }}
            onOpenInMapEditor={openActiveRoomInMapEditor}
            onMoveToken={onMoveToken}
            onUpsertToken={onUpsertToken}
            onDeleteToken={onDeleteToken}
            onPaintTerrain={onPaintTerrain}
            onToggleFog={onToggleFog}
            onCoverAllFog={onCoverAllFog}
            onClearFog={onClearFog}
            onSetFogRegion={onSetFogRegion}
            onSetMapPlayerVisibility={onSetMapPlayerVisibility}
            onAddAoE={onAddAoE}
            onClearAoEs={onClearAoEs}
            onLoadMapPreset={onLoadMapPreset}
            onUpsertOnDeckMonster={onUpsertOnDeckMonster}
            onRemoveOnDeckMonster={onRemoveOnDeckMonster}
            onPlaceOnDeckMonster={onPlaceOnDeckMonster}
            onOpenMonsterCodex={
              userRole === 'GM'
                ? () => setShowMonsterCodexModal(true)
                : undefined
            }
            onOpenNpcCodex={
              userRole === 'GM' ? () => setShowNpcCodexModal(true) : undefined
            }
            onResizeMap={onResizeMap}
            onClearTerrain={onClearTerrain}
            onChangeSystem={onChangeSystem}
            onNextTurn={onNextTurn}
            onRollInitiative={onRollInitiative}
            isDarkMode={isDarkMode}
          />

          {userRole === 'GM' && (
            <DmPartySummarySection
              campaigns={campaigns}
              activeCampaign={selectedCampaign}
              characters={characters}
              placedTokens={room?.tokens ?? []}
              connectedUsers={selectedCampaignConnectedUsers}
              onInspectCharacter={handleInspectCharacter}
              onQuickRemoveCondition={handleQuickRemoveCondition}
              onPlaceCharacterOnMap={handlePlaceCharacterOnMap}
              onAssignCharacterToCampaign={onAssignCharacterToCampaign}
            />
          )}
        </div>
      )}

      {/* Section 2: Dedicated Mobile + Desktop Map Editor */}
      {activeSection === 'map-editor' && (
        <MapEditorView
          savedMaps={savedMaps}
          campaigns={campaigns}
          selectedCampaignId={selectedCampaign?.id}
          initialDraft={mapEditorDraft}
          onClearInitialDraft={() => setMapEditorDraft(null)}
          onCreateMap={onSaveMap}
          onUpdateMap={onUpdateMap}
          onDeleteMap={onDeleteMap}
          onPushMapToCampaign={onPushMapToCampaign}
          isDarkMode={isDarkMode}
        />
      )}

      {/* Section 3: DM Campaigns & Selected Campaign Command Panel */}
      {activeSection === 'campaigns' && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
                Campaigns You Run
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                Select a campaign to manage its maps, characters, shareable invite link, and see every player currently connected in real time.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCreateCampaign(true)}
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
            <>
              {/* Selectable Campaign Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
                {campaigns.map((camp) => {
                  const isSelected = selectedCampaign?.id === camp.id;
                  const campMapsCount = savedMaps.filter(
                    (m) => m.campaignId === camp.id
                  ).length;
                  const campConnected = getConnectedUsersForCampaign(camp);
                  const campPlayersOnline = campConnected.filter(
                    (u) => u.role === 'Player'
                  ).length;

                  return (
                    <article
                      key={camp.id}
                      className={`rounded-xl border p-4 flex flex-col justify-between gap-3 transition-colors ${
                        isSelected
                          ? 'bg-rose-50/40 dark:bg-rose-950/20 border-rose-700 dark:border-rose-500 ring-1 ring-rose-700/20'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectCampaign(camp)}
                          className="text-left min-w-0 flex-1"
                        >
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            <strong className="text-rose-700 dark:text-rose-400">
                              {SYSTEM_SHORT_LABELS[camp.system]}
                            </strong>{' '}
                            · {camp.status} ·{' '}
                            {formatXpProgressionLabel(
                              camp.system,
                              camp.experienceProgression
                            )}
                            {camp.moduleTitle ? (
                              <span className="text-slate-600 dark:text-slate-300">
                                {' '}
                                · Module
                              </span>
                            ) : camp.campaignType === 'homebrew' ? (
                              <span> · Homebrew</span>
                            ) : null}
                            {isSelected ? (
                              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                                {' '}
                                · Selected
                              </span>
                            ) : null}
                          </div>
                          <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 mt-0.5 truncate">
                            {camp.name}
                          </h3>
                          {camp.moduleTitle && (
                            <p className="text-[11px] font-medium text-rose-700 dark:text-rose-400 truncate mt-0.5">
                              {camp.moduleTitle}
                              {camp.moduleLevelRange
                                ? ` · ${camp.moduleLevelRange}`
                                : ''}
                            </p>
                          )}
                          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-1">
                            {camp.description}
                          </p>
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete campaign ${camp.name}`}
                          onClick={() => onDeleteCampaign(camp.id)}
                          className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-700 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-800 text-xs">
                        <span className="font-mono-tabular text-slate-600 dark:text-slate-400">
                          {campMapsCount} {campMapsCount === 1 ? 'map' : 'maps'}{' '}
                          · {camp.players.length}{' '}
                          {camp.players.length === 1 ? 'char' : 'chars'} ·{' '}
                          <span
                            className={
                              campConnected.length > 0
                                ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                                : ''
                            }
                          >
                            {campConnected.length} online
                            {campPlayersOnline > 0
                              ? ` (${campPlayersOnline}p)`
                              : ''}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectCampaign(camp)}
                          className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                            isSelected
                              ? 'bg-rose-700 text-white'
                              : 'border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {isSelected ? 'In Campaign' : 'Select Campaign'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Selected Campaign Command Panel */}
              {selectedCampaign && (
                <section
                  aria-label={`Campaign Command Panel: ${selectedCampaign.name}`}
                  className="space-y-5"
                >
                  {/* Selected Campaign Overview + Live Connected Players + Join Link */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                      <div className="min-w-0 space-y-1">
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          <strong className="text-rose-700 dark:text-rose-400">
                            {SYSTEM_LABELS[selectedCampaign.system]}
                          </strong>{' '}
                          · {selectedCampaign.status} ·{' '}
                          {formatXpProgressionLabel(
                            selectedCampaign.system,
                            selectedCampaign.experienceProgression
                          )}{' '}
                          · DM: {selectedCampaign.dmName} · Room{' '}
                          <span className="font-mono-tabular">
                            {selectedCampaign.roomId}
                          </span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100">
                          {selectedCampaign.name}
                        </h3>
                        {selectedCampaign.moduleTitle && (
                          <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                            Published Module:{' '}
                            <span className="text-rose-700 dark:text-rose-400 font-semibold">
                              {selectedCampaign.moduleTitle}
                            </span>
                            {selectedCampaign.modulePublisher
                              ? ` · ${selectedCampaign.modulePublisher}`
                              : ''}
                            {selectedCampaign.moduleLevelRange
                              ? ` · ${selectedCampaign.moduleLevelRange}`
                              : ''}
                            {selectedCampaign.moduleSupportedSystems &&
                            selectedCampaign.moduleSupportedSystems.length > 1
                              ? ` · Cross-Edition (${selectedCampaign.moduleSupportedSystems
                                  .map((s) => SYSTEM_SHORT_LABELS[s])
                                  .join(' / ')})`
                              : ''}
                          </p>
                        )}
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                          {selectedCampaign.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {userRole === 'GM' && (
                          <>
                            <button
                              type="button"
                              onClick={() => setShowMonsterCodexModal(true)}
                              className="min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-medium transition-colors whitespace-nowrap"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              Add Creature
                            </button>
                            <button
                              type="button"
                              onClick={() => setShowNpcCodexModal(true)}
                              className="min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-sky-700 dark:hover:bg-sky-600 text-white text-xs font-medium transition-colors whitespace-nowrap"
                            >
                              <UserPlus className="w-3.5 h-3.5" />
                              Add NPC
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => openNewMapForCampaign(selectedCampaign)}
                          className="min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                        >
                          <MapIcon className="w-3.5 h-3.5" />
                          + Add Map
                        </button>
                        <button
                          type="button"
                          onClick={() => onLaunchCampaignTable(selectedCampaign)}
                          className="min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold transition-colors whitespace-nowrap"
                        >
                          <Swords className="w-3.5 h-3.5" />
                          Launch Combat Table
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {/* Live Connected Players Panel (While in Campaign) */}
                      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1A1820] p-4 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                              Connected Players in Campaign
                            </h4>
                          </div>
                          <span className="font-mono-tabular text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                            {
                              selectedCampaignConnectedUsers.filter(
                                (u) => u.role === 'Player'
                              ).length
                            }{' '}
                            {selectedCampaignConnectedUsers.filter(
                              (u) => u.role === 'Player'
                            ).length === 1
                              ? 'player'
                              : 'players'}{' '}
                            · {selectedCampaignConnectedUsers.length} online
                          </span>
                        </div>

                        {selectedCampaignConnectedUsers.length === 0 ? (
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Connecting to {selectedCampaign.name}&apos;s live
                            session room...
                          </p>
                        ) : (
                          <ul className="divide-y divide-slate-200/70 dark:divide-slate-800 text-xs">
                            {selectedCampaignConnectedUsers.map((connUser) => {
                              const linkedChar =
                                connUser.role === 'Player'
                                  ? characters.find(
                                      (c) =>
                                        (connUser.characterId &&
                                          c.id === connUser.characterId) ||
                                        selectedCampaign.players.some(
                                          (pl) =>
                                            pl.playerName.toLowerCase() ===
                                              connUser.name.toLowerCase() &&
                                            (pl.characterId === c.id ||
                                              (pl.characterName &&
                                                pl.characterName.toLowerCase() ===
                                                  c.name.toLowerCase()))
                                        )
                                    )
                                  : undefined;

                              return (
                                <li
                                  key={connUser.id}
                                  className="py-2 flex flex-wrap items-center justify-between gap-2"
                                >
                                  <div className="flex items-center gap-2 min-w-0">
                                    <span
                                      className="w-2.5 h-2.5 rounded-full shrink-0"
                                      style={{
                                        backgroundColor:
                                          connUser.color || '#10b981',
                                      }}
                                    />
                                    <div className="min-w-0">
                                      <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                                        {connUser.name}
                                        {linkedChar ? (
                                          <span className="font-normal text-slate-500 dark:text-slate-400">
                                            {' '}
                                            · {linkedChar.name}
                                          </span>
                                        ) : null}
                                      </div>
                                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                        {connUser.role === 'GM'
                                          ? 'Dungeon Master'
                                          : 'Connected Player'}{' '}
                                        ·{' '}
                                        <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                                          Online now
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  {linkedChar && connUser.role === 'Player' && (
                                    <div className="flex items-center gap-1 shrink-0">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleInspectCharacter(
                                            linkedChar,
                                            'sheet',
                                            connUser.name
                                          )
                                        }
                                        className="min-h-[30px] inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                                      >
                                        <ScrollText className="w-3 h-3" />
                                        Sheet
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleInspectCharacter(
                                            linkedChar,
                                            'conditions',
                                            connUser.name
                                          )
                                        }
                                        className="min-h-[30px] inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                                      >
                                        <Sparkles className="w-3 h-3" />
                                        Conditions
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleInspectCharacter(
                                            linkedChar,
                                            'items',
                                            connUser.name
                                          )
                                        }
                                        className="min-h-[30px] inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                                      >
                                        <PackagePlus className="w-3 h-3" />
                                        + Item
                                      </button>
                                    </div>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        )}

                        {selectedCampaignConnectedUsers.filter(
                          (u) => u.role === 'Player'
                        ).length === 0 && (
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-200/70 dark:border-slate-800">
                            Waiting for players to connect. Share the join link
                            to the right so players can enter this campaign room.
                          </p>
                        )}
                      </div>

                      {/* Shareable Player Join Link Box */}
                      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1A1820] p-4 flex flex-col justify-between gap-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                              <Link2 className="w-3.5 h-3.5 text-rose-700 dark:text-rose-400" />
                              Shareable Player Join Link
                            </span>
                            <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                              Code: {selectedCampaign.inviteCode}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Players paste this link or invite code in{' '}
                            <strong>Options → Join Campaign</strong> to join{' '}
                            {selectedCampaign.name} and connect to its live map.
                          </p>
                        </div>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                          <input
                            type="text"
                            readOnly
                            aria-label={`Shareable join link for ${selectedCampaign.name}`}
                            value={buildCampaignJoinUrl(
                              selectedCampaign.inviteCode
                            )}
                            onFocus={(e) => e.currentTarget.select()}
                            className="flex-1 min-w-0 px-2.5 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono-tabular text-xs text-slate-700 dark:text-slate-200"
                          />
                          <button
                            type="button"
                            onClick={() => handleCopyJoinLink(selectedCampaign)}
                            className={`min-h-[40px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                              copiedId === selectedCampaign.id
                                ? 'bg-emerald-700 text-white'
                                : 'bg-slate-900 text-white dark:bg-rose-700 hover:bg-rose-800'
                            }`}
                          >
                            {copiedId === selectedCampaign.id ? (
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
                    </div>
                  </div>

                  {/* Campaign Module Books & Map Folios Section (for Published Modules) */}
                  {((selectedCampaign.moduleBooks &&
                    selectedCampaign.moduleBooks.length > 0) ||
                    (selectedCampaign.moduleMapFolios &&
                      selectedCampaign.moduleMapFolios.length > 0)) && (
                    <section
                      aria-label={`Campaign Books and Map Folios for ${selectedCampaign.name}`}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h4 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                            Campaign Books &amp; Map Folios
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {selectedCampaign.moduleTitle ?? selectedCampaign.name}{' '}
                            · Track completed adventure volumes and launch included Map Folio battlemaps.
                          </p>
                        </div>
                        {selectedCampaign.moduleBooks &&
                          selectedCampaign.moduleBooks.length > 0 && (
                            <span className="font-mono-tabular text-xs font-semibold text-slate-600 dark:text-slate-300 shrink-0">
                              {
                                selectedCampaign.moduleBooks.filter(
                                  (b) => b.completed
                                ).length
                              }
                              /{selectedCampaign.moduleBooks.length} books complete
                            </span>
                          )}
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                        {/* Adventure Books / Volumes */}
                        {selectedCampaign.moduleBooks &&
                          selectedCampaign.moduleBooks.length > 0 && (
                            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1A1820] p-4 space-y-2.5">
                              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                                <BookOpen className="w-3.5 h-3.5 text-rose-700 dark:text-rose-400 shrink-0" />
                                <span>
                                  Included Campaign Books (
                                  {selectedCampaign.moduleBooks.length})
                                </span>
                              </div>
                              <ol className="divide-y divide-slate-200/70 dark:divide-slate-800 text-xs">
                                {selectedCampaign.moduleBooks.map((bk) => (
                                  <li
                                    key={bk.volumeNumber}
                                    className="py-2.5 first:pt-1 last:pb-0 space-y-1"
                                  >
                                    <div className="flex items-start justify-between gap-2.5">
                                      <label className="flex items-start gap-2.5 cursor-pointer min-w-0 flex-1">
                                        <input
                                          type="checkbox"
                                          checked={Boolean(bk.completed)}
                                          onChange={(e) =>
                                            onToggleCampaignBook?.(
                                              selectedCampaign.id,
                                              bk.volumeNumber,
                                              e.target.checked
                                            )
                                          }
                                          aria-label={`Mark Book ${bk.volumeNumber}: ${bk.title} complete`}
                                          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-rose-700 focus:ring-rose-600 shrink-0"
                                        />
                                        <div className="min-w-0">
                                          <div
                                            className={`font-semibold ${
                                              bk.completed
                                                ? 'line-through text-slate-400 dark:text-slate-500'
                                                : 'text-slate-900 dark:text-slate-100'
                                            }`}
                                          >
                                            Book {bk.volumeNumber}: {bk.title}
                                          </div>
                                          <p className="text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                                            {bk.summary}
                                          </p>
                                          {bk.keyLocations &&
                                            bk.keyLocations.length > 0 && (
                                              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                                                Key Sites:{' '}
                                                {bk.keyLocations.join(' · ')}
                                              </div>
                                            )}
                                        </div>
                                      </label>
                                      <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                                        {bk.levelRange}
                                      </span>
                                    </div>
                                  </li>
                                ))}
                              </ol>
                            </div>
                          )}

                        {/* Associated Map Folio Books */}
                        {selectedCampaign.moduleMapFolios &&
                          selectedCampaign.moduleMapFolios.length > 0 && (
                            <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1A1820] p-4 space-y-3">
                              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                                <MapIcon className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400 shrink-0" />
                                <span>
                                  Associated Map Folios (
                                  {selectedCampaign.moduleMapFolios.length})
                                </span>
                              </div>
                              <div className="space-y-3">
                                {selectedCampaign.moduleMapFolios.map((folio) => (
                                  <div
                                    key={folio.id}
                                    className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-2"
                                  >
                                    <div>
                                      <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                                        {folio.title}
                                      </div>
                                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                        {folio.description}
                                      </p>
                                    </div>
                                    <ul className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                                      {folio.maps.map((fm) => {
                                        const linkedSavedMap =
                                          selectedCampaignMaps.find(
                                            (sm) => sm.name === fm.name
                                          );
                                        return (
                                          <li
                                            key={fm.name}
                                            className="py-2 first:pt-1 last:pb-0 flex items-center justify-between gap-2"
                                          >
                                            <div className="min-w-0">
                                              <div className="font-medium text-slate-800 dark:text-slate-200 truncate">
                                                {fm.name}
                                              </div>
                                              <div className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                                                {fm.gridCols}×{fm.gridRows} grid
                                              </div>
                                            </div>
                                            {linkedSavedMap && (
                                              <div className="flex items-center gap-1 shrink-0">
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    openExistingMapInEditor(
                                                      linkedSavedMap
                                                    )
                                                  }
                                                  className="min-h-[32px] px-2 py-1 rounded border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                                                >
                                                  Edit
                                                </button>
                                                <button
                                                  type="button"
                                                  onClick={() => {
                                                    onPushMapToCampaign(
                                                      linkedSavedMap,
                                                      selectedCampaign
                                                    );
                                                    onChangeSection('combat');
                                                  }}
                                                  className="min-h-[32px] px-2.5 py-1 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-[11px] font-semibold"
                                                >
                                                  Load
                                                </button>
                                              </div>
                                            )}
                                          </li>
                                        );
                                      })}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                      </div>
                    </section>
                  )}

                  {/* DM-Only On Deck Creatures & NPCs for Selected Campaign */}
                  {userRole === 'GM' && (
                    <section
                      aria-label={`On Deck Monsters for ${selectedCampaign.name}`}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                            <BookOpen className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" />
                            <span>
                              On Deck Creatures &amp; NPCs ({activeOnDeckCount})
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            DM-only encounter bench for {selectedCampaign.name}. Search every edition&apos;s monster and NPC codexes to stage allies or enemies ready to drop onto the map.
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setShowMonsterCodexModal(true)}
                            className="flex-1 sm:flex-none min-h-[40px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-medium transition-colors whitespace-nowrap"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Add Creature
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowNpcCodexModal(true)}
                            className="flex-1 sm:flex-none min-h-[40px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-sky-700 dark:hover:bg-sky-600 text-white text-xs font-medium transition-colors whitespace-nowrap"
                          >
                            <UserPlus className="w-3.5 h-3.5" />
                            Add NPC
                          </button>
                        </div>
                      </div>

                      {activeOnDeckMonsters.length === 0 ? (
                        <p className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
                          No creatures or NPCs staged on deck for {selectedCampaign.name} yet. Use Add Creature or Add NPC to search across D&amp;D 5e (2014 &amp; 2024) and Pathfinder (1e &amp; 2e).
                        </p>
                      ) : (
                        <ul className="divide-y divide-slate-100 dark:divide-slate-800 border-t border-slate-100 dark:border-slate-800 text-xs">
                          {activeOnDeckMonsters.map((entry) => (
                            <li
                              key={entry.monsterId}
                              className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span
                                  className="w-3 h-3 rounded-full shrink-0"
                                  style={{ backgroundColor: entry.color }}
                                />
                                <div className="min-w-0">
                                  <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                                    {entry.name}{' '}
                                    <span className="font-mono-tabular font-normal text-slate-500 dark:text-slate-400">
                                      ×{entry.quantity}
                                    </span>
                                  </div>
                                  <div className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                    {SYSTEM_SHORT_LABELS[entry.system]} ·{' '}
                                    {entry.sourceBook} · {entry.crOrLevel} · AC{' '}
                                    {entry.ac} · HP {entry.hpMax}
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                                <div className="inline-flex items-center rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                                  <button
                                    type="button"
                                    aria-label={`Decrease ${entry.name} quantity`}
                                    onClick={() =>
                                      handleAdjustCampaignOnDeckQty(entry, -1)
                                    }
                                    className="w-8 h-8 inline-flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="font-mono-tabular w-7 text-center font-semibold text-slate-900 dark:text-slate-100">
                                    {entry.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    aria-label={`Increase ${entry.name} quantity`}
                                    onClick={() =>
                                      handleAdjustCampaignOnDeckQty(entry, 1)
                                    }
                                    className="w-8 h-8 inline-flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDropOnDeckToCombatTable(entry)
                                  }
                                  className="min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 dark:bg-[#D99A32] hover:bg-rose-700 text-[#111014] font-medium whitespace-nowrap transition-colors"
                                >
                                  <MapPin className="w-3 h-3" />
                                  Drop on Table
                                </button>

                                <button
                                  type="button"
                                  aria-label={`Remove ${entry.name} from On Deck`}
                                  onClick={() =>
                                    handleRemoveCampaignOnDeck(entry.monsterId)
                                  }
                                  className="w-8 h-8 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  )}

                  {/* DM Party Summary: Name, AC, Status Effects & Place Character into Campaign */}
                  {userRole === 'GM' && (
                    <DmPartySummarySection
                      campaigns={campaigns}
                      activeCampaign={selectedCampaign}
                      characters={characters}
                      placedTokens={room?.tokens ?? []}
                      connectedUsers={selectedCampaignConnectedUsers}
                      onInspectCharacter={handleInspectCharacter}
                      onQuickRemoveCondition={handleQuickRemoveCondition}
                      onPlaceCharacterOnMap={handlePlaceCharacterOnMap}
                      onAssignCharacterToCampaign={onAssignCharacterToCampaign}
                    />
                  )}

                  {/* Selected Campaign Roster Management + Campaign Maps */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Campaign Roster & Removal Controls */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                          <Users className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                          <span>
                            Campaign Roster ({selectedCampaign.players.length}{' '}
                            {selectedCampaign.players.length === 1
                              ? 'character'
                              : 'characters'}
                            )
                          </span>
                        </div>
                      </div>

                      {selectedCampaign.players.length === 0 ? (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          No characters placed in this campaign yet. Use the
                          picker in Party Character Summary above or share the
                          invite link.
                        </p>
                      ) : (
                        <ul className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                          {selectedCampaign.players.map((pl) => {
                            const linkedChar = characters.find(
                              (c) =>
                                c.id === pl.characterId ||
                                (pl.characterName &&
                                  c.name.toLowerCase() ===
                                    pl.characterName.toLowerCase())
                            );
                            const liveAc = linkedChar
                              ? calculateArmorClass(linkedChar).standard
                              : null;
                            const isOnline = selectedCampaignConnectedUsers.some(
                              (u) =>
                                (pl.characterId &&
                                  u.characterId === pl.characterId) ||
                                u.name.toLowerCase() ===
                                  pl.playerName.toLowerCase()
                            );

                            return (
                              <li
                                key={pl.id}
                                className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                              >
                                <div className="min-w-0">
                                  <div className="font-medium text-slate-900 dark:text-slate-100 truncate flex items-center gap-1.5">
                                    <span
                                      className={`w-2 h-2 rounded-full shrink-0 ${
                                        isOnline
                                          ? 'bg-emerald-500'
                                          : 'bg-slate-300 dark:bg-slate-600'
                                      }`}
                                    />
                                    <span className="truncate">
                                      {pl.playerName}
                                      {pl.characterName ? (
                                        <span className="font-normal text-slate-500 dark:text-slate-400">
                                          {' '}
                                          · {pl.characterName}
                                        </span>
                                      ) : null}
                                    </span>
                                  </div>
                                  <div className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                    {isOnline ? (
                                      <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                                        Online
                                      </span>
                                    ) : (
                                      'Offline'
                                    )}
                                    {' · '}Joined {pl.joinedAt}
                                    {liveAc !== null ? ` · AC ${liveAc}` : ''}
                                  </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-1 shrink-0">
                                  {linkedChar && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleInspectCharacter(
                                          linkedChar,
                                          'sheet',
                                          pl.playerName
                                        )
                                      }
                                      className="min-h-[32px] sm:min-h-[28px] inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                                    >
                                      <ScrollText className="w-3 h-3" />
                                      Sheet
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    aria-label={`Remove ${pl.playerName} from ${selectedCampaign.name}`}
                                    onClick={async () => {
                                      await onRemoveCampaignPlayer(
                                        selectedCampaign.id,
                                        pl.id
                                      );
                                      setStatusMessage(
                                        `Removed ${pl.playerName} from "${selectedCampaign.name}".`
                                      );
                                      window.setTimeout(
                                        () => setStatusMessage(''),
                                        3500
                                      );
                                    }}
                                    className="min-h-[32px] sm:min-h-[28px] inline-flex items-center gap-1 px-2 py-1 rounded border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 whitespace-nowrap"
                                  >
                                    <UserMinus className="w-3 h-3" />
                                    Remove
                                  </button>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>

                    {/* Campaign Maps Placed in Selected Campaign */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                          <MapIcon className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                          <span>
                            Campaign Maps ({selectedCampaignMaps.length})
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => openNewMapForCampaign(selectedCampaign)}
                          className="min-h-[34px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 whitespace-nowrap"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add Map
                        </button>
                      </div>

                      {selectedCampaignMaps.length === 0 ? (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          No maps placed in {selectedCampaign.name} yet — tap
                          Add Map to build one in the Map Editor.
                        </p>
                      ) : (
                        <ul className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                          {selectedCampaignMaps.map((campMap) => {
                            const isAllowed = campMap.visibleToPlayers !== false;
                            return (
                              <li
                                key={campMap.id}
                                className="py-2.5 flex flex-col gap-2"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="min-w-0">
                                    <span className="font-semibold text-slate-900 dark:text-slate-100 truncate block">
                                      {campMap.name}
                                    </span>
                                    <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                                      {campMap.gridCols}×{campMap.gridRows} (
                                      {campMap.gridCols * 5}×
                                      {campMap.gridRows * 5} ft)
                                      {campMap.stagedMonsters &&
                                      campMap.stagedMonsters.length > 0
                                        ? ` · ${totalOnDeckCount(
                                            campMap.stagedMonsters
                                          )} on deck`
                                        : ''}
                                    </span>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-1 shrink-0">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onUpdateMap(campMap.id, {
                                          visibleToPlayers: !isAllowed,
                                        })
                                      }
                                      className={`min-h-[32px] sm:min-h-[28px] inline-flex items-center gap-1 px-2 py-1 rounded border whitespace-nowrap transition-colors ${
                                        isAllowed
                                          ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                                          : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
                                      }`}
                                    >
                                      {isAllowed ? (
                                        <>
                                          <Eye className="w-3 h-3" />
                                          Players
                                        </>
                                      ) : (
                                        <>
                                          <EyeOff className="w-3 h-3" />
                                          DM Only
                                        </>
                                      )}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        openExistingMapInEditor(campMap)
                                      }
                                      className="min-h-[32px] sm:min-h-[28px] inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                                    >
                                      <Brush className="w-3 h-3" />
                                      Edit
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onPushMapToCampaign(
                                          campMap,
                                          selectedCampaign
                                        )
                                      }
                                      className="min-h-[32px] sm:min-h-[28px] inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-900 dark:bg-slate-800 hover:bg-[#D99A32] text-[#111014] whitespace-nowrap"
                                    >
                                      <Swords className="w-3 h-3" />
                                      Load
                                    </button>
                                  </div>
                                </div>

                                {campaigns.length > 1 && (
                                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                                    <span>Campaign placement:</span>
                                    <select
                                      aria-label={`Move map ${campMap.name} to another campaign`}
                                      value={campMap.campaignId ?? selectedCampaign.id}
                                      onChange={(e) =>
                                        onUpdateMap(campMap.id, {
                                          campaignId: e.target.value,
                                        })
                                      }
                                      className="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-700 dark:text-slate-200"
                                    >
                                      {campaigns.map((c) => (
                                        <option key={c.id} value={c.id}>
                                          {c.name}
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  </div>
                </section>
              )}
            </>
          )}

          {/* Create Campaign Modal (Published Module Search + Homebrew + DM Profile & Table Role) */}
          {showCreateCampaign && (
            <CreateCampaignModal
              defaultSystem={selectedCampaign?.system ?? activeSystem}
              defaultDmName={userName || 'Dungeon Master'}
              userRole={userRole}
              onChangeUserRole={onChangeUserRole}
              onClose={() => setShowCreateCampaign(false)}
              onCreate={handleCreateCampaignSubmit}
            />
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

      {/* DM Full Character Sheet / Conditions / Add Items Modal */}
      {inspectedCharacter && inspecting && (
        <DmCharacterInspectorModal
          character={inspectedCharacter}
          campaign={selectedCampaign}
          playerName={inspecting.playerName}
          initialTab={inspecting.tab}
          onClose={() => setInspecting(null)}
          onUpdateCharacter={onUpdateCharacter}
        />
      )}

      {/* DM-Only Multi-Edition Monster Codex Search Modal (Available Outside Map Creation) */}
      {userRole === 'GM' && showMonsterCodexModal && (
        <MonsterCodexSearchPanel
          mode="modal"
          defaultSystem={
            selectedCampaign?.system ?? room?.system ?? activeSystem
          }
          campaignName={selectedCampaign?.name}
          onDeckMonsters={activeOnDeckMonsters}
          onStageMonster={handleStageMonsterForCampaign}
          onPlaceMonsterNow={handlePlaceMonsterNowFromCodex}
          onClose={() => setShowMonsterCodexModal(false)}
        />
      )}

      {/* DM-Only Multi-Edition NPC Codex Search Modal */}
      {userRole === 'GM' && showNpcCodexModal && (
        <NpcCodexSearchPanel
          mode="modal"
          defaultSystem={
            selectedCampaign?.system ?? room?.system ?? activeSystem
          }
          campaignName={selectedCampaign?.name}
          onDeckMonsters={activeOnDeckMonsters}
          onStageNpc={handleStageMonsterForCampaign}
          onPlaceNpcNow={handlePlaceMonsterNowFromCodex}
          onClose={() => setShowNpcCodexModal(false)}
        />
      )}
    </div>
  );
};
