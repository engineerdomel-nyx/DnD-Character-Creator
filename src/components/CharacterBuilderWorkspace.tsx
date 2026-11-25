import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Coins,
  Dices,
  ExternalLink,
  FileText,
  Plus,
  RefreshCw,
  Save,
  Search,
  Settings,
  Shield,
  Sparkles,
  Swords,
  UserCheck,
} from 'lucide-react';
import { BuilderLiveSummaryBar } from './BuilderLiveSummaryBar';
import { EquipmentManagerPanel } from './EquipmentManagerPanel';
import {
  SourcebookPdfModal,
  type UploadedPdfInfo,
} from './SourcebookPdfModal';
import {
  COMPENDIUM_ENTRIES,
  OFFICIAL_RULEBOOKS,
  type RulebookMetadata,
} from '../data/compendiumData';
import { getHigherLevelFeatures } from '../data/levelUpData';
import {
  BACKGROUND_OPTIONS,
  CLASS_OPTIONS,
  EQUIPMENT_CATALOG,
  getLanguageCatalogForSystem,
  ORIGIN_FEATS_2024,
  PORTRAIT_OPTIONS,
  RACE_OPTIONS,
  SPELL_CATALOG,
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
  getPointBuyBudget,
  getPointBuyCost,
  getTotalPointBuySpent,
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
import { buildStartingPackageInventory } from '../engine/inventoryManager';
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
  AbilityScores,
  CharacterSheet,
  GameSystem,
  HomebrewEntry,
  SpellEntry,
} from '../types/ttrpg';

export type BuilderTabId =
  | 'preferences'
  | 'origin'
  | 'species-class'
  | 'abilities'
  | 'equipment'
  | 'spells'
  | 'review';

interface CharacterBuilderWorkspaceProps {
  isOpen: boolean;
  mode: 'create' | 'edit';
  initialSystem?: GameSystem;
  initialCharacter?: CharacterSheet;
  onClose: () => void;
  onSaveNew: (created: CharacterSheet) => Promise<void>;
  onSaveEdited: (updated: CharacterSheet) => Promise<void>;
}

const BUILDER_TABS: { id: BuilderTabId; num: number; label: string }[] = [
  { id: 'preferences', num: 1, label: 'Home & Preferences' },
  { id: 'origin', num: 2, label: 'Origin & Details' },
  { id: 'species-class', num: 3, label: 'Species & Class' },
  { id: 'abilities', num: 4, label: 'Ability Scores' },
  { id: 'equipment', num: 5, label: 'Equipment' },
  { id: 'spells', num: 6, label: 'Spells' },
  { id: 'review', num: 7, label: 'Review & Sheet' },
];

const SYSTEM_ORDER: GameSystem[] = ['5e-2024', '5e-2014', 'pf2e', 'pf1e'];

const ALIGNMENT_OPTIONS = [
  'Lawful Good',
  'Neutral Good',
  'Chaotic Good',
  'Lawful Neutral',
  'True Neutral',
  'Chaotic Neutral',
  'Lawful Evil',
  'Neutral Evil',
  'Chaotic Evil',
];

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

function computePriorityAssignment(
  pool: number[],
  keyAbility: AbilityKey,
  castingAbility?: AbilityKey
): Record<AbilityKey, number> {
  const sortedIndices = pool
    .map((val, idx) => ({ val, idx }))
    .sort((a, b) => b.val - a.val)
    .map((item) => item.idx);

  const priority: AbilityKey[] = [keyAbility];
  if (!priority.includes('con')) priority.push('con');
  if (castingAbility && !priority.includes(castingAbility)) {
    priority.push(castingAbility);
  }
  for (const ab of ['dex', 'wis', 'str', 'int', 'cha'] as AbilityKey[]) {
    if (!priority.includes(ab)) priority.push(ab);
  }

  const next = { ...DEFAULT_SLOT_ASSIGNMENT };
  priority.forEach((ab, orderIdx) => {
    next[ab] = sortedIndices[orderIdx] ?? orderIdx;
  });
  return next;
}

export const CharacterBuilderWorkspace: React.FC<
  CharacterBuilderWorkspaceProps
