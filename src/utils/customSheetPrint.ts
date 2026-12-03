import {
  formatSpellDamageSummary,
} from '../data/classSpellLists';
import { SYSTEM_LABELS } from '../engine/rulesMath';
import {
  computeAbilityModifier,
  computeCustomSheetAutoAc,
  computeCustomSheetSkillBonus,
  CURRENCY_WRITEIN_BUBBLE_ID,
  editionUsesClassSkills,
  isPreparedSpellcasterClass,
  resolveBubbleGridLayout,
  spanToQuarterTracks,
  startToQuarterTrack,
  type CustomCharacterSheetTemplate,
  type CustomSheetBlock,
  type ResolvedBlockSnapPlacement,
  type SnapBoardItem,
} from './customSheetBlocks';

/** Standard US Letter 8.5" × 11" at 96 DPI */
export const LETTER_PAGE_WIDTH_PX = 816;
export const LETTER_PAGE_HEIGHT_PX = 1056;
/** 8 full rows = 16 half-rows = 32 quarter-row tracks per US Letter page */
export const LETTER_ROWS_PER_PAGE = 8;
export const LETTER_HALF_ROWS_PER_PAGE = LETTER_ROWS_PER_PAGE * 2;
export const LETTER_QUARTER_ROWS_PER_PAGE = LETTER_ROWS_PER_PAGE * 4;
/** Fixed track height (px) and grid gap (px) matching Edit & Print 1:1 */
export const LETTER_HALF_ROW_PX = 48;
export const LETTER_QUARTER_ROW_PX = 22;
export const LETTER_GRID_GAP_PX = 8;
export const LETTER_QUARTER_GRID_GAP_PX = 4;
export const LETTER_HALF_ROW_STEP_PX = LETTER_HALF_ROW_PX + LETTER_GRID_GAP_PX;
export const LETTER_FULL_ROW_STEP_PX = LETTER_HALF_ROW_STEP_PX * 2;

export interface PaginatedSheetBlock {
  block: CustomSheetBlock;
  placement: ResolvedBlockSnapPlacement;
  /** 1-indexed row start relative to this physical 8.5×11 page (supports 0.25 quarter-snaps) */
  pageRowStart: number;
}

export interface LetterSheetPage {
  pageNumber: number;
  totalPages: number;
  blocks: PaginatedSheetBlock[];
}

/**
 * Splits placed blocks cleanly into physical 8.5" × 11" US-Letter pages (8 full rows / 32 quarter-rows per page).
 * Supports tall blocks up to 8 full rows without slicing a block across a page boundary.
 */
