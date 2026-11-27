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
  Link2,
  Map as MapIcon,
  Plus,
  ScrollText,
  Settings,
  Shield,
  SlidersHorizontal,
  Swords,
  Users,
} from 'lucide-react';
import type { DmSectionTab } from './DungeonMasterWorkspace';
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

const EDITIONS: { id: GameSystem; label: string; subtitle: string }[] = [
  {
    id: '5e-2014',
    label: 'D&D 5e (2014)',
    subtitle: 'Classic 5th Edition ruleset & subclasses',
  },
  {
    id: '5e-2024',
    label: 'D&D 5.5 (2024)',
    subtitle: 'Revised 2024 rules, Origin Feats & Weapon Masteries',
  },
  {
    id: 'pf1e',
    label: 'Pathfinder 1e',
    subtitle: 'BAB iteratives, CMB/CMD, skill ranks & 34 core conditions',
  },
  {
    id: 'pf2e',
    label: 'Pathfinder 2e',
    subtitle: 'Remaster 3-action economy, TEML & 4 Degrees of Success',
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

  // HOME: Tome & Table Master Selection Window
  if (area === 'home') {
    const overviewAreas: {
      id: Exclude<HubAreaId, 'home'>;
      title: string;
      eyebrow: string;
      description: string;
      icon: React.ComponentType<{ className?: string }>;
      subItems: { label: string; onClick: () => void }[];
    }[] = [
      {
        id: 'sheet',
        title: 'Character Sheet',
        eyebrow: `${characters.length} Characters · 4 Editions`,
        description:
          'Expand an edition to select a character sheet or launch the character builder for that ruleset.',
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
        eyebrow: 'Campaign Access & Preferences',
        description:
          'Join a Dungeon Master campaign via invite link, manage your party access, and configure your display name and table role.',
        icon: Settings,
        subItems: [
          {
            label: 'Join Campaign & Room',
            onClick: () => onSelectOptionsSection('options-join-campaign'),
          },
          {
            label: 'Profile & Table Role',
            onClick: () => onSelectOptionsSection('options-profile-theme'),
          },
        ],
      },
    ];

    return (
      <div className="space-y-6 max-w-6xl mx-auto">
        <section className="bg-[#152238] border border-[#263B5E] rounded-xl overflow-hidden">
          <div className="bg-[#0F1A2C] border-b border-[#263B5E] px-5 sm:px-6 py-4 flex items-center gap-3.5">
            <img
              src="/favicon.ico"
              alt="Tome & Table crest"
              className="w-11 h-11 rounded-lg border border-[#D4A243]/50 bg-[#0B111E] object-contain shrink-0"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E5B85B]">
                Multi-System TTRPG Workbench
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-100 mt-0.5">
                Tome &amp; Table
              </h1>
            </div>
          </div>
          <div className="px-5 sm:px-6 py-4">
            <p className="text-sm text-slate-300 max-w-2xl">
              Choose a workspace area below or expand any dropdown in the Tome &amp; Table sidebar to jump directly to a character, DM tool, source book, or setting.
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {overviewAreas.map((item) => {
            const Icon = item.icon;
            return (
              <section
                key={item.id}
                className="bg-[#152238] border border-[#263B5E] rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div className="bg-[#0F1A2C] border-b border-[#263B5E] px-5 py-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#1C2D4A] border border-[#D4A243]/40 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#E5B85B]" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-display text-lg font-semibold text-slate-100 truncate">
                        {item.title}
                      </h2>
                      <p className="text-xs text-slate-400 font-mono-tabular">
                        {item.eyebrow}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectArea(item.id)}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[#263B5E] bg-[#152238] text-xs font-semibold text-[#E5B85B] hover:border-[#D4A243] hover:bg-[#1C2D4A] inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    Open
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <p className="text-sm text-slate-300">
                    {item.description}
                  </p>

                  <div className="pt-3 border-t border-[#263B5E] grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {item.subItems.map((sub) => (
                      <button
                        key={sub.label}
                        type="button"
                        onClick={sub.onClick}
                        className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#0F1A2C] border border-[#263B5E] text-left text-xs font-medium text-slate-200 hover:border-[#D4A243] hover:text-[#E5B85B] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                      >
                        <span className="truncate">{sub.label}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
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
        <section className="bg-[#152238] border border-[#263B5E] rounded-xl overflow-hidden">
          <div className="bg-[#0F1A2C] border-b border-[#263B5E] px-5 py-3.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E5B85B]">
              Character Sheet Selection
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-100 mt-0.5">
              Select an Edition &amp; Character
            </h1>
          </div>
          <div className="px-5 py-3.5">
            <p className="text-sm text-slate-300">
              Expand any edition dropdown below (or in the Tome &amp; Table sidebar) to open a character sheet or create a new character for that ruleset.
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {EDITIONS.map((ed) => {
            const edChars = characters.filter((c) => c.system === ed.id);
            const isOpen = openEditions[ed.id];
            return (
              <section
                key={ed.id}
                className="bg-[#152238] border border-[#263B5E] rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleEdition(ed.id)}
                  className="w-full p-4 bg-[#0F1A2C] flex items-center justify-between gap-3 text-left hover:bg-[#1C2D4A] transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {isOpen ? (
                        <ChevronDown className="w-4 h-4 text-[#E5B85B] shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <h2 className="font-display text-base sm:text-lg font-semibold text-slate-100 truncate">
                        {ed.label}
                      </h2>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5 pl-6">
                      {ed.subtitle}
                    </p>
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-[#E5B85B] shrink-0">
                    {edChars.length}{' '}
                    {edChars.length === 1 ? 'character' : 'characters'}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-[#263B5E] divide-y divide-[#263B5E]">
                    {edChars.map((c) => {
                      const isCurrent = c.id === activeCharacterId;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => onSelectCharacter(c.id)}
                          className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-[#1C2D4A] transition-colors cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-slate-100 truncate">
                              {c.name}
                              {isCurrent && (
                                <span className="ml-2 text-[11px] font-semibold text-[#E5B85B]">
                                  · Last Viewed
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-slate-400 truncate mt-0.5">
                              <span className="font-mono-tabular">
                                Level {c.level}
                              </span>{' '}
                              {c.ancestry} · {c.className}
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      data-testid={`hub-create-char-${ed.id}`}
                      onClick={() => onCreateCharacterForEdition(ed.id)}
                      className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-sm font-semibold text-[#E5B85B] bg-[#0F1A2C] hover:bg-[#1C2D4A] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Plus className="w-4 h-4 shrink-0" />
                        Create New Character
                      </span>
                      <span className="text-xs font-normal text-slate-400">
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
      icon: React.ComponentType<{ className?: string }>;
    }[] = [
      {
        id: 'combat',
        title: 'Combat Table',
        meta: 'Live VTT & Initiative',
        description:
          'Move PC, monster, and NPC tokens on the tactical grid, manage fog of war, AoE templates, initiative order, and action economy.',
        icon: Swords,
      },
      {
        id: 'map-editor',
        title: 'Map Editor',
        meta: `${mapCount} Saved Maps`,
        description:
          'Paint terrain, walls, doors, and hazards, stage On Deck creatures and NPCs, and push maps live to any campaign room.',
        icon: MapIcon,
      },
      {
        id: 'campaigns',
        title: 'Campaigns',
        meta: `${campaignCount} Campaigns`,
        description:
          'Create official adventure module or homebrew campaigns, track multi-book volumes, import map folios, and share player invite links.',
        icon: Users,
      },
      {
        id: 'homebrew',
        title: 'Homebrew Studio',
        meta: 'Custom Content Forge',
        description:
          'Design custom weapons, magic armor, spells, feats, classes, and subclasses and add them straight to character sheets.',
        icon: Flame,
      },
    ];

    return (
      <div className="space-y-5 max-w-5xl mx-auto">
        <section className="bg-[#152238] border border-[#263B5E] rounded-xl overflow-hidden">
          <div className="bg-[#0F1A2C] border-b border-[#263B5E] px-5 py-3.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E5B85B]">
              Dungeon Master Area
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-100 mt-0.5">
              Select a Dungeon Master Tool
            </h1>
          </div>
          <div className="px-5 py-3.5">
            <p className="text-sm text-slate-300">
              Pick a sub-section below to open the live battlemap, map builder, campaign manager, or homebrew forge.
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dmCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectDmSection(card.id)}
                className="text-left bg-[#152238] border border-[#263B5E] hover:border-[#D4A243] rounded-xl overflow-hidden flex flex-col justify-between transition-colors group cursor-pointer"
              >
                <div className="bg-[#0F1A2C] border-b border-[#263B5E] px-5 py-3.5 flex items-center justify-between gap-3 w-full">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#1C2D4A] border border-[#D4A243]/40 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#E5B85B]" />
                    </div>
                    <div>
                      <h2 className="font-display text-lg font-semibold text-slate-100 group-hover:text-[#E5B85B] transition-colors">
                        {card.title}
                      </h2>
                      <p className="text-xs font-mono-tabular text-slate-400">
                        {card.meta}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#E5B85B] shrink-0 transition-colors" />
                </div>
                <div className="p-5">
                  <p className="text-sm text-slate-300">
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
        <section className="bg-[#152238] border border-[#263B5E] rounded-xl overflow-hidden">
          <div className="bg-[#0F1A2C] border-b border-[#263B5E] px-5 py-3.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E5B85B]">
              Rules Compendium
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-100 mt-0.5">
              Select a Rules Reference View
            </h1>
          </div>
          <div className="px-5 py-3.5">
            <p className="text-sm text-slate-300">
              Choose whether to search individual compendium entries, browse official source books and PDFs, or compare rulesets side-by-side.
            </p>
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
                className="text-left bg-[#152238] border border-[#263B5E] hover:border-[#D4A243] rounded-xl overflow-hidden flex flex-col justify-between transition-colors group cursor-pointer"
              >
                <div className="bg-[#0F1A2C] border-b border-[#263B5E] px-5 py-3.5 w-full">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-lg bg-[#1C2D4A] border border-[#D4A243]/40 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#E5B85B]" />
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#E5B85B] shrink-0 transition-colors" />
                  </div>
                  <h2 className="font-display text-lg font-semibold text-slate-100 group-hover:text-[#E5B85B] transition-colors mt-2.5">
                    {card.title}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {card.meta}
                  </p>
                </div>
                <div className="p-5 flex-1">
                  <p className="text-sm text-slate-300">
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
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      anchorId: 'options-join-campaign',
      title: 'Join Campaign & Room',
      meta: 'Invite Links & Party Access',
      description:
        'Paste a DM invite link or campaign code, assign a character, and jump into your active campaign room.',
      icon: Link2,
    },
    {
      anchorId: 'options-profile-theme',
      title: 'Profile & Table Role',
      meta: 'Player Name · GM / Player Role',
      description:
        'Configure your display name and switch between Game Master and Player table roles.',
      icon: SlidersHorizontal,
    },
  ];

  return (
    <div className="space-y-5 max-w-5xl mx-auto">
      <section className="bg-[#152238] border border-[#263B5E] rounded-xl overflow-hidden">
        <div className="bg-[#0F1A2C] border-b border-[#263B5E] px-5 py-3.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E5B85B]">
            Options &amp; Configuration
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-100 mt-0.5">
            Select an Options Section
          </h1>
        </div>
        <div className="px-5 py-3.5">
          <p className="text-sm text-slate-300">
            Choose a configuration area below to join a campaign or adjust your tabletop preferences.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {optionCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.anchorId}
              type="button"
              onClick={() => onSelectOptionsSection(card.anchorId)}
              className="text-left bg-[#152238] border border-[#263B5E] hover:border-[#D4A243] rounded-xl overflow-hidden flex flex-col justify-between transition-colors group cursor-pointer"
            >
              <div className="bg-[#0F1A2C] border-b border-[#263B5E] px-5 py-3.5 w-full">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-lg bg-[#1C2D4A] border border-[#D4A243]/40 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#E5B85B]" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#E5B85B] shrink-0 transition-colors" />
                </div>
                <h2 className="font-display text-lg font-semibold text-slate-100 group-hover:text-[#E5B85B] transition-colors mt-2.5">
                  {card.title}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  {card.meta}
                </p>
              </div>
              <div className="p-5 flex-1">
                <p className="text-sm text-slate-300">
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
