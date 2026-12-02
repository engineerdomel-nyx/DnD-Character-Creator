import React, { useMemo, useState } from 'react';
import {
  Backpack,
  Check,
  Coins,
  Package,
  Plus,
  RotateCcw,
  Shield,
  Swords,
  Trash2,
  X,
} from 'lucide-react';
import {
  EQUIPMENT_CATALOG,
  type ClassOption,
  type EquipmentCatalogItem,
} from '../../data/characterBuilderData';
import type {
  AbilityKey,
  CharacterInventoryItem,
  GameSystem,
} from '../../types/ttrpg';
import {
  catalogItemToInventoryItem,
  computeTotalWeightLb,
} from '../../engine/inventoryManager';
import {
  computeArmorAcAddition,
  getRulebookArmorDetails,
  getRulebookWeaponDetails,
  groupArmorItemsByBookCategory,
  groupWeaponItemsByBookCategory,
} from '../../engine/equipmentTableHelpers';
import { EquipmentCatalogPicker } from '../EquipmentCatalogPicker';

type InventoryItemCategory = CharacterInventoryItem['category'];

interface BuilderEquipmentBlocksProps {
  system: GameSystem;
  selectedClass: ClassOption;
  equipmentMode: 'package' | 'gold';
  startingGoldBudget: number;
  goldPieces: number;
  currentAc?: number;
  inventory: CharacterInventoryItem[];
  onChangeMode: (mode: 'package' | 'gold') => void;
  onRollGold: () => void;
  onChangeGold: (gp: number) => void;
  onResetPackage: () => void;
  onChangeInventory: (next: CharacterInventoryItem[], nextGold?: number) => void;
}

type EquipmentBlockId = 'armor' | 'weapon' | 'backpack';

interface EquipmentBlockConfig {
  id: EquipmentBlockId;
  title: string;
  addHeaderLabel: string;
  addConfirmLabel: string;
  pickerLabel: string;
  emptyText: string;
  categories: InventoryItemCategory[];
  pickerMode: 'armor-shield' | 'weapon' | 'gear';
  icon: React.ReactNode;
}

const BLOCK_CONFIGS: EquipmentBlockConfig[] = [
  {
    id: 'armor',
    title: 'Armor & Shields',
    addHeaderLabel: 'Add Armor / Shield',
    addConfirmLabel: 'Add to Armor',
    pickerLabel: 'Choose Armor or Shield',
    emptyText:
      'No armor or shields equipped or carried. Click "+ Add Armor / Shield" to select Light, Medium, Heavy Armor, or a Shield.',
    categories: ['armor', 'shield'],
    pickerMode: 'armor-shield',
    icon: <Shield className="w-4 h-4 text-[#D99A32]" />,
  },
  {
    id: 'weapon',
    title: 'Weapons',
    addHeaderLabel: 'Add Weapon',
    addConfirmLabel: 'Add to Weapons',
    pickerLabel: 'Choose Weapon',
    emptyText:
      'No weapons added. Click "+ Add Weapon" to equip Simple or Martial Melee and Ranged weapons.',
    categories: ['weapon'],
    pickerMode: 'weapon',
    icon: <Swords className="w-4 h-4 text-[#D99A32]" />,
  },
  {
    id: 'backpack',
    title: 'Backpack & Adventuring Gear',
    addHeaderLabel: 'Add Item',
    addConfirmLabel: 'Add to Backpack',
    pickerLabel: 'Choose Adventuring Gear',
    emptyText:
      'Backpack is empty. Click "+ Add Item" to add packs, tools, potions, or custom gear.',
    categories: ['gear'],
    pickerMode: 'gear',
    icon: <Backpack className="w-4 h-4 text-[#D99A32]" />,
  },
];

