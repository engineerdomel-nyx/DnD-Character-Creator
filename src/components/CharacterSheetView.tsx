import React, { useMemo, useState } from 'react';
import {
  ArrowUpCircle,
  Backpack,
  ChevronDown,
  ChevronUp,
  Dices,
  Edit3,
  Flame,
  Plus,
  Printer,
  RotateCcw,
  Sparkles,
  Swords,
  UserPlus,
} from 'lucide-react';
import { CharacterBuilderWorkspace } from './CharacterBuilderWorkspace';
import { EquipmentManagerPanel } from './EquipmentManagerPanel';
import { LevelUpWorkspace } from './LevelUpWorkspace';
import { PrintableCharacterSheetModal } from './PrintableCharacterSheetModal';
import {
  ensureSheetInventory,
  syncCharacterSheetFromInventory,
} from '../engine/inventoryManager';
import {
  calculateArmorClass,
  calculateAutomatedSpellCast,
  calculateSaveBonus,
  calculateSkillBonus,
  calculateSpellcastingStats,
  calculateWeaponAttack,
  evaluatePf2eDegreeOfSuccess,
  formatSigned,
  get5eProficiencyBonus,
  getAbilityMod,
  rollDiceFormula,
  SYSTEM_ABILITY_LABELS,
  SYSTEM_LABELS,
  SYSTEM_SHORT_LABELS,
} from '../engine/rulesMath';
import type {
  AbilityKey,
  CharacterSheet,
  CombatRollEvent,
  GameSystem,
  ProficiencyRank,
  SpellEntry,
} from '../types/ttrpg';

interface CharacterSheetViewProps {
  characters: CharacterSheet[];
  activeCharacterId: string;
  onSelectCharacter: (id: string) => void;
  onUpdateCharacter: (updated: CharacterSheet) => void;
  onCreateCharacter: (created: Partial<CharacterSheet>) => Promise<void>;
  onRollEvent: (evt: CombatRollEvent) => void;
  onSpawnToMap: (char: CharacterSheet) => void;
  recentRolls: CombatRollEvent[];
}

const ABILITY_KEYS: AbilityKey[] = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

const EDITION_GROUPS: { id: GameSystem; label: string; shortLabel: string }[] = [
  { id: '5e-2014', label: 'D&D 5e (2014)', shortLabel: '5e (2014)' },
  { id: '5e-2024', label: 'D&D 5.5 (2024)', shortLabel: '5.5 (2024)' },
  { id: 'pf1e', label: 'Pathfinder 1e', shortLabel: 'PF1e' },
  { id: 'pf2e', label: 'Pathfinder 2e', shortLabel: 'PF2e' },
];

const SYSTEM_CONDITIONS: Record<GameSystem, string[]> = {
  '5e-2014': ['Poisoned', 'Frightened', 'Prone', 'Restrained', 'Concentrating'],
  '5e-2024': ['Exhaustion', 'Poisoned', 'Frightened', 'Prone', 'Concentrating'],
  pf1e: ['Shaken', 'Sickened', 'Fatigued', 'Prone', 'Hasted'],
  pf2e: ['Frightened', 'Off-Guard', 'Clumsy', 'Enfeebled', 'Prone'],
};

const RANK_LABELS: Record<ProficiencyRank, string> = {
  untrained: 'U',
  trained: 'T',
  expert: 'E',
  master: 'M',
  legendary: 'L',
};

const NEXT_RANK_5E: Record<ProficiencyRank, ProficiencyRank> = {
  untrained: 'trained',
  trained: 'expert',
  expert: 'untrained',
  master: 'untrained',
  legendary: 'untrained',
};

const NEXT_RANK_PF2E: Record<ProficiencyRank, ProficiencyRank> = {
  untrained: 'trained',
  trained: 'expert',
  expert: 'master',
  master: 'legendary',
  legendary: 'untrained',
};