export function paginateSheetBlocksForLetter(
  blocks: CustomSheetBlock[],
  placements: Record<string, ResolvedBlockSnapPlacement>,
  rowsPerPage = LETTER_ROWS_PER_PAGE
): LetterSheetPage[] {
  const quarterRowsPerPage = Math.max(4, Math.round(rowsPerPage * 4));
  const blockById = new Map(blocks.map((b) => [b.id, b]));
  const orderedPlacements = blocks
    .map((b) => placements[b.id])
    .filter((p): p is ResolvedBlockSnapPlacement => Boolean(p))
    .sort((a, b) =>
      a.rowStart !== b.rowStart ? a.rowStart - b.rowStart : a.colStart - b.colStart
    );

  if (orderedPlacements.length === 0) {
    return [{ pageNumber: 1, totalPages: 1, blocks: [] }];
  }

  const pageBuckets = new Map<number, PaginatedSheetBlock[]>();
  const pageOccupied = new Map<number, Set<string>>();
  let maxPageIdx = 0;

  const canFitOnPage = (
    occ: Set<string>,
    colTrack: number,
    colTracks: number,
    rowOffset0: number,
    rowTracks: number
  ): boolean => {
    if (rowOffset0 + rowTracks > quarterRowsPerPage) return false;
    for (let r = rowOffset0; r < rowOffset0 + rowTracks; r++) {
      for (let c = colTrack; c < colTrack + colTracks; c++) {
        if (occ.has(`${c},${r}`)) return false;
      }
    }
    return true;
  };

  const markOnPage = (
    occ: Set<string>,
    colTrack: number,
    colTracks: number,
    rowOffset0: number,
    rowTracks: number
  ): void => {
    for (let r = rowOffset0; r < rowOffset0 + rowTracks; r++) {
      for (let c = colTrack; c < colTrack + colTracks; c++) {
        occ.add(`${c},${r}`);
      }
    }
  };

  for (const placement of orderedPlacements) {
    const block = blockById.get(placement.id);
    if (!block) continue;

    const colTrack = startToQuarterTrack(placement.colStart);
    const colTracks = spanToQuarterTracks(placement.colSpan);
    const startQuarterTrack0 = startToQuarterTrack(placement.rowStart) - 1;
    const spanQuarterTracks = Math.min(
      quarterRowsPerPage,
      spanToQuarterTracks(placement.rowSpan)
    );

    let pageIdx = Math.floor(startQuarterTrack0 / quarterRowsPerPage);
    let offsetInPage = startQuarterTrack0 - pageIdx * quarterRowsPerPage;

    if (offsetInPage > 0 && offsetInPage + spanQuarterTracks > quarterRowsPerPage) {
      pageIdx += 1;
      offsetInPage = 0;
    }

    let placed = false;
    while (!placed) {
      let occ = pageOccupied.get(pageIdx);
      if (!occ) {
        occ = new Set<string>();
        pageOccupied.set(pageIdx, occ);
      }
      let candidateRow = offsetInPage;
      while (candidateRow + spanQuarterTracks <= quarterRowsPerPage) {
        if (canFitOnPage(occ, colTrack, colTracks, candidateRow, spanQuarterTracks)) {
          markOnPage(occ, colTrack, colTracks, candidateRow, spanQuarterTracks);
          offsetInPage = candidateRow;
          placed = true;
          break;
        }
        candidateRow += 1;
      }
      if (!placed) {
        pageIdx += 1;
        offsetInPage = 0;
      }
    }

    maxPageIdx = Math.max(maxPageIdx, pageIdx);
    const list = pageBuckets.get(pageIdx) ?? [];
    list.push({
      block,
      placement,
      pageRowStart: 1 + offsetInPage / 4,
    });
    pageBuckets.set(pageIdx, list);
  }

  const totalPages = maxPageIdx + 1;
  const pages: LetterSheetPage[] = [];
  for (let i = 0; i < totalPages; i++) {
    pages.push({
      pageNumber: i + 1,
      totalPages,
      blocks: pageBuckets.get(i) ?? [],
    });
  }
  return pages;
}

