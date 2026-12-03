import React, { useMemo, useState } from 'react';
import { Package, Plus, Search, Shield, Sword, X } from 'lucide-react';
import type { EquipmentCatalogItem } from '../data/characterBuilderData';
import {
  getRulebookArmorDetails,
  getRulebookWeaponDetails,
} from '../engine/equipmentTableHelpers';
import type { GameSystem } from '../types/ttrpg';
import { getEditionCatalogItemsForBlock } from '../utils/customSheetBlocks';

interface CustomSheetEquipmentPickerModalProps {
  isOpen: boolean;
  system: GameSystem;
  blockType: 'inventory' | 'attacks' | 'armor';
  blockTitle: string;
  onSelectItem: (item: EquipmentCatalogItem) => void;
  onClose: () => void;
}

const SYSTEM_LABELS: Record<GameSystem, string> = {
  '5e-2014': 'D&D 5e (2014)',
  '5e-2024': 'D&D 5.5e (2024)',
  pf1e: 'Pathfinder 1e',
  pf2e: 'Pathfinder 2e',
};

export const CustomSheetEquipmentPickerModal: React.FC<
  CustomSheetEquipmentPickerModalProps
> = ({ isOpen, system, blockType, blockTitle, onSelectItem, onClose }) => {
  const [query, setQuery] = useState('');
  const [subFilter, setSubFilter] = useState<
    'all' | 'armor' | 'shield' | 'gear' | 'consumable'
  >('all');

  const catalog = useMemo(
    () => getEditionCatalogItemsForBlock(system, blockType),
    [system, blockType]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.filter((item) => {
      if (blockType === 'armor' && subFilter !== 'all') {
        if (item.category !== subFilter) return false;
      }
      if (blockType === 'inventory' && subFilter !== 'all') {
        if (item.category !== subFilter) return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [catalog, query, subFilter, blockType]);

  if (!isOpen) return null;

  const HeaderIcon =
    blockType === 'armor' ? Shield : blockType === 'attacks' ? Sword : Package;
  const headingLabel =
    blockType === 'armor'
      ? 'Add Armor & Shields'
      : blockType === 'attacks'
        ? 'Add Weapon'
        : 'Add Equipment & Item';

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${headingLabel} for ${blockTitle}`}
      data-testid="custom-sheet-equipment-picker"
    >
      <div className="flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#D99A32]/50 bg-[#1A1820] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#363140] px-5 py-4 bg-[#14121A]">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D99A32]/45 bg-[#2A1F10] text-[#E8B95C]">
              <HeaderIcon className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#F6EEE0]">
                {headingLabel}
              </h3>
              <p className="text-xs text-[#A99E8D]">
                {SYSTEM_LABELS[system]} standard catalog · adding to{' '}
                <span className="font-semibold text-[#E8B95C]">{blockTitle}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#363140] bg-[#242129] p-1.5 text-[#D4C8B4] hover:border-[#D99A32]/60 hover:text-white cursor-pointer"
            aria-label="Close equipment picker"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-2.5 border-b border-[#363140] bg-[#16131E] px-5 py-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A99E8D]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${SYSTEM_LABELS[system]} ${
                blockType === 'armor'
                  ? 'armor & shields...'
                  : blockType === 'attacks'
                    ? 'weapons...'
                    : 'equipment & gear...'
              }`}
              autoFocus
              className="w-full rounded-xl border border-[#363140] bg-[#111014] py-2 pr-3 pl-9 text-sm text-[#F1E8D8] placeholder-[#8A7F6E] focus:border-[#D99A32] focus:outline-none"
            />
          </div>

          {blockType === 'armor' && (
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'All Armor & Shields' },
                  { id: 'armor', label: 'Armor' },
                  { id: 'shield', label: 'Shields' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubFilter(tab.id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                    subFilter === tab.id
                      ? 'bg-[#D99A32] text-[#111014]'
                      : 'border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:border-[#D99A32]/50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}

          {blockType === 'inventory' && (
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'All Edition Items' },
                  { id: 'gear', label: 'Adventuring Gear' },
                  { id: 'consumable', label: 'Consumables & Potions' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubFilter(tab.id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                    subFilter === tab.id
                      ? 'bg-[#D99A32] text-[#111014]'
                      : 'border border-[#363140] bg-[#242129] text-[#D4C8B4] hover:border-[#D99A32]/50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto px-5 py-3 bg-[#14121A]">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#363140] p-8 text-center text-sm text-[#A99E8D]">
              No matching {SYSTEM_LABELS[system]} items found.
            </div>
          ) : (
            filtered.map((item) => {
              const armorDetails =
                blockType === 'armor'
                  ? getRulebookArmorDetails(item, system)
                  : null;
              const weaponDetails =
                blockType === 'attacks'
                  ? getRulebookWeaponDetails(item, system)
                  : null;

              return (
                <div
                  key={`${item.id}-${item.name}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#322C3F] bg-[#1C1826] px-3.5 py-2.5 transition hover:border-[#D99A32]/55"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-[#F6EEE0]">
                        {item.name}
                      </span>
                      {armorDetails && (
                        <span className="rounded bg-[#2E2110] border border-[#D99A32]/45 px-1.5 py-0.5 text-[11px] font-bold text-[#FCE4A6]">
                          {armorDetails.acDisplay}
                        </span>
                      )}
                      {weaponDetails && (
                        <span className="rounded bg-emerald-950/70 border border-emerald-700/50 px-1.5 py-0.5 text-[11px] font-bold text-emerald-300">
                          {weaponDetails.damageText}
                        </span>
                      )}
                      {item.costGp > 0 && (
                        <span className="text-[11px] font-mono-tabular text-[#A99E8D]">
                          {item.costGp.toLocaleString()} gp
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[#B5A996]">
                      {armorDetails
                        ? `${armorDetails.groupLabel}${
                            armorDetails.maxDexText !== '—'
                              ? ` · Max DEX ${armorDetails.maxDexText}`
                              : ''
                          }${
                            armorDetails.stealthText !== '—'
                              ? ` · ${armorDetails.stealthText}`
                              : ''
                          }`
                        : weaponDetails
                          ? `${weaponDetails.groupLabel}${
                              weaponDetails.propertiesText !== '—'
                                ? ` · ${weaponDetails.propertiesText}`
                                : ''
                            }${
                              weaponDetails.masteryOrCritText !== '—'
                                ? ` · ${weaponDetails.masteryOrCritLabel}: ${weaponDetails.masteryOrCritText}`
                                : ''
                            }`
                          : item.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#D99A32] px-3 py-1.5 text-xs font-bold text-[#111014] transition hover:bg-[#E8B95C] cursor-pointer"
                    data-testid={`picker-add-${item.id}`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
