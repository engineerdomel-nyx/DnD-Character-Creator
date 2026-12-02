import React, { useMemo } from 'react';
import { Backpack, Plus, Search, Shield, Swords } from 'lucide-react';
import type { EquipmentCatalogItem } from '../data/characterBuilderData';
import type { GameSystem } from '../types/ttrpg';
import {
  getRulebookArmorDetails,
  getRulebookWeaponDetails,
  groupArmorItemsByBookCategory,
  groupGearItemsByBookCategory,
  groupWeaponItemsByBookCategory,
} from '../engine/equipmentTableHelpers';

interface EquipmentCatalogPickerProps {
  system: GameSystem;
  catalogItems: EquipmentCatalogItem[];
  selectedId: string;
  onSelectId: (id: string) => void;
  searchQuery: string;
  onChangeSearch: (q: string) => void;
  pickerLabel: string;
  searchPlaceholder: string;
  addButtonLabel: string;
  onAddItem: (item: EquipmentCatalogItem) => void;
  disabledAdd?: boolean;
  disabledReason?: string;
  mode: 'armor-shield' | 'weapon' | 'gear' | 'all';
  selectTestId?: string;
  previewTestId?: string;
  addButtonTestId?: string;
}

export const EquipmentCatalogPicker: React.FC<EquipmentCatalogPickerProps> = ({
  system,
  catalogItems,
  selectedId,
  onSelectId,
  searchQuery,
  onChangeSearch,
  pickerLabel,
  searchPlaceholder,
  addButtonLabel,
  onAddItem,
  disabledAdd = false,
  disabledReason,
  mode,
  selectTestId,
  previewTestId,
  addButtonTestId,
}) => {
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return catalogItems;
    return catalogItems.filter((item) =>
      `${item.name} ${item.category} ${item.summary}`.toLowerCase().includes(q)
    );
  }, [catalogItems, searchQuery]);

  const activeItem = useMemo(
    () => filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? null,
    [filtered, selectedId]
  );

  // Build rulebook-grouped <optgroup> lists for the dropdown
  const groupedOptions = useMemo(() => {
    if (mode === 'armor-shield') {
      return groupArmorItemsByBookCategory(filtered).map((g) => ({
        label: g.label,
        items: g.items,
      }));
    }
    if (mode === 'weapon') {
      return groupWeaponItemsByBookCategory(filtered).map((g) => ({
        label: g.label,
        items: g.items,
      }));
    }
    if (mode === 'gear') {
      return groupGearItemsByBookCategory(filtered).map((g) => ({
        label: g.label,
        items: g.items,
      }));
    }
    // mode === 'all': separate into Armor & Shields, Weapons, and Gear book sub-groups
    const armorGroups = groupArmorItemsByBookCategory(
      filtered.filter((i) => i.category === 'armor' || i.category === 'shield')
    ).map((g) => ({ label: `Armor — ${g.label}`, items: g.items }));
    const weaponGroups = groupWeaponItemsByBookCategory(
      filtered.filter((i) => i.category === 'weapon')
    ).map((g) => ({ label: `Weapons — ${g.label}`, items: g.items }));
    const gearGroups = groupGearItemsByBookCategory(
      filtered.filter((i) => i.category === 'gear')
    ).map((g) => ({ label: `Gear — ${g.label}`, items: g.items }));
    return [...armorGroups, ...weaponGroups, ...gearGroups];
  }, [filtered, mode]);

  const renderIcon = (item: EquipmentCatalogItem | null) => {
    if (item?.category === 'weapon' || mode === 'weapon') {
      return <Swords className="w-5 h-5 text-[#D99A32]" />;
    }
    if (
      item?.category === 'armor' ||
      item?.category === 'shield' ||
      mode === 'armor-shield'
    ) {
      return <Shield className="w-5 h-5 text-[#D99A32]" />;
    }
    return <Backpack className="w-5 h-5 text-[#D99A32]" />;
  };

  const armorPreview =
    activeItem &&
    (activeItem.category === 'armor' || activeItem.category === 'shield')
      ? getRulebookArmorDetails(activeItem, system)
      : null;

  const weaponPreview =
    activeItem && activeItem.category === 'weapon'
      ? getRulebookWeaponDetails(activeItem, system)
      : null;

  const dynamicAddLabel = useMemo(() => {
    if (!activeItem || mode !== 'all') return addButtonLabel;
    if (activeItem.category === 'armor' || activeItem.category === 'shield') {
      return 'Add to Armor';
    }
    if (activeItem.category === 'weapon') return 'Add to Weapons';
    return 'Add to Backpack';
  }, [activeItem, mode, addButtonLabel]);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden">
      {/* Dropdown Selection Header (Matches Class Selection Pattern) */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-2.5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D99A32]/10 border border-[#D99A32]/30 flex items-center justify-center shrink-0 mt-0.5">
            {renderIcon(activeItem)}
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {pickerLabel}
              </label>
              <div className="relative w-full sm:w-60 shrink-0">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  aria-label={`Filter ${pickerLabel}`}
                  value={searchQuery}
                  onChange={(e) => onChangeSearch(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full pl-8 pr-3 py-1 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                />
              </div>
            </div>
            <select
              aria-label={pickerLabel}
              data-testid={selectTestId}
              value={activeItem?.id ?? ''}
              onChange={(e) => onSelectId(e.target.value)}
              disabled={filtered.length === 0}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 font-display text-base font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#D99A32]/40 cursor-pointer disabled:opacity-50"
            >
              {filtered.length === 0 ? (
                <option value="">No matching items</option>
              ) : (
                groupedOptions.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.items.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} — {item.costGp.toLocaleString()} gp
                        {typeof item.weightLb === 'number' && item.weightLb > 0
                          ? ` (${item.weightLb} lb.)`
                          : ''}
                      </option>
                    ))}
                  </optgroup>
                ))
              )}
            </select>
          </div>
        </div>
      </div>

      {/* Item Preview Window Underneath with Bottom-Right Add Action */}
      <div
        data-testid={previewTestId}
        className="p-4 bg-slate-50/70 dark:bg-[#1A1820] space-y-4"
      >
        {!activeItem ? (
          <p className="text-xs text-slate-500 dark:text-slate-400 py-2">
            No catalog items match &ldquo;{searchQuery}&rdquo;. Clear the search filter or create a custom item.
          </p>
        ) : (
          <>
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {activeItem.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {armorPreview
                      ? armorPreview.groupLabel
                      : weaponPreview
                        ? weaponPreview.groupLabel
                        : 'Adventuring Gear & Equipment'}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono-tabular text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-amber-700 dark:text-amber-400">
                    {activeItem.costGp.toLocaleString()} gp
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {typeof activeItem.weightLb === 'number' &&
                    activeItem.weightLb > 0
                      ? `${activeItem.weightLb} lb.`
                      : 'Negligible weight'}
                  </span>
                </div>
              </div>

              {/* Rulebook Stat Strip */}
              {armorPreview && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2.5 border-t border-slate-200 dark:border-slate-800 text-xs">
                  <div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Armor Class (AC)
                    </div>
                    <div className="font-mono-tabular font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {armorPreview.acDisplay}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      AC Addition
                    </div>
                    <div className="font-mono-tabular font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">
                      +{armorPreview.acAddition} AC
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {system === 'pf1e' || system === 'pf2e'
                        ? 'Max DEX'
                        : 'Strength'}
                    </div>
                    <div className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                      {system === 'pf1e' || system === 'pf2e'
                        ? armorPreview.maxDexText
                        : armorPreview.strengthReq}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {system === 'pf1e' || system === 'pf2e'
                        ? 'Check Penalty'
                        : 'Stealth'}
                    </div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                      {armorPreview.stealthText}
                    </div>
                  </div>
                </div>
              )}

              {weaponPreview && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2.5 border-t border-slate-200 dark:border-slate-800 text-xs">
                  <div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Damage
                    </div>
                    <div className="font-mono-tabular font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {weaponPreview.damageText}
                    </div>
                  </div>
                  <div className="col-span-2">
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Properties
                    </div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                      {weaponPreview.propertiesText}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {weaponPreview.masteryOrCritLabel}
                    </div>
                    <div className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                      {weaponPreview.masteryOrCritText}
                    </div>
                  </div>
                </div>
              )}

              {/* Full Item Description */}
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-200 dark:border-slate-800">
                {activeItem.summary}
              </p>
            </div>

            {/* Bottom-Right Add Button inside Preview Window */}
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {disabledAdd && disabledReason
                  ? disabledReason
                  : `Ready to add ${activeItem.name} (${activeItem.costGp.toLocaleString()} gp).`}
              </span>
              <button
                type="button"
                data-testid={addButtonTestId}
                disabled={disabledAdd}
                onClick={() => onAddItem(activeItem)}
                className="min-h-[38px] px-4 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] disabled:opacity-40 text-[#111014] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                {dynamicAddLabel}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
