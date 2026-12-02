import type {
  CreatureType,
  GameSystem,
  MapToken,
  MonsterCodexEntry,
  StagedMonsterEntry,
  TerrainType,
} from '../types/ttrpg.ts';

export interface MonsterCodexFilter {
  query?: string;
  system?: GameSystem | 'all';
  sourceBook?: string;
  creatureType?: CreatureType | 'all';
}

const BLOCKING_TERRAIN: Set<TerrainType> = new Set([
  'wall',
  'locked-door',
  'pillar',
  'boulder',
  'pit',
]);

export function getCodexBooksForSystem(
  entries: MonsterCodexEntry[],
  system: GameSystem | 'all' = 'all'
): string[] {
  const books = new Set<string>();
  for (const entry of entries) {
    if (system === 'all' || entry.system === system) {
      books.add(entry.sourceBook);
    }
  }
  return Array.from(books).sort((a, b) => a.localeCompare(b));
}

export function getCreatureTypes(entries: MonsterCodexEntry[]): CreatureType[] {
  const types = new Set<CreatureType>();
  for (const entry of entries) {
    types.add(entry.creatureType);
  }
  return Array.from(types).sort((a, b) => a.localeCompare(b)) as CreatureType[];
}

export function searchMonsterCodex(
  entries: MonsterCodexEntry[],
  filter: MonsterCodexFilter = {}
): MonsterCodexEntry[] {
  const query = (filter.query ?? '').trim().toLowerCase();
  const system = filter.system ?? 'all';
  const sourceBook = filter.sourceBook ?? 'all';
  const creatureType = filter.creatureType ?? 'all';

  const matches = entries.filter((entry) => {
    if (system !== 'all' && entry.system !== system) return false;
    if (sourceBook !== 'all' && entry.sourceBook !== sourceBook) return false;
    if (creatureType !== 'all' && entry.creatureType !== creatureType) return false;
    if (query) {
      const hay = [
        entry.name,
        entry.sourceBook,
        entry.creatureType,
        entry.crOrLevel,
        entry.size,
        entry.summary,
        entry.actionsSummary,
        ...entry.tags,
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  return matches.sort((a, b) => {
    if (query) {
      const aName = a.name.toLowerCase();
      const bName = b.name.toLowerCase();
      const aExact = aName === query ? 0 : aName.startsWith(query) ? 1 : aName.includes(query) ? 2 : 3;
      const bExact = bName === query ? 0 : bName.startsWith(query) ? 1 : bName.includes(query) ? 2 : 3;
      if (aExact !== bExact) return aExact - bExact;
    }
    if (a.crSort !== b.crSort) return a.crSort - b.crSort;
    return a.name.localeCompare(b.name);
  });
}

export function toStagedMonster(
  entry: MonsterCodexEntry,
  quantity = 1
): StagedMonsterEntry {
  return {
    monsterId: entry.id,
    name: entry.name,
    system: entry.system,
    sourceBook: entry.sourceBook,
    crOrLevel: entry.crOrLevel,
    creatureType: entry.creatureType,
    size: entry.size,
    sizeSquares: entry.sizeSquares,
    ac: entry.ac,
    hpMax: entry.hpMax,
    initMod: entry.initMod,
    speed: entry.speed,
    color: entry.color,
    summary: entry.summary,
    actionsSummary: entry.actionsSummary,
    quantity: Math.max(1, Math.round(quantity)),
  };
}

export function addMonsterToOnDeck(
  list: StagedMonsterEntry[],
  entry: MonsterCodexEntry | StagedMonsterEntry,
  delta = 1
): StagedMonsterEntry[] {
  const staged =
    'monsterId' in entry
      ? { ...entry, quantity: Math.max(1, Math.round(delta)) }
      : toStagedMonster(entry, delta);
  const idx = list.findIndex((item) => item.monsterId === staged.monsterId);
  if (idx === -1) {
    return [...list, staged];
  }
  return list.map((item, i) =>
    i === idx ? { ...item, quantity: Math.min(24, item.quantity + Math.max(1, Math.round(delta))) } : item
  );
}

export function updateOnDeckQuantity(
  list: StagedMonsterEntry[],
  monsterId: string,
  delta: number
): StagedMonsterEntry[] {
  return list
    .map((item) =>
      item.monsterId === monsterId
        ? { ...item, quantity: Math.min(24, item.quantity + delta) }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeMonsterFromOnDeck(
  list: StagedMonsterEntry[],
  monsterId: string
): StagedMonsterEntry[] {
  return list.filter((item) => item.monsterId !== monsterId);
}

export function mergeOnDeckLists(
  existing: StagedMonsterEntry[] = [],
  incoming: StagedMonsterEntry[] = []
): StagedMonsterEntry[] {
  const byId = new Map<string, StagedMonsterEntry>();
  for (const item of existing) {
    if (item.quantity > 0) byId.set(item.monsterId, { ...item });
  }
  for (const item of incoming) {
    if (item.quantity > 0) {
      byId.set(item.monsterId, { ...item });
    }
  }
  return Array.from(byId.values());
}

export function totalOnDeckCount(list: StagedMonsterEntry[] = []): number {
  return list.reduce((sum, item) => sum + Math.max(0, item.quantity), 0);
}

function isFootprintFree(
  x: number,
  y: number,
  sizeSquares: number,
  tokens: MapToken[],
  terrain: Record<string, TerrainType>,
  gridCols: number,
  gridRows: number
): boolean {
  if (x < 0 || y < 0 || x + sizeSquares > gridCols || y + sizeSquares > gridRows) {
    return false;
  }
  for (let dx = 0; dx < sizeSquares; dx++) {
    for (let dy = 0; dy < sizeSquares; dy++) {
      const cellTerrain = terrain[`${x + dx},${y + dy}`];
      if (cellTerrain && BLOCKING_TERRAIN.has(cellTerrain)) return false;
    }
  }
  for (const tok of tokens) {
    const overlapsX = x < tok.x + tok.sizeSquares && x + sizeSquares > tok.x;
    const overlapsY = y < tok.y + tok.sizeSquares && y + sizeSquares > tok.y;
    if (overlapsX && overlapsY) return false;
  }
  return true;
}

export function findOpenGridCoord(
  tokens: MapToken[],
  terrain: Record<string, TerrainType>,
  gridCols: number,
  gridRows: number,
  sizeSquares: number,
  preferred?: { x: number; y: number }
): { x: number; y: number } {
  const maxX = Math.max(0, gridCols - sizeSquares);
  const maxY = Math.max(0, gridRows - sizeSquares);

  if (preferred) {
    return {
      x: Math.max(0, Math.min(maxX, Math.round(preferred.x))),
      y: Math.max(0, Math.min(maxY, Math.round(preferred.y))),
    };
  }

  // Search outward from upper-center enemy zone so foes naturally deploy facing the party
  const anchorX = Math.min(maxX, Math.max(1, Math.floor(gridCols / 2) - Math.floor(sizeSquares / 2)));
  const anchorY = Math.min(maxY, Math.max(1, Math.floor(gridRows / 3)));

  if (isFootprintFree(anchorX, anchorY, sizeSquares, tokens, terrain, gridCols, gridRows)) {
    return { x: anchorX, y: anchorY };
  }

  const maxRadius = Math.max(gridCols, gridRows);
  for (let r = 1; r <= maxRadius; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
        const cx = anchorX + dx;
        const cy = anchorY + dy;
        if (isFootprintFree(cx, cy, sizeSquares, tokens, terrain, gridCols, gridRows)) {
          return { x: cx, y: cy };
        }
      }
    }
  }

  return { x: anchorX, y: anchorY };
}

export function buildTokenFromStagedMonster(
  monster: Pick<
    StagedMonsterEntry,
    'monsterId' | 'name' | 'system' | 'sizeSquares' | 'color' | 'hpMax' | 'ac' | 'initMod'
  >,
  existingTokens: MapToken[],
  terrain: Record<string, TerrainType>,
  gridCols: number,
  gridRows: number,
  preferredCoord?: { x: number; y: number },
  roomSystem?: GameSystem
): MapToken {
  const effectiveSystem = roomSystem ?? monster.system;
  const escapedName = monster.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const namePattern = new RegExp(`^${escapedName}(?:\\s+#?(\\d+))?$`, 'i');
  const matchingExisting = existingTokens.filter((t) => namePattern.test(t.name.trim()));

  let displayName = monster.name;
  if (matchingExisting.length > 0) {
    const usedNums = new Set<number>();
    for (const tok of matchingExisting) {
      const m = tok.name.trim().match(namePattern);
      usedNums.add(m && m[1] ? Number(m[1]) : 1);
    }
    let nextNum = 2;
    while (usedNums.has(nextNum)) nextNum++;
    displayName = `${monster.name} ${nextNum}`;
  }

  const coord = findOpenGridCoord(
    existingTokens,
    terrain,
    gridCols,
    gridRows,
    monster.sizeSquares,
    preferredCoord
  );

  const maxActions = effectiveSystem === 'pf2e' ? 3 : 1;

  return {
    id: `tok-codex-${monster.monsterId}-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    name: displayName,
    kind: 'npc',
    system: effectiveSystem,
    x: coord.x,
    y: coord.y,
    sizeSquares: monster.sizeSquares,
    color: monster.color,
    hpCurrent: monster.hpMax,
    hpMax: monster.hpMax,
    ac: monster.ac,
    initiative: 10 + monster.initMod,
    initMod: monster.initMod,
    actionsRemaining: maxActions,
    maxActions,
    conditions: [],
  };
}
