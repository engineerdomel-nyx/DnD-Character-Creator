import type {
  CampaignMapFolio,
  CampaignModuleBook,
  CampaignModuleEntry,
  GameSystem,
  MapFolioLayoutPreset,
  TacticalMap,
  TerrainType,
} from '../types/ttrpg.ts';

export type ModuleCompatibilityFilter = 'all' | 'exclusive' | 'cross-edition';

export interface SearchCampaignModulesOptions {
  system: GameSystem;
  query?: string;
  compatibility?: ModuleCompatibilityFilter;
}

/**
 * Returns true if the campaign module can be played under the specified edition.
 * - Edition-exclusive modules only match their single edition.
 * - Cross-edition modules match every edition listed in `supportedSystems`.
 */
export function isModuleCompatibleWithSystem(
  mod: CampaignModuleEntry,
  system: GameSystem
): boolean {
  return mod.supportedSystems.includes(system);
}

/**
 * Returns true when a campaign module supports 2 or more editions.
 */
export function isCrossEditionModule(mod: CampaignModuleEntry): boolean {
  return mod.supportedSystems.length > 1;
}

/**
 * Searches campaign modules strictly scoped to the selected campaign edition.
 * Never returns modules that do not support `options.system`.
 * Also searches inside multi-book volume titles and associated Map Folio titles.
 */
