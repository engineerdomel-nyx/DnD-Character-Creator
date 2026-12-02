import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Dices,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  ScrollText,
  Settings,
  Shield,
  X,
} from 'lucide-react';
import { cryptoIdSuffix, rollCryptoD20 } from './engine/diceRandom';
import type { DmSectionTab } from './components/DungeonMasterWorkspace';
import { MythosForgeLogo } from './components/MythosForgeLogo';
import { SourcebookBackground } from './components/SourcebookBackground';
import { WorkspaceSelectionHub } from './components/WorkspaceSelectionHub';
import {
  PRESET_MAPS,
  SEED_CAMPAIGNS,
  SEED_CHARACTERS,
  type PresetMapDefinition,
} from './data/seedCharacters';
import { hydrateCharacterSheet } from './engine/editionSkills';
import {
  calculateArmorClass,
  getAbilityMod,
  SYSTEM_SHORT_LABELS,
} from './engine/rulesMath';
import {
  readWindowShareLinkParams,
  type ParsedShareLinkState,
} from './engine/shareLinkParams';
import { shouldDefaultSidebarOpen } from './utils/touchGestures';
import { useCombatRoomSocket } from './hooks/useCombatRoomSocket';
import type {
  Campaign,
  CharacterSheet,
  CombatRollEvent,
  CompendiumEntry,
  ConnectedRoomUser,
  GameSystem,
  HomebrewEntry,
  SpellEntry,
  StagedMonsterEntry,
  TacticalMap,
  WeaponEntry,
} from './types/ttrpg';

const CharacterSheetView = lazy(() =>
  import('./components/CharacterSheetView').then((m) => ({
    default: m.CharacterSheetView,
  }))
);
const DungeonMasterWorkspace = lazy(() =>
  import('./components/DungeonMasterWorkspace').then((m) => ({
    default: m.DungeonMasterWorkspace,
  }))
);
const RulesLibraryView = lazy(() =>
  import('./components/RulesLibraryView').then((m) => ({
    default: m.RulesLibraryView,
  }))
);
const OptionsView = lazy(() =>
  import('./components/OptionsView').then((m) => ({
    default: m.OptionsView,
  }))
);
const CustomCharacterSheetBuilder = lazy(() =>
  import('./components/CustomCharacterSheetBuilder').then((m) => ({
    default: m.CustomCharacterSheetBuilder,
  }))
);

interface WorkspaceErrorBoundaryProps {
  resetKey: string;
  onReturnHome: () => void;
  children: React.ReactNode;
}

interface WorkspaceErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class WorkspaceErrorBoundary extends React.Component<
  WorkspaceErrorBoundaryProps,
  WorkspaceErrorBoundaryState
