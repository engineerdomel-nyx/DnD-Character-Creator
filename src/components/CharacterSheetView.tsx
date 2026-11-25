import React, { useMemo, useState } from 'react';
import {
  ArrowUpCircle,
  Backpack,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Dices,
  Edit3,
  Eye,
  Flame,
  Heart,
  Moon,
  Plus,
  Printer,
  RotateCcw,
  Search,
  Shield,
  Sparkles,
  Sun,
  Swords,
  UserPlus,
  Zap,
} from 'lucide-react';
import { CharacterBuilderWorkspace } from './CharacterBuilderWorkspace';
import {
  CharacterSheetCarousel,
  type CharacterSheetSlide,
} from './CharacterSheetCarousel';
import { EquipmentManagerPanel } from './EquipmentManagerPanel';
import { LevelUpWorkspace } from './LevelUpWorkspace';
import { PrintableCharacterSheetModal } from './PrintableCharacterSheetModal';
import {
  CHARACTER_SHEET_PANELS,
  computePassiveSenses,
  getPanelIndexById,
  type CharacterSheetPanelId,
} from '../engine/characterSheetPanels';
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

const ABILITY_FULL_NAMES: Record<AbilityKey, string> = {
  str: 'Strength',
  dex: 'Dexterity',
  con: 'Constitution',
  int: 'Intelligence',
  wis: 'Wisdom',
  cha: 'Charisma',
};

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

const ACTION_ECONOMY_REFERENCE: Record<
  GameSystem,
  { title: string; items: { name: string; cost: string; detail: string }[] }
