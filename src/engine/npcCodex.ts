import type {
  GameSystem,
  NpcCodexEntry,
  NpcRoleCategory,
  StagedMonsterEntry,
} from '../types/ttrpg.ts';

export interface NpcCodexFilter {
  query?: string;
  system?: GameSystem | 'all';
  sourceBook?: string;
  role?: NpcRoleCategory | 'all';
}

export function getNpcBooksForSystem(
  entries: NpcCodexEntry[],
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

export function getNpcRoles(entries: NpcCodexEntry[]): NpcRoleCategory[] {
  const roles = new Set<NpcRoleCategory>();
  for (const entry of entries) {
    roles.add(entry.role);
  }
  return Array.from(roles).sort((a, b) => a.localeCompare(b)) as NpcRoleCategory[];
}

export function searchNpcCodex(
  entries: NpcCodexEntry[],
  filter: NpcCodexFilter = {}
): NpcCodexEntry[] {
  const query = (filter.query ?? '').trim().toLowerCase();
  const system = filter.system ?? 'all';
  const sourceBook = filter.sourceBook ?? 'all';
  const role = filter.role ?? 'all';

  const matches = entries.filter((entry) => {
    if (system !== 'all' && entry.system !== system) return false;
    if (sourceBook !== 'all' && entry.sourceBook !== sourceBook) return false;
    if (role !== 'all' && entry.role !== role) return false;
    if (query) {
      const hay = [
        entry.name,
        entry.sourceBook,
        entry.role,
        entry.disposition,
        entry.crOrLevel,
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
      const aRank =
        aName === query ? 0 : aName.startsWith(query) ? 1 : aName.includes(query) ? 2 : 3;
      const bRank =
        bName === query ? 0 : bName.startsWith(query) ? 1 : bName.includes(query) ? 2 : 3;
      if (aRank !== bRank) return aRank - bRank;
    }
    if (a.crSort !== b.crSort) return a.crSort - b.crSort;
    return a.name.localeCompare(b.name);
  });
}

/**
 * Converts an NPC Codex entry into a StagedMonsterEntry (`entryKind: 'npc'`)
 * so NPCs seamlessly work with On Deck staging, Map Editor, and Combat Table placement.
 */
export function toStagedNpc(
  entry: NpcCodexEntry,
  quantity = 1
): StagedMonsterEntry {
  return {
    monsterId: entry.id,
    name: entry.name,
    system: entry.system,
    sourceBook: entry.sourceBook,
    crOrLevel: entry.crOrLevel,
    creatureType: 'Humanoid',
    entryKind: 'npc',
    npcRole: entry.role,
    size: entry.size,
    sizeSquares: entry.sizeSquares,
    ac: entry.ac,
    hpMax: entry.hpMax,
    initMod: entry.initMod,
    speed: typeof entry.speed === 'number' ? `${entry.speed} ft.` : entry.speed,
    color: entry.color,
    summary: entry.summary,
    actionsSummary: entry.actionsSummary,
    quantity: Math.max(1, Math.round(quantity)),
  };
}