export function searchCampaignModules(
  modules: CampaignModuleEntry[],
  options: SearchCampaignModulesOptions
): CampaignModuleEntry[] {
  const { system, query = '', compatibility = 'all' } = options;
  const normalizedQuery = query.trim().toLowerCase();

  return modules
    .filter((mod) => {
      if (!isModuleCompatibleWithSystem(mod, system)) {
        return false;
      }
      if (compatibility === 'exclusive' && isCrossEditionModule(mod)) {
        return false;
      }
      if (compatibility === 'cross-edition' && !isCrossEditionModule(mod)) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const bookTerms = (mod.books ?? []).flatMap((b) => [b.title, b.summary]);
      const folioTerms = (mod.mapFolios ?? []).flatMap((f) => [
        f.title,
        f.description,
        ...f.maps.flatMap((m) => [m.name, m.description]),
      ]);
      const haystack = [
        mod.title,
        mod.publisher,
        mod.setting,
        mod.levelRange,
        mod.summary,
        ...mod.tags,
        ...bookTerms,
        ...folioTerms,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    })
    .sort((a, b) => {
      if (normalizedQuery) {
        const aTitle = a.title.toLowerCase();
        const bTitle = b.title.toLowerCase();
        const aScore =
          aTitle === normalizedQuery
            ? 0
            : aTitle.startsWith(normalizedQuery)
              ? 1
              : aTitle.includes(normalizedQuery)
                ? 2
                : 3;
        const bScore =
          bTitle === normalizedQuery
            ? 0
            : bTitle.startsWith(normalizedQuery)
              ? 1
              : bTitle.includes(normalizedQuery)
                ? 2
                : 3;
        if (aScore !== bScore) return aScore - bScore;
      }
      return a.title.localeCompare(b.title);
    });
}

export function getModuleById(
  modules: CampaignModuleEntry[],
  moduleId?: string
): CampaignModuleEntry | undefined {
  if (!moduleId) return undefined;
  return modules.find((m) => m.id === moduleId);
}

export function getCompatibleModuleCounts(
  modules: CampaignModuleEntry[],
  system: GameSystem
): { total: number; exclusive: number; crossEdition: number } {
  let total = 0;
  let exclusive = 0;
  let crossEdition = 0;
  for (const mod of modules) {
    if (!isModuleCompatibleWithSystem(mod, system)) continue;
    total += 1;
    if (isCrossEditionModule(mod)) {
      crossEdition += 1;
    } else {
      exclusive += 1;
    }
  }
  return { total, exclusive, crossEdition };
}

export function cloneModuleBooksForCampaign(
  mod: CampaignModuleEntry
): CampaignModuleBook[] {
  return (mod.books ?? []).map((b) => ({
    volumeNumber: b.volumeNumber,
    title: b.title,
    levelRange: b.levelRange,
    summary: b.summary,
    keyLocations: b.keyLocations ? [...b.keyLocations] : undefined,
    completed: false,
  }));
}

export function cloneModuleMapFoliosForCampaign(
  mod: CampaignModuleEntry
): CampaignMapFolio[] {
  return (mod.mapFolios ?? []).map((folio) => ({
    id: folio.id,
    title: folio.title,
    publisher: folio.publisher ?? mod.publisher,
    description: folio.description,
    maps: folio.maps.map((m) => ({ ...m })),
  }));
}

/**
 * Deterministically generates tactical terrain layout for a Map Folio battlemap
 * based on its architectural/environmental preset using valid TerrainType cells.
 */
export function buildTerrainFromFolioPreset(
  preset: MapFolioLayoutPreset,
  cols: number,
  rows: number
): Record<string, TerrainType> {
  const terrain: Record<string, TerrainType> = {};
  const set = (x: number, y: number, t: TerrainType) => {
    if (x >= 0 && x < cols && y >= 0 && y < rows) {
      terrain[`${x},${y}`] = t;
    }
  };
  const midX = Math.floor(cols / 2);
  const midY = Math.floor(rows / 2);

  if (preset === 'dungeon' || preset === 'dungeon-vault' || preset === 'crypt') {
    for (let x = 0; x < cols; x++) {
      set(x, 0, 'wall');
      set(x, rows - 1, 'wall');
    }
    for (let y = 0; y < rows; y++) {
      set(0, y, 'wall');
      set(cols - 1, y, 'wall');
    }
    const dividerX = Math.max(3, Math.floor(cols / 3));
    for (let y = 1; y < rows - 1; y++) {
      if (y === midY || y === midY - 1) {
        set(dividerX, y, 'door');
      } else {
        set(dividerX, y, 'wall');
      }
    }
    set(midX + 2, Math.max(2, midY - 3), 'pillar');
    set(midX + 2, Math.min(rows - 3, midY + 3), 'pillar');
    set(cols - 4, Math.max(2, midY - 3), 'pillar');
    set(cols - 4, Math.min(rows - 3, midY + 3), 'pillar');
    if (preset === 'crypt') {
      set(cols - 3, midY, 'hazard');
      set(midX, midY, 'pit');
      set(midX + 3, midY - 1, 'difficult');
    } else {
      set(cols - 3, midY, 'locked-door');
      set(midX + 1, midY, 'pit');
    }
  } else if (preset === 'keep' || preset === 'fortress-keep') {
    for (let x = 1; x < cols - 1; x++) {
      if (Math.abs(x - midX) <= 1) {
        set(x, rows - 2, 'door');
      } else {
        set(x, rows - 2, 'wall');
      }
      set(x, 1, 'wall');
    }
    for (let y = 1; y < rows - 1; y++) {
      set(1, y, 'wall');
      set(cols - 2, y, 'wall');
    }
    set(4, 4, 'pillar');
    set(cols - 5, 4, 'pillar');
    set(4, rows - 5, 'pillar');
    set(cols - 5, rows - 5, 'pillar');
    set(midX, 3, 'hazard');
    set(midX - 2, 3, 'pillar');
    set(midX + 2, 3, 'pillar');
  } else if (preset === 'temple' || preset === 'sanctum-temple') {
    for (let x = 0; x < cols; x++) {
      set(x, 0, 'wall');
      set(x, rows - 1, 'wall');
    }
    for (let y = 0; y < rows; y++) {
      set(0, y, 'wall');
      set(cols - 1, y, 'wall');
    }
    set(midX, rows - 1, 'door');
    for (let x = 4; x <= cols - 5; x += 3) {
      set(x, 3, 'pillar');
      set(x, rows - 4, 'pillar');
    }
    set(midX, Math.max(2, Math.floor(rows / 3)), 'hazard');
    set(midX - 2, Math.max(2, Math.floor(rows / 3)), 'pillar');
    set(midX + 2, Math.max(2, Math.floor(rows / 3)), 'pillar');
    set(midX, midY + 1, 'difficult');
  } else if (preset === 'cavern' || preset === 'cavern-lair') {
    for (let x = 0; x < cols; x++) {
      set(x, 0, 'boulder');
      set(x, rows - 1, 'boulder');
    }
    for (let y = 0; y < rows; y++) {
      set(0, y, 'boulder');
      set(cols - 1, y, 'boulder');
    }
    for (let x = 2; x < cols - 2; x++) {
      if (x === midX || x === midX + 1) continue;
      const streamY = Math.min(rows - 3, Math.max(2, midY + (x % 4 === 0 ? 1 : 0)));
      set(x, streamY, 'water');
    }
    set(4, 3, 'boulder');
    set(cols - 5, 4, 'boulder');
    set(6, rows - 4, 'difficult');
    set(cols - 4, rows - 3, 'pit');
  } else if (preset === 'ship' || preset === 'ship-deck') {
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        if (y <= 1 || y >= rows - 2 || x <= 1 || x >= cols - 2) {
          set(x, y, 'water');
        }
      }
    }
    for (let x = 2; x < cols - 2; x++) {
      set(x, 2, 'wall');
      set(x, rows - 3, 'wall');
    }
    set(midX, 2, 'door');
    set(midX, rows - 3, 'door');
    set(Math.floor(cols / 3), midY, 'pillar');
    set(Math.floor((cols * 2) / 3), midY, 'pillar');
    set(cols - 4, midY, 'difficult');
  } else if (preset === 'urban' || preset === 'city-street') {
    for (let x = 1; x <= 6; x++) {
      set(x, 1, 'wall');
      set(x, 5, 'wall');
    }
    for (let y = 1; y <= 5; y++) {
      set(1, y, 'wall');
      set(6, y, 'wall');
    }
    set(4, 5, 'door');
    for (let x = cols - 7; x <= cols - 2; x++) {
      set(x, rows - 6, 'wall');
      set(x, rows - 2, 'wall');
    }
    for (let y = rows - 6; y <= rows - 2; y++) {
      set(cols - 7, y, 'wall');
      set(cols - 2, y, 'wall');
    }
    set(cols - 5, rows - 6, 'door');
    set(midX, midY, 'hazard');
    set(midX - 1, midY - 1, 'difficult');
    set(midX + 1, midY + 1, 'difficult');
  } else if (preset === 'arena') {
    for (let x = 0; x < cols; x++) {
      set(x, 0, 'wall');
      set(x, rows - 1, 'wall');
    }
    for (let y = 0; y < rows; y++) {
      set(0, y, 'wall');
      set(cols - 1, y, 'wall');
    }
    set(0, midY, 'door');
    set(cols - 1, midY, 'door');
    set(Math.floor(cols / 4), Math.floor(rows / 3), 'pillar');
    set(Math.floor((cols * 3) / 4), Math.floor(rows / 3), 'pillar');
    set(Math.floor(cols / 4), Math.floor((rows * 2) / 3), 'pillar');
    set(Math.floor((cols * 3) / 4), Math.floor((rows * 2) / 3), 'pillar');
    set(midX, midY, 'pit');
  } else {
    // wilderness / wilderness-camp
    for (let x = 1; x < cols - 1; x++) {
      if (x % 3 === 0) set(x, 1, 'tree');
      if (x % 4 === 1) set(x, rows - 2, 'tree');
    }
    for (let y = 0; y < rows; y++) {
      if (y === midY || y === midY - 1) continue;
      set(midX + (y % 3 === 0 ? 1 : 0), y, 'water');
    }
    set(3, midY - 2, 'tree');
    set(cols - 4, midY + 2, 'boulder');
    set(5, midY + 1, 'difficult');
    set(midX - 3, midY, 'hazard');
  }

  return terrain;
}

/**
 * Generates ready-to-play TacticalMap records for all maps contained in a
 * published campaign module's associated Map Folio books.
 */
export function buildTacticalMapsFromModule(
  mod: CampaignModuleEntry,
  campaignId: string,
  timestamp = new Date().toISOString()
): TacticalMap[] {
  const folios = mod.mapFolios ?? [];
  const maps: TacticalMap[] = [];
  let idx = 0;
  for (const folio of folios) {
    for (const folioMap of folio.maps) {
      idx += 1;
      const slug =
        folioMap.id ??
        folioMap.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '')
          .slice(0, 28);
      maps.push({
        id: `map-folio-${campaignId}-${slug}-${idx}`,
        campaignId,
        name: folioMap.name,
        description: `${folio.title} — ${folioMap.description}`,
        gridCols: folioMap.gridCols,
        gridRows: folioMap.gridRows,
        terrain: buildTerrainFromFolioPreset(
          folioMap.layoutPreset,
          folioMap.gridCols,
          folioMap.gridRows
        ),
        visibleToPlayers: false,
        stagedMonsters: [],
        updatedAt: timestamp,
      });
    }
  }
  return maps;
}
