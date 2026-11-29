import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  Columns2,
  Copy,
  Download,
  Eye,
  FilePlus2,
  GripVertical,
  LayoutGrid,
  Pencil,
  Plus,
  Printer,
  RectangleHorizontal,
  Save,
  Trash2,
} from 'lucide-react';
import {
  HOMEBREW_EDITION_ORDER,
} from '../data/homebrewEditionSchemas';
import { SYSTEM_LABELS, SYSTEM_SHORT_LABELS } from '../engine/rulesMath';
import type { GameSystem } from '../types/ttrpg';
import {
  computeAbilityModifier,
  createBlockByType,
  createBlocksForPreset,
  createCustomSheetFromPreset,
  removeBlockFromSheet,
  reorderSheetBlocks,
  SHEET_BLOCK_CATALOG,
  toggleBlockWidth,
  type CustomCharacterSheetTemplate,
  type CustomSheetBlock,
  type CustomSheetPreset,
  type SheetBlockType,
} from '../utils/customSheetBlocks';

const STORAGE_KEY = 'tome_custom_character_sheets';

interface CustomCharacterSheetBuilderProps {
  defaultSystem: GameSystem;
  defaultAuthor: string;
  onBack: () => void;
}

function loadSavedSheets(
  defaultSystem: GameSystem,
  defaultAuthor: string
): CustomCharacterSheetTemplate[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as CustomCharacterSheetTemplate[];
      }
    }
  } catch {
    // ignore storage errors
  }
  return [
    createCustomSheetFromPreset(
      'My Custom Character Sheet',
      defaultSystem,
      defaultAuthor || 'Community Creator',
      'full'
    ),
  ];
}

export const CustomCharacterSheetBuilder: React.FC<
  CustomCharacterSheetBuilderProps
