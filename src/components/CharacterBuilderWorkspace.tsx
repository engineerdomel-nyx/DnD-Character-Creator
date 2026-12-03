import React, { useEffect, useMemo, useState } from 'react';
import { fetchHomebrewOnceFromFirestore } from '../services/firestoreStore';
import { authFetch } from '../utils/authFetch';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  Save,
  Settings,
} from 'lucide-react';
import { BuilderLiveSummaryBar } from './BuilderLiveSummaryBar';
import { BuilderSpeciesClassStep } from './builder/BuilderSpeciesClassStep';
import { BuilderAbilitiesStep } from './builder/BuilderAbilitiesStep';
import { BuilderBasicDetailsStep } from './builder/BuilderBasicDetailsStep';
import { BuilderEquipmentBlocks } from './builder/BuilderEquipmentBlocks';
import { BuilderSpellsStep } from './builder/BuilderSpellsStep';
import { BuilderSkillsStep } from './builder/BuilderSkillsStep';
import { BuilderFeatsStep } from './builder/BuilderFeatsStep';
import { BuilderReviewTabs } from './builder/BuilderReviewTabs';
import {
  SourcebookPdfModal,
  type UploadedPdfInfo,
} from './SourcebookPdfModal';
import {
  OFFICIAL_RULEBOOKS,
  type RulebookMetadata,
} from '../data/compendiumData';
import {
  BACKGROUND_OPTIONS,
  CLASS_OPTIONS,
  RACE_OPTIONS,
  STARTING_GOLD_BY_CLASS,
  SUBCLASS_OPTIONS,
  SYSTEM_DESCRIPTIONS,
} from '../data/characterBuilderData';
import {
  ABILITY_ORDER,
  buildCharacterFromWizard,
  computeEditionAbilityBonuses,
  computeLanguageCap,
  computeLevel1SkillCap,
  createInitialBuilderDraft,
  DEFAULT_PREFERENCES,
  enforceExpertiseCap,
  enforceLanguageCap,
  enforceLevel1SkillCap,
  hydrateDraftFromCharacter,
  roll4d6RerollOnesDropLowest,
  rollAbilityPool,
  rollDie,
  rollStartingGold,
  STANDARD_ARRAY,
  type AbilityMethod,
  type CharacterWizardDraft,
  type RolledScoreSet,
} from '../engine/characterBuilder';
import {
  computeFeatAllocation,
  getLevelGatedClassFeatures,
  getVisibleBuilderTabs,
  isCharacterSpellcaster,
  type BuilderTabId,
} from '../engine/builderWizardLogic';
import { cryptoRandomFloat } from '../engine/diceRandom';
import { buildStartingPackageInventory } from '../engine/inventoryManager';
import {
  calculateArmorClass,
  calculateSpellcastingStats,
  SYSTEM_LABELS,
  SYSTEM_SHORT_LABELS,
} from '../engine/rulesMath';
import type {
  AbilityKey,
  AbilityScores,
  CharacterInventoryItem,
  CharacterSheet,
  GameSystem,
  HomebrewEntry,
  SpellEntry,
} from '../types/ttrpg';

export type { BuilderTabId };

interface CharacterBuilderWorkspaceProps {
  isOpen: boolean;
  mode: 'create' | 'edit';
  initialSystem?: GameSystem;
  initialCharacter?: CharacterSheet;
  onClose: () => void;
  onSaveNew: (created: CharacterSheet) => Promise<void>;
  onSaveEdited: (updated: CharacterSheet) => Promise<void>;
}

const SYSTEM_ORDER: GameSystem[] = ['5e-2024', '5e-2014', 'pf2e', 'pf1e'];

const DEFAULT_SLOT_ASSIGNMENT: Record<AbilityKey, number> = {
  str: 0,
  dex: 1,
  con: 2,
  int: 3,
  wis: 4,
  cha: 5,
};

function getPoolValues(
  method: AbilityMethod,
  rolledPool: RolledScoreSet[]
): number[] {
  if (method === 'rolled') return rolledPool.map((r) => r.total);
  return STANDARD_ARRAY;
}

function mapSlotsToAbilities(
  assignment: Record<AbilityKey, number>,
  pool: number[]
): AbilityScores {
  return {
    str: pool[assignment.str] ?? 10,
    dex: pool[assignment.dex] ?? 10,
    con: pool[assignment.con] ?? 10,
    int: pool[assignment.int] ?? 10,
    wis: pool[assignment.wis] ?? 10,
    cha: pool[assignment.cha] ?? 10,
  };
}

function computeRecommendedAssignment(
  keyAbility: AbilityKey,
  castingAbility: AbilityKey | undefined,
  pool: number[]
): Record<AbilityKey, number> {
  const sortedIndices = pool
    .map((v, i) => ({ v, i }))
    .sort((a, b) => b.v - a.v)
    .map((x) => x.i);

  const priority: AbilityKey[] = [keyAbility];
  if (castingAbility && !priority.includes(castingAbility)) {
    priority.push(castingAbility);
  }
  const rest: AbilityKey[] = ['con', 'dex', 'wis', 'cha', 'int', 'str'];
  for (const ab of rest) {
    if (!priority.includes(ab)) priority.push(ab);
  }

  const assignment = { ...DEFAULT_SLOT_ASSIGNMENT };
  priority.forEach((ab, rank) => {
    assignment[ab] = sortedIndices[rank] ?? rank;
  });
  return assignment;
}

export const CharacterBuilderWorkspace: React.FC<
  CharacterBuilderWorkspaceProps
