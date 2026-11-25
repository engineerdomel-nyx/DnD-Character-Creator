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
  Terminal,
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
    subtitle: 'BAB iteratives, skill ranks, Touch & Flat-Footed AC',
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
          'Search spells, classes, species, feats, equipment, and monsters, open source book PDFs, or compare editions.',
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
        eyebrow: 'Campaign Access & Diagnostics',
        description:
          'Join a Dungeon Master campaign via share link, set your display name and theme, or inspect URL parameters.',
        icon: Settings,
        subItems: [
          {
            label: 'Join Campaign & Room',
            onClick: () => onSelectOptionsSection('options-join-campaign'),
          },
          {
            label: 'Profile, Role & Theme',
            onClick: () => onSelectOptionsSection('options-profile-theme'),
          },
          {
            label: 'Share Link Diagnostics',
            onClick: () => onSelectOptionsSection('options-share-diagnostics'),
          },
        ],
      },
    ];

    return (
      <div className="space-y-6 max-w-6xl mx-auto">
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
          <p className="text-xs font-medium text-rose-700 dark:text-rose-400">
            Multi-System TTRPG Workbench
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mt-1">
            Tome &amp; Table
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl">
            Choose a workspace area below or expand any dropdown in the Tome &amp; Table sidebar to jump directly to a character, DM tool, source book, or setting.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {overviewAreas.map((item) => {
            const Icon = item.icon;
            return (
              <section
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200/80 dark:border-rose-900 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-rose-700 dark:text-rose-400" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {item.title}
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                          {item.eyebrow}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectArea(item.id)}
                      className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-rose-600 hover:text-rose-700 dark:hover:text-rose-400 inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
                    >
                      Open
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {item.subItems.map((sub) => (
                    <button
                      key={sub.label}
                      type="button"
                      onClick={sub.onClick}
                      className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 text-left text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-rose-600 hover:text-rose-700 dark:hover:text-rose-400 flex items-center justify-between gap-2 transition-colors"
                    >
                      <span className="truncate">{sub.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </button>
                  ))}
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
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs font-medium text-rose-700 dark:text-rose-400">
            Character Sheet Selection
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mt-0.5">
            Select an Edition &amp; Character
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Expand any edition dropdown below (or in the Tome &amp; Table sidebar) to open a character sheet or create a new character for that ruleset.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {EDITIONS.map((ed) => {
            const edChars = characters.filter((c) => c.system === ed.id);
            const isOpen = openEditions[ed.id];
            return (
              <section
                key={ed.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleEdition(ed.id)}
                  className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {isOpen ? (
                        <ChevronDown className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {ed.label}
                      </h2>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 pl-6">
                      {ed.subtitle}
                    </p>
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-slate-600 dark:text-slate-300 shrink-0">
                    {edChars.length}{' '}
                    {edChars.length === 1 ? 'character' : 'characters'}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
                    {edChars.map((c) => {
                      const isCurrent = c.id === activeCharacterId;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => onSelectCharacter(c.id)}
                          className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                              {c.name}
                              {isCurrent && (
                                <span className="ml-2 text-[11px] font-medium text-rose-700 dark:text-rose-400">
                                  · Last Viewed
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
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
                      className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-sm font-semibold text-rose-700 dark:text-rose-400 hover:bg-rose-50/70 dark:hover:bg-rose-950/30 transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <Plus className="w-4 h-4 shrink-0" />
                        Create New Character
                      </span>
                      <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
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
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs font-medium text-rose-700 dark:text-rose-400">
            Dungeon Master Area
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mt-0.5">
            Select a Dungeon Master Tool
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Pick a sub-section below to open the live battlemap, map builder, campaign manager, or homebrew forge.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dmCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectDmSection(card.id)}
                className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-rose-600 dark:hover:border-rose-500 rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-rose-700 dark:text-rose-400" />
                      </div>
                      <div>
                        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100 group-hover:text-rose-700 dark:group-hover:text-rose-400 transition-colors">
                          {card.title}
                        </h2>
                        <p className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                          {card.meta}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-rose-700 dark:group-hover:text-rose-400 shrink-0 transition-colors" />
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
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
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs font-medium text-rose-700 dark:text-rose-400">
            Rules Compendium
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mt-0.5">
            Select a Rules Reference View
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Choose whether to search individual compendium entries, browse official source books and PDFs, or compare rulesets side-by-side.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rulesCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.mode}
                type="button"
                onClick={() => onSelectRulesSection(card.mode)}
                className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-rose-600 dark:hover:border-rose-500 rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-rose-700 dark:text-rose-400" />
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-rose-700 dark:group-hover:text-rose-400 shrink-0 transition-colors" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100 group-hover:text-rose-700 dark:group-hover:text-rose-400 transition-colors">
                      {card.title}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {card.meta}
                    </p>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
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
      title: 'Profile, Role & Theme',
      meta: 'Player Name · GM/Player · Dark Mode',
      description:
        'Configure your display name, switch between Game Master and Player table roles, and toggle Light or Dark appearance.',
      icon: SlidersHorizontal,
    },
    {
      anchorId: 'options-share-diagnostics',
      title: 'Share Link Diagnostics',
      meta: 'Live URLSearchParams Inspector',
      description:
        'Verify parsed join, room, and tab URL parameters, inspect initial state resolution, and emit diagnostic console logs.',
      icon: Terminal,
    },
  ];

  return (
    <div className="space-y-5 max-w-5xl mx-auto">
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
        <p className="text-xs font-medium text-rose-700 dark:text-rose-400">
          Options &amp; Configuration
        </p>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mt-0.5">
          Select an Options Section
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Choose a configuration area below to join a campaign, adjust tabletop preferences, or inspect share-link diagnostics.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {optionCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.anchorId}
              type="button"
              onClick={() => onSelectOptionsSection(card.anchorId)}
              className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-rose-600 dark:hover:border-rose-500 rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-rose-700 dark:text-rose-400" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-rose-700 dark:group-hover:text-rose-400 shrink-0 transition-colors" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100 group-hover:text-rose-700 dark:group-hover:text-rose-400 transition-colors">
                    {card.title}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {card.meta}
                  </p>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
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