> {
  state: WorkspaceErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: unknown): WorkspaceErrorBoundaryState {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : 'Unexpected workspace error.',
    };
  }

  componentDidUpdate(prevProps: WorkspaceErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, message: '' });
    }
  }

  componentDidCatch(error: unknown) {
    console.error('MythosForge workspace error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="mf-card max-w-xl mx-auto rounded-xl p-6 text-center space-y-3">
          <h2 className="font-display text-xl font-bold text-[#F8E3B5]">
            Workspace Recovery
          </h2>
          <p className="text-sm text-[#D4C8B4]">
            {this.state.message || 'Something went wrong while rendering this panel.'}
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-[#D99A32] text-[#111014] text-xs font-bold cursor-pointer"
            >
              Retry View
            </button>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                this.props.onReturnHome();
              }}
              className="min-h-[40px] px-4 py-2 rounded-lg border border-[#D99A32]/50 bg-[#1A1820] text-[#F1E8D8] text-xs font-semibold cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}

const WorkspaceLoadingFallback: React.FC = () => (
  <div className="mf-card max-w-3xl mx-auto rounded-xl p-8 text-center">
    <p className="font-display text-sm uppercase tracking-[0.2em] text-[#E8B95C]">
      ◆ Loading MythosForge Module ◆
    </p>
  </div>
);

type WorkspaceTab = 'sheet' | 'dm' | 'rules' | 'options';

const TAB_TITLES: Record<WorkspaceTab, string> = {
  sheet: 'Character Sheet',
  dm: 'Dungeon Master Area',
  rules: 'Official Rules Compendium',
  options: 'Options & Join Campaign',
};

export default function App() {
  // Parse query/hash params once on mount (?tab=dm&room=table-alpha&user=Player2&join=VAELOR-5524)
  const [initialShareLink] = useState<ParsedShareLinkState>(() =>
    readWindowShareLinkParams()
  );
  const initialJoinParam = initialShareLink.params.join || '';
  const initialRoomParam = initialShareLink.resolved.roomId;
  const storedPlayerName = (() => {
    try {
      return typeof window !== 'undefined'
        ? window.localStorage.getItem('tome_player_name')
        : null;
    } catch {
      return null;
    }
  })();
  const initialUserParam =
    initialShareLink.params.user ||
    storedPlayerName ||
    `Player-${100 + (rollCryptoD20() * 43 + rollCryptoD20()) % 899}`;

  const [activeTab, setActiveTab] = useState<WorkspaceTab>(
    initialShareLink.resolved.tab
  );
  const [workspaceView, setWorkspaceView] = useState<'home' | 'hub' | 'content'>(
    initialShareLink.source !== 'none' ? 'content' : 'home'
  );
  const [dmSection, setDmSection] = useState<DmSectionTab>(
    initialShareLink.resolved.dmSection
  );
  const [rulesViewRequest, setRulesViewRequest] = useState<{
    mode: 'entries' | 'books' | 'compare';
    nonce: number;
  }>({ mode: 'entries', nonce: 0 });
  const [createCharacterRequest, setCreateCharacterRequest] = useState<{
    system: GameSystem;
    nonce: number;
  } | null>(null);
  const [expandedAreas, setExpandedAreas] = useState<Record<WorkspaceTab, boolean>>({
    sheet: true,
    dm: initialShareLink.resolved.tab === 'dm',
    rules: initialShareLink.resolved.tab === 'rules',
    options: initialShareLink.resolved.tab === 'options',
  });
  const [expandedEditions, setExpandedEditions] = useState<Record<GameSystem, boolean>>({
    '5e-2014': true,
    '5e-2024': false,
    pf1e: false,
    pf2e: false,
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('tome_sidebar_open');
      if (saved !== null) return saved === 'true';
    } catch {
      // ignore storage errors
    }
    return typeof window !== 'undefined'
      ? shouldDefaultSidebarOpen(window.innerWidth)
      : true;
  });
  const [roomId, setRoomId] = useState(initialRoomParam);
  const [userName, setUserName] = useState(initialUserParam);
  const [userRole, setUserRole] = useState<'GM' | 'Player'>(
    initialShareLink.resolved.role
  );

  const [characters, setCharacters] = useState<CharacterSheet[]>(SEED_CHARACTERS);
  const [activeCharId, setActiveCharId] = useState<string>(SEED_CHARACTERS[0].id);
  const [savedMaps, setSavedMaps] = useState<PresetMapDefinition[]>(PRESET_MAPS);
  const [campaigns, setCampaigns] = useState<Campaign[]>(SEED_CAMPAIGNS);
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(
    SEED_CAMPAIGNS.find((c) => c.roomId === initialRoomParam)?.id ??
      SEED_CAMPAIGNS[0]?.id ??
      ''
  );
  const [roomPresence, setRoomPresence] = useState<
    Record<string, ConnectedRoomUser[]>
  >({});
  const [joinedCampaignIds, setJoinedCampaignIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('tome_joined_campaigns');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [localRolls, setLocalRolls] = useState<CombatRollEvent[]>([]);
  const [liveSyncNotice, setLiveSyncNotice] = useState<string>('');
  const [customSheetWindowOpen, setCustomSheetWindowOpen] = useState(false);
  const mainScrollRef = useRef<HTMLDivElement | null>(null);

  const socket = useCombatRoomSocket(roomId, userName, userRole, activeCharId, {
    onCharacterUpdated: (rawUpdated) => {
      const updated = hydrateCharacterSheet(rawUpdated);
      setCharacters((prev) => {
        const existing = prev.find((c) => c.id === updated.id);
        if (existing && updated.id === activeCharId && userRole === 'Player') {
          const prevConds = existing.conditions
            .map((c) => (c.value ? `${c.name} ${c.value}` : c.name))
            .join(',');
          const nextConds = updated.conditions
            .map((c) => (c.value ? `${c.name} ${c.value}` : c.name))
            .join(',');
          const prevItems =
            (existing.inventory?.length ?? 0) + existing.weapons.length;
          const nextItems =
            (updated.inventory?.length ?? 0) + updated.weapons.length;

          if (prevConds !== nextConds) {
            const summary =
              updated.conditions.length > 0
                ? updated.conditions
                    .map((c) => (c.value ? `${c.name} ${c.value}` : c.name))
                    .join(', ')
                : 'None (cleared)';
            setLiveSyncNotice(
              `DM updated conditions on ${updated.name}: ${summary}`
            );
          } else if (nextItems > prevItems) {
            setLiveSyncNotice(
              `DM added new equipment to ${updated.name}'s character sheet.`
            );
          } else if (existing.hp.current !== updated.hp.current) {
            setLiveSyncNotice(
              `DM updated ${updated.name}'s HP to ${updated.hp.current}/${updated.hp.max}.`
            );
          }
        }
        return prev.some((c) => c.id === updated.id)
          ? prev.map((c) => (c.id === updated.id ? updated : c))
          : [updated, ...prev];
      });
    },
    onCampaignUpdated: (updatedCampaign) => {
      setCampaigns((prev) =>
        prev.some((c) => c.id === updatedCampaign.id)
          ? prev.map((c) =>
              c.id === updatedCampaign.id ? updatedCampaign : c
            )
          : [updatedCampaign, ...prev]
      );
    },
    onMapsUpdated: (updatedMaps) => {
      if (Array.isArray(updatedMaps)) {
        setSavedMaps(updatedMaps);
      }
    },
    onRoomPresenceUpdated: (presence) => {
      setRoomPresence(presence);
    },
  });

  useEffect(() => {
    if (!liveSyncNotice) return;
    const timer = window.setTimeout(() => setLiveSyncNotice(''), 6000);
    return () => window.clearTimeout(timer);
  }, [liveSyncNotice]);

  // Reset viewing-area scroll to top when switching workspaces or characters
  useEffect(() => {
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab, workspaceView, dmSection, rulesViewRequest.nonce, activeCharId]);

  // Persist display name
  function handleChangeUserName(next: string) {
    setUserName(next);
    try {
      localStorage.setItem('tome_player_name', next);
    } catch {
      // ignore storage errors
    }
  }

  // Lock unified icon-matched dark crest theme on <html>
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  function toggleDesktopSidebar() {
    setDesktopSidebarOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('tome_sidebar_open', String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  // Load persisted characters, maps, and campaigns from backend
  useEffect(() => {
    fetch('/api/characters')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.characters) && data.characters.length > 0) {
          const hydrated = (data.characters as CharacterSheet[]).map(
            hydrateCharacterSheet
          );
          setCharacters(hydrated);
          setActiveCharId((prev) =>
            hydrated.some((c: CharacterSheet) => c.id === prev)
              ? prev
              : hydrated[0].id
          );
        }
      })
      .catch((err) => console.error('Failed loading characters:', err));

    fetch('/api/maps')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.maps) && data.maps.length > 0) {
          setSavedMaps(data.maps);
        }
      })
      .catch((err) => console.error('Failed loading maps:', err));

    fetch('/api/campaigns')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.campaigns)) {
          setCampaigns(data.campaigns);
          if (data.campaigns.length > 0) {
            const joinUpper = initialJoinParam.toUpperCase();
            const matchedByJoin = joinUpper
              ? data.campaigns.find(
                  (c: Campaign) =>
                    c.inviteCode.toUpperCase() === joinUpper ||
                    c.roomId.toUpperCase() === joinUpper ||
                    c.id.toUpperCase() === joinUpper
                )
              : undefined;
            setSelectedCampaignId((prev) =>
              data.campaigns.some((c: Campaign) => c.id === prev)
                ? prev
                : (matchedByJoin?.id ??
                    data.campaigns.find(
                      (c: Campaign) => c.roomId === initialRoomParam
                    )?.id ??
                    data.campaigns[0].id)
            );
          }
        }
      })
      .catch((err) => console.error('Failed loading campaigns:', err));

    fetch('/api/presence')
      .then((r) => r.json())
      .then((data) => {
        if (data.roomPresence && typeof data.roomPresence === 'object') {
          setRoomPresence(data.roomPresence);
        }
      })
      .catch((err) => console.error('Failed loading room presence:', err));
  }, []);

  // Keep selectedCampaignId aligned whenever roomId switches to a campaign's room
  useEffect(() => {
    const matched = campaigns.find((c) => c.roomId === roomId);
    if (matched && matched.id !== selectedCampaignId) {
      setSelectedCampaignId(matched.id);
    }
  }, [roomId, campaigns]);

  const activeChar =
    characters.find((c) => c.id === activeCharId) ?? characters[0];

  const joinedCampaigns = useMemo(
    () => campaigns.filter((c) => joinedCampaignIds.includes(c.id)),
    [campaigns, joinedCampaignIds]
  );

  async function handleUpdateCharacter(rawUpdated: CharacterSheet) {
    const updated = hydrateCharacterSheet(rawUpdated);
    setCharacters((prev) =>
      prev.map((c) => (c.id === updated.id ? updated : c))
    );
    try {
      await fetch(`/api/characters/${updated.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
    } catch (err) {
      console.error('Character save error:', err);
    }
  }

  async function handleCreateCharacter(partial: Partial<CharacterSheet>) {
    const matchingSelected = campaigns.find(
      (c) =>
        c.id === selectedCampaignId &&
        (!partial.system || c.system === partial.system)
    );
    const payload: Partial<CharacterSheet> = {
      ...partial,
      campaignId: partial.campaignId || matchingSelected?.id,
    };
    const res = await fetch('/api/characters', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const data = await res.json();
      const created = hydrateCharacterSheet(data.character as CharacterSheet);
      setCharacters((prev) =>
        prev.some((c) => c.id === created.id)
          ? prev.map((c) => (c.id === created.id ? created : c))
          : [created, ...prev]
      );
      setActiveCharId(created.id);
      setActiveTab('sheet');
      setWorkspaceView('content');
      if (data.character.system) {
        setExpandedAreas((prev) => ({ ...prev, sheet: true }));
        setExpandedEditions((prev) => ({
          ...prev,
          [data.character.system as GameSystem]: true,
        }));
      }
      if (data.campaign) {
        setCampaigns((prev) =>
          prev.some((c) => c.id === data.campaign.id)
            ? prev.map((c) => (c.id === data.campaign.id ? data.campaign : c))
            : [data.campaign, ...prev]
        );
      }
    }
  }

  function handleRollEvent(evt: CombatRollEvent) {
    setLocalRolls((prev) => [evt, ...prev].slice(0, 20));
    socket.broadcastRoll(evt);
  }

  function handleAddSpellToActiveCharacter(spell: Omit<SpellEntry, 'id'>) {
    if (!activeChar) return;
    const newSpell: SpellEntry = {
      ...spell,
      id: `sp-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    };
    handleUpdateCharacter({
      ...activeChar,
      spells: [...activeChar.spells, newSpell],
    });
  }

  function handleSpawnCharacterToMap(char: CharacterSheet) {
    const acSummary = calculateArmorClass(char);
    const dexMod = getAbilityMod(char.abilities.dex);
    socket.upsertToken({
      id: `tok-${char.id}`,
      characterId: char.id,
      ownerName: userName,
      name: char.name,
      kind: 'pc',
      system: char.system,
      x: 4,
      y: 8,
      sizeSquares: 1,
      color: '#be123c',
      hpCurrent: char.hp.current,
      hpMax: char.hp.max,
      ac: acSummary.standard,
      initiative: 10 + dexMod,
      initMod: dexMod,
      actionsRemaining: char.system === 'pf2e' ? 3 : 1,
      maxActions: char.system === 'pf2e' ? 3 : 1,
      conditions: char.conditions,
      portraitUrl: char.portraitUrl,
    });
    setActiveTab('dm');
    setDmSection('combat');
    setWorkspaceView('content');
  }

  function handleSpawnMonsterOnMap(
    monster: NonNullable<CompendiumEntry['monsterTemplate']>,
    system: GameSystem
  ) {
    socket.upsertToken({
      id: `tok-mon-${Date.now()}`,
      name: monster.name,
      kind: 'npc',
      system,
      x: 8,
      y: 4,
      sizeSquares: monster.sizeSquares,
      color: monster.color,
      hpCurrent: monster.hpMax,
      hpMax: monster.hpMax,
      ac: monster.ac,
      initiative: 10 + monster.initMod,
      initMod: monster.initMod,
      actionsRemaining: system === 'pf2e' ? 3 : 1,
      maxActions: system === 'pf2e' ? 3 : 1,
      conditions: [],
    });
    setActiveTab('dm');
    setDmSection('combat');
    setWorkspaceView('content');
  }

  function handleAddHomebrewWeaponToCharacter(entry: HomebrewEntry) {
    if (!activeChar) return;
    const diceMatch = entry.damageDice?.match(
      /((?:\d*d\d+)(?:\s*[+-]\s*(?:\d*d\d+|\d+))*)/i
    );
    const bonusMatch =
      entry.saveOrAc?.match(/\+(\d+)/) ?? entry.damageDice?.match(/\+(\d+)/);
    const dmgTypeMatch = entry.damageDice?.match(
      /(slashing|piercing|bludgeoning|fire|radiant|cold|lightning|force|psychic|necrotic|acid|poison|thunder|spirit)/i
    );
    const newWeapon: WeaponEntry = {
      id: `wpn-hb-${Date.now()}`,
      name: entry.title,
      ability: /finesse|ranged|bow/i.test(
        `${entry.saveOrAc ?? ''} ${entry.mechanicsText}`
      )
        ? 'dex'
        : 'str',
      damageDice: diceMatch ? diceMatch[1].replace(/\s+/g, '') : '1d8',
      damageType: dmgTypeMatch ? dmgTypeMatch[1].toLowerCase() : 'slashing',
      isFinesse: /finesse/i.test(`${entry.saveOrAc ?? ''} ${entry.mechanicsText}`),
      isRanged: /ranged|bow|crossbow/i.test(
        `${entry.levelOrCr} ${entry.mechanicsText}`
      ),
      mastery: entry.saveOrAc || 'Homebrew',
      magicBonus:
        entry.category === 'Magic Weapon' && bonusMatch
          ? Number(bonusMatch[1])
          : undefined,
      proficiencyRank: 'trained',
    };
    handleUpdateCharacter({
      ...activeChar,
      weapons: [...activeChar.weapons, newWeapon],
    });
  }

  async function handleSaveMap(
    mapData: Omit<PresetMapDefinition, 'id'>
  ): Promise<TacticalMap | null> {
    try {
      const res = await fetch('/api/maps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mapData),
      });
      if (res.ok) {
        const data = await res.json();
        setSavedMaps((prev) =>
          prev.some((m) => m.id === data.map.id)
            ? prev.map((m) => (m.id === data.map.id ? data.map : m))
            : [data.map, ...prev]
        );
        return data.map as TacticalMap;
      }
    } catch (err) {
      console.error('Map save error:', err);
    }
    return null;
  }

  async function handleUpdateMap(
    id: string,
    patch: Partial<TacticalMap>
  ): Promise<TacticalMap | null> {
    try {
      const res = await fetch(`/api/maps/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      if (res.ok) {
        const data = await res.json();
        setSavedMaps((prev) =>
          prev.map((m) => (m.id === id ? (data.map as TacticalMap) : m))
        );
        return data.map as TacticalMap;
      }
    } catch (err) {
      console.error('Map update error:', err);
    }
    return null;
  }

  async function handleDeleteMap(id: string) {
    try {
      const res = await fetch(`/api/maps/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setSavedMaps((prev) => prev.filter((m) => m.id !== id));
      }
    } catch (err) {
      console.error('Map delete error:', err);
    }
  }

  async function handlePushMapToCampaign(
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
  ) {
    const targetRoomId = campaign?.roomId || roomId;
    const isVisible = map.visibleToPlayers !== false;
    try {
      await fetch(`/api/rooms/${encodeURIComponent(targetRoomId)}/map`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: map.id,
          name: map.name,
          gridCols: map.gridCols,
          gridRows: map.gridRows,
          terrain: map.terrain,
          fog: map.fog ?? {},
          system: campaign?.system,
          visibleToPlayers: isVisible,
          stagedMonsters: map.stagedMonsters,
          backgroundImageUrl: map.backgroundImageUrl ?? '',
          backgroundFileName: map.backgroundFileName ?? '',
          backgroundFileType: map.backgroundFileType,
          backgroundOpacity: map.backgroundOpacity,
          backgroundFit: map.backgroundFit,
          backgroundOffsetX: map.backgroundOffsetX,
          backgroundOffsetY: map.backgroundOffsetY,
          backgroundScale: map.backgroundScale,
          customGrids: map.customGrids ?? [],
        }),
      });
    } catch (err) {
      console.error('Failed pushing map to room:', err);
      if (targetRoomId === roomId) {
        socket.loadMapPreset({
          id: map.id,
          name: map.name,
          gridCols: map.gridCols,
          gridRows: map.gridRows,
          terrain: map.terrain,
          fog: map.fog ?? {},
          visibleToPlayers: isVisible,
          stagedMonsters: map.stagedMonsters,
          backgroundImageUrl: map.backgroundImageUrl,
          backgroundFileName: map.backgroundFileName,
          backgroundFileType: map.backgroundFileType,
          backgroundOpacity: map.backgroundOpacity,
          backgroundFit: map.backgroundFit,
          backgroundOffsetX: map.backgroundOffsetX,
          backgroundOffsetY: map.backgroundOffsetY,
          backgroundScale: map.backgroundScale,
          customGrids: map.customGrids ?? [],
        });
      }
    }
    setUserRole('GM');
    if (campaign) {
      setSelectedCampaignId(campaign.id);
    }
    if (targetRoomId !== roomId) {
      setRoomId(targetRoomId);
    }
    setActiveTab('dm');
    setDmSection('combat');
    setWorkspaceView('content');
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }

  async function handleUpdateCampaignOnDeck(
    campaignId: string,
    onDeckMonsters: StagedMonsterEntry[]
  ) {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === campaignId ? { ...c, onDeckMonsters } : c))
    );
    try {
      const res = await fetch(
        `/api/campaigns/${encodeURIComponent(campaignId)}/ondeck`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ onDeckMonsters }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        if (data.campaign) {
          setCampaigns((prev) =>
            prev.map((c) => (c.id === campaignId ? data.campaign : c))
          );
        }
      }
    } catch (err) {
      console.error('Update campaign on-deck error:', err);
    }
  }

  async function handleCreateCampaign(payload: {
    name: string;
    system: GameSystem;
    dmName: string;
    description: string;
    status: Campaign['status'];
    campaignType?: Campaign['campaignType'];
    moduleId?: string;
    moduleTitle?: string;
    modulePublisher?: string;
    moduleLevelRange?: string;
    moduleSupportedSystems?: GameSystem[];
  }): Promise<Campaign | null> {
    try {
      const res = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (data.campaign) {
        setCampaigns((prev) =>
          prev.some((c) => c.id === data.campaign.id)
            ? prev.map((c) => (c.id === data.campaign.id ? data.campaign : c))
            : [data.campaign, ...prev]
        );
        if (Array.isArray(data.maps) && data.maps.length > 0) {
          setSavedMaps((prev) => {
            const incomingIds = new Set(
              data.maps.map((m: PresetMapDefinition) => m.id)
            );
            return [
              ...data.maps,
              ...prev.filter((m) => !incomingIds.has(m.id)),
            ];
          });
        }
        return data.campaign as Campaign;
      }
      return null;
    } catch (err) {
      console.error('Create campaign error:', err);
      return null;
    }
  }

  async function handleToggleCampaignBook(
    campaignId: string,
    volumeNumber: number,
    completed: boolean
  ) {
    // Optimistically update local campaign state so checkbox toggles instantaneously
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === campaignId && Array.isArray(c.moduleBooks)
          ? {
              ...c,
              moduleBooks: c.moduleBooks.map((bk) =>
                bk.volumeNumber === volumeNumber ? { ...bk, completed } : bk
              ),
            }
          : c
      )
    );
    try {
      const res = await fetch(
        `/api/campaigns/${encodeURIComponent(campaignId)}/books/${encodeURIComponent(String(volumeNumber))}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ completed }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        if (data.campaign) {
          setCampaigns((prev) =>
            prev.map((c) => (c.id === campaignId ? data.campaign : c))
          );
        }
      }
    } catch (err) {
      console.error('Toggle campaign book error:', err);
    }
  }

  async function handleDeleteCampaign(id: string) {
    try {
      const res = await fetch(`/api/campaigns/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setCampaigns((prev) => prev.filter((c) => c.id !== id));
      }
    } catch (err) {
      console.error('Delete campaign error:', err);
    }
  }

  async function handleRemoveCampaignPlayer(
    campaignId: string,
    playerId: string
  ) {
    try {
      const res = await fetch(
        `/api/campaigns/${encodeURIComponent(campaignId)}/players/${encodeURIComponent(playerId)}`,
        { method: 'DELETE' }
      );
      if (res.ok) {
        const data = await res.json();
        if (data.campaign) {
          setCampaigns((prev) =>
            prev.map((c) => (c.id === campaignId ? data.campaign : c))
          );
        }
      }
    } catch (err) {
      console.error('Remove campaign player error:', err);
    }
  }

  async function handleJoinCampaign(payload: {
    joinLinkOrCode: string;
    playerName: string;
    characterId?: string;
    characterName?: string;
  }): Promise<{ campaign?: Campaign; error?: string }> {
    try {
      const res = await fetch('/api/campaigns/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        return { error: data.error || 'Could not join campaign.' };
      }
      const joined = data.campaign as Campaign;
      setCampaigns((prev) =>
        prev.some((c) => c.id === joined.id)
          ? prev.map((c) => (c.id === joined.id ? joined : c))
          : [joined, ...prev]
      );
      setJoinedCampaignIds((prev) => {
        const next = prev.includes(joined.id) ? prev : [joined.id, ...prev];
        try {
          localStorage.setItem('tome_joined_campaigns', JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      return { campaign: joined };
    } catch (err) {
      console.error('Join campaign error:', err);
      return { error: 'Network error while joining campaign.' };
    }
  }

  function handleSelectCampaign(campaign: Campaign) {
    setSelectedCampaignId(campaign.id);
    setRoomId(campaign.roomId);
  }

  async function handleAssignCharacterToCampaign(
    campaignId: string,
    characterId: string,
    playerName?: string
  ) {
    try {
      const res = await fetch(
        `/api/campaigns/${encodeURIComponent(campaignId)}/players`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            characterId,
            playerName,
            moveFromOtherCampaigns: true,
          }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        if (data.campaign) {
          setCampaigns((prev) =>
            prev.map((c) => {
              if (c.id === data.campaign.id) return data.campaign;
              return {
                ...c,
                players: c.players.filter((p) => p.characterId !== characterId),
              };
            })
          );
        }
        if (data.character) {
          setCharacters((prev) =>
            prev.map((ch) => (ch.id === data.character.id ? data.character : ch))
          );
        }
      }
    } catch (err) {
      console.error('Assign character to campaign error:', err);
    }
  }

  function handleLaunchCampaignTableAsDm(campaign: Campaign) {
    setUserRole('GM');
    setSelectedCampaignId(campaign.id);
    setRoomId(campaign.roomId);
    setActiveTab('dm');
    setDmSection('combat');
    setWorkspaceView('content');
  }

  function handleEnterJoinedCampaignAsPlayer(campaign: Campaign) {
    setUserRole('Player');
    setSelectedCampaignId(campaign.id);
    setRoomId(campaign.roomId);
    setActiveTab('dm');
    setDmSection('combat');
    setWorkspaceView('content');
  }

  function openHomeHub() {
    setWorkspaceView('home');
    setSidebarOpen(false);
  }

  function openAreaHub(area: WorkspaceTab) {
    setActiveTab(area);
    setWorkspaceView('hub');
    setExpandedAreas((prev) => ({ ...prev, [area]: true }));
    setSidebarOpen(false);
  }

  function openCharacterSheet(characterId: string) {
    setActiveCharId(characterId);
    setActiveTab('sheet');
    setWorkspaceView('content');
    setSidebarOpen(false);
  }

  function openCreateCharacterForEdition(system: GameSystem) {
    setActiveTab('sheet');
    setWorkspaceView('content');
    setExpandedAreas((prev) => ({ ...prev, sheet: true }));
    setExpandedEditions((prev) => ({ ...prev, [system]: true }));
    setCreateCharacterRequest({ system, nonce: Date.now() });
    setSidebarOpen(false);
  }

  function openDmSection(section: DmSectionTab) {
    setActiveTab('dm');
    setDmSection(section);
    setWorkspaceView('content');
    setExpandedAreas((prev) => ({ ...prev, dm: true }));
    setSidebarOpen(false);
  }

  function openRulesSection(mode: 'entries' | 'books' | 'compare') {
    setActiveTab('rules');
    setRulesViewRequest({ mode, nonce: Date.now() });
    setWorkspaceView('content');
    setExpandedAreas((prev) => ({ ...prev, rules: true }));
    setSidebarOpen(false);
  }

  function openOptionsSection(anchorId: string) {
    setActiveTab('options');
    setWorkspaceView('content');
    setExpandedAreas((prev) => ({ ...prev, options: true }));
    setSidebarOpen(false);
    if (anchorId === 'options-custom-sheet') {
      setCustomSheetWindowOpen(true);
      return;
    }
    window.setTimeout(() => {
      document
        .getElementById(anchorId)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  const navItems: {
    id: WorkspaceTab;
    label: string;
    mobileLabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'sheet', label: 'Character Sheet', mobileLabel: 'Sheet', icon: ScrollText },
    { id: 'dm', label: 'Dungeon Master', mobileLabel: 'DM Hub', icon: Shield },
    { id: 'rules', label: 'Rules Compendium', mobileLabel: 'Rules', icon: BookOpen },
    { id: 'options', label: 'Options', mobileLabel: 'Options', icon: Settings },
  ];

  const combinedRolls = socket.room?.rollLog?.length
    ? socket.room.rollLog
    : localRolls;

  return (
    <div className="relative isolate h-dvh overflow-hidden flex bg-transparent text-[#F1E8D8] print:h-auto print:overflow-visible">
      {/* Full-Viewport Sourcebook Covers Base Background */}
      <SourcebookBackground />

      {/* Mobile/Tablet Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="no-print fixed inset-0 z-30 bg-[#0A090C]/80 lg:hidden"
        />
      )}

      {/* Left Navigation Sidebar (Stationary on Desktop & Drawer on Mobile/Tablet) */}
      <aside
        data-testid="tome-sidebar"
        data-collapsed={desktopSidebarOpen ? 'false' : 'true'}
        className={`no-print fixed inset-y-0 left-0 z-40 h-full bg-gradient-to-b from-[#1C1824] via-[#191620] to-[#14121A] border-r border-[#D99A32]/25 flex flex-col justify-between transition-all duration-200 overflow-hidden shadow-[4px_0_24px_rgba(0,0,0,0.55)] ${
          sidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'
        } ${
          desktopSidebarOpen
            ? 'lg:static lg:z-auto lg:translate-x-0 lg:w-64 lg:shrink-0'
            : 'lg:static lg:z-auto lg:translate-x-0 lg:w-0 lg:border-r-0 lg:pointer-events-none'
        }`}
      >
        <div className="flex flex-col min-h-0 flex-1 w-64">
          {/* Deep Iron Sidebar Header with Official MythosForge Emblem */}
          <div className="relative h-16 px-3 bg-gradient-to-r from-[#1F1824] via-[#1A1721] to-[#1A1820] border-b border-[#D99A32]/30 flex items-center justify-between gap-1.5 shrink-0 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_16%_50%,rgba(232,91,36,0.18),transparent_70%)]"
            />
            <button
              type="button"
              onClick={openHomeHub}
              className="relative flex items-center gap-2 min-w-0 text-left group"
            >
              <MythosForgeLogo
                alt="MythosForge logo"
                className="w-8 h-8 rounded-lg shrink-0"
              />
              <span className="font-display text-[15px] font-extrabold tracking-wide mf-title-gold whitespace-nowrap">
                MythosForge
              </span>
            </button>
            <button
              type="button"
              data-testid="collapse-sidebar-btn"
              aria-label="Collapse MythosForge navigation"
              title="Collapse navigation"
              onClick={toggleDesktopSidebar}
              className="relative hidden lg:inline-flex items-center justify-center w-7 h-7 rounded-lg text-[#A99E8D] hover:text-[#E8B95C] hover:bg-[#2F2A37] transition-colors shrink-0"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setSidebarOpen(false)}
              className="relative p-1.5 rounded-lg text-[#A99E8D] hover:text-[#F1E8D8] hover:bg-[#2F2A37] lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-3.5 space-y-5 overflow-y-auto flex-1">
            <nav aria-label="Primary Workspaces" className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = workspaceView !== 'home' && activeTab === item.id;
                const isExpanded = expandedAreas[item.id];
                return (
                  <div key={item.id} className="space-y-1">
                    <div
                      className={`flex items-center rounded-lg transition-all ${
                        active
                          ? 'mf-nav-active'
                          : 'border border-transparent text-[#D4C8B4] hover:bg-[#2B2534] hover:border-[#D99A32]/25 hover:text-[#F8E3B5]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => openAreaHub(item.id)}
                        className="flex-1 min-w-0 min-h-[44px] flex items-center gap-2.5 pl-2.5 pr-1 py-2.5 text-left text-sm font-semibold whitespace-nowrap"
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            active
                              ? 'text-[#E8B95C] drop-shadow-[0_0_6px_rgba(232,185,92,0.55)]'
                              : 'text-[#D99A32]/85'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </button>
                      <button
                        type="button"
                        aria-label={
                          isExpanded
                            ? `Collapse ${item.label} menu`
                            : `Expand ${item.label} menu`
                        }
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedAreas((prev) => ({
                            ...prev,
                            [item.id]: !prev[item.id],
                          }))
                        }
                        className={`w-8 min-h-[44px] flex items-center justify-center rounded-r-lg transition-colors shrink-0 ${
                          active
                            ? 'hover:bg-[#E8B95C]/20 text-[#F8E3B5]'
                            : 'hover:bg-[#363140] text-[#A99E8D]'
                        }`}
                      >
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4 shrink-0" />
                        ) : (
                          <ChevronRight className="w-4 h-4 shrink-0" />
                        )}
                      </button>
                    </div>

                  {/* Character Sheet Dropdown: 4 Collapsible Edition Dropdowns -> Characters -> Create New Character */}
                  {item.id === 'sheet' && isExpanded && (
                    <div className="ml-3 pl-2.5 border-l border-slate-200 dark:border-slate-800 space-y-1">
                      {(
                        [
                          ['5e-2014', 'D&D 5e (2014)'],
                          ['5e-2024', 'D&D 5.5 (2024)'],
                          ['pf1e', 'Pathfinder 1e'],
                          ['pf2e', 'Pathfinder 2e'],
                        ] as [GameSystem, string][]
                      ).map(([sys, editionLabel]) => {
                        const editionChars = characters.filter(
                          (c) => c.system === sys
                        );
                        const edOpen = expandedEditions[sys];
                        const hasActiveChar =
                          workspaceView === 'content' &&
                          activeTab === 'sheet' &&
                          activeChar?.system === sys;
                        return (
                          <div key={sys} className="space-y-0.5">
                            <button
                              type="button"
                              aria-expanded={edOpen}
                              onClick={() =>
                                setExpandedEditions((prev) => ({
                                  ...prev,
                                  [sys]: !prev[sys],
                                }))
                              }
                              className={`w-full min-h-[36px] px-2 py-1.5 rounded-md flex items-center justify-between gap-2 text-xs font-medium transition-colors ${
                                hasActiveChar
                                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
                              }`}
                            >
                              <span className="flex items-center gap-1.5 min-w-0">
                                {edOpen ? (
                                  <ChevronDown className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                                ) : (
                                  <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                                )}
                                <span className="truncate">{editionLabel}</span>
                              </span>
                              <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                                {editionChars.length}
                              </span>
                            </button>

                            {edOpen && (
                              <div className="ml-3 pl-2 border-l border-slate-200/80 dark:border-slate-800 space-y-0.5 py-0.5">
                                {editionChars.map((c) => {
                                  const isSelected =
                                    workspaceView === 'content' &&
                                    activeTab === 'sheet' &&
                                    c.id === activeChar?.id;
                                  return (
                                    <button
                                      key={c.id}
                                      type="button"
                                      onClick={() => openCharacterSheet(c.id)}
                                      className={`w-full min-h-[36px] text-left px-2 py-1.5 rounded-md transition-colors ${
                                        isSelected
                                          ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 font-semibold'
                                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                                      }`}
                                    >
                                      <div className="text-xs truncate">
                                        {c.name}
                                      </div>
                                      <div className="text-[10px] font-mono-tabular text-slate-400 dark:text-slate-500 truncate">
                                        Lvl {c.level} · {c.className}
                                      </div>
                                    </button>
                                  );
                                })}

                                {/* Create New Character entry under the final character in each edition dropdown */}
                                <button
                                  type="button"
                                  data-testid={`create-char-${sys}`}
                                  onClick={() => openCreateCharacterForEdition(sys)}
                                  className="w-full min-h-[34px] text-left px-2 py-1.5 rounded-md flex items-center gap-1.5 text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                                >
                                  <Plus className="w-3.5 h-3.5 shrink-0" />
                                  <span className="truncate">Create New Character</span>
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Dungeon Master Collapsible Dropdown */}
                  {item.id === 'dm' && isExpanded && (
                    <div className="ml-3 pl-2.5 border-l border-slate-200 dark:border-slate-800 space-y-0.5">
                      {(
                        [
                          ['combat', 'Combat Table'],
                          ['map-editor', 'Map Editor'],
                          ['campaigns', 'Campaigns'],
                          ['homebrew', 'Homebrew Studio'],
                        ] as [DmSectionTab, string][]
                      ).map(([sec, secLabel]) => {
                        const subActive =
                          workspaceView === 'content' &&
                          activeTab === 'dm' &&
                          dmSection === sec;
                        return (
                          <button
                            key={sec}
                            type="button"
                            onClick={() => openDmSection(sec)}
                            className={`w-full min-h-[36px] text-left px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                              subActive
                                ? 'bg-slate-100 dark:bg-slate-800 text-rose-700 dark:text-rose-400'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
                            }`}
                          >
                            {secLabel}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Rules Compendium Collapsible Dropdown */}
                  {item.id === 'rules' && isExpanded && (
                    <div className="ml-3 pl-2.5 border-l border-slate-200 dark:border-slate-800 space-y-0.5">
                      {(
                        [
                          ['entries', 'Compendium Entries'],
                          ['books', 'Source Books & PDFs'],
                          ['compare', 'Edition Comparison'],
                        ] as ['entries' | 'books' | 'compare', string][]
                      ).map(([mode, label]) => {
                        const subActive =
                          workspaceView === 'content' &&
                          activeTab === 'rules' &&
                          rulesViewRequest.mode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => openRulesSection(mode)}
                            className={`w-full min-h-[36px] text-left px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                              subActive
                                ? 'bg-slate-100 dark:bg-slate-800 text-rose-700 dark:text-rose-400'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Options Collapsible Dropdown */}
                  {item.id === 'options' && isExpanded && (
                    <div className="ml-3 pl-2.5 border-l border-[#363140] space-y-0.5">
                      {(
                        [
                          ['options-join-campaign', 'Join Campaign & Room'],
                          ['options-custom-sheet', 'Custom Character Sheet'],
                        ] as [string, string][]
                      ).map(([anchorId, label]) => (
                        <button
                          key={anchorId}
                          type="button"
                          onClick={() => openOptionsSection(anchorId)}
                          className="w-full min-h-[36px] text-left px-2.5 py-1.5 rounded-md text-xs font-medium text-[#A99E8D] hover:text-[#F1E8D8] hover:bg-[#2F2A37] transition-colors"
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          </div>
        </div>

        {/* Active Character & Room Summary */}
        <div className="p-4 w-64 bg-[#15131B] border-t border-[#D99A32]/25 space-y-3 text-xs shrink-0">
          {activeChar && (
            <div>
              <div className="text-[#A99E8D]">Active Character</div>
              <div className="font-semibold text-[#F1E8D8] truncate mt-0.5">
                {activeChar.name}
              </div>
              <div className="text-[#E8B95C] font-mono-tabular">
                {SYSTEM_SHORT_LABELS[activeChar.system]} · Lvl {activeChar.level}
              </div>
            </div>
          )}
          <div className="pt-2 border-t border-[#363140] flex items-center justify-between text-[#A99E8D]">
            <span className="truncate">Room: {roomId}</span>
            <span className="font-mono-tabular text-[#CEAEF5]">
              {socket.connected ? 'Live' : 'Local'}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Content Area (Stationary Top Bar + Independent Scrollable Viewing Area) */}
      <div className="flex-1 min-w-0 h-full flex flex-col overflow-hidden print:h-auto print:overflow-visible">
        {/* Top Bar (Stationary Deep Iron Header + Collapsible MythosForge Toggle + Crypto Quick d20 Roll) */}
        <header className="no-print shrink-0 min-h-[56px] lg:h-16 pt-safe px-3 sm:px-6 bg-gradient-to-r from-[#1A1622] via-[#1A1820] to-[#1D1724] border-b border-[#D99A32]/28 shadow-[0_4px_20px_rgba(0,0,0,0.45)] flex items-center justify-between gap-2 sm:gap-4 z-20">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setSidebarOpen(true)}
              className="w-11 h-11 lg:hidden inline-flex items-center justify-center rounded-lg bg-[#242129] border border-[#D99A32]/30 text-[#F1E8D8] hover:border-[#E8B95C]/60 hover:bg-[#2F2A37] shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              data-testid="toggle-sidebar-btn"
              aria-label={
                desktopSidebarOpen
                  ? 'Collapse MythosForge sidebar'
                  : 'Open MythosForge sidebar'
              }
              title={
                desktopSidebarOpen
                  ? 'Collapse MythosForge navigation'
                  : 'Open MythosForge navigation'
              }
              onClick={toggleDesktopSidebar}
              className="hidden lg:inline-flex items-center justify-center gap-1.5 min-h-[38px] px-2.5 rounded-lg bg-[#242129] border border-[#D99A32]/30 text-[#D4C8B4] hover:text-[#E8B95C] hover:border-[#E8B95C]/60 hover:bg-[#2F2A37] transition-colors shrink-0"
            >
              {desktopSidebarOpen ? (
                <PanelLeftClose className="w-4 h-4" />
              ) : (
                <>
                  <PanelLeftOpen className="w-4 h-4 text-[#E8B95C]" />
                  <span className="text-xs font-semibold">Menu</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2 text-sm min-w-0">
              <MythosForgeLogo
                alt=""
                className={`w-7 h-7 rounded-md shrink-0 ${
                  desktopSidebarOpen ? 'lg:hidden' : ''
                }`}
              />
              <button
                type="button"
                onClick={openHomeHub}
                className={`font-display whitespace-nowrap transition-colors ${
                  workspaceView === 'home'
                    ? 'font-extrabold tracking-wide mf-title-gold'
                    : 'text-[#A99E8D] hover:text-[#E8B95C] hidden sm:inline'
                }`}
              >
                MythosForge
              </button>
              {workspaceView !== 'home' && (
                <>
                  <span className="text-[#7F7568] hidden sm:inline">/</span>
                  {workspaceView === 'content' ? (
                    <button
                      type="button"
                      onClick={() => openAreaHub(activeTab)}
                      className="font-display font-bold text-[#F1E8D8] hover:text-[#E8B95C] transition-colors truncate"
                    >
                      {TAB_TITLES[activeTab]}
                    </button>
                  ) : (
                    <span className="font-display font-bold text-[#F1E8D8] truncate">
                      {TAB_TITLES[activeTab]}
                    </span>
                  )}
                </>
              )}
              {workspaceView === 'content' && activeTab === 'sheet' && activeChar && (
                <>
                  <span className="text-[#7F7568] hidden md:inline">/</span>
                  <span className="text-[#D4C8B4] hidden md:inline truncate">
                    {activeChar.name}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                const d20 = rollCryptoD20();
                handleRollEvent({
                  id: `roll-${Date.now()}-${cryptoIdSuffix(5)}`,
                  timestamp: new Date().toTimeString().slice(0, 5),
                  actorName: activeChar?.name ?? userName,
                  system: activeChar?.system ?? '5e-2024',
                  label: 'Quick d20 Roll',
                  formula: '1d20',
                  rolls: [d20],
                  total: d20,
                  outcome:
                    d20 === 20
                      ? 'Natural 20'
                      : d20 === 1
                        ? 'Natural 1'
                        : undefined,
                });
              }}
              className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold transition-all whitespace-nowrap"
            >
              <Dices className="w-4 h-4" />
              <span className="hidden sm:inline">Roll d20</span>
              <span className="sm:hidden">d20</span>
            </button>
          </div>
        </header>

        {/* Active Workspace Viewing Area (Only Scrollable Region) */}
        <div
          ref={mainScrollRef}
          data-testid="viewing-area-scroll"
          className={`flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain print:overflow-visible ${
            customSheetWindowOpen ? 'print:hidden' : ''
          }`}
        >
        <main className="px-3 pt-4 sm:px-6 sm:pt-6 pb-24 lg:pb-6 max-w-[1440px] w-full mx-auto print:p-0 print:pb-0 print:max-w-none">
          {liveSyncNotice && (
            <div
              role="status"
              className="no-print mb-4 px-4 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 flex items-center justify-between gap-3 text-xs sm:text-sm font-medium text-amber-950 dark:text-amber-200"
            >
              <span>{liveSyncNotice}</span>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => setLiveSyncNotice('')}
                className="p-1 rounded hover:bg-amber-200/60 dark:hover:bg-amber-900/60 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {(workspaceView === 'home' || workspaceView === 'hub') && (
            <WorkspaceSelectionHub
              area={workspaceView === 'home' ? 'home' : activeTab}
              characters={characters}
              activeCharacterId={activeCharId}
              campaignCount={campaigns.length}
              mapCount={savedMaps.length}
              onSelectArea={openAreaHub}
              onSelectCharacter={openCharacterSheet}
              onCreateCharacterForEdition={openCreateCharacterForEdition}
              onSelectDmSection={openDmSection}
              onSelectRulesSection={openRulesSection}
              onSelectOptionsSection={openOptionsSection}
            />
          )}

          <WorkspaceErrorBoundary
            resetKey={`${workspaceView}:${activeTab}:${dmSection}:${activeCharId}`}
            onReturnHome={openHomeHub}
          >
            <Suspense fallback={<WorkspaceLoadingFallback />}>
              {workspaceView === 'content' && activeTab === 'sheet' && (
                <CharacterSheetView
                  characters={characters}
                  activeCharacterId={activeCharId}
                  createRequest={createCharacterRequest}
                  onConsumeCreateRequest={() => setCreateCharacterRequest(null)}
                  onUpdateCharacter={handleUpdateCharacter}
                  onCreateCharacter={handleCreateCharacter}
                  onRollEvent={handleRollEvent}
                  onSpawnToMap={handleSpawnCharacterToMap}
                  recentRolls={combinedRolls}
                />
              )}

              {workspaceView === 'content' && activeTab === 'dm' && (
                <DungeonMasterWorkspace
                  activeSection={dmSection}
                  onChangeSection={setDmSection}
                  activeSystem={activeChar?.system ?? '5e-2024'}
                  authorDefault={activeChar?.name ?? userName}
                  characters={characters}
                  activeCharacterId={activeCharId}
                  onUpdateCharacter={handleUpdateCharacter}
                  campaigns={campaigns}
                  selectedCampaignId={selectedCampaignId}
                  onSelectCampaign={handleSelectCampaign}
                  roomPresence={roomPresence}
                  onAssignCharacterToCampaign={handleAssignCharacterToCampaign}
                  onCreateCampaign={handleCreateCampaign}
                  onToggleCampaignBook={handleToggleCampaignBook}
                  onDeleteCampaign={handleDeleteCampaign}
                  onRemoveCampaignPlayer={handleRemoveCampaignPlayer}
                  onLaunchCampaignTable={handleLaunchCampaignTableAsDm}
                  room={socket.room}
                  connected={socket.connected}
                  roomId={roomId}
                  onChangeRoomId={setRoomId}
                  userName={userName}
                  userRole={userRole}
                  onChangeUserRole={setUserRole}
                  savedMaps={savedMaps}
                  onSaveMap={handleSaveMap}
                  onUpdateMap={handleUpdateMap}
                  onDeleteMap={handleDeleteMap}
                  onPushMapToCampaign={handlePushMapToCampaign}
                  onMoveToken={socket.moveToken}
                  onUpsertToken={socket.upsertToken}
                  onDeleteToken={socket.deleteToken}
                  onPaintTerrain={socket.paintTerrain}
                  onToggleFog={socket.toggleFog}
                  onCoverAllFog={socket.coverAllFog}
                  onClearFog={socket.clearAllFog}
                  onSetFogRegion={socket.setFogRegion}
                  onSetMapPlayerVisibility={socket.setMapPlayerVisibility}
                  onAddAoE={socket.addAoE}
                  onClearAoEs={socket.clearAoEs}
                  onLoadMapPreset={socket.loadMapPreset}
                  onUpsertOnDeckMonster={socket.upsertOnDeckMonster}
                  onRemoveOnDeckMonster={socket.removeOnDeckMonster}
                  onPlaceOnDeckMonster={socket.placeOnDeckMonster}
                  onUpdateCampaignOnDeck={handleUpdateCampaignOnDeck}
                  onResizeMap={socket.resizeMap}
                  onClearTerrain={socket.clearTerrain}
                  onChangeSystem={socket.changeSystem}
                  onNextTurn={socket.nextTurn}
                  onRollInitiative={socket.rollAllInitiative}
                  isDarkMode={true}
                  onAddHomebrewSpellToCharacter={handleAddSpellToActiveCharacter}
                  onAddHomebrewWeaponToCharacter={handleAddHomebrewWeaponToCharacter}
                />
              )}

              {workspaceView === 'content' && activeTab === 'rules' && (
                <RulesLibraryView
                  requestedViewMode={rulesViewRequest.mode}
                  requestedViewNonce={rulesViewRequest.nonce}
                  onAddSpellToActiveCharacter={handleAddSpellToActiveCharacter}
                  onSpawnMonsterOnMap={handleSpawnMonsterOnMap}
                />
              )}

              {workspaceView === 'content' && activeTab === 'options' && (
                <OptionsView
                  initialJoinInput={initialJoinParam}
                  userName={userName}
                  onChangeUserName={handleChangeUserName}
                  characters={characters}
                  activeCharacterId={activeCharId}
                  joinedCampaigns={joinedCampaigns}
                  savedMaps={savedMaps}
                  onJoinCampaign={handleJoinCampaign}
                  onEnterJoinedCampaign={handleEnterJoinedCampaignAsPlayer}
                  onOpenCustomSheetWindow={() => setCustomSheetWindowOpen(true)}
                />
              )}
            </Suspense>
          </WorkspaceErrorBoundary>
        </main>
        </div>

        {/* Mobile & Tablet Fixed Bottom Tab Bar */}
        <nav
          aria-label="Mobile Workspace Navigation"
          className="no-print lg:hidden fixed bottom-0 inset-x-0 z-30 bg-gradient-to-t from-[#14121A] to-[#1C1824] text-[#D4C8B4] border-t border-[#D99A32]/30 shadow-[0_-6px_22px_rgba(0,0,0,0.6)] pb-safe"
        >
          <div className="grid grid-cols-4 h-14 md:h-16 max-w-2xl mx-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = workspaceView !== 'home' && activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => openAreaHub(item.id)}
                  className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-[11px] font-medium transition-colors ${
                    active
                      ? 'text-[#F8E3B5]'
                      : 'text-[#A99E8D] hover:text-[#F1E8D8]'
                  }`}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 inset-x-3 h-[2.5px] rounded-b bg-gradient-to-r from-[#E85B24] via-[#E8B95C] to-[#E85B24] shadow-[0_0_10px_rgba(232,185,92,0.75)]"
                    />
                  )}
                  <Icon
                    className={`w-5 h-5 ${
                      active
                        ? 'text-[#E8B95C] drop-shadow-[0_0_6px_rgba(217,154,50,0.6)]'
                        : 'text-[#A99E8D]'
                    }`}
                  />
                  <span className="truncate">{item.mobileLabel}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Dedicated Custom Character Sheet Window (Launched from Options Area) */}
      {customSheetWindowOpen && (
        <Suspense fallback={<WorkspaceLoadingFallback />}>
          <CustomCharacterSheetBuilder
            defaultSystem={activeChar?.system ?? '5e-2024'}
            defaultAuthor={activeChar?.name ?? userName}
            onClose={() => setCustomSheetWindowOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