> = {
  '5e-2014': {
    title: '5e Turn Actions',
    items: [
      { name: 'Attack / Dash / Disengage / Dodge', cost: 'Action', detail: 'Core combat actions, Help, Hide, Ready, or Use an Object.' },
      { name: 'Two-Weapon Fighting & Class Features', cost: 'Bonus Action', detail: 'One bonus action per turn when granted by a feature or spell.' },
      { name: 'Opportunity Attack / Shield / Counterspell', cost: 'Reaction', detail: 'One reaction per round triggered on another creature’s turn.' },
    ],
  },
  '5e-2024': {
    title: '5.5 (2024) Turn Actions',
    items: [
      { name: 'Attack (Mastery) / Magic / Influence / Study', cost: 'Action', detail: 'Weapon Masteries trigger on hit; Utilize, Dash, Disengage, Dodge, Search.' },
      { name: 'Nick / Light Weapon / Class Features', cost: 'Bonus Action', detail: 'Nick shifts the Light extra attack into the Attack action.' },
      { name: 'Opportunity Attack / Ready / Defensive Spells', cost: 'Reaction', detail: 'One reaction per round triggered by movement, attacks, or spells.' },
    ],
  },
  pf1e: {
    title: 'Pathfinder 1e Action Economy',
    items: [
      { name: 'Standard & Move Actions', cost: 'Standard / Move', detail: 'Single attack, cast a standard spell, move speed, or draw a weapon.' },
      { name: 'Full-Round Attack', cost: 'Full-Round', detail: 'Use all iterative BAB attacks (-5 per extra attack) plus a 5-ft step.' },
      { name: 'Swift / Immediate Actions', cost: 'Swift', detail: 'One swift action per turn; immediate uses next turn’s swift action.' },
    ],
  },
  pf2e: {
    title: 'Pathfinder 2e 3-Action Economy',
    items: [
      { name: 'Strike / Stride / Step / Raise a Shield', cost: '1 Action', detail: 'Spend 3 actions freely; MAP applies -5/-10 (-4/-8 Agile) on follow-up attacks.' },
      { name: 'Cast a Spell / Sudden Charge / Recall Knowledge', cost: '1–2 Actions', detail: 'Most spells require 2 actions; Demoralize and Feint cost 1 action.' },
      { name: 'Reactive Strike / Shield Block', cost: 'Reaction', detail: 'One reaction per round triggered by specific enemy actions.' },
    ],
  },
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

  const [activePanelIndex, setActivePanelIndex] = useState<number>(0);
  const [skillFilter, setSkillFilter] = useState<string>('');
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
  const [rosterExpanded, setRosterExpanded] = useState(false);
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

  function slideToPanel(panelId: CharacterSheetPanelId) {
    setActivePanelIndex(getPanelIndexById(panelId));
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
  const passiveSenses = useMemo(() => computePassiveSenses(char), [char]);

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

  const filteredSkills = useMemo(() => {
    const q = skillFilter.trim().toLowerCase();
    if (!q) return char.skills;
    return char.skills.filter(
      (sk) =>
        sk.name.toLowerCase().includes(q) ||
        SYSTEM_ABILITY_LABELS[sk.ability].toLowerCase().includes(q)
    );
  }, [char.skills, skillFilter]);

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

  function handleShortRest() {
    const healAmount = Math.max(1, Math.ceil((char.hp.max - char.hp.current) / 2));
    const nextHp = Math.min(char.hp.max, char.hp.current + healAmount);
    onUpdateCharacter({
      ...char,
      hp: { ...char.hp, current: nextHp },
      focusPoints: char.focusPoints
        ? { ...char.focusPoints, current: char.focusPoints.max }
        : undefined,
    });
  }

  function handleLongRest() {
    onUpdateCharacter({
      ...char,
      hp: { ...char.hp, current: char.hp.max, temp: 0 },
      spellSlots: char.spellSlots.map((s) => ({ ...s, used: 0 })),
      focusPoints: char.focusPoints
        ? { ...char.focusPoints, current: char.focusPoints.max }
        : undefined,
    });
  }

  function toggleHeroOrInspiration() {
    const maxPoints = char.system === 'pf2e' ? 3 : 1;
    const nextVal = char.heroPoints >= maxPoints ? 0 : char.heroPoints + 1;
    onUpdateCharacter({ ...char, heroPoints: nextVal });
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

  const pbShortValue =
    char.system === 'pf2e'
      ? `Lvl ${char.level}`
      : char.system === 'pf1e'
        ? formatSigned(char.bab ?? Math.floor(char.level * 0.75))
        : formatSigned(get5eProficiencyBonus(char.level));

  const hpPct =
    char.hp.max > 0
      ? Math.max(0, Math.min(100, Math.round((char.hp.current / char.hp.max) * 100)))
      : 0;

  const unarmedBonus =
    getAbilityMod(char.abilities.str) +
    (char.system === 'pf1e'
      ? char.bab ?? Math.floor(char.level * 0.75)
      : char.system === 'pf2e'
        ? char.level + 2
        : get5eProficiencyBonus(char.level));

  const activeEditionGroup =
    EDITION_GROUPS.find((g) => g.id === editionFilter) ?? EDITION_GROUPS[0];
  const activeEditionChars = charactersByEdition[activeEditionGroup.id];
  const actionRef = ACTION_ECONOMY_REFERENCE[char.system];

  // Build all 7 D&D Beyond sliding panels
  const slides: CharacterSheetSlide[] = [
    // 1. ABILITIES & SAVES
    {
      id: 'abilities',
      content: (
        <div className="space-y-4">
          {/* 6-Card D&D Beyond Ability Scores Grid */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
              <div>
                <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
                  Ability Scores
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Tap any modifier to roll an Ability Check
                </p>
              </div>
              <div className="flex items-center gap-2">
                {editingStats && (
                  <label className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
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
                      className="w-14 min-h-[34px] px-2 py-1 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-center text-slate-900 dark:text-slate-100"
                    />
                  </label>
                )}
                <button
                  type="button"
                  onClick={() => setEditingStats((v) => !v)}
                  className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                    editingStats
                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {editingStats ? 'Done Editing' : 'Edit Scores'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
              {ABILITY_KEYS.map((key) => {
                const score = char.abilities[key];
                const mod = getAbilityMod(score);
                return (
                  <div
                    key={key}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 flex flex-col items-center text-center"
                  >
                    <span className="text-[11px] font-semibold tracking-wider text-slate-500 dark:text-slate-400">
                      {SYSTEM_ABILITY_LABELS[key]}
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 hidden sm:block">
                      {ABILITY_FULL_NAMES[key]}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        rollD20Check(`${ABILITY_FULL_NAMES[key]} Check`, mod)
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono-tabular text-2xl font-bold text-slate-900 dark:text-slate-100 hover:border-rose-600 hover:text-rose-700 dark:hover:border-rose-500 dark:hover:text-rose-400 transition-colors"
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
                        className="mt-2 w-16 min-h-[34px] text-center text-xs font-mono-tabular px-1.5 py-1 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                      />
                    ) : (
                      <div className="mt-1.5 text-xs font-mono-tabular font-semibold text-slate-600 dark:text-slate-300">
                        Score {score}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Saving Throws + Senses & Defenses (2-column D&D Beyond layout) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Saving Throws */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Saving Throws
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Tap bonus to roll
                </span>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {char.saves.map((save) => {
                  const bonus = calculateSaveBonus(char, save);
                  const proficient = save.rank !== 'untrained';
                  return (
                    <div
                      key={save.id}
                      className="py-2 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          title={`Proficiency: ${save.rank}`}
                          className={`w-6 h-6 rounded-md flex items-center justify-center font-mono-tabular text-[11px] font-semibold shrink-0 ${
                            proficient
                              ? 'bg-rose-700 text-white dark:bg-rose-600'
                              : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                          }`}
                        >
                          {RANK_LABELS[save.rank]}
                        </span>
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                          {save.name}
                        </span>
                        <span className="text-[11px] font-mono-tabular text-slate-400 shrink-0">
                          {SYSTEM_ABILITY_LABELS[save.ability]}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => rollD20Check(`${save.name} Save`, bonus)}
                        className="min-h-[40px] min-w-[56px] px-3 py-1 rounded-lg font-mono-tabular text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-rose-700 hover:text-white dark:hover:bg-rose-700 transition-colors shrink-0"
                      >
                        {formatSigned(bonus)}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Senses, Defenses & Proficiencies */}
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-3">
                  <Eye className="w-4 h-4 text-slate-500" />
                  Senses &amp; Passive Scores
                </h3>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  <div className="py-2 flex items-center justify-between">
                    <span className="text-slate-700 dark:text-slate-300">
                      Passive Perception (WIS)
                    </span>
                    <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                      {passiveSenses.perception}
                    </span>
                  </div>
                  <div className="py-2 flex items-center justify-between">
                    <span className="text-slate-700 dark:text-slate-300">
                      Passive Investigation (INT)
                    </span>
                    <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                      {passiveSenses.investigation}
                    </span>
                  </div>
                  <div className="py-2 flex items-center justify-between">
                    <span className="text-slate-700 dark:text-slate-300">
                      Passive Insight (WIS)
                    </span>
                    <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                      {passiveSenses.insight}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-2.5">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-slate-500" />
                  Defenses &amp; Proficiencies
                </h3>
                <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5">
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Armor: </span>
                    <span className="font-medium capitalize text-slate-900 dark:text-slate-100">
                      {char.armor.category} ({char.armor.armorProficiency})
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Active Conditions: </span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      {char.conditions.length > 0
                        ? char.conditions
                            .map((c) => (c.value && c.value > 1 ? `${c.name} ${c.value}` : c.name))
                            .join(' · ')
                        : 'None'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Languages: </span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      {char.languages?.length ? char.languages.join(', ') : 'Common'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // 2. SKILLS
    {
      id: 'skills',
      countLabel: String(char.skills.length),
      content: (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
                Skills
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tap rank to cycle proficiency · Tap modifier to roll
              </p>
            </div>
            <div className="relative w-full sm:w-56">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={skillFilter}
                onChange={(e) => setSkillFilter(e.target.value)}
                placeholder="Filter skills..."
                aria-label="Filter skills"
                className="w-full min-h-[40px] pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Compact Passive Bar */}
          <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-2.5 text-center">
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Passive Perception
              </div>
              <div className="font-mono-tabular text-base font-bold text-slate-900 dark:text-slate-100">
                {passiveSenses.perception}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Passive Investigation
              </div>
              <div className="font-mono-tabular text-base font-bold text-slate-900 dark:text-slate-100">
                {passiveSenses.investigation}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Passive Insight
              </div>
              <div className="font-mono-tabular text-base font-bold text-slate-900 dark:text-slate-100">
                {passiveSenses.insight}
              </div>
            </div>
          </div>

          {/* Skills Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 divide-y md:divide-y-0 divide-slate-100 dark:divide-slate-800">
            {filteredSkills.map((skill) => {
              const bonus = calculateSkillBonus(char, skill);
              const isProficient =
                char.system === 'pf1e'
                  ? (skill.pf1Ranks ?? 0) > 0
                  : skill.rank !== 'untrained';
              return (
                <div
                  key={skill.id}
                  className="py-2 md:border-b md:border-slate-100 md:dark:border-slate-800 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <button
                      type="button"
                      aria-label={`Cycle proficiency for ${skill.name}`}
                      onClick={() => toggleSkillRank(skill.id)}
                      className={`min-w-[40px] min-h-[40px] sm:min-w-[34px] sm:min-h-[34px] rounded-md border font-mono-tabular text-xs font-semibold transition-colors shrink-0 ${
                        isProficient
                          ? 'bg-rose-700 text-white border-rose-700 hover:bg-rose-800 dark:bg-rose-600 dark:border-rose-600'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {char.system === 'pf1e'
                        ? `R${skill.pf1Ranks ?? 0}`
                        : RANK_LABELS[skill.rank]}
                    </button>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                        {skill.name}
                      </div>
                      <div className="text-[11px] font-mono-tabular text-slate-400">
                        {SYSTEM_ABILITY_LABELS[skill.ability]}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => rollD20Check(skill.name, bonus)}
                    className="min-h-[42px] sm:min-h-[36px] min-w-[58px] px-3 py-1 rounded-lg font-mono-tabular text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-rose-700 hover:text-white dark:hover:bg-rose-700 transition-colors shrink-0"
                  >
                    {formatSigned(bonus)}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ),
    },

    // 3. ACTIONS
    {
      id: 'actions',
      countLabel: String(char.weapons.length),
      content: (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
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
                  slideToPanel('inventory');
                }}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1B9AF0] hover:bg-[#1484D1] text-white text-xs font-semibold whitespace-nowrap shrink-0"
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
                    <div className="min-w-0">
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

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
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
                          className="min-h-[42px] sm:min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-slate-800 hover:bg-rose-700 dark:hover:bg-rose-700 text-sm font-mono-tabular font-medium transition-colors whitespace-nowrap"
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
                        className="min-h-[42px] sm:min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-mono-tabular text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                      >
                        Roll Dmg
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Standard Unarmed Strike Row */}
              <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-semibold text-slate-900 dark:text-slate-100">
                    Unarmed Strike
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    <span className="font-mono-tabular">
                      {Math.max(1, 1 + getAbilityMod(char.abilities.str))} bludgeoning
                    </span>{' '}
                    · Melee 5 ft
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => rollD20Check('Unarmed Strike', unarmedBonus)}
                  className="min-h-[42px] sm:min-h-[38px] px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-mono-tabular font-semibold text-slate-800 dark:text-slate-100 hover:bg-rose-700 hover:text-white hover:border-rose-700 transition-colors whitespace-nowrap self-start sm:self-auto"
                >
                  Hit {formatSigned(unarmedBonus)}
                </button>
              </div>
            </div>
          </div>

          {/* Edition Action Economy Guide */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Zap className="w-4 h-4 text-slate-500" />
              {actionRef.title}
            </h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {actionRef.items.map((item) => (
                <div key={item.name} className="py-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {item.name}
                    </span>
                    <span className="text-xs font-mono-tabular font-semibold text-rose-700 dark:text-rose-400 shrink-0">
                      {item.cost}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },

    // 4. SPELLS
    {
      id: 'spells',
      countLabel: String(char.spells.length),
      content: (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-5">
          {/* D&D Beyond Spellcasting Stats Header */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 text-center">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Modifier ({SYSTEM_ABILITY_LABELS[char.castingAbility]})
              </div>
              <div className="font-mono-tabular text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                {formatSigned(getAbilityMod(char.abilities[char.castingAbility]))}
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                rollD20Check('Spell Attack', spellStats.spellAttackBonus)
              }
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 text-center hover:border-rose-600 dark:hover:border-rose-500 transition-colors"
            >
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Spell Attack
              </div>
              <div className="font-mono-tabular text-xl font-bold text-rose-700 dark:text-rose-400 mt-0.5">
                {formatSigned(spellStats.spellAttackBonus)}
              </div>
            </button>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 text-center">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Save DC
              </div>
              <div className="font-mono-tabular text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                {spellStats.spellSaveDc}
              </div>
            </div>
          </div>

          {/* Spell Slots Tracker */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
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
                className="min-h-[36px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-rose-700 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Rest / Restore Slots
              </button>
            </div>

            {char.spellSlots.length > 0 ? (
              <div className="flex flex-wrap gap-3 pt-1">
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
                            className={`w-6 h-6 rounded border transition-colors ${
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
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No leveled spell slots tracked for this character.
              </p>
            )}
          </div>

          {/* Prepared / Known Spell List (tap any spell to load into calculator) */}
          {char.spells.length > 0 && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Prepared &amp; Known Spells
              </h3>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
                {char.spells.map((sp) => {
                  const selected = activeSpell?.id === sp.id;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => {
                        setSelectedSpellId(sp.id);
                        setCastLevel(sp.baseLevel);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors ${
                        selected
                          ? 'bg-rose-50/70 dark:bg-rose-950/30'
                          : 'bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {sp.name}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {sp.baseLevel === 0
                            ? 'Cantrip'
                            : `${char.system === 'pf2e' ? 'Rank' : 'Level'} ${sp.baseLevel}`}{' '}
                          · {sp.school} · {sp.castingTime} · {sp.range}
                          {sp.concentration ? ' · Concentration' : ''}
                        </div>
                      </div>
                      <span className="text-xs font-mono-tabular font-semibold text-rose-700 dark:text-rose-400 shrink-0">
                        {sp.saveType === 'Attack'
                          ? formatSigned(spellStats.spellAttackBonus)
                          : sp.saveType
                            ? `${sp.saveType} DC ${spellStats.spellSaveDc}`
                            : 'Effect'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Automated Spellcasting Calculator */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between gap-2">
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
                      className="mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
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
                      className="mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono-tabular text-slate-900 dark:text-slate-100 disabled:opacity-50"
                    >
                      {Array.from(
                        {
                          length:
                            Math.max(5, maxSlotLevel) - activeSpell.baseLevel + 1,
                        },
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
                          e.target.value as 'normal' | 'resistant' | 'vulnerable'
                        )
                      }
                      className="mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
                    >
                      <option value="normal">Standard Save (1×)</option>
                      <option value="resistant">Resistant / Evasion (½×)</option>
                      <option value="vulnerable">Vulnerable / Crit Fail (2×)</option>
                    </select>
                  </label>
                </div>

                {/* Potency / Bonus modifier */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-500 dark:text-slate-400 mr-1">
                      Focus / Item Potency:
                    </span>
                    {[0, 1, 2, 3].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPotencyBonus(p)}
                        className={`min-h-[34px] min-w-[36px] px-2.5 py-1 rounded-md text-xs font-mono-tabular border ${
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
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-rose-700 text-white font-medium text-sm hover:bg-rose-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Flame className="w-4 h-4" />
                    Cast &amp; Roll
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No spells prepared. Add spells from the Rules Compendium or Character Editor.
              </p>
            )}
          </div>
        </div>
      ),
    },

    // 5. INVENTORY
    {
      id: 'inventory',
      countLabel: String(sheetInventory.length),
      content: (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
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
      ),
    },

    // 6. FEATURES & TRAITS
    {
      id: 'features',
      countLabel: String(char.features.length + (char.feats?.length ?? 0)),
      content: (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
                Features &amp; Traits
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {char.ancestry} · {char.className}
                {char.subclassName ? ` (${char.subclassName})` : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={openEditCharacter}
              className="min-h-[36px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              Edit Features
            </button>
          </div>

          {char.feats && char.feats.length > 0 && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3.5 text-xs">
              <div className="font-semibold text-slate-800 dark:text-slate-200 mb-1">
                Feats
              </div>
              <div className="text-slate-700 dark:text-slate-300">
                {char.feats.join(' · ')}
              </div>
            </div>
          )}

          {char.languages && char.languages.length > 0 && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3.5 text-xs">
              <div className="font-semibold text-slate-800 dark:text-slate-200 mb-1">
                Languages
              </div>
              <div className="text-slate-700 dark:text-slate-300">
                {char.languages.join(', ')}
              </div>
            </div>
          )}

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {char.features.length > 0 ? (
              char.features.map((feat, i) => (
                <div key={i} className="py-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {feat.name}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">
                      {feat.source}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    {feat.summary}
                  </p>
                </div>
              ))
            ) : (
              <p className="py-4 text-sm text-slate-500 dark:text-slate-400">
                No class or ancestry features recorded yet.
              </p>
            )}
          </div>
        </div>
      ),
    },

    // 7. DESCRIPTION & NOTES
    {
      id: 'description',
      content: (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-slate-500" />
                Description &amp; Notes
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Background, biography, appearance, and campaign journal
              </p>
            </div>
            <button
              type="button"
              onClick={openEditCharacter}
              className="min-h-[36px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              Edit Biography
            </button>
          </div>

          {/* Character Characteristics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3.5 text-xs">
            <div>
              <span className="text-slate-500 dark:text-slate-400">Ancestry / Species</span>
              <div className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                {char.ancestry}
              </div>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">Class</span>
              <div className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                {char.className} (Lvl {char.level})
              </div>
            </div>
            {char.biographical?.background && (
              <div>
                <span className="text-slate-500 dark:text-slate-400">Background</span>
                <div className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                  {char.biographical.background}
                </div>
              </div>
            )}
            {char.biographical?.alignment && (
              <div>
                <span className="text-slate-500 dark:text-slate-400">Alignment</span>
                <div className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                  {char.biographical.alignment}
                </div>
              </div>
            )}
            {char.biographical?.originFeat && (
              <div>
                <span className="text-slate-500 dark:text-slate-400">Origin Feat</span>
                <div className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                  {char.biographical.originFeat}
                </div>
              </div>
            )}
            {char.biographical?.deity && (
              <div>
                <span className="text-slate-500 dark:text-slate-400">Deity</span>
                <div className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                  {char.biographical.deity}
                </div>
              </div>
            )}
            {char.biographical?.homeland && (
              <div>
                <span className="text-slate-500 dark:text-slate-400">Homeland</span>
                <div className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                  {char.biographical.homeland}
                </div>
              </div>
            )}
            {char.biographical?.age && (
              <div>
                <span className="text-slate-500 dark:text-slate-400">Age</span>
                <div className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                  {char.biographical.age}
                </div>
              </div>
            )}
            {char.biographical?.height && (
              <div>
                <span className="text-slate-500 dark:text-slate-400">Height</span>
                <div className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                  {char.biographical.height}
                </div>
              </div>
            )}
            {char.biographical?.weight && (
              <div>
                <span className="text-slate-500 dark:text-slate-400">Weight</span>
                <div className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                  {char.biographical.weight}
                </div>
              </div>
            )}
            {char.biographical?.size && (
              <div>
                <span className="text-slate-500 dark:text-slate-400">Size</span>
                <div className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                  {char.biographical.size}
                </div>
              </div>
            )}
            {char.biographical?.favoredClassBonus && (
              <div>
                <span className="text-slate-500 dark:text-slate-400">Favored Class</span>
                <div className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                  {char.biographical.favoredClassBonus === 'hp'
                    ? '+1 HP / Level'
                    : '+1 Skill Rank / Level'}
                </div>
              </div>
            )}
          </div>

          {/* Editable Session & Backstory Notes */}
          <label className="block">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Character &amp; Session Notes
            </span>
            <textarea
              rows={6}
              value={char.notes}
              onChange={(e) =>
                onUpdateCharacter({ ...char, notes: e.target.value })
              }
              placeholder="Track allies, quests, personality traits, bonds, flaws, and session notes..."
              className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400"
            />
          </label>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className={showPrintSheet ? 'no-print space-y-5' : 'space-y-5'}>
        {/* Edition Selector & Sheet Action Bar */}
        <section className="space-y-3 border-b border-slate-200 pb-3.5 dark:border-slate-800">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2.5">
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
                    <span className="font-mono-tabular opacity-70">({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Primary Sheet Actions */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto shrink-0">
              <button
                type="button"
                onClick={() => setRosterExpanded((v) => !v)}
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                {rosterExpanded ? (
                  <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                )}
                {rosterExpanded ? 'Hide Roster' : `Roster (${activeEditionChars.length})`}
              </button>
              <button
                type="button"
                onClick={openEditCharacter}
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#1B9AF0] bg-white text-[#1B9AF0] hover:bg-[#1B9AF0]/10 dark:bg-slate-900 dark:text-[#38B2FF] dark:hover:bg-[#1B9AF0]/15 transition-colors whitespace-nowrap"
              >
                <Edit3 className="w-4 h-4 shrink-0" />
                Edit Character
              </button>
              <button
                type="button"
                onClick={() => setShowLevelUp(true)}
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1B9AF0] text-white hover:bg-[#1484D1] transition-colors whitespace-nowrap"
              >
                <ArrowUpCircle className="w-4 h-4 shrink-0" />
                Level Up
              </button>
              <button
                type="button"
                onClick={() => setShowPrintSheet(true)}
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <Printer className="w-4 h-4 shrink-0" />
                Print Sheet
              </button>
              <button
                type="button"
                onClick={() => onSpawnToMap(char)}
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <Swords className="w-4 h-4 shrink-0" />
                Send to Map
              </button>
              <button
                type="button"
                onClick={() => openNewCharacterFor(editionFilter)}
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-rose-700 text-white hover:bg-rose-800 transition-colors whitespace-nowrap"
              >
                <UserPlus className="w-4 h-4 shrink-0" />
                New Character
              </button>
            </div>
          </div>

          {/* Collapsible Edition Character Roster */}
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
                        onClick={() => {
                          handleSelectCharacterItem(c);
                          setRosterExpanded(false);
                        }}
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

        {/* D&D Beyond Persistent Character Banner & Combat Vitals */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 sm:p-5 space-y-3 sm:space-y-4">
          {/* Identity & Rest Bar */}
          <div className="flex items-center justify-between gap-2.5 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 shrink-0 flex items-center justify-center">
                {char.portraitUrl && !portraitFailed ? (
                  <img
                    src={char.portraitUrl}
                    alt={`${char.name} character portrait`}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="font-display text-base sm:text-xl font-semibold text-slate-500">
                    {char.name.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-medium text-rose-700 dark:text-rose-400 truncate">
                  {SYSTEM_LABELS[char.system]} · {pbDisplay}
                </p>
                <h1 className="font-display text-lg sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 truncate">
                  {char.name}
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 truncate">
                  Lvl {char.level} {char.ancestry} · {char.className}
                  {char.subclassName ? ` (${char.subclassName})` : ''}
                </p>
              </div>
            </div>

            {/* Short Rest / Long Rest Quick Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                title="Short Rest"
                aria-label="Short Rest"
                onClick={handleShortRest}
                className="min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-0 inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <Sun className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-amber-600 dark:text-amber-400" />
                <span className="hidden sm:inline">Short Rest</span>
              </button>
              <button
                type="button"
                title="Long Rest"
                aria-label="Long Rest"
                onClick={handleLongRest}
                className="min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-0 inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <Moon className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span className="hidden sm:inline">Long Rest</span>
              </button>
            </div>
          </div>

          {/* Iconic D&D Beyond Compact Vitals Strip (Zero orphan cells on mobile & desktop) */}
          <div className="grid grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-2.5">
            {/* Hit Points (Full row on mobile, 2 cols on desktop) */}
            <div className="col-span-4 lg:col-span-2 lg:order-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-2.5 sm:p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                  Hit Points
                </span>
                <div className="flex items-baseline gap-1 font-mono-tabular">
                  <span className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
                    {char.hp.current}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    / {char.hp.max}
                  </span>
                  {char.hp.temp > 0 && (
                    <span className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                      +{char.hp.temp}
                    </span>
                  )}
                </div>
              </div>

              <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden my-1.5 sm:my-2">
                <div
                  className={`h-full transition-all duration-200 ${
                    hpPct > 50
                      ? 'bg-emerald-600 dark:bg-emerald-500'
                      : hpPct > 25
                        ? 'bg-amber-500'
                        : 'bg-rose-600'
                  }`}
                  style={{ width: `${hpPct}%` }}
                />
              </div>

              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { label: '-5', delta: -5, aria: 'Damage 5 HP' },
                  { label: '-1', delta: -1, aria: 'Damage 1 HP' },
                  { label: '+1', delta: 1, aria: 'Heal 1 HP' },
                  { label: '+5', delta: 5, aria: 'Heal 5 HP' },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    aria-label={btn.aria}
                    onClick={() => adjustHp(btn.delta)}
                    className="min-h-[36px] sm:min-h-[34px] rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono-tabular font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Armor Class */}
            <div className="lg:order-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-2 sm:p-3 flex flex-col justify-between text-center sm:text-left">
              <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                AC
              </span>
              <div className="flex items-baseline justify-center sm:justify-start gap-1 mt-0.5 sm:mt-1">
                <span className="font-mono-tabular text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {ac.standard}
                </span>
                {char.system === 'pf1e' && (
                  <span className="hidden sm:inline font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                    T{ac.touch}/FF{ac.flatFooted}
                  </span>
                )}
              </div>
              {char.system === 'pf2e' ? (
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
                  className={`mt-0.5 text-center sm:text-left text-[10px] sm:text-[11px] font-semibold underline-offset-2 hover:underline truncate ${
                    char.armor.shieldRaised
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {char.armor.shieldRaised ? 'Shield +2' : 'Raise +2'}
                </button>
              ) : (
                <span className="text-[10px] sm:text-[11px] text-slate-400 capitalize mt-0.5 truncate">
                  {char.armor.category}
                </span>
              )}
            </div>

            {/* Initiative */}
            <button
              type="button"
              onClick={() =>
                rollD20Check('Initiative', getAbilityMod(char.abilities.dex))
              }
              className="lg:order-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-2 sm:p-3 text-center sm:text-left flex flex-col justify-between hover:border-rose-600 dark:hover:border-rose-500 transition-colors"
            >
              <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                Init
              </span>
              <span className="font-mono-tabular text-xl sm:text-2xl font-bold text-rose-700 dark:text-rose-400 mt-0.5 sm:mt-1">
                {formatSigned(getAbilityMod(char.abilities.dex))}
              </span>
              <span className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 truncate">
                Roll
              </span>
            </button>

            {/* Speed & Proficiency */}
            <div className="lg:order-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-2 sm:p-3 flex flex-col justify-between text-center sm:text-left">
              <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                Speed
              </span>
              <span className="font-mono-tabular text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5 sm:mt-1">
                {char.speed}ft
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                DC {spellStats.spellSaveDc}
              </span>
            </div>

            {/* Inspiration / Hero Points */}
            <button
              type="button"
              onClick={toggleHeroOrInspiration}
              className="lg:order-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-2 sm:p-3 text-center sm:text-left flex flex-col justify-between hover:border-amber-500 transition-colors"
            >
              <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                {char.system === 'pf2e' ? 'Hero Pts' : 'Insp'}
              </span>
              <span className="font-mono-tabular text-lg sm:text-2xl font-bold text-amber-700 dark:text-amber-400 mt-0.5 sm:mt-1">
                {char.system === 'pf2e'
                  ? `${char.heroPoints}/3`
                  : char.heroPoints > 0
                    ? 'On'
                    : 'Off'}
              </span>
              <span className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 truncate">
                Toggle
              </span>
            </button>
          </div>

          {/* Conditions & Roll Mode Bar */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5">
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
                    className={`min-h-[38px] sm:min-h-[30px] px-2.5 py-1 rounded-md text-xs font-medium transition-colors border whitespace-nowrap shrink-0 ${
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
                    className="w-16 min-h-[38px] sm:min-h-[32px] px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-sm text-slate-900 dark:text-slate-100"
                  />
                </label>
              ) : char.system === '5e-2014' || char.system === '5e-2024' ? (
                <div className="w-full sm:w-auto grid grid-cols-3 sm:flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                  {(['normal', 'adv', 'dis'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setAdvantageMode(mode)}
                      className={`min-h-[38px] sm:min-h-[30px] px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                        advantageMode === mode
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {mode === 'adv'
                        ? 'Advantage'
                        : mode === 'dis'
                          ? 'Disadv'
                          : 'Normal'}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* Main D&D Beyond Sliding Workspace + Companion Dice Rail */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Primary Sliding Deck (All 7 D&D Beyond Sections) */}
          <div className="xl:col-span-8 min-w-0">
            <CharacterSheetCarousel
              activeIndex={activePanelIndex}
              onChangeIndex={(nextIdx) => {
                setOpenAddDrawerOnMount(false);
                setActivePanelIndex(nextIdx);
              }}
              slides={slides}
            />
          </div>

          {/* Right Companion Rail: Live Dice Log & Quick Sheet Jump */}
          <aside className="xl:col-span-4 space-y-4">
            {/* Live Roll Log */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Dices className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                  Recent Dice &amp; Spell Rolls
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Synced to Room
                </span>
              </div>
              {recentRolls.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400 py-3">
                  Tap any Ability, Save, Skill, Attack, Initiative, or Cast &amp; Roll to log results here.
                </p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto">
                  {recentRolls.slice(0, 10).map((roll) => (
                    <div
                      key={roll.id}
                      className="py-2 flex items-center justify-between gap-3 text-sm"
                    >
                      <div className="min-w-0">
                        <div className="font-medium text-slate-900 dark:text-slate-100 truncate">
                          {roll.label}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {roll.actorName} ·{' '}
                          <span className="font-mono-tabular">{roll.formula}</span>
                          {roll.outcome ? ` · ${roll.outcome}` : ''}
                        </div>
                      </div>
                      <div className="font-mono-tabular text-lg font-bold text-rose-700 dark:text-rose-400 shrink-0">
                        {roll.total}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Desktop Sheet Quick-Jump Index */}
            <div className="hidden xl:block bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Sheet Sections
                </h3>
                <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                  {activePanelIndex + 1} / {CHARACTER_SHEET_PANELS.length}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-1">
                {CHARACTER_SHEET_PANELS.map((panel, idx) => {
                  const active = idx === activePanelIndex;
                  return (
                    <button
                      key={panel.id}
                      type="button"
                      onClick={() => {
                        setOpenAddDrawerOnMount(false);
                        setActivePanelIndex(idx);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center justify-between transition-colors ${
                        active
                          ? 'bg-rose-700 text-white'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{panel.label}</span>
                      <span
                        className={`font-mono-tabular text-[11px] ${
                          active ? 'text-rose-100' : 'text-slate-400'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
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

        {/* D&D Beyond-Style Level Up & Multiclass Flow */}
        <LevelUpWorkspace
          isOpen={showLevelUp}
          character={char}
          onClose={() => setShowLevelUp(false)}
          onConfirmLevelUp={(updated) => {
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