function escapeHtml(raw: string | undefined | null): string {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderBubbleTrackStyle(
  colStart: number,
  colSpan: number,
  rowStart: number,
  rowSpan: number
): string {
  const cStart = startToQuarterTrack(colStart);
  const cSpan = spanToQuarterTracks(colSpan);
  const rStart = startToQuarterTrack(rowStart);
  const rSpan = spanToQuarterTracks(rowSpan);
  return `grid-column:${cStart} / span ${cSpan};grid-row:${rStart} / span ${rSpan};`;
}

function renderBubbleGridOpen(block: CustomSheetBlock): string {
  const parentTracks = Math.max(2, spanToQuarterTracks(Math.max(0.5, block.colSpan)));
  return `<div class="bubble-grid" style="grid-template-columns:repeat(${parentTracks}, minmax(0, 1fr));">`;
}

function renderSubBlocksHtml(block: CustomSheetBlock): string {
  const subs = block.subBlocks ?? [];
  if (subs.length === 0) return '';
  return subs
    .map((sub) => {
      const itemsHtml = sub.rows
        .map((r) => {
          const val = r.value.trim()
            ? `<span class="row-value">${escapeHtml(r.value)}</span>`
            : '<span class="inline-rule"></span>';
          return `<div class="sub-item"><span class="row-label">${escapeHtml(r.label)}:</span> ${val}</div>`;
        })
        .join('');
      return `<div class="sub-block">
        <div class="sub-block-title">${escapeHtml(sub.title)}</div>
        <div class="sub-block-grid">${itemsHtml}</div>
      </div>`;
    })
    .join('');
}

function renderBlockHeaderHtml(
  block: CustomSheetBlock
): string {
  if (block.type === 'spell-level') {
    const level = typeof block.spellLevel === 'number' ? block.spellLevel : 0;
    const knownHtml = `<span class="hdr-metric">Known: ${
      block.spellsKnownCount?.trim()
        ? `<strong>${escapeHtml(block.spellsKnownCount)}</strong>`
        : '<span class="hdr-rule"></span>'
    }</span>`;
    const slotsHtml =
      level > 0
        ? `<span class="hdr-metric">Slots: ${
            block.spellSlotsTotal?.trim()
              ? `<strong>${escapeHtml(block.spellSlotsTotal)}</strong>`
              : '<span class="hdr-rule"></span>'
          }</span>`
        : '';
    return `<div class="block-header block-header-split">
      <span class="block-header-title">${escapeHtml(block.title)}</span>
      <span class="block-header-metrics">${knownHtml}${slotsHtml}</span>
    </div>`;
  }
  return `<div class="block-header">${escapeHtml(block.title)}</div>`;
}

function renderBlockBodyHtml(
  block: CustomSheetBlock,
  sheet: CustomCharacterSheetTemplate,
  activeClass: string
): string {
  const system = sheet.system;
  const parentCols = Math.max(0.5, block.colSpan);

  // 1. Notes block
  if (block.type === 'notes') {
    const text = (block.notesText ?? '').trim();
    const notesPart = text
      ? `<div class="notes-text">${escapeHtml(text)}</div>`
      : block.rows.length === 0 && (block.subBlocks?.length ?? 0) === 0
        ? `<div class="writein-lines">${Array.from({ length: 5 })
            .map(() => '<div class="writein-rule"></div>')
            .join('')}</div>`
        : '';
    const extraBubbles = block.rows.length > 0 ? renderRowBubblesHtml(block, sheet) : '';
    const subBlocks = renderSubBlocksHtml(block);
    return `<div class="block-stack">${notesPart}${extraBubbles}${subBlocks}</div>`;
  }

  // 2. Dedicated Spell Level block (Known + Slots in header; Prepared bubble for prepared classes; NO Details dropdown)
  if (block.type === 'spell-level') {
    const spells = Array.isArray(block.spells) ? block.spells : [];
    const isPrepared = isPreparedSpellcasterClass(activeClass, system);

    if (spells.length === 0) {
      const blankLines = Array.from({ length: 5 })
        .map(
          (_, idx) =>
            `<div class="spell-blank-row">${
              isPrepared ? '<span class="prep-dot"></span>' : ''
            }<span>${idx + 1}.</span><span class="inline-rule wide"></span><span class="inline-rule med"></span></div>`
        )
        .join('');
      return `<div class="block-stack"><div class="writein-lines">${blankLines}</div></div>`;
    }

    const items: SnapBoardItem[] = spells.map((sp) => ({
      id: sp.id,
      colSpan: Math.min(parentCols, sp.colSpan ?? parentCols),
      rowSpan: sp.rowSpan ?? 1,
      colStart: sp.colStart,
      rowStart: sp.rowStart,
    }));
    const layout = resolveBubbleGridLayout(items, parentCols);
    const spellCards = spells
      .map((sp) => {
        const p = layout.placements[sp.id];
        const style = p
          ? renderBubbleTrackStyle(p.colStart, p.colSpan, p.rowStart, p.rowSpan)
          : '';
        const dmg = formatSpellDamageSummary(sp);
        const prepDot = isPrepared
          ? `<span class="prep-dot${sp.prepared ? ' filled' : ''}"></span>`
          : '';
        return `<div class="bubble-card" style="${style}">
          <div class="spell-head">
            <span class="spell-name-wrap">${prepDot}<span class="spell-name">${escapeHtml(sp.name)}</span></span>
            ${dmg ? `<span class="spell-dmg">${escapeHtml(dmg)}</span>` : ''}
          </div>
          <div class="spell-meta">${escapeHtml(sp.school)} · ${escapeHtml(sp.castingTime)} · ${escapeHtml(sp.range)}</div>
        </div>`;
      })
      .join('');
    return `<div class="block-stack">${renderBubbleGridOpen(block)}${spellCards}</div></div>`;
  }

  // 3. Ability Scores block
  if (block.type === 'abilities') {
    const items: SnapBoardItem[] = block.rows.map((r) => ({
      id: r.id,
      colSpan: Math.min(parentCols, r.colSpan ?? 1),
      rowSpan: r.rowSpan ?? 1,
      colStart: r.colStart,
      rowStart: r.rowStart,
    }));
    const layout = resolveBubbleGridLayout(items, parentCols);
    const cards = block.rows
      .map((r) => {
        const p = layout.placements[r.id];
        const style = p
          ? renderBubbleTrackStyle(p.colStart, p.colSpan, p.rowStart, p.rowSpan)
          : '';
        const mod = computeAbilityModifier(r.value);
        const valHtml = r.value.trim()
          ? `<div class="ability-score">${escapeHtml(r.value)}</div>`
          : '<div class="ability-blank"><span class="inline-rule short"></span></div>';
        const modHtml = mod
          ? `<div class="ability-mod">${escapeHtml(mod)}</div>`
          : '<div class="ability-blank"><span class="inline-rule tiny dashed"></span></div>';
        return `<div class="bubble-card ability-card" style="${style}">
          <div class="ability-label">${escapeHtml(r.label)}</div>
          ${valHtml}
          ${modHtml}
        </div>`;
      })
      .join('');
    return `<div class="block-stack">${renderBubbleGridOpen(block)}${cards}</div>${renderSubBlocksHtml(block)}</div>`;
  }

  // 4. Currency & Coins block
  if (block.type === 'currency') {
    const notesColSpan = Math.min(parentCols, block.notesColSpan ?? 1);
    const notesRowSpan = block.notesRowSpan ?? 2;
    const items: SnapBoardItem[] = [
      ...block.rows.map((coin) => ({
        id: coin.id,
        colSpan: Math.min(parentCols, coin.colSpan ?? 1),
        rowSpan: coin.rowSpan ?? 1,
        colStart: coin.colStart,
        rowStart: coin.rowStart,
      })),
      {
        id: CURRENCY_WRITEIN_BUBBLE_ID,
        colSpan: notesColSpan,
        rowSpan: notesRowSpan,
        colStart:
          block.notesColStart ??
          (parentCols >= 2 ? Math.max(1, parentCols - notesColSpan + 1) : 1),
        rowStart: block.notesRowStart ?? (parentCols >= 2 ? 1 : undefined),
      },
    ];
    const layout = resolveBubbleGridLayout(items, parentCols);
    const coinHtml = block.rows
      .map((coin) => {
        const p = layout.placements[coin.id];
        const style = p
          ? renderBubbleTrackStyle(p.colStart, p.colSpan, p.rowStart, p.rowSpan)
          : '';
        const val = coin.value.trim()
          ? `<span class="coin-val">${escapeHtml(coin.value)}</span>`
          : '<span class="inline-rule"></span>';
        return `<div class="bubble-card coin-card" style="${style}">
          <span class="coin-pill">${escapeHtml(coin.label)}</span>
          ${val}
        </div>`;
      })
      .join('');

    const notesPlacement = layout.placements[CURRENCY_WRITEIN_BUBBLE_ID];
    const notesStyle = notesPlacement
      ? renderBubbleTrackStyle(
          notesPlacement.colStart,
          notesPlacement.colSpan,
          notesPlacement.rowStart,
          notesPlacement.rowSpan
        )
      : '';
    const notesTitle = block.notesTitle ?? 'Gems, Trade Bars & Write-In Space';
    const notesBody = block.notesText?.trim()
      ? `<div class="notes-text">${escapeHtml(block.notesText)}</div>`
      : `<div class="writein-lines">${Array.from({ length: 4 })
          .map(() => '<div class="writein-rule dashed"></div>')
          .join('')}</div>`;

    const writeInCard = `<div class="bubble-card currency-notes" style="${notesStyle}">
      <div class="currency-notes-title">${escapeHtml(notesTitle)}</div>
      ${notesBody}
    </div>`;

    return `${renderBubbleGridOpen(block)}${coinHtml}${writeInCard}</div>`;
  }

  // 5. Armor & Shields block
  if (block.type === 'armor') {
    const autoAc = computeCustomSheetAutoAc(sheet.blocks, system);
    const acBanner = `<div class="armor-ac-strip"><strong>Auto AC ${autoAc.ac}</strong><span>${escapeHtml(
      autoAc.breakdown
    )}</span></div>`;
    return `<div class="block-stack">${acBanner}${renderRowBubblesHtml(block, sheet)}${renderSubBlocksHtml(block)}</div>`;
  }

  // 6. Generic modular stat bubbles (including Skills with CS/Prof bubbles + Sub-blocks)
  const bubblesHtml = renderRowBubblesHtml(block, sheet);
  const subBlocksHtml = renderSubBlocksHtml(block);
  const customNotes =
    block.type === 'custom' && block.notesText?.trim()
      ? `<div class="notes-text">${escapeHtml(block.notesText)}</div>`
      : '';
  return `<div class="block-stack">${bubblesHtml}${subBlocksHtml}${customNotes}</div>`;
}

function renderRowBubblesHtml(
  block: CustomSheetBlock,
  sheet: CustomCharacterSheetTemplate
): string {
  if (!block.rows.length) return '';
  const parentCols = Math.max(0.5, block.colSpan);
  const usesClassSkills = block.type === 'skills' && editionUsesClassSkills(sheet.system);
  const items: SnapBoardItem[] = block.rows.map((r) => ({
    id: r.id,
    colSpan: Math.min(parentCols, r.colSpan ?? 1),
    rowSpan: r.rowSpan ?? 1,
    colStart: r.colStart,
    rowStart: r.rowStart,
  }));
  const layout = resolveBubbleGridLayout(items, parentCols);
  const cards = block.rows
    .map((r) => {
      const p = layout.placements[r.id];
      const style = p
        ? renderBubbleTrackStyle(p.colStart, p.colSpan, p.rowStart, p.rowSpan)
        : '';

      if (block.type === 'skills') {
        const computed = computeCustomSheetSkillBonus(r, sheet.blocks, sheet.system);
        const totalStr = r.value.trim() || computed.formattedTotal;
        const profDot = `<span class="prep-dot${r.isProficient ? ' filled' : ''}"></span>`;
        const csBadge = usesClassSkills
          ? `<span class="cs-badge${r.isClassSkill ? ' active' : ''}">CS</span>`
          : '';
        const val = totalStr
          ? `<span class="row-value">${escapeHtml(totalStr)}</span>`
          : '<span class="inline-rule tiny"></span>';
        return `<div class="bubble-card row-card" style="${style}">
          <span class="skill-label-wrap">${profDot}${csBadge}<span class="row-label">${escapeHtml(r.label)}</span></span>
          ${val}
        </div>`;
      }

      const val = r.value.trim()
        ? `<span class="row-value">${escapeHtml(r.value)}</span>`
        : '<span class="inline-rule"></span>';
      const meta = r.meta?.trim()
        ? `<span class="row-meta">${escapeHtml(r.meta)}</span>`
        : '';
      return `<div class="bubble-card row-card" style="${style}">
        <span class="row-label">${escapeHtml(r.label)}:</span>
        ${val}
        ${meta}
      </div>`;
    })
    .join('');
  return `${renderBubbleGridOpen(block)}${cards}</div>`;
}

/**
 * Generates a complete, self-contained 8.5" × 11" US-Letter printable HTML document
 * with exact 16-quarter-column × 32-quarter-row CSS Grid geometry and clean page breaks.
 */
export function buildPrintableCustomSheetHtml(
  sheet: CustomCharacterSheetTemplate,
  activeClass: string,
  pages: LetterSheetPage[]
): string {
  const systemLabel = SYSTEM_LABELS[sheet.system] ?? sheet.system;
  const pagesHtml = pages
    .map((page) => {
      const blocksHtml = page.blocks
        .map(({ block, placement, pageRowStart }) => {
          const cStart = startToQuarterTrack(placement.colStart);
          const cSpan = spanToQuarterTracks(placement.colSpan);
          const rStart = startToQuarterTrack(pageRowStart);
          const rSpan = spanToQuarterTracks(placement.rowSpan);
          return `<section class="sheet-block" style="grid-column:${cStart} / span ${cSpan};grid-row:${rStart} / span ${rSpan};">
            ${renderBlockHeaderHtml(block)}
            <div class="block-body">${renderBlockBodyHtml(block, sheet, activeClass)}</div>
          </section>`;
        })
        .join('\n');

      const mastheadHtml =
        page.pageNumber === 1
          ? `<header class="letterhead-banner">
              <div class="lh-left">
                <div class="lh-kicker">${escapeHtml(systemLabel)} · ${escapeHtml(activeClass)} · Custom Character Sheet</div>
                <h1 class="lh-title">${escapeHtml(sheet.name)}</h1>
              </div>
              <div class="lh-right">
                <div>US Letter (8.5&quot; × 11&quot;)</div>
                <div>Updated ${escapeHtml(sheet.updatedAt)}</div>
              </div>
            </header>`
          : `<header class="letterhead-continuation">
              <span class="lh-cont-title">${escapeHtml(sheet.name)}</span>
              <span class="lh-cont-meta">${escapeHtml(systemLabel)} · ${escapeHtml(activeClass)} · Page ${page.pageNumber} of ${page.totalPages}</span>
            </header>`;

      return `<article class="letter-page${page.pageNumber > 1 ? ' page-break' : ''}">
        ${mastheadHtml}
        <div class="sheet-grid">
          ${blocksHtml}
        </div>
        <footer class="letter-footer">
          <span>MythosForge · ${escapeHtml(sheet.name)}</span>
          <span>Page ${page.pageNumber} of ${page.totalPages}</span>
        </footer>
      </article>`;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(sheet.name)} — Printable Character Sheet</title>
  <style>
    @page {
      size: letter portrait;
      margin: 0.25in;
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #0f172a;
      font-family: "Manrope", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .letter-page {
      width: 8in;
      height: 10.5in;
      margin: 0 auto;
      padding: 18px 20px 14px;
      background: #ffffff;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .page-break {
      break-before: page;
      page-break-before: always;
    }
    .letterhead-banner {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 14px;
      margin-bottom: 10px;
      border: 1.5px solid #0f172a;
      border-bottom: 3px solid #b45309;
      border-radius: 6px;
      background: #f8fafc;
    }
    .lh-kicker {
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #475569;
    }
    .lh-title {
      margin: 2px 0 0;
      font-family: Georgia, "Times New Roman", serif;
      font-size: 18px;
      font-weight: 700;
      color: #0f172a;
    }
    .lh-right {
      text-align: right;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 9px;
      color: #475569;
      line-height: 1.4;
    }
    .letterhead-continuation {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 6px;
      margin-bottom: 10px;
      border-bottom: 1.5px solid #334155;
      font-size: 10px;
    }
    .lh-cont-title {
      font-family: Georgia, "Times New Roman", serif;
      font-weight: 700;
      color: #0f172a;
    }
    .lh-cont-meta {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 9px;
      color: #475569;
    }
    .sheet-grid {
      flex: 1;
      min-height: 0;
      display: grid;
      grid-template-columns: repeat(16, minmax(0, 1fr));
      grid-template-rows: repeat(${LETTER_QUARTER_ROWS_PER_PAGE}, ${LETTER_QUARTER_ROW_PX}px);
      gap: ${LETTER_QUARTER_GRID_GAP_PX}px;
    }
    .sheet-block {
      display: flex;
      flex-direction: column;
      min-width: 0;
      min-height: 0;
      background: #ffffff;
      border: 1.5px solid #1e293b;
      border-radius: 6px;
      overflow: hidden;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .block-header {
      flex-shrink: 0;
      padding: 4px 8px;
      background: #f1f5f9;
      border-bottom: 1px solid #cbd5e1;
      font-family: Georgia, "Times New Roman", serif;
      font-size: 10.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #0f172a;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .block-header-split {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .block-header-title {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .block-header-metrics {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: "Manrope", system-ui, sans-serif;
      font-size: 8.5px;
      font-weight: 700;
      text-transform: none;
      letter-spacing: 0;
      color: #334155;
      flex-shrink: 0;
    }
    .hdr-metric {
      display: inline-flex;
      align-items: center;
      gap: 3px;
    }
    .hdr-rule {
      display: inline-block;
      width: 22px;
      height: 9px;
      border-bottom: 1px solid #475569;
    }
    .block-body {
      flex: 1;
      min-height: 0;
      padding: 6px;
      overflow: hidden;
    }
    .block-stack {
      display: flex;
      flex-direction: column;
      gap: 5px;
      height: 100%;
    }
    .bubble-grid {
      display: grid;
      grid-auto-rows: minmax(14px, auto);
      gap: 4px;
    }
    .bubble-card {
      border: 1px solid #cbd5e1;
      border-radius: 4px;
      background: #f8fafc;
      padding: 3px 6px;
      min-width: 0;
      overflow: hidden;
    }
    .row-card {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 2px 5px;
      font-size: 9.5px;
      line-height: 1.25;
    }
    .skill-label-wrap {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      min-width: 0;
    }
    .prep-dot {
      display: inline-block;
      width: 8px;
      height: 8px;
      border-radius: 999px;
      border: 1px solid #334155;
      background: #ffffff;
      flex-shrink: 0;
    }
    .prep-dot.filled {
      background: #0f172a;
      border-color: #0f172a;
    }
    .cs-badge {
      display: inline-block;
      padding: 0 3px;
      border-radius: 999px;
      border: 1px solid #cbd5e1;
      font-size: 7px;
      font-weight: 700;
      color: #94a3b8;
    }
    .cs-badge.active {
      border-color: #b45309;
      background: #fef3c7;
      color: #78350f;
    }
    .armor-ac-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 2px 6px;
      border: 1px solid #fcd34d;
      border-radius: 4px;
      background: #fffbeb;
      font-size: 8.5px;
      color: #78350f;
    }
    .sub-block {
      border: 1px solid #cbd5e1;
      border-radius: 4px;
      background: #f8fafc;
      padding: 4px 6px;
    }
    .sub-block-title {
      font-size: 8.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #334155;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 2px;
      margin-bottom: 3px;
    }
    .sub-block-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 3px;
    }
    .sub-item {
      font-size: 8.5px;
      display: flex;
      align-items: baseline;
      gap: 4px;
    }
    .row-label {
      font-weight: 700;
      color: #334155;
      white-space: nowrap;
    }
    .row-value {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-weight: 700;
      color: #0f172a;
      white-space: nowrap;
    }
    .row-meta {
      font-size: 8px;
      color: #64748b;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 90px;
    }
    .ability-card {
      text-align: center;
      padding: 4px;
    }
    .ability-label {
      font-size: 8.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #475569;
    }
    .ability-score {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 13px;
      font-weight: 700;
      color: #0f172a;
    }
    .ability-mod {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10px;
      font-weight: 700;
      color: #9f1239;
    }
    .ability-blank {
      display: flex;
      justify-content: center;
      padding: 3px 6px;
    }
    .coin-card {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 9.5px;
    }
    .coin-pill {
      display: inline-block;
      min-width: 24px;
      text-align: center;
      padding: 1px 4px;
      border-radius: 3px;
      background: #e2e8f0;
      color: #0f172a;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 9px;
      font-weight: 700;
    }
    .coin-val {
      flex: 1;
      text-align: right;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-weight: 700;
    }
    .currency-notes {
      background: #fdfbf7;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .currency-notes-title {
      font-size: 8.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #64748b;
    }
    .spell-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
    }
    .spell-name-wrap {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-width: 0;
    }
    .spell-name {
      font-size: 9.5px;
      font-weight: 700;
      color: #0f172a;
    }
    .spell-dmg {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 8.5px;
      font-weight: 700;
      color: #9f1239;
    }
    .spell-meta {
      font-size: 8px;
      color: #64748b;
      margin-top: 1px;
    }
    .spell-blank-row {
      display: flex;
      align-items: flex-end;
      gap: 6px;
      font-size: 8.5px;
      color: #64748b;
    }
    .notes-text {
      font-size: 9.5px;
      line-height: 1.45;
      white-space: pre-wrap;
      color: #1e293b;
    }
    .writein-lines {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 10px;
      flex: 1;
      padding: 4px 0;
    }
    .writein-rule {
      border-bottom: 1px solid #94a3b8;
      height: 12px;
    }
    .writein-rule.dashed {
      border-bottom-style: dashed;
    }
    .inline-rule {
      display: inline-block;
      flex: 1;
      min-width: 32px;
      height: 11px;
      border-bottom: 1px solid #64748b;
    }
    .inline-rule.short { flex: 0 0 40px; min-width: 40px; }
    .inline-rule.tiny { flex: 0 0 28px; min-width: 28px; }
    .inline-rule.wide { flex: 2; }
    .inline-rule.med { flex: 1; max-width: 96px; }
    .inline-rule.dashed { border-bottom-style: dashed; }
    .letter-footer {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 8px;
      padding-top: 5px;
      border-top: 1px solid #cbd5e1;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 8.5px;
      color: #64748b;
    }
  </style>
</head>
<body>
  ${pagesHtml}
</body>
</html>`;
}

export function triggerCustomSheetPrint(
  sheet: CustomCharacterSheetTemplate,
  activeClass: string,
  pages: LetterSheetPage[],
  fallbackWindowPrint?: () => void
): Promise<{ ok: boolean; method: 'iframe' | 'window' }> {
  return new Promise((resolve) => {
    const html = buildPrintableCustomSheetHtml(sheet, activeClass, pages);

    try {
      const existing = document.getElementById('mythosforge-custom-sheet-print-frame');
      if (existing) existing.remove();

      const iframe = document.createElement('iframe');
      iframe.id = 'mythosforge-custom-sheet-print-frame';
      iframe.setAttribute('aria-hidden', 'true');
      iframe.style.position = 'fixed';
      iframe.style.right = '0';
      iframe.style.bottom = '0';
      iframe.style.width = '1px';
      iframe.style.height = '1px';
      iframe.style.border = '0';
      iframe.style.opacity = '0';
      iframe.style.pointerEvents = 'none';

      let cleanedUp = false;
      const cleanup = () => {
        if (cleanedUp) return;
        cleanedUp = true;
        window.setTimeout(() => {
          iframe.remove();
        }, 600);
      };

      const runIframePrint = () => {
        try {
          const win = iframe.contentWindow;
          if (!win) throw new Error('Print frame unavailable');
          win.addEventListener('afterprint', cleanup, { once: true });
          win.focus();
          win.print();
          window.setTimeout(cleanup, 30000);
          resolve({ ok: true, method: 'iframe' });
        } catch {
          cleanup();
          if (fallbackWindowPrint) {
            fallbackWindowPrint();
          } else {
            window.print();
          }
          resolve({ ok: true, method: 'window' });
        }
      };

      iframe.onload = () => {
        window.requestAnimationFrame(() => {
          window.setTimeout(runIframePrint, 60);
        });
      };

      iframe.srcdoc = html;
      document.body.appendChild(iframe);
    } catch {
      if (fallbackWindowPrint) {
        fallbackWindowPrint();
      } else {
        window.print();
      }
      resolve({ ok: true, method: 'window' });
    }
  });
}

export function downloadPrintableSheetHtml(
  sheet: CustomCharacterSheetTemplate,
  activeClass: string,
  pages: LetterSheetPage[]
): void {
  const html = buildPrintableCustomSheetHtml(sheet, activeClass, pages);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${sheet.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'custom-sheet'}-letter.html`;
  a.click();
  URL.revokeObjectURL(url);
}
