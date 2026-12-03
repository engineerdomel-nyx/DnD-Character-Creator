import React, { useMemo, useState } from 'react';
import {
  Award,
  Backpack,
  Heart,
  PackagePlus,
  Plus,
  ScrollText,
  Search,
  Shield,
  Sparkles,
  Swords,
  Trash2,
  X,
} from 'lucide-react';
import {
  EQUIPMENT_CATALOG,
  type EquipmentCatalogItem,
} from '../data/characterBuilderData';
import { EXTRA_MAGIC_EQUIPMENT } from '../data/compendiumExtrasData';
import {
  formatXpProgressionLabel,
  getNextLevelXpThreshold,
} from '../engine/experienceProgression';
import {
  calculateArmorClass,
  calculateSaveBonus,
  calculateSkillBonus,
  calculateWeaponAttack,
  formatSigned,
  getAbilityMod,
  SYSTEM_LABELS,
  SYSTEM_SHORT_LABELS,
} from '../engine/rulesMath';
import type {
  AbilityKey,
  Campaign,
  CharacterInventoryItem,
  CharacterSheet,
  ConditionState,
  WeaponEntry,
} from '../types/ttrpg';

export type InspectorTab = 'sheet' | 'conditions' | 'items';

interface DmCharacterInspectorModalProps {
  character: CharacterSheet;
  campaign?: Campaign;
  playerName?: string;
  initialTab?: InspectorTab;
  onClose: () => void;
  onUpdateCharacter: (updated: CharacterSheet) => Promise<void> | void;
}

const CONDITION_PRESETS: {
  name: string;
  valued?: boolean;
  defaultValue?: number;
  effectHint: string;
}[] = [
  { name: 'Blinded', effectHint: 'Fails sight checks; attacks disadvantaged' },
  { name: 'Charmed', effectHint: 'Cannot attack charmer' },
  { name: 'Deafened', effectHint: 'Cannot hear' },
  { name: 'Exhaustion', valued: true, defaultValue: 1, effectHint: '-2 d20 & -5 ft speed per level (5.5e)' },
  { name: 'Frightened', valued: true, defaultValue: 1, effectHint: '-1 to d20 & AC per value (PF2e) / fear' },
  { name: 'Grappled', effectHint: 'Speed becomes 0' },
  { name: 'Invisible', effectHint: 'Unseen; advantage on attacks' },
  { name: 'Paralyzed', effectHint: 'Incapacitated; auto-crit within 5 ft' },
  { name: 'Poisoned', effectHint: 'Disadvantage on attacks & checks' },
  { name: 'Prone', effectHint: 'Attack penalty; melee advantage' },
  { name: 'Restrained', effectHint: 'Speed 0; attack & DEX save penalty' },
  { name: 'Stunned', valued: true, defaultValue: 1, effectHint: 'Incapacitated / loses actions' },
  { name: 'Off-Guard', effectHint: '-2 AC penalty (PF2e / PF1e)' },
  { name: 'Clumsy', valued: true, defaultValue: 1, effectHint: '-1 AC & DEX checks per value (PF2e)' },
  { name: 'Enfeebled', valued: true, defaultValue: 1, effectHint: '-1 STR & melee attacks per value (PF2e)' },
  { name: 'Sickened', valued: true, defaultValue: 1, effectHint: '-1 per value (PF2e) / -2 (PF1e)' },
  { name: 'Shaken', effectHint: '-2 d20 & attack (PF1e)' },
  { name: 'Fatigued', effectHint: '-1 STR & DEX (PF1e)' },
  { name: 'Hasted', effectHint: '+2 AC tactical buff' },
  { name: 'Shield of Faith', effectHint: '+2 AC spell buff' },
  { name: 'Cover (Half)', effectHint: '+2 AC cover bonus' },
  { name: 'Cover (3/4)', effectHint: '+5 AC cover bonus' },
  { name: 'Slowed', effectHint: '-2 AC penalty (5e)' },
  { name: 'AC Bonus', valued: true, defaultValue: 1, effectHint: '+N custom AC modifier' },
  { name: 'AC Penalty', valued: true, defaultValue: 1, effectHint: '-N custom AC modifier' },
];

const ABILITY_ORDER: AbilityKey[] = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