export const CharacterSheetView: React.FC<CharacterSheetViewProps> = ({
  characters,
  activeCharacterId,
  onSelectCharacter,
  onUpdateCharacter,
  onCreateCharacter,
  onRollEvent,
  onSpawnToMap,
  recentRolls,
}) => {
  const char =
    characters.find((c) => c.id === activeCharacterId) ?? characters[0];

  const [subTab, setSubTab] = useState<'combat' | 'spells' | 'equipment' | 'features'>('combat');
  const [openAddDrawerOnMount, setOpenAddDrawerOnMount] = useState(false);
  const [advantageMode, setAdvantageMode] = useState<'normal' | 'adv' | 'dis'>('normal');
  const [targetDc, setTargetDc] = useState<number>(15);
  const [selectedSpellId, setSelectedSpellId] = useState<string>(
    char?.spells[0]?.id ?? ''
  );
  const [castLevel, setCastLevel] = useState<number>(
    char?.spells[0]?.baseLevel ?? 1
  );
  const [potencyBonus, setPotencyBonus] = useState<number>(0);
  const [targetResistance, setTargetResistance] = useState<
    'normal' | 'resistant' | 'vulnerable'
  >('normal');
  const [editingStats, setEditingStats] = useState(false);
  const [showBuilder, setShowBuilder] = useState(false);
  const [builderMode, setBuilderMode] = useState<'create' | 'edit'>('create');
  const [builderInitialSystem, setBuilderInitialSystem] = useState<GameSystem | undefined>(undefined);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [showPrintSheet, setShowPrintSheet] = useState(false);
  const [editionFilter, setEditionFilter] = useState<GameSystem>(
    char?.system ?? '5e-2024'
  );
  const [rosterExpanded, setRosterExpanded] = useState(true);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const charactersByEdition = useMemo(() => {
    const grouped: Record<GameSystem, CharacterSheet[]> = {
      '5e-2014': [],
      '5e-2024': [],
      pf1e: [],
      pf2e: [],
    };
    for (const c of characters) {
      grouped[c.system].push(c);
    }
    return grouped;
  }, [characters]);

  function openNewCharacterFor(system?: GameSystem) {
    setBuilderMode('create');
    setBuilderInitialSystem(system);
    setShowBuilder(true);
  }

  function openEditCharacter() {
    setBuilderMode('edit');
    setBuilderInitialSystem(char?.system);
    setShowBuilder(true);
  }

  function handleSelectCharacterItem(c: CharacterSheet) {
    setPortraitFailed(false);
    onSelectCharacter(c.id);
    setSelectedSpellId(c.spells[0]?.id ?? '');
    setCastLevel(c.spells[0]?.baseLevel ?? 1);
  }

  if (!char) {
    return (
      <div className="p-8 text-center text-slate-600 dark:text-slate-400">
        No characters found. Create a character to begin.
      </div>
    );
  }

  const ac = useMemo(() => calculateArmorClass(char), [char]);
  const spellStats = useMemo(() => calculateSpellcastingStats(char), [char]);
  const sheetInventory = useMemo(() => ensureSheetInventory(char), [char]);

  const activeSpell: SpellEntry | undefined =
    char.spells.find((s) => s.id === selectedSpellId) ?? char.spells[0];

  const effectiveCastLevel = Math.max(
    activeSpell?.baseLevel ?? 0,
    castLevel
  );

  const spellCalc = useMemo(() => {
    if (!activeSpell) return null;
    return calculateAutomatedSpellCast(char, activeSpell, effectiveCastLevel, {
      potencyBonus,
      targetSaveResistance: targetResistance,
    });
  }, [char, activeSpell, effectiveCastLevel, potencyBonus, targetResistance]);

  const maxSlotLevel = useMemo(() => {
    const levels = char.spellSlots.map((s) => s.level);
    return Math.max(activeSpell?.baseLevel ?? 1, ...(levels.length ? levels : [1]));
  }, [char.spellSlots, activeSpell]);

  function rollD20Check(label: string, modifier: number, customFormula?: string) {
    const r1 = Math.floor(Math.random() * 20) + 1;
    const r2 = Math.floor(Math.random() * 20) + 1;
    let chosen = r1;
    let rolls = [r1];
    let modeNote = '';

    if (
      (char.system === '5e-2014' || char.system === '5e-2024') &&
      advantageMode !== 'normal'
    ) {
      rolls = [r1, r2];
      chosen = advantageMode === 'adv' ? Math.max(r1, r2) : Math.min(r1, r2);
      modeNote =
        advantageMode === 'adv'
          ? `Advantage (${r1}, ${r2})`
          : `Disadvantage (${r1}, ${r2})`;
    }

    const total = chosen + modifier;
    let outcome = '';
    if (char.system === 'pf2e') {
      const deg = evaluatePf2eDegreeOfSuccess(chosen, total, targetDc);
      outcome = `${deg} vs DC ${targetDc}`;
    } else if (chosen === 20) {
      outcome = 'Natural 20';
    } else if (chosen === 1) {
      outcome = 'Natural 1';
    } else if (modeNote) {
      outcome = modeNote;
    }

    onRollEvent({
      id: `roll-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      timestamp: new Date().toTimeString().slice(0, 5),
      actorName: char.name,
      system: char.system,
      label,
      formula: customFormula ?? `1d20${formatSigned(modifier)}`,
      rolls,
      total,
      outcome,
    });
  }

  function handleCastSpell() {
    if (!activeSpell || !spellCalc) return;

    // Deduct spell slot if leveled
    if (activeSpell.baseLevel > 0) {
      const slotIdx = char.spellSlots.findIndex(
        (s) => s.level === effectiveCastLevel
      );
      if (slotIdx !== -1) {
        const slot = char.spellSlots[slotIdx];
        if (slot.used < slot.max) {
          const updatedSlots = char.spellSlots.map((s, i) =>
            i === slotIdx ? { ...s, used: s.used + 1 } : s
          );
          onUpdateCharacter({ ...char, spellSlots: updatedSlots });
        }
      }
    }

    if (
      spellCalc.scaledDiceFormula &&
      spellCalc.scaledDiceFormula !== 'Effect Only'
    ) {
      const result = rollDiceFormula(spellCalc.scaledDiceFormula);
      let finalTotal = result.total;
      if (targetResistance === 'resistant') finalTotal = Math.floor(finalTotal / 2);
      if (targetResistance === 'vulnerable') finalTotal *= 2;

      onRollEvent({
        id: `roll-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        timestamp: new Date().toTimeString().slice(0, 5),
        actorName: char.name,
        system: char.system,
        label: `Cast ${activeSpell.name} (${char.system === 'pf2e' ? 'Rank' : 'Lvl'} ${effectiveCastLevel})`,
        formula: spellCalc.scaledDiceFormula,
        rolls: result.rolls,
        total: finalTotal,
        outcome: `${activeSpell.saveType ? `${activeSpell.saveType} DC ${spellCalc.effectiveDc}` : 'Auto-Effect'} · ${activeSpell.damageType ?? 'utility'}`,
      });
    } else {
      onRollEvent({
        id: `roll-${Date.now()}`,
        timestamp: new Date().toTimeString().slice(0, 5),
        actorName: char.name,
        system: char.system,
        label: `Cast ${activeSpell.name}`,
        formula: `DC ${spellCalc.effectiveDc}`,
        rolls: [],
        total: spellCalc.effectiveDc,
        outcome: `${activeSpell.saveType ?? 'Utility'} · Slot ${effectiveCastLevel}`,
      });
    }
  }

  function adjustHp(delta: number) {
    const nextCurrent = Math.max(
      0,
      Math.min(char.hp.max, char.hp.current + delta)
    );
    onUpdateCharacter({
      ...char,
      hp: { ...char.hp, current: nextCurrent },
    });
  }

  function toggleCondition(name: string) {
    const exists = char.conditions.find((c) => c.name === name);
    if (exists) {
      if (
        (name === 'Exhaustion' || name === 'Frightened' || name === 'Clumsy') &&
        (exists.value ?? 1) < 3
      ) {
        onUpdateCharacter({
          ...char,
          conditions: char.conditions.map((c) =>
            c.name === name ? { ...c, value: (c.value ?? 1) + 1 } : c
          ),
        });
      } else {
        onUpdateCharacter({
          ...char,
          conditions: char.conditions.filter((c) => c.name !== name),
        });
      }
    } else {
      onUpdateCharacter({
        ...char,
        conditions: [...char.conditions, { name, value: 1 }],
      });
    }
  }

  function handleAbilityChange(key: AbilityKey, val: number) {
    const clamped = Math.max(1, Math.min(30, val || 10));
    onUpdateCharacter({
      ...char,
      abilities: { ...char.abilities, [key]: clamped },
    });
  }

  function toggleSkillRank(skillId: string) {
    const updatedSkills = char.skills.map((sk) => {
      if (sk.id !== skillId) return sk;
      if (char.system === 'pf2e') {
        return { ...sk, rank: NEXT_RANK_PF2E[sk.rank] };
      }
      if (char.system === 'pf1e') {
        const nextRanks = ((sk.pf1Ranks ?? 0) + 1) % (char.level + 2);
        return { ...sk, pf1Ranks: nextRanks };
      }
      return { ...sk, rank: NEXT_RANK_5E[sk.rank] };
    });
    onUpdateCharacter({ ...char, skills: updatedSkills });
  }

  function toggleSlotUsed(level: number, index: number) {
    const updatedSlots = char.spellSlots.map((slot) => {
      if (slot.level !== level) return slot;
      const nextUsed = index < slot.used ? index : index + 1;
      return { ...slot, used: Math.max(0, Math.min(slot.max, nextUsed)) };
    });
    onUpdateCharacter({ ...char, spellSlots: updatedSlots });
  }

  const pbDisplay =
    char.system === 'pf2e'
      ? `Lvl ${char.level}`
      : char.system === 'pf1e'
        ? `BAB ${formatSigned(char.bab ?? Math.floor(char.level * 0.75))}`
        : `PB ${formatSigned(get5eProficiencyBonus(char.level))}`;

  const activeEditionGroup =
    EDITION_GROUPS.find((g) => g.id === editionFilter) ?? EDITION_GROUPS[0];
  const activeEditionChars = charactersByEdition[activeEditionGroup.id];

  return (
    <div>
      <div className={showPrintSheet ? 'no-print space-y-6' : 'space-y-6'}>
        {/* 4-Edition Character Selector & Action Bar */}
        <section className="space-y-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
            {/* 4 Edition Selector Tabs */}
            <div className="w-full sm:w-auto flex flex-nowrap sm:flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/90 overflow-x-auto no-scrollbar">
              {EDITION_GROUPS.map((ed) => {
                const count = charactersByEdition[ed.id].length;
                const active = editionFilter === ed.id;
                return (
                  <button
                    key={ed.id}
                    type="button"
                    onClick={() => {
                      setEditionFilter(ed.id);
                      setRosterExpanded(true);
                      if (char.system !== ed.id && count > 0) {
                        handleSelectCharacterItem(charactersByEdition[ed.id][0]);
                      }
                    }}
                    className={`min-h-[42px] sm:min-h-[36px] flex-1 sm:flex-initial px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 text-center ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {ed.shortLabel}{' '}
                    <span className="font-mono-tabular opacity-70">
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Sheet Actions */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto shrink-0">
              <button
                type="button"
                onClick={openEditCharacter}
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-[#1B9AF0] bg-white text-[#1B9AF0] hover:bg-[#1B9AF0]/10 dark:bg-slate-900 dark:text-[#38B2FF] dark:hover:bg-[#1B9AF0]/15 transition-colors whitespace-nowrap sm:order-2"
              >
                <Edit3 className="w-4 h-4 shrink-0" />
                Edit Character
              </button>
              <button
                type="button"
                onClick={() => setShowLevelUp(true)}
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#1B9AF0] text-white hover:bg-[#1484D1] transition-colors whitespace-nowrap sm:order-3"
              >
                <ArrowUpCircle className="w-4 h-4 shrink-0" />
                Level Up
              </button>
              <button
                type="button"
                onClick={() => openNewCharacterFor(editionFilter)}
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-rose-700 text-white hover:bg-rose-800 transition-colors whitespace-nowrap sm:order-6"
              >
                <UserPlus className="w-4 h-4 shrink-0" />
                New Character
              </button>
              <button
                type="button"
                onClick={() => setShowPrintSheet(true)}
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap sm:order-4"
              >
                <Printer className="w-4 h-4 shrink-0" />
                Print Sheet
              </button>
              <button
                type="button"
                onClick={() => onSpawnToMap(char)}
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap sm:order-5"
              >
                <Swords className="w-4 h-4 shrink-0" />
                Send to Map
              </button>
              <button
                type="button"
                onClick={() => setRosterExpanded((v) => !v)}
                className="col-span-2 sm:col-span-1 min-h-[42px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap sm:order-1"
              >
                {rosterExpanded ? (
                  <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                )}
                {rosterExpanded ? 'Hide Roster' : 'Show Roster'}
              </button>
            </div>
          </div>

          {/* Selected Edition Character List */}
          {rosterExpanded && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 bg-white dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-baseline gap-2 min-w-0">
                  <h2 className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {activeEditionGroup.label}
                  </h2>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono-tabular">
                    · {activeEditionChars.length}{' '}
                    {activeEditionChars.length === 1 ? 'character' : 'characters'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openNewCharacterFor(activeEditionGroup.id)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium text-slate-600 hover:text-rose-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-rose-400 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  New {activeEditionGroup.shortLabel}
                </button>
              </div>

              {activeEditionChars.length === 0 ? (
                <div className="py-3 text-center space-y-2">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    No {activeEditionGroup.label} characters yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => openNewCharacterFor(activeEditionGroup.id)}
                    className="text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline"
                  >
                    Create {activeEditionGroup.shortLabel} Character
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                  {activeEditionChars.map((c) => {
                    const active = c.id === char.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleSelectCharacterItem(c)}
                        className={`w-full text-left px-3 py-2 rounded-lg border transition-colors ${
                          active
                            ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                            : 'bg-slate-50/70 text-slate-800 border-slate-200 hover:bg-slate-100 dark:bg-slate-950/50 dark:text-slate-200 dark:border-slate-800 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="text-sm font-medium truncate">
                          {c.name}
                        </div>
                        <div
                          className={`text-xs truncate mt-0.5 ${
                            active
                              ? 'text-slate-200 dark:text-rose-100'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          <span className="font-mono-tabular">
                            Lvl {c.level}
                          </span>{' '}
                          · {c.className}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </section>

      {/* Character Identity & Core Vitals Banner */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-6">
          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 shrink-0 flex items-center justify-center">
              {char.portraitUrl && !portraitFailed ? (
                <img
                  src={char.portraitUrl}
                  alt={`${char.name} character portrait`}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-display text-xl sm:text-2xl font-semibold text-slate-500">
                  {char.name.slice(0, 2).toUpperCase()}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-rose-700 dark:text-rose-400 truncate">
                {SYSTEM_LABELS[char.system]} · {pbDisplay}
              </p>
              <h1 className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 truncate">
                {char.name}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                Level {char.level} {char.ancestry} · {char.className} · Speed{' '}
                <span className="font-mono-tabular">{char.speed} ft</span>
              </p>
              {char.biographical && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {[
                    char.biographical.background,
                    char.biographical.originFeat
                      ? `Feat: ${char.biographical.originFeat}`
                      : '',
                    char.biographical.alignment,
                    char.biographical.deity
                      ? `Deity: ${char.biographical.deity}`
                      : '',
                    char.biographical.homeland
                      ? `Homeland: ${char.biographical.homeland}`
                      : '',
                    char.biographical.age ? `Age ${char.biographical.age}` : '',
                    char.biographical.height,
                    char.biographical.weight,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
            </div>
          </div>

          {/* Live Combat Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-6 border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-200 dark:border-slate-800">
            {/* Armor Class */}
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Armor Class
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="font-mono-tabular text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  {ac.standard}
                </span>
                {char.system === 'pf1e' && (
                  <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                    T {ac.touch} / FF {ac.flatFooted}
                  </span>
                )}
              </div>
              {char.system === 'pf2e' && (
                <button
                  type="button"
                  onClick={() =>
                    onUpdateCharacter({
                      ...char,
                      armor: {
                        ...char.armor,
                        shieldRaised: !char.armor.shieldRaised,
                      },
                    })
                  }
                  className={`mt-1 text-left text-xs font-medium underline-offset-2 hover:underline ${
                    char.armor.shieldRaised
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {char.armor.shieldRaised ? 'Shield Raised (+2)' : 'Raise Shield (+2)'}
                </button>
              )}
            </div>

            {/* Hit Points */}
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Hit Points
              </span>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="font-mono-tabular text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  {char.hp.current}
                </span>
                <span className="font-mono-tabular text-sm text-slate-500 dark:text-slate-400">
                  / {char.hp.max}
                </span>
                {char.hp.temp > 0 && (
                  <span className="font-mono-tabular text-xs text-sky-700 dark:text-sky-400">
                    +{char.hp.temp} tmp
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 mt-1.5">
                <button
                  type="button"
                  aria-label="Damage 5 HP"
                  onClick={() => adjustHp(-5)}
                  className="min-h-[36px] min-w-[36px] sm:min-h-[28px] sm:min-w-0 px-2 py-0.5 text-xs font-mono-tabular rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  -5
                </button>
                <button
                  type="button"
                  aria-label="Damage 1 HP"
                  onClick={() => adjustHp(-1)}
                  className="min-h-[36px] min-w-[36px] sm:min-h-[28px] sm:min-w-0 px-2 py-0.5 text-xs font-mono-tabular rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  -1
                </button>
                <button
                  type="button"
                  aria-label="Heal 1 HP"
                  onClick={() => adjustHp(1)}
                  className="min-h-[36px] min-w-[36px] sm:min-h-[28px] sm:min-w-0 px-2 py-0.5 text-xs font-mono-tabular rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  +1
                </button>
                <button
                  type="button"
                  aria-label="Heal 5 HP"
                  onClick={() => adjustHp(5)}
                  className="min-h-[36px] min-w-[36px] sm:min-h-[28px] sm:min-w-0 px-2 py-0.5 text-xs font-mono-tabular rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  +5
                </button>
              </div>
            </div>

            {/* Spell DC & Attack */}
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Spell DC / Atk
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="font-mono-tabular text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  {spellStats.spellSaveDc}
                </span>
                <span className="font-mono-tabular text-sm text-slate-600 dark:text-slate-400">
                  {formatSigned(spellStats.spellAttackBonus)}
                </span>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {SYSTEM_ABILITY_LABELS[char.castingAbility]} Casting
              </span>
            </div>

            {/* Initiative / Hero Points */}
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Initiative
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <button
                  type="button"
                  onClick={() =>
                    rollD20Check(
                      'Initiative',
                      getAbilityMod(char.abilities.dex)
                    )
                  }
                  className="font-mono-tabular text-2xl font-semibold text-rose-700 dark:text-rose-400 hover:underline"
                >
                  {formatSigned(getAbilityMod(char.abilities.dex))}
                </button>
              </div>
              <button
                type="button"
                onClick={() => setEditingStats((v) => !v)}
                className="mt-1 text-left text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              >
                {editingStats ? 'Done Editing Stats' : 'Edit Scores & Level'}
              </button>
            </div>
          </div>
        </div>

        {/* Conditions & Roll Mode Bar */}
        <div className="mt-4 sm:mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3">
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1 shrink-0">
              Conditions:
            </span>
            {SYSTEM_CONDITIONS[char.system].map((condName) => {
              const active = char.conditions.find((c) => c.name === condName);
              return (
                <button
                  key={condName}
                  type="button"
                  onClick={() => toggleCondition(condName)}
                  className={`min-h-[38px] sm:min-h-[30px] px-2.5 py-1 rounded text-xs font-medium transition-colors border whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 dark:bg-slate-800/60 dark:text-slate-400 dark:border-slate-700'
                  }`}
                >
                  {condName}
                  {active?.value && active.value > 1 ? ` ${active.value}` : ''}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {char.system === 'pf2e' ? (
              <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <span>Target DC</span>
                <input
                  type="number"
                  value={targetDc}
                  onChange={(e) => setTargetDc(Number(e.target.value) || 15)}
                  className="w-16 min-h-[38px] sm:min-h-[32px] px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-sm text-slate-900 dark:text-slate-100"
                />
              </label>
            ) : char.system === '5e-2014' || char.system === '5e-2024' ? (
              <div className="w-full sm:w-auto grid grid-cols-3 sm:flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                {(['normal', 'adv', 'dis'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setAdvantageMode(mode)}
                    className={`min-h-[38px] sm:min-h-[30px] px-2.5 py-1 rounded-md text-xs font-medium capitalize transition-colors whitespace-nowrap ${
                      advantageMode === mode
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {mode === 'adv' ? 'Advantage' : mode === 'dis' ? 'Disadv' : 'Normal'}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Main 3-Column Sheet Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Abilities, Saves, Skills */}
        <div className="lg:col-span-5 space-y-6">
          {/* Ability Scores */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Ability Scores
              </h2>
              {editingStats && (
                <label className="flex items-center gap-2 text-xs text-slate-500">
                  <span>Level</span>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={char.level}
                    onChange={(e) =>
                      onUpdateCharacter({
                        ...char,
                        level: Math.max(1, Math.min(20, Number(e.target.value) || 1)),
                      })
                    }
                    className="w-14 px-2 py-0.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular"
                  />
                </label>
              )}
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-2.5">
              {ABILITY_KEYS.map((key) => {
                const score = char.abilities[key];
                const mod = getAbilityMod(score);
                return (
                  <div
                    key={key}
                    className="border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 text-center bg-slate-50/50 dark:bg-slate-950/50"
                  >
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {SYSTEM_ABILITY_LABELS[key]}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        rollD20Check(`${SYSTEM_ABILITY_LABELS[key]} Check`, mod)
                      }
                      className="mt-0.5 font-mono-tabular text-xl font-semibold text-slate-900 dark:text-slate-100 hover:text-rose-700 dark:hover:text-rose-400"
                    >
                      {formatSigned(mod)}
                    </button>
                    {editingStats ? (
                      <input
                        type="number"
                        min={1}
                        max={30}
                        aria-label={`${SYSTEM_ABILITY_LABELS[key]} Score`}
                        value={score}
                        onChange={(e) =>
                          handleAbilityChange(key, Number(e.target.value))
                        }
                        className="mt-1 w-full text-center text-xs font-mono-tabular px-1 py-0.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                      />
                    ) : (
                      <div className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400 mt-0.5">
                        {score}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Saving Throws */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
              Saving Throws
            </h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {char.saves.map((save) => {
                const bonus = calculateSaveBonus(char, save);
                return (
                  <div
                    key={save.id}
                    className="py-2 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-6 text-center font-mono-tabular text-xs font-medium text-slate-500 dark:text-slate-400">
                        {RANK_LABELS[save.rank]}
                      </span>
                      <span className="text-sm text-slate-800 dark:text-slate-200 truncate">
                        {save.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => rollD20Check(`${save.name} Save`, bonus)}
                      className="min-h-[42px] sm:min-h-[34px] min-w-[54px] px-3 py-1 rounded-md font-mono-tabular text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-rose-700 hover:text-white transition-colors"
                    >
                      {formatSigned(bonus)}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Skills Matrix */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Skills
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Tap rank to cycle
              </span>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {char.skills.map((skill) => {
                const bonus = calculateSkillBonus(char, skill);
                return (
                  <div
                    key={skill.id}
                    className="py-2 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <button
                        type="button"
                        aria-label={`Cycle proficiency for ${skill.name}`}
                        onClick={() => toggleSkillRank(skill.id)}
                        className="min-w-[38px] min-h-[38px] sm:min-w-0 sm:min-h-0 sm:w-8 sm:h-7 rounded border border-slate-200 dark:border-slate-700 font-mono-tabular text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
                      >
                        {char.system === 'pf1e'
                          ? `R${skill.pf1Ranks ?? 0}`
                          : RANK_LABELS[skill.rank]}
                      </button>
                      <span className="text-sm text-slate-800 dark:text-slate-200 truncate">
                        {skill.name}
                      </span>
                      <span className="text-xs text-slate-400 font-mono-tabular shrink-0">
                        {SYSTEM_ABILITY_LABELS[skill.ability]}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => rollD20Check(skill.name, bonus)}
                      className="min-h-[42px] sm:min-h-[34px] min-w-[54px] px-3 py-1 rounded-md font-mono-tabular text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-rose-700 hover:text-white transition-colors shrink-0"
                    >
                      {formatSigned(bonus)}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Actions / Automated Spell Calculator / Features + Live Roll Log */}
        <div className="lg:col-span-7 space-y-6">
          {/* D&D Beyond Sub-Tab Switcher (Actions · Spells · Equipment · Features) */}
          <div className="grid grid-cols-2 sm:flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 w-full sm:w-fit">
            {(
              [
                ['combat', 'Weapons & Actions', 'Actions'],
                ['spells', 'Spellcasting', 'Spells'],
                ['equipment', `Equipment (${sheetInventory.length})`, `Items (${sheetInventory.length})`],
                ['features', 'Features & Notes', 'Features'],
              ] as const
            ).map(([id, label, shortLabel]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setOpenAddDrawerOnMount(false);
                  setSubTab(id);
                }}
                className={`min-h-[42px] sm:min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 text-center ${
                  subTab === id
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <span className="hidden sm:inline">{label}</span>
                <span className="sm:hidden">{shortLabel}</span>
              </button>
            ))}
          </div>

          {subTab === 'combat' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                    Weapons &amp; Strikes
                  </h2>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {char.system === 'pf2e'
                      ? '3-Action Economy · MAP Included'
                      : char.system === 'pf1e'
                        ? 'Full-Attack BAB Iteratives'
                        : char.system === '5e-2024'
                          ? '2024 Weapon Masteries Active'
                          : 'Standard 5e Attacks'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOpenAddDrawerOnMount(true);
                    setSubTab('equipment');
                  }}
                  className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#1B9AF0] hover:bg-[#1484D1] text-white text-xs font-semibold whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Manage / Add Items
                </button>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {char.weapons.map((weapon) => {
                  const calc = calculateWeaponAttack(char, weapon);
                  return (
                    <div
                      key={weapon.id}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          {weapon.name}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          <span className="font-mono-tabular">
                            {calc.damageFormula}
                          </span>{' '}
                          · {calc.masteryOrTrait}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {calc.iterativeBonuses.map((bonus, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              rollD20Check(
                                `${weapon.name}${
                                  idx > 0 ? ` (Attack ${idx + 1})` : ''
                                }`,
                                bonus
                              )
                            }
                            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-slate-800 hover:bg-rose-700 dark:hover:bg-rose-700 text-sm font-mono-tabular font-medium transition-colors"
                          >
                            {idx === 0 ? 'Hit ' : `#${idx + 1} `}
                            {formatSigned(bonus)}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            const dmgPart = calc.damageFormula.split(' ')[0];
                            const res = rollDiceFormula(dmgPart);
                            onRollEvent({
                              id: `roll-${Date.now()}`,
                              timestamp: new Date().toTimeString().slice(0, 5),
                              actorName: char.name,
                              system: char.system,
                              label: `${weapon.name} Damage`,
                              formula: dmgPart,
                              rolls: res.rolls,
                              total: res.total,
                              outcome: weapon.damageType,
                            });
                          }}
                          className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-mono-tabular text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          Roll Dmg
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {subTab === 'spells' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
              {/* Spell Slots Tracker */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                    Spell Slots &amp; Resources
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateCharacter({
                        ...char,
                        spellSlots: char.spellSlots.map((s) => ({
                          ...s,
                          used: 0,
                        })),
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-rose-700"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Rest / Restore Slots
                  </button>
                </div>

                <div className="flex flex-wrap gap-4 pt-1">
                  {char.spellSlots.map((slot) => (
                    <div
                      key={slot.level}
                      className="border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 bg-slate-50/70 dark:bg-slate-950/60"
                    >
                      <div className="text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                        {char.system === 'pf2e' ? 'Rank' : 'Level'} {slot.level} (
                        <span className="font-mono-tabular">
                          {slot.max - slot.used}/{slot.max}
                        </span>
                        )
                      </div>
                      <div className="flex items-center gap-1.5">
                        {Array.from({ length: slot.max }).map((_, i) => {
                          const isUsed = i < slot.used;
                          return (
                            <button
                              key={i}
                              type="button"
                              aria-label={`Toggle Level ${slot.level} Slot ${i + 1}`}
                              onClick={() => toggleSlotUsed(slot.level, i)}
                              className={`w-5 h-5 rounded border transition-colors ${
                                isUsed
                                  ? 'bg-slate-200 border-slate-300 dark:bg-slate-800 dark:border-slate-700'
                                  : 'bg-rose-700 border-rose-800'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Automated Spellcasting Calculator */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                    Automated Spellcasting Calculator
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Live {SYSTEM_SHORT_LABELS[char.system]} Scaling
                  </span>
                </div>

                {activeSpell && spellCalc ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <label className="block">
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          Selected Spell
                        </span>
                        <select
                          aria-label="Selected Spell"
                          value={activeSpell.id}
                          onChange={(e) => {
                            const next = char.spells.find(
                              (s) => s.id === e.target.value
                            );
                            setSelectedSpellId(e.target.value);
                            if (next) setCastLevel(next.baseLevel);
                          }}
                          className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
                        >
                          {char.spells.map((sp) => (
                            <option key={sp.id} value={sp.id}>
                              {sp.name} (
                              {sp.baseLevel === 0
                                ? 'Cantrip'
                                : `${char.system === 'pf2e' ? 'R' : 'L'}${sp.baseLevel}`}
                              )
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="block">
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {char.system === 'pf2e'
                            ? 'Heighten Rank'
                            : 'Cast Slot Level'}
                        </span>
                        <select
                          aria-label="Cast Slot Level"
                          value={effectiveCastLevel}
                          disabled={activeSpell.baseLevel === 0}
                          onChange={(e) => setCastLevel(Number(e.target.value))}
                          className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono-tabular text-slate-900 dark:text-slate-100 disabled:opacity-50"
                        >
                          {Array.from(
                            { length: Math.max(5, maxSlotLevel) - activeSpell.baseLevel + 1 },
                            (_, idx) => activeSpell.baseLevel + idx
                          ).map((lvl) => (
                            <option key={lvl} value={lvl}>
                              {lvl === 0
                                ? char.system === 'pf2e'
                                  ? `Auto-Rank ${Math.max(1, Math.ceil(char.level / 2))} (Cantrip)`
                                  : 'Cantrip'
                                : `${char.system === 'pf2e' ? 'Rank' : 'Level'} ${lvl}`}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="block">
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          Target Modifier
                        </span>
                        <select
                          aria-label="Target Resistance"
                          value={targetResistance}
                          onChange={(e) =>
                            setTargetResistance(
                              e.target.value as
                                | 'normal'
                                | 'resistant'
                                | 'vulnerable'
                            )
                          }
                          className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
                        >
                          <option value="normal">Standard Save (1×)</option>
                          <option value="resistant">Resistant / Evasion (½×)</option>
                          <option value="vulnerable">Vulnerable / Crit Fail (2×)</option>
                        </select>
                      </label>
                    </div>

                    {/* Potency / Bonus modifier */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          Focus / Item Potency:
                        </span>
                        {[0, 1, 2, 3].map((p) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setPotencyBonus(p)}
                            className={`px-2.5 py-1 rounded text-xs font-mono-tabular border ${
                              potencyBonus === p
                                ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            +{p}
                          </button>
                        ))}
                      </div>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {spellCalc.notes}
                      </span>
                    </div>

                    {/* Computed Output Matrix */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {activeSpell.saveType === 'Attack'
                            ? 'Spell Attack'
                            : 'Effective Save DC'}
                        </div>
                        <div className="font-mono-tabular text-xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                          {activeSpell.saveType === 'Attack'
                            ? formatSigned(spellCalc.spellAttackBonus)
                            : `DC ${spellCalc.effectiveDc}`}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          Scaled Dice
                        </div>
                        <div className="font-mono-tabular text-xl font-semibold text-rose-700 dark:text-rose-400 mt-0.5">
                          {spellCalc.scaledDiceFormula}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          Expected Avg
                        </div>
                        <div className="font-mono-tabular text-xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                          {spellCalc.avgTotal || '—'}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          Range / Min–Max
                        </div>
                        <div className="font-mono-tabular text-sm font-medium text-slate-700 dark:text-slate-300 mt-1.5">
                          {spellCalc.maxTotal > 0
                            ? `${spellCalc.minTotal}–${spellCalc.maxTotal} · ${activeSpell.range}`
                            : activeSpell.range}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl">
                        {activeSpell.description}
                      </p>
                      <button
                        type="button"
                        onClick={handleCastSpell}
                        className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-rose-700 text-white font-medium text-sm hover:bg-rose-800 transition-colors whitespace-nowrap shrink-0"
                      >
                        <Flame className="w-4 h-4" />
                        Cast &amp; Roll
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">
                    No spells prepared. Add spells from the Rules Compendium.
                  </p>
                )}
              </div>
            </div>
          )}

          {subTab === 'equipment' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Backpack className="w-5 h-5 text-[#1B9AF0]" />
                  Equipment &amp; Inventory
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Equipping armor, shields, or weapons updates AC &amp; Actions live
                </span>
              </div>

              <EquipmentManagerPanel
                key={`${char.id}-${openAddDrawerOnMount ? 'add' : 'view'}`}
                system={char.system}
                items={sheetInventory}
                goldPieces={char.goldPieces ?? 0}
                currentAc={ac.standard}
                initialOpenAddDrawer={openAddDrawerOnMount}
                onChangeInventory={(nextItems, nextGold) => {
                  const synced = syncCharacterSheetFromInventory(
                    char,
                    nextItems,
                    nextGold
                  );
                  onUpdateCharacter(synced);
                }}
              />
            </div>
          )}

          {subTab === 'features' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                Class Features &amp; Character Notes
              </h2>
              {char.biographical && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50 p-3 text-xs">
                  {char.biographical.age && (
                    <div>
                      <span className="text-slate-500 dark:text-slate-400">Age</span>
                      <div className="font-medium text-slate-900 dark:text-slate-100">
                        {char.biographical.age}
                      </div>
                    </div>
                  )}
                  {char.biographical.height && (
                    <div>
                      <span className="text-slate-500 dark:text-slate-400">Height</span>
                      <div className="font-medium text-slate-900 dark:text-slate-100">
                        {char.biographical.height}
                      </div>
                    </div>
                  )}
                  {char.biographical.weight && (
                    <div>
                      <span className="text-slate-500 dark:text-slate-400">Weight</span>
                      <div className="font-medium text-slate-900 dark:text-slate-100">
                        {char.biographical.weight}
                      </div>
                    </div>
                  )}
                  {char.biographical.alignment && (
                    <div>
                      <span className="text-slate-500 dark:text-slate-400">Alignment</span>
                      <div className="font-medium text-slate-900 dark:text-slate-100">
                        {char.biographical.alignment}
                      </div>
                    </div>
                  )}
                  {char.biographical.background && (
                    <div>
                      <span className="text-slate-500 dark:text-slate-400">Background</span>
                      <div className="font-medium text-slate-900 dark:text-slate-100">
                        {char.biographical.background}
                      </div>
                    </div>
                  )}
                  {char.biographical.deity && (
                    <div>
                      <span className="text-slate-500 dark:text-slate-400">Deity</span>
                      <div className="font-medium text-slate-900 dark:text-slate-100">
                        {char.biographical.deity}
                      </div>
                    </div>
                  )}
                  {char.biographical.homeland && (
                    <div>
                      <span className="text-slate-500 dark:text-slate-400">Homeland</span>
                      <div className="font-medium text-slate-900 dark:text-slate-100">
                        {char.biographical.homeland}
                      </div>
                    </div>
                  )}
                  {char.biographical.favoredClassBonus && (
                    <div>
                      <span className="text-slate-500 dark:text-slate-400">Favored Class</span>
                      <div className="font-medium text-slate-900 dark:text-slate-100">
                        {char.biographical.favoredClassBonus === 'hp'
                          ? '+1 HP / Level'
                          : '+1 Skill Rank / Level'}
                      </div>
                    </div>
                  )}
                </div>
              )}
              {(char.languages?.length ||
                typeof char.goldPieces === 'number' ||
                char.inventory?.length) && (
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50 p-3.5 space-y-2 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {char.languages?.length ? (
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">
                          Languages:{' '}
                        </span>
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {char.languages.join(', ')}
                        </span>
                      </div>
                    ) : null}
                    {typeof char.goldPieces === 'number' && (
                      <div className="font-mono-tabular font-semibold text-amber-700 dark:text-amber-400">
                        {char.goldPieces} gp
                      </div>
                    )}
                  </div>
                  {char.feats && char.feats.length > 0 && (
                    <div className="pt-1 border-t border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                      <span className="text-slate-500 dark:text-slate-400">
                        Feats:{' '}
                      </span>
                      <span className="font-medium text-slate-900 dark:text-slate-100">
                        {char.feats.join(' · ')}
                      </span>
                    </div>
                  )}
                  {char.inventory && char.inventory.length > 0 && (
                    <div className="pt-1 border-t border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                      <span className="text-slate-500 dark:text-slate-400">
                        Equipment:{' '}
                      </span>
                      {char.inventory
                        .map((item) =>
                          item.quantity > 1
                            ? `${item.name} ×${item.quantity}`
                            : item.name
                        )
                        .join(' · ')}
                    </div>
                  )}
                </div>
              )}
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {char.features.map((feat, i) => (
                  <div key={i} className="py-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {feat.name}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {feat.source}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {feat.summary}
                    </p>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <label className="block">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Session Notes
                  </span>
                  <textarea
                    rows={3}
                    value={char.notes}
                    onChange={(e) =>
                      onUpdateCharacter({ ...char, notes: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm text-slate-800 dark:text-slate-200"
                  />
                </label>
              </div>
            </div>
          )}

          {/* Live Roll Log for this Character */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Dices className="w-4 h-4 text-slate-500" />
                Recent Dice &amp; Spell Rolls
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Synced to active Combat Room
              </span>
            </div>
            {recentRolls.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400 py-3">
                Click any Ability, Save, Skill, Attack, or Cast &amp; Roll to record results here.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-60 overflow-y-auto">
                {recentRolls.slice(0, 8).map((roll) => (
                  <div
                    key={roll.id}
                    className="py-2 flex items-center justify-between gap-4 text-sm"
                  >
                    <div className="min-w-0">
                      <span className="font-medium text-slate-900 dark:text-slate-100">
                        {roll.label}
                      </span>{' '}
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        · {roll.actorName} ·{' '}
                        <span className="font-mono-tabular">{roll.formula}</span>
                        {roll.outcome ? ` · ${roll.outcome}` : ''}
                      </span>
                    </div>
                    <div className="font-mono-tabular text-base font-semibold text-rose-700 dark:text-rose-400 shrink-0">
                      {roll.total}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full-Screen D&D Beyond-Style Character Builder (Create & Edit Modes) */}
      <CharacterBuilderWorkspace
        isOpen={showBuilder}
        mode={builderMode}
        initialSystem={builderInitialSystem}
        initialCharacter={builderMode === 'edit' ? char : undefined}
        onClose={() => setShowBuilder(false)}
        onSaveNew={async (created) => {
          await onCreateCharacter(created);
          setSelectedSpellId(created.spells[0]?.id ?? '');
          setCastLevel(created.spells[0]?.baseLevel ?? 1);
          setEditionFilter(created.system);
        }}
        onSaveEdited={async (updated) => {
          onUpdateCharacter(updated);
          if (
            updated.spells.length > 0 &&
            !updated.spells.some((s) => s.id === selectedSpellId)
          ) {
            setSelectedSpellId(updated.spells[0].id);
            setCastLevel(updated.spells[0].baseLevel);
          }
        }}
      />

      {/* Straight D&D Beyond-Style Level Up & Multiclass Flow */}
      <LevelUpWorkspace
        isOpen={showLevelUp}
        character={char}
        onClose={() => setShowLevelUp(false)}
        onConfirmLevelUp={(updated) => {
          onUpdateCharacter(updated);
          if (updated.spells.length > 0 && !updated.spells.some((s) => s.id === selectedSpellId)) {
            setSelectedSpellId(updated.spells[0].id);
            setCastLevel(updated.spells[0].baseLevel);
          }
        }}
      />
      </div>

      {/* Edition-Authentic Printable Character Sheet Preview & Print Modal */}
      <PrintableCharacterSheetModal
        isOpen={showPrintSheet}
        character={char}
        onClose={() => setShowPrintSheet(false)}
      />
    </div>
  );
};