> = ({
  isOpen,
  mode,
  initialSystem,
  initialCharacter,
  onClose,
  onSaveNew,
  onSaveEdited,
}) => {
  const [activeTab, setActiveTab] = useState<BuilderTabId>('preferences');
  const [visitedTabs, setVisitedTabs] = useState<Set<BuilderTabId>>(
    () => new Set<BuilderTabId>(['preferences'])
  );
  const [draft, setDraft] = useState<CharacterWizardDraft>(() =>
    createInitialBuilderDraft('5e-2024')
  );
  const [rolledPool, setRolledPool] = useState<RolledScoreSet[]>(() =>
    rollAbilityPool()
  );
  const [slotAssignment, setSlotAssignment] = useState<Record<AbilityKey, number>>(
    DEFAULT_SLOT_ASSIGNMENT
  );
  const [homebrewSpells, setHomebrewSpells] = useState<SpellEntry[]>([]);
  const [spellSearch, setSpellSearch] = useState('');
  const [spellLevelFilter, setSpellLevelFilter] = useState<'all' | number>('all');
  const [bookSearch, setBookSearch] = useState('');
  const [activePdfBook, setActivePdfBook] = useState<RulebookMetadata | null>(null);
  const [uploadedPdfs, setUploadedPdfs] = useState<Record<string, UploadedPdfInfo>>({});
  const [bgSearch, setBgSearch] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/sourcebooks/pdfs')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.uploaded && typeof data.uploaded === 'object') {
          setUploadedPdfs(data.uploaded);
        }
      })
      .catch(() => {
        // Optional manifest fetch
      });
    return () => {
      active = false;
    };
  }, []);
  const [bgSourceFilter, setBgSourceFilter] = useState<string>('all');
  const [raceSearch, setRaceSearch] = useState('');
  const [raceSourceFilter, setRaceSourceFilter] = useState<string>('all');
  const [showRaceBrowser, setShowRaceBrowser] = useState(true);
  const [subclassSearch, setSubclassSearch] = useState('');
  const [subclassSourceFilter, setSubclassSourceFilter] = useState<string>('all');
  const [equipmentFilter, setEquipmentFilter] = useState<
    'all' | 'armor' | 'shield' | 'weapon' | 'gear'
  >('all');
  const [validationError, setValidationError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [classSubTab, setClassSubTab] = useState<'features' | 'spells'>('features');
  const [openAccordion, setOpenAccordion] = useState<string>('skills');
  const [showHigherLevels, setShowHigherLevels] = useState(false);
  const [showHpManager, setShowHpManager] = useState(false);
  const [quickD20, setQuickD20] = useState<number | null>(null);

  // Sync draft when opening in create vs edit mode
  useEffect(() => {
    if (!isOpen) return;
    setValidationError('');
    setSpellSearch('');
    setSpellLevelFilter('all');
    setBookSearch('');
    setBgSearch('');
    setBgSourceFilter('all');
    setRaceSearch('');
    setRaceSourceFilter('all');
    setShowRaceBrowser(mode === 'create');
    setSubclassSearch('');
    setSubclassSourceFilter('all');
    if (mode === 'edit' && initialCharacter) {
      const hydrated = hydrateDraftFromCharacter(initialCharacter);
      setDraft(hydrated);
      if (hydrated.abilityMethod === 'standard-array') {
        const used = new Set<number>();
        const matched = { ...DEFAULT_SLOT_ASSIGNMENT };
        for (const ab of ABILITY_ORDER) {
          const idx = STANDARD_ARRAY.findIndex(
            (val, i) => val === hydrated.baseAbilities[ab] && !used.has(i)
          );
          if (idx !== -1) {
            used.add(idx);
            matched[ab] = idx;
          }
        }
        setSlotAssignment(matched);
      } else if (hydrated.abilityMethod === 'rolled') {
        setRolledPool(
          ABILITY_ORDER.map((ab, idx) => ({
            id: `set-${idx + 1}`,
            initialDice: [],
            finalDice: [],
            rerolledIndices: [],
            droppedIndex: -1,
            total: hydrated.baseAbilities[ab],
          }))
        );
        setSlotAssignment(DEFAULT_SLOT_ASSIGNMENT);
      }
      setActiveTab('species-class');
      setVisitedTabs(new Set<BuilderTabId>(BUILDER_TABS.map((t) => t.id)));
    } else {
      setDraft(createInitialBuilderDraft(initialSystem ?? '5e-2024'));
      setSlotAssignment(DEFAULT_SLOT_ASSIGNMENT);
      setRolledPool(rollAbilityPool());
      setActiveTab('preferences');
      setVisitedTabs(new Set<BuilderTabId>(['preferences']));
    }
  }, [isOpen, mode, initialSystem, initialCharacter]);

  // Mark each tab as visited as the user navigates through the builder
  useEffect(() => {
    if (!isOpen) return;
    setVisitedTabs((prev) => {
      if (prev.has(activeTab)) return prev;
      const next = new Set(prev);
      next.add(activeTab);
      return next;
    });
  }, [isOpen, activeTab]);

  // Fetch community homebrew spells for Homebrew toggle integration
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
              saveType: hb.saveOrAc?.includes('DEX')
                ? 'DEX'
                : hb.saveOrAc?.includes('CON')
                  ? 'CON'
                  : hb.saveOrAc?.includes('WIS')
                    ? 'WIS'
                    : 'Attack',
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

  const prefs = draft.preferences ?? DEFAULT_PREFERENCES;

  const systemBooks = useMemo(
    () => OFFICIAL_RULEBOOKS.filter((b) => b.system === draft.system),
    [draft.system]
  );

  const activeEnabledBookIds = useMemo(() => {
    const validIds = new Set(systemBooks.map((b) => b.id));
    if (!prefs.enabledBookIds) {
      return new Set(systemBooks.map((b) => b.id));
    }
    const filtered = prefs.enabledBookIds.filter((id) => validIds.has(id));
    return new Set(filtered);
  }, [systemBooks, prefs.enabledBookIds]);

  const allSystemRaces = useMemo(
    () => RACE_OPTIONS.filter((r) => r.system === draft.system),
    [draft.system]
  );
  const systemRaces = useMemo(() => {
    const enabled = allSystemRaces.filter(
      (r) => !r.bookId || activeEnabledBookIds.has(r.bookId)
    );
    return enabled.length > 0 ? enabled : allSystemRaces;
  }, [allSystemRaces, activeEnabledBookIds]);
  const raceSourceOptions = useMemo(() => {
    const map = new Map<string, { id: string; code: string; title: string; count: number }>();
    for (const r of systemRaces) {
      const key = r.bookId || r.sourceCode || 'core';
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        const bookMeta = systemBooks.find((b) => b.id === key);
        map.set(key, {
          id: key,
          code: bookMeta?.shortCode ?? r.sourceCode ?? 'CORE',
          title: bookMeta?.title ?? r.sourceBook ?? 'Core Rules',
          count: 1,
        });
      }
    }
    return Array.from(map.values());
  }, [systemRaces, systemBooks]);
  const filteredRaces = useMemo(() => {
    const q = raceSearch.trim().toLowerCase();
    return systemRaces.filter((r) => {
      const key = r.bookId || r.sourceCode || 'core';
      if (raceSourceFilter !== 'all' && key !== raceSourceFilter) return false;
      if (!q) return true;
      const hay = [
        r.name,
        r.sourceBook ?? '',
        r.sourceCode ?? '',
        r.creatureType ?? '',
        r.size,
        ...r.languages,
        ...r.traits.map((t) => `${t.name} ${t.summary}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [systemRaces, raceSearch, raceSourceFilter]);
  const allSystemClasses = useMemo(
    () => CLASS_OPTIONS.filter((c) => c.system === draft.system),
    [draft.system]
  );
  const systemClasses = useMemo(() => {
    const enabled = allSystemClasses.filter(
      (c) => !c.bookId || activeEnabledBookIds.has(c.bookId)
    );
    return enabled.length > 0 ? enabled : allSystemClasses;
  }, [allSystemClasses, activeEnabledBookIds]);
  const allSystemBackgrounds = useMemo(
    () => BACKGROUND_OPTIONS.filter((b) => b.system === draft.system),
    [draft.system]
  );
  const systemBackgrounds = useMemo(() => {
    const enabled = allSystemBackgrounds.filter(
      (b) => !b.bookId || activeEnabledBookIds.has(b.bookId)
    );
    return enabled.length > 0 ? enabled : allSystemBackgrounds;
  }, [allSystemBackgrounds, activeEnabledBookIds]);

  const bgSourceOptions = useMemo(() => {
    const map = new Map<string, { id: string; code: string; title: string; count: number }>();
    for (const bg of systemBackgrounds) {
      const key = bg.bookId || 'other';
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        const bookMeta = systemBooks.find((b) => b.id === key);
        map.set(key, {
          id: key,
          code: bookMeta?.shortCode ?? bg.sourceCode,
          title: bookMeta?.title ?? bg.sourceBook,
          count: 1,
        });
      }
    }
    return Array.from(map.values());
  }, [systemBackgrounds, systemBooks]);

  const filteredBackgrounds = useMemo(() => {
    const q = bgSearch.trim().toLowerCase();
    return systemBackgrounds.filter((bg) => {
      if (bgSourceFilter !== 'all' && bg.bookId !== bgSourceFilter) return false;
      if (!q) return true;
      const hay = [
        bg.name,
        bg.sourceBook,
        bg.sourceCode,
        bg.originFeat ?? '',
        bg.featureName ?? '',
        ...bg.trainedSkills,
        ...(bg.toolProficiencies ?? []),
        bg.summary,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [systemBackgrounds, bgSearch, bgSourceFilter]);

  const selectedRace = useMemo(
    () =>
      systemRaces.find((r) => r.id === draft.raceId) ??
      allSystemRaces.find((r) => r.id === draft.raceId) ??
      systemRaces[0],
    [systemRaces, allSystemRaces, draft.raceId]
  );
  const selectedClass = useMemo(
    () =>
      systemClasses.find((c) => c.id === draft.classId) ??
      allSystemClasses.find((c) => c.id === draft.classId) ??
      systemClasses[0],
    [systemClasses, allSystemClasses, draft.classId]
  );
  const selectedBg = useMemo(
    () =>
      systemBackgrounds.find((b) => b.id === draft.backgroundId) ??
      allSystemBackgrounds.find((b) => b.id === draft.backgroundId),
    [systemBackgrounds, allSystemBackgrounds, draft.backgroundId]
  );

  const allClassSubclasses = useMemo(
    () =>
      SUBCLASS_OPTIONS.filter(
        (s) => s.classId === selectedClass.id && s.system === draft.system
      ),
    [selectedClass.id, draft.system]
  );

  const classSubclasses = useMemo(() => {
    const enabled = allClassSubclasses.filter(
      (s) => !s.bookId || activeEnabledBookIds.has(s.bookId)
    );
    return enabled.length > 0 ? enabled : allClassSubclasses;
  }, [allClassSubclasses, activeEnabledBookIds]);

  const subclassSourceOptions = useMemo(() => {
    const map = new Map<string, { id: string; code: string; title: string; count: number }>();
    for (const sub of classSubclasses) {
      const key = sub.bookId || 'other';
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        const bookMeta = systemBooks.find((b) => b.id === key);
        map.set(key, {
          id: key,
          code: bookMeta?.shortCode ?? sub.sourceCode,
          title: bookMeta?.title ?? sub.sourceBook,
          count: 1,
        });
      }
    }
    return Array.from(map.values());
  }, [classSubclasses, systemBooks]);

  const filteredSubclasses = useMemo(() => {
    const q = subclassSearch.trim().toLowerCase();
    return classSubclasses.filter((sub) => {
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
  }, [classSubclasses, subclassSearch, subclassSourceFilter]);

  const selectedSubclass = useMemo(
    () =>
      classSubclasses.find((s) => s.id === draft.subclassId) ??
      allClassSubclasses.find((s) => s.id === draft.subclassId) ??
      classSubclasses[0],
    [classSubclasses, allClassSubclasses, draft.subclassId]
  );

  const editionBonuses = useMemo(
    () => computeEditionAbilityBonuses(draft),
    [draft]
  );

  const finalIntScore = draft.baseAbilities.int + editionBonuses.int;

  const skillCap = useMemo(
    () =>
      computeLevel1SkillCap({
        system: draft.system,
        classId: selectedClass.id,
        raceId: selectedRace.id,
        backgroundId: selectedBg?.id ?? '',
        intScore: finalIntScore,
        favoredClassBonus: draft.favoredClassBonus,
        customOriginFeat: draft.customOriginFeat,
      }),
    [
      draft.system,
      selectedClass.id,
      selectedRace.id,
      selectedBg?.id,
      finalIntScore,
      draft.favoredClassBonus,
      draft.customOriginFeat,
    ]
  );

  const languageCap = useMemo(
    () =>
      computeLanguageCap({
        system: draft.system,
        intScore: finalIntScore,
        raceId: selectedRace.id,
        backgroundId: selectedBg?.id ?? '',
      }),
    [draft.system, finalIntScore, selectedRace.id, selectedBg?.id]
  );

  const systemLanguageCatalog = useMemo(
    () => getLanguageCatalogForSystem(draft.system),
    [draft.system]
  );

  const effectiveSelectedSkills = useMemo(
    () =>
      enforceLevel1SkillCap(
        draft.selectedSkillIds ?? [],
        skillCap.lockedSkillIds,
        skillCap.maxClassSkillPicks
      ),
    [draft.selectedSkillIds, skillCap.lockedSkillIds, skillCap.maxClassSkillPicks]
  );

  const selectedClassSkillCount = useMemo(() => {
    const lockedSet = new Set(skillCap.lockedSkillIds);
    return effectiveSelectedSkills.filter((id) => !lockedSet.has(id)).length;
  }, [effectiveSelectedSkills, skillCap.lockedSkillIds]);

  const effectiveExpertiseSkills = useMemo(
    () =>
      enforceExpertiseCap(
        draft.expertiseSkillIds ?? [],
        effectiveSelectedSkills,
        skillCap.maxExpertise
      ),
    [draft.expertiseSkillIds, effectiveSelectedSkills, skillCap.maxExpertise]
  );

  const effectiveSelectedLanguages = useMemo(
    () =>
      enforceLanguageCap(
        draft.selectedLanguages ?? [],
        languageCap.fixedLanguages,
        languageCap.totalMaxLanguages
      ),
    [draft.selectedLanguages, languageCap.fixedLanguages, languageCap.totalMaxLanguages]
  );

  // Keep draft skills, expertise, and languages strictly synced in real-time when INT, Race, Class, or Background changes
  useEffect(() => {
    const rawSkills = draft.selectedSkillIds ?? [];
    const rawExp = draft.expertiseSkillIds ?? [];
    const rawLangs = draft.selectedLanguages ?? [];
    const skillsChanged =
      rawSkills.length !== effectiveSelectedSkills.length ||
      rawSkills.some((v, idx) => v !== effectiveSelectedSkills[idx]);
    const expChanged =
      rawExp.length !== effectiveExpertiseSkills.length ||
      rawExp.some((v, idx) => v !== effectiveExpertiseSkills[idx]);
    const langsChanged =
      rawLangs.length !== effectiveSelectedLanguages.length ||
      rawLangs.some((v, idx) => v !== effectiveSelectedLanguages[idx]);

    if (skillsChanged || expChanged || langsChanged) {
      setDraft((prev) => ({
        ...prev,
        selectedSkillIds: effectiveSelectedSkills,
        expertiseSkillIds: effectiveExpertiseSkills,
        selectedLanguages: effectiveSelectedLanguages,
      }));
    }
  }, [
    draft.selectedSkillIds,
    draft.expertiseSkillIds,
    draft.selectedLanguages,
    effectiveSelectedSkills,
    effectiveExpertiseSkills,
    effectiveSelectedLanguages,
  ]);

  const enabledComplementarySpells = useMemo<SpellEntry[]>(() => {
    return COMPENDIUM_ENTRIES.filter(
      (entry) =>
        entry.system === draft.system &&
        entry.spellTemplate &&
        (!entry.bookId || activeEnabledBookIds.has(entry.bookId))
    ).map((entry) => ({
      ...entry.spellTemplate!,
      id: `comp-${entry.id}`,
    }));
  }, [draft.system, activeEnabledBookIds]);

  const extraSpellPool = useMemo(
    () => [...homebrewSpells, ...enabledComplementarySpells],
    [homebrewSpells, enabledComplementarySpells]
  );

  const previewSheet = useMemo(
    () =>
      buildCharacterFromWizard(
        {
          ...draft,
          name: draft.name.trim() || 'Unnamed Adventurer',
        },
        {
          homebrewSpells: extraSpellPool,
          previousSheet: mode === 'edit' ? initialCharacter : undefined,
        }
      ),
    [draft, extraSpellPool, mode, initialCharacter]
  );

  const previewAc = useMemo(
    () => calculateArmorClass(previewSheet),
    [previewSheet]
  );
  const previewSpellStats = useMemo(
    () => calculateSpellcastingStats(previewSheet),
    [previewSheet]
  );

  const pointBuyCfg = useMemo(
    () => getPointBuyBudget(draft.system),
    [draft.system]
  );
  const pointBuySpent = useMemo(
    () => getTotalPointBuySpent(draft.baseAbilities, draft.system),
    [draft.baseAbilities, draft.system]
  );

  const availableSpells = useMemo(() => {
    const existingSpells =
      mode === 'edit' && initialCharacter && initialCharacter.system === draft.system
        ? initialCharacter.spells
        : [];
    const basePool = [
      ...existingSpells,
      ...selectedClass.startingSpells,
      ...SPELL_CATALOG.filter((s) => s.system === draft.system),
      ...enabledComplementarySpells,
    ];
    const deduped: Omit<SpellEntry, 'id'>[] = [];
    const seen = new Set<string>();
    for (const sp of basePool) {
      if (!seen.has(sp.name)) {
        seen.add(sp.name);
        deduped.push(sp);
      }
    }
    const hbForSystem = prefs.allowHomebrew
      ? homebrewSpells.filter((s) => s.system === draft.system)
      : [];
    return { official: deduped, homebrew: hbForSystem };
  }, [
    mode,
    initialCharacter,
    selectedClass.startingSpells,
    draft.system,
    enabledComplementarySpells,
    prefs.allowHomebrew,
    homebrewSpells,
  ]);

  if (!isOpen) return null;

  const currentTabIndex = BUILDER_TABS.findIndex((t) => t.id === activeTab);
  const nextTab = BUILDER_TABS[currentTabIndex + 1];
  const prevTab = BUILDER_TABS[currentTabIndex - 1];

  function updatePreferences(patch: Partial<CharacterWizardDraft['preferences']>) {
    setDraft((prev) => ({
      ...prev,
      preferences: {
        ...DEFAULT_PREFERENCES,
        ...(prev.preferences ?? {}),
        ...patch,
      },
    }));
  }

  function toggleSourcebook(bookId: string) {
    const next = new Set(activeEnabledBookIds);
    if (next.has(bookId)) {
      next.delete(bookId);
    } else {
      next.add(bookId);
    }
    updatePreferences({ enabledBookIds: Array.from(next) });
  }

  function handleSelectSystem(nextSystem: GameSystem) {
    setValidationError('');
    setBgSearch('');
    setBgSourceFilter('all');
    setRaceSearch('');
    setRaceSourceFilter('all');
    setSubclassSearch('');
    setSubclassSourceFilter('all');
    const nextRace = RACE_OPTIONS.find((r) => r.system === nextSystem)!;
    const nextClass = CLASS_OPTIONS.find((c) => c.system === nextSystem)!;
    const nextBg = BACKGROUND_OPTIONS.find((b) => b.system === nextSystem);
    const nextSub = SUBCLASS_OPTIONS.find((s) => s.classId === nextClass.id);
    const goldCfg = STARTING_GOLD_BY_CLASS[nextClass.id];

    setDraft((prev) => ({
      ...prev,
      system: nextSystem,
      raceId: nextRace.id,
      classId: nextClass.id,
      subclassId: nextSub?.id ?? '',
      backgroundId: nextBg?.id ?? '',
      preferences: {
        ...DEFAULT_PREFERENCES,
        ...(prev.preferences ?? {}),
        enabledBookIds: undefined,
      },
      portraitUrl:
        mode === 'edit'
          ? prev.portraitUrl
          : PORTRAIT_OPTIONS.find((p) =>
              nextSystem === '5e-2014'
                ? p.id === 'portrait-wizard'
                : nextSystem === 'pf1e'
                  ? p.id === 'portrait-magus'
                  : nextSystem === 'pf2e'
                    ? p.id === 'portrait-cleric'
                    : p.id === 'portrait-paladin'
            )?.url ?? prev.portraitUrl,
      deity:
        nextSystem === 'pf2e'
          ? prev.deity || 'Sarenrae'
          : nextSystem === 'pf1e'
            ? prev.deity || 'Iomedae'
            : '',
      homeland: nextSystem === 'pf1e' ? prev.homeland || 'Varisia' : '',
      bgPrimaryAbility: nextBg?.abilityOptions[0] ?? nextClass.keyAbility,
      bgSecondaryAbility:
        nextBg?.abilityOptions[1] ??
        nextBg?.abilityOptions.find((a) => a !== nextClass.keyAbility) ??
        'con',
      humanBonusAbility: nextClass.keyAbility,
      selectedSkillIds: nextClass.classSkills
        .filter((s) => s.rank !== 'untrained')
        .map((s) => s.id),
      expertiseSkillIds: nextClass.classSkills
        .filter((s) => s.rank === 'expert')
        .map((s) => s.id),
      selectedLanguages: [...nextRace.languages],
      startingGoldBudget: goldCfg?.defaultGp ?? 125,
      customInventory: mode === 'edit' ? prev.customInventory : undefined,
      customGoldPieces: mode === 'edit' ? prev.customGoldPieces : undefined,
      selectedSpellNames: nextClass.startingSpells.map((s) => s.name),
    }));
  }

  function handleSelectClass(classId: string) {
    setSubclassSearch('');
    setSubclassSourceFilter('all');
    const nextCls =
      systemClasses.find((c) => c.id === classId) ??
      allSystemClasses.find((c) => c.id === classId) ??
      systemClasses[0];
    const nextSubs = SUBCLASS_OPTIONS.filter(
      (s) => s.classId === nextCls.id && s.system === draft.system
    );
    const nextSub =
      nextSubs.find((s) => !s.bookId || activeEnabledBookIds.has(s.bookId)) ??
      nextSubs[0];
    const goldCfg = STARTING_GOLD_BY_CLASS[nextCls.id];
    setDraft((prev) => ({
      ...prev,
      classId: nextCls.id,
      subclassId: nextSub?.id ?? '',
      humanBonusAbility: nextCls.keyAbility,
      selectedSkillIds: nextCls.classSkills
        .filter((s) => s.rank !== 'untrained')
        .map((s) => s.id),
      expertiseSkillIds: nextCls.classSkills
        .filter((s) => s.rank === 'expert')
        .map((s) => s.id),
      startingGoldBudget: goldCfg?.defaultGp ?? prev.startingGoldBudget,
      customInventory: mode === 'edit' ? prev.customInventory : undefined,
      customGoldPieces: mode === 'edit' ? prev.customGoldPieces : undefined,
      selectedSpellNames: nextCls.startingSpells.map((s) => s.name),
    }));
  }

  function handleSelectBackground(bgId: string) {
    const bg = allSystemBackgrounds.find((b) => b.id === bgId);
    const primary = bg?.abilityOptions[0] ?? draft.bgPrimaryAbility ?? 'str';
    const secondary =
      bg?.abilityOptions[1] ??
      bg?.abilityOptions.find((a) => a !== primary) ??
      draft.bgSecondaryAbility ??
      'con';
    const tertiary =
      bg?.abilityOptions[2] ??
      bg?.abilityOptions.find((a) => a !== primary && a !== secondary) ??
      draft.bgTertiaryAbility ??
      'wis';
    setDraft((prev) => ({
      ...prev,
      backgroundId: bgId,
      bgPrimaryAbility: primary,
      bgSecondaryAbility: secondary,
      bgTertiaryAbility: tertiary,
    }));
  }

  function toggleSkill(skillId: string) {
    if (skillCap.lockedSkillIds.includes(skillId)) return; // background & automatic class skills are locked
    setDraft((prev) => {
      const current = enforceLevel1SkillCap(
        prev.selectedSkillIds ?? [],
        skillCap.lockedSkillIds,
        skillCap.maxClassSkillPicks
      );
      const lockedSet = new Set(skillCap.lockedSkillIds);
      const isSelected = current.includes(skillId);
      let nextSkills: string[];
      if (isSelected) {
        nextSkills = current.filter((id) => id !== skillId);
      } else {
        const nonLockedCount = current.filter((id) => !lockedSet.has(id)).length;
        if (nonLockedCount >= skillCap.maxClassSkillPicks) return prev;
        nextSkills = [...current, skillId];
      }
      const nextExp = enforceExpertiseCap(
        (prev.expertiseSkillIds ?? []).filter((id) => nextSkills.includes(id)),
        nextSkills,
        skillCap.maxExpertise
      );
      return {
        ...prev,
        selectedSkillIds: nextSkills,
        expertiseSkillIds: nextExp,
      };
    });
  }

  function toggleExpertise(skillId: string) {
    if (skillCap.maxExpertise <= 0) return;
    setDraft((prev) => {
      const currentSkills = enforceLevel1SkillCap(
        prev.selectedSkillIds ?? [],
        skillCap.lockedSkillIds,
        skillCap.maxClassSkillPicks
      );
      if (!currentSkills.includes(skillId)) return prev;
      const currentExp = enforceExpertiseCap(
        prev.expertiseSkillIds ?? [],
        currentSkills,
        skillCap.maxExpertise
      );
      let nextExp: string[];
      if (currentExp.includes(skillId)) {
        nextExp = currentExp.filter((id) => id !== skillId);
      } else {
        if (currentExp.length >= skillCap.maxExpertise) return prev;
        nextExp = [...currentExp, skillId];
      }
      return {
        ...prev,
        expertiseSkillIds: nextExp,
      };
    });
  }

  function toggleLanguage(lang: string) {
    if (languageCap.fixedLanguages.includes(lang)) return; // racial/ancestry fixed languages stay known
    setDraft((prev) => {
      const current = enforceLanguageCap(
        prev.selectedLanguages ?? [],
        languageCap.fixedLanguages,
        languageCap.totalMaxLanguages
      );
      if (current.includes(lang)) {
        return {
          ...prev,
          selectedLanguages: current.filter((l) => l !== lang),
        };
      }
      if (current.length >= languageCap.totalMaxLanguages) return prev;
      return {
        ...prev,
        selectedLanguages: [...current, lang],
      };
    });
  }

  function handleSelectMethod(method: AbilityMethod) {
    setValidationError('');
    if (method === 'standard-array') {
      const nextAbilities = mapSlotsToAbilities(slotAssignment, STANDARD_ARRAY);
      setDraft((prev) => ({
        ...prev,
        abilityMethod: method,
        baseAbilities: nextAbilities,
      }));
    } else if (method === 'rolled') {
      const poolVals = rolledPool.map((r) => r.total);
      const nextAbilities = mapSlotsToAbilities(slotAssignment, poolVals);
      setDraft((prev) => ({
        ...prev,
        abilityMethod: method,
        baseAbilities: nextAbilities,
      }));
    } else if (method === 'point-buy') {
      const defaults: AbilityScores =
        draft.system === 'pf1e'
          ? { str: 14, dex: 12, con: 14, int: 12, wis: 10, cha: 10 }
          : { str: 15, dex: 14, con: 13, int: 12, wis: 10, cha: 8 };
      setDraft((prev) => ({
        ...prev,
        abilityMethod: method,
        baseAbilities: defaults,
      }));
    } else {
      setDraft((prev) => ({ ...prev, abilityMethod: method }));
    }
  }

  function handleRollAll() {
    const nextPool = rollAbilityPool();
    setRolledPool(nextPool);
    if (draft.abilityMethod === 'rolled') {
      const nextAbilities = mapSlotsToAbilities(
        slotAssignment,
        nextPool.map((r) => r.total)
      );
      setDraft((prev) => ({ ...prev, baseAbilities: nextAbilities }));
    }
  }

  function handleRerollOne(index: number) {
    const nextPool = rolledPool.map((set, i) =>
      i === index ? roll4d6RerollOnesDropLowest(Math.random, `set-${i + 1}`) : set
    );
    setRolledPool(nextPool);
    if (draft.abilityMethod === 'rolled') {
      const nextAbilities = mapSlotsToAbilities(
        slotAssignment,
        nextPool.map((r) => r.total)
      );
      setDraft((prev) => ({ ...prev, baseAbilities: nextAbilities }));
    }
  }

  function handleAssignSlot(ability: AbilityKey, targetSlotIndex: number) {
    const currentSlotForAbility = slotAssignment[ability];
    const swappedAbility = ABILITY_ORDER.find(
      (k) => k !== ability && slotAssignment[k] === targetSlotIndex
    );
    const nextAssignment: Record<AbilityKey, number> = {
      ...slotAssignment,
      [ability]: targetSlotIndex,
    };
    if (swappedAbility) {
      nextAssignment[swappedAbility] = currentSlotForAbility;
    }
    setSlotAssignment(nextAssignment);
    const poolVals = getPoolValues(draft.abilityMethod, rolledPool);
    setDraft((prev) => ({
      ...prev,
      baseAbilities: mapSlotsToAbilities(nextAssignment, poolVals),
    }));
  }

  function handleAutoAssign() {
    const poolVals = getPoolValues(draft.abilityMethod, rolledPool);
    const nextAssignment = computePriorityAssignment(
      poolVals,
      selectedClass.keyAbility,
      selectedClass.castingAbility
    );
    setSlotAssignment(nextAssignment);
    setDraft((prev) => ({
      ...prev,
      baseAbilities: mapSlotsToAbilities(nextAssignment, poolVals),
    }));
  }

  function adjustPointBuy(ability: AbilityKey, delta: number) {
    const current = draft.baseAbilities[ability];
    const nextVal = current + delta;
    if (nextVal < pointBuyCfg.min || nextVal > pointBuyCfg.max) return;
    const nextAbilities = { ...draft.baseAbilities, [ability]: nextVal };
    const nextSpent = getTotalPointBuySpent(nextAbilities, draft.system);
    if (nextSpent > pointBuyCfg.budget) return;
    setDraft((prev) => ({ ...prev, baseAbilities: nextAbilities }));
  }

  function togglePurchaseItem(itemId: string) {
    const item = EQUIPMENT_CATALOG.find((e) => e.id === itemId);
    if (!item) return;
    setDraft((prev) => {
      const current = prev.purchasedItemIds ?? [];
      const exists = current.includes(itemId);
      if (exists) {
        return {
          ...prev,
          purchasedItemIds: current.filter((id) => id !== itemId),
          equippedArmorId:
            prev.equippedArmorId === itemId ? undefined : prev.equippedArmorId,
          equippedShield:
            item.category === 'shield' ? false : prev.equippedShield,
        };
      }
      const nextPurchased = [...current, itemId];
      return {
        ...prev,
        purchasedItemIds: nextPurchased,
        equippedArmorId:
          item.category === 'armor' && !prev.equippedArmorId
            ? itemId
            : prev.equippedArmorId,
        equippedShield:
          item.category === 'shield' ? true : prev.equippedShield,
      };
    });
  }

  function toggleSpell(spellName: string) {
    setDraft((prev) => {
      const current = prev.selectedSpellNames ?? [];
      const exists = current.includes(spellName);
      return {
        ...prev,
        selectedSpellNames: exists
          ? current.filter((n) => n !== spellName)
          : [...current, spellName],
      };
    });
  }

  async function handleSaveCharacter() {
    if (!draft.name.trim()) {
      setValidationError('Enter a Character Name in Origin & Details before saving.');
      setActiveTab('origin');
      return;
    }
    setValidationError('');
    setIsSaving(true);
    try {
      const built = buildCharacterFromWizard(draft, {
        homebrewSpells: extraSpellPool,
        previousSheet: mode === 'edit' ? initialCharacter : undefined,
      });
      if (mode === 'edit' && initialCharacter) {
        await onSaveEdited({ ...built, id: initialCharacter.id });
      } else {
        await onSaveNew(built);
      }
      onClose();
    } finally {
      setIsSaving(false);
    }
  }

  const abilityPoolValues = getPoolValues(draft.abilityMethod, rolledPool);
  const goldBudget =
    draft.startingGoldBudget ??
    STARTING_GOLD_BY_CLASS[selectedClass.id]?.defaultGp ??
    125;
  const purchasedItems = (draft.purchasedItemIds ?? [])
    .map((id) => EQUIPMENT_CATALOG.find((e) => e.id === id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const spentGold = purchasedItems.reduce((sum, i) => sum + i.costGp, 0);
  const remainingGold = goldBudget - spentGold;

  const filteredCatalog = EQUIPMENT_CATALOG.filter(
    (item) => equipmentFilter === 'all' || item.category === equipmentFilter
  );

  const filteredSystemBooks = systemBooks.filter((book) => {
    const q = bookSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      book.title.toLowerCase().includes(q) ||
      book.shortCode.toLowerCase().includes(q) ||
      book.bookType.toLowerCase().includes(q) ||
      book.editionYear.toLowerCase().includes(q)
    );
  });

  const matchingSpells = availableSpells.official.filter((sp) => {
    if (spellLevelFilter !== 'all' && sp.baseLevel !== spellLevelFilter) {
      return false;
    }
    const q = spellSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      sp.name.toLowerCase().includes(q) ||
      sp.school.toLowerCase().includes(q) ||
      (sp.sourceBook ?? '').toLowerCase().includes(q) ||
      sp.description.toLowerCase().includes(q)
    );
  });
  const matchingHomebrewSpells = availableSpells.homebrew.filter((sp) => {
    if (spellLevelFilter !== 'all' && sp.baseLevel !== spellLevelFilter) {
      return false;
    }
    return spellSearch.trim()
      ? sp.name.toLowerCase().includes(spellSearch.trim().toLowerCase())
      : true;
  });

  const resolvedOriginFeat =
    selectedBg?.originFeat === 'Choose Any Origin Feat'
      ? draft.customOriginFeat || 'Alert'
      : selectedBg?.originFeat;
  const hasOriginMagic = Boolean(
    resolvedOriginFeat &&
      /(Magic Initiate|Strixhaven Initiate|Initiate of High Sorcery|Spellfire Spark|Mark of|Aberrant Dragonmark|Rune Shaper|Cult of the Dragon Initiate|Emerald Enclave Fledgling)/i.test(
        resolvedOriginFeat
      )
  );
  const isSpellcaster =
    selectedClass.isFullCaster || selectedClass.isHalfCaster || hasOriginMagic;

  const subclassUnlockLevel = selectedSubclass?.unlockLevel ?? classSubclasses[0]?.unlockLevel ?? 3;
  const abilitiesValid =
    draft.abilityMethod !== 'point-buy' || pointBuySpent <= pointBuyCfg.budget;
  const speciesClassValid = Boolean(
    draft.raceId &&
      draft.classId &&
      draft.level >= 1 &&
      (draft.level < subclassUnlockLevel || Boolean(draft.subclassId))
  );
  const completedTabs: Record<BuilderTabId, boolean> = {
    preferences: Boolean(draft.system),
    origin: visitedTabs.has('origin') && draft.name.trim().length > 0,
    'species-class': visitedTabs.has('species-class') && speciesClassValid,
    abilities: visitedTabs.has('abilities') && abilitiesValid,
    equipment:
      visitedTabs.has('equipment') &&
      (draft.equipmentMode === 'package' ||
        (draft.purchasedItemIds?.length ?? 0) > 0 ||
        (draft.startingGoldBudget ?? 0) >= 0),
    spells:
      visitedTabs.has('spells') &&
      (!isSpellcaster ||
        (draft.selectedSpellNames?.length ?? 0) > 0 ||
        previewSheet.spells.length > 0),
    review:
      visitedTabs.has('review') &&
      draft.name.trim().length > 0 &&
      speciesClassValid &&
      abilitiesValid,
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Full-Screen Character Builder"
      className="fixed inset-0 z-50 flex flex-col bg-[#F5F6F8] dark:bg-slate-950 text-slate-900 dark:text-slate-100"
    >
      {/* D&D Beyond Dark Charcoal Top Header (#1C1F22) */}
      <header className="bg-[#1C1F22] text-white border-b border-black/40 px-4 sm:px-6 py-3 shrink-0">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onClose}
              aria-label="Return to Sheet"
              className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded bg-white/10 hover:bg-white/15 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Return to Sheet</span>
              <span className="sm:hidden">Back</span>
            </button>

            <div className="w-10 h-10 rounded-lg overflow-hidden border border-white/15 bg-slate-800 shrink-0 hidden sm:flex items-center justify-center">
              {draft.portraitUrl ? (
                <img
                  src={draft.portraitUrl}
                  alt="Character portrait preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-display font-semibold text-sm text-slate-300">
                  {(draft.name || 'CH').slice(0, 2).toUpperCase()}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-display text-base sm:text-lg font-semibold text-white truncate">
                  {draft.name.trim() || 'Character Builder'}
                </h1>
                <span className="hidden sm:inline text-xs font-medium text-[#1B9AF0] whitespace-nowrap">
                  · {mode === 'edit' ? 'Edit Character' : 'New Character'}
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate">
                {SYSTEM_SHORT_LABELS[draft.system]} · Level {draft.level}{' '}
                {selectedRace.name} · {previewSheet.className}
              </p>
            </div>
          </div>

          {/* Live Character Summary Vitals + Save CTA */}
          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            <div className="hidden md:flex items-center gap-5 text-xs">
              <div>
                <div className="text-slate-400">AC</div>
                <div className="font-mono-tabular text-base font-semibold text-white">
                  {previewAc.standard}
                </div>
              </div>
              <div>
                <div className="text-slate-400">Max HP</div>
                <div className="font-mono-tabular text-base font-semibold text-white">
                  {previewSheet.hp.max}
                </div>
              </div>
              <div>
                <div className="text-slate-400">Speed</div>
                <div className="font-mono-tabular text-base font-semibold text-white">
                  {previewSheet.speed} ft
                </div>
              </div>
              <div>
                <div className="text-slate-400">Init</div>
                <div className="font-mono-tabular text-base font-semibold text-white">
                  {formatSigned(getAbilityMod(previewSheet.abilities.dex))}
                </div>
              </div>
              {isSpellcaster && (
                <div>
                  <div className="text-slate-400">Spell DC</div>
                  <div className="font-mono-tabular text-base font-semibold text-white">
                    {previewSpellStats.spellSaveDc}
                  </div>
                </div>
              )}
            </div>

            <button
              key="builder-header-save"
              type="button"
              onClick={handleSaveCharacter}
              disabled={isSaving}
              className="min-h-[44px] sm:min-h-[40px] inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded bg-[#1B9AF0] text-white text-xs sm:text-sm font-semibold uppercase tracking-wide hover:bg-[#1484D1] disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Save className="w-4 h-4" />
              <span className="hidden sm:inline">
                {isSaving
                  ? 'Saving...'
                  : mode === 'edit'
                    ? 'Save Changes'
                    : 'Save & Open Sheet'}
              </span>
              <span className="sm:hidden">
                {isSaving ? 'Saving' : 'Save'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* D&D Beyond Dark Secondary Step Bar (#2D3033) with Gear, Blue-Underlined Uppercase Tabs & Sheet Icon */}
      <nav
        aria-label="Character Builder Sections"
        className="bg-[#2D3033] text-slate-300 border-b border-black/30 px-3 sm:px-6 shrink-0"
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2 sm:gap-4 h-12">
          <button
            type="button"
            aria-label="Character Preferences"
            onClick={() => {
              setValidationError('');
              setActiveTab('preferences');
            }}
            className={`w-10 h-10 sm:w-9 sm:h-9 rounded flex items-center justify-center transition-colors shrink-0 ${
              activeTab === 'preferences'
                ? 'text-[#1B9AF0] bg-white/10'
                : 'text-slate-200 hover:bg-white/10'
            }`}
          >
            <Settings className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4 sm:gap-7 overflow-x-auto no-scrollbar h-full">
            {BUILDER_TABS.map((tab) => {
              const active = activeTab === tab.id;
              const done = completedTabs[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setValidationError('');
                    setActiveTab(tab.id);
                  }}
                  className={`relative h-full flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="font-mono-tabular">{tab.num}.</span>
                  <span>{tab.label}</span>
                  {done && !active && (
                    <Check
                      aria-label={`${tab.label} completed`}
                      className="w-3.5 h-3.5 text-[#63A636] shrink-0"
                    />
                  )}
                  {active && (
                    <span className="absolute bottom-0 inset-x-0 h-[3px] bg-[#1B9AF0]" />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Review Character Sheet"
            onClick={() => {
              setValidationError('');
              setActiveTab('review');
            }}
            className={`w-9 h-9 rounded border flex items-center justify-center transition-colors shrink-0 ${
              activeTab === 'review'
                ? 'border-[#1B9AF0] text-[#1B9AF0] bg-white/10'
                : 'border-slate-500/70 text-slate-200 hover:bg-white/10'
            }`}
          >
            <UserCheck className="w-4 h-4" />
          </button>
        </div>
      </nav>

      {/* Dynamic Live Summary Bar (Class, Level, Step Progress & Ability Score Modifiers) */}
      <BuilderLiveSummaryBar
        draft={draft}
        previewSheet={previewSheet}
        selectedClass={selectedClass}
        selectedRace={selectedRace}
        activeTab={activeTab}
        completedTabs={completedTabs}
        totalTabs={BUILDER_TABS.length}
        onJumpToTab={(tab) => {
          setValidationError('');
          setActiveTab(tab);
        }}
      />

      {/* Scrollable Main Builder Body */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
        <div className="max-w-[1200px] mx-auto space-y-6">
          {validationError && (
            <div
              role="alert"
              className="rounded-xl border border-rose-300 bg-rose-50 dark:bg-rose-950/40 dark:border-rose-800 px-4 py-3 text-sm font-medium text-rose-800 dark:text-rose-300"
            >
              {validationError}
            </div>
          )}

          {/* TAB 1: HOME & PREFERENCES */}
          {activeTab === 'preferences' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  1. Ruleset Edition &amp; Character Preferences
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Verify the character&apos;s game edition and configure advancement, hit point progression, encumbrance, and homebrew content sources.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SYSTEM_ORDER.map((sys) => {
                  const selected = draft.system === sys;
                  const info = SYSTEM_DESCRIPTIONS[sys];
                  return (
                    <button
                      key={sys}
                      type="button"
                      onClick={() => handleSelectSystem(sys)}
                      className={`text-left rounded-xl border p-4 transition-all ${
                        selected
                          ? 'border-rose-700 ring-2 ring-rose-700/20 bg-white dark:bg-slate-900'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                          {SYSTEM_LABELS[sys]}
                        </span>
                        <span
                          className={`text-xs font-mono-tabular font-semibold ${
                            selected
                              ? 'text-rose-700 dark:text-rose-400'
                              : 'text-slate-400'
                          }`}
                        >
                          {selected ? 'Active Edition' : SYSTEM_SHORT_LABELS[sys]}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        {info.subtitle}
                      </p>
                      <ul className="mt-3 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                        {info.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-1.5">
                            <span className="text-rose-600 dark:text-rose-400">•</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>

              {/* Preferences Grid */}
              <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                    Character Preferences
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Mirrors D&amp;D Beyond&apos;s Home step toggles for campaign rules and optional sources.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Hit Point Type */}
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Hit Point Type
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => updatePreferences({ hpMode: 'fixed' })}
                        className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap ${
                          prefs.hpMode === 'fixed'
                            ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        Fixed Avg
                      </button>
                      <button
                        type="button"
                        onClick={() => updatePreferences({ hpMode: 'rolled' })}
                        className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap ${
                          prefs.hpMode === 'rolled'
                            ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        Rolled / Manual
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {prefs.hpMode === 'fixed'
                        ? 'Uses official fixed HP per level above 1st.'
                        : 'Roll or customize hit dice per level in Tab 3.'}
                    </p>
                  </div>

                  {/* Advancement Type */}
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Advancement Type
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => updatePreferences({ advancement: 'milestone' })}
                        className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap ${
                          prefs.advancement === 'milestone'
                            ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        Milestone
                      </button>
                      <button
                        type="button"
                        onClick={() => updatePreferences({ advancement: 'xp' })}
                        className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap ${
                          prefs.advancement === 'xp'
                            ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        XP Track
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Tracks level progression by story milestones or earned XP.
                    </p>
                  </div>

                  {/* Encumbrance */}
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Encumbrance Rules
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => updatePreferences({ encumbrance: 'standard' })}
                        className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap ${
                          prefs.encumbrance === 'standard'
                            ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        Standard
                      </button>
                      <button
                        type="button"
                        onClick={() => updatePreferences({ encumbrance: 'ignore-coin' })}
                        className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap ${
                          prefs.encumbrance === 'ignore-coin'
                            ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        Ignore Coins
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Controls carry weight calculation for equipment &amp; gold.
                    </p>
                  </div>

                  {/* Homebrew Toggle */}
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Homebrew Content
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePreferences({ allowHomebrew: !prefs.allowHomebrew })
                      }
                      className={`w-full min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center justify-between ${
                        prefs.allowHomebrew
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span>{prefs.allowHomebrew ? 'Homebrew Enabled' : 'Official Only'}</span>
                      <span className="font-mono-tabular text-[11px]">
                        {homebrewSpells.filter((s) => s.system === draft.system).length} Spells
                      </span>
                    </button>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Pulls matching spells from Homebrew Studio into Tab 6.
                    </p>
                  </div>
                </div>
              </section>

              {/* Official Core & Complementary Sourcebooks for Active Edition */}
              <section
                aria-label="Official Sourcebooks and Expansions"
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                      {SYSTEM_LABELS[draft.system]} Sourcebooks &amp; Complementary Expansions
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Toggle official supplements ({activeEnabledBookIds.size} of {systemBooks.length} enabled) to include their spells, subclasses, and rules in this character.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        updatePreferences({
                          enabledBookIds: systemBooks.map((b) => b.id),
                        })
                      }
                      className="min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      Enable All ({systemBooks.length})
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updatePreferences({
                          enabledBookIds: systemBooks
                            .filter((b) => b.bookType === 'Core Rulebook')
                            .map((b) => b.id),
                        })
                      }
                      className="min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      Core Only
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    aria-label="Search edition sourcebooks"
                    value={bookSearch}
                    onChange={(e) => setBookSearch(e.target.value)}
                    placeholder={`Search ${systemBooks.length} ${SYSTEM_SHORT_LABELS[draft.system]} sourcebooks by title, code, or type...`}
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[420px] overflow-y-auto pr-1">
                  {filteredSystemBooks.map((book) => {
                    const enabled = activeEnabledBookIds.has(book.id);
                    return (
                      <div
                        key={book.id}
                        className={`flex flex-col justify-between gap-2 rounded-lg border p-3 transition-colors ${
                          enabled
                            ? 'border-[#1B9AF0]/50 bg-sky-50/40 dark:bg-sky-950/20'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 opacity-75'
                        }`}
                      >
                        <label className="flex items-start gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={enabled}
                            onChange={() => toggleSourcebook(book.id)}
                            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1B9AF0] focus:ring-[#1B9AF0]"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                              {book.title}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                              <span className="font-mono-tabular font-medium text-slate-700 dark:text-slate-300">
                                {book.shortCode}
                              </span>{' '}
                              · {book.bookType} · {book.editionYear}
                            </div>
                          </div>
                        </label>
                        <div className="flex items-center justify-between gap-2 pl-6 pt-1 border-t border-slate-200/60 dark:border-slate-800/60">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <button
                              type="button"
                              onClick={() => setActivePdfBook(book)}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-900 dark:text-slate-100 hover:text-rose-700 dark:hover:text-rose-400 whitespace-nowrap"
                            >
                              <FileText className="w-3 h-3 shrink-0 text-rose-600 dark:text-rose-400" />
                              Read PDF
                            </button>
                            <a
                              href={book.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-700 dark:text-rose-400 hover:underline truncate"
                            >
                              <span className="truncate">{book.pdfLabel}</span>
                              <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                            </a>
                          </div>
                          <span className="font-mono-tabular text-[10px] text-slate-400 shrink-0">
                            {book.entryCount > 0 ? `${book.entryCount} rules` : 'Source'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {/* TAB 2: ORIGIN & DETAILS */}
          {activeTab === 'origin' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  2. Character Identity &amp; {SYSTEM_SHORT_LABELS[draft.system]} Origin
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Verify Name, Portrait, Age, Height, Weight, and edition-required background choices.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
                  <label className="block">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Character Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={draft.name}
                      onChange={(e) => {
                        setValidationError('');
                        setDraft((prev) => ({ ...prev, name: e.target.value }));
                      }}
                      placeholder="e.g. Kaelen Stormward"
                      className="mt-1 w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                    />
                  </label>

                  <div className="grid grid-cols-3 gap-3">
                    <label className="block">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Age
                      </span>
                      <input
                        type="text"
                        value={draft.age}
                        onChange={(e) =>
                          setDraft((prev) => ({ ...prev, age: e.target.value }))
                        }
                        placeholder="e.g. 24"
                        className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Height
                      </span>
                      <input
                        type="text"
                        value={draft.height}
                        onChange={(e) =>
                          setDraft((prev) => ({ ...prev, height: e.target.value }))
                        }
                        placeholder="e.g. 5 ft 10 in"
                        className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Weight
                      </span>
                      <input
                        type="text"
                        value={draft.weight}
                        onChange={(e) =>
                          setDraft((prev) => ({ ...prev, weight: e.target.value }))
                        }
                        placeholder="e.g. 165 lbs"
                        className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                      />
                    </label>
                  </div>

                  {/* Edition-Specific Background & Details */}
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                        {SYSTEM_LABELS[draft.system]} Background &amp; Origin
                      </div>
                      {(draft.system === '5e-2014' ||
                        draft.system === '5e-2024' ||
                        draft.system === 'pf2e') && (
                        <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                          {filteredBackgrounds.length} of {systemBackgrounds.length} enabled origins
                        </span>
                      )}
                    </div>

                    {(draft.system === '5e-2014' ||
                      draft.system === '5e-2024' ||
                      draft.system === 'pf2e') && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {draft.system === 'pf2e' ? (
                            <label className="block">
                              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                Deity &amp; Edicts
                              </span>
                              <input
                                type="text"
                                value={draft.deity}
                                onChange={(e) =>
                                  setDraft((prev) => ({ ...prev, deity: e.target.value }))
                                }
                                placeholder="e.g. Sarenrae, Desna"
                                className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                              />
                            </label>
                          ) : (
                            <label className="block">
                              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                Alignment
                              </span>
                              <select
                                value={draft.alignment}
                                onChange={(e) =>
                                  setDraft((prev) => ({ ...prev, alignment: e.target.value }))
                                }
                                className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                              >
                                {ALIGNMENT_OPTIONS.map((al) => (
                                  <option key={al} value={al}>
                                    {al}
                                  </option>
                                ))}
                              </select>
                            </label>
                          )}

                          <label className="block">
                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              Filter Backgrounds by Sourcebook
                            </span>
                            <select
                              aria-label="Filter Backgrounds by Sourcebook"
                              value={bgSourceFilter}
                              onChange={(e) => setBgSourceFilter(e.target.value)}
                              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                            >
                              <option value="all">
                                All Enabled Sources ({systemBackgrounds.length})
                              </option>
                              {bgSourceOptions.map((src) => (
                                <option key={src.id} value={src.id}>
                                  [{src.code}] {src.title} ({src.count})
                                </option>
                              ))}
                            </select>
                          </label>
                        </div>

                        {/* Searchable Background Browser */}
                        <div className="space-y-2.5">
                          <div className="relative">
                            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="search"
                              aria-label="Search Origin Backgrounds"
                              value={bgSearch}
                              onChange={(e) => setBgSearch(e.target.value)}
                              placeholder={
                                draft.system === '5e-2024'
                                  ? 'Search 5.5e origins by name, Origin Feat (Tough, Alert, Harper, Mark of...), skill, or source...'
                                  : 'Search 5e backgrounds by name, skill, feature, or sourcebook (SCAG, Ravnica, Strixhaven...)'
                              }
                              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                            />
                          </div>

                          {filteredBackgrounds.length === 0 ? (
                            <div className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 p-4 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between gap-2">
                              <span>
                                No enabled backgrounds match &ldquo;{bgSearch}&rdquo;. Toggle more sourcebooks in Tab 1 or clear filters.
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setBgSearch('');
                                  setBgSourceFilter('all');
                                }}
                                className="px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium whitespace-nowrap"
                              >
                                Reset
                              </button>
                            </div>
                          ) : (
                            <div
                              role="listbox"
                              aria-label="Available Origin Backgrounds"
                              className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1"
                            >
                              {filteredBackgrounds.map((bg) => {
                                const active = draft.backgroundId === bg.id;
                                const skillText = bg.trainedSkills
                                  .map((s) =>
                                    s
                                      .split('-')
                                      .map((w) => w[0].toUpperCase() + w.slice(1))
                                      .join(' ')
                                  )
                                  .join(', ');
                                return (
                                  <button
                                    key={bg.id}
                                    type="button"
                                    role="option"
                                    aria-selected={active}
                                    onClick={() => handleSelectBackground(bg.id)}
                                    className={`text-left rounded-lg border p-3 transition-colors ${
                                      active
                                        ? 'border-[#1B9AF0] bg-sky-50/70 dark:bg-sky-950/30'
                                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 hover:border-slate-400 dark:hover:border-slate-600'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                                        {bg.name}
                                      </span>
                                      <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                                        {bg.sourceCode}
                                      </span>
                                    </div>
                                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 truncate">
                                      {bg.originFeat ? (
                                        <>
                                          <span className="font-medium text-slate-800 dark:text-slate-200">
                                            {bg.originFeat}
                                          </span>
                                          {' · '}
                                        </>
                                      ) : bg.featureName ? (
                                        <>
                                          <span className="font-medium text-slate-800 dark:text-slate-200">
                                            {bg.featureName}
                                          </span>
                                          {' · '}
                                        </>
                                      ) : null}
                                      {skillText}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        {/* Selected Origin Details Panel */}
                        {selectedBg && (
                          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-4 space-y-3">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <div>
                                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                  Selected Origin: {selectedBg.name}
                                </div>
                                <div className="text-xs text-slate-500 dark:text-slate-400">
                                  {selectedBg.sourceBook}
                                  {selectedBg.isLegacyCompat
                                    ? ' · Adapted via 2024 Backward-Compatibility Rules'
                                    : ''}
                                </div>
                              </div>
                              {resolvedOriginFeat && (
                                <div className="text-xs font-medium text-[#1B9AF0] dark:text-sky-400">
                                  Origin Feat: {resolvedOriginFeat}
                                </div>
                              )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                              <div>
                                <span className="font-semibold text-slate-800 dark:text-slate-200">
                                  Skills:{' '}
                                </span>
                                {selectedBg.trainedSkills
                                  .map((s) =>
                                    s
                                      .split('-')
                                      .map((w) => w[0].toUpperCase() + w.slice(1))
                                      .join(' ')
                                  )
                                  .join(', ')}
                              </div>
                              {selectedBg.toolProficiencies?.length ? (
                                <div>
                                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                                    Tools:{' '}
                                  </span>
                                  {selectedBg.toolProficiencies.join(', ')}
                                </div>
                              ) : null}
                              {selectedBg.languagesGranted ? (
                                <div>
                                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                                    Languages:{' '}
                                  </span>
                                  {selectedBg.languagesGranted}
                                </div>
                              ) : null}
                              {selectedBg.featureName ? (
                                <div>
                                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                                    Feature:{' '}
                                  </span>
                                  {selectedBg.featureName}
                                </div>
                              ) : null}
                              {selectedBg.startingEquipment ? (
                                <div className="sm:col-span-2">
                                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                                    Starting Equipment:{' '}
                                  </span>
                                  {selectedBg.startingEquipment}
                                </div>
                              ) : null}
                            </div>

                            {/* Custom / Legacy-Compatible Origin Feat Picker (5.5e 2024) */}
                            {draft.system === '5e-2024' &&
                              selectedBg.originFeat === 'Choose Any Origin Feat' && (
                                <label className="block pt-2 border-t border-slate-200 dark:border-slate-800">
                                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Choose 2024 Origin Feat (PHB &apos;24 Conversion Rule)
                                  </span>
                                  <select
                                    aria-label="Choose 2024 Origin Feat"
                                    value={draft.customOriginFeat || 'Alert'}
                                    onChange={(e) =>
                                      setDraft((prev) => ({
                                        ...prev,
                                        customOriginFeat: e.target.value,
                                      }))
                                    }
                                    className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                                  >
                                    {ORIGIN_FEATS_2024.map((feat) => (
                                      <option key={feat.name} value={feat.name}>
                                        {feat.name} — {feat.summary}
                                      </option>
                                    ))}
                                  </select>
                                </label>
                              )}
                          </div>
                        )}
                      </div>
                    )}

                    {draft.system === '5e-2024' && selectedBg && (
                      <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                            2024 Origin Ability Score Increases
                          </span>
                          <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                            <button
                              type="button"
                              onClick={() =>
                                setDraft((prev) => ({ ...prev, bgAbilitySpread: '2-1' }))
                              }
                              className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                                (draft.bgAbilitySpread ?? '2-1') === '2-1'
                                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                                  : 'text-slate-600 dark:text-slate-400'
                              }`}
                            >
                              +2 / +1 Spread
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setDraft((prev) => ({ ...prev, bgAbilitySpread: '1-1-1' }))
                              }
                              className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                                draft.bgAbilitySpread === '1-1-1'
                                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                                  : 'text-slate-600 dark:text-slate-400'
                              }`}
                            >
                              +1 / +1 / +1 Spread
                            </button>
                          </div>
                        </div>

                        {draft.bgAbilitySpread === '1-1-1' &&
                        selectedBg.abilityOptions.length === 3 ? (
                          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-xs text-slate-700 dark:text-slate-200">
                            Applies <span className="font-mono-tabular font-semibold">+1</span> to all three listed origin abilities:{' '}
                            <span className="font-semibold">
                              {selectedBg.abilityOptions
                                .map((ab) => SYSTEM_ABILITY_LABELS[ab])
                                .join(' · ')}
                            </span>
                          </div>
                        ) : (
                          <div
                            className={`grid grid-cols-1 ${
                              draft.bgAbilitySpread === '1-1-1'
                                ? 'sm:grid-cols-3'
                                : 'sm:grid-cols-2'
                            } gap-3`}
                          >
                            <label className="block">
                              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                {draft.bgAbilitySpread === '1-1-1'
                                  ? 'First Ability (+1)'
                                  : 'Origin Ability Increase (+2)'}
                              </span>
                              <select
                                value={
                                  selectedBg.abilityOptions.includes(
                                    draft.bgPrimaryAbility ?? 'str'
                                  )
                                    ? draft.bgPrimaryAbility
                                    : selectedBg.abilityOptions[0]
                                }
                                onChange={(e) => {
                                  const primary = e.target.value as AbilityKey;
                                  const secondary =
                                    draft.bgSecondaryAbility === primary
                                      ? selectedBg.abilityOptions.find(
                                          (a) => a !== primary
                                        ) ?? 'con'
                                      : draft.bgSecondaryAbility;
                                  const tertiary =
                                    draft.bgTertiaryAbility === primary ||
                                    draft.bgTertiaryAbility === secondary
                                      ? selectedBg.abilityOptions.find(
                                          (a) => a !== primary && a !== secondary
                                        ) ?? 'wis'
                                      : draft.bgTertiaryAbility;
                                  setDraft((prev) => ({
                                    ...prev,
                                    bgPrimaryAbility: primary,
                                    bgSecondaryAbility: secondary,
                                    bgTertiaryAbility: tertiary,
                                  }));
                                }}
                                className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                              >
                                {selectedBg.abilityOptions.map((ab) => (
                                  <option key={ab} value={ab}>
                                    {draft.bgAbilitySpread === '1-1-1' ? '+1' : '+2'}{' '}
                                    {SYSTEM_ABILITY_LABELS[ab]}
                                  </option>
                                ))}
                              </select>
                            </label>

                            <label className="block">
                              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                {draft.bgAbilitySpread === '1-1-1'
                                  ? 'Second Ability (+1)'
                                  : 'Origin Ability Increase (+1)'}
                              </span>
                              <select
                                value={
                                  draft.bgSecondaryAbility &&
                                  draft.bgSecondaryAbility !== draft.bgPrimaryAbility &&
                                  selectedBg.abilityOptions.includes(
                                    draft.bgSecondaryAbility
                                  )
                                    ? draft.bgSecondaryAbility
                                    : selectedBg.abilityOptions.find(
                                        (ab) => ab !== draft.bgPrimaryAbility
                                      ) ?? selectedBg.abilityOptions[1]
                                }
                                onChange={(e) => {
                                  const secondary = e.target.value as AbilityKey;
                                  const tertiary =
                                    draft.bgTertiaryAbility === secondary
                                      ? selectedBg.abilityOptions.find(
                                          (a) =>
                                            a !== draft.bgPrimaryAbility &&
                                            a !== secondary
                                        ) ?? 'wis'
                                      : draft.bgTertiaryAbility;
                                  setDraft((prev) => ({
                                    ...prev,
                                    bgSecondaryAbility: secondary,
                                    bgTertiaryAbility: tertiary,
                                  }));
                                }}
                                className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                              >
                                {selectedBg.abilityOptions
                                  .filter((ab) => ab !== draft.bgPrimaryAbility)
                                  .map((ab) => (
                                    <option key={ab} value={ab}>
                                      +1 {SYSTEM_ABILITY_LABELS[ab]}
                                    </option>
                                  ))}
                              </select>
                            </label>

                            {draft.bgAbilitySpread === '1-1-1' && (
                              <label className="block">
                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                  Third Ability (+1)
                                </span>
                                <select
                                  value={
                                    draft.bgTertiaryAbility &&
                                    draft.bgTertiaryAbility !== draft.bgPrimaryAbility &&
                                    draft.bgTertiaryAbility !== draft.bgSecondaryAbility &&
                                    selectedBg.abilityOptions.includes(
                                      draft.bgTertiaryAbility
                                    )
                                      ? draft.bgTertiaryAbility
                                      : selectedBg.abilityOptions.find(
                                          (ab) =>
                                            ab !== draft.bgPrimaryAbility &&
                                            ab !== draft.bgSecondaryAbility
                                        ) ?? selectedBg.abilityOptions[2]
                                  }
                                  onChange={(e) =>
                                    setDraft((prev) => ({
                                      ...prev,
                                      bgTertiaryAbility: e.target.value as AbilityKey,
                                    }))
                                  }
                                  className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                >
                                  {selectedBg.abilityOptions
                                    .filter(
                                      (ab) =>
                                        ab !== draft.bgPrimaryAbility &&
                                        ab !== draft.bgSecondaryAbility
                                    )
                                    .map((ab) => (
                                      <option key={ab} value={ab}>
                                        +1 {SYSTEM_ABILITY_LABELS[ab]}
                                      </option>
                                    ))}
                                </select>
                              </label>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {draft.system === 'pf1e' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className="block">
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                            Alignment
                          </span>
                          <select
                            value={draft.alignment}
                            onChange={(e) =>
                              setDraft((prev) => ({ ...prev, alignment: e.target.value }))
                            }
                            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                          >
                            {ALIGNMENT_OPTIONS.map((al) => (
                              <option key={al} value={al}>
                                {al}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label className="block">
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                            Deity
                          </span>
                          <input
                            type="text"
                            value={draft.deity}
                            onChange={(e) =>
                              setDraft((prev) => ({ ...prev, deity: e.target.value }))
                            }
                            placeholder="e.g. Torag, Iomedae"
                            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                            Homeland / Region
                          </span>
                          <input
                            type="text"
                            value={draft.homeland}
                            onChange={(e) =>
                              setDraft((prev) => ({ ...prev, homeland: e.target.value }))
                            }
                            placeholder="e.g. Varisia, Absalom"
                            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                          />
                        </label>
                        <div>
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                            Favored Class Bonus
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setDraft((prev) => ({ ...prev, favoredClassBonus: 'hp' }))
                              }
                              className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium ${
                                draft.favoredClassBonus === 'hp'
                                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700'
                              }`}
                            >
                              +1 HP / Level
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setDraft((prev) => ({ ...prev, favoredClassBonus: 'skill' }))
                              }
                              className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium ${
                                draft.favoredClassBonus === 'skill'
                                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700'
                              }`}
                            >
                              +1 Skill Rank
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Portrait Picker */}
                <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Character Portrait
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {PORTRAIT_OPTIONS.map((p) => {
                      const active = draft.portraitUrl === p.url;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({ ...prev, portraitUrl: p.url }))
                          }
                          className={`rounded-xl border overflow-hidden text-left transition-all ${
                            active
                              ? 'border-rose-700 ring-2 ring-rose-700/25'
                              : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                          }`}
                        >
                          <img
                            src={p.url}
                            alt={p.label}
                            referrerPolicy="no-referrer"
                            className="w-full h-24 object-cover"
                          />
                          <div className="px-2 py-1.5 text-[11px] font-medium text-slate-800 dark:text-slate-200 truncate">
                            {p.label}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: D&D BEYOND-STYLED SPECIES, CLASS, FEATURES ACCORDION & MANAGE HP */}
          {activeTab === 'species-class' && (
            <div className="space-y-5">
              {/* Hit Dice & MANAGE HP Strip (Matches D&D Beyond Screenshot) */}
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-sm text-slate-700 dark:text-slate-200">
                    <span className="font-semibold">Max Hit Points:</span>{' '}
                    <span className="font-mono-tabular font-semibold text-slate-900 dark:text-white">
                      {previewSheet.hp.max}
                    </span>{' '}
                    <span className="text-xs text-slate-500">
                      ({prefs.hpMode === 'fixed' ? 'Fixed Average' : 'Rolled / Manual'})
                    </span>
                  </div>
                  <div className="text-sm text-slate-700 dark:text-slate-200">
                    <span className="font-semibold">Hit Dice:</span>{' '}
                    <span className="font-mono-tabular">
                      {draft.level}d{selectedClass.hitDie}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowHpManager((v) => !v)}
                  className="min-h-[40px] px-5 py-2 rounded bg-[#1B9AF0] hover:bg-[#1484D1] text-white text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors"
                >
                  MANAGE HP
                </button>
              </div>

              {showHpManager && (
                <div className="rounded-lg border border-[#1B9AF0] bg-white dark:bg-slate-900 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-semibold">
                      Hit Point Progression ({SYSTEM_SHORT_LABELS[draft.system]})
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updatePreferences({ hpMode: 'fixed' })}
                        className={`px-3 py-1.5 rounded text-xs font-semibold border ${
                          prefs.hpMode === 'fixed'
                            ? 'bg-[#1B9AF0] text-white border-[#1B9AF0]'
                            : 'border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        Fixed Average
                      </button>
                      <button
                        type="button"
                        onClick={() => updatePreferences({ hpMode: 'rolled' })}
                        className={`px-3 py-1.5 rounded text-xs font-semibold border ${
                          prefs.hpMode === 'rolled'
                            ? 'bg-[#1B9AF0] text-white border-[#1B9AF0]'
                            : 'border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        Rolled / Manual
                      </button>
                    </div>
                  </div>
                  {prefs.hpMode === 'rolled' && draft.level > 1 && (
                    <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500">
                          Level 1 starts at max ({selectedClass.hitDie}). Roll levels 2–{draft.level}:
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const rolled: Record<number, number> = {};
                            for (let lvl = 2; lvl <= draft.level; lvl++) {
                              rolled[lvl] = Math.max(2, rollDie(selectedClass.hitDie));
                            }
                            setDraft((prev) => ({ ...prev, customHpByLevel: rolled }));
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#C53131] text-white text-xs font-semibold"
                        >
                          <Dices className="w-3.5 h-3.5" />
                          Roll All Levels
                        </button>
                      </div>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {Array.from({ length: draft.level - 1 }, (_, i) => i + 2).map(
                          (lvl) => {
                            const defaultAvg = Math.floor(selectedClass.hitDie / 2) + 1;
                            const val = draft.customHpByLevel?.[lvl] ?? defaultAvg;
                            return (
                              <div
                                key={lvl}
                                className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2 space-y-1"
                              >
                                <div className="flex items-center justify-between text-[11px] text-slate-500">
                                  <span>Lvl {lvl}</span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setDraft((prev) => ({
                                        ...prev,
                                        customHpByLevel: {
                                          ...(prev.customHpByLevel ?? {}),
                                          [lvl]: rollDie(selectedClass.hitDie),
                                        },
                                      }))
                                    }
                                    className="text-[#1B9AF0] hover:underline"
                                  >
                                    Roll
                                  </button>
                                </div>
                                <input
                                  type="number"
                                  min={1}
                                  max={selectedClass.hitDie}
                                  value={val}
                                  onChange={(e) =>
                                    setDraft((prev) => ({
                                      ...prev,
                                      customHpByLevel: {
                                        ...(prev.customHpByLevel ?? {}),
                                        [lvl]: Math.max(
                                          1,
                                          Math.min(
                                            selectedClass.hitDie,
                                            Number(e.target.value) || 1
                                          )
                                        ),
                                      },
                                    }))
                                  }
                                  className="w-full px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono-tabular"
                                />
                              </div>
                            );
                          }
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* D&D Beyond Species / Race / Ancestry Selector (All Official Options for Edition) */}
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#1B9AF0]">
                        {draft.system === '5e-2024'
                          ? 'Species'
                          : draft.system === 'pf2e'
                            ? 'Ancestry'
                            : 'Race'}
                      </span>
                      <span className="text-xs text-slate-400">·</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                        {systemRaces.length} official options in {SYSTEM_SHORT_LABELS[draft.system]}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                        {selectedRace.name}
                      </h3>
                      {selectedRace.sourceCode && (
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[11px] font-mono-tabular font-semibold text-slate-600 dark:text-slate-300">
                          {selectedRace.sourceCode}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {selectedRace.size} {selectedRace.creatureType ?? 'Humanoid'} · Speed {selectedRace.speed} ft
                      {selectedRace.darkvisionFt ? ` · Darkvision ${selectedRace.darkvisionFt} ft` : ''}
                      {selectedRace.ancestryHp ? ` · ${selectedRace.ancestryHp} Ancestry HP` : ''}
                      {' · '}Languages: {selectedRace.languages.join(', ')}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowRaceBrowser((v) => !v)}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-[#1B9AF0] whitespace-nowrap shrink-0"
                  >
                    {showRaceBrowser ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        Hide All {draft.system === '5e-2024' ? 'Species' : draft.system === 'pf2e' ? 'Ancestries' : 'Races'}
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        Change {draft.system === '5e-2024' ? 'Species' : draft.system === 'pf2e' ? 'Ancestry' : 'Race'} ({systemRaces.length})
                      </>
                    )}
                  </button>
                </div>

                {/* Selected Race Traits Preview */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {selectedRace.traits.map((trait) => (
                    <div
                      key={trait.name}
                      className="rounded border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 px-3 py-2 text-xs"
                    >
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {trait.name}:
                      </span>{' '}
                      <span className="text-slate-600 dark:text-slate-400">
                        {trait.summary}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Searchable & Sourcebook-Filterable Official Race/Species/Ancestry Catalog */}
                {showRaceBrowser && (
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <div className="relative flex-1">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="search"
                          aria-label={
                            draft.system === '5e-2024'
                              ? 'Search Species'
                              : draft.system === 'pf2e'
                                ? 'Search Ancestries'
                                : 'Search Races'
                          }
                          value={raceSearch}
                          onChange={(e) => setRaceSearch(e.target.value)}
                          placeholder={`Search all ${systemRaces.length} ${
                            draft.system === '5e-2024'
                              ? 'species'
                              : draft.system === 'pf2e'
                                ? 'ancestries'
                                : 'races'
                          } by name, trait, or sourcebook...`}
                          className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                        />
                      </div>
                    </div>

                    {raceSourceOptions.length > 1 && (
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => setRaceSourceFilter('all')}
                          className={`px-2.5 py-1 rounded border text-[11px] font-semibold transition-colors whitespace-nowrap ${
                            raceSourceFilter === 'all'
                              ? 'bg-slate-900 text-white border-slate-900 dark:bg-[#1B9AF0] dark:border-[#1B9AF0]'
                              : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-[#1B9AF0]'
                          }`}
                        >
                          All Sources ({systemRaces.length})
                        </button>
                        {raceSourceOptions.map((src) => (
                          <button
                            key={src.id}
                            type="button"
                            onClick={() => setRaceSourceFilter(src.id)}
                            title={src.title}
                            className={`px-2.5 py-1 rounded border text-[11px] font-semibold transition-colors whitespace-nowrap ${
                              raceSourceFilter === src.id
                                ? 'bg-slate-900 text-white border-slate-900 dark:bg-[#1B9AF0] dark:border-[#1B9AF0]'
                                : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-[#1B9AF0]'
                            }`}
                          >
                            {src.code} ({src.count})
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto pr-1">
                      {filteredRaces.length === 0 ? (
                        <div className="col-span-full py-4 text-center text-xs text-slate-500">
                          No options match &ldquo;{raceSearch}&rdquo;.
                        </div>
                      ) : (
                        filteredRaces.map((r) => {
                          const isSelected = r.id === selectedRace.id;
                          const bonusParts = ABILITY_ORDER.filter(
                            (k) => (r.abilityBonuses[k] ?? 0) !== 0
                          ).map(
                            (k) =>
                              `${k.toUpperCase()} ${formatSigned(r.abilityBonuses[k] ?? 0)}`
                          );
                          return (
                            <button
                              key={r.id}
                              type="button"
                              onClick={() => {
                                setDraft((prev) => ({
                                  ...prev,
                                  raceId: r.id,
                                  selectedLanguages: Array.from(
                                    new Set([
                                      ...(r.languages ?? ['Common']),
                                      ...(prev.selectedLanguages ?? []),
                                    ])
                                  ),
                                }));
                              }}
                              className={`text-left rounded-lg border p-3 transition-all ${
                                isSelected
                                  ? 'border-[#1B9AF0] bg-[#1B9AF0]/5 ring-1 ring-[#1B9AF0]'
                                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-slate-400 dark:hover:border-slate-600'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className="font-semibold text-sm text-slate-900 dark:text-slate-100 leading-tight">
                                  {r.name}
                                </span>
                                {r.sourceCode && (
                                  <span className="text-[10px] font-mono-tabular px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                                    {r.sourceCode}
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 flex flex-wrap gap-x-2">
                                <span>{r.size}</span>
                                <span>{r.speed} ft</span>
                                {r.ancestryHp ? <span>{r.ancestryHp} HP</span> : null}
                                {r.flexibleAbilityBonus ? (
                                  <span className="text-[#1B9AF0] font-medium">+2 Any</span>
                                ) : bonusParts.length > 0 ? (
                                  <span className="font-mono-tabular text-slate-700 dark:text-slate-300">
                                    {bonusParts.slice(0, 3).join(', ')}
                                  </span>
                                ) : null}
                              </div>
                              {r.traits[0] && (
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2">
                                  <span className="font-medium text-slate-700 dark:text-slate-300">
                                    {r.traits[0].name}:
                                  </span>{' '}
                                  {r.traits[0].summary}
                                </p>
                              )}
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* D&D Beyond Class Card Header + Quick Species Picker + Green CLASS FEATURES / SPELLS Sub-Tabs */}
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-lg border border-amber-300 bg-amber-100 dark:bg-amber-950/60 dark:border-amber-700 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                      <Shield className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <select
                          aria-label="Class"
                          value={draft.classId}
                          onChange={(e) => handleSelectClass(e.target.value)}
                          className="font-display text-xl font-bold bg-transparent text-slate-900 dark:text-white pr-2 focus:outline-none cursor-pointer"
                        >
                          {systemClasses.map((c) => (
                            <option
                              key={c.id}
                              value={c.id}
                              className="text-slate-900 bg-white dark:text-slate-100 dark:bg-slate-900"
                            >
                              {c.name} ({c.sourceCode})
                            </option>
                          ))}
                        </select>

                        <select
                          aria-label={
                            draft.system === '5e-2024'
                              ? 'Species'
                              : draft.system === 'pf2e'
                                ? 'Ancestry'
                                : 'Race'
                          }
                          value={draft.raceId}
                          onChange={(e) => {
                            const nextRace = systemRaces.find(
                              (r) => r.id === e.target.value
                            );
                            setDraft((prev) => ({
                              ...prev,
                              raceId: e.target.value,
                              selectedLanguages: Array.from(
                                new Set([
                                  ...(nextRace?.languages ?? ['Common']),
                                  ...(prev.selectedLanguages ?? []),
                                ])
                              ),
                            }));
                          }}
                          className="px-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium max-w-[240px]"
                        >
                          {systemRaces.map((r) => (
                            <option key={r.id} value={r.id}>
                              {r.name} {r.sourceCode ? `(${r.sourceCode})` : ''}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {selectedClass.sourceBook} · {classSubclasses.length}{' '}
                        {selectedClass.subclassLabel}
                        {classSubclasses.length === 1 ? '' : 's'} across{' '}
                        {subclassSourceOptions.length}{' '}
                        {subclassSourceOptions.length === 1 ? 'sourcebook' : 'sourcebooks'}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Level
                    </span>
                    <select
                      aria-label="Class Level"
                      value={draft.level}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          level: Math.max(1, Math.min(20, Number(e.target.value) || 1)),
                        }))
                      }
                      className="min-w-[70px] h-10 px-3 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-sm font-semibold"
                    >
                      {Array.from({ length: 20 }, (_, i) => i + 1).map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Green-Underlined CLASS FEATURES ^ | SPELLS v Sub-Tabs */}
                <div className="flex items-center gap-6 border-b border-slate-200 dark:border-slate-800 pb-0.5">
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
                    <span>SPELLS ({previewSheet.spells.length})</span>
                    {classSubTab === 'spells' ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {classSubTab === 'features' ? (
                  <div className="space-y-3.5 pt-1">
                    {/* Accordion 1: Core Class Traits & Skills (Blue `!` Border when picks remain, Green check when complete) */}
                    {(() => {
                      const skillsRemaining = Math.max(
                        0,
                        skillCap.maxClassSkillPicks - selectedClassSkillCount
                      );
                      const expRemaining = Math.max(
                        0,
                        skillCap.maxExpertise - effectiveExpertiseSkills.length
                      );
                      const skillsDone = skillsRemaining === 0 && expRemaining === 0;
                      const skillCapReached =
                        selectedClassSkillCount >= skillCap.maxClassSkillPicks;

                      return (
                        <div
                          className={`relative rounded border bg-white dark:bg-slate-950 ${
                            skillsDone
                              ? 'border-[#63A636]'
                              : 'border-[#1B9AF0] ring-2 ring-[#1B9AF0]/15'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shadow-xs ${
                              skillsDone ? 'bg-[#63A636]' : 'bg-[#1B9AF0]'
                            }`}
                          >
                            {skillsDone ? <Check className="w-3.5 h-3.5" /> : '!'}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setOpenAccordion(openAccordion === 'skills' ? '' : 'skills')
                            }
                            className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3"
                          >
                            <div>
                              <div className="font-semibold text-base text-slate-900 dark:text-slate-100">
                                Core {selectedClass.name.split(' ')[0]} Traits &amp; Skill Proficiencies
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-x-1.5">
                                <span
                                  className={`font-mono-tabular font-medium ${
                                    skillsDone ? 'text-[#63A636]' : 'text-[#1B9AF0]'
                                  }`}
                                >
                                  {selectedClassSkillCount} / {skillCap.maxClassSkillPicks} Class Skills
                                </span>
                                {skillCap.maxExpertise > 0 && (
                                  <>
                                    <span>·</span>
                                    <span className="font-mono-tabular text-slate-600 dark:text-slate-300">
                                      {effectiveExpertiseSkills.length} / {skillCap.maxExpertise} Expertise
                                    </span>
                                  </>
                                )}
                                <span>·</span>
                                <span>1st level</span>
                              </div>
                            </div>
                            {openAccordion === 'skills' ? (
                              <ChevronUp className="w-4 h-4 text-slate-500" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-slate-500" />
                            )}
                          </button>

                          {openAccordion === 'skills' && (
                            <div className="px-4 pb-4 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2 rounded bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs">
                                <span className="text-slate-700 dark:text-slate-300">
                                  {skillCap.formulaLabel}
                                </span>
                                <span
                                  className={`font-mono-tabular font-semibold ${
                                    skillsRemaining === 0
                                      ? 'text-[#63A636]'
                                      : 'text-[#1B9AF0]'
                                  }`}
                                >
                                  {skillsRemaining === 0
                                    ? 'Level-1 Cap Reached'
                                    : `${skillsRemaining} Pick${skillsRemaining === 1 ? '' : 's'} Remaining`}
                                </span>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {selectedClass.classSkills.map((sk) => {
                                  const fromBg = skillCap.backgroundSkillIds.includes(
                                    sk.id
                                  );
                                  const autoClass = skillCap.autoClassSkillIds.includes(
                                    sk.id
                                  );
                                  const locked = fromBg || autoClass;
                                  const checked =
                                    locked || effectiveSelectedSkills.includes(sk.id);
                                  const disabledByCap = !checked && skillCapReached;
                                  const isExpert = effectiveExpertiseSkills.includes(
                                    sk.id
                                  );
                                  const expDisabled =
                                    !isExpert &&
                                    effectiveExpertiseSkills.length >=
                                      skillCap.maxExpertise;

                                  return (
                                    <div
                                      key={sk.id}
                                      className={`flex items-center justify-between gap-2 rounded border px-3 py-2 text-xs transition-colors ${
                                        checked
                                          ? 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/80'
                                          : disabledByCap
                                            ? 'border-slate-200/70 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-950/40 opacity-55'
                                            : 'border-slate-200 dark:border-slate-800'
                                      }`}
                                    >
                                      <label
                                        className={`flex items-center gap-2 min-w-0 ${
                                          locked || disabledByCap
                                            ? 'cursor-not-allowed'
                                            : 'cursor-pointer'
                                        }`}
                                      >
                                        <input
                                          type="checkbox"
                                          checked={checked}
                                          disabled={locked || disabledByCap}
                                          onChange={() => toggleSkill(sk.id)}
                                          className="rounded border-slate-300 text-[#1B9AF0] focus:ring-[#1B9AF0] disabled:opacity-60"
                                        />
                                        <span className="font-medium text-slate-900 dark:text-slate-100 truncate">
                                          {sk.name}
                                        </span>
                                        <span className="text-slate-400 font-mono-tabular">
                                          {sk.ability.toUpperCase()}
                                        </span>
                                      </label>
                                      <div className="flex items-center gap-1.5 shrink-0">
                                        {fromBg && (
                                          <span className="text-[11px] font-medium text-[#63A636]">
                                            Background
                                          </span>
                                        )}
                                        {!fromBg && autoClass && (
                                          <span className="text-[11px] font-medium text-slate-500">
                                            Class Auto
                                          </span>
                                        )}
                                        {skillCap.maxExpertise > 0 && checked && (
                                          <button
                                            type="button"
                                            disabled={expDisabled}
                                            onClick={() => toggleExpertise(sk.id)}
                                            className={`px-2 py-0.5 rounded text-[11px] font-medium border disabled:opacity-40 ${
                                              isExpert
                                                ? 'bg-[#1B9AF0] text-white border-[#1B9AF0]'
                                                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                                            }`}
                                          >
                                            {isExpert ? 'Expert' : 'Expertise'}
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>

                              {draft.system === 'pf1e' &&
                                (selectedRace.flexibleAbilityBonus ||
                                  selectedRace.id === 'pf1e-human' ||
                                  selectedRace.id === 'pf1e-half-orc') && (
                                  <label className="block pt-2">
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                      {selectedRace.name} Flexible +2 Racial Bonus
                                    </span>
                                    <select
                                      value={
                                        draft.humanBonusAbility ??
                                        selectedClass.keyAbility
                                      }
                                      onChange={(e) =>
                                        setDraft((prev) => ({
                                          ...prev,
                                          humanBonusAbility: e.target
                                            .value as AbilityKey,
                                        }))
                                      }
                                      className="mt-1 w-full sm:w-64 px-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                                    >
                                      {ABILITY_ORDER.map((ab) => (
                                        <option key={ab} value={ab}>
                                          +2 {SYSTEM_ABILITY_LABELS[ab]}
                                        </option>
                                      ))}
                                    </select>
                                  </label>
                                )}
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    {/* Accordion 2: Subclass / Oath / Primal Path / Archetype (All Enabled Sourcebooks) */}
                    <div
                      className={`relative rounded border bg-white dark:bg-slate-950 ${
                        selectedSubclass
                          ? 'border-[#63A636]'
                          : 'border-[#1B9AF0] ring-2 ring-[#1B9AF0]/15'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shadow-xs ${
                          selectedSubclass ? 'bg-[#63A636]' : 'bg-[#1B9AF0]'
                        }`}
                      >
                        {selectedSubclass ? <Check className="w-3.5 h-3.5" /> : '!'}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenAccordion(openAccordion === 'subclass' ? '' : 'subclass')
                        }
                        className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-semibold text-base text-slate-900 dark:text-slate-100">
                            {selectedClass.subclassLabel}:{' '}
                            {selectedSubclass?.name ?? 'Select Option'}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-x-1.5">
                            <span
                              className={
                                selectedSubclass &&
                                draft.level >= selectedSubclass.unlockLevel
                                  ? 'text-[#63A636] font-medium'
                                  : 'text-[#1B9AF0] font-medium'
                              }
                            >
                              {selectedSubclass &&
                              draft.level >= selectedSubclass.unlockLevel
                                ? `Active at Level ${draft.level}`
                                : `Unlocks at Level ${selectedSubclass?.unlockLevel ?? 3}`}
                            </span>
                            {selectedSubclass && (
                              <>
                                <span>·</span>
                                <span className="font-mono-tabular text-slate-600 dark:text-slate-300">
                                  {selectedSubclass.sourceCode}
                                </span>
                              </>
                            )}
                            <span>·</span>
                            <span>
                              {classSubclasses.length} Options Across{' '}
                              {subclassSourceOptions.length}{' '}
                              {subclassSourceOptions.length === 1 ? 'Book' : 'Books'}
                            </span>
                          </div>
                        </div>
                        {openAccordion === 'subclass' ? (
                          <ChevronUp className="w-4 h-4 text-slate-500" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-500" />
                        )}
                      </button>

                      {openAccordion === 'subclass' && (
                        <div className="px-4 pb-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                          <div className="flex flex-col sm:flex-row gap-2">
                            <div className="relative flex-1">
                              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                              <input
                                type="text"
                                aria-label={`Search ${selectedClass.subclassLabel} options`}
                                value={subclassSearch}
                                onChange={(e) => setSubclassSearch(e.target.value)}
                                placeholder={`Search ${selectedClass.subclassLabel.toLowerCase()}s, books (XGtE, TCoE, BGG, FRHoF)...`}
                                className="w-full pl-8 pr-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                              />
                            </div>
                            <select
                              aria-label="Filter Subclasses by Sourcebook"
                              value={subclassSourceFilter}
                              onChange={(e) => setSubclassSourceFilter(e.target.value)}
                              className="px-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                            >
                              <option value="all">
                                All Enabled Books ({classSubclasses.length})
                              </option>
                              {subclassSourceOptions.map((src) => (
                                <option key={src.id} value={src.id}>
                                  {src.code} ({src.count}) — {src.title}
                                </option>
                              ))}
                            </select>
                          </div>

                          {filteredSubclasses.length === 0 ? (
                            <div className="rounded border border-slate-200 dark:border-slate-800 p-4 text-center text-xs text-slate-500">
                              No {selectedClass.subclassLabel.toLowerCase()} options match
                              your search filter.
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
                              {filteredSubclasses.map((sub) => {
                                const active = selectedSubclass?.id === sub.id;
                                return (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() =>
                                      setDraft((prev) => ({
                                        ...prev,
                                        subclassId: sub.id,
                                      }))
                                    }
                                    className={`text-left rounded-lg border p-3 transition-colors ${
                                      active
                                        ? 'border-[#1B9AF0] bg-sky-50/70 dark:bg-sky-950/30 ring-1 ring-[#1B9AF0]'
                                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600'
                                    }`}
                                  >
                                    <div className="flex items-baseline justify-between gap-2">
                                      <span className="font-semibold text-xs text-slate-900 dark:text-slate-100">
                                        {sub.name}
                                      </span>
                                      <span className="font-mono-tabular text-[11px] font-medium text-slate-500 dark:text-slate-400 shrink-0">
                                        {sub.sourceCode}
                                      </span>
                                    </div>
                                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">
                                      {sub.summary}
                                    </p>
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {selectedSubclass && (
                            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-3 space-y-1.5 text-xs">
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <span className="font-semibold text-slate-900 dark:text-slate-100">
                                  {selectedSubclass.name}
                                </span>
                                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                                  {selectedSubclass.sourceBook} · Unlocks Level{' '}
                                  {selectedSubclass.unlockLevel}
                                  {selectedSubclass.isLegacyCompat
                                    ? ' · 2024 Backward-Compatible'
                                    : ''}
                                </span>
                              </div>
                              <p className="text-slate-600 dark:text-slate-300">
                                {selectedSubclass.summary}
                              </p>
                              {selectedSubclass.features[0] && (
                                <div className="pt-1 border-t border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300">
                                  <strong className="text-slate-800 dark:text-slate-100">
                                    {selectedSubclass.features[0].name}:
                                  </strong>{' '}
                                  {selectedSubclass.features[0].summary}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Accordion 3: Starting Class Features (Static cards matching screenshot) */}
                    {selectedClass.features.map((feat, idx) => (
                      <div
                        key={`${feat.name}-${idx}`}
                        className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-4 py-3.5"
                      >
                        <div className="font-semibold text-base text-slate-900 dark:text-slate-100">
                          {feat.name}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {feat.source}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-2">
                          {feat.summary}
                        </p>
                      </div>
                    ))}

                    {/* Accordion 4: Languages Choice Card (Intelligence-Capped in Real-Time) */}
                    {(() => {
                      const langRemaining = Math.max(
                        0,
                        languageCap.totalMaxLanguages - effectiveSelectedLanguages.length
                      );
                      const langDone = langRemaining === 0;
                      const langCapReached =
                        effectiveSelectedLanguages.length >=
                        languageCap.totalMaxLanguages;

                      return (
                        <div
                          className={`relative rounded border bg-white dark:bg-slate-950 ${
                            langDone
                              ? 'border-[#63A636]'
                              : 'border-[#1B9AF0] ring-2 ring-[#1B9AF0]/15'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shadow-xs ${
                              langDone ? 'bg-[#63A636]' : 'bg-[#1B9AF0]'
                            }`}
                          >
                            {langDone ? <Check className="w-3.5 h-3.5" /> : '!'}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setOpenAccordion(
                                openAccordion === 'languages' ? '' : 'languages'
                              )
                            }
                            className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3"
                          >
                            <div>
                              <div className="font-semibold text-base text-slate-900 dark:text-slate-100">
                                Languages Known
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-x-1.5">
                                <span
                                  className={`font-mono-tabular font-medium ${
                                    langDone ? 'text-[#63A636]' : 'text-[#1B9AF0]'
                                  }`}
                                >
                                  {effectiveSelectedLanguages.length} / {languageCap.totalMaxLanguages} Selected
                                </span>
                                <span>·</span>
                                <span>{effectiveSelectedLanguages.join(', ')}</span>
                              </div>
                            </div>
                            {openAccordion === 'languages' ? (
                              <ChevronUp className="w-4 h-4 text-slate-500" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-slate-500" />
                            )}
                          </button>

                          {openAccordion === 'languages' && (
                            <div className="px-4 pb-4 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2 rounded bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs">
                                <span className="text-slate-700 dark:text-slate-300">
                                  {languageCap.formulaLabel}
                                </span>
                                <span
                                  className={`font-mono-tabular font-semibold ${
                                    langRemaining === 0
                                      ? 'text-[#63A636]'
                                      : 'text-[#1B9AF0]'
                                  }`}
                                >
                                  {langRemaining === 0
                                    ? 'Language Cap Reached'
                                    : `${langRemaining} Bonus Slot${langRemaining === 1 ? '' : 's'} Open`}
                                </span>
                              </div>

                              <div className="flex flex-wrap gap-2">
                                {systemLanguageCatalog.map((lang) => {
                                  const isFixed =
                                    languageCap.fixedLanguages.includes(lang);
                                  const active =
                                    effectiveSelectedLanguages.includes(lang);
                                  const disabled = !active && langCapReached;

                                  return (
                                    <button
                                      key={lang}
                                      type="button"
                                      disabled={isFixed || disabled}
                                      onClick={() => toggleLanguage(lang)}
                                      className={`min-h-[34px] px-3 py-1 rounded border text-xs font-medium transition-colors whitespace-nowrap ${
                                        isFixed
                                          ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-200 dark:text-slate-900 dark:border-slate-200 cursor-default'
                                          : active
                                            ? 'bg-[#1B9AF0] text-white border-[#1B9AF0]'
                                            : disabled
                                              ? 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-55'
                                              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#1B9AF0]'
                                      }`}
                                    >
                                      {lang}
                                      {isFixed ? ' (Fixed)' : ''}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    {/* Available at Higher Levels (N) + */}
                    {(() => {
                      const upcoming = getHigherLevelFeatures(
                        selectedClass.id,
                        draft.system,
                        draft.level,
                        selectedSubclass?.unlockLevel ?? 3
                      );
                      return (
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => setShowHigherLevels((v) => !v)}
                            className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-[#1B9AF0]"
                          >
                            <span>
                              Available at Higher Levels ({upcoming.length})
                            </span>
                            <Plus
                              className={`w-4 h-4 text-[#63A636] transition-transform ${
                                showHigherLevels ? 'rotate-45' : ''
                              }`}
                            />
                          </button>

                          {showHigherLevels && (
                            <div className="mt-3 space-y-2 border-t border-slate-200 dark:border-slate-800 pt-3">
                              {upcoming.map((hf) => (
                                <div
                                  key={`${hf.id}-${hf.level}`}
                                  className="rounded border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs flex items-baseline justify-between gap-3 bg-slate-50/70 dark:bg-slate-950/50"
                                >
                                  <div>
                                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                                      {hf.name}
                                    </span>{' '}
                                    — {hf.summary}
                                  </div>
                                  <span className="font-mono-tabular text-slate-500 shrink-0">
                                    Lvl {hf.level}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                ) : (
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                      <span>
                        Prepared Starting Spells ({previewSheet.spells.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('spells')}
                        className="text-[#1B9AF0] font-semibold hover:underline"
                      >
                        Manage All Spells in Tab 6 →
                      </button>
                    </div>
                    <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg">
                      {previewSheet.spells.length === 0 ? (
                        <div className="p-4 text-xs text-slate-500">
                          Martial class selected — no starting spells.
                        </div>
                      ) : (
                        previewSheet.spells.map((sp) => (
                          <div
                            key={sp.id}
                            className="px-4 py-2.5 flex items-center justify-between text-xs"
                          >
                            <span className="font-semibold">{sp.name}</span>
                            <span className="text-slate-500">
                              {sp.baseLevel === 0 ? 'Cantrip' : `Level ${sp.baseLevel}`} ·{' '}
                              {sp.school}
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

          {/* TAB 4: ABILITY SCORES (4d6 REROLL 1s DROP LOWEST + SAME-SCREEN ASSIGNMENT) */}
          {activeTab === 'abilities' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    4. Ability Score Generation &amp; Assignment
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Select Standard Array, 4d6 (re-roll 1s, drop lowest), Point Buy, or Manual, and assign each score on this screen.
                  </p>
                </div>
                <div className="font-mono-tabular text-xs text-slate-600 dark:text-slate-400">
                  Preview: <strong className="text-slate-900 dark:text-slate-100">{previewSheet.hp.max} HP</strong> ·{' '}
                  <strong className="text-slate-900 dark:text-slate-100">{previewAc.standard} AC</strong>
                </div>
              </div>

              {/* Method Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {(
                  [
                    { id: 'standard-array', label: 'Standard Array', sub: '15, 14, 13, 12, 10, 8' },
                    { id: 'rolled', label: 'Roll 4d6 (Reroll 1s)', sub: 'Drop lowest die per set' },
                    {
                      id: 'point-buy',
                      label: 'Point Buy',
                      sub: `${pointBuyCfg.budget} pts (${pointBuyCfg.min}–${pointBuyCfg.max})`,
                    },
                    { id: 'manual', label: 'Manual Entry', sub: 'Custom base scores' },
                  ] as { id: AbilityMethod; label: string; sub: string }[]
                ).map((m) => {
                  const active = draft.abilityMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleSelectMethod(m.id)}
                      className={`text-left rounded-xl border p-3.5 transition-colors ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                          : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-200 dark:border-slate-800 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="text-xs font-semibold">{m.label}</div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          active ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {m.sub}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Rolled Dice Pool */}
              {draft.abilityMethod === 'rolled' && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                        <Dices className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                        4d6 Ability Roller (Re-roll 1s, Drop Lowest)
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Any die rolling 1 is automatically re-rolled until 2–6; the lowest die is dropped.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleAutoAssign}
                        className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                      >
                        Auto-Assign to {selectedClass.name.split(' ')[0]}
                      </button>
                      <button
                        type="button"
                        onClick={handleRollAll}
                        className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-rose-700 text-white text-xs font-medium hover:bg-rose-800 whitespace-nowrap"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Roll All 6 Sets
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {rolledPool.map((set, idx) => {
                      const assignedTo = ABILITY_ORDER.find(
                        (k) => slotAssignment[k] === idx
                      );
                      return (
                        <div
                          key={set.id}
                          className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                              Set #{idx + 1}
                            </span>
                            <button
                              type="button"
                              aria-label={`Re-roll Set ${idx + 1}`}
                              onClick={() => handleRerollOne(idx)}
                              className="text-[11px] text-rose-700 dark:text-rose-400 hover:underline font-medium"
                            >
                              Re-roll
                            </button>
                          </div>

                          <div className="font-mono-tabular text-2xl font-semibold text-slate-900 dark:text-slate-100">
                            {set.total}
                          </div>

                          <div className="flex flex-wrap gap-1 font-mono-tabular text-[11px]">
                            {set.finalDice.map((die, dIdx) => {
                              const wasRerolled = set.rerolledIndices.includes(dIdx);
                              const isDropped = set.droppedIndex === dIdx;
                              return (
                                <span
                                  key={dIdx}
                                  className={`px-1.5 py-0.5 rounded border ${
                                    isDropped
                                      ? 'line-through opacity-45 border-slate-200 dark:border-slate-700 text-slate-500'
                                      : wasRerolled
                                        ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                                  }`}
                                >
                                  {wasRerolled ? `1→${die}` : die}
                                </span>
                              );
                            })}
                          </div>

                          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            {assignedTo
                              ? `Assigned: ${assignedTo.toUpperCase()}`
                              : 'Unassigned'}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {draft.abilityMethod === 'standard-array' && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      Standard Array Pool:
                    </span>{' '}
                    <span className="font-mono-tabular">
                      {STANDARD_ARRAY.join(' · ')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleAutoAssign}
                    className="min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    Auto-Assign to {selectedClass.name.split(' ')[0]}
                  </button>
                </div>
              )}

              {draft.abilityMethod === 'point-buy' && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {SYSTEM_SHORT_LABELS[draft.system]} Point Buy:
                    </span>{' '}
                    Scores range {pointBuyCfg.min}–{pointBuyCfg.max} before edition bonuses.
                  </div>
                  <div className="font-mono-tabular text-sm font-semibold">
                    Remaining:{' '}
                    <span
                      className={
                        pointBuyCfg.budget - pointBuySpent === 0
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }
                    >
                      {pointBuyCfg.budget - pointBuySpent}
                    </span>{' '}
                    / {pointBuyCfg.budget} pts
                  </div>
                </div>
              )}

              {/* Same-Screen Ability Assignment Table */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800 overflow-hidden bg-white dark:bg-slate-900">
                <div className="grid grid-cols-12 gap-2 bg-slate-50 dark:bg-slate-950/70 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <div className="col-span-4 sm:col-span-3">Ability</div>
                  <div className="col-span-5 sm:col-span-4">Assign Base Score</div>
                  <div className="col-span-3 sm:col-span-2 text-center">Bonus</div>
                  <div className="hidden sm:block sm:col-span-3 text-right">
                    Final · Mod
                  </div>
                </div>

                {ABILITY_ORDER.map((ab) => {
                  const baseVal = draft.baseAbilities[ab];
                  const bonusVal = editionBonuses[ab];
                  const finalVal = baseVal + bonusVal;
                  const mod = getAbilityMod(finalVal);
                  const isKey =
                    ab === selectedClass.keyAbility ||
                    ab === selectedClass.castingAbility;

                  return (
                    <div
                      key={ab}
                      className="grid grid-cols-12 gap-2 items-center px-4 py-3"
                    >
                      <div className="col-span-4 sm:col-span-3">
                        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {SYSTEM_ABILITY_LABELS[ab]}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {isKey ? `Class Key (${ab.toUpperCase()})` : ab.toUpperCase()}
                        </div>
                      </div>

                      <div className="col-span-5 sm:col-span-4">
                        {(draft.abilityMethod === 'standard-array' ||
                          draft.abilityMethod === 'rolled') && (
                          <select
                            aria-label={`Assign ${SYSTEM_ABILITY_LABELS[ab]} score`}
                            value={slotAssignment[ab]}
                            onChange={(e) =>
                              handleAssignSlot(ab, Number(e.target.value))
                            }
                            className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono-tabular"
                          >
                            {abilityPoolValues.map((score, idx) => {
                              const holder = ABILITY_ORDER.find(
                                (k) => slotAssignment[k] === idx
                              );
                              const labelPrefix =
                                draft.abilityMethod === 'rolled'
                                  ? `Set #${idx + 1}: `
                                  : `Slot #${idx + 1}: `;
                              const suffix =
                                holder && holder !== ab
                                  ? ` (swap ${holder.toUpperCase()})`
                                  : '';
                              return (
                                <option key={idx} value={idx}>
                                  {labelPrefix}
                                  {score}
                                  {suffix}
                                </option>
                              );
                            })}
                          </select>
                        )}

                        {draft.abilityMethod === 'point-buy' && (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => adjustPointBuy(ab, -1)}
                              disabled={baseVal <= pointBuyCfg.min}
                              className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 font-mono-tabular text-sm font-semibold disabled:opacity-40"
                            >
                              -
                            </button>
                            <span className="w-8 text-center font-mono-tabular text-sm font-semibold">
                              {baseVal}
                            </span>
                            <button
                              type="button"
                              onClick={() => adjustPointBuy(ab, 1)}
                              disabled={
                                baseVal >= pointBuyCfg.max ||
                                pointBuySpent +
                                  (getPointBuyCost(baseVal + 1, draft.system) -
                                    getPointBuyCost(baseVal, draft.system)) >
                                  pointBuyCfg.budget
                              }
                              className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 font-mono-tabular text-sm font-semibold disabled:opacity-40"
                            >
                              +
                            </button>
                            <span className="text-[11px] font-mono-tabular text-slate-500">
                              ({getPointBuyCost(baseVal, draft.system)} pts)
                            </span>
                          </div>
                        )}

                        {draft.abilityMethod === 'manual' && (
                          <input
                            type="number"
                            min={3}
                            max={20}
                            aria-label={`Manual ${SYSTEM_ABILITY_LABELS[ab]} base score`}
                            value={baseVal}
                            onChange={(e) => {
                              const val = Math.max(
                                3,
                                Math.min(20, Number(e.target.value) || 10)
                              );
                              setDraft((prev) => ({
                                ...prev,
                                baseAbilities: { ...prev.baseAbilities, [ab]: val },
                              }));
                            }}
                            className="w-24 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono-tabular"
                          />
                        )}
                      </div>

                      <div className="col-span-3 sm:col-span-2 text-center font-mono-tabular text-xs font-medium text-slate-600 dark:text-slate-400">
                        {bonusVal === 0 ? '—' : formatSigned(bonusVal)}
                      </div>

                      <div className="col-span-12 sm:col-span-3 flex sm:justify-end items-baseline gap-2">
                        <span className="font-mono-tabular text-base font-semibold">
                          {finalVal}
                        </span>
                        <span className="font-mono-tabular text-sm font-semibold text-rose-700 dark:text-rose-400">
                          ({formatSigned(mod)})
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Real-Time Intelligence Impact: Live Language Cap & Edition Skill Ranks */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Intelligence Impact on Languages{draft.system === 'pf1e' || draft.system === 'pf2e' ? ' & Level-1 Skills' : ''} (Live)
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {languageCap.formulaLabel}
                      {(draft.system === 'pf1e' || draft.system === 'pf2e') && (
                        <> · {skillCap.formulaLabel}</>
                      )}
                    </p>
                  </div>
                  <div className="font-mono-tabular text-xs flex items-center gap-3">
                    <span>
                      INT{' '}
                      <strong className="text-slate-900 dark:text-slate-100">
                        {finalIntScore} ({formatSigned(languageCap.intMod)})
                      </strong>
                    </span>
                    <span className="text-slate-300 dark:text-slate-700">|</span>
                    <span
                      className={
                        effectiveSelectedLanguages.length <
                        languageCap.totalMaxLanguages
                          ? 'text-[#1B9AF0] font-semibold'
                          : 'text-[#63A636] font-semibold'
                      }
                    >
                      Languages: {effectiveSelectedLanguages.length} / {languageCap.totalMaxLanguages}
                    </span>
                    {(draft.system === 'pf1e' || draft.system === 'pf2e') && (
                      <>
                        <span className="text-slate-300 dark:text-slate-700">|</span>
                        <span className="text-slate-700 dark:text-slate-300 font-semibold">
                          Skills: {selectedClassSkillCount} / {skillCap.maxClassSkillPicks}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {systemLanguageCatalog.map((lang) => {
                    const isFixed = languageCap.fixedLanguages.includes(lang);
                    const active = effectiveSelectedLanguages.includes(lang);
                    const disabled =
                      !active &&
                      effectiveSelectedLanguages.length >=
                        languageCap.totalMaxLanguages;
                    return (
                      <button
                        key={`int-panel-${lang}`}
                        type="button"
                        disabled={isFixed || disabled}
                        onClick={() => toggleLanguage(lang)}
                        className={`min-h-[30px] px-2.5 py-1 rounded border text-xs font-medium transition-colors whitespace-nowrap ${
                          isFixed
                            ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-200 dark:text-slate-900 dark:border-slate-200 cursor-default'
                            : active
                              ? 'bg-[#1B9AF0] text-white border-[#1B9AF0]'
                              : disabled
                                ? 'bg-slate-50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-50'
                                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#1B9AF0]'
                        }`}
                      >
                        {lang}
                        {isFixed ? ' (Fixed)' : ''}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: D&D BEYOND STARTING EQUIPMENT EDITOR VS STARTING GOLD SHOP */}
          {activeTab === 'equipment' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    5. Starting Equipment &amp; Inventory
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Customize your starting class kit — edit, equip, remove, or add official &amp; custom items — or shop with Starting Gold.
                  </p>
                </div>

                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({ ...prev, equipmentMode: 'package' }))
                    }
                    className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                      (draft.equipmentMode ?? 'package') === 'package'
                        ? 'bg-rose-700 text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    Equipment Package
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        equipmentMode: 'gold',
                        customInventory: undefined,
                        customGoldPieces: undefined,
                      }))
                    }
                    className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                      draft.equipmentMode === 'gold'
                        ? 'bg-rose-700 text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    Starting Gold Shop
                  </button>
                </div>
              </div>

              {(draft.equipmentMode ?? 'package') === 'package' ? (
                <div className="space-y-4">
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                        <Shield className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                        {selectedClass.name} Starting Equipment (Editable)
                      </h3>
                      <span className="font-mono-tabular text-xs text-slate-500">
                        Live AC: {previewAc.standard} · {previewSheet.weapons.length}{' '}
                        active {previewSheet.weapons.length === 1 ? 'weapon' : 'weapons'}
                      </span>
                    </div>

                    <EquipmentManagerPanel
                      system={draft.system}
                      items={draft.customInventory ?? previewSheet.inventory ?? []}
                      goldPieces={draft.customGoldPieces ?? previewSheet.goldPieces ?? 15}
                      currentAc={previewAc.standard}
                      contextLabel="Edit any starting item's name, stats, AC, weapon dice, or quantity, equip/stow gear, or add extra items from the catalog."
                      onChangeInventory={(nextItems, nextGold) =>
                        setDraft((prev) => ({
                          ...prev,
                          customInventory: nextItems,
                          customGoldPieces:
                            typeof nextGold === 'number'
                              ? nextGold
                              : prev.customGoldPieces ?? previewSheet.goldPieces ?? 15,
                        }))
                      }
                      onResetToClassPackage={() =>
                        setDraft((prev) => ({
                          ...prev,
                          customInventory: buildStartingPackageInventory(selectedClass),
                          customGoldPieces: 15,
                        }))
                      }
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Gold Budget Banner */}
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Coins className="w-5 h-5 text-amber-600" />
                      <div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {STARTING_GOLD_BY_CLASS[selectedClass.id]?.formulaLabel ??
                            'Starting Gold Budget'}
                        </div>
                        <div className="font-mono-tabular text-lg font-semibold">
                          Remaining:{' '}
                          <span
                            className={
                              remainingGold < 0
                                ? 'text-rose-700 dark:text-rose-400'
                                : 'text-emerald-700 dark:text-emerald-400'
                            }
                          >
                            {remainingGold} gp
                          </span>{' '}
                          <span className="text-xs font-normal text-slate-500">
                            (of {goldBudget} gp · {previewAc.standard} AC equipped)
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {STARTING_GOLD_BY_CLASS[selectedClass.id]?.diceCount ? (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              startingGoldBudget: rollStartingGold(selectedClass.id),
                            }))
                          }
                          className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                        >
                          <Dices className="w-3.5 h-3.5" />
                          Roll Starting Gold
                        </button>
                      ) : null}
                    </div>
                  </div>

                  {/* Category Filter */}
                  <div className="flex flex-wrap items-center gap-2">
                    {(['all', 'armor', 'shield', 'weapon', 'gear'] as const).map(
                      (cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setEquipmentFilter(cat)}
                          className={`min-h-[34px] px-3 py-1 rounded-lg border text-xs font-medium capitalize whitespace-nowrap ${
                            equipmentFilter === cat
                              ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {cat}
                        </button>
                      )
                    )}
                  </div>

                  {/* Equipment Catalog Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-96 overflow-y-auto pr-1">
                    {filteredCatalog.map((item) => {
                      const owned = (draft.purchasedItemIds ?? []).includes(item.id);
                      const isEquippedArmor = draft.equippedArmorId === item.id;
                      return (
                        <div
                          key={item.id}
                          className={`rounded-xl border p-3.5 flex flex-col justify-between gap-3 bg-white dark:bg-slate-900 ${
                            owned
                              ? 'border-emerald-300 dark:border-emerald-800'
                              : 'border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          <div>
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                                {item.name}
                              </span>
                              <span className="font-mono-tabular text-xs font-semibold text-amber-700 dark:text-amber-400">
                                {item.costGp} gp
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                              {item.summary}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                            <button
                              type="button"
                              onClick={() => {
                                setDraft((prev) => ({
                                  ...prev,
                                  customInventory: undefined,
                                  customGoldPieces: undefined,
                                }));
                                togglePurchaseItem(item.id);
                              }}
                              disabled={!owned && remainingGold < item.costGp}
                              className={`min-h-[32px] px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap ${
                                owned
                                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                                  : 'bg-rose-700 text-white hover:bg-rose-800 disabled:opacity-40'
                              }`}
                            >
                              {owned ? 'Sell / Remove' : 'Buy Item'}
                            </button>

                            {owned && item.category === 'armor' && (
                              <button
                                type="button"
                                onClick={() =>
                                  setDraft((prev) => ({
                                    ...prev,
                                    customInventory: undefined,
                                    equippedArmorId: item.id,
                                  }))
                                }
                                className={`text-xs font-medium ${
                                  isEquippedArmor
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-slate-500 hover:underline'
                                }`}
                              >
                                {isEquippedArmor ? 'Equipped' : 'Equip Armor'}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Editable Purchased Loadout */}
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Customize Purchased Loadout &amp; Custom Items
                    </h3>
                    <EquipmentManagerPanel
                      system={draft.system}
                      items={draft.customInventory ?? previewSheet.inventory ?? []}
                      goldPieces={draft.customGoldPieces ?? previewSheet.goldPieces ?? Math.max(0, remainingGold)}
                      currentAc={previewAc.standard}
                      onChangeInventory={(nextItems, nextGold) =>
                        setDraft((prev) => ({
                          ...prev,
                          customInventory: nextItems,
                          customGoldPieces:
                            typeof nextGold === 'number'
                              ? nextGold
                              : prev.customGoldPieces ?? Math.max(0, remainingGold),
                        }))
                      }
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 6: SPELLS & CANTRIPS PICKER */}
          {activeTab === 'spells' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    6. Spells, Cantrips &amp; Arcane Preparation
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    {isSpellcaster
                      ? `Spell Save DC ${previewSpellStats.spellSaveDc} · Spell Attack ${formatSigned(previewSpellStats.spellAttackBonus)} (${SYSTEM_ABILITY_LABELS[previewSheet.castingAbility]}). Toggle spells below.`
                      : 'Martial class selected. You can still inspect spells or enable Magic Initiate in Tab 2.'}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                  <select
                    aria-label="Filter spells by level"
                    value={spellLevelFilter}
                    onChange={(e) =>
                      setSpellLevelFilter(
                        e.target.value === 'all' ? 'all' : Number(e.target.value)
                      )
                    }
                    className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                  >
                    <option value="all">
                      All Levels ({availableSpells.official.length})
                    </option>
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((lvl) => {
                      const count = availableSpells.official.filter(
                        (s) => s.baseLevel === lvl
                      ).length;
                      if (count === 0) return null;
                      return (
                        <option key={lvl} value={lvl}>
                          {lvl === 0
                            ? `Cantrips (${count})`
                            : `${draft.system === 'pf2e' ? 'Rank' : 'Level'} ${lvl} (${count})`}
                        </option>
                      );
                    })}
                  </select>
                  <input
                    type="search"
                    aria-label="Search spells"
                    value={spellSearch}
                    onChange={(e) => setSpellSearch(e.target.value)}
                    placeholder="Filter spells by name, school, or book..."
                    className="w-full sm:w-64 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                  />
                </div>
              </div>

              <div className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                Showing {matchingSpells.length} of {availableSpells.official.length}{' '}
                {SYSTEM_SHORT_LABELS[draft.system]} spells
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {matchingSpells.map((sp) => {
                  const chosen = (draft.selectedSpellNames ?? []).includes(sp.name);
                  return (
                    <div
                      key={`${sp.system}-${sp.name}`}
                      className={`rounded-xl border p-4 bg-white dark:bg-slate-900 flex items-start justify-between gap-4 ${
                        chosen
                          ? 'border-rose-700 dark:border-rose-600'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                            {sp.name}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            · {sp.baseLevel === 0 ? 'Cantrip' : `${draft.system === 'pf2e' ? 'Rank' : 'Level'} ${sp.baseLevel}`} ·{' '}
                            {sp.school}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                          {sp.description}
                        </p>
                        <div className="text-[11px] font-mono-tabular text-slate-500 mt-1.5">
                          {sp.castingTime} · {sp.range}
                          {sp.damageDice ? ` · ${sp.damageDice} ${sp.damageType ?? ''}` : ''}
                          {sp.sourceBook ? ` · ${sp.sourceBook}` : ''}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSpell(sp.name)}
                        className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 border ${
                          chosen
                            ? 'bg-rose-700 text-white border-rose-700'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {chosen ? 'Prepared' : 'Add Spell'}
                      </button>
                    </div>
                  );
                })}
              </div>

              {prefs.allowHomebrew && matchingHomebrewSpells.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                    Community Homebrew Spells ({SYSTEM_SHORT_LABELS[draft.system]})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {matchingHomebrewSpells.map((sp) => {
                      const chosen = (draft.selectedSpellNames ?? []).includes(sp.name);
                      return (
                        <div
                          key={sp.id}
                          className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 bg-white dark:bg-slate-900 flex items-start justify-between gap-4"
                        >
                          <div className="min-w-0">
                            <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                              {sp.name}{' '}
                              <span className="text-xs font-normal text-slate-500">
                                · Homebrew · Level {sp.baseLevel}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                              {sp.description}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleSpell(sp.name)}
                            className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 border ${
                              chosen
                                ? 'bg-rose-700 text-white border-rose-700'
                                : 'border-slate-200 dark:border-slate-700'
                            }`}
                          >
                            {chosen ? 'Prepared' : 'Add Spell'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 7: REVIEW & SHEET */}
          {activeTab === 'review' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  7. Review &amp; Finalize Character Sheet
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Inspect your complete auto-calculated stats before saving to your roster.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                  <div className="text-xs text-slate-500">Maximum HP</div>
                  <div className="font-mono-tabular text-2xl font-semibold mt-1">
                    {previewSheet.hp.max} HP
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {prefs.hpMode === 'fixed' ? 'Fixed Average' : 'Rolled / Custom'}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                  <div className="text-xs text-slate-500">Armor Class</div>
                  <div className="font-mono-tabular text-2xl font-semibold mt-1">
                    {previewAc.standard} AC
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                    {previewAc.breakdown}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                  <div className="text-xs text-slate-500">Weapons &amp; Wealth</div>
                  <div className="font-mono-tabular text-2xl font-semibold mt-1">
                    {previewSheet.goldPieces ?? 0} gp
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                    {previewSheet.weapons.map((w) => w.name).join(', ')}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                  <div className="text-xs text-slate-500">Prepared Spells</div>
                  <div className="font-mono-tabular text-2xl font-semibold mt-1">
                    {previewSheet.spells.length}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                    {previewSheet.languages?.join(', ')}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                  <h3 className="text-sm font-semibold flex items-center gap-2">
                    <Swords className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                    Final Ability Scores &amp; Trained Skills
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
                    {ABILITY_ORDER.map((ab) => (
                      <div
                        key={ab}
                        className="rounded-lg border border-slate-200 dark:border-slate-800 p-2"
                      >
                        <div className="text-[11px] text-slate-500 uppercase">
                          {ab}
                        </div>
                        <div className="font-mono-tabular text-lg font-semibold">
                          {formatSigned(getAbilityMod(previewSheet.abilities[ab]))}
                        </div>
                        <div className="font-mono-tabular text-xs text-slate-500">
                          {previewSheet.abilities[ab]}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 pt-2">
                    <strong>Trained Skills:</strong>{' '}
                    {previewSheet.skills
                      .filter((s) => s.rank !== 'untrained')
                      .map((s) =>
                        s.rank === 'expert' ? `${s.name} (Expert)` : s.name
                      )
                      .join(', ')}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                  <h3 className="text-sm font-semibold flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                    Class, Subclass &amp; Ancestry Features
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    {previewSheet.features.map((f, idx) => (
                      <li key={idx}>
                        <strong className="text-slate-900 dark:text-slate-100">
                          {f.name}
                        </strong>{' '}
                        ({f.source}): {f.summary}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* D&D Beyond Dark Bottom Navigation Footer (#242527) */}
      <footer className="bg-[#242527] text-white border-t border-black/40 px-3 sm:px-6 py-2.5 sm:py-3 pb-safe shrink-0">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Quick Roll d20"
              onClick={() => setQuickD20(rollDie(20))}
              className="w-11 h-11 rounded-full bg-[#C53131] hover:bg-[#A62626] text-white flex items-center justify-center shadow-md transition-colors shrink-0"
              title="Quick d20 Roll"
            >
              <Dices className="w-5 h-5" />
            </button>
            {quickD20 !== null && (
              <span className="font-mono-tabular text-xs text-slate-200">
                d20: <strong className="text-white">{quickD20}</strong>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {prevTab ? (
              <button
                type="button"
                onClick={() => setActiveTab(prevTab.id)}
                className="min-h-[44px] sm:min-h-[40px] inline-flex items-center gap-1 px-3.5 sm:px-4 py-2 rounded bg-[#36393D] hover:bg-[#45494E] text-xs font-semibold uppercase tracking-wider text-slate-100 whitespace-nowrap"
              >
                <ChevronLeft className="w-4 h-4" />
                PREV
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] sm:min-h-[40px] px-3.5 sm:px-4 py-2 rounded bg-[#36393D] hover:bg-[#45494E] text-xs font-semibold uppercase tracking-wider text-slate-100 whitespace-nowrap"
              >
                CANCEL
              </button>
            )}

            {nextTab ? (
              <button
                key="builder-next-tab"
                type="button"
                onClick={() => {
                  if (activeTab === 'origin' && !draft.name.trim()) {
                    setValidationError('Character Name is required before continuing.');
                    return;
                  }
                  setValidationError('');
                  setActiveTab(nextTab.id);
                }}
                className="min-h-[44px] sm:min-h-[40px] inline-flex items-center gap-1 px-4 sm:px-5 py-2 rounded bg-[#1B9AF0] hover:bg-[#1484D1] text-white text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
              >
                <span className="hidden sm:inline">NEXT: {nextTab.label}</span>
                <span className="sm:hidden">NEXT</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                key="builder-footer-save"
                type="button"
                onClick={handleSaveCharacter}
                disabled={isSaving}
                className="min-h-[44px] sm:min-h-[40px] inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded bg-[#1B9AF0] hover:bg-[#1484D1] text-white text-xs font-semibold uppercase tracking-wider disabled:opacity-50 whitespace-nowrap"
              >
                <Check className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {isSaving
                    ? 'Saving...'
                    : mode === 'edit'
                      ? 'SAVE CHANGES'
                      : 'SAVE & OPEN SHEET'}
                </span>
                <span className="sm:hidden">
                  {isSaving ? 'SAVING...' : 'SAVE'}
                </span>
              </button>
            )}
          </div>
        </div>
      </footer>

      {activePdfBook && (
        <SourcebookPdfModal
          book={activePdfBook}
          uploadedPdf={uploadedPdfs[activePdfBook.id]}
          onClose={() => setActivePdfBook(null)}
          onUploadedPdfChange={(bookId, info) => {
            setUploadedPdfs((prev) => {
              const next = { ...prev };
              if (info) next[bookId] = info;
              else delete next[bookId];
              return next;
            });
          }}
        />
      )}
    </div>
  );
};
