import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Columns2,
  Compass,
  FileText,
  Flame,
  LayoutGrid,
  Link2,
  Map as MapIcon,
  Plus,
  ScrollText,
  Settings,
  Shield,
  Swords,
  Users,
} from 'lucide-react';
import type { DmSectionTab } from './DungeonMasterWorkspace';
import { MythosForgeLogo } from './MythosForgeLogo';
import {
  ArcaneCompassWatermark,
  GildedCorners,
  MYTHOS_REALM_ART,
  RealmBannerBackdrop,
  type OrnateTone,
} from './OrnateFrameAccents';
import type { CharacterSheet, GameSystem } from '../types/ttrpg';

export type HubAreaId = 'home' | 'sheet' | 'dm' | 'rules' | 'options';

interface WorkspaceSelectionHubProps {
  area: HubAreaId;
  characters: CharacterSheet[];
  activeCharacterId: string;
  campaignCount: number;
  mapCount: number;
  onSelectArea: (area: Exclude<HubAreaId, 'home'>) => void;
  onSelectCharacter: (characterId: string) => void;
  onCreateCharacterForEdition: (system: GameSystem) => void;
  onSelectDmSection: (section: DmSectionTab) => void;
  onSelectRulesSection: (mode: 'entries' | 'books' | 'compare') => void;
  onSelectOptionsSection: (anchorId: string) => void;
}

const EDITIONS: { id: GameSystem; label: string; subtitle: string; tone: OrnateTone }[] = [
  {
    id: '5e-2014',
    label: 'D&D 5e (2014)',
    subtitle: 'Classic 5th Edition ruleset & subclasses',
    tone: 'gold',
  },
  {
    id: '5e-2024',
    label: 'D&D 5.5 (2024)',
    subtitle: 'Revised 2024 rules, Origin Feats & Weapon Masteries',
    tone: 'violet',
  },
  {
    id: 'pf1e',
    label: 'Pathfinder 1e',
    subtitle: 'BAB iteratives, CMB/CMD, skill ranks & 34 core conditions',
    tone: 'ember',
  },
  {
    id: 'pf2e',
    label: 'Pathfinder 2e',
    subtitle: 'Remaster 3-action economy, TEML & 4 Degrees of Success',
    tone: 'violet',
  },
];