export const BuilderEquipmentBlocks: React.FC<BuilderEquipmentBlocksProps> = ({
  system,
  selectedClass,
  equipmentMode,
  startingGoldBudget,
  goldPieces,
  currentAc,
  inventory,
  onChangeMode,
  onRollGold,
  onChangeGold,
  onResetPackage,
  onChangeInventory,
}) => {
  const [openAddBlock, setOpenAddBlock] = useState<EquipmentBlockId | null>(null);
  const [addMode, setAddMode] = useState<'catalog' | 'custom'>('catalog');
  const [catalogSearch, setCatalogSearch] = useState('');
  const [selectedCatalogId, setSelectedCatalogId] = useState('');

  // Custom item fields
  const [customSubCategory, setCustomSubCategory] = useState<'armor' | 'shield'>('armor');
  const [customArmorWeightClass, setCustomArmorWeightClass] = useState<
    'light' | 'medium' | 'heavy'
  >('medium');
  const [customName, setCustomName] = useState('');
  const [customSummary, setCustomSummary] = useState('');
  const [customQty, setCustomQty] = useState(1);
  const [customWeight, setCustomWeight] = useState(2);
  const [customCost, setCustomCost] = useState(0);
  const [customDamage, setCustomDamage] = useState('1d8');
  const [customDamageType, setCustomDamageType] = useState('slashing');
  const [customAbility, setCustomAbility] = useState<AbilityKey>('str');
  const [customWeaponRanged, setCustomWeaponRanged] = useState(false);
  const [customBaseAc, setCustomBaseAc] = useState(14);
  const [customShieldBonus, setCustomShieldBonus] = useState(2);

  const totalWeight = useMemo(() => computeTotalWeightLb(inventory), [inventory]);
  const armorAcAddition = useMemo(
    () => computeArmorAcAddition(inventory, system),
    [inventory, system]
  );

  const isPathfinder = system === 'pf1e' || system === 'pf2e';

  const openBlockAdder = (block: EquipmentBlockConfig) => {
    if (openAddBlock === block.id) {
      setOpenAddBlock(null);
      return;
    }
    const matching = EQUIPMENT_CATALOG.filter((c) =>
      block.categories.includes(c.category)
    );
    setOpenAddBlock(block.id);
    setAddMode('catalog');
    setCatalogSearch('');
    setSelectedCatalogId(matching[0]?.id ?? '');
    setCustomSubCategory('armor');
    setCustomArmorWeightClass('medium');
    setCustomName('');
    setCustomSummary('');
    setCustomQty(1);
    setCustomWeight(block.id === 'armor' ? 20 : block.id === 'weapon' ? 3 : 1);
    setCustomCost(0);
    setCustomWeaponRanged(false);
  };

  const handleToggleEquip = (itemId: string) => {
    const target = inventory.find((i) => i.id === itemId);
    if (!target) return;
    const nextEquipped = !target.equipped;
    const next = inventory.map((item) => {
      if (item.id === itemId) return { ...item, equipped: nextEquipped };
      if (
        nextEquipped &&
        (target.category === 'armor' || target.category === 'shield') &&
        item.category === target.category
      ) {
        return { ...item, equipped: false };
      }
      return item;
    });
    onChangeInventory(next);
  };

  const handleAdjustQty = (itemId: string, delta: number) => {
    const next = inventory
      .map((item) =>
        item.id === itemId
          ? { ...item, quantity: Math.max(0, item.quantity + delta) }
          : item
      )
      .filter((item) => item.quantity > 0);
    onChangeInventory(next);
  };

  const handleRemove = (itemId: string) => {
    const removed = inventory.find((i) => i.id === itemId);
    const next = inventory.filter((i) => i.id !== itemId);
    const refundGold =
      equipmentMode === 'gold' && removed
        ? goldPieces + removed.costGp * Math.max(1, removed.quantity)
        : undefined;
    onChangeInventory(next, refundGold);
  };

  const handleAddCatalogItem = (catalogItem: EquipmentCatalogItem) => {
    const shouldEquip =
      catalogItem.category === 'weapon' ||
      (catalogItem.category === 'armor' &&
        !inventory.some((i) => i.category === 'armor' && i.equipped)) ||
      (catalogItem.category === 'shield' &&
        !inventory.some((i) => i.category === 'shield' && i.equipped));

    const newItem = catalogItemToInventoryItem(catalogItem, {
      equipped: shouldEquip,
    });
    const nextGold =
      equipmentMode === 'gold'
        ? Math.max(0, goldPieces - catalogItem.costGp)
        : undefined;
    onChangeInventory([...inventory, newItem], nextGold);
  };

  const handleCreateCustom = (block: EquipmentBlockConfig) => {
    const trimmed = customName.trim();
    if (!trimmed) return;
    const category: InventoryItemCategory =
      block.id === 'armor'
        ? customSubCategory
        : block.id === 'weapon'
          ? 'weapon'
          : 'gear';
    const id = `custom-${category}-${Date.now()}`;
    const maxDex =
      customArmorWeightClass === 'heavy'
        ? 0
        : customArmorWeightClass === 'medium'
          ? 2
          : null;

    const item: CharacterInventoryItem = {
      id,
      name: trimmed,
      category,
      costGp: Math.max(0, customCost),
      quantity: Math.max(1, customQty),
      weightLb: Math.max(0, customWeight),
      equipped: category === 'weapon' || category === 'armor' || category === 'shield',
      summary:
        customSummary.trim() ||
        (category === 'armor'
          ? `AC ${customBaseAc}${maxDex === 0 ? '' : maxDex === 2 ? ' + DEX (max +2)' : ' + DEX'} (${customArmorWeightClass} armor)`
          : category === 'shield'
            ? `+${customShieldBonus} AC Shield`
            : category === 'weapon'
              ? `${customDamage} ${customDamageType}${customWeaponRanged ? ' · Ranged' : ''}`
              : 'Custom adventuring gear'),
      source: 'custom',
      ...(category === 'armor'
        ? {
            armorStats: {
              baseAc: customBaseAc,
              maxDex,
              itemBonus: Math.max(0, customBaseAc - 10),
              armorCategory: customArmorWeightClass,
            },
          }
        : {}),
      ...(category === 'shield' ? { shieldBonus: customShieldBonus } : {}),
      ...(category === 'weapon'
        ? {
            weaponStats: {
              ability: customAbility,
              damageDice: customDamage || '1d8',
              damageType: customDamageType || 'slashing',
              isRanged: customWeaponRanged,
            },
          }
        : {}),
    };

    let nextList = [...inventory, item];
    if (item.equipped && (category === 'armor' || category === 'shield')) {
      nextList = nextList.map((entry) =>
        entry.id !== item.id && entry.category === category
          ? { ...entry, equipped: false }
          : entry
      );
    }
    const nextGold =
      equipmentMode === 'gold'
        ? Math.max(0, goldPieces - item.costGp * item.quantity)
        : undefined;
    onChangeInventory(nextList, nextGold);
    setCustomName('');
    setCustomSummary('');
    setOpenAddBlock(null);
  };

  return (
    <div className="space-y-5" data-testid="builder-equipment-blocks">
      {/* Top Equipment Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            Equipment &amp; Loadout
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Armor &amp; Shields, Weapons, and Adventuring Gear formatted like the physical rulebooks. Equipping updates AC and Attacks live.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden">
            <button
              type="button"
              onClick={() => onChangeMode('package')}
              className={`px-3 py-2 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                equipmentMode === 'package'
                  ? 'bg-[#1A1820] text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              Class Package
            </button>
            <button
              type="button"
              onClick={() => onChangeMode('gold')}
              className={`px-3 py-2 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                equipmentMode === 'gold'
                  ? 'bg-[#1A1820] text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Coins className="w-3.5 h-3.5" />
              Starting Gold
            </button>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#2F2A37]">
            <Coins className="w-4 h-4 text-amber-500" />
            <input
              type="number"
              min={0}
              aria-label="Gold pieces"
              value={goldPieces}
              onChange={(e) => onChangeGold(Math.max(0, Number(e.target.value) || 0))}
              className="w-16 bg-transparent font-mono-tabular text-sm font-bold text-slate-900 dark:text-slate-100 focus:outline-none"
            />
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">gp</span>
          </div>

          {equipmentMode === 'gold' ? (
            <button
              type="button"
              onClick={onRollGold}
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
            >
              Roll Gold ({startingGoldBudget} gp)
            </button>
          ) : (
            <button
              type="button"
              onClick={onResetPackage}
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset {selectedClass.name} Pack
            </button>
          )}

          <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400 px-2">
            Weight: <strong className="text-slate-900 dark:text-slate-100">{totalWeight} lb.</strong>
          </span>
        </div>
      </div>

      {/* Dedicated Full-Width Rulebook Equipment Blocks */}
      <div className="space-y-5">
        {BLOCK_CONFIGS.map((block) => {
          const items = inventory.filter((item) =>
            block.categories.includes(item.category)
          );
          const isAdding = openAddBlock === block.id;
          const catalogPool = EQUIPMENT_CATALOG.filter((c) =>
            block.categories.includes(c.category)
          );

          const armorGroups =
            block.id === 'armor' ? groupArmorItemsByBookCategory(items) : [];
          const weaponGroups =
            block.id === 'weapon' ? groupWeaponItemsByBookCategory(items) : [];

          return (
            <section
              key={block.id}
              data-testid={`equipment-block-${block.id}`}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-xl overflow-hidden flex flex-col"
            >
              {/* Block Header with Armor AC Addition & Right-Hand Add Button */}
              <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#2F2A37] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0 flex-wrap">
                  <div className="w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
                    {block.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                        {block.title}
                      </h3>
                      {block.id === 'armor' && (
                        <span
                          data-testid="armor-ac-addition-header"
                          className="font-mono-tabular text-xs sm:text-sm font-bold text-[#16A34A] dark:text-[#4ADE80]"
                        >
                          +{armorAcAddition.totalAddition} to AC
                        </span>
                      )}
                      {block.id === 'armor' && typeof currentAc === 'number' && (
                        <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                          · Total AC{' '}
                          <strong className="text-slate-900 dark:text-slate-100">
                            {currentAc}
                          </strong>
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                      {block.id === 'armor'
                        ? `${armorAcAddition.breakdownText} · ${items.length} ${items.length === 1 ? 'item' : 'items'}`
                        : `${items.length} ${items.length === 1 ? 'item' : 'items'}`}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  data-testid={`add-btn-${block.id}`}
                  onClick={() => openBlockAdder(block)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                    isAdding
                      ? 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                      : 'bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014]'
                  }`}
                >
                  {isAdding ? (
                    <>
                      <X className="w-3.5 h-3.5" />
                      Close
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      {block.addHeaderLabel}
                    </>
                  )}
                </button>
              </div>

              {/* Inline Add Drawer: Class-Selection Dropdown + Preview Window with Bottom-Right Add */}
              {isAdding && (
                <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 space-y-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAddMode('catalog')}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                        addMode === 'catalog'
                          ? 'bg-[#1A1820] text-white'
                          : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      Official Rulebook Catalog
                    </button>
                    <button
                      type="button"
                      onClick={() => setAddMode('custom')}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                        addMode === 'custom'
                          ? 'bg-[#1A1820] text-white'
                          : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      Custom {block.id === 'armor' ? 'Armor / Shield' : block.id === 'weapon' ? 'Weapon' : 'Item'}
                    </button>
                  </div>

                  {addMode === 'catalog' ? (
                    <EquipmentCatalogPicker
                      system={system}
                      catalogItems={catalogPool}
                      selectedId={selectedCatalogId}
                      onSelectId={setSelectedCatalogId}
                      searchQuery={catalogSearch}
                      onChangeSearch={setCatalogSearch}
                      pickerLabel={block.pickerLabel}
                      searchPlaceholder={`Filter ${block.title.toLowerCase()}...`}
                      addButtonLabel={block.addConfirmLabel}
                      onAddItem={handleAddCatalogItem}
                      mode={block.pickerMode}
                      selectTestId={`catalog-select-${block.id}`}
                      previewTestId={`catalog-preview-${block.id}`}
                      addButtonTestId={`catalog-add-confirm-${block.id}`}
                    />
                  ) : (
                    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
                      {block.id === 'armor' && (
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                            Equipment Type:
                          </span>
                          <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden">
                            <button
                              type="button"
                              onClick={() => {
                                setCustomSubCategory('armor');
                                setCustomWeight(20);
                              }}
                              className={`px-3 py-1 text-xs font-semibold cursor-pointer ${
                                customSubCategory === 'armor'
                                  ? 'bg-[#1A1820] text-white'
                                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                              }`}
                            >
                              Armor
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setCustomSubCategory('shield');
                                setCustomWeight(6);
                              }}
                              className={`px-3 py-1 text-xs font-semibold cursor-pointer ${
                                customSubCategory === 'shield'
                                  ? 'bg-[#1A1820] text-white'
                                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                              }`}
                            >
                              Shield
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          value={customName}
                          onChange={(e) => setCustomName(e.target.value)}
                          placeholder="Item name..."
                          className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                        />
                        <input
                          type="text"
                          value={customSummary}
                          onChange={(e) => setCustomSummary(e.target.value)}
                          placeholder="Properties / notes (e.g. Versatile, Stealth Disadvantage)..."
                          className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-2.5">
                        <label className="text-[11px] text-slate-500 dark:text-slate-400">
                          Qty
                          <input
                            type="number"
                            min={1}
                            value={customQty}
                            onChange={(e) => setCustomQty(Math.max(1, Number(e.target.value) || 1))}
                            className="mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 font-mono-tabular"
                          />
                        </label>
                        <label className="text-[11px] text-slate-500 dark:text-slate-400">
                          Weight (lb.)
                          <input
                            type="number"
                            min={0}
                            step={0.5}
                            value={customWeight}
                            onChange={(e) => setCustomWeight(Math.max(0, Number(e.target.value) || 0))}
                            className="mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 font-mono-tabular"
                          />
                        </label>
                        <label className="text-[11px] text-slate-500 dark:text-slate-400">
                          Cost (gp)
                          <input
                            type="number"
                            min={0}
                            value={customCost}
                            onChange={(e) => setCustomCost(Math.max(0, Number(e.target.value) || 0))}
                            className="mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 font-mono-tabular"
                          />
                        </label>
                      </div>

                      {block.id === 'armor' && customSubCategory === 'armor' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <label className="block text-[11px] text-slate-500 dark:text-slate-400">
                            Base AC ({system === 'pf2e' ? '10 + Item Bonus' : 'Armor AC'})
                            <input
                              type="number"
                              min={10}
                              max={22}
                              value={customBaseAc}
                              onChange={(e) => setCustomBaseAc(Number(e.target.value) || 12)}
                              className="mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 font-mono-tabular"
                            />
                          </label>
                          <label className="block text-[11px] text-slate-500 dark:text-slate-400">
                            Armor Category
                            <select
                              value={customArmorWeightClass}
                              onChange={(e) =>
                                setCustomArmorWeightClass(
                                  e.target.value as 'light' | 'medium' | 'heavy'
                                )
                              }
                              className="mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                            >
                              <option value="light">Light Armor</option>
                              <option value="medium">Medium Armor</option>
                              <option value="heavy">Heavy Armor</option>
                            </select>
                          </label>
                        </div>
                      )}

                      {block.id === 'armor' && customSubCategory === 'shield' && (
                        <label className="block text-[11px] text-slate-500 dark:text-slate-400 max-w-xs">
                          Shield AC Bonus
                          <input
                            type="number"
                            min={1}
                            max={6}
                            value={customShieldBonus}
                            onChange={(e) => setCustomShieldBonus(Number(e.target.value) || 2)}
                            className="mt-0.5 w-28 px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 font-mono-tabular"
                          />
                        </label>
                      )}

                      {block.id === 'weapon' && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 items-end">
                          <label className="text-[11px] text-slate-500 dark:text-slate-400">
                            Damage Dice
                            <input
                              type="text"
                              value={customDamage}
                              onChange={(e) => setCustomDamage(e.target.value)}
                              className="mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 font-mono-tabular"
                            />
                          </label>
                          <label className="text-[11px] text-slate-500 dark:text-slate-400">
                            Damage Type
                            <input
                              type="text"
                              value={customDamageType}
                              onChange={(e) => setCustomDamageType(e.target.value)}
                              className="mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                            />
                          </label>
                          <label className="text-[11px] text-slate-500 dark:text-slate-400">
                            Ability
                            <select
                              value={customAbility}
                              onChange={(e) => setCustomAbility(e.target.value as AbilityKey)}
                              className="mt-0.5 w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                            >
                              <option value="str">STR</option>
                              <option value="dex">DEX</option>
                            </select>
                          </label>
                          <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 pb-1.5 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={customWeaponRanged}
                              onChange={(e) => setCustomWeaponRanged(e.target.checked)}
                            />
                            Ranged Weapon
                          </label>
                        </div>
                      )}

                      <div className="flex justify-end pt-2 border-t border-slate-200 dark:border-slate-800">
                        <button
                          type="button"
                          disabled={!customName.trim()}
                          onClick={() => handleCreateCustom(block)}
                          className="min-h-[36px] px-4 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] disabled:opacity-40 text-[#111014] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          {block.addConfirmLabel}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Block Body: Physical Rulebook Grouped Tables */}
              <div className="p-4 sm:p-5 flex-1">
                {items.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic py-4 text-center">
                    {block.emptyText}
                  </p>
                ) : block.id === 'armor' ? (
                  <div className="space-y-5">
                    {armorGroups.map((group) => (
                      <div
                        key={group.id}
                        data-testid={`armor-group-${group.id}`}
                        className="space-y-2"
                      >
                        <div className="flex items-baseline justify-between border-b-2 border-slate-900/80 dark:border-slate-300/70 pb-1">
                          <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                            {group.label}
                          </h4>
                          <span className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                            {group.items.length}{' '}
                            {group.items.length === 1 ? 'entry' : 'entries'}
                          </span>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead>
                              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                <th className="py-2 pr-3">Armor</th>
                                <th className="py-2 px-2 text-right">Cost</th>
                                <th className="py-2 px-2">Armor Class (AC)</th>
                                <th className="py-2 px-2">
                                  {isPathfinder ? 'Max DEX' : 'Strength'}
                                </th>
                                <th className="py-2 px-2">
                                  {isPathfinder ? 'Check Penalty' : 'Stealth'}
                                </th>
                                <th className="py-2 px-2 text-right">Weight</th>
                                <th className="py-2 pl-2 text-right">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                              {group.items.map((item) => {
                                const details = getRulebookArmorDetails(item, system);
                                return (
                                  <tr
                                    key={item.id}
                                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                                  >
                                    <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100">
                                      <div>{item.name}</div>
                                      {item.summary && (
                                        <div className="text-[11px] font-normal text-slate-500 dark:text-slate-400 line-clamp-1">
                                          {item.summary}
                                        </div>
                                      )}
                                    </td>
                                    <td className="py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap">
                                      {details.costText}
                                    </td>
                                    <td className="py-2.5 px-2 font-mono-tabular font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                                      {details.acDisplay}
                                    </td>
                                    <td className="py-2.5 px-2 font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap">
                                      {isPathfinder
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
                                          onClick={() => handleToggleEquip(item.id)}
                                          className={`px-2 py-1 rounded border text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                                            item.equipped
                                              ? 'border-emerald-600/40 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                                              : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                          }`}
                                        >
                                          <Check className="w-3 h-3" />
                                          {item.equipped ? 'Equipped' : 'Equip'}
                                        </button>
                                        <button
                                          type="button"
                                          aria-label={`Remove ${item.name}`}
                                          onClick={() => handleRemove(item.id)}
                                          className="p-1.5 rounded text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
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
                ) : block.id === 'weapon' ? (
                  <div className="space-y-5">
                    {weaponGroups.map((group) => (
                      <div
                        key={group.id}
                        data-testid={`weapon-group-${group.id}`}
                        className="space-y-2"
                      >
                        <div className="flex items-baseline justify-between border-b-2 border-slate-900/80 dark:border-slate-300/70 pb-1">
                          <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                            {group.label}
                          </h4>
                          <span className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                            {group.items.length}{' '}
                            {group.items.length === 1 ? 'weapon' : 'weapons'}
                          </span>
                        </div>
                        <div className="overflow-x-auto">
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
                                <th className="py-2 pl-2 text-right">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                              {group.items.map((item) => {
                                const details = getRulebookWeaponDetails(item, system);
                                return (
                                  <tr
                                    key={item.id}
                                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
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
                                          onClick={() => handleToggleEquip(item.id)}
                                          className={`px-2 py-1 rounded border text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                                            item.equipped
                                              ? 'border-emerald-600/40 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                                              : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                          }`}
                                        >
                                          <Check className="w-3 h-3" />
                                          {item.equipped ? 'Equipped' : 'Equip'}
                                        </button>
                                        <button
                                          type="button"
                                          aria-label={`Remove ${item.name}`}
                                          onClick={() => handleRemove(item.id)}
                                          className="p-1.5 rounded text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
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
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          <th className="py-2 pr-3">Item</th>
                          <th className="py-2 px-2 text-right">Cost</th>
                          <th className="py-2 px-2 text-right">Weight</th>
                          <th className="py-2 pl-2 text-right">Qty / Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                        {items.map((item) => (
                          <tr
                            key={item.id}
                            className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                          >
                            <td className="py-2.5 pr-3">
                              <div className="font-semibold text-slate-900 dark:text-slate-100">
                                {item.name}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                {item.summary}
                              </div>
                            </td>
                            <td className="py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap">
                              {item.costGp > 0 ? `${item.costGp.toLocaleString()} gp` : '—'}
                            </td>
                            <td className="py-2.5 px-2 text-right font-mono-tabular text-slate-700 dark:text-slate-300 whitespace-nowrap">
                              {typeof item.weightLb === 'number' && item.weightLb > 0
                                ? `${Math.round(item.weightLb * item.quantity * 10) / 10} lb.`
                                : '—'}
                            </td>
                            <td className="py-2.5 pl-2 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <div className="inline-flex items-center rounded border border-slate-300 dark:border-slate-700 overflow-hidden">
                                  <button
                                    type="button"
                                    aria-label={`Decrease ${item.name}`}
                                    onClick={() => handleAdjustQty(item.id, -1)}
                                    className="px-2 py-0.5 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                                  >
                                    −
                                  </button>
                                  <span className="px-2 py-0.5 text-xs font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    aria-label={`Increase ${item.name}`}
                                    onClick={() => handleAdjustQty(item.id, 1)}
                                    className="px-2 py-0.5 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                                  >
                                    +
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  aria-label={`Remove ${item.name}`}
                                  onClick={() => handleRemove(item.id)}
                                  className="p-1.5 rounded text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
