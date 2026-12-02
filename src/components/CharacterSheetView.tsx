import React, { useEffect, useMemo, useState } from 'react';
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
  X,
  Zap,
} from 'lucide-react';
import { CharacterBuilderWorkspace } from './CharacterBuilderWorkspace';
import {
  CharacterSheetCarousel,
  type CharacterSheetSlide,
} from './CharacterSheetCarousel';
import { EquipmentManagerPanel } from './EquipmentManagerPanel';
import { LevelUpWorkspace } from './LevelUpWorkspace';
import {
  GildedCorners,
  MYTHOS_REALM_ART,
  RealmBannerBackdrop,
} from './OrnateFrameAccents';
import { PrintableCharacterSheetModal } from './PrintableCharacterSheetModal';
import {
  DND5E_2014_CONDITIONS_CATALOG,
  DND5E_2014_EXHAUSTION_TIERS,
  DND5E_2014_QUICK_CONDITION_NAMES,
} from '../data/dnd5eConditionsData';
import {
  DND5E_2024_CONDITIONS_CATALOG,
  DND5E_2024_EXHAUSTION_TIERS,
  DND5E_2024_QUICK_CONDITION_NAMES,
} from '../data/dnd55eConditionsData';
import {
  PF1E_CONDITIONS_CATALOG,
  PF1E_QUICK_CONDITION_NAMES,
} from '../data/pf1eConditionsData';
import {
  PF2E_CONDITIONS_CATALOG,
  PF2E_QUICK_CONDITION_NAMES,
  PF2E_VALUED_CONDITION_NAMES,
} from '../data/pf2eConditionsData';
import {
  computePassiveSenses,
  getPanelIndexById,
  type CharacterSheetPanelId,
} from '../engine/characterSheetPanels';
import { cryptoIdSuffix, rollCryptoD20 } from '../engine/diceRandom';
import { ensureCompleteEditionSkills } from '../engine/editionSkills';
import {
  ensureSheetInventory,
  syncCharacterSheetFromInventory,
} from '../engine/inventoryManager';
import {
  calculate5e2014CombatStats,
  calculate5e2024CombatStats,
  calculateArmorClass,
  calculateAutomatedSpellCast,
  calculateEffectiveSpeed,
  calculateInitiativeBonus,
  calculatePf1eCombatStats,
  calculatePf2eCombatStats,
  calculateSaveBonus,
  calculateSkillBonus,
  calculateSpellcastingStats,
  calculateWeaponAttack,
  evaluatePf2eDegreeOfSuccess,
  formatSigned,
  get5eProficiencyBonus,
  getAbilityMod,
  rollDamageFormula,
  rollWeaponDamage,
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
  WeaponEntry,
} from '../types/ttrpg';