export const WorkspaceSelectionHub: React.FC<WorkspaceSelectionHubProps> = ({
  area,
  characters,
  activeCharacterId,
  campaignCount,
  mapCount,
  onSelectArea,
  onSelectCharacter,
  onCreateCharacterForEdition,
  onSelectDmSection,
  onSelectRulesSection,
  onSelectOptionsSection,
}) => {
  const [openEditions, setOpenEditions] = useState<Record<GameSystem, boolean>>({
    '5e-2014': true,
    '5e-2024': true,
    pf1e: true,
    pf2e: true,
  });

  function toggleEdition(sys: GameSystem) {
    setOpenEditions((prev) => ({ ...prev, [sys]: !prev[sys] }));
  }

  // HOME: MythosForge Master Selection Window
  if (area === 'home') {
    const overviewAreas: {
      id: Exclude<HubAreaId, 'home'>;
      title: string;
      eyebrow: string;
      description: string;
      tone: OrnateTone;
      artSrc: string;
      artPosition: string;
      icon: React.ComponentType<{ className?: string }>;
      subItems: { label: string; onClick: () => void }[];
    }[] = [
      {
        id: 'sheet',
        title: 'Character Sheet',
        eyebrow: `${characters.length} Characters · 4 Editions`,
        description:
          'Expand an edition to select a character sheet or launch the character builder for that ruleset.',
        tone: 'gold',
        artSrc: MYTHOS_REALM_ART.characterHall,
        artPosition: 'object-right',
        icon: ScrollText,
        subItems: EDITIONS.map((ed) => ({
          label: `${ed.label} (${characters.filter((c) => c.system === ed.id).length})`,
          onClick: () => onSelectArea('sheet'),
        })),
      },
      {
        id: 'dm',
        title: 'Dungeon Master',
        eyebrow: `${campaignCount} Campaigns · ${mapCount} Maps`,
        description:
          'Run live encounters on the tactical combat table, build battlemaps, manage campaigns, or craft homebrew.',
        tone: 'ember',
        artSrc: MYTHOS_REALM_ART.dmWarroom,
        artPosition: 'object-center',
        icon: Shield,
        subItems: [
          { label: 'Combat Table', onClick: () => onSelectDmSection('combat') },
          { label: 'Map Editor', onClick: () => onSelectDmSection('map-editor') },
          { label: 'Campaigns', onClick: () => onSelectDmSection('campaigns') },
          { label: 'Homebrew Studio', onClick: () => onSelectDmSection('homebrew') },
        ],
      },
      {
        id: 'rules',
        title: 'Rules Compendium',
        eyebrow: 'Official Source Books & PDFs',
        description:
          'Search spells, classes, species, feats, equipment, conditions, and monsters, open source book PDFs, or compare editions.',
        tone: 'violet',
        artSrc: MYTHOS_REALM_ART.arcaneArchive,
        artPosition: 'object-right',
        icon: BookOpen,
        subItems: [
          { label: 'Compendium Entries', onClick: () => onSelectRulesSection('entries') },
          { label: 'Source Books & PDFs', onClick: () => onSelectRulesSection('books') },
          { label: 'Edition Comparison', onClick: () => onSelectRulesSection('compare') },
        ],
      },
      {
        id: 'options',
        title: 'Options',
        eyebrow: 'Campaign Access & Custom Sheets',
        description:
          'Join a Dungeon Master campaign via invite link or open the Custom Character Sheet printable widget studio.',
        tone: 'gold',
        artSrc: MYTHOS_REALM_ART.forgeOptions,
        artPosition: 'object-right',
        icon: Settings,
        subItems: [
          {
            label: 'Join Campaign & Room',
            onClick: () => onSelectOptionsSection('options-join-campaign'),
          },
          {
            label: 'Custom Character Sheet',
            onClick: () => onSelectOptionsSection('options-custom-sheet'),
          },
        ],
      },
    ];

    return (
      <div className="space-y-6 max-w-6xl mx-auto">
        {/* Panoramic Fantasy Citadel Hero Banner */}
        <section className="mf-card group rounded-2xl overflow-hidden">
          <div className="relative px-5 sm:px-8 py-6 sm:py-9 lg:py-10 overflow-hidden">
            <RealmBannerBackdrop
              imageSrc={MYTHOS_REALM_ART.heroCitadel}
              tone="gold"
              variant="hero"
              objectPosition="object-[72%_32%] sm:object-[80%_30%]"
            />
            <ArcaneCompassWatermark
              tone="gold"
              className="absolute -left-16 -top-20 w-72 h-72 sm:w-96 sm:h-96 opacity-45"
            />
            <GildedCorners tone="gold" size="lg" />

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
              <div className="relative shrink-0 self-start sm:self-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2 rounded-3xl bg-[radial-gradient(circle,rgba(232,91,36,0.34),rgba(217,154,50,0.14)_52%,transparent_74%)] blur-sm"
                />
                <MythosForgeLogo
                  variant="full"
                  alt="MythosForge emblem"
                  className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl shadow-[0_0_34px_rgba(232,91,36,0.42),0_0_54px_rgba(217,154,50,0.24)]"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-2.5">
                <div className="mf-divider max-w-xs sm:max-w-sm">
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F4D084] whitespace-nowrap drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                    ◆ Create ◆ Play ◆ Explore ◆
                  </span>
                </div>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-wide mf-title-gold leading-tight">
                  MythosForge
                </h1>
                <p className="text-sm sm:text-[15px] text-[#F1E8D8] max-w-xl leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                  Your adventure awaits — part ancient magical archive, part modern RPG command center. Choose a realm below or expand the MythosForge sidebar to jump straight to a character, battlemap, source book, or custom sheet.
                </p>
              </div>
            </div>
          </div>
          {/* Bottom forged-gold specular accent line */}
          <div
            aria-hidden="true"
            className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#E8B95C]/80 to-transparent"
          />
        </section>

        <div className="mf-divider px-1">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#F2CA74] drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
            ◆ Realms &amp; Command Modules ◆
          </span>
        </div>

        {/* 4 Illustrated Fantasy Realm Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {overviewAreas.map((item) => {
            const Icon = item.icon;
            const iconBoxTone =
              item.tone === 'violet'
                ? 'bg-[#2A1548]/90 border-[#B587EC]/80 text-[#E4D2FA] shadow-[0_0_20px_rgba(147,91,212,0.5)]'
                : item.tone === 'ember'
                  ? 'bg-[#3A1609]/90 border-[#FA9466]/80 text-[#FDB896] shadow-[0_0_20px_rgba(232,91,36,0.48)]'
                  : 'bg-[#2E2110]/90 border-[#E8B95C]/80 text-[#FCE4A6] shadow-[0_0_20px_rgba(217,154,50,0.42)]';
            const subItemAccent =
              item.tone === 'violet'
                ? 'hover:border-[#B587EC]/75 hover:shadow-[0_0_14px_rgba(106,50,168,0.28)]'
                : item.tone === 'ember'
                  ? 'hover:border-[#FA9466]/75 hover:shadow-[0_0_14px_rgba(232,91,36,0.26)]'
                  : 'hover:border-[#E8B95C]/75 hover:shadow-[0_0_14px_rgba(217,154,50,0.24)]';
            const chevronColor =
              item.tone === 'violet'
                ? 'text-[#B587EC]'
                : item.tone === 'ember'
                  ? 'text-[#FA9466]'
                  : 'text-[#E8B95C]';

            return (
              <section
                key={item.id}
                className="mf-card group rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <GildedCorners tone={item.tone} size="sm" />

                {/* Illustrated Fantasy Banner Header */}
                <div className="relative border-b border-[#D99A32]/35 px-4 sm:px-5 py-4 sm:py-5 overflow-hidden">
                  <RealmBannerBackdrop
                    imageSrc={item.artSrc}
                    tone={item.tone}
                    variant="card"
                    objectPosition={item.artPosition}
                  />
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 lg:gap-3 min-w-0">
                      <div className={`w-10 h-10 lg:w-11 lg:h-11 rounded-xl border flex items-center justify-center shrink-0 backdrop-blur-[2px] ${iconBoxTone}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-display text-base lg:text-xl font-bold text-[#FAF2E4] truncate drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                          {item.title}
                        </h2>
                        <p className="text-[11px] lg:text-xs text-[#E5DAC6]/90 font-mono-tabular truncate drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                          {item.eyebrow}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectArea(item.id)}
                      className="min-h-[38px] lg:min-h-[40px] px-3 lg:px-3.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-xs font-bold text-[#111014] inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-all cursor-pointer"
                    >
                      Open
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Card Body & Quick-Jump Sub-Items */}
                <div className="relative p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                  <p className="text-sm text-[#DFD3BF] leading-relaxed">
                    {item.description}
                  </p>

                  <div className="pt-3 border-t border-[#D99A32]/25 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-2">
                    {item.subItems.map((sub) => (
                      <button
                        key={sub.label}
                        type="button"
                        onClick={sub.onClick}
                        className={`mf-inlay-tile min-h-[40px] px-3 py-1.5 rounded-lg border border-[#3E374B] text-left text-xs font-medium text-[#EFE4D2] hover:text-[#FCE9BE] hover:bg-[#2A2436] flex items-center justify-between gap-2 transition-all cursor-pointer ${subItemAccent}`}
                      >
                        <span className="truncate">{sub.label}</span>
                        <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${chevronColor}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  // CHARACTER SHEET SELECTION WINDOW (4 Edition Dropdowns -> Characters -> Create New Character)
  if (area === 'sheet') {
    return (
      <div className="space-y-5 max-w-5xl mx-auto">
        <section className="mf-card rounded-xl overflow-hidden">
          <div className="relative border-b border-[#D99A32]/35 px-5 py-5 overflow-hidden">
            <RealmBannerBackdrop
              imageSrc={MYTHOS_REALM_ART.characterHall}
              tone="gold"
              variant="header"
              objectPosition="object-right"
            />
            <GildedCorners tone="gold" size="md" />
            <div className="relative z-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F2CA74] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                ◆ Character Sheet Selection
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mf-title-gold mt-1">
                Select an Edition &amp; Character
              </h1>
              <p className="text-sm text-[#E5DAC6] mt-1.5 max-w-2xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                Expand any edition dropdown below (or in the MythosForge sidebar) to open a character sheet or create a new character for that ruleset.
              </p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {EDITIONS.map((ed) => {
            const edChars = characters.filter((c) => c.system === ed.id);
            const isOpen = openEditions[ed.id];
            return (
              <section
                key={ed.id}
                className="mf-card rounded-xl overflow-hidden"
              >
                <GildedCorners tone={ed.tone} size="sm" />
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleEdition(ed.id)}
                  className="tt-block-header w-full p-4 flex items-center justify-between gap-3 text-left hover:brightness-110 transition-all cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {isOpen ? (
                        <ChevronDown className="w-4 h-4 text-[#E8B95C] shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-[#A99E8D] shrink-0" />
                      )}
                      <h2 className="font-display text-base sm:text-lg font-semibold text-[#F6EEE0] truncate">
                        {ed.label}
                      </h2>
                    </div>
                    <p className="text-xs text-[#BEB29F] mt-0.5 pl-6">
                      {ed.subtitle}
                    </p>
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-[#F2CA74] shrink-0">
                    {edChars.length}{' '}
                    {edChars.length === 1 ? 'character' : 'characters'}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-[#D99A32]/20 divide-y divide-[#D99A32]/15">
                    {edChars.map((c) => {
                      const isCurrent = c.id === activeCharacterId;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => onSelectCharacter(c.id)}
                          className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-[#2F283B]/75 transition-colors cursor-pointer group"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#F6EEE0] group-hover:text-[#F8E3B5] truncate transition-colors">
                              {c.name}
                              {isCurrent && (
                                <span className="ml-2 text-[11px] font-semibold text-[#E8B95C]">
                                  · Last Viewed
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-[#B5A996] truncate mt-0.5">
                              <span className="font-mono-tabular">
                                Level {c.level}
                              </span>{' '}
                              {c.ancestry} · {c.className}
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#D99A32]/80 group-hover:translate-x-0.5 group-hover:text-[#F2CA74] shrink-0 transition-all" />
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      data-testid={`hub-create-char-${ed.id}`}
                      onClick={() => onCreateCharacterForEdition(ed.id)}
                      className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-sm font-semibold text-[#F2CA74] bg-[#191521]/85 hover:bg-[#2D2439] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Plus className="w-4 h-4 shrink-0" />
                        Create New Character
                      </span>
                      <span className="text-xs font-normal text-[#A99E8D]">
                        {ed.label}
                      </span>
                    </button>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  // DUNGEON MASTER SELECTION WINDOW
  if (area === 'dm') {
    const dmCards: {
      id: DmSectionTab;
      title: string;
      meta: string;
      description: string;
      tone: OrnateTone;
      icon: React.ComponentType<{ className?: string }>;
    }[] = [
      {
        id: 'combat',
        title: 'Combat Table',
        meta: 'Live VTT & Initiative',
        description:
          'Move PC, monster, and NPC tokens on the tactical grid, manage fog of war, AoE templates, initiative order, and action economy.',
        tone: 'ember',
        icon: Swords,
      },
      {
        id: 'map-editor',
        title: 'Map Editor',
        meta: `${mapCount} Saved Maps`,
        description:
          'Paint terrain, walls, doors, and hazards, stage On Deck creatures and NPCs, and push maps live to any campaign room.',
        tone: 'gold',
        icon: MapIcon,
      },
      {
        id: 'campaigns',
        title: 'Campaigns',
        meta: `${campaignCount} Campaigns`,
        description:
          'Create official adventure module or homebrew campaigns, track multi-book volumes, import map folios, and share player invite links.',
        tone: 'violet',
        icon: Users,
      },
      {
        id: 'homebrew',
        title: 'Homebrew Studio',
        meta: 'Custom Content Forge',
        description:
          'Design custom weapons, magic armor, spells, feats, classes, and subclasses and add them straight to character sheets.',
        tone: 'ember',
        icon: Flame,
      },
    ];

    return (
      <div className="space-y-5 max-w-5xl mx-auto">
        <section className="mf-card rounded-xl overflow-hidden">
          <div className="relative border-b border-[#E85B24]/35 px-5 py-5 overflow-hidden">
            <RealmBannerBackdrop
              imageSrc={MYTHOS_REALM_ART.dmWarroom}
              tone="ember"
              variant="header"
              objectPosition="object-center"
            />
            <GildedCorners tone="ember" size="md" />
            <div className="relative z-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FA9466] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                ◆ Dungeon Master Area
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mf-title-gold mt-1">
                Select a Dungeon Master Tool
              </h1>
              <p className="text-sm text-[#E5DAC6] mt-1.5 max-w-2xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                Pick a sub-section below to open the live battlemap, map builder, campaign manager, or homebrew forge.
              </p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dmCards.map((card) => {
            const Icon = card.icon;
            const iconBoxTone =
              card.tone === 'ember'
                ? 'bg-[#3A1609] border-[#FA9466]/70 text-[#FDB896] shadow-[0_0_16px_rgba(232,91,36,0.38)]'
                : card.tone === 'violet'
                  ? 'bg-[#2A1548] border-[#B587EC]/70 text-[#E4D2FA] shadow-[0_0_16px_rgba(106,50,168,0.38)]'
                  : 'bg-[#2E2110] border-[#E8B95C]/70 text-[#FCE4A6] shadow-[0_0_16px_rgba(217,154,50,0.32)]';
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectDmSection(card.id)}
                className="mf-card text-left rounded-xl overflow-hidden flex flex-col justify-between transition-all group cursor-pointer"
              >
                <GildedCorners tone={card.tone} size="sm" />
                <div className="tt-block-header px-5 py-4 flex items-center justify-between gap-3 w-full">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${iconBoxTone}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-display text-lg font-semibold text-[#F6EEE0] group-hover:text-[#F2CA74] transition-colors">
                        {card.title}
                      </h2>
                      <p className="text-xs font-mono-tabular text-[#B5A996]">
                        {card.meta}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#D99A32]/80 group-hover:text-[#F2CA74] group-hover:translate-x-0.5 shrink-0 transition-all" />
                </div>
                <div className="p-5">
                  <p className="text-sm text-[#DFD3BF] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // RULES COMPENDIUM SELECTION WINDOW
  if (area === 'rules') {
    const rulesCards: {
      mode: 'entries' | 'books' | 'compare';
      title: string;
      meta: string;
      description: string;
      icon: React.ComponentType<{ className?: string }>;
    }[] = [
      {
        mode: 'entries',
        title: 'Compendium Entries',
        meta: 'Spells · Classes · Feats · Monsters',
        description:
          'Filter official spells, classes, species, backgrounds, feats, equipment, conditions, and monsters across all 4 editions.',
        icon: Compass,
      },
      {
        mode: 'books',
        title: 'Source Books & PDFs',
        meta: 'Full Library & PDF Viewer',
        description:
          'Browse every official source book per edition, view or download reference PDFs, and attach custom PDF documents.',
        icon: FileText,
      },
      {
        mode: 'compare',
        title: 'Edition Comparison',
        meta: '5e 2014 · 5.5 2024 · PF1e · PF2e',
        description:
          'Compare core rules, formulas, action economies, proficiency progressions, and spell scaling side-by-side across editions.',
        icon: Columns2,
      },
    ];

    return (
      <div className="space-y-5 max-w-5xl mx-auto">
        <section className="mf-card rounded-xl overflow-hidden">
          <div className="relative border-b border-[#935BD4]/40 px-5 py-5 overflow-hidden">
            <RealmBannerBackdrop
              imageSrc={MYTHOS_REALM_ART.arcaneArchive}
              tone="violet"
              variant="header"
              objectPosition="object-right"
            />
            <GildedCorners tone="violet" size="md" />
            <div className="relative z-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#CEAEF5] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                ◆ Rules Compendium
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mf-title-gold mt-1">
                Select a Rules Reference View
              </h1>
              <p className="text-sm text-[#E5DAC6] mt-1.5 max-w-2xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                Choose whether to search individual compendium entries, browse official source books and PDFs, or compare rulesets side-by-side.
              </p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rulesCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.mode}
                type="button"
                onClick={() => onSelectRulesSection(card.mode)}
                className="mf-card text-left rounded-xl overflow-hidden flex flex-col justify-between transition-all group cursor-pointer"
              >
                <GildedCorners tone="violet" size="sm" />
                <div className="tt-block-header px-5 py-4 w-full">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-lg bg-[#2A1548] border border-[#B587EC]/75 shadow-[0_0_16px_rgba(147,91,212,0.42)] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#E4D2FA]" />
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#B587EC] group-hover:text-[#F2CA74] group-hover:translate-x-0.5 shrink-0 transition-all" />
                  </div>
                  <h2 className="font-display text-lg font-semibold text-[#F6EEE0] group-hover:text-[#F2CA74] transition-colors mt-3">
                    {card.title}
                  </h2>
                  <p className="text-xs text-[#B5A996] mt-0.5">
                    {card.meta}
                  </p>
                </div>
                <div className="p-5 flex-1">
                  <p className="text-sm text-[#DFD3BF] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // OPTIONS SELECTION WINDOW
  const optionCards: {
    anchorId: string;
    title: string;
    meta: string;
    description: string;
    tone: OrnateTone;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      anchorId: 'options-join-campaign',
      title: 'Join Campaign & Room',
      meta: 'Invite Links & Party Access',
      description:
        'Paste a DM invite link or campaign code, assign a character, and jump into your active campaign room.',
      tone: 'violet',
      icon: Link2,
    },
    {
      anchorId: 'options-custom-sheet',
      title: 'Custom Character Sheet',
      meta: 'Printable Modular Widget Window',
      description:
        'Open a dedicated printable sheet preview window to add blocks, pick 4×1/4×2/2×4 widget sizes, or drag block corners like photos.',
      tone: 'gold',
      icon: LayoutGrid,
    },
  ];

  return (
    <div className="space-y-5 max-w-5xl mx-auto">
      <section className="mf-card rounded-xl overflow-hidden">
        <div className="relative border-b border-[#D99A32]/35 px-5 py-5 overflow-hidden">
          <RealmBannerBackdrop
            imageSrc={MYTHOS_REALM_ART.forgeOptions}
            tone="gold"
            variant="header"
            objectPosition="object-right"
          />
          <GildedCorners tone="gold" size="md" />
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F2CA74] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
              ◆ Options &amp; Player Tools
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mf-title-gold mt-1">
              Campaign Access &amp; Custom Sheets
            </h1>
            <p className="text-sm text-[#E5DAC6] mt-1.5 max-w-2xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
              Join a Dungeon Master&apos;s campaign via invite link or open your modular Custom Character Sheet studio.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {optionCards.map((card) => {
          const Icon = card.icon;
          const iconBoxTone =
            card.tone === 'violet'
              ? 'bg-[#2A1548] border-[#B587EC]/70 text-[#E4D2FA] shadow-[0_0_16px_rgba(147,91,212,0.4)]'
              : 'bg-[#2E2110] border-[#E8B95C]/70 text-[#FCE4A6] shadow-[0_0_16px_rgba(217,154,50,0.34)]';
          return (
            <button
              key={card.anchorId}
              type="button"
              onClick={() => onSelectOptionsSection(card.anchorId)}
              className="mf-card text-left rounded-xl overflow-hidden flex flex-col justify-between transition-all group cursor-pointer"
            >
              <GildedCorners tone={card.tone} size="sm" />
              <div className="tt-block-header px-5 py-4 w-full">
                <div className="flex items-center justify-between gap-2">
                  <div className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${iconBoxTone}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#D99A32]/80 group-hover:text-[#F2CA74] group-hover:translate-x-0.5 shrink-0 transition-all" />
                </div>
                <h2 className="font-display text-lg font-semibold text-[#F6EEE0] group-hover:text-[#F2CA74] transition-colors mt-3">
                  {card.title}
                </h2>
                <p className="text-xs text-[#B5A996] mt-0.5">
                  {card.meta}
                </p>
              </div>
              <div className="p-5 flex-1">
                <p className="text-sm text-[#DFD3BF] leading-relaxed">
                  {card.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
