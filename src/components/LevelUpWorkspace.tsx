import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpCircle,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Dices,
  Plus,
  Search,
  Settings,
  Shield,
  Sparkles,
  Swords,
  UserCheck,
  X,
} from 'lucide-react';
import {
  CLASS_OPTIONS,
  getLanguageCatalogForSystem,
  SPELL_CATALOG,
  SUBCLASS_OPTIONS,
} from '../data/characterBuilderData';
import {
  FEAT_OPTIONS,
  FIGHTING_STYLE_OPTIONS,
  MULTICLASS_SKILL_OPTIONS,
  WEAPON_MASTERY_OPTIONS,
  type LevelChoiceKind,
} from '../data/levelUpData';
import { ABILITY_ORDER, rollDie } from '../engine/characterBuilder';
import {
  applyLevelUp,
  computeLevelUpLanguageStatus,
  evaluateMulticlassEligibility,
  getCharacterClassLevels,
  getLevelUpPreview,
  type LevelUpSelection,
} from '../engine/levelUp';
import {
  calculateArmorClass,
  calculateSpellcastingStats,
  formatSigned,
  getAbilityMod,
  SYSTEM_ABILITY_LABELS,
  SYSTEM_LABELS,
  SYSTEM_SHORT_LABELS,
} from '../engine/rulesMath';
import type {
  AbilityKey,
  CharacterSheet,
  HomebrewEntry,
  SpellEntry,
} from '../types/ttrpg';

interface LevelUpWorkspaceProps {
  isOpen: boolean;
  character: CharacterSheet;
  onClose: () => void;
  onConfirmLevelUp: (updated: CharacterSheet) => void;
}

type LevelUpStage = 'choose-path' | 'select-multiclass' | 'level-menu';

function getClassEmblemStyle(classId: string): {
  bg: string;
  text: string;
  glyph: 'shield' | 'sparkles' | 'swords' | 'book';
} {
  if (
    classId.includes('paladin') ||
    classId.includes('cleric') ||
    classId.includes('champion')
  ) {
    return { bg: 'bg-amber-100 border-amber-300 dark:bg-amber-950/60 dark:border-amber-700', text: 'text-amber-700 dark:text-amber-300', glyph: 'shield' };
  }
  if (
    classId.includes('wizard') ||
    classId.includes('sorcerer') ||
    classId.includes('warlock') ||
    classId.includes('magus') ||
    classId.includes('kineticist')
  ) {
    return { bg: 'bg-sky-100 border-sky-300 dark:bg-sky-950/60 dark:border-sky-700', text: 'text-sky-700 dark:text-sky-300', glyph: 'sparkles' };
  }
  if (
    classId.includes('bard') ||
    classId.includes('artificer') ||
    classId.includes('alchemist')
  ) {
    return { bg: 'bg-violet-100 border-violet-300 dark:bg-violet-950/60 dark:border-violet-700', text: 'text-violet-700 dark:text-violet-300', glyph: 'book' };
  }
  if (
    classId.includes('rogue') ||
    classId.includes('druid') ||
    classId.includes('ranger') ||
    classId.includes('monk')
  ) {
    return { bg: 'bg-emerald-100 border-emerald-300 dark:bg-emerald-950/60 dark:border-emerald-700', text: 'text-emerald-700 dark:text-emerald-300', glyph: 'swords' };
  }
  return { bg: 'bg-rose-100 border-rose-300 dark:bg-rose-950/60 dark:border-rose-700', text: 'text-rose-700 dark:text-rose-300', glyph: 'swords' };
}

function ClassEmblem({ classId }: { classId: string }) {
  const style = getClassEmblemStyle(classId);
  return (
    <div
      className={`w-11 h-11 rounded-lg border flex items-center justify-center shrink-0 ${style.bg} ${style.text}`}
    >
      {style.glyph === 'shield' ? (
        <Shield className="w-6 h-6" />
      ) : style.glyph === 'sparkles' ? (
        <Sparkles className="w-6 h-6" />
      ) : style.glyph === 'book' ? (
        <BookOpen className="w-6 h-6" />
      ) : (
        <Swords className="w-6 h-6" />
      )}
    </div>
  );
}