> = ({
  isOpen,
  mode,
  initialSystem = '5e-2024',
  initialCharacter,
  onClose,
  onSaveNew,
  onSaveEdited,
}) => {
  const [activeTab, setActiveTab] = useState<BuilderTabId>('species-class');
  const [visitedTabs, setVisitedTabs] = useState<Set<BuilderTabId>>(
    () => new Set<BuilderTabId>(['species-class'])
  );
  const [draft, setDraft] = useState<CharacterWizardDraft>(() =>
    mode === 'edit' && initialCharacter
      ? hydrateDraftFromCharacter(initialCharacter)
      : createInitialBuilderDraft(initialSystem)
  );
  const [rolledPool, setRolledPool] = useState<RolledScoreSet[]>(() =>
    rollAbilityPool()
  );
  const [slotAssignment, setSlotAssignment] = useState<
    Record<AbilityKey, number>
  >(DEFAULT_SLOT_ASSIGNMENT);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Homebrew & Sourcebook PDFs (for Preferences & Spells)
  const [homebrewSpells, setHomebrewSpells] = useState<SpellEntry[]>([]);
  const [activePdfBook, setActivePdfBook] = useState<RulebookMetadata | null>(
    null
  );
  const [uploadedPdfs, setUploadedPdfs] = useState<
    Record<string, UploadedPdfInfo>
  >({});

  // Load homebrew spells & uploaded sourcebook PDFs
  useEffect(() => {
    if (!isOpen) return;
    fetchHomebrewOnceFromFirestore()
      .then((entries: HomebrewEntry[]) => {
        if (!Array.isArray(entries)) return;
        const parsed: SpellEntry[] = entries
          .filter((e) => e.category === 'Spell')
          .map((e) => ({
            id: `hb-${e.id}`,
            name: e.title,
            system: e.system,
            baseLevel: 1,
            school: 'Homebrew',
            castingTime: e.system === 'pf2e' ? '2 Actions' : '1 Action',
            range: '60 ft',
            damageDice: e.damageDice,
            description: e.summary,
          }));
        setHomebrewSpells(parsed);
      })
      .catch(() => {});

    authFetch('/api/sourcebooks/pdfs')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { uploaded?: Record<string, UploadedPdfInfo> } | null) => {
        if (data?.uploaded && typeof data.uploaded === 'object') {
          setUploadedPdfs(data.uploaded);
        }
      })
      .catch(() => {});
  }, [isOpen]);

  // Re-initialize draft when opened or switching target character
  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    const freshPool = rollAbilityPool();
    setRolledPool(freshPool);

    if (mode === 'edit' && initialCharacter) {
      const hydrated = hydrateDraftFromCharacter(initialCharacter);
      setDraft(hydrated);
      setActiveTab('species-class');
      setVisitedTabs(
        new Set<BuilderTabId>([
          'species-class',
          'abilities',
          'details',
          'equipment',
          'spells',
          'skills',
          'feats',
          'review',
        ])
      );
    } else {
      const fresh = createInitialBuilderDraft(initialSystem);
      const cls =
        CLASS_OPTIONS.find((c) => c.id === fresh.classId) ??
        CLASS_OPTIONS.find((c) => c.system === initialSystem)!;
      const rec = computeRecommendedAssignment(
        cls.keyAbility,
        cls.castingAbility,
        STANDARD_ARRAY
      );
      fresh.baseAbilities = mapSlotsToAbilities(rec, STANDARD_ARRAY);
      fresh.customInventory = buildStartingPackageInventory(cls);
      setSlotAssignment(rec);
      setDraft(fresh);
      setActiveTab('species-class');
      setVisitedTabs(new Set<BuilderTabId>(['species-class']));
    }
  }, [isOpen, mode, initialSystem, initialCharacter?.id]);

  // Derived catalogs for active edition
  const racesForSystem = useMemo(
    () => RACE_OPTIONS.filter((r) => r.system === draft.system),
    [draft.system]
  );
  const classesForSystem = useMemo(
    () => CLASS_OPTIONS.filter((c) => c.system === draft.system),
    [draft.system]
  );
  const backgroundsForSystem = useMemo(
    () => BACKGROUND_OPTIONS.filter((b) => b.system === draft.system),
    [draft.system]
  );

  const selectedRace = useMemo(
    () =>
      racesForSystem.find((r) => r.id === draft.raceId) ?? racesForSystem[0],
    [racesForSystem, draft.raceId]
  );
  const selectedClass = useMemo(
    () =>
      classesForSystem.find((c) => c.id === draft.classId) ??
      classesForSystem[0],
    [classesForSystem, draft.classId]
  );
  const subclassesForClass = useMemo(
    () => SUBCLASS_OPTIONS.filter((s) => s.classId === selectedClass.id),
    [selectedClass.id]
  );
  const selectedSubclass = useMemo(
    () =>
      subclassesForClass.find((s) => s.id === draft.subclassId) ??
      subclassesForClass[0],
    [subclassesForClass, draft.subclassId]
  );
  const selectedBg = useMemo(
    () => backgroundsForSystem.find((b) => b.id === draft.backgroundId),
    [backgroundsForSystem, draft.backgroundId]
  );

  const resolvedOriginFeat = useMemo(() => {
    if (!selectedBg?.originFeat) return undefined;
    return selectedBg.originFeat === 'Choose Any Origin Feat'
      ? draft.customOriginFeat || 'Alert'
      : selectedBg.originFeat;
  }, [selectedBg, draft.customOriginFeat]);

  const editionBonuses = useMemo(
    () => computeEditionAbilityBonuses(draft),
    [draft]
  );

  const finalAbilities: AbilityScores = useMemo(
    () => ({
      str: draft.baseAbilities.str + editionBonuses.str,
      dex: draft.baseAbilities.dex + editionBonuses.dex,
      con: draft.baseAbilities.con + editionBonuses.con,
      int: draft.baseAbilities.int + editionBonuses.int,
      wis: draft.baseAbilities.wis + editionBonuses.wis,
      cha: draft.baseAbilities.cha + editionBonuses.cha,
    }),
    [draft.baseAbilities, editionBonuses]
  );

  const languageCap = useMemo(
    () =>
      computeLanguageCap({
        system: draft.system,
        intScore: finalAbilities.int,
        raceId: selectedRace.id,
        backgroundId: selectedBg?.id ?? '',
      }),
    [draft.system, finalAbilities.int, selectedRace.id, selectedBg?.id]
  );

  const skillCap = useMemo(
    () =>
      computeLevel1SkillCap({
        system: draft.system,
        classId: selectedClass.id,
        raceId: selectedRace.id,
        backgroundId: selectedBg?.id ?? '',
        intScore: finalAbilities.int,
        favoredClassBonus: draft.favoredClassBonus,
        customOriginFeat: draft.customOriginFeat,
      }),
    [
      draft.system,
      selectedClass.id,
      selectedRace.id,
      selectedBg?.id,
      finalAbilities.int,
      draft.favoredClassBonus,
      draft.customOriginFeat,
    ]
  );

  // Spellcaster & Standalone Feat step visibility
  const isSpellcaster = useMemo(
    () =>
      isCharacterSpellcaster({
        cls: selectedClass,
        subclass: selectedSubclass,
        level: draft.level,
        resolvedOriginFeat,
      }),
    [selectedClass, selectedSubclass, draft.level, resolvedOriginFeat]
  );

  const featAllocation = useMemo(
    () =>
      computeFeatAllocation({
        system: draft.system,
        race: selectedRace,
        cls: selectedClass,
        level: draft.level,
      }),
    [draft.system, selectedRace, selectedClass, draft.level]
  );

  const visibleTabs = useMemo(
    () =>
      getVisibleBuilderTabs({
        isSpellcaster,
        showFeatsTab: featAllocation.showFeatsTab,
      }),
    [isSpellcaster, featAllocation.showFeatsTab]
  );

  // Auto-redirect if activeTab is hidden (e.g., user switched to non-caster while on Spells)
  useEffect(() => {
    if (activeTab === 'preferences') return;
    if (!visibleTabs.some((t) => t.id === activeTab)) {
      setActiveTab('species-class');
    }
  }, [activeTab, visibleTabs]);

  // Enforce INT-based language cap dynamically whenever INT, race, or background changes
  useEffect(() => {
    setDraft((prev) => {
      const current = prev.selectedLanguages ?? languageCap.fixedLanguages;
      const enforced = enforceLanguageCap(
        current,
        languageCap.fixedLanguages,
        languageCap.totalMaxLanguages
      );
      if (
        enforced.length === current.length &&
        enforced.every((l, i) => l === current[i])
      ) {
        return prev;
      }
      return { ...prev, selectedLanguages: enforced };
    });
  }, [languageCap.fixedLanguages.join('|'), languageCap.totalMaxLanguages]);

  // Live preview sheet for Summary Bar, Spells DC/Attack, and Review step
  const previewSheet = useMemo(
    () =>
      buildCharacterFromWizard(
        {
          ...draft,
          name: draft.name.trim() || `New ${selectedClass.name}`,
        },
        {
          homebrewSpells,
          previousSheet: mode === 'edit' ? initialCharacter : undefined,
        }
      ),
    [draft, selectedClass.name, homebrewSpells, mode, initialCharacter]
  );

  const spellStats = useMemo(
    () => calculateSpellcastingStats(previewSheet),
    [previewSheet]
  );

  const activeInventory: CharacterInventoryItem[] = useMemo(() => {
    if (Array.isArray(draft.customInventory)) return draft.customInventory;
    return previewSheet.inventory ?? buildStartingPackageInventory(selectedClass);
  }, [draft.customInventory, previewSheet.inventory, selectedClass]);

  const activeGold =
    typeof draft.customGoldPieces === 'number'
      ? draft.customGoldPieces
      : previewSheet.goldPieces ?? 15;

  const goToTab = (tab: BuilderTabId) => {
    setActiveTab(tab);
    setVisitedTabs((prev) => {
      const next = new Set(prev);
      next.add(tab);
      return next;
    });
  };

  // Switch edition (from Preferences gear view)
  const handleSwitchSystem = (nextSystem: GameSystem) => {
    if (nextSystem === draft.system) return;
    const fresh = createInitialBuilderDraft(nextSystem);
    const cls =
      CLASS_OPTIONS.find((c) => c.id === fresh.classId) ??
      CLASS_OPTIONS.find((c) => c.system === nextSystem)!;
    const rec = computeRecommendedAssignment(
      cls.keyAbility,
      cls.castingAbility,
      STANDARD_ARRAY
    );
    fresh.name = draft.name;
    fresh.baseAbilities = mapSlotsToAbilities(rec, STANDARD_ARRAY);
    fresh.customInventory = buildStartingPackageInventory(cls);
    setSlotAssignment(rec);
    setDraft(fresh);
  };

  const handleSelectRace = (raceId: string) => {
    const nextRace = racesForSystem.find((r) => r.id === raceId);
    if (!nextRace) return;
    setDraft((prev) => {
      const nextCap = computeLanguageCap({
        system: prev.system,
        intScore: finalAbilities.int,
        raceId: nextRace.id,
        backgroundId: prev.backgroundId,
      });
      const existingOptional = (prev.selectedLanguages ?? []).filter(
        (l) => !selectedRace.languages.includes(l)
      );
      const nextLanguages = enforceLanguageCap(
        [...nextCap.fixedLanguages, ...existingOptional],
        nextCap.fixedLanguages,
        nextCap.totalMaxLanguages
      );
      return {
        ...prev,
        raceId: nextRace.id,
        selectedLanguages: nextLanguages,
      };
    });
  };

  const handleSelectClass = (classId: string) => {
    const nextCls = classesForSystem.find((c) => c.id === classId);
    if (!nextCls) return;
    const nextSubs = SUBCLASS_OPTIONS.filter((s) => s.classId === nextCls.id);
    const nextGoldCfg = STARTING_GOLD_BY_CLASS[nextCls.id];
    const nextSkillCap = computeLevel1SkillCap({
      system: draft.system,
      classId: nextCls.id,
      raceId: selectedRace.id,
      backgroundId: selectedBg?.id ?? '',
      intScore: finalAbilities.int,
      favoredClassBonus: draft.favoredClassBonus,
      customOriginFeat: draft.customOriginFeat,
    });
    const defaultSkills = enforceLevel1SkillCap(
      nextCls.classSkills.filter((s) => s.rank !== 'untrained').map((s) => s.id),
      nextSkillCap.lockedSkillIds,
      nextSkillCap.maxClassSkillPicks
    );
    const defaultExpertise = enforceExpertiseCap(
      nextCls.classSkills.filter((s) => s.rank === 'expert').map((s) => s.id),
      defaultSkills,
      nextSkillCap.maxExpertise
    );

    let nextAbilitiesPatch: Partial<CharacterWizardDraft> = {};
    if (
      mode === 'create' &&
      draft.abilityMethod === 'standard-array' &&
      !visitedTabs.has('abilities')
    ) {
      const rec = computeRecommendedAssignment(
        nextCls.keyAbility,
        nextCls.castingAbility,
        STANDARD_ARRAY
      );
      setSlotAssignment(rec);
      nextAbilitiesPatch = {
        baseAbilities: mapSlotsToAbilities(rec, STANDARD_ARRAY),
      };
    }

    setDraft((prev) => ({
      ...prev,
      ...nextAbilitiesPatch,
      classId: nextCls.id,
      subclassId: nextSubs[0]?.id ?? '',
      selectedSkillIds: defaultSkills,
      expertiseSkillIds: defaultExpertise,
      selectedSpellNames: nextCls.startingSpells.map((s) => s.name),
      selectedClassChoices: {},
      startingGoldBudget: nextGoldCfg?.defaultGp ?? 125,
      customInventory: buildStartingPackageInventory(nextCls),
      customGoldPieces: prev.equipmentMode === 'gold' ? nextGoldCfg?.defaultGp ?? 125 : 15,
    }));
  };

  const handleChangeLevel = (nextLevel: number) => {
    const clamped = Math.max(1, Math.min(20, Math.floor(nextLevel || 1)));
    const nextGated = getLevelGatedClassFeatures({
      cls: selectedClass,
      subclass: selectedSubclass,
      level: clamped,
    });
    const allowedChoiceKeys = new Set(nextGated.unlockedChoices.map((c) => c.key));

    setDraft((prev) => {
      const prunedChoices: Record<string, string> = {};
      for (const [k, v] of Object.entries(prev.selectedClassChoices ?? {})) {
        if (allowedChoiceKeys.has(k)) {
          prunedChoices[k] = v;
        }
      }
      return {
        ...prev,
        level: clamped,
        selectedClassChoices: prunedChoices,
      };
    });
  };

  const handleToggleLanguage = (lang: string) => {
    if (languageCap.fixedLanguages.includes(lang)) return;
    setDraft((prev) => {
      const curr = prev.selectedLanguages ?? languageCap.fixedLanguages;
      const exists = curr.includes(lang);
      const next = exists
        ? curr.filter((l) => l !== lang)
        : curr.length < languageCap.totalMaxLanguages
          ? [...curr, lang]
          : curr;
      return {
        ...prev,
        selectedLanguages: enforceLanguageCap(
          next,
          languageCap.fixedLanguages,
          languageCap.totalMaxLanguages
        ),
      };
    });
  };

  const handleToggleSkill = (skillId: string) => {
    if (skillCap.lockedSkillIds.includes(skillId)) return;
    setDraft((prev) => {
      const curr = prev.selectedSkillIds ?? skillCap.lockedSkillIds;
      const isTrained = curr.includes(skillId);
      let nextSkills: string[];
      if (isTrained) {
        nextSkills = curr.filter((id) => id !== skillId);
      } else {
        nextSkills = enforceLevel1SkillCap(
          [...curr, skillId],
          skillCap.lockedSkillIds,
          skillCap.maxClassSkillPicks
        );
      }
      const nextExp = enforceExpertiseCap(
        prev.expertiseSkillIds ?? [],
        nextSkills,
        skillCap.maxExpertise
      );
      return {
        ...prev,
        selectedSkillIds: nextSkills,
        expertiseSkillIds: nextExp,
      };
    });
  };

  const handleToggleExpertise = (skillId: string) => {
    setDraft((prev) => {
      const currExp = prev.expertiseSkillIds ?? [];
      const exists = currExp.includes(skillId);
      const nextExp = exists
        ? currExp.filter((id) => id !== skillId)
        : enforceExpertiseCap(
            [...currExp, skillId],
            prev.selectedSkillIds ?? [],
            skillCap.maxExpertise
          );
      return { ...prev, expertiseSkillIds: nextExp };
    });
  };

  const handleSelectBackground = (bgId: string) => {
    const nextBg = backgroundsForSystem.find((b) => b.id === bgId);
    setDraft((prev) => ({
      ...prev,
      backgroundId: bgId,
      bgPrimaryAbility: nextBg?.abilityOptions[0] ?? prev.bgPrimaryAbility,
      bgSecondaryAbility: nextBg?.abilityOptions[1] ?? prev.bgSecondaryAbility,
      bgTertiaryAbility: nextBg?.abilityOptions[2] ?? prev.bgTertiaryAbility,
    }));
  };

  // Ability Score handlers
  const handleChangeAbilityMethod = (method: AbilityMethod) => {
    if (method === 'standard-array' || method === 'rolled') {
      const pool = getPoolValues(method, rolledPool);
      const rec = computeRecommendedAssignment(
        selectedClass.keyAbility,
        selectedClass.castingAbility,
        pool
      );
      setSlotAssignment(rec);
      setDraft((prev) => ({
        ...prev,
        abilityMethod: method,
        baseAbilities: mapSlotsToAbilities(rec, pool),
      }));
    } else if (method === 'point-buy') {
      setDraft((prev) => ({
        ...prev,
        abilityMethod: 'point-buy',
        baseAbilities: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
      }));
    } else {
      setDraft((prev) => ({ ...prev, abilityMethod: 'manual' }));
    }
  };

  const handleAssignSlot = (ab: AbilityKey, targetSlot: number) => {
    const pool = getPoolValues(draft.abilityMethod, rolledPool);
    const next = { ...slotAssignment };
    const existingOwner = ABILITY_ORDER.find(
      (k) => k !== ab && next[k] === targetSlot
    );
    if (existingOwner) {
      next[existingOwner] = next[ab];
    }
    next[ab] = targetSlot;
    setSlotAssignment(next);
    setDraft((prev) => ({
      ...prev,
      baseAbilities: mapSlotsToAbilities(next, pool),
    }));
  };

  const handleRerollAll = () => {
    const nextPool = rollAbilityPool();
    setRolledPool(nextPool);
    const vals = nextPool.map((r) => r.total);
    const rec = computeRecommendedAssignment(
      selectedClass.keyAbility,
      selectedClass.castingAbility,
      vals
    );
    setSlotAssignment(rec);
    setDraft((prev) => ({
      ...prev,
      abilityMethod: 'rolled',
      baseAbilities: mapSlotsToAbilities(rec, vals),
    }));
  };

  const handleRerollSingleSet = (idx: number) => {
    const nextPool = rolledPool.map((item, i) =>
      i === idx ? roll4d6RerollOnesDropLowest(cryptoRandomFloat, item.id) : item
    );
    setRolledPool(nextPool);
    const vals = nextPool.map((r) => r.total);
    setDraft((prev) => ({
      ...prev,
      baseAbilities: mapSlotsToAbilities(slotAssignment, vals),
    }));
  };

  const handleAutoAssignClassBest = () => {
    if (
      draft.abilityMethod === 'standard-array' ||
      draft.abilityMethod === 'rolled'
    ) {
      const pool = getPoolValues(draft.abilityMethod, rolledPool);
      const rec = computeRecommendedAssignment(
        selectedClass.keyAbility,
        selectedClass.castingAbility,
        pool
      );
      setSlotAssignment(rec);
      setDraft((prev) => ({
        ...prev,
        baseAbilities: mapSlotsToAbilities(rec, pool),
      }));
    } else {
      const rec = computeRecommendedAssignment(
        selectedClass.keyAbility,
        selectedClass.castingAbility,
        STANDARD_ARRAY
      );
      setDraft((prev) => ({
        ...prev,
        baseAbilities: mapSlotsToAbilities(rec, STANDARD_ARRAY),
      }));
    }
  };

  const handleAdjustPointBuy = (ab: AbilityKey, delta: number) => {
    const min = draft.system === 'pf1e' ? 7 : 8;
    const max = draft.system === 'pf1e' ? 18 : 15;
    setDraft((prev) => {
      const nextVal = Math.max(min, Math.min(max, prev.baseAbilities[ab] + delta));
      return {
        ...prev,
        baseAbilities: { ...prev.baseAbilities, [ab]: nextVal },
      };
    });
  };

  const handleSetManualAbility = (ab: AbilityKey, score: number) => {
    setDraft((prev) => ({
      ...prev,
      baseAbilities: { ...prev.baseAbilities, [ab]: score },
    }));
  };

  const handleSave = async () => {
    setErrorMsg(null);
    const finalName = draft.name.trim() || `New ${selectedClass.name}`;
    setSaving(true);
    try {
      const finalSheet = buildCharacterFromWizard(
        {
          ...draft,
          name: finalName,
          customInventory: activeInventory,
          customGoldPieces: activeGold,
        },
        {
          homebrewSpells,
          previousSheet: mode === 'edit' ? initialCharacter : undefined,
        }
      );
      if (mode === 'edit') {
        await onSaveEdited(finalSheet);
      } else {
        await onSaveNew(finalSheet);
      }
      onClose();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to save character.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  // Step completion markers for BuilderLiveSummaryBar
  const completedTabs: Partial<Record<BuilderTabId, boolean>> = {
    'species-class': Boolean(selectedRace && selectedClass),
    abilities: visitedTabs.has('abilities'),
    details: Boolean(draft.name.trim()) || visitedTabs.has('details'),
    equipment: activeInventory.length > 0 && visitedTabs.has('equipment'),
    spells:
      !isSpellcaster ||
      (draft.selectedSpellNames?.length ?? 0) > 0 ||
      visitedTabs.has('spells'),
    skills: (draft.selectedSkillIds?.length ?? 0) > 0 && visitedTabs.has('skills'),
    feats:
      !featAllocation.showFeatsTab ||
      (draft.selectedFeats?.filter(Boolean).length ?? 0) >=
        featAllocation.standaloneSlots.length ||
      visitedTabs.has('feats'),
    review: visitedTabs.has('review'),
  };

  const currentVisibleIdx = visibleTabs.findIndex((t) => t.id === activeTab);
  const prevTab =
    currentVisibleIdx > 0 ? visibleTabs[currentVisibleIdx - 1] : null;
  const nextTab =
    currentVisibleIdx >= 0 && currentVisibleIdx < visibleTabs.length - 1
      ? visibleTabs[currentVisibleIdx + 1]
      : null;

  const editionRulebooks = OFFICIAL_RULEBOOKS.filter(
    (b) => b.system === draft.system
  );

  return (
    <div
      className="fixed inset-0 z-[60] bg-[#111014]/78 backdrop-blur-[2px] text-slate-900 dark:text-slate-100 flex flex-col overflow-hidden"
      data-testid="character-builder-workspace"
    >
      {/* Top Dark Navigation & Step Bar */}
      <header className="bg-[#1A1820] text-white border-b border-black/30 shrink-0">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Left: Back + Gear Preferences */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label="Back to Character Sheet"
              onClick={onClose}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-200 hover:bg-white/10 flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back</span>
            </button>

            <button
              type="button"
              aria-label="Character Preferences"
              title="Edition, HP Mode & Sourcebook Preferences"
              data-testid="builder-preferences-btn"
              onClick={() =>
                goToTab(activeTab === 'preferences' ? 'species-class' : 'preferences')
              }
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                activeTab === 'preferences'
                  ? 'bg-[#D99A32] text-[#111014]'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>

          {/* Center: Dynamic Numbered Creation Steps */}
          <nav
            aria-label="Character Creation Steps"
            className="flex-1 flex items-center justify-start md:justify-center gap-1 overflow-x-auto no-scrollbar py-1"
          >
            {visibleTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const isDone = Boolean(completedTabs[tab.id]) && !isActive;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-testid={`builder-step-${tab.id}`}
                  onClick={() => goToTab(tab.id)}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#D99A32] text-[#111014]'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full text-[10px] font-mono-tabular font-bold flex items-center justify-center ${
                      isActive
                        ? 'bg-white text-[#D99A32]'
                        : isDone
                          ? 'bg-emerald-500 text-white'
                          : 'bg-white/15 text-slate-200'
                    }`}
                  >
                    {isDone ? <Check className="w-2.5 h-2.5" /> : tab.stepNumber}
                  </span>
                  <span className="hidden xl:inline">{tab.label}</span>
                  <span className="xl:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Quick Save Button */}
          <div className="shrink-0">
            <button
              type="button"
              disabled={saving}
              data-testid="builder-header-save-btn"
              onClick={handleSave}
              className="px-3.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] disabled:opacity-50 text-[#111014] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {saving
                  ? 'Saving...'
                  : mode === 'edit'
                    ? 'Save Sheet'
                    : 'Finish & Open'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Live Character Summary Strip (Modifiers in bright green) */}
      <BuilderLiveSummaryBar
        draft={draft}
        previewSheet={previewSheet}
        selectedClass={selectedClass}
        selectedRace={selectedRace}
        activeTab={activeTab}
        completedTabs={completedTabs}
        visibleTabIds={visibleTabs.map((t) => t.id)}
        onJumpToTab={goToTab}
      />

      {/* Main Scrollable Step Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[1160px] mx-auto px-3 sm:px-6 py-6 space-y-6">
          {errorMsg && (
            <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs font-semibold text-red-600 dark:text-red-400">
              {errorMsg}
            </div>
          )}

          {/* Optional Preferences View (via Gear Icon) */}
          {activeTab === 'preferences' && (
            <div className="space-y-6" data-testid="builder-preferences-view">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                      Edition & Campaign Preferences
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Switch rulesets, Hit Point calculation mode, encumbrance, or inspect official sourcebooks.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => goToTab('species-class')}
                    className="px-3.5 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold whitespace-nowrap cursor-pointer"
                  >
                    Return to Step 1
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {SYSTEM_ORDER.map((sys) => {
                    const active = draft.system === sys;
                    return (
                      <button
                        key={sys}
                        type="button"
                        disabled={mode === 'edit'}
                        onClick={() => handleSwitchSystem(sys)}
                        className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer disabled:opacity-60 ${
                          active
                            ? 'border-[#D99A32] bg-[#D99A32]/8 dark:bg-[#D99A32]/15'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] hover:border-slate-400 dark:hover:border-slate-600'
                        }`}
                      >
                        <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                          {SYSTEM_LABELS[sys]}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {SYSTEM_DESCRIPTIONS[sys].subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      Hit Point Calculation
                    </label>
                    <select
                      value={draft.preferences?.hpMode ?? DEFAULT_PREFERENCES.hpMode}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          preferences: {
                            ...(prev.preferences ?? DEFAULT_PREFERENCES),
                            hpMode: e.target.value as 'fixed' | 'rolled',
                          },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100"
                    >
                      <option value="fixed">Fixed Average per Level</option>
                      <option value="rolled">Rolled Hit Die per Level</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      Advancement Type
                    </label>
                    <select
                      value={
                        draft.preferences?.advancement ??
                        DEFAULT_PREFERENCES.advancement
                      }
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          preferences: {
                            ...(prev.preferences ?? DEFAULT_PREFERENCES),
                            advancement: e.target.value as 'milestone' | 'xp',
                          },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100"
                    >
                      <option value="milestone">Milestone</option>
                      <option value="xp">Experience Points (XP)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      Homebrew Content
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          preferences: {
                            ...(prev.preferences ?? DEFAULT_PREFERENCES),
                            allowHomebrew: !(
                              prev.preferences?.allowHomebrew ?? true
                            ),
                          },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100 text-left cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      {(draft.preferences?.allowHomebrew ?? true)
                        ? 'Enabled (Custom Spells & Items Allowed)'
                        : 'Disabled (Official Sources Only)'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Sourcebooks PDF quick access */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-5 space-y-3">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#D99A32]" />
                  {SYSTEM_SHORT_LABELS[draft.system]} Sourcebooks & Reference PDFs (
                  {editionRulebooks.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto pr-1">
                  {editionRulebooks.map((book) => (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => setActivePdfBook(book)}
                      className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] hover:bg-slate-100 dark:hover:bg-slate-800 text-left flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                          {book.title}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {book.shortCode} · {book.editionYear}
                        </p>
                      </div>
                      <FileText className="w-4 h-4 text-[#D99A32] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 1: Race/Species & Class */}
          {activeTab === 'species-class' && (
            <BuilderSpeciesClassStep
              draft={draft}
              racesForSystem={racesForSystem}
              classesForSystem={classesForSystem}
              subclassesForClass={subclassesForClass}
              selectedRace={selectedRace}
              selectedClass={selectedClass}
              selectedSubclass={selectedSubclass}
              languageCap={languageCap}
              finalIntScore={finalAbilities.int}
              onSelectRace={handleSelectRace}
              onSelectClass={handleSelectClass}
              onSelectSubclass={(subclassId) =>
                setDraft((prev) => ({ ...prev, subclassId }))
              }
              onChangeLevel={handleChangeLevel}
              onChangeHumanBonusAbility={(ab) =>
                setDraft((prev) => ({ ...prev, humanBonusAbility: ab }))
              }
              onChangeVariantHumanAbilities={(primary, secondary) =>
                setDraft((prev) => ({
                  ...prev,
                  bgPrimaryAbility: primary,
                  bgSecondaryAbility: secondary,
                }))
              }
              onToggleLanguage={handleToggleLanguage}
              onChangeClassChoice={(key, value) =>
                setDraft((prev) => ({
                  ...prev,
                  selectedClassChoices: {
                    ...(prev.selectedClassChoices ?? {}),
                    [key]: value,
                  },
                }))
              }
            />
          )}

          {/* STEP 2: Ability Scores (Bright Green Modifiers, No Languages) */}
          {activeTab === 'abilities' && (
            <BuilderAbilitiesStep
              draft={draft}
              selectedClass={selectedClass}
              editionBonuses={editionBonuses}
              finalAbilities={finalAbilities}
              rolledPool={rolledPool}
              slotAssignment={slotAssignment}
              onChangeMethod={handleChangeAbilityMethod}
              onAssignSlot={handleAssignSlot}
              onRerollAll={handleRerollAll}
              onRerollSingleSet={handleRerollSingleSet}
              onAutoAssignClassBest={handleAutoAssignClassBest}
              onAdjustPointBuy={handleAdjustPointBuy}
              onSetManualAbility={handleSetManualAbility}
            />
          )}

          {/* STEP 3: Basic Details & Dropdown Background/Origin */}
          {activeTab === 'details' && (
            <BuilderBasicDetailsStep
              draft={draft}
              backgroundsForSystem={backgroundsForSystem}
              selectedBg={selectedBg}
              selectedClass={selectedClass}
              onUpdateDraft={(patch) =>
                setDraft((prev) => ({ ...prev, ...patch }))
              }
              onSelectBackground={handleSelectBackground}
              onRollLevelHp={(lvl) => {
                const rolled = rollDie(selectedClass.hitDie);
                setDraft((prev) => ({
                  ...prev,
                  customHpByLevel: {
                    ...(prev.customHpByLevel ?? {}),
                    [lvl]: rolled,
                  },
                }));
              }}
            />
          )}

          {/* STEP 4: Equipment (Non-Tabbed Category Blocks with Header Add Buttons) */}
          {activeTab === 'equipment' && (
            <BuilderEquipmentBlocks
              system={draft.system}
              selectedClass={selectedClass}
              equipmentMode={draft.equipmentMode ?? 'package'}
              startingGoldBudget={
                draft.startingGoldBudget ??
                STARTING_GOLD_BY_CLASS[selectedClass.id]?.defaultGp ??
                125
              }
              goldPieces={activeGold}
              currentAc={calculateArmorClass(previewSheet).standard}
              inventory={activeInventory}
              onChangeMode={(nextMode) => {
                const defaultGp =
                  STARTING_GOLD_BY_CLASS[selectedClass.id]?.defaultGp ?? 125;
                setDraft((prev) => ({
                  ...prev,
                  equipmentMode: nextMode,
                  customInventory:
                    nextMode === 'package'
                      ? buildStartingPackageInventory(selectedClass)
                      : [],
                  customGoldPieces: nextMode === 'gold' ? defaultGp : 15,
                  startingGoldBudget: defaultGp,
                }));
              }}
              onRollGold={() => {
                const rolledGp = rollStartingGold(selectedClass.id);
                setDraft((prev) => ({
                  ...prev,
                  startingGoldBudget: rolledGp,
                  customGoldPieces: rolledGp,
                }));
              }}
              onChangeGold={(gp) =>
                setDraft((prev) => ({ ...prev, customGoldPieces: gp }))
              }
              onResetPackage={() =>
                setDraft((prev) => ({
                  ...prev,
                  equipmentMode: 'package',
                  customInventory: buildStartingPackageInventory(selectedClass),
                  customGoldPieces: 15,
                }))
              }
              onChangeInventory={(nextInv, nextGold) =>
                setDraft((prev) => ({
                  ...prev,
                  customInventory: nextInv,
                  ...(typeof nextGold === 'number'
                    ? { customGoldPieces: nextGold }
                    : {}),
                }))
              }
            />
          )}

          {/* STEP 5: Spells (Only shown for spellcasting classes/subclasses) */}
          {activeTab === 'spells' && isSpellcaster && (
            <BuilderSpellsStep
              system={draft.system}
              selectedClass={selectedClass}
              level={draft.level}
              selectedSpellNames={draft.selectedSpellNames ?? []}
              spellSaveDc={spellStats.spellSaveDc}
              spellAttackBonus={spellStats.spellAttackBonus}
              spellSlots={previewSheet.spellSlots}
              allowHomebrew={draft.preferences?.allowHomebrew ?? true}
              homebrewSpells={homebrewSpells}
              onToggleSpell={(spellName) =>
                setDraft((prev) => {
                  const curr = prev.selectedSpellNames ?? [];
                  const exists = curr.includes(spellName);
                  return {
                    ...prev,
                    selectedSpellNames: exists
                      ? curr.filter((n) => n !== spellName)
                      : [...curr, spellName],
                  };
                })
              }
              onAddSpell={(spellName) =>
                setDraft((prev) => {
                  const curr = prev.selectedSpellNames ?? [];
                  if (curr.includes(spellName)) return prev;
                  return {
                    ...prev,
                    selectedSpellNames: [...curr, spellName],
                  };
                })
              }
              onRestoreDefaults={() =>
                setDraft((prev) => ({
                  ...prev,
                  selectedSpellNames: selectedClass.startingSpells.map(
                    (s) => s.name
                  ),
                }))
              }
              onCreateHomebrewSpell={(entry) =>
                setHomebrewSpells((prev) => [...prev, entry])
              }
            />
          )}

          {/* STEP 6: Skill Selection (Full Edition Skills + Class Skill * & Auto Bonus) */}
          {activeTab === 'skills' && (
            <BuilderSkillsStep
              system={draft.system}
              selectedClass={selectedClass}
              level={draft.level}
              abilities={finalAbilities}
              skillCap={skillCap}
              selectedSkillIds={draft.selectedSkillIds ?? skillCap.lockedSkillIds}
              expertiseSkillIds={draft.expertiseSkillIds ?? []}
              onToggleSkill={handleToggleSkill}
              onToggleExpertise={handleToggleExpertise}
            />
          )}

          {/* STEP 7: Feat Selection (Only shown when standalone feats apply) */}
          {activeTab === 'feats' && featAllocation.showFeatsTab && (
            <BuilderFeatsStep
              system={draft.system}
              allocation={featAllocation}
              selectedFeats={draft.selectedFeats ?? []}
              onChangeFeatSlot={(slotIdx, featId) =>
                setDraft((prev) => {
                  const next = [...(prev.selectedFeats ?? [])];
                  while (next.length <= slotIdx) next.push('');
                  next[slotIdx] = featId;
                  return { ...prev, selectedFeats: next };
                })
              }
            />
          )}

          {/* STEP 8: Review & Sheet (Tabbed Review View) */}
          {activeTab === 'review' && (
            <BuilderReviewTabs
              previewSheet={previewSheet}
              selectedRace={selectedRace}
              selectedClass={selectedClass}
              selectedSubclass={selectedSubclass}
              selectedBg={selectedBg}
              isSpellcaster={isSpellcaster}
              showFeatsTab={featAllocation.showFeatsTab}
              isEditing={mode === 'edit'}
              onJumpToStep={goToTab}
              onSaveCharacter={handleSave}
            />
          )}

          {/* Bottom Step Navigation Footer */}
          {activeTab !== 'preferences' && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
              {prevTab ? (
                <button
                  type="button"
                  data-testid="builder-prev-step-btn"
                  onClick={() => goToTab(prevTab.id)}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5 whitespace-nowrap cursor-pointer shadow-sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                  {prevTab.stepNumber}. {prevTab.label}
                </button>
              ) : (
                <div />
              )}

              {nextTab ? (
                <button
                  type="button"
                  data-testid="builder-next-step-btn"
                  onClick={() => goToTab(nextTab.id)}
                  className="px-5 py-2.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  Next: {nextTab.stepNumber}. {nextTab.label}
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSave}
                  className="px-5 py-2.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] disabled:opacity-50 text-[#111014] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  {saving
                    ? 'Saving...'
                    : mode === 'edit'
                      ? 'Save Changes & Open Sheet'
                      : 'Create & Open Sheet'}
                </button>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Sourcebook PDF Viewer Modal */}
      {activePdfBook && (
        <SourcebookPdfModal
          book={activePdfBook}
          uploadedPdf={uploadedPdfs[activePdfBook.id]}
          onUploadedPdfChange={(bookId, info) =>
            setUploadedPdfs((prev) => {
              const next = { ...prev };
              if (info) next[bookId] = info;
              else delete next[bookId];
              return next;
            })
          }
          onClose={() => setActivePdfBook(null)}
        />
      )}
    </div>
  );
};
