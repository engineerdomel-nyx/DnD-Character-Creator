import React, { useMemo, useState } from 'react';
import {
  Backpack,
  Check,
  Coins,
  Edit3,
  Minus,
  Plus,
  RotateCcw,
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
import {
  addCatalogItemToInventory,
  addCustomItemToInventory,
  adjustInventoryQuantity,
  computeTotalWeightLb,
  removeInventoryItem,
  toggleEquipInventoryItem,
  updateInventoryItem,
} from '../engine/inventoryManager';
import {
  computeArmorAcAddition,
  getRulebookArmorDetails,
  getRulebookWeaponDetails,
  groupArmorItemsByBookCategory,
  groupWeaponItemsByBookCategory,
} from '../engine/equipmentTableHelpers';
import { EquipmentCatalogPicker } from './EquipmentCatalogPicker';
import type {
  AbilityKey,
  CharacterInventoryItem,
  GameSystem,
} from '../types/ttrpg';

interface EquipmentManagerPanelProps {
  system: GameSystem;
  items: CharacterInventoryItem[];
  goldPieces: number;
  currentAc?: number;
  contextLabel?: string;
  onChangeInventory: (
    nextItems: CharacterInventoryItem[],
    nextGoldPieces?: number
  ) => void;
  onResetToClassPackage?: () => void;
  initialOpenAddDrawer?: boolean;
}

const CATEGORY_TABS: {
  id: 'all' | 'equipped' | 'weapon' | 'armor-shield' | 'gear';
  label: string;
}[] = [
  { id: 'all', label: 'All' },
  { id: 'equipped', label: 'Equipped' },
  { id: 'weapon', label: 'Weapons' },
  { id: 'armor-shield', label: 'Armor & Shields' },
  { id: 'gear', label: 'Gear' },
];

const DAMAGE_TYPES = [
  'slashing',
  'piercing',
  'bludgeoning',
  'fire',
  'cold',
  'lightning',
  'radiant',
  'necrotic',
  'force',
  'acid',
  'poison',
  'psychic',
  'thunder',
];

const WEAPON_MASTERIES = [
  '',
  'Cleave',
  'Graze',
  'Nick',
  'Push',
  'Sap',
  'Slow',
  'Topple',
  'Vex',
];

interface ItemFormState {
  name: string;
  category: CharacterInventoryItem['category'];
  costGp: number;
  quantity: number;
  weightLb: number;
  equipped: boolean;
  summary: string;
  // Armor
  baseAc: number;
  maxDexMode: 'none' | '0' | '2' | '3' | '4' | '5';
  itemBonus: number;
  armorCategory: 'unarmored' | 'light' | 'medium' | 'heavy';
  // Shield
  shieldBonus: number;
  // Weapon
  weaponAbility: AbilityKey;
  damageDice: string;
  damageType: string;
  magicBonus: number;
  isFinesse: boolean;
  isAgile: boolean;
  isRanged: boolean;
  mastery: string;
}

function createFormFromItem(item?: CharacterInventoryItem): ItemFormState {
  if (!item) {
    return {
      name: '',
      category: 'gear',
      costGp: 10,
      quantity: 1,
      weightLb: 1,
      equipped: false,
      summary: '',
      baseAc: 12,
      maxDexMode: 'none',
      itemBonus: 2,
      armorCategory: 'light',
      shieldBonus: 2,
      weaponAbility: 'str',
      damageDice: '1d8',
      damageType: 'slashing',
      magicBonus: 0,
      isFinesse: false,
      isAgile: false,
      isRanged: false,
      mastery: '',
    };
  }
  const maxDex = item.armorStats?.maxDex;
  const maxDexMode: ItemFormState['maxDexMode'] =
    maxDex === null || maxDex === undefined
      ? 'none'
      : maxDex <= 0
        ? '0'
        : maxDex === 2
          ? '2'
          : maxDex === 3
            ? '3'
            : maxDex === 4
              ? '4'
              : '5';

  return {
    name: item.name,
    category: item.category,
    costGp: item.costGp,
    quantity: item.quantity,
    weightLb: item.weightLb ?? 0,
    equipped: Boolean(item.equipped),
    summary: item.summary ?? '',
    baseAc: item.armorStats?.baseAc ?? 12,
    maxDexMode,
    itemBonus: item.armorStats?.itemBonus ?? 2,
    armorCategory: item.armorStats?.armorCategory ?? 'light',
    shieldBonus: item.shieldBonus ?? 2,
    weaponAbility: item.weaponStats?.ability ?? 'str',
    damageDice: item.weaponStats?.damageDice ?? '1d8',
    damageType: item.weaponStats?.damageType ?? 'slashing',
    magicBonus: item.weaponStats?.magicBonus ?? 0,
    isFinesse: Boolean(item.weaponStats?.isFinesse),
    isAgile: Boolean(item.weaponStats?.isAgile),
    isRanged: Boolean(item.weaponStats?.isRanged),
    mastery: item.weaponStats?.mastery ?? '',
  };
}

function formToItemPatch(form: ItemFormState) {
  const maxDex = form.maxDexMode === 'none' ? null : Number(form.maxDexMode);
  const defaultSummary =
    form.category === 'armor'
      ? `AC ${form.baseAc}${maxDex === 0 ? '' : maxDex !== null ? ` + DEX (max +${maxDex})` : ' + DEX'} (${form.armorCategory})`
      : form.category === 'shield'
        ? `+${form.shieldBonus} AC Shield`
        : form.category === 'weapon'
          ? `${form.damageDice}${form.magicBonus ? `+${form.magicBonus}` : ''} ${form.damageType}${form.mastery ? ` · ${form.mastery}` : ''}`
          : 'Adventuring item';

  return {
    name: form.name.trim(),
    category: form.category,
    costGp: Math.max(0, Number(form.costGp) || 0),
    quantity: Math.max(1, Math.floor(Number(form.quantity) || 1)),
    weightLb: Math.max(0, Number(form.weightLb) || 0),
    equipped: form.equipped,
    summary: form.summary.trim() || defaultSummary,
    armorStats:
      form.category === 'armor'
        ? {
            baseAc: Math.max(10, Math.min(24, Number(form.baseAc) || 11)),
            maxDex,
            itemBonus: Math.max(0, Math.min(10, Number(form.itemBonus) || 1)),
            armorCategory: form.armorCategory,
          }
        : undefined,
    shieldBonus:
      form.category === 'shield'
        ? Math.max(1, Math.min(6, Number(form.shieldBonus) || 2))
        : undefined,
    weaponStats:
      form.category === 'weapon'
        ? {
            ability: form.weaponAbility,
            damageDice: form.damageDice.trim() || '1d6',
            damageType: form.damageType.trim() || 'slashing',
            magicBonus: Number(form.magicBonus) || 0,
            isFinesse: form.isFinesse,
            isAgile: form.isAgile,
            isRanged: form.isRanged,
            mastery: form.mastery || undefined,
          }
        : undefined,
  };
}

export const EquipmentManagerPanel: React.FC<EquipmentManagerPanelProps> = ({
  system,
  items,
  goldPieces,
  currentAc,
  contextLabel,
  onChangeInventory,
  onResetToClassPackage,
  initialOpenAddDrawer = false,
}) => {
  const [filterTab, setFilterTab] = useState<
    'all' | 'equipped' | 'weapon' | 'armor-shield' | 'gear'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Dropdown Catalog Picker Drawer (Class Selection Style)
  const [showAddDrawer, setShowAddDrawer] = useState(initialOpenAddDrawer);
  const [catalogSearch, setCatalogSearch] = useState('');
  const [catalogCategory, setCatalogCategory] = useState<
    'all' | 'armor-shield' | 'weapon' | 'gear'
  >('all');
  const [selectedCatalogId, setSelectedCatalogId] = useState(
    EQUIPMENT_CATALOG[0]?.id ?? ''
  );
  const [deductGoldOnAdd, setDeductGoldOnAdd] = useState(false);

  // Edit Existing Item or Create Custom Item Modal/Panel
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [itemForm, setItemForm] = useState<ItemFormState>(() =>
    createFormFromItem()
  );

  const totalWeight = useMemo(() => computeTotalWeightLb(items), [items]);
  const equippedCount = useMemo(
    () => items.filter((i) => i.equipped).length,
    [items]
  );
  const armorAcAddition = useMemo(
    () => computeArmorAcAddition(items, system),
    [items, system]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (filterTab === 'equipped' && !item.equipped) return false;
      if (filterTab === 'weapon' && item.category !== 'weapon') return false;
      if (
        filterTab === 'armor-shield' &&
        item.category !== 'armor' &&
        item.category !== 'shield'
      ) {
        return false;
      }
      if (filterTab === 'gear' && item.category !== 'gear') return false;
      if (!q) return true;
      return `${item.name} ${item.category} ${item.summary}`
        .toLowerCase()
        .includes(q);
    });
  }, [items, filterTab, searchQuery]);

  const catalogPoolForCategory = useMemo(() => {
    if (catalogCategory === 'all') return EQUIPMENT_CATALOG;
    if (catalogCategory === 'armor-shield') {
      return EQUIPMENT_CATALOG.filter(
        (c) => c.category === 'armor' || c.category === 'shield'
      );
    }
    return EQUIPMENT_CATALOG.filter((c) => c.category === catalogCategory);
  }, [catalogCategory]);

  const activeSelectedCatalogItem = useMemo(() => {
    const q = catalogSearch.trim().toLowerCase();
    const visible = q
      ? catalogPoolForCategory.filter((c) =>
          `${c.name} ${c.category} ${c.summary}`.toLowerCase().includes(q)
        )
      : catalogPoolForCategory;
    return visible.find((c) => c.id === selectedCatalogId) ?? visible[0] ?? null;
  }, [catalogPoolForCategory, catalogSearch, selectedCatalogId]);

  function handleAddFromCatalog(catItem: EquipmentCatalogItem) {
    if (deductGoldOnAdd && goldPieces < catItem.costGp) return;
    const nextItems = addCatalogItemToInventory(items, catItem, {
      source: 'catalog',
    });
    const nextGold = deductGoldOnAdd
      ? Math.max(0, goldPieces - catItem.costGp)
      : goldPieces;
    onChangeInventory(nextItems, nextGold);
  }

  function openEditItem(item: CharacterInventoryItem) {
    setShowCustomForm(false);
    setEditingItemId(item.id);
    setItemForm(createFormFromItem(item));
  }

  function openCustomItemForm() {
    setEditingItemId(null);
    setShowCustomForm(true);
    setItemForm(createFormFromItem());
  }

  function handleSaveItemForm(e: React.FormEvent) {
    e.preventDefault();
    if (!itemForm.name.trim()) return;
    const patch = formToItemPatch(itemForm);
    if (editingItemId) {
      const next = updateInventoryItem(items, editingItemId, patch);
      onChangeInventory(next);
      setEditingItemId(null);
    } else {
      const next = addCustomItemToInventory(items, patch);
      onChangeInventory(next);
      setShowCustomForm(false);
    }
  }

  function adjustGold(delta: number) {
    onChangeInventory(items, Math.max(0, goldPieces + delta));
  }

  function renderCategoryIcon(cat: CharacterInventoryItem['category']) {
    if (cat === 'weapon') return <Swords className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />;
    if (cat === 'armor' || cat === 'shield')
      return <Shield className="w-4 h-4 text-[#D99A32] shrink-0" />;
    return <Backpack className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />;
  }

  return (
    <div className="space-y-4">
      {/* Top D&D Beyond Equipment Header: Currency, Weight, AC & Primary Action Buttons */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1A1820] p-3.5 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {/* Gold Editor */}
          <div className="flex items-center gap-2">
            <Coins className="w-4 h-4 text-amber-600 shrink-0" />
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Gold:
            </span>
            <input
              type="number"
              min={0}
              aria-label="Gold Pieces"
              value={goldPieces}
              onChange={(e) =>
                onChangeInventory(
                  items,
                  Math.max(0, Math.round(Number(e.target.value) || 0))
                )
              }
              className="w-20 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono-tabular text-sm font-semibold text-amber-700 dark:text-amber-400"
            />
            <span className="text-xs text-slate-500">gp</span>
            <div className="hidden sm:flex items-center gap-1">
              <button
                type="button"
                aria-label="Subtract 10 gold"
                onClick={() => adjustGold(-10)}
                className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                -10
              </button>
              <button
                type="button"
                aria-label="Add 10 gold"
                onClick={() => adjustGold(10)}
                className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                +10
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
            <span>
              <strong className="font-mono-tabular text-slate-900 dark:text-slate-100">
                {items.length}
              </strong>{' '}
              items ({equippedCount} equipped)
            </span>
            <span>
              Weight:{' '}
              <strong className="font-mono-tabular text-slate-900 dark:text-slate-100">
                {totalWeight} lb.
              </strong>
            </span>
            <span>
              Armor:{' '}
              <strong
                data-testid="sheet-armor-ac-addition"
                className="font-mono-tabular text-[#16A34A] dark:text-[#4ADE80]"
              >
                {armorAcAddition.displayBadge}
              </strong>
            </span>
            {typeof currentAc === 'number' && (
              <span>
                Total AC:{' '}
                <strong className="font-mono-tabular text-slate-900 dark:text-slate-100">
                  {currentAc}
                </strong>
              </span>
            )}
          </div>
        </div>

        {/* D&D Beyond Primary Add Buttons */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onResetToClassPackage && (
            <button
              type="button"
              onClick={onResetToClassPackage}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Class Kit
            </button>
          )}
          <button
            type="button"
            onClick={openCustomItemForm}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
            Custom Item
          </button>
          <button
            type="button"
            onClick={() => setShowAddDrawer((v) => !v)}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold uppercase tracking-wide whitespace-nowrap transition-colors"
          >
            <Plus className="w-4 h-4" />
            {showAddDrawer ? 'Close Catalog' : 'Add Items'}
          </button>
        </div>
      </div>

      {contextLabel && (
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {contextLabel}
        </p>
      )}

      {/* Official Equipment Catalog Picker (Class-Selection Dropdown + Preview + Bottom-Right Add) */}
      {showAddDrawer && (
        <div
          data-testid="sheet-add-equipment-drawer"
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-[#1A1820] p-4 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#D99A32]" />
                Add Equipment from Rulebook Catalog ({EQUIPMENT_CATALOG.length} Official Items)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Select an item from the dropdown to inspect its full stats before adding it to your sheet.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={deductGoldOnAdd}
                  onChange={(e) => setDeductGoldOnAdd(e.target.checked)}
                  className="rounded border-slate-300 text-[#D99A32]"
                />
                Deduct Gold on Add
              </label>
              <button
                type="button"
                aria-label="Close Add Items Catalog"
                onClick={() => setShowAddDrawer(false)}
                className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'All Equipment' },
                { id: 'armor-shield', label: 'Armor & Shields' },
                { id: 'weapon', label: 'Weapons' },
                { id: 'gear', label: 'Backpack & Gear' },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCatalogCategory(cat.id);
                  const nextPool =
                    cat.id === 'all'
                      ? EQUIPMENT_CATALOG
                      : cat.id === 'armor-shield'
                        ? EQUIPMENT_CATALOG.filter(
                            (c) => c.category === 'armor' || c.category === 'shield'
                          )
                        : EQUIPMENT_CATALOG.filter((c) => c.category === cat.id);
                  setSelectedCatalogId(nextPool[0]?.id ?? '');
                }}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  catalogCategory === cat.id
                    ? 'bg-[#1A1820] text-[#111014] border-[#1A1820] dark:bg-[#D99A32] dark:border-[#D99A32]'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <EquipmentCatalogPicker
            system={system}
            catalogItems={catalogPoolForCategory}
            selectedId={selectedCatalogId}
            onSelectId={setSelectedCatalogId}
            searchQuery={catalogSearch}
            onChangeSearch={setCatalogSearch}
            pickerLabel={
              catalogCategory === 'armor-shield'
                ? 'Choose Armor or Shield'
                : catalogCategory === 'weapon'
                  ? 'Choose Weapon'
                  : catalogCategory === 'gear'
                    ? 'Choose Adventuring Gear'
                    : 'Choose Equipment Item'
            }
            searchPlaceholder="Filter Plate Armor, Longbow, Healing Potion..."
            addButtonLabel={
              catalogCategory === 'armor-shield'
                ? 'Add to Armor'
                : catalogCategory === 'weapon'
                  ? 'Add to Weapons'
                  : catalogCategory === 'gear'
                    ? 'Add to Backpack'
                    : 'Add to Inventory'
            }
            onAddItem={handleAddFromCatalog}
            disabledAdd={Boolean(
              deductGoldOnAdd &&
                activeSelectedCatalogItem &&
                goldPieces < activeSelectedCatalogItem.costGp
            )}
            disabledReason={
              activeSelectedCatalogItem
                ? `Requires ${activeSelectedCatalogItem.costGp.toLocaleString()} gp (you have ${goldPieces.toLocaleString()} gp).`
                : undefined
            }
            mode={catalogCategory}
            selectTestId="sheet-catalog-select"
            previewTestId="sheet-catalog-preview"
            addButtonTestId="sheet-catalog-add-btn"
          />
        </div>
      )}

      {/* Inline Item Editor / Custom Item Creator Form */}
      {(editingItemId || showCustomForm) && (
        <form
          onSubmit={handleSaveItemForm}
          className="rounded-xl border-2 border-rose-600/70 dark:border-rose-500/70 bg-white dark:bg-slate-900 p-4 space-y-3"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              {editingItemId ? 'Edit Equipment Item' : 'Create Custom Item'}
            </h3>
            <button
              type="button"
              onClick={() => {
                setEditingItemId(null);
                setShowCustomForm(false);
              }}
              className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="block sm:col-span-2">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Item Name
              </span>
              <input
                type="text"
                required
                aria-label="Item Name"
                value={itemForm.name}
                onChange={(e) =>
                  setItemForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="e.g. Flame Tongue Longsword, Mithral Shirt"
                className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Category
              </span>
              <select
                aria-label="Item Category"
                value={itemForm.category}
                onChange={(e) =>
                  setItemForm((f) => ({
                    ...f,
                    category: e.target.value as CharacterInventoryItem['category'],
                  }))
                }
                className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              >
                <option value="weapon">Weapon</option>
                <option value="armor">Armor</option>
                <option value="shield">Shield</option>
                <option value="gear">Adventuring Gear / Magic Item</option>
              </select>
            </label>

            <div className="grid grid-cols-3 gap-2">
              <label className="block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Qty
                </span>
                <input
                  type="number"
                  min={1}
                  aria-label="Item Quantity"
                  value={itemForm.quantity}
                  onChange={(e) =>
                    setItemForm((f) => ({
                      ...f,
                      quantity: Math.max(1, Number(e.target.value) || 1),
                    }))
                  }
                  className="mt-1 w-full px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Cost (gp)
                </span>
                <input
                  type="number"
                  min={0}
                  aria-label="Item Cost GP"
                  value={itemForm.costGp}
                  onChange={(e) =>
                    setItemForm((f) => ({
                      ...f,
                      costGp: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="mt-1 w-full px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Wt (lb)
                </span>
                <input
                  type="number"
                  min={0}
                  step="0.5"
                  aria-label="Item Weight"
                  value={itemForm.weightLb}
                  onChange={(e) =>
                    setItemForm((f) => ({
                      ...f,
                      weightLb: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="mt-1 w-full px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                />
              </label>
            </div>
          </div>

          {/* Category-Specific Combat Stats */}
          {itemForm.category === 'weapon' && (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Damage Dice
                </span>
                <input
                  type="text"
                  aria-label="Weapon Damage Dice"
                  value={itemForm.damageDice}
                  onChange={(e) =>
                    setItemForm((f) => ({ ...f, damageDice: e.target.value }))
                  }
                  placeholder="1d8"
                  className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Damage Type
                </span>
                <select
                  aria-label="Weapon Damage Type"
                  value={itemForm.damageType}
                  onChange={(e) =>
                    setItemForm((f) => ({ ...f, damageType: e.target.value }))
                  }
                  className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                >
                  {DAMAGE_TYPES.map((dt) => (
                    <option key={dt} value={dt}>
                      {dt}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Attack Ability
                </span>
                <select
                  aria-label="Weapon Attack Ability"
                  value={itemForm.weaponAbility}
                  onChange={(e) =>
                    setItemForm((f) => ({
                      ...f,
                      weaponAbility: e.target.value as AbilityKey,
                    }))
                  }
                  className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm uppercase"
                >
                  {(['str', 'dex', 'con', 'int', 'wis', 'cha'] as AbilityKey[]).map(
                    (ab) => (
                      <option key={ab} value={ab}>
                        {ab.toUpperCase()}
                      </option>
                    )
                  )}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Magic Bonus
                </span>
                <input
                  type="number"
                  min={0}
                  max={5}
                  aria-label="Weapon Magic Bonus"
                  value={itemForm.magicBonus}
                  onChange={(e) =>
                    setItemForm((f) => ({
                      ...f,
                      magicBonus: Math.max(0, Math.min(5, Number(e.target.value) || 0)),
                    }))
                  }
                  className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                />
              </label>
              {system === '5e-2024' && (
                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Mastery (2024)
                  </span>
                  <select
                    aria-label="Weapon Mastery"
                    value={itemForm.mastery}
                    onChange={(e) =>
                      setItemForm((f) => ({ ...f, mastery: e.target.value }))
                    }
                    className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                  >
                    {WEAPON_MASTERIES.map((m) => (
                      <option key={m || 'none'} value={m}>
                        {m || 'None'}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <div className="col-span-2 sm:col-span-5 flex flex-wrap items-center gap-4 text-xs">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={itemForm.isFinesse}
                    onChange={(e) =>
                      setItemForm((f) => ({ ...f, isFinesse: e.target.checked }))
                    }
                  />
                  Finesse
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={itemForm.isRanged}
                    onChange={(e) =>
                      setItemForm((f) => ({ ...f, isRanged: e.target.checked }))
                    }
                  />
                  Ranged
                </label>
                {system === 'pf2e' && (
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={itemForm.isAgile}
                      onChange={(e) =>
                        setItemForm((f) => ({ ...f, isAgile: e.target.checked }))
                      }
                    />
                    Agile (PF2e -4/-8 MAP)
                  </label>
                )}
              </div>
            </div>
          )}

          {itemForm.category === 'armor' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Base AC
                </span>
                <input
                  type="number"
                  min={10}
                  max={24}
                  aria-label="Armor Base AC"
                  value={itemForm.baseAc}
                  onChange={(e) =>
                    setItemForm((f) => ({
                      ...f,
                      baseAc: Math.max(10, Math.min(24, Number(e.target.value) || 11)),
                    }))
                  }
                  className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Max DEX Bonus
                </span>
                <select
                  aria-label="Armor Max Dex"
                  value={itemForm.maxDexMode}
                  onChange={(e) =>
                    setItemForm((f) => ({
                      ...f,
                      maxDexMode: e.target.value as ItemFormState['maxDexMode'],
                    }))
                  }
                  className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                >
                  <option value="none">Unlimited (Light)</option>
                  <option value="2">Max +2 (Medium)</option>
                  <option value="0">+0 (Heavy)</option>
                  <option value="3">Max +3</option>
                  <option value="4">Max +4</option>
                  <option value="5">Max +5</option>
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Armor Category
                </span>
                <select
                  aria-label="Armor Category"
                  value={itemForm.armorCategory}
                  onChange={(e) =>
                    setItemForm((f) => ({
                      ...f,
                      armorCategory: e.target
                        .value as ItemFormState['armorCategory'],
                    }))
                  }
                  className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm capitalize"
                >
                  <option value="light">Light</option>
                  <option value="medium">Medium</option>
                  <option value="heavy">Heavy</option>
                  <option value="unarmored">Unarmored</option>
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  PF2e Item Bonus
                </span>
                <input
                  type="number"
                  min={0}
                  max={10}
                  value={itemForm.itemBonus}
                  onChange={(e) =>
                    setItemForm((f) => ({
                      ...f,
                      itemBonus: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                />
              </label>
            </div>
          )}

          {itemForm.category === 'shield' && (
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 max-w-xs">
              <label className="block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Shield AC Bonus
                </span>
                <input
                  type="number"
                  min={1}
                  max={6}
                  aria-label="Shield AC Bonus"
                  value={itemForm.shieldBonus}
                  onChange={(e) =>
                    setItemForm((f) => ({
                      ...f,
                      shieldBonus: Math.max(1, Math.min(6, Number(e.target.value) || 2)),
                    }))
                  }
                  className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                />
              </label>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="block flex-1">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Properties / Notes
              </span>
              <input
                type="text"
                aria-label="Item Summary"
                value={itemForm.summary}
                onChange={(e) =>
                  setItemForm((f) => ({ ...f, summary: e.target.value }))
                }
                placeholder="Properties, charges, or custom description..."
                className="mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              />
            </label>

            <div className="flex items-center gap-3 shrink-0">
              <label className="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={itemForm.equipped}
                  onChange={(e) =>
                    setItemForm((f) => ({ ...f, equipped: e.target.checked }))
                  }
                  className="rounded border-slate-300 text-[#D99A32]"
                />
                Equipped
              </label>
              <button
                type="submit"
                className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold whitespace-nowrap"
              >
                <Check className="w-4 h-4" />
                {editingItemId ? 'Save Item' : 'Add Custom Item'}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Filter & Search Bar for Current Inventory */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterTab(tab.id)}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                filterTab === tab.id
                  ? 'bg-slate-900 text-white dark:bg-rose-700'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-60">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            aria-label="Filter Owned Equipment"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter your inventory..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
          />
        </div>
      </div>

      {/* Equipment Display: Physical Rulebook Grouped Tables for Armor/Weapons + Clean Rows for Gear */}
      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-center space-y-2">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No items in this view.
          </p>
          <button
            type="button"
            onClick={() => setShowAddDrawer(true)}
            className="text-xs font-semibold text-[#D99A32] hover:underline cursor-pointer"
          >
            + Open Equipment Catalog to Add Items
          </button>
        </div>
      ) : filterTab === 'armor-shield' ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-5">
          {groupArmorItemsByBookCategory(filteredItems).map((group) => (
            <div key={group.id} className="space-y-2">
              <div className="flex items-baseline justify-between border-b-2 border-slate-900/80 dark:border-slate-300/70 pb-1">
                <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  {group.label}
                </h4>
                <span className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                  {group.items.length} {group.items.length === 1 ? 'item' : 'items'}
                </span>
              </div>
              <div className="overflow-x-auto" data-carousel-ignore-swipe="true">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      <th className="py-2 pr-3">Armor</th>
                      <th className="py-2 px-2 text-right">Cost</th>
                      <th className="py-2 px-2">Armor Class (AC)</th>
                      <th className="py-2 px-2">
                        {system === 'pf1e' || system === 'pf2e' ? 'Max DEX' : 'Strength'}
                      </th>
                      <th className="py-2 px-2">
                        {system === 'pf1e' || system === 'pf2e' ? 'Check Penalty' : 'Stealth'}
                      </th>
                      <th className="py-2 px-2 text-right">Weight</th>
                      <th className="py-2 pl-2 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {group.items.map((item) => {
                      const details = getRulebookArmorDetails(item, system);
                      return (
                        <tr
                          key={item.id}
                          className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                        >
                          <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100">
                            {item.name}
                          </td>
                          <td className="py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap">
                            {details.costText}
                          </td>
                          <td className="py-2.5 px-2 font-mono-tabular font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                            {details.acDisplay}
                          </td>
                          <td className="py-2.5 px-2 font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap">
                            {system === 'pf1e' || system === 'pf2e'
                              ? details.maxDexText
                              : details.strengthReq}
                          </td>
                          <td className="py-2.5 px-2 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                            {details.stealthText}
                          </td>
                          <td className="py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap">
                            {details.weightText}
                          </td>
                          <td className="py-2.5 pl-2 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                aria-label={item.equipped ? `Unequip ${item.name}` : `Equip ${item.name}`}
                                onClick={() =>
                                  onChangeInventory(toggleEquipInventoryItem(items, item.id))
                                }
                                className={`min-w-[64px] h-7 px-2 rounded border text-[11px] font-semibold uppercase tracking-wide cursor-pointer ${
                                  item.equipped
                                    ? 'bg-[#63A636] text-white border-[#63A636]'
                                    : 'bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700 hover:border-[#D99A32]'
                                }`}
                              >
                                {item.equipped ? 'Active' : 'Stowed'}
                              </button>
                              <button
                                type="button"
                                aria-label={`Edit ${item.name}`}
                                onClick={() => openEditItem(item)}
                                className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-[#D99A32] cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                aria-label={`Remove ${item.name}`}
                                onClick={() =>
                                  onChangeInventory(removeInventoryItem(items, item.id))
                                }
                                className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      ) : filterTab === 'weapon' ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-5">
          {groupWeaponItemsByBookCategory(filteredItems).map((group) => (
            <div key={group.id} className="space-y-2">
              <div className="flex items-baseline justify-between border-b-2 border-slate-900/80 dark:border-slate-300/70 pb-1">
                <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  {group.label}
                </h4>
                <span className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                  {group.items.length} {group.items.length === 1 ? 'weapon' : 'weapons'}
                </span>
              </div>
              <div className="overflow-x-auto" data-carousel-ignore-swipe="true">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      <th className="py-2 pr-3">Name</th>
                      <th className="py-2 px-2 text-right">Cost</th>
                      <th className="py-2 px-2">Damage</th>
                      <th className="py-2 px-2 text-right">Weight</th>
                      <th className="py-2 px-2">Properties</th>
                      <th className="py-2 px-2">
                        {system === '5e-2024'
                          ? 'Mastery'
                          : system === 'pf1e'
                            ? 'Critical'
                            : system === 'pf2e'
                              ? 'Traits'
                              : 'Ability'}
                      </th>
                      <th className="py-2 pl-2 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {group.items.map((item) => {
                      const details = getRulebookWeaponDetails(item, system);
                      return (
                        <tr
                          key={item.id}
                          className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                        >
                          <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                            {item.name}
                          </td>
                          <td className="py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap">
                            {details.costText}
                          </td>
                          <td className="py-2.5 px-2 font-mono-tabular font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                            {details.damageText}
                          </td>
                          <td className="py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap">
                            {details.weightText}
                          </td>
                          <td className="py-2.5 px-2 text-slate-700 dark:text-slate-300">
                            {details.propertiesText}
                          </td>
                          <td className="py-2.5 px-2 font-mono-tabular font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                            {details.masteryOrCritText}
                          </td>
                          <td className="py-2.5 pl-2 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                aria-label={item.equipped ? `Unequip ${item.name}` : `Equip ${item.name}`}
                                onClick={() =>
                                  onChangeInventory(toggleEquipInventoryItem(items, item.id))
                                }
                                className={`min-w-[64px] h-7 px-2 rounded border text-[11px] font-semibold uppercase tracking-wide cursor-pointer ${
                                  item.equipped
                                    ? 'bg-[#63A636] text-white border-[#63A636]'
                                    : 'bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700 hover:border-[#D99A32]'
                                }`}
                              >
                                {item.equipped ? 'Active' : 'Stowed'}
                              </button>
                              <button
                                type="button"
                                aria-label={`Edit ${item.name}`}
                                onClick={() => openEditItem(item)}
                                className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-[#D99A32] cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                aria-label={`Remove ${item.name}`}
                                onClick={() =>
                                  onChangeInventory(removeInventoryItem(items, item.id))
                                }
                                className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="px-3.5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
            >
              <div className="flex items-start gap-3 min-w-0">
                <button
                  type="button"
                  aria-label={
                    item.equipped
                      ? `Unequip ${item.name}`
                      : `Equip ${item.name}`
                  }
                  onClick={() =>
                    onChangeInventory(toggleEquipInventoryItem(items, item.id))
                  }
                  className={`mt-0.5 min-w-[68px] h-7 px-2 rounded border text-[11px] font-semibold uppercase tracking-wide transition-colors shrink-0 cursor-pointer ${
                    item.equipped
                      ? 'bg-[#63A636] text-white border-[#63A636]'
                      : 'bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700 hover:border-[#D99A32]'
                  }`}
                >
                  {item.equipped ? 'Active' : 'Stowed'}
                </button>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    {renderCategoryIcon(item.category)}
                    <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                      {item.name}
                    </span>
                    <span className="text-[11px] uppercase tracking-wide text-slate-400">
                      {item.category}
                    </span>
                    {item.costGp > 0 && (
                      <span className="font-mono-tabular text-[11px] text-amber-700 dark:text-amber-400">
                        {item.costGp.toLocaleString()} gp
                      </span>
                    )}
                    {typeof item.weightLb === 'number' && item.weightLb > 0 && (
                      <span className="font-mono-tabular text-[11px] text-slate-400">
                        {Math.round(item.weightLb * item.quantity * 10) / 10} lb.
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.summary}
                  </p>
                </div>
              </div>

              {/* Quantity Controls + Edit + Delete */}
              <div className="flex items-center justify-end gap-1.5 shrink-0">
                <div className="inline-flex items-center rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() =>
                      onChangeInventory(
                        adjustInventoryQuantity(items, item.id, -1)
                      )
                    }
                    className="w-7 h-7 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="min-w-[26px] text-center font-mono-tabular text-xs font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() =>
                      onChangeInventory(
                        adjustInventoryQuantity(items, item.id, 1)
                      )
                    }
                    className="w-7 h-7 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                <button
                  type="button"
                  aria-label={`Edit ${item.name}`}
                  onClick={() => openEditItem(item)}
                  className="min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#D99A32] hover:text-[#D99A32] cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit
                </button>

                <button
                  type="button"
                  aria-label={`Remove ${item.name}`}
                  onClick={() =>
                    onChangeInventory(removeInventoryItem(items, item.id))
                  }
                  className="min-h-[32px] p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 hover:border-rose-300 dark:hover:border-rose-700 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