export const LevelUpWorkspace: React.FC<LevelUpWorkspaceProps> = ({
  isOpen,
  character,
  onClose,
  onConfirmLevelUp,
}) => {
  const [stage, setStage] = useState<LevelUpStage>('choose-path');
  const [selectedClassId, setSelectedClassId] = useState<string>('');
  const [isNewClass, setIsNewClass] = useState<boolean>(false);
  const [allowPrereqOverride, setAllowPrereqOverride] = useState<boolean>(false);

  // D&D Beyond Class sub-tab & accordions
  const [classSubTab, setClassSubTab] = useState<'features' | 'spells'>('features');
  const [expandedFeatureIds, setExpandedFeatureIds] = useState<Record<string, boolean>>({});
  const [showHigherLevels, setShowHigherLevels] = useState<boolean>(false);
  const [showManageHpModal, setShowManageHpModal] = useState<boolean>(false);
  const [showChoicesModal, setShowChoicesModal] = useState<boolean>(false);
  const [focusedChoiceSection, setFocusedChoiceSection] = useState<LevelChoiceKind | 'all'>('all');

  // Level-Up Selection State
  const [hpMode, setHpMode] = useState<'fixed' | 'rolled'>('fixed');
  const [rolledHitDieValue, setRolledHitDieValue] = useState<number>(6);
  const [subclassId, setSubclassId] = useState<string>('');
  const [subclassSearch, setSubclassSearch] = useState<string>('');
  const [subclassSourceFilter, setSubclassSourceFilter] = useState<string>('all');
  const [asiOrFeatMode, setAsiOrFeatMode] = useState<'asi' | 'feat'>('asi');
  const [asiPrimary, setAsiPrimary] = useState<AbilityKey>('str');
  const [asiSecondary, setAsiSecondary] = useState<AbilityKey>('str');
  const [pf2eAbilityBoosts, setPf2eAbilityBoosts] = useState<AbilityKey[]>([]);
  const [selectedFeatId, setSelectedFeatId] = useState<string>('');
  const [featSearch, setFeatSearch] = useState<string>('');
  const [selectedFightingStyleId, setSelectedFightingStyleId] = useState<string>('');
  const [selectedWeaponMasteryIds, setSelectedWeaponMasteryIds] = useState<string[]>([]);
  const [selectedMulticlassSkillId, setSelectedMulticlassSkillId] = useState<string>('');
  const [spellsToAdd, setSpellsToAdd] = useState<string[]>([]);
  const [spellSearch, setSpellSearch] = useState<string>('');
  const [spellToRemoveName, setSpellToRemoveName] = useState<string>('');
  const [languagesToAdd, setLanguagesToAdd] = useState<string[]>([]);
  const [intAdjustment, setIntAdjustment] = useState<number>(0);
  const [homebrewSpells, setHomebrewSpells] = useState<SpellEntry[]>([]);
  const [quickD20Result, setQuickD20Result] = useState<number | null>(null);

  const currentClassLevels = useMemo(
    () => getCharacterClassLevels(character),
    [character]
  );

  const enabledBookIdSet = useMemo(() => {
    const ids = character.builderConfig?.preferences.enabledBookIds;
    return ids && ids.length > 0 ? new Set(ids) : null;
  }, [character.builderConfig?.preferences.enabledBookIds]);

  const systemClasses = useMemo(() => {
    const all = CLASS_OPTIONS.filter((c) => c.system === character.system);
    if (!enabledBookIdSet) return all;
    const filtered = all.filter((c) => !c.bookId || enabledBookIdSet.has(c.bookId));
    return filtered.length > 0 ? filtered : all;
  }, [character.system, enabledBookIdSet]);

  // Reset state whenever opened for a character
  useEffect(() => {
    if (!isOpen) return;
    const primary = currentClassLevels[0];
    setStage('choose-path');
    setSelectedClassId(primary?.classId ?? systemClasses[0]?.id ?? '');
    setIsNewClass(false);
    setAllowPrereqOverride(false);
    setClassSubTab('features');
    setExpandedFeatureIds({});
    setShowHigherLevels(false);
    setShowManageHpModal(false);
    setShowChoicesModal(false);
    setFocusedChoiceSection('all');
    setHpMode(character.builderConfig?.preferences.hpMode ?? 'fixed');
    setRolledHitDieValue(Math.floor((primary?.hitDie ?? 8) / 2) + 1);
    setSubclassId('');
    setSubclassSearch('');
    setSubclassSourceFilter('all');
    setAsiOrFeatMode(character.system === 'pf2e' ? 'feat' : 'asi');
    setAsiPrimary(character.castingAbility ?? 'str');
    setAsiSecondary(character.castingAbility ?? 'str');
    const defaultPf2eBoosts = Array.from(
      new Set<AbilityKey>([
        character.castingAbility ?? 'str',
        'con',
        'dex',
        'wis',
        'str',
        'int',
        'cha',
      ])
    ).slice(0, 4);
    setPf2eAbilityBoosts(defaultPf2eBoosts);
    setSelectedFeatId('');
    setFeatSearch('');
    setSelectedFightingStyleId('');
    setSelectedWeaponMasteryIds([]);
    setSelectedMulticlassSkillId('');
    setSpellsToAdd([]);
    setSpellSearch('');
    setSpellToRemoveName('');
    setLanguagesToAdd([]);
    setIntAdjustment(0);
    setQuickD20Result(null);
  }, [isOpen, character.id]);

  // Load matching Homebrew spells if available
  useEffect(() => {
    if (!isOpen) return;
    fetch('/api/homebrew?category=Spell')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.items)) {
          const converted: SpellEntry[] = (data.items as HomebrewEntry[]).map(
            (hb) => ({
              id: hb.id,
              name: hb.title,
              baseLevel: Number(hb.levelOrCr.match(/\d+/)?.[0] ?? 1),
              school: 'Homebrew',
              castingTime: '1 Action',
              range: '60 ft',
              areaType: 'single',
              saveType: 'DEX',
              damageDice: hb.damageDice || '2d6',
              damageType: 'arcane',
              description: hb.summary,
              system: hb.system,
            })
          );
          setHomebrewSpells(converted);
        }
      })
      .catch(() => {});
  }, [isOpen]);

  const multiclassChecks = useMemo(
    () =>
      systemClasses.map((cls) => evaluateMulticlassEligibility(character, cls)),
    [systemClasses, character]
  );

  const activeTargetClassId =
    selectedClassId || currentClassLevels[0]?.classId || systemClasses[0]?.id || '';

  const preview = useMemo(
    () => getLevelUpPreview(character, activeTargetClassId, isNewClass),
    [character, activeTargetClassId, isNewClass]
  );

  const choiceKinds = useMemo(
    () => new Set(preview.choiceFeatures.map((f) => f.choiceKind)),
    [preview.choiceFeatures]
  );

  const availableSubclasses = useMemo(() => {
    const all = SUBCLASS_OPTIONS.filter(
      (s) => s.classId === preview.targetClass.id && s.system === character.system
    );
    if (!enabledBookIdSet) return all;
    const filtered = all.filter((s) => !s.bookId || enabledBookIdSet.has(s.bookId));
    return filtered.length > 0 ? filtered : all;
  }, [preview.targetClass.id, character.system, enabledBookIdSet]);

  const subclassSourceOptions = useMemo(() => {
    const map = new Map<string, { id: string; code: string; title: string; count: number }>();
    for (const sub of availableSubclasses) {
      const key = sub.bookId || 'other';
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(key, {
          id: key,
          code: sub.sourceCode,
          title: sub.sourceBook,
          count: 1,
        });
      }
    }
    return Array.from(map.values());
  }, [availableSubclasses]);

  const filteredSubclasses = useMemo(() => {
    const q = subclassSearch.trim().toLowerCase();
    return availableSubclasses.filter((sub) => {
      if (subclassSourceFilter !== 'all' && sub.bookId !== subclassSourceFilter) {
        return false;
      }
      if (!q) return true;
      const hay = [
        sub.name,
        sub.sourceBook,
        sub.sourceCode,
        sub.summary,
        ...sub.features.map((f) => `${f.name} ${f.summary}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [availableSubclasses, subclassSearch, subclassSourceFilter]);

  const availableFeats = useMemo(
    () => FEAT_OPTIONS.filter((f) => f.systems.includes(character.system)),
    [character.system]
  );

  const filteredFeats = useMemo(() => {
    const q = featSearch.trim().toLowerCase();
    if (!q) return availableFeats;
    return availableFeats.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.summary.toLowerCase().includes(q) ||
        (f.sourceBook ?? '').toLowerCase().includes(q)
    );
  }, [availableFeats, featSearch]);

  const availableNewSpells = useMemo(() => {
    const existingNames = new Set(character.spells.map((s) => s.name));
    const pool: Omit<SpellEntry, 'id'>[] = [
      ...preview.targetClass.startingSpells,
      ...SPELL_CATALOG.filter((s) => s.system === character.system),
      ...homebrewSpells.filter((s) => s.system === character.system),
    ];
    const deduped: Omit<SpellEntry, 'id'>[] = [];
    const seen = new Set<string>();
    for (const sp of pool) {
      if (!existingNames.has(sp.name) && !seen.has(sp.name)) {
        seen.add(sp.name);
        deduped.push(sp);
      }
    }
    return deduped;
  }, [character.spells, character.system, preview.targetClass.startingSpells, homebrewSpells]);

  const filteredNewSpells = useMemo(() => {
    const q = spellSearch.trim().toLowerCase();
    if (!q) return availableNewSpells;
    return availableNewSpells.filter(
      (sp) =>
        sp.name.toLowerCase().includes(q) ||
        sp.school.toLowerCase().includes(q) ||
        sp.description.toLowerCase().includes(q) ||
        (sp.sourceBook ?? '').toLowerCase().includes(q)
    );
  }, [availableNewSpells, spellSearch]);

  const isPf2eBoostLevel =
    character.system === 'pf2e' && preview.newTotalLevel % 5 === 0;

  const currentSelection: LevelUpSelection = useMemo(
    () => ({
      targetClassId: activeTargetClassId,
      isNewClass,
      hpMode: character.system === 'pf2e' ? 'fixed' : hpMode,
      rolledHitDieValue,
      subclassId: choiceKinds.has('subclass') ? subclassId || undefined : undefined,
      asiOrFeatMode: choiceKinds.has('asi-feat') ? asiOrFeatMode : undefined,
      asiPrimary: choiceKinds.has('asi-feat') ? asiPrimary : undefined,
      asiSecondary: choiceKinds.has('asi-feat') ? asiSecondary : undefined,
      pf2eAbilityBoosts: isPf2eBoostLevel ? pf2eAbilityBoosts : undefined,
      selectedFeatId:
        choiceKinds.has('asi-feat') && asiOrFeatMode === 'feat'
          ? selectedFeatId || undefined
          : undefined,
      selectedFightingStyleId: choiceKinds.has('fighting-style')
        ? selectedFightingStyleId || undefined
        : undefined,
      selectedWeaponMasteryIds: choiceKinds.has('weapon-mastery')
        ? selectedWeaponMasteryIds
        : undefined,
      selectedMulticlassSkillId: choiceKinds.has('multiclass-skill')
        ? selectedMulticlassSkillId || undefined
        : undefined,
      spellsToAdd: choiceKinds.has('spells') ? spellsToAdd : undefined,
      spellToRemoveName:
        choiceKinds.has('spells') && spellToRemoveName
          ? spellToRemoveName
          : undefined,
      homebrewSpells,
      languagesToAdd,
      manualAbilityDeltas: intAdjustment !== 0 ? { int: intAdjustment } : undefined,
    }),
    [
      activeTargetClassId,
      isNewClass,
      character.system,
      hpMode,
      rolledHitDieValue,
      choiceKinds,
      subclassId,
      asiOrFeatMode,
      asiPrimary,
      asiSecondary,
      isPf2eBoostLevel,
      pf2eAbilityBoosts,
      selectedFeatId,
      selectedFightingStyleId,
      selectedWeaponMasteryIds,
      selectedMulticlassSkillId,
      spellsToAdd,
      spellToRemoveName,
      homebrewSpells,
      languagesToAdd,
      intAdjustment,
    ]
  );

  const projectedSheet = useMemo(
    () => applyLevelUp(character, currentSelection),
    [character, currentSelection]
  );

  const levelUpLangStatus = useMemo(
    () => computeLevelUpLanguageStatus(character, projectedSheet.abilities.int),
    [character, projectedSheet.abilities.int]
  );

  const systemLanguageCatalog = useMemo(
    () => getLanguageCatalogForSystem(character.system),
    [character.system]
  );

  // Immediately trim newly chosen level-up languages if INT is edited downward
  useEffect(() => {
    setLanguagesToAdd((prev) => {
      const valid = prev.filter(
        (lang) => !levelUpLangStatus.existingLanguages.includes(lang)
      );
      const clamped = valid.slice(0, levelUpLangStatus.availableNewSlots);
      if (
        clamped.length === prev.length &&
        clamped.every((v, idx) => v === prev[idx])
      ) {
        return prev;
      }
      return clamped;
    });
  }, [levelUpLangStatus.availableNewSlots, levelUpLangStatus.existingLanguages]);

  function toggleLevelUpLanguage(lang: string) {
    if (levelUpLangStatus.existingLanguages.includes(lang)) return;
    setLanguagesToAdd((prev) => {
      if (prev.includes(lang)) {
        return prev.filter((l) => l !== lang);
      }
      if (prev.length >= levelUpLangStatus.availableNewSlots) return prev;
      return [...prev, lang];
    });
  }

  const projectedAc = useMemo(
    () => calculateArmorClass(projectedSheet),
    [projectedSheet]
  );
  const projectedSpellStats = useMemo(
    () => calculateSpellcastingStats(projectedSheet),
    [projectedSheet]
  );

  if (!isOpen) return null;

  function isFeatureChoiceResolved(kind?: LevelChoiceKind): boolean {
    if (!kind) return true;
    switch (kind) {
      case 'asi-feat':
        return asiOrFeatMode === 'asi' ? Boolean(asiPrimary) : Boolean(selectedFeatId);
      case 'subclass':
        return Boolean(subclassId);
      case 'fighting-style':
        return Boolean(selectedFightingStyleId);
      case 'weapon-mastery':
        return selectedWeaponMasteryIds.length > 0;
      case 'multiclass-skill':
        return Boolean(selectedMulticlassSkillId);
      case 'spells':
        return spellsToAdd.length > 0 || Boolean(spellToRemoveName);
      case 'pf2e-dedication':
        return true;
      default:
        return true;
    }
  }

  const unresolvedChoicesCount = preview.choiceFeatures.filter(
    (f) => !isFeatureChoiceResolved(f.choiceKind)
  ).length;

  function enterLevelMenu(classId: string, addingNew: boolean) {
    const cls = systemClasses.find((c) => c.id === classId) ?? systemClasses[0];
    setSelectedClassId(cls.id);
    setIsNewClass(addingNew);
    setRolledHitDieValue(Math.floor(cls.hitDie / 2) + 1);
    setSubclassId('');
    setSubclassSearch('');
    setSubclassSourceFilter('all');
    setSelectedFeatId('');
    setSelectedFightingStyleId('');
    setSelectedWeaponMasteryIds([]);
    setSelectedMulticlassSkillId('');
    setSpellsToAdd([]);
    setSpellToRemoveName('');
    setClassSubTab('features');
    setStage('level-menu');

    // Compute whether this level has choices; if so, pre-populate sensible defaults
    const nextPreview = getLevelUpPreview(character, cls.id, addingNew);
    setAsiOrFeatMode(character.system === 'pf2e' ? 'feat' : 'asi');
    setAsiPrimary(cls.keyAbility);
    setAsiSecondary(cls.keyAbility);
    setPf2eAbilityBoosts(
      Array.from(
        new Set<AbilityKey>([
          cls.keyAbility,
          'con',
          'dex',
          'wis',
          'str',
          'int',
          'cha',
        ])
      ).slice(0, 4)
    );
    if (nextPreview.choiceFeatures.length > 0) {
      // Surface the pop-up window when entering a level with choices so the user immediately sees all available changes
      setFocusedChoiceSection('all');
      setShowChoicesModal(true);
    } else {
      setShowChoicesModal(false);
    }
  }

  function openChoicesPopup(section: LevelChoiceKind | 'all' = 'all') {
    setFocusedChoiceSection(section);
    setShowChoicesModal(true);
  }

  function toggleWeaponMastery(id: string) {
    setSelectedWeaponMasteryIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < 2
          ? [...prev, id]
          : [prev[1], id]
    );
  }

  function toggleSpellToAdd(name: string) {
    setSpellsToAdd((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]
    );
  }

  function handleConfirm() {
    onConfirmLevelUp(projectedSheet);
    onClose();
  }

  const atMaxLevel = character.level >= 20;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Character Level Up"
      className="fixed inset-0 z-50 flex flex-col bg-[#F5F6F8] dark:bg-slate-950 text-slate-900 dark:text-slate-100"
    >
      {/* D&D Beyond Dark Top Brand Header (#1C1F22) */}
      <header className="bg-[#1C1F22] text-white border-b border-black/40 px-3 sm:px-6 py-2.5 sm:py-3 pt-safe shrink-0">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Level Up"
              className="w-11 h-11 sm:w-9 sm:h-9 rounded-md flex items-center justify-center text-slate-200 hover:bg-white/10 transition-colors shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-semibold tracking-tight truncate">
                <span className="hidden sm:inline">Character Level Up — </span>
                {character.name}
              </div>
              <div className="text-xs text-slate-400 truncate">
                {SYSTEM_LABELS[character.system]} · Lvl {character.level} →{' '}
                {Math.min(20, character.level + 1)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {stage === 'level-menu' && !atMaxLevel && (
              <button
                type="button"
                onClick={handleConfirm}
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs sm:text-sm font-semibold uppercase tracking-wide whitespace-nowrap transition-colors"
              >
                <Check className="w-4 h-4" />
                <span className="hidden sm:inline">Confirm Level Up</span>
                <span className="sm:hidden">Confirm</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* D&D Beyond Secondary Step Navigation Strip (#1A1820 with Sky-Blue Active Underline) */}
      <nav
        aria-label="Level Up Steps"
        className="bg-[#1A1820] text-slate-300 border-b border-black/30 px-3 sm:px-6 shrink-0"
      >
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-2 sm:gap-4 h-12">
          <button
            type="button"
            onClick={() => {
              if (stage === 'level-menu') setShowManageHpModal(true);
            }}
            aria-label="Manage HP Preferences"
            className="w-10 h-10 sm:w-9 sm:h-9 rounded flex items-center justify-center text-slate-200 hover:bg-white/10 transition-colors shrink-0"
          >
            <Settings className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-5 sm:gap-8 overflow-x-auto no-scrollbar h-full">
            <button
              type="button"
              onClick={() => setStage('choose-path')}
              className={`relative h-full flex items-center text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors ${
                stage === 'choose-path'
                  ? 'text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              1. LEVEL PATH
              {stage === 'choose-path' && (
                <span className="absolute bottom-0 inset-x-0 h-[3px] bg-[#D99A32]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setStage('select-multiclass')}
              className={`relative h-full flex items-center text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors ${
                stage === 'select-multiclass'
                  ? 'text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              2. MULTICLASS
              {stage === 'select-multiclass' && (
                <span className="absolute bottom-0 inset-x-0 h-[3px] bg-[#D99A32]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setStage('level-menu')}
              className={`relative h-full flex items-center text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors ${
                stage === 'level-menu'
                  ? 'text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              3. CLASS &amp; CHOICES
              {stage === 'level-menu' && (
                <span className="absolute bottom-0 inset-x-0 h-[3px] bg-[#D99A32]" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Return to Character Sheet"
            className="w-9 h-9 rounded border border-slate-500/70 flex items-center justify-center text-slate-200 hover:bg-white/10 transition-colors shrink-0"
          >
            <UserCheck className="w-4 h-4" />
          </button>
        </div>
      </nav>

      {/* Main Scrollable Content Canvas */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
        <div className="max-w-[920px] mx-auto space-y-6">
          {atMaxLevel ? (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-center space-y-3">
              <h2 className="font-display text-xl font-semibold">
                Maximum Level Reached (Level 20)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {character.name} has already reached Level 20 in {SYSTEM_SHORT_LABELS[character.system]}.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] px-5 py-2 rounded bg-[#D99A32] text-[#111014] text-sm font-semibold"
              >
                Return to Sheet
              </button>
            </div>
          ) : (
            <>
              {/* STAGE 1: STRAIGHT LEVEL UP PATH (CONTINUE CURRENT CLASS VS ADD NEW CLASS) */}
              {stage === 'choose-path' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                      Advance {character.name} to Level {character.level + 1}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      Choose whether to continue advancing an existing class or add a new class using{' '}
                      {SYSTEM_LABELS[character.system]} multiclass rules.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Option 1: Continue Current Class */}
                    <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 shadow-xs">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-wide text-[#63A636]">
                            Primary Advancement
                          </span>
                          <span className="font-mono-tabular text-xs text-slate-500">
                            Level {character.level} → {character.level + 1}
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                          Continue Current Class
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          View next-level HP, spell slot progression, and class features. Any new feats, ASIs, subclasses, or spell swaps will open in a choice pop-up.
                        </p>

                        <div className="space-y-2.5 pt-2">
                          {currentClassLevels.map((cl) => {
                            const nextLvlPreview = getLevelUpPreview(
                              character,
                              cl.classId,
                              false
                            );
                            return (
                              <button
                                key={cl.classId}
                                type="button"
                                onClick={() => enterLevelMenu(cl.classId, false)}
                                className="w-full text-left rounded-lg border border-[#D99A32] bg-sky-50/40 dark:bg-sky-950/20 hover:bg-sky-50 dark:hover:bg-sky-950/40 p-3.5 transition-colors flex items-center justify-between gap-3"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <ClassEmblem classId={cl.classId} />
                                  <div className="min-w-0">
                                    <div className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">
                                      Continue {cl.className}
                                    </div>
                                    <div className="text-xs text-slate-600 dark:text-slate-400 font-mono-tabular">
                                      Class Lvl {cl.level} → {cl.level + 1} · d{cl.hitDie} · +
                                      {nextLvlPreview.fixedHpGain} Fixed HP
                                    </div>
                                    {nextLvlPreview.choiceFeatures.length > 0 && (
                                      <div className="text-xs font-medium text-[#D99A32] mt-0.5">
                                        {nextLvlPreview.choiceFeatures.length} Level-Up{' '}
                                        {nextLvlPreview.choiceFeatures.length === 1
                                          ? 'Choice'
                                          : 'Choices'}{' '}
                                        Available
                                      </div>
                                    )}
                                  </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-[#D99A32] shrink-0" />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Option 2: Add a New Class (Multiclass) */}
                    <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 shadow-xs">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-wide text-[#D99A32]">
                            Multiclassing
                          </span>
                          <span className="text-xs text-slate-500">
                            {SYSTEM_SHORT_LABELS[character.system]} Rules
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                          Add a New Class
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {character.system === 'pf2e'
                            ? 'Select a Pathfinder 2e Multiclass Archetype Dedication to gain cross-class feats and proficiencies.'
                            : character.system === 'pf1e'
                              ? 'Add Level 1 of a new class with stacked Pathfinder 1e Base Attack Bonus, Base Saves, and class skills.'
                              : 'Check official ability prerequisites, apply multiclass armor/weapon/skill proficiencies, and stack combined spell slots.'}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setStage('select-multiclass')}
                        className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-semibold transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                        Add Another Class
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 2A: MULTICLASS CLASS LIST WITH OFFICIAL MULTICLASS RULES */}
              {stage === 'select-multiclass' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                        Select a New Class ({SYSTEM_SHORT_LABELS[character.system]} Multiclass)
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                        Official multiclass prerequisites, proficiencies gained, and spellcaster slot stacking are applied automatically when you proceed.
                      </p>
                    </div>

                    <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={allowPrereqOverride}
                        onChange={(e) => setAllowPrereqOverride(e.target.checked)}
                        className="rounded border-slate-300 text-[#D99A32] focus:ring-[#D99A32]"
                      />
                      <span>GM Override Prerequisites</span>
                    </label>
                  </div>

                  <div className="space-y-3">
                    {multiclassChecks.map((check) => {
                      const canPick =
                        !check.alreadyHasClass &&
                        (check.prereqMet || allowPrereqOverride);
                      return (
                        <div
                          key={check.classOption.id}
                          className={`rounded-lg border bg-white dark:bg-slate-900 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                            canPick
                              ? 'border-slate-200 dark:border-slate-800 hover:border-[#D99A32]'
                              : 'border-slate-200/80 dark:border-slate-800/70 opacity-80'
                          }`}
                        >
                          <div className="flex items-start gap-3.5 min-w-0">
                            <ClassEmblem classId={check.classOption.id} />
                            <div className="space-y-1 min-w-0">
                              <div className="flex flex-wrap items-baseline gap-2">
                                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                                  {check.classOption.name}
                                </h3>
                                <span className="font-mono-tabular text-xs text-slate-500">
                                  {check.classOption.sourceCode} · Hit Die d{check.classOption.hitDie} · Key{' '}
                                  {SYSTEM_ABILITY_LABELS[check.classOption.keyAbility]}
                                  {character.system !== 'pf1e' && check.classOption.subclassLabel
                                    ? ` · ${check.classOption.subclassLabel}`
                                    : ''}
                                </span>
                              </div>

                              <div
                                className={`text-xs font-medium ${
                                  check.alreadyHasClass
                                    ? 'text-slate-500'
                                    : check.prereqMet
                                      ? 'text-[#63A636]'
                                      : 'text-amber-700 dark:text-amber-400'
                                }`}
                              >
                                {check.alreadyHasClass
                                  ? 'Already an active class on this character'
                                  : check.prereqReason}
                              </div>

                              <div className="text-xs text-slate-600 dark:text-slate-300">
                                <strong className="text-slate-800 dark:text-slate-200">
                                  Multiclass Proficiencies:
                                </strong>{' '}
                                {check.rule.proficienciesGained.join(' · ')}
                              </div>

                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                {check.rule.notes}
                              </p>
                            </div>
                          </div>

                          <div className="shrink-0">
                            {check.alreadyHasClass ? (
                              <button
                                type="button"
                                onClick={() =>
                                  enterLevelMenu(check.classOption.id, false)
                                }
                                className="min-h-[38px] px-4 py-1.5 rounded border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                              >
                                Advance Existing
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={!canPick}
                                onClick={() =>
                                  enterLevelMenu(check.classOption.id, true)
                                }
                                className="min-h-[38px] px-4 py-1.5 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold uppercase tracking-wide disabled:opacity-40 whitespace-nowrap"
                              >
                                Add {check.classOption.name.split(' ')[0]}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STAGE 2B: D&D BEYOND-STYLED LEVEL UP MENU */}
              {stage === 'level-menu' && (
                <div className="space-y-5">
                  {/* Hit Dice & MANAGE HP Strip (Matches D&D Beyond Screenshot Top Strip) */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-sm text-slate-700 dark:text-slate-200">
                        <span className="font-semibold">Max Hit Points:</span>{' '}
                        <span className="font-mono-tabular font-semibold text-slate-900 dark:text-white">
                          {character.hp.max} → {projectedSheet.hp.max}
                        </span>{' '}
                        <span className="font-mono-tabular text-xs text-[#63A636] font-semibold">
                          (+{projectedSheet.hp.max - character.hp.max} HP)
                        </span>
                      </div>
                      <div className="text-sm text-slate-700 dark:text-slate-200">
                        <span className="font-semibold">Hit Dice:</span>{' '}
                        <span className="font-mono-tabular">
                          {preview.hitDiceLabelAfter}
                        </span>{' '}
                        <span className="text-xs text-slate-500">
                          · {hpMode === 'fixed' ? 'Fixed Average' : `Rolled ${rolledHitDieValue} on d${preview.hitDie}`}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowManageHpModal(true)}
                      className="min-h-[40px] px-5 py-2 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold uppercase tracking-wider shadow-xs whitespace-nowrap transition-colors"
                    >
                      MANAGE HP
                    </button>
                  </div>

                  {/* Next-Level Stat Comparison Bar */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-4 text-xs">
                    <div>
                      <div className="text-slate-500 dark:text-slate-400">Character Level</div>
                      <div className="font-mono-tabular text-base font-semibold mt-0.5">
                        {character.level} → {projectedSheet.level}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500 dark:text-slate-400">Proficiency / BAB</div>
                      <div className="font-mono-tabular text-base font-semibold mt-0.5">
                        {preview.oldProfLabel} → {preview.newProfLabel}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500 dark:text-slate-400">Armor Class</div>
                      <div className="font-mono-tabular text-base font-semibold mt-0.5">
                        {calculateArmorClass(character).standard} → {projectedAc.standard}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500 dark:text-slate-400">Spell Save DC</div>
                      <div className="font-mono-tabular text-base font-semibold mt-0.5">
                        {calculateSpellcastingStats(character).spellSaveDc} →{' '}
                        {projectedSpellStats.spellSaveDc}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500 dark:text-slate-400">
                        Languages (INT {projectedSheet.abilities.int})
                      </div>
                      <div className="font-mono-tabular text-base font-semibold mt-0.5">
                        {projectedSheet.languages?.length ??
                          levelUpLangStatus.existingLanguages.length}{' '}
                        / {levelUpLangStatus.projectedCap.totalMaxLanguages}
                        {levelUpLangStatus.capDelta > 0 && (
                          <span className="ml-1 text-xs text-[#63A636]">
                            (+{levelUpLangStatus.capDelta})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* D&D Beyond Class Header + CLASS FEATURES / SPELLS Sub-Tabs */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <ClassEmblem classId={preview.targetClass.id} />
                        <div>
                          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 leading-tight">
                            {preview.targetClass.name}
                          </h2>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {preview.isPf2eDedication
                              ? 'Multiclass Archetype Dedication'
                              : preview.isNewClass
                                ? 'New Multiclass Added (Level 1)'
                                : `Advancing to Class Level ${preview.newClassLevel}`}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                          Level
                        </span>
                        <div className="min-w-[68px] h-10 px-3 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono-tabular text-sm font-semibold flex items-center justify-center">
                          {preview.newClassLevel}
                        </div>
                        <button
                          type="button"
                          aria-label="Change Level Up Class"
                          onClick={() => setStage('choose-path')}
                          className="w-8 h-8 rounded flex items-center justify-center text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                          title="Choose a different class"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Sub-Tabs Row: CLASS FEATURES (Green Active Underline) | SPELLS */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-0.5">
                      <div className="flex items-center gap-6">
                        <button
                          type="button"
                          onClick={() => setClassSubTab('features')}
                          className={`pb-2.5 text-xs sm:text-sm font-bold uppercase tracking-wide inline-flex items-center gap-1.5 border-b-[3px] transition-colors whitespace-nowrap ${
                            classSubTab === 'features'
                              ? 'border-[#63A636] text-slate-900 dark:text-white'
                              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                          }`}
                        >
                          <span>CLASS FEATURES</span>
                          {classSubTab === 'features' ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setClassSubTab('spells')}
                          className={`pb-2.5 text-xs sm:text-sm font-bold uppercase tracking-wide inline-flex items-center gap-1.5 border-b-[3px] transition-colors whitespace-nowrap ${
                            classSubTab === 'spells'
                              ? 'border-[#63A636] text-slate-900 dark:text-white'
                              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                          }`}
                        >
                          <span>SPELLS</span>
                          {classSubTab === 'spells' ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      {preview.choiceFeatures.length > 0 && (
                        <button
                          type="button"
                          onClick={() => openChoicesPopup('all')}
                          className="mb-2 min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold whitespace-nowrap"
                        >
                          <AlertCircle className="w-3.5 h-3.5" />
                          {unresolvedChoicesCount > 0
                            ? `Select Level Choices (${unresolvedChoicesCount} Pending)`
                            : 'Review Selected Choices'}
                        </button>
                      )}
                    </div>

                    {/* CLASS FEATURES ACCORDION STACK (D&D Beyond Signature Style) */}
                    {classSubTab === 'features' && (
                      <div className="space-y-3.5 pt-1">
                        {preview.unlockedFeatures.map((feat) => {
                          const hasChoice = Boolean(feat.choiceKind);
                          const resolved = isFeatureChoiceResolved(feat.choiceKind);
                          const expanded = Boolean(expandedFeatureIds[feat.id]);

                          return (
                            <div
                              key={feat.id}
                              className={`relative rounded border transition-all ${
                                hasChoice && !resolved
                                  ? 'border-[#D99A32] ring-2 ring-[#D99A32]/15 bg-white dark:bg-slate-950'
                                  : hasChoice && resolved
                                    ? 'border-[#63A636] bg-white dark:bg-slate-950'
                                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1A1820]'
                              }`}
                            >
                              {/* Iconic D&D Beyond Blue `!` Choice Indicator Badge */}
                              {hasChoice && (
                                <span
                                  aria-hidden="true"
                                  className={`absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-xs ${
                                    resolved ? 'bg-[#63A636]' : 'bg-[#D99A32]'
                                  }`}
                                >
                                  {resolved ? <Check className="w-3.5 h-3.5" /> : '!'}
                                </span>
                              )}

                              <button
                                type="button"
                                onClick={() => {
                                  if (hasChoice && feat.choiceKind) {
                                    openChoicesPopup(feat.choiceKind);
                                  } else {
                                    setExpandedFeatureIds((prev) => ({
                                      ...prev,
                                      [feat.id]: !prev[feat.id],
                                    }));
                                  }
                                }}
                                className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3"
                              >
                                <div className="min-w-0">
                                  <div className="font-semibold text-base text-slate-900 dark:text-slate-100">
                                    {feat.name}
                                  </div>
                                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                    {hasChoice ? (
                                      <>
                                        <span
                                          className={
                                            resolved
                                              ? 'text-[#63A636] font-medium'
                                              : 'text-[#D99A32] font-medium'
                                          }
                                        >
                                          {resolved
                                            ? 'Choice Selected'
                                            : `${feat.choiceCount ?? 1} ${
                                                (feat.choiceCount ?? 1) === 1
                                                  ? 'Choice'
                                                  : 'Choices'
                                              }`}
                                        </span>{' '}
                                        · Level {feat.level}
                                      </>
                                    ) : (
                                      `Level ${feat.level}`
                                    )}
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  {hasChoice && (
                                    <span className="text-xs font-semibold text-[#D99A32] hidden sm:inline">
                                      {resolved ? 'Edit Choice' : 'Choose'}
                                    </span>
                                  )}
                                  {expanded ? (
                                    <ChevronUp className="w-4 h-4 text-slate-500" />
                                  ) : (
                                    <ChevronDown className="w-4 h-4 text-slate-500" />
                                  )}
                                </div>
                              </button>

                              {(expanded || !hasChoice) && (
                                <div className="px-4 pb-3.5 pt-0 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800/80 pt-2.5">
                                  {feat.summary}
                                </div>
                              )}
                            </div>
                          );
                        })}

                        {/* Real-Time Intelligence & Languages Known Card */}
                        {(() => {
                          const openLangSlots = Math.max(
                            0,
                            levelUpLangStatus.availableNewSlots -
                              languagesToAdd.length
                          );
                          const hasLangUnlock =
                            levelUpLangStatus.availableNewSlots > 0;
                          const langResolved = openLangSlots === 0;
                          return (
                            <div
                              className={`relative rounded border transition-all p-4 space-y-3 ${
                                hasLangUnlock && !langResolved
                                  ? 'border-[#D99A32] ring-2 ring-[#D99A32]/15 bg-white dark:bg-slate-950'
                                  : hasLangUnlock && langResolved
                                    ? 'border-[#63A636] bg-white dark:bg-slate-950'
                                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1A1820]'
                              }`}
                            >
                              {hasLangUnlock && (
                                <span
                                  aria-hidden="true"
                                  className={`absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-xs ${
                                    langResolved ? 'bg-[#63A636]' : 'bg-[#D99A32]'
                                  }`}
                                >
                                  {langResolved ? (
                                    <Check className="w-3.5 h-3.5" />
                                  ) : (
                                    '!'
                                  )}
                                </span>
                              )}

                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                  <div className="font-semibold text-base text-slate-900 dark:text-slate-100">
                                    Languages &amp; Intelligence Scaling
                                  </div>
                                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                    {levelUpLangStatus.projectedCap.formulaLabel}
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 text-xs">
                                  <span className="text-slate-500 dark:text-slate-400">
                                    INT Edit:
                                  </span>
                                  <button
                                    type="button"
                                    aria-label="Decrease Level-Up Intelligence Adjustment"
                                    onClick={() =>
                                      setIntAdjustment((v) => Math.max(-4, v - 1))
                                    }
                                    disabled={projectedSheet.abilities.int <= 3}
                                    className="w-7 h-7 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-mono-tabular font-semibold disabled:opacity-40"
                                  >
                                    -
                                  </button>
                                  <span className="font-mono-tabular font-semibold min-w-[74px] text-center">
                                    {projectedSheet.abilities.int} (
                                    {formatSigned(
                                      getAbilityMod(projectedSheet.abilities.int)
                                    )}
                                    )
                                  </span>
                                  <button
                                    type="button"
                                    aria-label="Increase Level-Up Intelligence Adjustment"
                                    onClick={() =>
                                      setIntAdjustment((v) => Math.min(6, v + 1))
                                    }
                                    disabled={projectedSheet.abilities.int >= 24}
                                    className="w-7 h-7 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-mono-tabular font-semibold disabled:opacity-40"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-t border-slate-100 dark:border-slate-800 pt-2.5">
                                <span className="font-mono-tabular text-slate-600 dark:text-slate-300">
                                  Capacity:{' '}
                                  <strong>
                                    {levelUpLangStatus.existingLanguages.length +
                                      languagesToAdd.length}{' '}
                                    / {levelUpLangStatus.projectedCap.totalMaxLanguages}
                                  </strong>{' '}
                                  {levelUpLangStatus.capDelta !== 0 && (
                                    <span
                                      className={
                                        levelUpLangStatus.capDelta > 0
                                          ? 'text-[#63A636] font-semibold'
                                          : 'text-amber-600 dark:text-amber-400 font-semibold'
                                      }
                                    >
                                      (
                                      {levelUpLangStatus.capDelta > 0
                                        ? `+${levelUpLangStatus.capDelta}`
                                        : levelUpLangStatus.capDelta}{' '}
                                      from INT)
                                    </span>
                                  )}
                                </span>
                                {hasLangUnlock && (
                                  <span
                                    className={`font-mono-tabular font-semibold ${
                                      openLangSlots === 0
                                        ? 'text-[#63A636]'
                                        : 'text-[#D99A32]'
                                    }`}
                                  >
                                    {openLangSlots === 0
                                      ? 'All New Language Slots Filled'
                                      : `${openLangSlots} New Language${openLangSlots === 1 ? '' : 's'} Available`}
                                  </span>
                                )}
                              </div>

                              <div className="flex flex-wrap gap-1.5">
                                {systemLanguageCatalog.map((lang) => {
                                  const alreadyKnown =
                                    levelUpLangStatus.existingLanguages.includes(
                                      lang
                                    );
                                  const newlyPicked =
                                    languagesToAdd.includes(lang);
                                  const disabled =
                                    alreadyKnown ||
                                    (!newlyPicked &&
                                      languagesToAdd.length >=
                                        levelUpLangStatus.availableNewSlots);

                                  return (
                                    <button
                                      key={`lvl-lang-${lang}`}
                                      type="button"
                                      disabled={disabled}
                                      onClick={() => toggleLevelUpLanguage(lang)}
                                      className={`min-h-[30px] px-2.5 py-1 rounded border text-xs font-medium transition-colors whitespace-nowrap ${
                                        alreadyKnown
                                          ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-200 dark:text-slate-900 dark:border-slate-200 cursor-default'
                                          : newlyPicked
                                            ? 'bg-[#D99A32] text-[#111014] border-[#D99A32]'
                                            : disabled
                                              ? 'bg-slate-50 dark:bg-[#242129] border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-50'
                                              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#D99A32]'
                                      }`}
                                    >
                                      {lang}
                                      {alreadyKnown ? ' (Known)' : ''}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })()}

                        {/* Available at Higher Levels (N) + */}
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => setShowHigherLevels((v) => !v)}
                            className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-[#D99A32]"
                          >
                            <span>
                              Available at Higher Levels ({preview.higherLevelFeatures.length})
                            </span>
                            <Plus
                              className={`w-4 h-4 text-[#63A636] transition-transform ${
                                showHigherLevels ? 'rotate-45' : ''
                              }`}
                            />
                          </button>

                          {showHigherLevels && (
                            <div className="mt-3 space-y-2 border-t border-slate-200 dark:border-slate-800 pt-3">
                              {preview.higherLevelFeatures.map((hf) => (
                                <div
                                  key={`${hf.id}-${hf.level}`}
                                  className="rounded border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs flex items-baseline justify-between gap-3 bg-slate-50/70 dark:bg-[#1A1820]"
                                >
                                  <div>
                                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                                      {hf.name}
                                    </span>
                                    <span className="text-slate-500 dark:text-slate-400">
                                      {' '}
                                      — {hf.summary}
                                    </span>
                                  </div>
                                  <span className="font-mono-tabular text-slate-500 shrink-0">
                                    Lvl {hf.level}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* + Add Another Class Link (D&D Beyond Signature Blue Link) */}
                        <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                          <button
                            type="button"
                            onClick={() => setStage('select-multiclass')}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D99A32] hover:underline"
                          >
                            <Plus className="w-4 h-4" />
                            Add Another Class
                          </button>
                        </div>
                      </div>
                    )}

                    {/* SPELLS SUB-TAB */}
                    {classSubTab === 'spells' && (
                      <div className="space-y-4 pt-1">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="text-xs text-slate-600 dark:text-slate-300">
                            <strong>Projected Spell Slots:</strong>{' '}
                            {projectedSheet.spellSlots.length > 0
                              ? projectedSheet.spellSlots
                                  .map((s) => `Lvl ${s.level}: ${s.max}`)
                                  .join(' · ')
                              : 'No Spell Slots'}
                          </div>
                          <button
                            type="button"
                            onClick={() => openChoicesPopup('spells')}
                            className="min-h-[34px] px-3 py-1 rounded bg-[#D99A32] text-[#111014] text-xs font-semibold"
                          >
                            Add / Swap Spells Pop-up
                          </button>
                        </div>

                        <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg">
                          {projectedSheet.spells.length === 0 ? (
                            <div className="p-4 text-xs text-slate-500">
                              No spells currently prepared.
                            </div>
                          ) : (
                            projectedSheet.spells.map((sp) => (
                              <div
                                key={sp.id}
                                className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs"
                              >
                                <div>
                                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                                    {sp.name}
                                  </span>{' '}
                                  <span className="text-slate-500">
                                    · {sp.baseLevel === 0 ? 'Cantrip' : `Level ${sp.baseLevel}`} ·{' '}
                                    {sp.school}
                                  </span>
                                </div>
                                <span className="font-mono-tabular text-slate-500">
                                  {sp.castingTime}
                                </span>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* D&D Beyond Dark Bottom Navigation Bar (#242527) */}
      <footer className="bg-[#242527] text-white border-t border-black/40 px-3 sm:px-6 py-2.5 sm:py-3 pb-safe shrink-0">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Quick Roll d20"
              onClick={() => setQuickD20Result(rollDie(20))}
              className="w-11 h-11 rounded-full bg-[#C53131] hover:bg-[#A62626] text-white flex items-center justify-center shadow-md transition-colors shrink-0"
              title="Quick d20 Roll"
            >
              <Dices className="w-5 h-5" />
            </button>
            {quickD20Result !== null && (
              <span className="font-mono-tabular text-xs text-slate-200">
                d20: <strong className="text-white">{quickD20Result}</strong>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (stage === 'level-menu') {
                  setStage(isNewClass ? 'select-multiclass' : 'choose-path');
                } else if (stage === 'select-multiclass') {
                  setStage('choose-path');
                } else {
                  onClose();
                }
              }}
              className="min-h-[44px] sm:min-h-[40px] inline-flex items-center gap-1 px-3.5 sm:px-4 py-2 rounded bg-[#36393D] hover:bg-[#45494E] text-slate-200 text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              PREV
            </button>

            {stage === 'level-menu' && !atMaxLevel && (
              <button
                type="button"
                onClick={handleConfirm}
                className="min-h-[44px] sm:min-h-[40px] inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
              >
                <ArrowUpCircle className="w-4 h-4" />
                <span className="hidden sm:inline">CONFIRM LEVEL {projectedSheet.level}</span>
                <span className="sm:hidden">LEVEL {projectedSheet.level}</span>
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* MANAGE HP POP-UP MODAL */}
      {showManageHpModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Manage Hit Points"
          className="fixed inset-0 z-[60] bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-md rounded-t-2xl sm:rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden pb-safe">
            <div className="bg-[#1C1F22] text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wide">
                Manage Level {projectedSheet.level} Hit Points
              </h3>
              <button
                type="button"
                aria-label="Close Manage HP"
                onClick={() => setShowManageHpModal(false)}
                className="w-9 h-9 inline-flex items-center justify-center rounded text-slate-300 hover:text-white hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              {character.system === 'pf2e' ? (
                <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3.5 text-xs text-slate-600 dark:text-slate-300 space-y-1">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">
                    Pathfinder 2e Fixed Hit Points (+{preview.fixedHpGain} HP)
                  </div>
                  <p>
                    Pathfinder 2e Remaster always grants full Class HP ({preview.hitDie}) + CON modifier ({formatSigned(preview.conMod)}) at every level without rolling hit dice.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setHpMode('fixed')}
                      className={`min-h-[40px] rounded-lg border text-xs font-semibold ${
                        hpMode === 'fixed'
                          ? 'bg-[#D99A32] text-[#111014] border-[#D99A32]'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      Fixed Average (+{preview.fixedHpGain} HP)
                    </button>
                    <button
                      type="button"
                      onClick={() => setHpMode('rolled')}
                      className={`min-h-[40px] rounded-lg border text-xs font-semibold ${
                        hpMode === 'rolled'
                          ? 'bg-[#D99A32] text-[#111014] border-[#D99A32]'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      Roll Hit Die (1d{preview.hitDie})
                    </button>
                  </div>

                  {hpMode === 'rolled' && (
                    <div className="space-y-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                          Rolled 1d{preview.hitDie} Result (CON {formatSigned(preview.conMod)})
                        </span>
                        <button
                          type="button"
                          onClick={() => setRolledHitDieValue(rollDie(preview.hitDie))}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#C53131] text-white text-xs font-semibold"
                        >
                          <Dices className="w-3.5 h-3.5" />
                          Roll 1d{preview.hitDie}
                        </button>
                      </div>
                      <input
                        type="number"
                        min={1}
                        max={preview.hitDie}
                        aria-label="Rolled Hit Die Value"
                        value={rolledHitDieValue}
                        onChange={(e) =>
                          setRolledHitDieValue(
                            Math.max(1, Math.min(preview.hitDie, Number(e.target.value) || 1))
                          )
                        }
                        className="w-full px-3 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono-tabular text-sm"
                      />
                    </div>
                  )}
                </>
              )}

              <div className="text-sm font-mono-tabular flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="text-slate-500">New Max HP:</span>
                <strong className="text-lg text-[#63A636]">
                  {character.hp.max} → {projectedSheet.hp.max}
                </strong>
              </div>

              <button
                type="button"
                onClick={() => setShowManageHpModal(false)}
                className="w-full min-h-[40px] rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-semibold"
              >
                Apply HP Setting
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LEVEL-UP CHOICES POP-UP WINDOW (ALL AVAILABLE CHANGES FOR THIS LEVEL) */}
      {showChoicesModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Level Up Choices"
          className="fixed inset-0 z-[60] bg-black/65 flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-2xl max-h-[92dvh] sm:max-h-[86dvh] flex flex-col rounded-t-2xl sm:rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
            <div className="bg-[#1C1F22] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold truncate">
                  Level {projectedSheet.level} Available Changes &amp; Choices
                </h3>
                <p className="text-xs text-slate-400 truncate">
                  {preview.targetClass.name} (Class Level {preview.newClassLevel}) · Select your feats, subclass, proficiencies, or spells.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close Level Up Choices"
                onClick={() => setShowChoicesModal(false)}
                className="w-10 h-10 inline-flex items-center justify-center rounded text-slate-300 hover:bg-white/10 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-6">
              {/* 0. PF2e Official 4-Stat Ability Boosts (Levels 5, 10, 15, 20) */}
              {isPf2eBoostLevel &&
                (focusedChoiceSection === 'all' ||
                  focusedChoiceSection === 'asi-feat') && (
                  <section
                    data-testid="pf2e-four-boost-picker"
                    className="space-y-3 rounded-lg border border-[#D99A32]/60 bg-[#1A1820]/60 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="font-semibold text-sm text-[#E8B95C]">
                          PF2e Level {preview.newTotalLevel} Ability Boosts (Pick 4 Distinct Stats)
                        </h4>
                        <p className="text-xs text-slate-400">
                          Each boost adds +2 if below 18, or +1 if 18 or higher (applied alongside your Level {preview.newTotalLevel} Feats).
                        </p>
                      </div>
                      <span className="font-mono-tabular text-xs font-bold text-[#E8B95C]">
                        {pf2eAbilityBoosts.length} / 4 Selected
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {ABILITY_ORDER.map((ab) => {
                        const selected = pf2eAbilityBoosts.includes(ab);
                        const curr = character.abilities[ab];
                        const delta = curr < 18 ? 2 : 1;
                        const disabled = !selected && pf2eAbilityBoosts.length >= 4;
                        return (
                          <button
                            key={`pf2e-boost-${ab}`}
                            type="button"
                            disabled={disabled}
                            data-testid={`pf2e-boost-btn-${ab}`}
                            onClick={() => {
                              setPf2eAbilityBoosts((prev) =>
                                prev.includes(ab)
                                  ? prev.filter((x) => x !== ab)
                                  : prev.length < 4
                                    ? [...prev, ab]
                                    : prev
                              );
                            }}
                            className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                              selected
                                ? 'border-[#D99A32] bg-[#2F2A37] text-white'
                                : disabled
                                  ? 'border-slate-700 bg-slate-900/40 text-slate-500 opacity-50 cursor-not-allowed'
                                  : 'border-[#363140] bg-[#242129] text-slate-200 hover:border-[#D99A32]/60'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold uppercase">
                                {SYSTEM_ABILITY_LABELS[ab]}
                              </span>
                              <span className="font-mono-tabular text-xs font-bold text-[#4ADE80]">
                                +{delta}
                              </span>
                            </div>
                            <div className="font-mono-tabular text-xs text-slate-300 mt-0.5">
                              {curr} → {selected ? curr + delta : curr}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}

              {/* 1. ASI or New Feat */}
              {choiceKinds.has('asi-feat') &&
                (focusedChoiceSection === 'all' ||
                  focusedChoiceSection === 'asi-feat') && (
                  <section className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                        {character.system === 'pf2e'
                          ? `Level ${preview.newTotalLevel} PF2e Feat Selection`
                          : 'Ability Score Improvement or New Feat'}
                      </h4>
                      {character.system !== 'pf2e' && (
                        <div className="flex items-center gap-1 p-0.5 rounded bg-slate-100 dark:bg-slate-800">
                          <button
                            type="button"
                            onClick={() => setAsiOrFeatMode('asi')}
                            className={`px-3 py-1 rounded text-xs font-semibold ${
                              asiOrFeatMode === 'asi'
                                ? 'bg-[#D99A32] text-[#111014]'
                                : 'text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            Ability Score ({character.system === 'pf1e' ? '+1' : '+2'})
                          </button>
                          <button
                            type="button"
                            onClick={() => setAsiOrFeatMode('feat')}
                            className={`px-3 py-1 rounded text-xs font-semibold ${
                              asiOrFeatMode === 'feat'
                                ? 'bg-[#D99A32] text-[#111014]'
                                : 'text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            Choose a Feat
                          </button>
                        </div>
                      )}
                    </div>

                    {character.system !== 'pf2e' && asiOrFeatMode === 'asi' ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-lg border border-slate-200 dark:border-slate-800 p-3.5">
                        <label className="block">
                          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                            {character.system === 'pf1e'
                              ? '+1 Ability Score Increase'
                              : 'First +1 Ability Increase'}
                          </span>
                          <select
                            aria-label="First Ability Score Increase"
                            value={asiPrimary}
                            onChange={(e) =>
                              setAsiPrimary(e.target.value as AbilityKey)
                            }
                            className="mt-1 w-full px-3 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                          >
                            {ABILITY_ORDER.map((ab) => (
                              <option key={ab} value={ab}>
                                {SYSTEM_ABILITY_LABELS[ab]} (Current: {character.abilities[ab]})
                              </option>
                            ))}
                          </select>
                        </label>
                        {character.system !== 'pf1e' && (
                          <label className="block">
                            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                              Second +1 (pick same for +2)
                            </span>
                            <select
                              aria-label="Second Ability Score Increase"
                              value={asiSecondary}
                              onChange={(e) =>
                                setAsiSecondary(e.target.value as AbilityKey)
                              }
                              className="mt-1 w-full px-3 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                            >
                              {ABILITY_ORDER.map((ab) => (
                                <option key={ab} value={ab}>
                                  {SYSTEM_ABILITY_LABELS[ab]} (Current: {character.abilities[ab]})
                                </option>
                              ))}
                            </select>
                          </label>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        <div className="relative">
                          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="search"
                            aria-label="Search level-up feats"
                            value={featSearch}
                            onChange={(e) => setFeatSearch(e.target.value)}
                            placeholder={`Search ${availableFeats.length} official feats by name, category, or book...`}
                            className="w-full pl-8 pr-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
                          {filteredFeats.map((feat) => {
                            const active = selectedFeatId === feat.id;
                            return (
                              <button
                                key={feat.id}
                                type="button"
                                onClick={() => setSelectedFeatId(feat.id)}
                                className={`text-left rounded-lg border p-3 transition-colors ${
                                  active
                                    ? 'border-[#D99A32] bg-sky-50/60 dark:bg-sky-950/30 ring-1 ring-[#D99A32]'
                                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                                    {feat.name}
                                  </span>
                                  <span className="text-[11px] text-slate-500 shrink-0">
                                    {feat.category}
                                  </span>
                                </div>
                                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                                  {feat.summary}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Real-Time INT -> Language Cap Readout inside ASI / Feat Popup */}
                    <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-slate-600 dark:text-slate-300">
                        Live Intelligence Language Cap:{' '}
                        <strong className="font-mono-tabular text-slate-900 dark:text-slate-100">
                          INT {character.abilities.int} → {projectedSheet.abilities.int}
                        </strong>{' '}
                        · {levelUpLangStatus.projectedCap.formulaLabel}
                      </span>
                      <span
                        className={`font-mono-tabular font-semibold ${
                          levelUpLangStatus.availableNewSlots > languagesToAdd.length
                            ? 'text-[#D99A32]'
                            : 'text-[#63A636]'
                        }`}
                      >
                        {levelUpLangStatus.existingLanguages.length + languagesToAdd.length} /{' '}
                        {levelUpLangStatus.projectedCap.totalMaxLanguages} Languages
                      </span>
                    </div>
                  </section>
                )}

              {/* 1B. Additional Languages Unlocked by Intelligence Increase */}
              {(levelUpLangStatus.availableNewSlots > 0 ||
                focusedChoiceSection === 'languages') && (
                <section className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                      Additional Languages Known (Intelligence Cap)
                    </h4>
                    <span className="font-mono-tabular text-xs text-[#D99A32] font-semibold">
                      {languagesToAdd.length} / {levelUpLangStatus.availableNewSlots} New Selected
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {levelUpLangStatus.projectedCap.formulaLabel}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {systemLanguageCatalog.map((lang) => {
                      const alreadyKnown =
                        levelUpLangStatus.existingLanguages.includes(lang);
                      const newlyPicked = languagesToAdd.includes(lang);
                      const disabled =
                        alreadyKnown ||
                        (!newlyPicked &&
                          languagesToAdd.length >=
                            levelUpLangStatus.availableNewSlots);
                      return (
                        <button
                          key={`modal-lang-${lang}`}
                          type="button"
                          disabled={disabled}
                          onClick={() => toggleLevelUpLanguage(lang)}
                          className={`min-h-[34px] px-3 py-1 rounded border text-xs font-medium transition-colors whitespace-nowrap ${
                            alreadyKnown
                              ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-200 dark:text-slate-900 dark:border-slate-200 cursor-default'
                              : newlyPicked
                                ? 'bg-[#D99A32] text-[#111014] border-[#D99A32]'
                                : disabled
                                  ? 'bg-slate-50 dark:bg-[#242129] border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-50'
                                  : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#D99A32]'
                          }`}
                        >
                          {lang}
                          {alreadyKnown ? ' (Known)' : ''}
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* 2. Subclass / Oath / Primal Path Selection (All Enabled Sourcebooks; not PF1e) */}
              {character.system !== 'pf1e' &&
                choiceKinds.has('subclass') &&
                (focusedChoiceSection === 'all' ||
                  focusedChoiceSection === 'subclass') && (
                  <section className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                        Choose {preview.targetClass.subclassLabel}
                      </h4>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {availableSubclasses.length} Options Across{' '}
                        {subclassSourceOptions.length}{' '}
                        {subclassSourceOptions.length === 1 ? 'Book' : 'Books'}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <div className="relative flex-1">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          aria-label={`Search ${preview.targetClass.subclassLabel} options`}
                          value={subclassSearch}
                          onChange={(e) => setSubclassSearch(e.target.value)}
                          placeholder={`Search ${preview.targetClass.subclassLabel.toLowerCase()}s, sourcebooks (XGtE, TCoE, BGG, FRHoF)...`}
                          className="w-full pl-8 pr-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                        />
                      </div>
                      <select
                        aria-label="Filter Level-Up Subclasses by Sourcebook"
                        value={subclassSourceFilter}
                        onChange={(e) => setSubclassSourceFilter(e.target.value)}
                        className="px-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium"
                      >
                        <option value="all">
                          All Sources ({availableSubclasses.length})
                        </option>
                        {subclassSourceOptions.map((src) => (
                          <option key={src.id} value={src.id}>
                            {src.code} ({src.count}) — {src.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    {filteredSubclasses.length === 0 ? (
                      <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 text-center text-xs text-slate-500">
                        No {preview.targetClass.subclassLabel.toLowerCase()} options match
                        your search.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
                        {filteredSubclasses.map((sub) => {
                          const active = subclassId === sub.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => setSubclassId(sub.id)}
                              className={`text-left rounded-lg border p-3 transition-colors ${
                                active
                                  ? 'border-[#D99A32] bg-sky-50/60 dark:bg-sky-950/30 ring-1 ring-[#D99A32]'
                                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                              }`}
                            >
                              <div className="flex items-baseline justify-between gap-2">
                                <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                                  {sub.name}
                                </span>
                                <span className="font-mono-tabular text-[11px] font-medium text-slate-500 shrink-0">
                                  {sub.sourceCode}
                                </span>
                              </div>
                              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                                {sub.summary}
                              </p>
                              {sub.features[0] && (
                                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
                                  <strong className="text-slate-700 dark:text-slate-300">
                                    {sub.features[0].name}:
                                  </strong>{' '}
                                  {sub.features[0].summary}
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </section>
                )}

              {/* 3. Fighting Style */}
              {choiceKinds.has('fighting-style') &&
                (focusedChoiceSection === 'all' ||
                  focusedChoiceSection === 'fighting-style') && (
                  <section className="space-y-3">
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                      Choose a Fighting Style
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {FIGHTING_STYLE_OPTIONS.map((fs) => {
                        const active = selectedFightingStyleId === fs.id;
                        return (
                          <button
                            key={fs.id}
                            type="button"
                            onClick={() => setSelectedFightingStyleId(fs.id)}
                            className={`text-left rounded-lg border p-3 transition-colors ${
                              active
                                ? 'border-[#D99A32] bg-sky-50/60 dark:bg-sky-950/30 ring-1 ring-[#D99A32]'
                                : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                            }`}
                          >
                            <div className="font-semibold text-sm">{fs.name}</div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                              {fs.summary}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}

              {/* 4. Weapon Mastery */}
              {choiceKinds.has('weapon-mastery') &&
                (focusedChoiceSection === 'all' ||
                  focusedChoiceSection === 'weapon-mastery') && (
                  <section className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                        Choose Weapon Masteries (Up to 2)
                      </h4>
                      <span className="font-mono-tabular text-xs text-slate-500">
                        {selectedWeaponMasteryIds.length} / 2 Selected
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {WEAPON_MASTERY_OPTIONS.map((wm) => {
                        const active = selectedWeaponMasteryIds.includes(wm.id);
                        return (
                          <button
                            key={wm.id}
                            type="button"
                            onClick={() => toggleWeaponMastery(wm.id)}
                            className={`text-left rounded-lg border p-3 transition-colors ${
                              active
                                ? 'border-[#D99A32] bg-sky-50/60 dark:bg-sky-950/30 ring-1 ring-[#D99A32]'
                                : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                            }`}
                          >
                            <div className="font-semibold text-sm">{wm.name}</div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                              {wm.summary}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}

              {/* 5. Multiclass Bonus Skill */}
              {choiceKinds.has('multiclass-skill') &&
                (focusedChoiceSection === 'all' ||
                  focusedChoiceSection === 'multiclass-skill') && (
                  <section className="space-y-3">
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                      Multiclass Bonus Skill Proficiency
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {MULTICLASS_SKILL_OPTIONS.map((sk) => {
                        const active = selectedMulticlassSkillId === sk.id;
                        return (
                          <button
                            key={sk.id}
                            type="button"
                            onClick={() => setSelectedMulticlassSkillId(sk.id)}
                            className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-medium ${
                              active
                                ? 'bg-[#D99A32] text-[#111014] border-[#D99A32]'
                                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            {sk.name} ({sk.ability.toUpperCase()})
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}

              {/* 6. Spells Added & Spell Swaps */}
              {choiceKinds.has('spells') &&
                (focusedChoiceSection === 'all' ||
                  focusedChoiceSection === 'spells') && (
                  <section className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                        Add New Spells or Swap Existing Spells
                      </h4>
                      <span className="font-mono-tabular text-xs text-slate-500">
                        {spellsToAdd.length} Added
                      </span>
                    </div>

                    {character.spells.length > 0 && (
                      <label className="block rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                          Optional Spell Swap — Replace an existing spell:
                        </span>
                        <select
                          aria-label="Swap Existing Spell"
                          value={spellToRemoveName}
                          onChange={(e) => setSpellToRemoveName(e.target.value)}
                          className="mt-1.5 w-full px-3 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                        >
                          <option value="">Keep all existing spells</option>
                          {character.spells.map((sp) => (
                            <option key={sp.id} value={sp.name}>
                              Replace: {sp.name} (
                              {sp.baseLevel === 0 ? 'Cantrip' : `Lvl ${sp.baseLevel}`})
                            </option>
                          ))}
                        </select>
                      </label>
                    )}

                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="search"
                        aria-label="Search level-up spells"
                        value={spellSearch}
                        onChange={(e) => setSpellSearch(e.target.value)}
                        placeholder={`Search ${availableNewSpells.length} official spells by name, school, or book...`}
                        className="w-full pl-8 pr-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
                      {filteredNewSpells.map((sp) => {
                        const active = spellsToAdd.includes(sp.name);
                        return (
                          <button
                            key={`${sp.system}-${sp.name}`}
                            type="button"
                            onClick={() => toggleSpellToAdd(sp.name)}
                            className={`text-left rounded-lg border p-3 transition-colors ${
                              active
                                ? 'border-[#D99A32] bg-sky-50/60 dark:bg-sky-950/30 ring-1 ring-[#D99A32]'
                                : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-sm">{sp.name}</span>
                              <span className="text-[11px] text-slate-500 shrink-0">
                                {sp.baseLevel === 0 ? 'Cantrip' : `Lvl ${sp.baseLevel}`}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                              {sp.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}
            </div>

            <div className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 px-4 sm:px-5 py-3 pb-safe flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
              {focusedChoiceSection !== 'all' && preview.choiceFeatures.length > 1 ? (
                <button
                  type="button"
                  onClick={() => setFocusedChoiceSection('all')}
                  className="text-xs font-semibold text-[#D99A32] hover:underline text-left"
                >
                  Show All Level {projectedSheet.level} Choices
                </button>
              ) : (
                <span className="text-xs text-slate-500">
                  Changes preview live before you confirm Level Up.
                </span>
              )}

              <button
                type="button"
                onClick={() => setShowChoicesModal(false)}
                className="w-full sm:w-auto min-h-[44px] sm:min-h-[38px] px-5 py-1.5 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold uppercase tracking-wide"
              >
                Done &amp; Apply to Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