interface CharacterSheetViewProps {
  characters: CharacterSheet[];
  activeCharacterId: string;
  createRequest?: { system: GameSystem; nonce: number } | null;
  onConsumeCreateRequest?: () => void;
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

const SYSTEM_CONDITIONS: Record<GameSystem, string[]> = {
  '5e-2014': DND5E_2014_QUICK_CONDITION_NAMES,
  '5e-2024': DND5E_2024_QUICK_CONDITION_NAMES,
  pf1e: PF1E_QUICK_CONDITION_NAMES,
  pf2e: PF2E_QUICK_CONDITION_NAMES,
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
  createRequest,
  onConsumeCreateRequest,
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
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [showAllDnd5eConditions, setShowAllDnd5eConditions] = useState(false);
  const [dnd5eConditionFilter, setDnd5eConditionFilter] = useState('');
  const [showAllDnd55eConditions, setShowAllDnd55eConditions] = useState(false);
  const [dnd55eConditionFilter, setDnd55eConditionFilter] = useState('');
  const [showAllPf1eConditions, setShowAllPf1eConditions] = useState(false);
  const [pf1eConditionFilter, setPf1eConditionFilter] = useState('');
  const [showAllPf2eConditions, setShowAllPf2eConditions] = useState(false);
  const [pf2eConditionFilter, setPf2eConditionFilter] = useState('');

  // Sync per-character local UI state when switching characters from the MythosForge sidebar dropdowns
  useEffect(() => {
    setPortraitFailed(false);
    setShowAllDnd5eConditions(false);
    setDnd5eConditionFilter('');
    setShowAllDnd55eConditions(false);
    setDnd55eConditionFilter('');
    setShowAllPf1eConditions(false);
    setPf1eConditionFilter('');
    setShowAllPf2eConditions(false);
    setPf2eConditionFilter('');
    setSelectedSpellId(char?.spells[0]?.id ?? '');
    setCastLevel(char?.spells[0]?.baseLevel ?? 1);
  }, [char?.id]);

  // Open Character Builder in Create mode when triggered from an Edition dropdown's "Create New Character"
  useEffect(() => {
    if (!createRequest) return;
    setBuilderMode('create');
    setBuilderInitialSystem(createRequest.system);
    setShowBuilder(true);
    onConsumeCreateRequest?.();
  }, [createRequest?.nonce]);

  function openEditCharacter() {
    setBuilderMode('edit');
    setBuilderInitialSystem(char?.system);
    setShowBuilder(true);
  }

  function slideToPanel(panelId: CharacterSheetPanelId) {
    setActivePanelIndex(getPanelIndexById(panelId));
  }

  const ac = useMemo(() => (char ? calculateArmorClass(char) : null), [char]);
  const spellStats = useMemo(
    () => (char ? calculateSpellcastingStats(char) : null),
    [char]
  );
  const sheetInventory = useMemo(
    () => (char ? ensureSheetInventory(char) : []),
    [char]
  );
  const completeSkills = useMemo(
    () => (char ? ensureCompleteEditionSkills(char) : []),
    [char]
  );
  const passiveSenses = useMemo(
    () =>
      char
        ? computePassiveSenses({ ...char, skills: completeSkills })
        : { perception: 10, insight: 10, investigation: 10 },
    [char, completeSkills]
  );
  const dnd5eStats = useMemo(
    () => (char && char.system === '5e-2014' ? calculate5e2014CombatStats(char) : null),
    [char]
  );
  const dnd55eStats = useMemo(
    () => (char && char.system === '5e-2024' ? calculate5e2024CombatStats(char) : null),
    [char]
  );
  const pf1eStats = useMemo(
    () => (char && char.system === 'pf1e' ? calculatePf1eCombatStats(char) : null),
    [char]
  );
  const pf2eStats = useMemo(
    () => (char && char.system === 'pf2e' ? calculatePf2eCombatStats(char) : null),
    [char]
  );
  const effectiveSpeed = useMemo(
    () => (char ? calculateEffectiveSpeed(char) : 30),
    [char]
  );
  const initiativeBonus = useMemo(
    () => (char ? calculateInitiativeBonus(char) : 0),
    [char]
  );

  const activeSpell: SpellEntry | undefined = char
    ? char.spells.find((s) => s.id === selectedSpellId) ?? char.spells[0]
    : undefined;

  const effectiveCastLevel = Math.max(
    activeSpell?.baseLevel ?? 0,
    castLevel
  );

  const spellCalc = useMemo(() => {
    if (!char || !activeSpell) return null;
    return calculateAutomatedSpellCast(char, activeSpell, effectiveCastLevel, {
      potencyBonus,
      targetSaveResistance: targetResistance,
    });
  }, [char, activeSpell, effectiveCastLevel, potencyBonus, targetResistance]);

  const maxSlotLevel = useMemo(() => {
    if (!char) return 1;
    const levels = char.spellSlots.map((s) => s.level);
    return Math.max(activeSpell?.baseLevel ?? 1, ...(levels.length ? levels : [1]));
  }, [char, activeSpell]);

  const filteredSkills = useMemo(() => {
    const q = skillFilter.trim().toLowerCase();
    if (!q) return completeSkills;
    return completeSkills.filter(
      (sk) =>
        sk.name.toLowerCase().includes(q) ||
        SYSTEM_ABILITY_LABELS[sk.ability].toLowerCase().includes(q)
    );
  }, [completeSkills, skillFilter]);

  const filteredDnd5eConditions = useMemo(() => {
    const q = dnd5eConditionFilter.trim().toLowerCase();
    if (!q) return DND5E_2014_CONDITIONS_CATALOG;
    return DND5E_2014_CONDITIONS_CATALOG.filter(
      (entry) =>
        entry.name.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.shortEffect.toLowerCase().includes(q)
    );
  }, [dnd5eConditionFilter]);

  const filteredDnd55eConditions = useMemo(() => {
    const q = dnd55eConditionFilter.trim().toLowerCase();
    if (!q) return DND5E_2024_CONDITIONS_CATALOG;
    return DND5E_2024_CONDITIONS_CATALOG.filter(
      (entry) =>
        entry.name.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.shortEffect.toLowerCase().includes(q)
    );
  }, [dnd55eConditionFilter]);

  const filteredPf1eConditions = useMemo(() => {
    const q = pf1eConditionFilter.trim().toLowerCase();
    if (!q) return PF1E_CONDITIONS_CATALOG;
    return PF1E_CONDITIONS_CATALOG.filter(
      (entry) =>
        entry.name.toLowerCase().includes(q) ||
        entry.shortEffect.toLowerCase().includes(q)
    );
  }, [pf1eConditionFilter]);

  const filteredPf2eConditions = useMemo(() => {
    const q = pf2eConditionFilter.trim().toLowerCase();
    if (!q) return PF2E_CONDITIONS_CATALOG;
    return PF2E_CONDITIONS_CATALOG.filter(
      (entry) =>
        entry.name.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.shortEffect.toLowerCase().includes(q)
    );
  }, [pf2eConditionFilter]);

  if (!char || !ac || !spellStats) {
    return (
      <div className="p-8 text-center text-slate-400">
        No characters found. Create a character to begin.
      </div>
    );
  }

  function rollD20Check(label: string, modifier: number, customFormula?: string) {
    const r1 = rollCryptoD20();
    const r2 = rollCryptoD20();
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
      id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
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

  function rollWeaponDamageEvent(weapon: WeaponEntry, isCritical: boolean) {
    const res = rollWeaponDamage(char, weapon, { isCritical });
    onRollEvent({
      id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
      timestamp: new Date().toTimeString().slice(0, 5),
      actorName: char.name,
      system: char.system,
      label: isCritical
        ? `${weapon.name} CRITICAL Damage`
        : `${weapon.name} Damage`,
      formula: res.formula,
      rolls: res.rolls,
      total: res.total,
      outcome: isCritical
        ? `${res.ruleSummary} · ${weapon.damageType}`
        : weapon.damageType,
    });
  }

  function rollWeaponAttackCheck(
    weapon: WeaponEntry,
    bonus: number,
    attackIdx: number
  ) {
    const calc = calculateWeaponAttack(char, weapon);
    const r1 = rollCryptoD20();
    const r2 = rollCryptoD20();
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

    const total = chosen + bonus;
    let isCrit = false;
    let outcome = '';

    if (char.system === 'pf2e') {
      const deg = evaluatePf2eDegreeOfSuccess(chosen, total, targetDc);
      isCrit = deg === 'Critical Success';
      outcome = isCrit
        ? `CRITICAL SUCCESS vs DC ${targetDc} (×2 Damage!)`
        : `${deg} vs DC ${targetDc}`;
    } else if (char.system === 'pf1e') {
      if (chosen >= calc.critMin) {
        isCrit = true;
        const confirmDie = rollCryptoD20();
        const confirmTotal = confirmDie + bonus;
        outcome =
          chosen === 20
            ? `CRITICAL HIT! (Nat 20 · ×${calc.critMultiplier} · Confirm ${confirmTotal} [d20=${confirmDie}])`
            : `CRITICAL THREAT! (d20=${chosen} · ${weapon.critRange ?? '20'}/×${calc.critMultiplier} · Confirm ${confirmTotal} [d20=${confirmDie}])`;
      } else if (chosen === 1) {
        outcome = 'Natural 1 (Auto-Miss)';
      }
    } else {
      // 5e-2014 & 5e-2024
      if (chosen >= calc.critMin) {
        isCrit = true;
        outcome = `CRITICAL HIT! (Natural ${chosen} · 2× Dice)${modeNote ? ` · ${modeNote}` : ''}`;
      } else if (chosen === 1) {
        outcome = `Natural 1 (Auto-Miss)${modeNote ? ` · ${modeNote}` : ''}`;
      } else if (modeNote) {
        outcome = modeNote;
      }
    }

    onRollEvent({
      id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
      timestamp: new Date().toTimeString().slice(0, 5),
      actorName: char.name,
      system: char.system,
      label: `${weapon.name}${attackIdx > 0 ? ` (Attack ${attackIdx + 1})` : ''}`,
      formula: `1d20${formatSigned(bonus)}`,
      rolls,
      total,
      outcome,
    });

    // Automatically roll edition-accurate Critical Damage on a Critical Hit!
    if (isCrit) {
      rollWeaponDamageEvent(weapon, true);
    }
  }

  function rollUnarmedDamageEvent(isCritical: boolean) {
    const baseDmg = Math.max(1, 1 + getAbilityMod(char.abilities.str));
    const res = rollDamageFormula(String(baseDmg), char.system, {
      isCritical,
      critMultiplier: 2,
      minimumOne: true,
    });
    onRollEvent({
      id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
      timestamp: new Date().toTimeString().slice(0, 5),
      actorName: char.name,
      system: char.system,
      label: isCritical ? 'Unarmed Strike CRITICAL Damage' : 'Unarmed Strike Damage',
      formula: res.formula,
      rolls: res.rolls,
      total: res.total,
      outcome: isCritical ? `${res.ruleSummary} · bludgeoning` : 'bludgeoning',
    });
  }

  function rollUnarmedAttackCheck() {
    const r1 = rollCryptoD20();
    const r2 = rollCryptoD20();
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

    const total = chosen + unarmedBonus;
    let isCrit = false;
    let outcome = '';
    if (char.system === 'pf2e') {
      const deg = evaluatePf2eDegreeOfSuccess(chosen, total, targetDc);
      isCrit = deg === 'Critical Success';
      outcome = isCrit
        ? `CRITICAL SUCCESS vs DC ${targetDc} (×2 Damage!)`
        : `${deg} vs DC ${targetDc}`;
    } else if (chosen === 20) {
      isCrit = true;
      outcome = `CRITICAL HIT! (Natural 20)${modeNote ? ` · ${modeNote}` : ''}`;
    } else if (chosen === 1) {
      outcome = `Natural 1${modeNote ? ` · ${modeNote}` : ''}`;
    } else if (modeNote) {
      outcome = modeNote;
    }

    onRollEvent({
      id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
      timestamp: new Date().toTimeString().slice(0, 5),
      actorName: char.name,
      system: char.system,
      label: 'Unarmed Strike',
      formula: `1d20${formatSigned(unarmedBonus)}`,
      rolls,
      total,
      outcome,
    });

    if (isCrit) {
      rollUnarmedDamageEvent(true);
    }
  }

  function handleCastSpell(isCritical = false) {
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
      const result = rollDamageFormula(spellCalc.scaledDiceFormula, char.system, {
        isCritical,
        critMultiplier: 2,
      });
      let finalTotal = result.total;
      if (targetResistance === 'resistant') finalTotal = Math.floor(finalTotal / 2);
      if (targetResistance === 'vulnerable') finalTotal *= 2;

      onRollEvent({
        id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
        timestamp: new Date().toTimeString().slice(0, 5),
        actorName: char.name,
        system: char.system,
        label: `${isCritical ? 'CRITICAL ' : ''}Cast ${activeSpell.name} (${char.system === 'pf2e' ? 'Rank' : 'Lvl'} ${effectiveCastLevel})`,
        formula: result.formula,
        rolls: result.rolls,
        total: finalTotal,
        outcome: `${isCritical ? `${result.ruleSummary} · ` : ''}${activeSpell.saveType ? `${activeSpell.saveType} DC ${spellCalc.effectiveDc}` : 'Auto-Effect'} · ${activeSpell.damageType ?? 'utility'}`,
      });
    } else {
      onRollEvent({
        id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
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

  function handleRollSpellAttack() {
    if (!activeSpell || !spellCalc) return;
    const r1 = rollCryptoD20();
    const r2 = rollCryptoD20();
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

    const total = chosen + spellCalc.spellAttackBonus;
    let isCrit = false;
    let outcome = '';
    if (char.system === 'pf2e') {
      const deg = evaluatePf2eDegreeOfSuccess(chosen, total, targetDc);
      isCrit = deg === 'Critical Success';
      outcome = isCrit
        ? `CRITICAL SUCCESS vs DC ${targetDc} (×2 Damage!)`
        : `${deg} vs DC ${targetDc}`;
    } else if (chosen === 20) {
      isCrit = true;
      outcome = `CRITICAL HIT! (Natural 20)${modeNote ? ` · ${modeNote}` : ''}`;
    } else if (chosen === 1) {
      outcome = `Natural 1${modeNote ? ` · ${modeNote}` : ''}`;
    } else if (modeNote) {
      outcome = modeNote;
    }

    onRollEvent({
      id: `roll-${Date.now()}-${cryptoIdSuffix(6)}`,
      timestamp: new Date().toTimeString().slice(0, 5),
      actorName: char.name,
      system: char.system,
      label: `${activeSpell.name} Spell Attack`,
      formula: `1d20${formatSigned(spellCalc.spellAttackBonus)}`,
      rolls,
      total,
      outcome,
    });

    if (
      isCrit &&
      spellCalc.scaledDiceFormula &&
      spellCalc.scaledDiceFormula !== 'Effect Only'
    ) {
      handleCastSpell(true);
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

  function cycleFocusPoints() {
    const maxPts = Math.max(1, char.focusPoints?.max ?? 1);
    const currPts = char.focusPoints?.current ?? maxPts;
    const nextPts = currPts > 0 ? currPts - 1 : maxPts;
    onUpdateCharacter({
      ...char,
      focusPoints: { current: nextPts, max: maxPts },
    });
  }

  function toggleCondition(name: string) {
    const exists = char.conditions.find((c) => c.name === name);
    const isStackable =
      name === 'Exhaustion' ||
      (char.system === 'pf2e' && PF2E_VALUED_CONDITION_NAMES.has(name));
    const maxStack =
      name === 'Exhaustion' &&
      (char.system === '5e-2014' || char.system === '5e-2024')
        ? 6
        : 3;
    if (exists) {
      if (isStackable && (exists.value ?? 1) < maxStack) {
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

  function adjustConditionValue(name: string, delta: number) {
    const exists = char.conditions.find((c) => c.name === name);
    const current = exists?.value ?? 0;
    const maxCap =
      name === 'Exhaustion' &&
      (char.system === '5e-2014' || char.system === '5e-2024')
        ? 6
        : 20;
    const next = Math.max(0, Math.min(maxCap, current + delta));
    if (next === 0) {
      onUpdateCharacter({
        ...char,
        conditions: char.conditions.filter((c) => c.name !== name),
      });
    } else if (exists) {
      onUpdateCharacter({
        ...char,
        conditions: char.conditions.map((c) =>
          c.name === name ? { ...c, value: next } : c
        ),
      });
    } else {
      onUpdateCharacter({
        ...char,
        conditions: [...char.conditions, { name, value: next }],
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
    const updatedSkills = completeSkills.map((sk) => {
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

  const actionRef = ACTION_ECONOMY_REFERENCE[char.system];

  // Build all 7 D&D Beyond sliding panels
  const slides: CharacterSheetSlide[] = [
    // 1. ABILITIES & SAVES
    {
      id: 'abilities',
      content: (
        <div className="space-y-4">
          {/* 6-Card D&D Beyond Ability Scores Grid */}
          <div className="bg-[#242129] border border-[#363140] rounded-xl overflow-hidden">
            <div className="bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base sm:text-lg font-semibold text-slate-100">
                  Ability Scores
                </h2>
                <p className="text-xs text-slate-400">
                  Tap any modifier to roll an Ability Check
                </p>
              </div>
              <div className="flex items-center gap-2">
                {editingStats && (
                  <label className="flex items-center gap-1.5 text-xs text-slate-300">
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
                      className="w-14 min-h-[34px] px-2 py-1 rounded-md border border-[#363140] bg-[#242129] font-mono-tabular text-center text-slate-100"
                    />
                  </label>
                )}
                <button
                  type="button"
                  onClick={() => setEditingStats((v) => !v)}
                  className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                    editingStats
                      ? 'bg-[#D99A32] text-[#111014] border-[#E8B95C]'
                      : 'border-[#363140] bg-[#2F2A37] text-slate-100 hover:bg-[#363140]'
                  }`}
                >
                  {editingStats ? 'Done Editing' : 'Edit Scores'}
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
              {ABILITY_KEYS.map((key) => {
                const score = char.abilities[key];
                const mod = getAbilityMod(score);
                return (
                  <div
                    key={key}
                    className="rounded-xl border border-[#363140] bg-[#1A1820] p-3 flex flex-col items-center text-center"
                  >
                    <span className="text-[11px] font-semibold tracking-wider text-slate-400">
                      {SYSTEM_ABILITY_LABELS[key]}
                    </span>
                    <span className="text-[10px] text-slate-400 hidden sm:block">
                      {ABILITY_FULL_NAMES[key]}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        rollD20Check(`${ABILITY_FULL_NAMES[key]} Check`, mod)
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-lg bg-[#242129] border border-[#363140] font-mono-tabular text-2xl font-bold text-slate-100 hover:border-[#D99A32] hover:text-[#E8B95C] transition-colors cursor-pointer"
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
                        className="mt-2 w-16 min-h-[34px] text-center text-xs font-mono-tabular px-1.5 py-1 rounded-md border border-[#363140] bg-[#242129] text-slate-100"
                      />
                    ) : (
                      <div className="mt-1.5 text-xs font-mono-tabular font-semibold text-slate-300">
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
            <div className="bg-[#242129] border border-[#363140] rounded-xl overflow-hidden">
              <div className="bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold text-slate-100">
                  Saving Throws
                </h3>
                <span className="text-xs text-slate-400">
                  Tap bonus to roll
                </span>
              </div>
              <div className="px-4 sm:px-5 py-2 divide-y divide-[#363140]">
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
                          className={`w-6 h-6 rounded-md flex items-center justify-center font-mono-tabular text-[11px] font-bold shrink-0 ${
                            proficient
                              ? 'bg-[#D99A32] text-[#111014]'
                              : 'bg-[#2F2A37] text-slate-400'
                          }`}
                        >
                          {RANK_LABELS[save.rank]}
                        </span>
                        <span className="text-sm font-medium text-slate-200 truncate">
                          {save.name}
                        </span>
                        <span className="text-[11px] font-mono-tabular text-slate-400 shrink-0">
                          {SYSTEM_ABILITY_LABELS[save.ability]}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => rollD20Check(`${save.name} Save`, bonus)}
                        className="min-h-[40px] min-w-[56px] px-3 py-1 rounded-lg font-mono-tabular text-sm font-semibold bg-[#2F2A37] text-slate-100 hover:bg-[#D99A32] hover:text-[#111014] transition-colors shrink-0 cursor-pointer"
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
              <div className="bg-[#242129] border border-[#363140] rounded-xl overflow-hidden">
                <div className="bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3">
                  <h3 className="font-display text-sm font-semibold text-slate-100 flex items-center gap-2">
                    <Eye className="w-4 h-4 text-[#D99A32]" />
                    Senses &amp; Passive Scores
                  </h3>
                </div>
                <div className="px-4 sm:px-5 py-2 divide-y divide-[#363140] text-sm">
                  <div className="py-2 flex items-center justify-between">
                    <span className="text-slate-300">
                      Passive Perception (WIS)
                    </span>
                    <span className="font-mono-tabular font-semibold text-slate-100">
                      {passiveSenses.perception}
                    </span>
                  </div>
                  <div className="py-2 flex items-center justify-between">
                    <span className="text-slate-300">
                      Passive Investigation (INT)
                    </span>
                    <span className="font-mono-tabular font-semibold text-slate-100">
                      {passiveSenses.investigation}
                    </span>
                  </div>
                  <div className="py-2 flex items-center justify-between">
                    <span className="text-slate-300">
                      Passive Insight (WIS)
                    </span>
                    <span className="font-mono-tabular font-semibold text-slate-100">
                      {passiveSenses.insight}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-[#242129] border border-[#363140] rounded-xl overflow-hidden">
                <div className="bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3">
                  <h3 className="font-display text-sm font-semibold text-slate-100 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-[#D99A32]" />
                    Defenses &amp; Proficiencies
                  </h3>
                </div>
                <div className="p-4 sm:p-5 text-xs text-slate-300 space-y-1.5">
                  <div>
                    <span className="text-slate-400">Armor: </span>
                    <span className="font-medium capitalize text-slate-100">
                      {char.armor.category} ({char.armor.armorProficiency})
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Active Conditions: </span>
                    <span className="font-medium text-slate-100">
                      {char.conditions.length > 0
                        ? char.conditions
                            .map((c) => (c.value && c.value > 1 ? `${c.name} ${c.value}` : c.name))
                            .join(' · ')
                        : 'None'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Languages: </span>
                    <span className="font-medium text-slate-100">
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
      countLabel: String(completeSkills.length),
      content: (
        <div
          className="bg-[#242129] border border-[#363140] rounded-xl overflow-hidden"
          data-testid="sheet-skills-panel"
        >
          <div className="bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base sm:text-lg font-semibold text-slate-100">
                Skills ({completeSkills.length})
              </h2>
              <p className="text-xs text-slate-400">
                Tap rank to cycle proficiency · Tap modifier to roll
                {char.system === 'pf1e' ? ' · * Class Skill (+3 when trained)' : ''}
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
                className="w-full min-h-[44px] sm:min-h-[38px] pl-9 pr-3 py-1.5 rounded-lg border border-[#363140] bg-[#242129] text-sm text-slate-100 placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="p-4 sm:p-5 space-y-4">
          {/* Compact Passive Bar */}
          <div className="grid grid-cols-3 gap-2 rounded-lg bg-[#1A1820] border border-[#363140] p-2.5 text-center">
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Passive Perception
              </div>
              <div className="font-mono-tabular text-base font-bold text-slate-900 dark:text-slate-100">
                {passiveSenses.perception}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Passive Investigation
              </div>
              <div className="font-mono-tabular text-base font-bold text-slate-900 dark:text-slate-100">
                {passiveSenses.investigation}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Passive Insight
              </div>
              <div className="font-mono-tabular text-base font-bold text-slate-900 dark:text-slate-100">
                {passiveSenses.insight}
              </div>
            </div>
          </div>

          {/* Skills Matrix */}
          <div
            data-testid="skills-matrix"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 divide-y md:divide-y-0 divide-slate-100 dark:divide-slate-800"
          >
            {filteredSkills.map((skill) => {
              const bonus = calculateSkillBonus(char, skill);
              const isProficient =
                char.system === 'pf1e'
                  ? (skill.pf1Ranks ?? 0) > 0
                  : skill.rank !== 'untrained';
              return (
                <div
                  key={skill.id}
                  data-testid={`skill-row-${skill.id}`}
                  className="py-2 md:border-b md:border-slate-100 md:dark:border-slate-800 flex items-center justify-between gap-2 min-w-0"
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <button
                      type="button"
                      aria-label={`Cycle proficiency for ${skill.name}`}
                      onClick={() => toggleSkillRank(skill.id)}
                      className={`min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] rounded-md border font-mono-tabular text-xs font-semibold transition-colors shrink-0 cursor-pointer ${
                        isProficient
                          ? 'bg-rose-700 text-white border-rose-700 hover:bg-rose-800 dark:bg-rose-600 dark:border-rose-600'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {char.system === 'pf1e'
                        ? `R${skill.pf1Ranks ?? 0}`
                        : RANK_LABELS[skill.rank]}
                    </button>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                        {skill.name}
                        {char.system === 'pf1e' && skill.isClassSkill && (
                          <span
                            className="text-rose-600 dark:text-rose-400 font-bold ml-0.5"
                            title="Class Skill (+3 when trained)"
                          >
                            *
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] font-mono-tabular text-slate-400">
                        {SYSTEM_ABILITY_LABELS[skill.ability]}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => rollD20Check(skill.name, bonus)}
                    className="min-h-[44px] sm:min-h-[36px] min-w-[58px] px-3 py-1 rounded-lg font-mono-tabular text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-rose-700 hover:text-white dark:hover:bg-rose-700 transition-colors shrink-0 cursor-pointer"
                  >
                    {formatSigned(bonus)}
                  </button>
                </div>
              );
            })}
          </div>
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
          <div className="bg-[#242129] border border-[#363140] rounded-xl overflow-hidden">
            <div className="bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base sm:text-lg font-semibold text-slate-100">
                  Weapons &amp; Strikes
                </h2>
                <span className="text-xs text-slate-400">
                  {char.system === 'pf2e'
                    ? '3-Action Economy · MAP Included'
                    : char.system === 'pf1e'
                      ? 'Full-Attack BAB Iteratives · Natural Crit Confirm'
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
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E8B95C] text-[#111014] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Manage / Add Items
              </button>
            </div>

            <div className="p-4 sm:p-5 divide-y divide-[#363140]">
              {char.weapons.map((weapon) => {
                const calc = calculateWeaponAttack(char, weapon);
                return (
                  <div
                    key={weapon.id}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-slate-100">
                        {weapon.name}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                        <span className="font-mono-tabular text-slate-200">
                          {calc.damageFormula}
                        </span>
                        <span>·</span>
                        <span className="font-mono-tabular text-[#E8B95C]">
                          Crit: {calc.critFormulaPreview}
                        </span>
                        <span>· {calc.masteryOrTrait}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {calc.iterativeBonuses.map((bonus, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            rollWeaponAttackCheck(weapon, bonus, idx)
                          }
                          className="min-h-[42px] sm:min-h-[38px] px-3 py-1.5 rounded-lg bg-[#D99A32] text-[#111014] hover:bg-[#E5AE4E] text-sm font-mono-tabular font-semibold transition-colors whitespace-nowrap cursor-pointer"
                        >
                          {idx === 0 ? 'Hit ' : `#${idx + 1} `}
                          {formatSigned(bonus)}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => rollWeaponDamageEvent(weapon, false)}
                        className="min-h-[42px] sm:min-h-[38px] px-3 py-1.5 rounded-lg border border-[#363140] bg-[#2F2A37] text-sm font-mono-tabular text-slate-100 hover:bg-[#363140] whitespace-nowrap cursor-pointer"
                      >
                        Roll Dmg
                      </button>
                      <span
                        data-testid="crit-multiplier-label"
                        title={`Critical on ${weapon.critRange ?? (calc.critMin < 20 ? `${calc.critMin}-20` : '20')} · ${calc.critFormulaPreview} (triggers naturally on attack rolls)`}
                        className="min-h-[42px] sm:min-h-[38px] inline-flex items-center px-3 py-1.5 rounded-lg border border-[#D99A32]/50 bg-[#1A1820] text-sm font-mono-tabular font-semibold text-[#E8B95C] whitespace-nowrap select-none"
                      >
                        Crit ×{calc.critMultiplier}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Standard Unarmed Strike Row */}
              <div className="py-3.5 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-semibold text-slate-100">
                    Unarmed Strike
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    <span className="font-mono-tabular text-slate-200">
                      {Math.max(1, 1 + getAbilityMod(char.abilities.str))} bludgeoning
                    </span>{' '}
                    ·{' '}
                    <span className="font-mono-tabular text-[#E8B95C]">
                      Crit: {Math.max(1, 1 + getAbilityMod(char.abilities.str)) * 2}
                    </span>{' '}
                    · Melee 5 ft
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={rollUnarmedAttackCheck}
                    className="min-h-[42px] sm:min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#D99A32] text-[#111014] hover:bg-[#E5AE4E] text-sm font-mono-tabular font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Hit {formatSigned(unarmedBonus)}
                  </button>
                  <button
                    type="button"
                    onClick={() => rollUnarmedDamageEvent(false)}
                    className="min-h-[42px] sm:min-h-[38px] px-3 py-1.5 rounded-lg border border-[#363140] bg-[#2F2A37] text-sm font-mono-tabular text-slate-100 hover:bg-[#363140] whitespace-nowrap cursor-pointer"
                  >
                    Roll Dmg
                  </button>
                  <span
                    data-testid="crit-multiplier-label"
                    title="Triggers naturally on Natural 20 or Critical Success"
                    className="min-h-[42px] sm:min-h-[38px] inline-flex items-center px-3 py-1.5 rounded-lg border border-[#D99A32]/50 bg-[#1A1820] text-sm font-mono-tabular font-semibold text-[#E8B95C] whitespace-nowrap select-none"
                  >
                    Crit ×2
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Edition Action Economy Guide */}
          <div className="bg-[#242129] border border-[#363140] rounded-xl overflow-hidden">
            <div className="bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3">
              <h3 className="font-display text-sm font-semibold text-slate-100 flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#D99A32]" />
                {actionRef.title}
              </h3>
            </div>
            <div className="px-4 sm:px-5 py-2 divide-y divide-[#363140]">
              {actionRef.items.map((item) => (
                <div key={item.name} className="py-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-slate-100">
                      {item.name}
                    </span>
                    <span className="text-xs font-mono-tabular font-semibold text-[#E8B95C] shrink-0">
                      {item.cost}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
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
        <div className="bg-[#242129] border border-[#363140] rounded-xl overflow-hidden">
          <div className="bg-[#1A1820] border-b border-[#6A32A8]/40 px-4 sm:px-5 py-3 flex items-center justify-between gap-2">
            <h2 className="font-display text-base sm:text-lg font-semibold text-[#F1E8D8] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#B587EC]" />
              Spellcasting &amp; Grimoire
            </h2>
            <span className="text-xs font-medium text-[#CEAEF5]">
              {SYSTEM_ABILITY_LABELS[char.castingAbility]} Caster
            </span>
          </div>
          <div className="p-4 sm:p-5 space-y-5">
          {/* D&D Beyond Spellcasting Stats Header */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-[#363140] bg-[#1A1820] p-3 text-center">
              <div className="text-[11px] font-medium text-[#A99E8D]">
                Modifier ({SYSTEM_ABILITY_LABELS[char.castingAbility]})
              </div>
              <div className="font-mono-tabular text-xl font-bold text-[#F1E8D8] mt-0.5">
                {formatSigned(getAbilityMod(char.abilities[char.castingAbility]))}
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                rollD20Check('Spell Attack', spellStats.spellAttackBonus)
              }
              className="rounded-xl border border-[#6A32A8]/45 bg-[#1D1030]/60 p-3 text-center hover:border-[#8D54CF] hover:bg-[#2E194D]/70 transition-colors cursor-pointer"
            >
              <div className="text-[11px] font-medium text-[#CEAEF5]">
                Spell Attack
              </div>
              <div className="font-mono-tabular text-xl font-bold text-[#E8B95C] mt-0.5">
                {formatSigned(spellStats.spellAttackBonus)}
              </div>
            </button>
            <div className="rounded-xl border border-[#363140] bg-[#1A1820] p-3 text-center">
              <div className="text-[11px] font-medium text-[#A99E8D]">
                Save DC
              </div>
              <div className="font-mono-tabular text-xl font-bold text-[#CEAEF5] mt-0.5">
                {spellStats.spellSaveDc}
              </div>
            </div>
          </div>

          {/* Spell Slots Tracker */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <h2 className="font-display text-base sm:text-lg font-semibold text-[#F1E8D8]">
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
                className="min-h-[36px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-[#D4C8B4] hover:text-[#CEAEF5] hover:bg-[#2E194D]/60 whitespace-nowrap"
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
                    className="border border-[#363140] rounded-lg px-3 py-2 bg-[#1A1820]"
                  >
                    <div className="text-xs text-[#A99E8D] mb-1.5">
                      {char.system === 'pf2e' ? 'Rank' : 'Level'} {slot.level} (
                      <span className="font-mono-tabular text-[#CEAEF5]">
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
                            className={`w-8 h-8 rounded-md border transition-all cursor-pointer ${
                              isUsed
                                ? 'bg-[#111014] border-[#363140]'
                                : 'bg-[#6A32A8] border-[#8D54CF] shadow-[0_0_8px_rgba(106,50,168,0.45)]'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#A99E8D]">
                No leveled spell slots tracked for this character.
              </p>
            )}
          </div>

          {/* Prepared / Known Spell List (tap any spell to load into calculator) */}
          {char.spells.length > 0 && (
            <div className="pt-4 border-t border-[#363140] space-y-2">
              <h3 className="text-sm font-semibold text-[#F1E8D8]">
                Prepared &amp; Known Spells
              </h3>
              <div className="divide-y divide-[#363140] rounded-lg border border-[#363140] overflow-hidden">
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
                          ? 'bg-[#2E194D]/75 border-l-2 border-l-[#8D54CF]'
                          : 'bg-[#1A1820] hover:bg-[#2F2A37]/70'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#F1E8D8] truncate">
                          {sp.name}
                        </div>
                        <div className="text-xs text-[#A99E8D] truncate mt-0.5">
                          {sp.baseLevel === 0
                            ? 'Cantrip'
                            : `${char.system === 'pf2e' ? 'Rank' : 'Level'} ${sp.baseLevel}`}{' '}
                          · {sp.school} · {sp.castingTime} · {sp.range}
                          {sp.concentration ? ' · Concentration' : ''}
                        </div>
                      </div>
                      <span className="text-xs font-mono-tabular font-semibold text-[#CEAEF5] shrink-0">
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
          <div className="pt-4 border-t border-[#363140] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#F1E8D8] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#B587EC]" />
                Automated Spellcasting Calculator
              </h3>
              <span className="text-xs text-[#A99E8D]">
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
                            ? 'bg-[#6A32A8] text-[#F1E8D8] border-[#8D54CF]'
                            : 'border-[#363140] text-[#D4C8B4] hover:border-[#6A32A8]'
                        }`}
                      >
                        +{p}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs text-[#A99E8D]">
                    {spellCalc.notes}
                  </span>
                </div>

                {/* Computed Output Matrix */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-lg bg-[#1A1820] border border-[#6A32A8]/35">
                  <div>
                    <div className="text-xs text-[#A99E8D]">
                      {activeSpell.saveType === 'Attack'
                        ? 'Spell Attack'
                        : 'Effective Save DC'}
                    </div>
                    <div className="font-mono-tabular text-xl font-semibold text-[#F1E8D8] mt-0.5">
                      {activeSpell.saveType === 'Attack'
                        ? formatSigned(spellCalc.spellAttackBonus)
                        : `DC ${spellCalc.effectiveDc}`}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#A99E8D]">
                      Scaled Dice
                    </div>
                    <div className="font-mono-tabular text-xl font-semibold text-[#CEAEF5] mt-0.5">
                      {spellCalc.scaledDiceFormula}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#A99E8D]">
                      Expected Avg
                    </div>
                    <div className="font-mono-tabular text-xl font-semibold text-[#F1E8D8] mt-0.5">
                      {spellCalc.avgTotal || '—'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#A99E8D]">
                      Range / Min–Max
                    </div>
                    <div className="font-mono-tabular text-sm font-medium text-[#D4C8B4] mt-1.5">
                      {spellCalc.maxTotal > 0
                        ? `${spellCalc.minTotal}–${spellCalc.maxTotal} · ${activeSpell.range}`
                        : activeSpell.range}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-[#D4C8B4] max-w-xl">
                    {activeSpell.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {activeSpell.saveType === 'Attack' && (
                      <button
                        type="button"
                        onClick={handleRollSpellAttack}
                        className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1A1820] border border-[#6A32A8]/60 text-[#CEAEF5] hover:bg-[#2E194D] text-sm font-mono-tabular font-medium transition-colors whitespace-nowrap"
                      >
                        Hit {formatSigned(spellCalc.spellAttackBonus)}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleCastSpell(false)}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#6A32A8] hover:bg-[#7D42BF] text-[#F1E8D8] font-medium text-sm shadow-[0_0_14px_rgba(106,50,168,0.4)] transition-all whitespace-nowrap cursor-pointer"
                    >
                      <Flame className="w-4 h-4 text-[#E8B95C]" />
                      Cast &amp; Roll
                    </button>
                    {spellCalc.scaledDiceFormula &&
                      spellCalc.scaledDiceFormula !== 'Effect Only' && (
                        <span
                          data-testid="crit-multiplier-label"
                          title="Triggers naturally on Spell Attack Natural 20 or Critical Success"
                          className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E85B24]/60 bg-[#361509] text-[#FA9466] font-mono-tabular font-semibold text-sm whitespace-nowrap select-none"
                        >
                          Crit ×2
                        </span>
                      )}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No spells prepared. Add spells from the Rules Compendium or Character Editor.
              </p>
            )}
          </div>
          </div>
        </div>
      ),
    },

    // 5. INVENTORY
    {
      id: 'inventory',
      countLabel: String(sheetInventory.length),
      content: (
        <div className="bg-[#242129] border border-[#363140] rounded-xl overflow-hidden">
          <div className="bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base sm:text-lg font-semibold text-slate-100 flex items-center gap-2">
              <Backpack className="w-5 h-5 text-[#D99A32]" />
              Equipment &amp; Inventory
            </h2>
            <span className="text-xs text-slate-400">
              Equipping armor, shields, or weapons updates AC &amp; Actions live
            </span>
          </div>

          <div className="p-4 sm:p-5">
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
        </div>
      ),
    },

    // 6. FEATURES & TRAITS
    {
      id: 'features',
      countLabel: String(char.features.length + (char.feats?.length ?? 0)),
      content: (
        <div className="bg-[#242129] border border-[#363140] rounded-xl overflow-hidden">
          <div className="bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base sm:text-lg font-semibold text-slate-100">
                Features &amp; Traits
              </h2>
              <p className="text-xs text-slate-400">
                {char.ancestry} · {char.className}
                {char.system !== 'pf1e' &&
                char.subclassName &&
                !char.className.includes(char.subclassName)
                  ? ` (${char.subclassName})`
                  : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={openEditCharacter}
              className="min-h-[36px] px-3 py-1 rounded-lg border border-[#363140] bg-[#2F2A37] text-xs font-medium text-slate-100 hover:bg-[#363140] whitespace-nowrap cursor-pointer"
            >
              Edit Features
            </button>
          </div>

          <div className="p-4 sm:p-5 space-y-4">
          {char.feats && char.feats.length > 0 && (
            <div className="rounded-lg border border-[#363140] bg-[#1A1820] p-3.5 text-xs">
              <div className="font-semibold text-[#E8B95C] mb-1">
                Feats
              </div>
              <div className="text-slate-200">
                {char.feats.join(' · ')}
              </div>
            </div>
          )}

          {char.languages && char.languages.length > 0 && (
            <div className="rounded-lg border border-[#363140] bg-[#1A1820] p-3.5 text-xs">
              <div className="font-semibold text-[#E8B95C] mb-1">
                Languages
              </div>
              <div className="text-slate-200">
                {char.languages.join(', ')}
              </div>
            </div>
          )}

          <div className="divide-y divide-[#363140]">
            {char.features.length > 0 ? (
              char.features.map((feat, i) => (
                <div key={i} className="py-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-slate-100">
                      {feat.name}
                    </span>
                    <span className="text-xs text-[#E8B95C] shrink-0">
                      {feat.source}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 mt-1">
                    {feat.summary}
                  </p>
                </div>
              ))
            ) : (
              <p className="py-4 text-sm text-slate-400">
                No class or ancestry features recorded yet.
              </p>
            )}
          </div>
          </div>
        </div>
      ),
    },

    // 7. DESCRIPTION & NOTES
    {
      id: 'description',
      content: (
        <div className="bg-[#242129] border border-[#363140] rounded-xl overflow-hidden">
          <div className="bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base sm:text-lg font-semibold text-slate-100 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#D99A32]" />
                Description &amp; Notes
              </h2>
              <p className="text-xs text-slate-400">
                Background, biography, appearance, and campaign journal
              </p>
            </div>
            <button
              type="button"
              onClick={openEditCharacter}
              className="min-h-[36px] px-3 py-1 rounded-lg border border-[#363140] bg-[#2F2A37] text-xs font-medium text-slate-100 hover:bg-[#363140] whitespace-nowrap cursor-pointer"
            >
              Edit Biography
            </button>
          </div>

          <div className="p-4 sm:p-5 space-y-5">
          {/* Character Characteristics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-lg border border-[#363140] bg-[#1A1820] p-3.5 text-xs">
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
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className={showPrintSheet ? 'no-print space-y-5' : 'space-y-5'}>
        {/* Active Character Sheet Action Bar (Character & Edition selection lives exclusively in the MythosForge sidebar dropdowns) */}
        <section className="bg-[#1A1820] border border-[#363140] rounded-xl px-3.5 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="text-xs text-[#D4C8B4]">
            Select editions or switch characters from the{' '}
            <span className="font-semibold text-[#E8B95C]">
              MythosForge
            </span>{' '}
            menu
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto shrink-0">
            <button
              type="button"
              onClick={openEditCharacter}
              className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#B587EC]/60 bg-[#242129] text-[#B587EC] hover:bg-[#2F2A37] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Edit3 className="w-4 h-4 shrink-0" />
              Edit Character
            </button>
            <button
              type="button"
              onClick={() => setShowLevelUp(true)}
              className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#D99A32] text-[#111014] hover:bg-[#E8B95C] transition-colors whitespace-nowrap cursor-pointer"
            >
              <ArrowUpCircle className="w-4 h-4 shrink-0" />
              Level Up
            </button>
            <button
              type="button"
              onClick={() => setShowPrintSheet(true)}
              className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#363140] bg-[#242129] text-slate-100 hover:bg-[#2F2A37] whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-4 h-4 shrink-0" />
              Print Sheet
            </button>
            <button
              type="button"
              onClick={() => onSpawnToMap(char)}
              className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#363140] bg-[#242129] text-slate-200 hover:bg-[#2F2A37] whitespace-nowrap cursor-pointer"
            >
              <Swords className="w-4 h-4 shrink-0" />
              Send to Map
            </button>
          </div>
        </section>

        {/* Persistent Character Banner & Combat Vitals */}
        <section className="mf-card rounded-xl overflow-hidden">
          {/* Illustrated Character Identity & Rest Header */}
          <div className="relative border-b border-[#D99A32]/30 px-3.5 sm:px-5 py-3.5 flex items-center justify-between gap-2.5 sm:gap-3 overflow-hidden">
            <RealmBannerBackdrop
              imageSrc={MYTHOS_REALM_ART.characterHall}
              tone="gold"
              variant="header"
              objectPosition="object-right"
            />
            <GildedCorners tone="gold" size="sm" />
            <div className="relative z-10 flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-[#E8B95C]/70 bg-[#1B1723] shadow-[0_0_18px_rgba(217,154,50,0.3)] shrink-0 flex items-center justify-center">
                {char.portraitUrl && !portraitFailed ? (
                  <img
                    src={char.portraitUrl}
                    alt={`${char.name} character portrait`}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="font-display text-base sm:text-xl font-semibold text-[#E8B95C]">
                    {char.name.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-semibold text-[#F2CA74] truncate drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                  {SYSTEM_LABELS[char.system]} · {pbDisplay}
                </p>
                <h1 className="font-display text-lg sm:text-2xl font-bold tracking-tight mf-title-gold truncate">
                  {char.name}
                </h1>
                <p className="text-xs sm:text-sm text-[#E5DAC6] truncate drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                  Lvl {char.level} {char.ancestry} · {char.className}
                  {char.system !== 'pf1e' &&
                  char.subclassName &&
                  !char.className.includes(char.subclassName)
                    ? ` (${char.subclassName})`
                    : ''}
                </p>
              </div>
            </div>

            {/* Short Rest / Long Rest Quick Controls */}
            <div className="relative z-10 flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                title="Short Rest"
                aria-label="Short Rest"
                onClick={handleShortRest}
                className="min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-0 inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg border border-[#363140] bg-[#242129] text-xs font-medium text-slate-100 hover:bg-[#2F2A37] whitespace-nowrap cursor-pointer"
              >
                <Sun className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#E8B95C]" />
                <span className="hidden sm:inline">Short Rest</span>
              </button>
              <button
                type="button"
                title="Long Rest"
                aria-label="Long Rest"
                onClick={handleLongRest}
                className="min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-0 inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg border border-[#363140] bg-[#242129] text-xs font-medium text-slate-100 hover:bg-[#2F2A37] whitespace-nowrap cursor-pointer"
              >
                <Moon className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#B587EC]" />
                <span className="hidden sm:inline">Long Rest</span>
              </button>
            </div>
          </div>

          <div className="p-3.5 sm:p-5 space-y-3 sm:space-y-4">
          {/* Iconic D&D Beyond Compact Vitals Strip (Zero orphan cells on mobile & desktop) */}
          <div className="grid grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-2.5">
            {/* Hit Points (Full row on mobile, 2 cols on desktop) */}
            <div className="col-span-4 lg:col-span-2 lg:order-2 rounded-xl border border-[#363140] bg-[#1A1820] p-2.5 sm:p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-rose-400" />
                  Hit Points
                </span>
                <div className="flex items-baseline gap-1 font-mono-tabular">
                  <span className="text-lg sm:text-xl font-bold text-slate-100">
                    {char.hp.current}
                  </span>
                  <span className="text-xs text-slate-400">
                    / {char.hp.max}
                  </span>
                  {char.hp.temp > 0 && (
                    <span className="text-xs font-semibold text-[#B587EC]">
                      +{char.hp.temp}
                    </span>
                  )}
                </div>
              </div>

              <div className="w-full h-1.5 rounded-full bg-[#2F2A37] overflow-hidden my-1.5 sm:my-2">
                <div
                  className={`h-full transition-all duration-200 ${
                    hpPct > 50
                      ? 'bg-emerald-500'
                      : hpPct > 25
                        ? 'bg-[#D99A32]'
                        : 'bg-rose-500'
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
                    className="min-h-[36px] sm:min-h-[34px] rounded-md border border-[#363140] bg-[#242129] text-xs font-mono-tabular font-semibold text-slate-100 hover:bg-[#2F2A37] cursor-pointer"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Armor Class */}
            <div className="lg:order-1 rounded-xl border border-[#363140] bg-[#1A1820] p-2 sm:p-3 flex flex-col justify-between text-center sm:text-left">
              <span className="text-[10px] sm:text-[11px] font-medium text-slate-400 truncate">
                AC
              </span>
              <div className="flex items-baseline justify-center sm:justify-start gap-1 mt-0.5 sm:mt-1">
                <span className="font-mono-tabular text-xl sm:text-2xl font-bold text-slate-100">
                  {ac.standard}
                </span>
                {char.system === 'pf1e' && (
                  <span className="hidden sm:inline font-mono-tabular text-[11px] text-slate-400">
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
                  className={`mt-0.5 text-center sm:text-left text-[10px] sm:text-[11px] font-semibold underline-offset-2 hover:underline truncate cursor-pointer ${
                    char.armor.shieldRaised
                      ? 'text-emerald-400'
                      : 'text-slate-400'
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
              onClick={() => rollD20Check('Initiative', initiativeBonus)}
              className="lg:order-3 rounded-xl border border-[#363140] bg-[#1A1820] p-2 sm:p-3 text-center sm:text-left flex flex-col justify-between hover:border-[#D99A32] transition-colors cursor-pointer"
            >
              <span className="text-[10px] sm:text-[11px] font-medium text-slate-400 truncate">
                Init
              </span>
              <span className="font-mono-tabular text-xl sm:text-2xl font-bold text-[#E8B95C] mt-0.5 sm:mt-1">
                {formatSigned(initiativeBonus)}
              </span>
              <span className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 truncate">
                Roll
              </span>
            </button>

            {/* Speed & Proficiency */}
            <div className="lg:order-4 rounded-xl border border-[#363140] bg-[#1A1820] p-2 sm:p-3 flex flex-col justify-between text-center sm:text-left">
              <span className="text-[10px] sm:text-[11px] font-medium text-slate-400 truncate">
                Speed
              </span>
              <span className="font-mono-tabular text-lg sm:text-xl font-bold text-slate-100 mt-0.5 sm:mt-1">
                {effectiveSpeed}ft
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono-tabular text-slate-400 mt-0.5 truncate">
                DC {spellStats.spellSaveDc}
              </span>
            </div>

            {/* Inspiration / Hero Points */}
            <button
              type="button"
              onClick={toggleHeroOrInspiration}
              className="lg:order-5 rounded-xl border border-[#363140] bg-[#1A1820] p-2 sm:p-3 text-center sm:text-left flex flex-col justify-between hover:border-[#D99A32] transition-colors cursor-pointer"
            >
              <span className="text-[10px] sm:text-[11px] font-medium text-slate-400 truncate">
                {char.system === 'pf2e' ? 'Hero Pts' : 'Insp'}
              </span>
              <span className="font-mono-tabular text-lg sm:text-2xl font-bold text-[#E8B95C] mt-0.5 sm:mt-1">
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

          {/* D&D 5e (2014) Complete Combat & Rules Strip (Passive Senses, Hit Dice, Carry Cap, Effective Speed, Exhaustion/Max HP, Concentration/Aura) */}
          {char.system === '5e-2014' && dnd5eStats && (
            <div
              data-testid="dnd5e-combat-stats-strip"
              className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2 pt-1"
            >
              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Passive (Perc · Inv · Ins)
                </div>
                <div className="font-mono-tabular text-base font-bold text-slate-100 whitespace-nowrap">
                  {passiveSenses.perception}{' '}
                  <span className="text-xs font-normal text-slate-400">
                    / {passiveSenses.investigation} / {passiveSenses.insight}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Hit Dice Pool
                </div>
                <div className="font-mono-tabular text-base font-bold text-[#E8B95C]">
                  {dnd5eStats.hitDiceSummary}
                </div>
              </div>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Carry Capacity
                </div>
                <div className="font-mono-tabular text-base font-bold text-slate-100">
                  {dnd5eStats.carryCapacityLb}{' '}
                  <span className="text-xs font-normal text-slate-400">lb</span>
                </div>
              </div>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Effective Speed
                </div>
                <div
                  data-testid="dnd5e-effective-speed"
                  className={`font-mono-tabular text-base font-bold ${
                    dnd5eStats.effectiveSpeed === 0
                      ? 'text-rose-400'
                      : dnd5eStats.effectiveSpeed < char.speed
                        ? 'text-amber-400'
                        : dnd5eStats.effectiveSpeed > char.speed
                          ? 'text-emerald-400'
                          : 'text-slate-100'
                  }`}
                >
                  {dnd5eStats.effectiveSpeed} ft
                  {dnd5eStats.conditions.speedZero && (
                    <span className="text-xs font-normal text-rose-300 ml-1">
                      (Halted)
                    </span>
                  )}
                  {!dnd5eStats.conditions.speedZero &&
                    dnd5eStats.conditions.halfSpeed && (
                      <span className="text-xs font-normal text-amber-300 ml-1">
                        (Half)
                      </span>
                    )}
                </div>
              </div>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {dnd5eStats.conditions.exhaustionLevel >= 4
                    ? `Exhaustion ${dnd5eStats.conditions.exhaustionLevel} Max HP`
                    : 'Exhaustion (0–6)'}
                </div>
                <div
                  data-testid="dnd5e-exhaustion-status"
                  className={`font-mono-tabular text-base font-bold ${
                    dnd5eStats.conditions.exhaustionLevel >= 4
                      ? 'text-rose-400'
                      : dnd5eStats.conditions.exhaustionLevel > 0
                        ? 'text-amber-400'
                        : 'text-slate-100'
                  }`}
                >
                  {dnd5eStats.conditions.exhaustionLevel >= 6 ? (
                    'Tier 6 · Death'
                  ) : dnd5eStats.conditions.exhaustionLevel >= 4 ? (
                    <>
                      HP {dnd5eStats.effectiveMaxHp}{' '}
                      <span className="text-xs font-normal text-slate-400">
                        (Base {char.hp.max})
                      </span>
                    </>
                  ) : (
                    `Tier ${dnd5eStats.conditions.exhaustionLevel} / 6`
                  )}
                </div>
              </div>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {dnd5eStats.auraOfProtectionBonus > 0
                    ? 'Aura of Protection'
                    : 'Concentration'}
                </div>
                <div className="font-mono-tabular text-base font-bold text-[#B587EC]">
                  {dnd5eStats.auraOfProtectionBonus > 0 ? (
                    <>
                      +{dnd5eStats.auraOfProtectionBonus}{' '}
                      <span className="text-xs font-normal text-slate-400">
                        All Saves
                      </span>
                    </>
                  ) : dnd5eStats.conditions.isConcentrating ? (
                    'Active'
                  ) : dnd5eStats.conditions.isIncapacitated ? (
                    <span className="text-rose-400">Broken</span>
                  ) : (
                    <span className="text-slate-400 font-normal text-xs">
                      Ready
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* D&D 5.5e (2024) Complete Combat & Rules Strip (Passive Senses, Hit Dice, Carry Cap, Effective Speed, 2024 Exhaustion -2N/-5N ft, Aura/Bloodied/Concentration) */}
          {char.system === '5e-2024' && dnd55eStats && (
            <div
              data-testid="dnd55e-combat-stats-strip"
              className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2 pt-1"
            >
              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Passive (Perc · Inv · Ins)
                </div>
                <div className="font-mono-tabular text-base font-bold text-slate-100 whitespace-nowrap">
                  {passiveSenses.perception}{' '}
                  <span className="text-xs font-normal text-slate-400">
                    / {passiveSenses.investigation} / {passiveSenses.insight}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Hit Dice Pool
                </div>
                <div className="font-mono-tabular text-base font-bold text-[#E8B95C]">
                  {dnd55eStats.hitDiceSummary}
                </div>
              </div>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Carry Capacity
                </div>
                <div className="font-mono-tabular text-base font-bold text-slate-100">
                  {dnd55eStats.carryCapacityLb}{' '}
                  <span className="text-xs font-normal text-slate-400">lb</span>
                </div>
              </div>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Effective Speed
                </div>
                <div
                  data-testid="dnd55e-effective-speed"
                  className={`font-mono-tabular text-base font-bold whitespace-nowrap ${
                    dnd55eStats.effectiveSpeed === 0
                      ? 'text-rose-400'
                      : dnd55eStats.effectiveSpeed < char.speed
                        ? 'text-amber-400'
                        : dnd55eStats.effectiveSpeed > char.speed
                          ? 'text-emerald-400'
                          : 'text-slate-100'
                  }`}
                >
                  {dnd55eStats.effectiveSpeed} ft
                  {dnd55eStats.conditions.speedZero && (
                    <span className="text-xs font-normal text-rose-300 ml-1">
                      (Halted)
                    </span>
                  )}
                  {!dnd55eStats.conditions.speedZero &&
                    dnd55eStats.conditions.speedPenaltyFt > 0 && (
                      <span className="text-xs font-normal text-amber-300 ml-1">
                        (-{dnd55eStats.conditions.speedPenaltyFt})
                      </span>
                    )}
                </div>
              </div>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Exhaustion (0–6)
                </div>
                <div
                  data-testid="dnd55e-exhaustion-status"
                  className={`font-mono-tabular text-base font-bold whitespace-nowrap ${
                    dnd55eStats.conditions.exhaustionLevel >= 6
                      ? 'text-rose-400'
                      : dnd55eStats.conditions.exhaustionLevel > 0
                        ? 'text-amber-400'
                        : 'text-slate-100'
                  }`}
                >
                  {dnd55eStats.conditions.exhaustionLevel >= 6 ? (
                    'Lvl 6 · Death'
                  ) : dnd55eStats.conditions.exhaustionLevel > 0 ? (
                    <>
                      -{dnd55eStats.conditions.d20Penalty} d20{' '}
                      <span className="text-xs font-normal text-slate-400">
                        · -{dnd55eStats.conditions.speedPenaltyFt} ft
                      </span>
                    </>
                  ) : (
                    'Level 0 / 6'
                  )}
                </div>
              </div>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {dnd55eStats.auraOfProtectionBonus > 0
                    ? 'Aura of Protection'
                    : dnd55eStats.isBloodied
                      ? 'Combat State'
                      : 'Concentration'}
                </div>
                <div className="font-mono-tabular text-base font-bold text-[#B587EC] whitespace-nowrap">
                  {dnd55eStats.auraOfProtectionBonus > 0 ? (
                    <>
                      +{dnd55eStats.auraOfProtectionBonus}{' '}
                      <span className="text-xs font-normal text-slate-400">
                        All Saves
                      </span>
                    </>
                  ) : dnd55eStats.isBloodied ? (
                    <span className="text-rose-400">Bloodied</span>
                  ) : dnd55eStats.conditions.isConcentrating ? (
                    'Active'
                  ) : dnd55eStats.conditions.isIncapacitated ? (
                    <span className="text-rose-400">Broken</span>
                  ) : (
                    <span className="text-slate-400 font-normal text-xs">
                      Ready
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Pathfinder 1e Complete Combat & Spellcasting Strip (CMB, CMD, Touch/FF AC, Concentration, ACP, ASF) */}
          {char.system === 'pf1e' && pf1eStats && (
            <div
              data-testid="pf1e-combat-stats-strip"
              className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2 pt-1"
            >
              <button
                type="button"
                onClick={() => rollD20Check('Combat Maneuver (CMB)', pf1eStats.cmb)}
                className="rounded-lg border border-[#363140] bg-[#1A1820] hover:border-[#D99A32] px-3 py-2 text-left transition-colors cursor-pointer"
              >
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  CMB · Roll
                </div>
                <div className="font-mono-tabular text-base font-bold text-[#E8B95C]">
                  {formatSigned(pf1eStats.cmb)}
                </div>
              </button>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  CMD / Flat-Footed
                </div>
                <div className="font-mono-tabular text-base font-bold text-slate-100">
                  {pf1eStats.cmd}{' '}
                  <span className="text-xs font-normal text-slate-400">
                    / FF {pf1eStats.flatFootedCmd}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Touch / Flat-Footed AC
                </div>
                <div className="font-mono-tabular text-base font-bold text-slate-100">
                  T {ac.touch}{' '}
                  <span className="text-xs font-normal text-slate-400">
                    / FF {ac.flatFooted}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  rollD20Check('Concentration Check', pf1eStats.concentrationBonus)
                }
                className="rounded-lg border border-[#363140] bg-[#1A1820] hover:border-[#B587EC] px-3 py-2 text-left transition-colors cursor-pointer"
              >
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Concentration (CL {pf1eStats.casterLevel})
                </div>
                <div className="font-mono-tabular text-base font-bold text-[#B587EC]">
                  {formatSigned(pf1eStats.concentrationBonus)}
                </div>
              </button>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Armor Check Penalty
                </div>
                <div className="font-mono-tabular text-base font-bold text-slate-100">
                  {pf1eStats.armorCheckPenalty}
                </div>
              </div>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Arcane Spell Failure
                </div>
                <div className="font-mono-tabular text-base font-bold text-slate-100">
                  {pf1eStats.arcaneSpellFailure}%
                </div>
              </div>
            </div>
          )}

          {/* Pathfinder 2e Remaster Combat Strip (Perception/Init, Class DC, Actions/Turn, Focus Pool, Bulk, Dying/Wounded) */}
          {char.system === 'pf2e' && pf2eStats && (
            <div
              data-testid="pf2e-combat-stats-strip"
              className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2 pt-1"
            >
              <button
                type="button"
                onClick={() =>
                  rollD20Check('Perception (Initiative)', pf2eStats.initiativeBonus)
                }
                className="rounded-lg border border-[#363140] bg-[#1A1820] hover:border-[#D99A32] px-3 py-2 text-left transition-colors cursor-pointer"
              >
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Perception ({RANK_LABELS[pf2eStats.perceptionRank]}) · Roll
                </div>
                <div className="font-mono-tabular text-base font-bold text-[#E8B95C]">
                  {formatSigned(pf2eStats.perceptionBonus)}
                  {pf2eStats.initiativeBonus !== pf2eStats.perceptionBonus && (
                    <span className="text-xs font-normal text-slate-400 ml-1">
                      (Init {formatSigned(pf2eStats.initiativeBonus)})
                    </span>
                  )}
                </div>
              </button>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Class DC ({RANK_LABELS[pf2eStats.classDcRank]} · {SYSTEM_ABILITY_LABELS[pf2eStats.keyAbility]})
                </div>
                <div className="font-mono-tabular text-base font-bold text-slate-100">
                  DC {pf2eStats.classDc}
                </div>
              </div>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Actions / Turn
                </div>
                <div
                  className={`font-mono-tabular text-base font-bold ${
                    pf2eStats.actionsPerTurn < 3
                      ? 'text-rose-400'
                      : pf2eStats.actionsPerTurn > 3
                        ? 'text-emerald-400'
                        : 'text-[#B587EC]'
                  }`}
                >
                  {pf2eStats.actionsPerTurn} ◆{' '}
                  <span className="text-xs font-normal text-slate-400">
                    {pf2eStats.conditions.isIncapacitated
                      ? '(Incap)'
                      : pf2eStats.conditions.isQuickened
                        ? '(Quickened)'
                        : pf2eStats.conditions.slowedValue > 0
                          ? `(Slowed ${pf2eStats.conditions.slowedValue})`
                          : '+ 1 ↺'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={cycleFocusPoints}
                title="Click to spend Focus Point (cycles back to full on Refocus)"
                className="rounded-lg border border-[#363140] bg-[#1A1820] hover:border-[#B587EC] px-3 py-2 text-left transition-colors cursor-pointer"
              >
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Focus Pool · Tap
                </div>
                <div className="font-mono-tabular text-base font-bold text-[#B587EC]">
                  {pf2eStats.focusMax > 0
                    ? `${pf2eStats.focusCurrent} / ${pf2eStats.focusMax}`
                    : '0 / 0'}
                </div>
              </button>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Bulk Limit
                </div>
                <div className="font-mono-tabular text-base font-bold text-slate-100">
                  {pf2eStats.encumberedBulk}{' '}
                  <span className="text-xs font-normal text-slate-400">
                    / Max {pf2eStats.maxBulk}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-[#363140] bg-[#1A1820] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {pf2eStats.drainedHpLoss > 0
                    ? `Drained Max HP (-${pf2eStats.drainedHpLoss})`
                    : 'Dying / Wounded'}
                </div>
                <div
                  className={`font-mono-tabular text-base font-bold ${
                    pf2eStats.dyingValue > 0 || pf2eStats.drainedHpLoss > 0
                      ? 'text-rose-400'
                      : 'text-slate-100'
                  }`}
                >
                  {pf2eStats.drainedHpLoss > 0 ? (
                    <>
                      {pf2eStats.effectiveMaxHp}{' '}
                      <span className="text-xs font-normal text-slate-400">
                        (Base {char.hp.max})
                      </span>
                    </>
                  ) : (
                    <>
                      D {pf2eStats.dyingValue}/{pf2eStats.maxDying}{' '}
                      <span className="text-xs font-normal text-slate-400">
                        · W {pf2eStats.woundedValue}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Conditions & Roll Mode Bar */}
          <div className="pt-3 border-t border-[#363140] space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5">
              <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
                <span className="text-xs font-medium text-slate-400 mr-1 shrink-0">
                  Conditions:
                </span>
                {SYSTEM_CONDITIONS[char.system].map((condName) => {
                  const active = char.conditions.find((c) => c.name === condName);
                  return (
                    <button
                      key={condName}
                      type="button"
                      onClick={() => toggleCondition(condName)}
                      className={`min-h-[38px] sm:min-h-[30px] px-2.5 py-1 rounded-md text-xs font-medium transition-colors border whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#D99A32] text-[#111014] border-[#E8B95C] font-bold'
                          : 'bg-[#2F2A37] text-slate-200 border-[#363140] hover:bg-[#363140]'
                      }`}
                    >
                      {condName}
                      {active?.value && active.value > 1 ? ` ${active.value}` : ''}
                    </button>
                  );
                })}

                {/* Active non-quick conditions shown as removable tags */}
                {char.conditions
                  .filter((c) => !SYSTEM_CONDITIONS[char.system].includes(c.name))
                  .map((cond) => (
                    <button
                      key={cond.name}
                      type="button"
                      onClick={() => toggleCondition(cond.name)}
                      title="Click to remove condition"
                      className="min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-[#D99A32] text-[#111014] border border-[#E8B95C] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>
                        {cond.name}
                        {cond.value && cond.value > 1 ? ` (${cond.value})` : ''}
                      </span>
                      <X className="w-3 h-3" />
                    </button>
                  ))}

                {char.system === '5e-2014' && (
                  <button
                    type="button"
                    data-testid="dnd5e-all-conditions-btn"
                    onClick={() => setShowAllDnd5eConditions((v) => !v)}
                    className="min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border border-[#D99A32]/60 bg-[#1A1820] text-[#E8B95C] hover:bg-[#2F2A37] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      All Conditions ({DND5E_2014_CONDITIONS_CATALOG.length})
                    </span>
                    {showAllDnd5eConditions ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}

                {char.system === '5e-2024' && (
                  <button
                    type="button"
                    data-testid="dnd55e-all-conditions-btn"
                    onClick={() => setShowAllDnd55eConditions((v) => !v)}
                    className="min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border border-[#D99A32]/60 bg-[#1A1820] text-[#E8B95C] hover:bg-[#2F2A37] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      All Conditions ({DND5E_2024_CONDITIONS_CATALOG.length})
                    </span>
                    {showAllDnd55eConditions ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}

                {char.system === 'pf1e' && (
                  <button
                    type="button"
                    data-testid="pf1e-all-conditions-btn"
                    onClick={() => setShowAllPf1eConditions((v) => !v)}
                    className="min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border border-[#D99A32]/60 bg-[#1A1820] text-[#E8B95C] hover:bg-[#2F2A37] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>All Conditions ({PF1E_CONDITIONS_CATALOG.length})</span>
                    {showAllPf1eConditions ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}

                {char.system === 'pf2e' && (
                  <button
                    type="button"
                    data-testid="pf2e-all-conditions-btn"
                    onClick={() => setShowAllPf2eConditions((v) => !v)}
                    className="min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border border-[#D99A32]/60 bg-[#1A1820] text-[#E8B95C] hover:bg-[#2F2A37] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>All Conditions ({PF2E_CONDITIONS_CATALOG.length})</span>
                    {showAllPf2eConditions ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {char.system === 'pf2e' ? (
                  <label className="flex items-center gap-2 text-xs text-slate-400">
                    <span>Target DC</span>
                    <input
                      type="number"
                      value={targetDc}
                      onChange={(e) => setTargetDc(Number(e.target.value) || 15)}
                      className="w-16 min-h-[38px] sm:min-h-[32px] px-2 py-1 rounded-md border border-[#363140] bg-[#1A1820] font-mono-tabular text-sm text-slate-100"
                    />
                  </label>
                ) : char.system === '5e-2014' || char.system === '5e-2024' ? (
                  <div className="w-full sm:w-auto grid grid-cols-3 sm:flex items-center gap-1 p-0.5 rounded-lg bg-[#1A1820] border border-[#363140]">
                    {(['normal', 'adv', 'dis'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setAdvantageMode(mode)}
                        className={`min-h-[38px] sm:min-h-[30px] px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          advantageMode === mode
                            ? 'bg-[#D99A32] text-[#111014]'
                            : 'text-slate-300 hover:text-white'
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

            {/* Expandable Full D&D 5e (2014) PHB Appendix A Conditions Drawer (All 15 Core Conditions + Concentration & 6-Tier Exhaustion) */}
            {char.system === '5e-2014' && showAllDnd5eConditions && (
              <div
                data-testid="dnd5e-conditions-drawer"
                className="rounded-xl border border-[#363140] bg-[#1A1820] overflow-hidden"
              >
                <div className="px-3.5 py-2.5 bg-[#111014] border-b border-[#363140] flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-display font-semibold text-[#E8B95C]">
                    D&amp;D 5e (2014) Conditions Reference ({DND5E_2014_CONDITIONS_CATALOG.length}) · PHB Appendix A
                  </div>
                  <div className="relative w-full sm:w-56">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={dnd5eConditionFilter}
                      onChange={(e) => setDnd5eConditionFilter(e.target.value)}
                      placeholder="Filter 5e conditions..."
                      aria-label="Filter 5e conditions"
                      className="w-full min-h-[34px] pl-8 pr-2.5 py-1 rounded-md border border-[#363140] bg-[#242129] text-xs text-slate-100 placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-80 overflow-y-auto">
                  {filteredDnd5eConditions.map((entry) => {
                    const active = char.conditions.find(
                      (c) => c.name === entry.name
                    );
                    const isExhaustion = entry.name === 'Exhaustion';
                    const activeExTier =
                      isExhaustion && active?.value
                        ? DND5E_2014_EXHAUSTION_TIERS[active.value]
                        : null;
                    return (
                      <div
                        key={entry.id}
                        data-testid={`dnd5e-condition-item-${entry.id}`}
                        className={`rounded-lg border p-2.5 transition-colors flex flex-col justify-between gap-1.5 ${
                          active
                            ? 'bg-[#2F2A37] border-[#D99A32]'
                            : 'bg-[#242129] border-[#363140] hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => toggleCondition(entry.name)}
                            className="text-left flex-1 cursor-pointer"
                          >
                            <div
                              className={`text-xs font-bold ${
                                active ? 'text-[#E8B95C]' : 'text-slate-100'
                              }`}
                            >
                              {entry.name}
                              {active?.value && entry.valued
                                ? ` ${active.value}`
                                : ''}
                            </div>
                            <div className="text-[11px] text-slate-300 leading-snug mt-0.5">
                              {activeExTier && active?.value
                                ? `Tier ${active.value}: ${activeExTier}`
                                : entry.shortEffect}
                            </div>
                          </button>

                          {entry.valued && (
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                data-testid={`dnd5e-dec-${entry.id}`}
                                aria-label={`Decrease ${entry.name}`}
                                onClick={() =>
                                  adjustConditionValue(entry.name, -1)
                                }
                                className="w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer"
                              >
                                -
                              </button>
                              <span
                                data-testid={`dnd5e-val-${entry.id}`}
                                className="font-mono-tabular text-xs font-bold text-[#E8B95C] min-w-[18px] text-center"
                              >
                                {active?.value ?? 0}
                              </span>
                              <button
                                type="button"
                                data-testid={`dnd5e-inc-${entry.id}`}
                                aria-label={`Increase ${entry.name}`}
                                onClick={() => {
                                  const maxV = entry.maxValue ?? 6;
                                  if ((active?.value ?? 0) < maxV) {
                                    adjustConditionValue(entry.name, 1);
                                  }
                                }}
                                className="w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Expandable Full D&D 5.5e (2024) PHB Rules Glossary Conditions Drawer (All 15 Core Conditions + Concentration & 2024 Exhaustion 1–6) */}
            {char.system === '5e-2024' && showAllDnd55eConditions && (
              <div
                data-testid="dnd55e-conditions-drawer"
                className="rounded-xl border border-[#363140] bg-[#1A1820] overflow-hidden"
              >
                <div className="px-3.5 py-2.5 bg-[#111014] border-b border-[#363140] flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-display font-semibold text-[#E8B95C]">
                    D&amp;D 5.5e (2024) Conditions Reference ({DND5E_2024_CONDITIONS_CATALOG.length}) · PHB Rules Glossary
                  </div>
                  <div className="relative w-full sm:w-56">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={dnd55eConditionFilter}
                      onChange={(e) => setDnd55eConditionFilter(e.target.value)}
                      placeholder="Filter 5.5e conditions..."
                      aria-label="Filter 5.5e conditions"
                      className="w-full min-h-[34px] pl-8 pr-2.5 py-1 rounded-md border border-[#363140] bg-[#242129] text-xs text-slate-100 placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-80 overflow-y-auto">
                  {filteredDnd55eConditions.map((entry) => {
                    const active = char.conditions.find(
                      (c) => c.name === entry.name
                    );
                    const isExhaustion = entry.name === 'Exhaustion';
                    const activeExTier =
                      isExhaustion && active?.value
                        ? DND5E_2024_EXHAUSTION_TIERS[active.value]
                        : null;
                    return (
                      <div
                        key={entry.id}
                        data-testid={`dnd55e-condition-item-${entry.id}`}
                        className={`rounded-lg border p-2.5 transition-colors flex flex-col justify-between gap-1.5 ${
                          active
                            ? 'bg-[#2F2A37] border-[#D99A32]'
                            : 'bg-[#242129] border-[#363140] hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => toggleCondition(entry.name)}
                            className="text-left flex-1 cursor-pointer"
                          >
                            <div
                              className={`text-xs font-bold ${
                                active ? 'text-[#E8B95C]' : 'text-slate-100'
                              }`}
                            >
                              {entry.name}
                              {active?.value && entry.valued
                                ? ` ${active.value}`
                                : ''}
                            </div>
                            <div className="text-[11px] text-slate-300 leading-snug mt-0.5">
                              {activeExTier && active?.value
                                ? `Level ${active.value}: ${activeExTier}`
                                : entry.shortEffect}
                            </div>
                          </button>

                          {entry.valued && (
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                data-testid={`dnd55e-dec-${entry.id}`}
                                aria-label={`Decrease ${entry.name}`}
                                onClick={() =>
                                  adjustConditionValue(entry.name, -1)
                                }
                                className="w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer"
                              >
                                -
                              </button>
                              <span
                                data-testid={`dnd55e-val-${entry.id}`}
                                className="font-mono-tabular text-xs font-bold text-[#E8B95C] min-w-[18px] text-center"
                              >
                                {active?.value ?? 0}
                              </span>
                              <button
                                type="button"
                                data-testid={`dnd55e-inc-${entry.id}`}
                                aria-label={`Increase ${entry.name}`}
                                onClick={() => {
                                  const maxV = entry.maxValue ?? 6;
                                  if ((active?.value ?? 0) < maxV) {
                                    adjustConditionValue(entry.name, 1);
                                  }
                                }}
                                className="w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Expandable Full Pathfinder 1e Conditions Drawer (All 34 Core Conditions + Hasted) */}
            {char.system === 'pf1e' && showAllPf1eConditions && (
              <div
                data-testid="pf1e-conditions-drawer"
                className="rounded-xl border border-[#363140] bg-[#1A1820] overflow-hidden"
              >
                <div className="px-3.5 py-2.5 bg-[#111014] border-b border-[#363140] flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-display font-semibold text-[#E8B95C]">
                    Pathfinder 1e Conditions Reference ({PF1E_CONDITIONS_CATALOG.length})
                  </div>
                  <div className="relative w-full sm:w-56">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={pf1eConditionFilter}
                      onChange={(e) => setPf1eConditionFilter(e.target.value)}
                      placeholder="Filter PF1e conditions..."
                      aria-label="Filter PF1e conditions"
                      className="w-full min-h-[34px] pl-8 pr-2.5 py-1 rounded-md border border-[#363140] bg-[#242129] text-xs text-slate-100 placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-80 overflow-y-auto">
                  {filteredPf1eConditions.map((entry) => {
                    const active = char.conditions.find(
                      (c) => c.name === entry.name
                    );
                    const isEnergyDrained = entry.name === 'Energy Drained';
                    return (
                      <div
                        key={entry.id}
                        data-testid={`pf1e-condition-item-${entry.id}`}
                        className={`rounded-lg border p-2.5 transition-colors flex flex-col justify-between gap-1.5 ${
                          active
                            ? 'bg-[#2F2A37] border-[#D99A32]'
                            : 'bg-[#242129] border-[#363140] hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => toggleCondition(entry.name)}
                            className="text-left flex-1 cursor-pointer"
                          >
                            <div
                              className={`text-xs font-bold ${
                                active ? 'text-[#E8B95C]' : 'text-slate-100'
                              }`}
                            >
                              {entry.name}
                              {active?.value && active.value > 1
                                ? ` (${active.value})`
                                : ''}
                            </div>
                            <div className="text-[11px] text-slate-300 leading-snug mt-0.5">
                              {entry.shortEffect}
                            </div>
                          </button>

                          {isEnergyDrained && (
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                aria-label="Decrease negative levels"
                                onClick={() =>
                                  adjustConditionValue('Energy Drained', -1)
                                }
                                className="w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer"
                              >
                                -
                              </button>
                              <span className="font-mono-tabular text-xs font-bold text-[#E8B95C] min-w-[18px] text-center">
                                {active?.value ?? 0}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase negative levels"
                                onClick={() =>
                                  adjustConditionValue('Energy Drained', 1)
                                }
                                className="w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Expandable Full Pathfinder 2e Remaster Conditions Drawer (All 42 Official Conditions) */}
            {char.system === 'pf2e' && showAllPf2eConditions && (
              <div
                data-testid="pf2e-conditions-drawer"
                className="rounded-xl border border-[#363140] bg-[#1A1820] overflow-hidden"
              >
                <div className="px-3.5 py-2.5 bg-[#111014] border-b border-[#363140] flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-display font-semibold text-[#E8B95C]">
                    Pathfinder 2e Remaster Conditions Reference ({PF2E_CONDITIONS_CATALOG.length}) · Non-Stacking Status/Circumstance Math
                  </div>
                  <div className="relative w-full sm:w-56">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={pf2eConditionFilter}
                      onChange={(e) => setPf2eConditionFilter(e.target.value)}
                      placeholder="Filter PF2e conditions..."
                      aria-label="Filter PF2e conditions"
                      className="w-full min-h-[34px] pl-8 pr-2.5 py-1 rounded-md border border-[#363140] bg-[#242129] text-xs text-slate-100 placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-80 overflow-y-auto">
                  {filteredPf2eConditions.map((entry) => {
                    const active = char.conditions.find(
                      (c) => c.name === entry.name
                    );
                    return (
                      <div
                        key={entry.id}
                        data-testid={`pf2e-condition-item-${entry.id}`}
                        className={`rounded-lg border p-2.5 transition-colors flex flex-col justify-between gap-1.5 ${
                          active
                            ? 'bg-[#2F2A37] border-[#D99A32]'
                            : 'bg-[#242129] border-[#363140] hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => toggleCondition(entry.name)}
                            className="text-left flex-1 cursor-pointer"
                          >
                            <div
                              className={`text-xs font-bold ${
                                active ? 'text-[#E8B95C]' : 'text-slate-100'
                              }`}
                            >
                              {entry.name}
                              {active?.value && entry.hasValue
                                ? ` ${active.value}`
                                : ''}
                            </div>
                            <div className="text-[11px] text-slate-300 leading-snug mt-0.5">
                              {entry.shortEffect}
                            </div>
                          </button>

                          {entry.hasValue && (
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                aria-label={`Decrease ${entry.name}`}
                                onClick={() =>
                                  adjustConditionValue(entry.name, -1)
                                }
                                className="w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer"
                              >
                                -
                              </button>
                              <span className="font-mono-tabular text-xs font-bold text-[#E8B95C] min-w-[18px] text-center">
                                {active?.value ?? 0}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase ${entry.name}`}
                                onClick={() => {
                                  const maxV = entry.maxValue ?? 10;
                                  if ((active?.value ?? 0) < maxV) {
                                    adjustConditionValue(entry.name, 1);
                                  }
                                }}
                                className="w-8 h-8 rounded-md border border-[#363140] bg-[#1A1820] text-slate-200 hover:bg-[#363140] font-mono-tabular text-sm font-bold inline-flex items-center justify-center cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
          </div>
        </section>

        {/* Main D&D Beyond Sliding Workspace — Recent Dice & Spell Rolls anchored directly above Weapons & Strikes across ALL sections */}
        <div className="min-w-0">
          <CharacterSheetCarousel
            activeIndex={activePanelIndex}
            onChangeIndex={(nextIdx) => {
              setOpenAddDrawerOnMount(false);
              setActivePanelIndex(nextIdx);
            }}
            slides={slides}
            persistentTopSlot={
              <section
                data-testid="recent-rolls-panel"
                aria-label="Recent Dice and Spell Rolls"
                className="bg-[#242129] border border-[#363140] rounded-xl overflow-hidden"
              >
                <div className="bg-[#1A1820] border-b border-[#363140] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-semibold text-slate-100 flex items-center gap-2">
                    <Dices className="w-4 h-4 text-[#D99A32] shrink-0" />
                    Recent Dice &amp; Spell Rolls
                  </h3>
                  <span className="text-xs text-slate-400">
                    Last 3 rolls · Crypto RNG · Synced to Room
                  </span>
                </div>
                <div className="p-3.5">
                  {recentRolls.length === 0 ? (
                    <p className="text-sm text-slate-400 py-1">
                      Tap any Ability, Save, Skill, Attack, Initiative, or Cast &amp; Roll to log results here.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                      {recentRolls.slice(0, 3).map((roll) => {
                        const isCritRoll = /critical|natural 20/i.test(
                          `${roll.label} ${roll.outcome ?? ''}`
                        );
                        const isSpellRoll =
                          !isCritRoll && /\bCast\b|Spell/i.test(roll.label);
                        return (
                          <div
                            key={roll.id}
                            data-testid="recent-roll-item"
                            className={`p-3 rounded-lg border flex items-center justify-between gap-3 text-sm min-w-0 ${
                              isCritRoll
                                ? 'bg-[#361509] border-[#E85B24] shadow-[0_0_12px_rgba(232,91,36,0.28)]'
                                : isSpellRoll
                                  ? 'bg-[#1D1030] border-[#6A32A8]/70'
                                  : 'bg-[#1A1820] border-[#363140]'
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <div
                                className={`font-semibold truncate ${
                                  isCritRoll
                                    ? 'text-[#FDB896]'
                                    : isSpellRoll
                                      ? 'text-[#CEAEF5]'
                                      : 'text-[#F1E8D8]'
                                }`}
                              >
                                {roll.label}
                              </div>
                              <div className="text-xs text-[#A99E8D] truncate">
                                {roll.actorName} ·{' '}
                                <span className="font-mono-tabular text-[#D4C8B4]">
                                  {roll.formula}
                                </span>
                                {roll.rolls.length > 0 && (
                                  <span className="font-mono-tabular text-[#F1E8D8]">
                                    {' '}
                                    [{roll.rolls.join(', ')}]
                                  </span>
                                )}
                                {roll.outcome ? ` · ${roll.outcome}` : ''}
                              </div>
                            </div>
                            <div
                              className={`font-mono-tabular text-lg font-bold shrink-0 ${
                                isCritRoll
                                  ? 'text-[#E85B24]'
                                  : isSpellRoll
                                    ? 'text-[#B587EC]'
                                    : 'text-[#E8B95C]'
                              }`}
                            >
                              {roll.total}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </section>
            }
          />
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