const EDITION_STANDARD_ITEMS: EquipmentCatalogItem[] = [
  ...EQUIPMENT_CATALOG,
  ...EXTRA_MAGIC_EQUIPMENT,
];

type DmEquipmentFilterCategory = 'all' | 'weapon' | 'armor' | 'shield' | 'gear';

const DM_EQUIPMENT_CATEGORY_TABS: {
  id: DmEquipmentFilterCategory;
  label: string;
}[] = [
  { id: 'all', label: 'All Items' },
  { id: 'weapon', label: 'Weapons' },
  { id: 'armor', label: 'Armor' },
  { id: 'shield', label: 'Shields' },
  { id: 'gear', label: 'Gear & Consumables' },
];

export const DmCharacterInspectorModal: React.FC<DmCharacterInspectorModalProps> = ({
  character,
  campaign,
  playerName,
  initialTab = 'sheet',
  onClose,
  onUpdateCharacter,
}) => {
  const [tab, setTab] = useState<InspectorTab>(initialTab);
  const [statusNotice, setStatusNotice] = useState('');

  // Custom condition inputs
  const [customCondName, setCustomCondName] = useState('');
  const [customCondValue, setCustomCondValue] = useState<string>('');

  // Add item form state
  const [itemName, setItemName] = useState('');
  const [itemCategory, setItemCategory] =
    useState<CharacterInventoryItem['category']>('gear');
  const [itemQty, setItemQty] = useState(1);
  const [itemCostGp, setItemCostGp] = useState(10);
  const [itemSummary, setItemSummary] = useState('');
  const [weaponDice, setWeaponDice] = useState('1d8');
  const [weaponDmgType, setWeaponDmgType] = useState('slashing');
  const [weaponMagicBonus, setWeaponMagicBonus] = useState(0);
  const [goldDelta, setGoldDelta] = useState(25);
  const [xpDelta, setXpDelta] = useState(100);

  // Standard edition item selector state
  const activeEdition = campaign?.system ?? character.system;
  const [catalogCategory, setCatalogCategory] =
    useState<DmEquipmentFilterCategory>('all');
  const [catalogQuery, setCatalogQuery] = useState('');
  const [selectedCatalogId, setSelectedCatalogId] = useState('');
  const [catalogQty, setCatalogQty] = useState(1);

  const editionItems = useMemo(() => {
    const q = catalogQuery.trim().toLowerCase();
    return EDITION_STANDARD_ITEMS.filter((item) => {
      if (item.systems && !item.systems.includes(activeEdition)) {
        return false;
      }
      if (catalogCategory !== 'all' && item.category !== catalogCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        (item.weaponTemplate?.damageType ?? '').toLowerCase().includes(q) ||
        (item.weaponTemplate?.mastery ?? '').toLowerCase().includes(q)
      );
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [activeEdition, catalogCategory, catalogQuery]);

  const selectedCatalogItem = useMemo(
    () =>
      editionItems.find((item) => item.id === selectedCatalogId) ??
      editionItems[0] ??
      null,
    [editionItems, selectedCatalogId]
  );

  const nextLevelXp = getNextLevelXpThreshold(
    activeEdition,
    character.level,
    campaign?.experienceProgression
  );
  const currentXp = character.experiencePoints ?? 0;

  const ac = calculateArmorClass(character);

  function notify(msg: string) {
    setStatusNotice(msg);
    window.setTimeout(() => {
      setStatusNotice((prev) => (prev === msg ? '' : prev));
    }, 3200);
  }

  function applyUpdate(next: CharacterSheet, message: string) {
    onUpdateCharacter(next);
    notify(message);
  }

  function handleAdjustHp(delta: number) {
    const nextCurrent = Math.max(
      0,
      Math.min(character.hp.max, character.hp.current + delta)
    );
    applyUpdate(
      {
        ...character,
        hp: { ...character.hp, current: nextCurrent },
      },
      `Updated ${character.name}'s HP to ${nextCurrent}/${character.hp.max} (synced live).`
    );
  }

  function handleAddCondition(name: string, value?: number) {
    const clean = name.trim();
    if (!clean) return;
    const existingIdx = character.conditions.findIndex(
      (c) => c.name.toLowerCase() === clean.toLowerCase()
    );
    let nextConditions: ConditionState[];
    if (existingIdx >= 0) {
      nextConditions = character.conditions.map((c, idx) =>
        idx === existingIdx
          ? {
              ...c,
              value:
                value !== undefined
                  ? value
                  : c.value !== undefined
                    ? c.value + 1
                    : undefined,
            }
          : c
      );
    } else {
      nextConditions = [
        ...character.conditions,
        value !== undefined ? { name: clean, value } : { name: clean },
      ];
    }
    applyUpdate(
      { ...character, conditions: nextConditions },
      `Applied "${clean}${value ? ` ${value}` : ''}" to ${character.name} in real time.`
    );
  }

  function handleStepConditionValue(name: string, delta: number) {
    const nextConditions = character.conditions
      .map((c) => {
        if (c.name !== name) return c;
        const nextVal = (c.value ?? 1) + delta;
        if (nextVal <= 0) return null;
        return { ...c, value: nextVal };
      })
      .filter((c): c is ConditionState => c !== null);

    applyUpdate(
      { ...character, conditions: nextConditions },
      `Updated condition "${name}" on ${character.name} (synced live).`
    );
  }

  function handleRemoveCondition(name: string) {
    const nextConditions = character.conditions.filter((c) => c.name !== name);
    applyUpdate(
      { ...character, conditions: nextConditions },
      `Removed "${name}" from ${character.name} in real time.`
    );
  }

  function grantItemToCharacter(payload: {
    name: string;
    category: CharacterInventoryItem['category'];
    quantity: number;
    costGp: number;
    summary: string;
    damageDice?: string;
    damageType?: string;
    magicBonus?: number;
  }) {
    const newInv: CharacterInventoryItem = {
      id: `inv-dm-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      name: payload.name.trim(),
      category: payload.category,
      costGp: Math.max(0, payload.costGp),
      quantity: Math.max(1, payload.quantity),
      equipped: false,
      summary: payload.summary.trim() || 'Granted by Dungeon Master',
    };

    let nextWeapons = character.weapons;
    if (payload.category === 'weapon') {
      const newWeapon: WeaponEntry = {
        id: `wpn-dm-${Date.now()}-${Math.random().toString(36).slice(2, 4)}`,
        name: payload.name.trim(),
        ability: 'str',
        damageDice: payload.damageDice?.trim() || '1d8',
        damageType: payload.damageType?.trim() || 'slashing',
        magicBonus: payload.magicBonus || undefined,
        proficiencyRank: 'trained',
      };
      nextWeapons = [...character.weapons, newWeapon];
    }

    applyUpdate(
      {
        ...character,
        inventory: [...(character.inventory ?? []), newInv],
        weapons: nextWeapons,
      },
      `Added "${newInv.name}" to ${character.name}'s inventory (synced live).`
    );
  }

  function handleAddCustomItem(e: React.FormEvent) {
    e.preventDefault();
    if (!itemName.trim()) return;
    grantItemToCharacter({
      name: itemName,
      category: itemCategory,
      quantity: itemQty,
      costGp: itemCostGp,
      summary: itemSummary,
      damageDice: weaponDice,
      damageType: weaponDmgType,
      magicBonus: weaponMagicBonus,
    });
    setItemName('');
    setItemSummary('');
    setItemQty(1);
    setWeaponMagicBonus(0);
  }

  function handleRemoveInventoryItem(itemId: string) {
    applyUpdate(
      {
        ...character,
        inventory: (character.inventory ?? []).filter((i) => i.id !== itemId),
      },
      `Removed item from ${character.name}'s inventory.`
    );
  }

  function handleGrantExperience(amount: number) {
    const cleanDelta = Math.round(Number(amount) || 0);
    if (cleanDelta === 0) return;
    const nextXp = Math.max(0, (character.experiencePoints ?? 0) + cleanDelta);
    applyUpdate(
      { ...character, experiencePoints: nextXp },
      `${cleanDelta >= 0 ? 'Awarded' : 'Adjusted'} ${cleanDelta >= 0 ? `+${cleanDelta}` : cleanDelta} XP to ${character.name} (Total: ${nextXp.toLocaleString()} XP).`
    );
  }

  function handleGrantSelectedCatalogItem() {
    if (!selectedCatalogItem) return;
    grantItemToCharacter({
      name: selectedCatalogItem.name,
      category: selectedCatalogItem.category,
      quantity: Math.max(1, catalogQty),
      costGp: selectedCatalogItem.costGp,
      summary: selectedCatalogItem.summary,
      damageDice: selectedCatalogItem.weaponTemplate?.damageDice,
      damageType: selectedCatalogItem.weaponTemplate?.damageType,
      magicBonus: selectedCatalogItem.weaponTemplate?.magicBonus,
    });
    setCatalogQty(1);
  }

  function handleGrantGold(delta: number) {
    const nextGp = Math.max(0, (character.goldPieces ?? 0) + delta);
    applyUpdate(
      { ...character, goldPieces: nextGp },
      `Updated ${character.name}'s gold to ${nextGp} gp (synced live).`
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`DM Inspector for ${character.name}`}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/65 p-0 sm:p-4"
    >
      <div className="w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-t-2xl sm:rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              <strong className="text-rose-700 dark:text-rose-400">
                {SYSTEM_SHORT_LABELS[character.system]}
              </strong>
              {' · '}
              Level {character.level} {character.ancestry} {character.className}
              {playerName ? ` · Player: ${playerName}` : ''}
            </div>
            <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 truncate mt-0.5">
              {character.name}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close character inspector"
            onClick={onClose}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live KPI Strip + Tabs */}
        <div className="px-4 sm:px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1A1820] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-slate-500" />
              <span className="text-slate-500 dark:text-slate-400">AC</span>
              <span className="font-mono-tabular text-base font-bold text-slate-900 dark:text-slate-100">
                {ac.standard}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-rose-600" />
              <span className="text-slate-500 dark:text-slate-400">HP</span>
              <span className="font-mono-tabular text-base font-bold text-slate-900 dark:text-slate-100">
                {character.hp.current}/{character.hp.max}
              </span>
              <div className="flex items-center gap-1 ml-1">
                {[-5, -1, 1, 5].map((delta) => (
                  <button
                    key={delta}
                    type="button"
                    onClick={() => handleAdjustHp(delta)}
                    className="min-h-[30px] px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono-tabular text-[11px] font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    {delta > 0 ? `+${delta}` : delta}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Character Inspector Tabs"
            className="grid grid-cols-3 sm:flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 shrink-0"
          >
            {(
              [
                ['sheet', 'Full Sheet', ScrollText],
                ['conditions', `Conditions (${character.conditions.length})`, Sparkles],
                ['items', 'Add Items', PackagePlus],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={`min-h-[38px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                  tab === id
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 pb-safe space-y-5">
          {statusNotice && (
            <div
              role="status"
              className="px-3.5 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm font-medium text-emerald-900 dark:text-emerald-200"
            >
              {statusNotice}
            </div>
          )}

          {/* TAB 1: FULL CHARACTER SHEET */}
          {tab === 'sheet' && (
            <div className="space-y-5">
              {/* Top Stats & Active Status */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3 space-y-1">
                  <div className="text-slate-500 dark:text-slate-400">Armor Class</div>
                  <div className="font-mono-tabular text-xl font-bold text-slate-900 dark:text-slate-100">
                    {ac.standard}
                    {ac.touch !== undefined && (
                      <span className="text-xs font-normal text-slate-500 ml-2">
                        Touch {ac.touch} · FF {ac.flatFooted}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {ac.breakdown}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3 space-y-1">
                  <div className="text-slate-500 dark:text-slate-400">
                    Speed · Ruleset · Gold
                  </div>
                  <div className="font-mono-tabular text-base font-semibold text-slate-900 dark:text-slate-100">
                    {character.speed} ft · {character.goldPieces ?? 0} gp
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {SYSTEM_LABELS[character.system]}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">
                      Active Conditions
                    </span>
                    <button
                      type="button"
                      onClick={() => setTab('conditions')}
                      className="text-rose-700 dark:text-rose-400 font-medium hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                  {character.conditions.length === 0 ? (
                    <div className="text-slate-500 dark:text-slate-400 pt-1">
                      None active
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {character.conditions.map((c) => (
                        <span
                          key={c.name}
                          className="text-xs font-medium text-amber-800 dark:text-amber-300"
                        >
                          {c.name}
                          {c.value ? ` ${c.value}` : ''}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* 6 Ability Scores */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {ABILITY_ORDER.map((ab) => {
                  const score = character.abilities[ab];
                  const mod = getAbilityMod(score);
                  return (
                    <div
                      key={ab}
                      className="rounded-lg border border-slate-200 dark:border-slate-800 p-2.5 text-center"
                    >
                      <div className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                        {ab}
                      </div>
                      <div className="font-mono-tabular text-lg font-bold text-slate-900 dark:text-slate-100">
                        {formatSigned(mod)}
                      </div>
                      <div className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                        {score}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Saves & Skills */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                  <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Saving Throws
                  </h3>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                    {character.saves.map((s) => (
                      <div
                        key={s.id}
                        className="py-1.5 flex items-center justify-between"
                      >
                        <span className="text-slate-700 dark:text-slate-300">
                          {s.name}{' '}
                          <span className="text-slate-400">({s.rank})</span>
                        </span>
                        <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                          {formatSigned(calculateSaveBonus(character, s))}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                  <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Skills
                  </h3>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs max-h-56 overflow-y-auto pr-1">
                    {character.skills.map((sk) => (
                      <div
                        key={sk.id}
                        className="py-1.5 flex items-center justify-between"
                      >
                        <span className="text-slate-700 dark:text-slate-300">
                          {sk.name}{' '}
                          <span className="text-slate-400">({sk.rank})</span>
                        </span>
                        <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                          {formatSigned(calculateSkillBonus(character, sk))}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Weapons & Spells */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                  <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Swords className="w-3.5 h-3.5 text-slate-400" />
                    Attacks &amp; Weapons ({character.weapons.length})
                  </h3>
                  {character.weapons.length === 0 ? (
                    <p className="text-xs text-slate-500">No weapons equipped.</p>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                      {character.weapons.map((w) => {
                        const calc = calculateWeaponAttack(character, w);
                        return (
                          <div
                            key={w.id}
                            className="py-1.5 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="font-medium text-slate-900 dark:text-slate-100 truncate">
                                {w.name}
                              </div>
                              <div className="text-slate-500 font-mono-tabular text-[11px]">
                                {calc.damageFormula}
                              </div>
                            </div>
                            <span className="font-mono-tabular font-semibold text-rose-700 dark:text-rose-400 shrink-0">
                              {formatSigned(calc.primaryBonus)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                      <Backpack className="w-3.5 h-3.5 text-slate-400" />
                      Inventory ({(character.inventory ?? []).length})
                    </h3>
                    <button
                      type="button"
                      onClick={() => setTab('items')}
                      className="text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline"
                    >
                      + Give Item
                    </button>
                  </div>
                  {(character.inventory ?? []).length === 0 ? (
                    <p className="text-xs text-slate-500">No items in pack.</p>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs max-h-48 overflow-y-auto pr-1">
                      {(character.inventory ?? []).map((inv) => (
                        <div
                          key={inv.id}
                          className="py-1.5 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="font-medium text-slate-900 dark:text-slate-100 truncate">
                              {inv.name} ×{inv.quantity}
                            </div>
                            {inv.summary && (
                              <div className="text-[11px] text-slate-500 truncate">
                                {inv.summary}
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${inv.name}`}
                            onClick={() => handleRemoveInventoryItem(inv.id)}
                            className="p-1 text-slate-400 hover:text-rose-700 shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Spells & Features */}
              {character.spells.length > 0 && (
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                  <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Spells ({character.spells.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {character.spells.map((sp) => (
                      <div
                        key={sp.id}
                        className="p-2 rounded border border-slate-100 dark:border-slate-800"
                      >
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          {sp.name}{' '}
                          <span className="font-normal text-slate-500">
                            · {sp.baseLevel === 0 ? 'Cantrip' : `Lvl ${sp.baseLevel}`} ·{' '}
                            {sp.school}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                          {sp.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {character.notes && (
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
                  <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Character Notes
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 whitespace-pre-line">
                    {character.notes}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: CONDITIONS & MODIFIERS */}
          {tab === 'conditions' && (
            <div className="space-y-5">
              {/* Active Conditions */}
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Active Condition Modifiers
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Changes broadcast in real time to the player&apos;s sheet and combat token.
                    </p>
                  </div>
                  {character.conditions.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        applyUpdate(
                          { ...character, conditions: [] },
                          `Cleared all conditions on ${character.name} in real time.`
                        )
                      }
                      className="text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline whitespace-nowrap"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {character.conditions.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    No active condition modifiers on {character.name}.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {character.conditions.map((cond) => (
                      <div
                        key={cond.name}
                        className="py-2 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                            {cond.name}
                            {cond.value !== undefined && (
                              <span className="font-mono-tabular ml-1.5 text-rose-700 dark:text-rose-400">
                                {cond.value}
                              </span>
                            )}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            aria-label={`Decrease ${cond.name} value`}
                            onClick={() => handleStepConditionValue(cond.name, -1)}
                            className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            -
                          </button>
                          <button
                            type="button"
                            aria-label={`Increase ${cond.name} value`}
                            onClick={() => handleStepConditionValue(cond.name, 1)}
                            className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            +
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveCondition(cond.name)}
                            className="min-h-[34px] px-2.5 py-1 rounded border border-rose-200 dark:border-rose-900 text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Condition Presets */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Add Condition or Tactical Modifier
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {CONDITION_PRESETS.map((preset) => {
                    const isActive = character.conditions.some(
                      (c) => c.name.toLowerCase() === preset.name.toLowerCase()
                    );
                    return (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() =>
                          isActive && !preset.valued
                            ? handleRemoveCondition(preset.name)
                            : handleAddCondition(preset.name, preset.defaultValue)
                        }
                        className={`min-h-[46px] p-2.5 rounded-lg border text-left transition-colors ${
                          isActive
                            ? 'border-rose-600 bg-rose-50/70 dark:bg-rose-950/40 dark:border-rose-500'
                            : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
                          <span>{preset.name}</span>
                          <span className="text-[11px] font-medium text-rose-700 dark:text-rose-400">
                            {isActive
                              ? preset.valued
                                ? '+1'
                                : 'Active'
                              : '+ Add'}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {preset.effectHint}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Condition Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!customCondName.trim()) return;
                  const parsed = customCondValue.trim()
                    ? Number(customCondValue)
                    : undefined;
                  handleAddCondition(
                    customCondName,
                    Number.isFinite(parsed) ? parsed : undefined
                  );
                  setCustomCondName('');
                  setCustomCondValue('');
                }}
                className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 flex flex-col sm:flex-row items-stretch sm:items-end gap-2.5"
              >
                <label className="flex-1 block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Custom Condition or Effect Name
                  </span>
                  <input
                    type="text"
                    value={customCondName}
                    onChange={(e) => setCustomCondName(e.target.value)}
                    placeholder="e.g. Hexed, Bane (-1d4), Blessed, Burning"
                    className="mt-1 w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                  />
                </label>
                <label className="w-full sm:w-28 block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Value (optional)
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={customCondValue}
                    onChange={(e) => setCustomCondValue(e.target.value)}
                    placeholder="e.g. 2"
                    className="mt-1 w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-xs"
                  />
                </label>
                <button
                  type="submit"
                  className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Apply
                </button>
              </form>
            </div>
          )}

          {/* TAB 3: GIVE / ADD ITEMS */}
          {tab === 'items' && (
            <div className="space-y-5">
              {/* Quick Gold Award */}
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Party Treasury / Gold Pieces
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Current balance:{' '}
                    <strong className="font-mono-tabular text-slate-900 dark:text-slate-100">
                      {character.goldPieces ?? 0} gp
                    </strong>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={goldDelta}
                    onChange={(e) => setGoldDelta(Number(e.target.value) || 0)}
                    aria-label="Gold amount"
                    className="w-24 min-h-[38px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => handleGrantGold(Math.abs(goldDelta))}
                    className="min-h-[38px] px-3 py-1 rounded-lg bg-slate-900 text-white dark:bg-rose-700 text-xs font-medium whitespace-nowrap"
                  >
                    + Give gp
                  </button>
                </div>
              </div>

              {/* Experience Points Award */}
              <div
                data-testid="dm-award-xp-section"
                className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    <Award className="w-3.5 h-3.5 text-amber-600 dark:text-[#E8B95C]" />
                    <span>Experience Points (XP)</span>
                    <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                      ·{' '}
                      {formatXpProgressionLabel(
                        activeEdition,
                        campaign?.experienceProgression
                      )}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Current XP:{' '}
                    <strong
                      data-testid="dm-character-xp-total"
                      className="font-mono-tabular text-slate-900 dark:text-slate-100"
                    >
                      {currentXp.toLocaleString()} XP
                    </strong>
                    {nextLevelXp !== null ? (
                      <span>
                        {' '}
                        / Next Level ({character.level + 1}):{' '}
                        <span className="font-mono-tabular">
                          {nextLevelXp.toLocaleString()} XP
                        </span>
                        {currentXp >= nextLevelXp && (
                          <span className="ml-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                            · Level-Up Ready
                          </span>
                        )}
                      </span>
                    ) : (
                      <span> · Milestone Advancement</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={0}
                    step={25}
                    value={xpDelta}
                    onChange={(e) => setXpDelta(Number(e.target.value) || 0)}
                    aria-label="Experience amount"
                    data-testid="dm-award-xp-input"
                    className="w-24 min-h-[38px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-xs"
                  />
                  <button
                    type="button"
                    data-testid="dm-award-xp-btn"
                    onClick={() => handleGrantExperience(Math.abs(xpDelta))}
                    className="min-h-[38px] px-3 py-1 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold whitespace-nowrap"
                  >
                    + Award XP
                  </button>
                </div>
              </div>

              {/* Standard Edition Equipment Selector & Searchable Dropdown */}
              <div
                data-testid="dm-edition-item-selector"
                className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Standard {SYSTEM_LABELS[activeEdition]} Equipment
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Filter by category and search standard {SYSTEM_SHORT_LABELS[activeEdition]} weapons, armor, shields, and gear.
                    </p>
                  </div>
                  <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                    {editionItems.length} {editionItems.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {/* Category Selector Tabs */}
                <div
                  role="tablist"
                  aria-label="Standard equipment categories"
                  className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                >
                  {DM_EQUIPMENT_CATEGORY_TABS.map((cat) => {
                    const active = catalogCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        data-testid={`dm-item-cat-${cat.id}`}
                        onClick={() => {
                          setCatalogCategory(cat.id);
                          setSelectedCatalogId('');
                        }}
                        className={`min-h-[34px] px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-white text-slate-900 shadow-xs dark:bg-rose-700 dark:text-white'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                {/* Search Input + Standard Item Dropdown */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
                  <label className="sm:col-span-5 block">
                    <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      Search {SYSTEM_SHORT_LABELS[activeEdition]} Items
                    </span>
                    <div className="relative mt-1">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="search"
                        aria-label="Search standard edition items"
                        data-testid="dm-standard-item-search"
                        value={catalogQuery}
                        onChange={(e) => {
                          setCatalogQuery(e.target.value);
                          setSelectedCatalogId('');
                        }}
                        placeholder="Filter by name, property, or damage..."
                        className="w-full min-h-[38px] pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                      />
                    </div>
                  </label>

                  <label className="sm:col-span-5 block">
                    <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      Select Standard Item
                    </span>
                    <select
                      aria-label="Select standard edition item"
                      data-testid="dm-standard-item-select"
                      value={selectedCatalogItem?.id ?? ''}
                      onChange={(e) => setSelectedCatalogId(e.target.value)}
                      disabled={editionItems.length === 0}
                      className="mt-1 w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                    >
                      {editionItems.length === 0 ? (
                        <option value="">No matching items for this edition</option>
                      ) : (
                        editionItems.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name} ({item.category} · {item.costGp} gp)
                          </option>
                        ))
                      )}
                    </select>
                  </label>

                  <label className="sm:col-span-2 block">
                    <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      Qty
                    </span>
                    <input
                      type="number"
                      min={1}
                      value={catalogQty}
                      onChange={(e) => setCatalogQty(Math.max(1, Number(e.target.value) || 1))}
                      aria-label="Standard item quantity"
                      className="mt-1 w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-xs"
                    />
                  </label>
                </div>

                {/* Selected Item Details + Grant Action */}
                {selectedCatalogItem && (
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
                        <span>{selectedCatalogItem.name}</span>
                        <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                          {selectedCatalogItem.costGp} gp
                        </span>
                        {selectedCatalogItem.weaponTemplate && (
                          <span className="font-mono-tabular text-[11px] text-rose-700 dark:text-rose-400">
                            {selectedCatalogItem.weaponTemplate.damageDice}{' '}
                            {selectedCatalogItem.weaponTemplate.damageType}
                          </span>
                        )}
                        {selectedCatalogItem.armorStats && (
                          <span className="font-mono-tabular text-[11px] text-sky-700 dark:text-sky-400">
                            AC {selectedCatalogItem.armorStats.baseAc}
                            {selectedCatalogItem.armorStats.maxDex !== null
                              ? ` (Max DEX +${selectedCatalogItem.armorStats.maxDex})`
                              : ''}
                          </span>
                        )}
                        {selectedCatalogItem.shieldBonus ? (
                          <span className="font-mono-tabular text-[11px] text-sky-700 dark:text-sky-400">
                            +{selectedCatalogItem.shieldBonus} AC Shield
                          </span>
                        ) : null}
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">
                        {selectedCatalogItem.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      data-testid="dm-grant-standard-item-btn"
                      onClick={handleGrantSelectedCatalogItem}
                      className="min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold whitespace-nowrap shrink-0"
                    >
                      <PackagePlus className="w-3.5 h-3.5" />
                      Give to {character.name}
                    </button>
                  </div>
                )}
              </div>

              {/* Custom Item Form */}
              <form
                onSubmit={handleAddCustomItem}
                className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-3"
              >
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Add Custom Item to {character.name}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      Item Name
                    </span>
                    <input
                      type="text"
                      required
                      value={itemName}
                      onChange={(e) => setItemName(e.target.value)}
                      placeholder="e.g. Sunblade, Ring of Evasion, Key to Vault 4"
                      className="mt-1 w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      Category
                    </span>
                    <select
                      value={itemCategory}
                      onChange={(e) =>
                        setItemCategory(
                          e.target.value as CharacterInventoryItem['category']
                        )
                      }
                      className="mt-1 w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                    >
                      <option value="gear">Gear / Magic Item / Consumable</option>
                      <option value="weapon">Weapon (adds to Attacks &amp; Inventory)</option>
                      <option value="armor">Armor</option>
                      <option value="shield">Shield</option>
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <label className="block">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      Quantity
                    </span>
                    <input
                      type="number"
                      min={1}
                      value={itemQty}
                      onChange={(e) => setItemQty(Number(e.target.value) || 1)}
                      className="mt-1 w-full min-h-[40px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-xs"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      Value (gp)
                    </span>
                    <input
                      type="number"
                      min={0}
                      value={itemCostGp}
                      onChange={(e) => setItemCostGp(Number(e.target.value) || 0)}
                      className="mt-1 w-full min-h-[40px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-xs"
                    />
                  </label>

                  {itemCategory === 'weapon' && (
                    <>
                      <label className="block">
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                          Damage Dice
                        </span>
                        <input
                          type="text"
                          value={weaponDice}
                          onChange={(e) => setWeaponDice(e.target.value)}
                          placeholder="1d8"
                          className="mt-1 w-full min-h-[40px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-xs"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                          Magic Bonus (+)
                        </span>
                        <input
                          type="number"
                          min={0}
                          max={5}
                          value={weaponMagicBonus}
                          onChange={(e) =>
                            setWeaponMagicBonus(Number(e.target.value) || 0)
                          }
                          className="mt-1 w-full min-h-[40px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-xs"
                        />
                      </label>
                    </>
                  )}
                </div>

                {itemCategory === 'weapon' && (
                  <label className="block">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      Damage Type
                    </span>
                    <input
                      type="text"
                      value={weaponDmgType}
                      onChange={(e) => setWeaponDmgType(e.target.value)}
                      placeholder="slashing, radiant, piercing..."
                      className="mt-1 w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                    />
                  </label>
                )}

                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Properties &amp; Description
                  </span>
                  <textarea
                    rows={2}
                    value={itemSummary}
                    onChange={(e) => setItemSummary(e.target.value)}
                    placeholder="Item effects, charges, attunement rules, or lore..."
                    className="mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                  />
                </label>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold"
                  >
                    <PackagePlus className="w-4 h-4" />
                    Add Item to Character
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