> = ({ defaultSystem, defaultAuthor, onBack }) => {
  const [savedSheets, setSavedSheets] = useState<CustomCharacterSheetTemplate[]>(
    () => loadSavedSheets(defaultSystem, defaultAuthor)
  );
  const [activeSheetId, setActiveSheetId] = useState<string>(
    () => savedSheets[0]?.id ?? ''
  );
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');
  const [dragBlockIndex, setDragBlockIndex] = useState<number | null>(null);
  const [notice, setNotice] = useState('');

  const activeSheet =
    savedSheets.find((s) => s.id === activeSheetId) ?? savedSheets[0];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSheets));
    } catch {
      // ignore storage errors
    }
  }, [savedSheets]);

  function flashNotice(msg: string) {
    setNotice(msg);
    window.setTimeout(() => setNotice(''), 3000);
  }

  function updateActiveSheet(
    updater: (sheet: CustomCharacterSheetTemplate) => CustomCharacterSheetTemplate
  ) {
    if (!activeSheet) return;
    setSavedSheets((prev) =>
      prev.map((s) =>
        s.id === activeSheet.id
          ? {
              ...updater(s),
              updatedAt: new Date().toISOString().slice(0, 10),
            }
          : s
      )
    );
  }

  function handleAddBlock(type: SheetBlockType) {
    if (!activeSheet) return;
    const newBlock = createBlockByType(type, activeSheet.system);
    updateActiveSheet((s) => ({
      ...s,
      blocks: [...s.blocks, newBlock],
    }));
    flashNotice(`Added "${newBlock.title}" block.`);
  }

  function handleApplyPreset(preset: CustomSheetPreset) {
    if (!activeSheet) return;
    const nextBlocks = createBlocksForPreset(preset, activeSheet.system);
    updateActiveSheet((s) => ({
      ...s,
      blocks: nextBlocks,
    }));
    flashNotice(`Loaded ${preset} block layout (${nextBlocks.length} blocks).`);
  }

  function handleChangeEdition(nextSystem: GameSystem) {
    if (!activeSheet) return;
    updateActiveSheet((s) => ({
      ...s,
      system: nextSystem,
    }));
  }

  function handleMoveBlock(fromIdx: number, toIdx: number) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: reorderSheetBlocks(s.blocks, fromIdx, toIdx),
    }));
  }

  function handleToggleWidth(blockId: string) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: toggleBlockWidth(s.blocks, blockId),
    }));
  }

  function handleRemoveBlock(blockId: string) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: removeBlockFromSheet(s.blocks, blockId),
    }));
  }

  function handleUpdateBlock(
    blockId: string,
    patch: Partial<CustomSheetBlock>
  ) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: s.blocks.map((b) => (b.id === blockId ? { ...b, ...patch } : b)),
    }));
  }

  function handleUpdateRow(
    blockId: string,
    rowId: string,
    field: 'label' | 'value' | 'meta',
    nextVal: string
  ) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: s.blocks.map((b) =>
        b.id === blockId
          ? {
              ...b,
              rows: b.rows.map((r) =>
                r.id === rowId ? { ...r, [field]: nextVal } : r
              ),
            }
          : b
      ),
    }));
  }

  function handleAddRow(blockId: string) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: s.blocks.map((b) =>
        b.id === blockId
          ? {
              ...b,
              rows: [
                ...b.rows,
                {
                  id: `${blockId}-r-${Date.now()}`,
                  label: 'New Field',
                  value: '',
                  meta: '',
                },
              ],
            }
          : b
      ),
    }));
  }

  function handleDeleteRow(blockId: string, rowId: string) {
    updateActiveSheet((s) => ({
      ...s,
      blocks: s.blocks.map((b) =>
        b.id === blockId
          ? { ...b, rows: b.rows.filter((r) => r.id !== rowId) }
          : b
      ),
    }));
  }

  function handleCreateNewSheet() {
    const created = createCustomSheetFromPreset(
      `Custom Sheet ${savedSheets.length + 1}`,
      activeSheet?.system ?? defaultSystem,
      defaultAuthor || 'Community Creator',
      'full'
    );
    setSavedSheets((prev) => [created, ...prev]);
    setActiveSheetId(created.id);
    flashNotice(`Created "${created.name}".`);
  }

  function handleDuplicateSheet() {
    if (!activeSheet) return;
    const copy: CustomCharacterSheetTemplate = {
      ...activeSheet,
      id: `csheet-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: `${activeSheet.name} (Copy)`,
      updatedAt: new Date().toISOString().slice(0, 10),
      blocks: activeSheet.blocks.map((b) => ({
        ...b,
        id: `${b.id}-cp-${Math.random().toString(36).slice(2, 5)}`,
        rows: b.rows.map((r) => ({ ...r })),
      })),
    };
    setSavedSheets((prev) => [copy, ...prev]);
    setActiveSheetId(copy.id);
    flashNotice(`Duplicated "${activeSheet.name}".`);
  }

  function handleDeleteSheet(id: string) {
    if (savedSheets.length <= 1) {
      flashNotice('Keep at least one custom character sheet in the workspace.');
      return;
    }
    const next = savedSheets.filter((s) => s.id !== id);
    setSavedSheets(next);
    if (activeSheetId === id && next[0]) {
      setActiveSheetId(next[0].id);
    }
    flashNotice('Deleted custom character sheet.');
  }

  function handleExportJson() {
    if (!activeSheet) return;
    const blob = new Blob([JSON.stringify(activeSheet, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeSheet.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'custom-sheet'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flashNotice(`Exported "${activeSheet.name}" JSON.`);
  }

  if (!activeSheet) return null;

  const activeBlockTypes = new Set(activeSheet.blocks.map((b) => b.type));

  return (
    <div
      data-testid="custom-character-sheet-studio"
      className="space-y-4"
    >
      {/* Top Studio Header */}
      <div className="no-print bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onBack}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Homebrew
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Modular Block Sheet Builder ·{' '}
                <span className="font-mono-tabular">
                  {activeSheet.blocks.length}{' '}
                  {activeSheet.blocks.length === 1 ? 'block' : 'blocks'}
                </span>
              </span>
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <LayoutGrid className="w-5 h-5 text-[#D4A243] shrink-0" />
              Custom Character Sheet
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Assemble your own character sheet by toggling, reordering, resizing, and editing each area of the basic sheet as an independent block.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="Custom sheet mode"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'edit'}
                onClick={() => setViewMode('edit')}
                className={`min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                  viewMode === 'edit'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit Blocks
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'preview'}
                onClick={() => setViewMode('preview')}
                className={`min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                  viewMode === 'preview'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                Play / Preview
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                try {
                  localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSheets));
                  flashNotice(`Saved "${activeSheet.name}" to your device.`);
                } catch {
                  flashNotice('Unable to save to browser storage.');
                }
              }}
              className="min-h-[40px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5" />
              Save Sheet
            </button>

            <button
              type="button"
              onClick={handleExportJson}
              className="min-h-[40px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Export JSON
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[40px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
          </div>
        </div>

        {/* Sheet Identity, Saved Templates & Edition Controls */}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <label className="md:col-span-4 block">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Custom Sheet Title
            </span>
            <input
              type="text"
              aria-label="Custom Sheet Title"
              value={activeSheet.name}
              onChange={(e) =>
                updateActiveSheet((s) => ({ ...s, name: e.target.value }))
              }
              className="mt-1 w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-semibold text-slate-900 dark:text-slate-100"
            />
          </label>

          <label className="md:col-span-3 block">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Rules Edition
            </span>
            <select
              aria-label="Custom Sheet Rules Edition"
              value={activeSheet.system}
              onChange={(e) => handleChangeEdition(e.target.value as GameSystem)}
              className="mt-1 w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-900 dark:text-slate-100"
            >
              {HOMEBREW_EDITION_ORDER.map((sys) => (
                <option key={sys} value={sys}>
                  {SYSTEM_LABELS[sys]}
                </option>
              ))}
            </select>
          </label>

          <label className="md:col-span-3 block">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Saved Custom Sheets ({savedSheets.length})
            </span>
            <select
              aria-label="Select Saved Custom Sheet"
              value={activeSheet.id}
              onChange={(e) => setActiveSheetId(e.target.value)}
              className="mt-1 w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-900 dark:text-slate-100"
            >
              {savedSheets.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({SYSTEM_SHORT_LABELS[s.system]})
                </option>
              ))}
            </select>
          </label>

          <div className="md:col-span-2 flex items-center gap-1.5">
            <button
              type="button"
              title="New Custom Sheet"
              aria-label="New Custom Sheet"
              onClick={handleCreateNewSheet}
              className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <FilePlus2 className="w-4 h-4" />
              New
            </button>
            <button
              type="button"
              title="Duplicate Sheet"
              aria-label="Duplicate Custom Sheet"
              onClick={handleDuplicateSheet}
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              type="button"
              title="Delete Sheet"
              aria-label="Delete Custom Sheet"
              onClick={() => handleDeleteSheet(activeSheet.id)}
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Presets & Block Library (visible in Edit mode) */}
        {viewMode === 'edit' && (
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                Character Sheet Area Blocks — click any block to add it to your sheet
              </span>
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-slate-500 dark:text-slate-400">Presets:</span>
                {(
                  [
                    ['full', 'All 12 Areas'],
                    ['combat', 'Combat Compact'],
                    ['caster', 'Spellcaster'],
                    ['blank', 'Blank Start'],
                  ] as [CustomSheetPreset, string][]
                ).map(([presetId, label]) => (
                  <button
                    key={presetId}
                    type="button"
                    onClick={() => handleApplyPreset(presetId)}
                    className="min-h-[32px] px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#D4A243] hover:text-[#E5B85B] transition-colors whitespace-nowrap"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div
              data-testid="sheet-block-palette"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2"
            >
              {SHEET_BLOCK_CATALOG.map((item) => {
                const onSheet = activeBlockTypes.has(item.type);
                return (
                  <button
                    key={item.type}
                    type="button"
                    data-testid={`add-sheet-block-${item.type}`}
                    onClick={() => handleAddBlock(item.type)}
                    className={`min-h-[44px] px-2.5 py-2 rounded-lg border text-left transition-colors flex items-center justify-between gap-2 ${
                      item.type === 'custom'
                        ? 'border-[#D4A243]/70 bg-[#1C2D4A]/60 text-[#E5B85B] hover:bg-[#1C2D4A]'
                        : onSheet
                          ? 'border-emerald-600/50 bg-emerald-950/20 text-slate-100 hover:border-[#D4A243]'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:border-rose-500'
                    }`}
                    title={item.description}
                  >
                    <span className="text-xs font-medium truncate">
                      {item.title}
                    </span>
                    {item.type === 'custom' ? (
                      <Plus className="w-3.5 h-3.5 shrink-0" />
                    ) : onSheet ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {notice && (
        <div
          role="status"
          className="no-print px-4 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm font-medium text-emerald-900 dark:text-emerald-200"
        >
          {notice}
        </div>
      )}

      {/* Sheet Header Banner in Preview / Print Mode */}
      {viewMode === 'preview' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs text-[#E5B85B] font-medium">
              {SYSTEM_LABELS[activeSheet.system]} · Custom Character Sheet
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              {activeSheet.name}
            </h2>
          </div>
          <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
            Updated {activeSheet.updatedAt}
          </span>
        </div>
      )}

      {/* Modular Sheet Blocks Grid */}
      {activeSheet.blocks.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            No blocks on this sheet yet. Click any area above or load a preset to begin.
          </p>
          <button
            type="button"
            onClick={() => handleApplyPreset('full')}
            className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800"
          >
            <Plus className="w-4 h-4" />
            Load All 12 Character Sheet Blocks
          </button>
        </div>
      ) : (
        <div
          data-testid="custom-sheet-blocks-grid"
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start"
        >
          {activeSheet.blocks.map((block, index) => {
            const isFull = block.width === 'full';
            const isAbilities = block.type === 'abilities';
            const isNotes = block.type === 'notes';

            return (
              <section
                key={block.id}
                data-testid={`sheet-block-${block.type}`}
                data-block-width={block.width}
                draggable={viewMode === 'edit'}
                onDragStart={() => setDragBlockIndex(index)}
                onDragOver={(e) => {
                  if (viewMode === 'edit') e.preventDefault();
                }}
                onDrop={() => {
                  if (dragBlockIndex !== null && dragBlockIndex !== index) {
                    handleMoveBlock(dragBlockIndex, index);
                  }
                  setDragBlockIndex(null);
                }}
                onDragEnd={() => setDragBlockIndex(null)}
                className={`${
                  isFull ? 'lg:col-span-2' : 'lg:col-span-1'
                } bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-colors ${
                  dragBlockIndex === index ? 'opacity-60 border-[#D4A243]' : ''
                }`}
              >
                {/* Block Header */}
                <div className="px-4 py-2.5 bg-slate-50 dark:bg-[#0F1A2C] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    {viewMode === 'edit' && (
                      <GripVertical
                        aria-hidden="true"
                        className="w-4 h-4 text-slate-400 shrink-0 cursor-grab"
                      />
                    )}
                    {viewMode === 'edit' ? (
                      <input
                        type="text"
                        aria-label={`Block title for ${block.title}`}
                        value={block.title}
                        onChange={(e) =>
                          handleUpdateBlock(block.id, { title: e.target.value })
                        }
                        className="w-full min-w-0 bg-transparent font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-[#D4A243] rounded px-1 -ml-1"
                      />
                    ) : (
                      <h3 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {block.title}
                      </h3>
                    )}
                  </div>

                  {viewMode === 'edit' && (
                    <div className="no-print flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        aria-label={`Move ${block.title} up`}
                        disabled={index === 0}
                        onClick={() => handleMoveBlock(index, index - 1)}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-35"
                        title="Move block up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Move ${block.title} down`}
                        disabled={index === activeSheet.blocks.length - 1}
                        onClick={() => handleMoveBlock(index, index + 1)}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-35"
                        title="Move block down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Toggle width for ${block.title}`}
                        onClick={() => handleToggleWidth(block.id)}
                        className="min-h-[32px] px-2 inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                        title={
                          isFull
                            ? 'Switch to half width (1 column)'
                            : 'Switch to full width (2 columns)'
                        }
                      >
                        {isFull ? (
                          <>
                            <Columns2 className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Half</span>
                          </>
                        ) : (
                          <>
                            <RectangleHorizontal className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Full</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${block.title} block`}
                        onClick={() => handleRemoveBlock(block.id)}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50"
                        title="Remove block"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Block Body */}
                <div className="p-4 space-y-3">
                  {isAbilities ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {block.rows.map((row) => (
                        <div
                          key={row.id}
                          className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0F1A2C] text-center space-y-1"
                        >
                          <div className="text-[11px] font-semibold tracking-wider text-slate-500 dark:text-slate-400">
                            {row.label}
                          </div>
                          <input
                            type="text"
                            aria-label={`${row.label} score`}
                            value={row.value}
                            onChange={(e) =>
                              handleUpdateRow(
                                block.id,
                                row.id,
                                'value',
                                e.target.value
                              )
                            }
                            className="w-full text-center font-mono-tabular text-lg font-bold bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-md py-1 text-slate-900 dark:text-slate-100"
                          />
                          <div className="font-mono-tabular text-xs font-bold text-[#E5B85B]">
                            {computeAbilityModifier(row.value)}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : isNotes ? (
                    <textarea
                      rows={4}
                      aria-label={`${block.title} content`}
                      value={block.notesText ?? ''}
                      onChange={(e) =>
                        handleUpdateBlock(block.id, {
                          notesText: e.target.value,
                        })
                      }
                      placeholder="Write notes, allies, backstory, or custom rules..."
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 leading-relaxed"
                    />
                  ) : (
                    <div
                      className={
                        isFull && block.type === 'identity'
                          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5'
                          : 'space-y-2'
                      }
                    >
                      {block.rows.map((row) => (
                        <div
                          key={row.id}
                          className={`flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 p-2 rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0F1A2C]/70 ${
                            isFull && block.type === 'identity'
                              ? 'sm:flex-col sm:items-stretch'
                              : ''
                          }`}
                        >
                          {viewMode === 'edit' ? (
                            <input
                              type="text"
                              aria-label="Row label"
                              value={row.label}
                              onChange={(e) =>
                                handleUpdateRow(
                                  block.id,
                                  row.id,
                                  'label',
                                  e.target.value
                                )
                              }
                              className={`${
                                isFull && block.type === 'identity'
                                  ? 'w-full'
                                  : 'sm:w-40 shrink-0'
                              } px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-semibold text-slate-700 dark:text-slate-200`}
                            />
                          ) : (
                            <span
                              className={`${
                                isFull && block.type === 'identity'
                                  ? 'text-[11px] font-medium text-slate-400'
                                  : 'sm:w-40 shrink-0 text-xs font-semibold text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {row.label}
                            </span>
                          )}

                          <input
                            type="text"
                            aria-label={row.label}
                            value={row.value}
                            onChange={(e) =>
                              handleUpdateRow(
                                block.id,
                                row.id,
                                'value',
                                e.target.value
                              )
                            }
                            placeholder="Value..."
                            className="flex-1 min-w-0 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm font-mono-tabular text-slate-900 dark:text-slate-100"
                          />

                          {(row.meta !== undefined || viewMode === 'edit') &&
                            block.type !== 'identity' && (
                              <input
                                type="text"
                                aria-label={`${row.label} details`}
                                value={row.meta ?? ''}
                                onChange={(e) =>
                                  handleUpdateRow(
                                    block.id,
                                    row.id,
                                    'meta',
                                    e.target.value
                                  )
                                }
                                placeholder="Notes / tags"
                                className="sm:w-36 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-500 dark:text-slate-400"
                              />
                            )}

                          {viewMode === 'edit' && (
                            <button
                              type="button"
                              aria-label={`Delete row ${row.label}`}
                              onClick={() => handleDeleteRow(block.id, row.id)}
                              className="self-end sm:self-center w-8 h-8 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-950/30 shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))}

                      {block.type === 'custom' && (
                        <textarea
                          rows={2}
                          aria-label={`${block.title} notes`}
                          value={block.notesText ?? ''}
                          onChange={(e) =>
                            handleUpdateBlock(block.id, {
                              notesText: e.target.value,
                            })
                          }
                          placeholder="Optional rules text or description for this custom block..."
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-700 dark:text-slate-300"
                        />
                      )}
                    </div>
                  )}

                  {viewMode === 'edit' && !isAbilities && !isNotes && (
                    <button
                      type="button"
                      onClick={() => handleAddRow(block.id)}
                      className="no-print min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-dashed border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-400 hover:border-[#D4A243] hover:text-[#E5B85B] transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Field Row
                    </button>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
