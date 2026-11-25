export type WorkspaceTab = 'sheet' | 'dm' | 'rules' | 'options';
export type DmSectionTab = 'combat' | 'map-editor' | 'campaigns' | 'homebrew';

export interface ParsedShareLinkState {
  rawSearch: string;
  rawHash: string;
  source: 'search' | 'hash' | 'none';
  params: {
    join: string | null;
    room: string | null;
    tab: string | null;
    user: string | null;
    role: string | null;
  };
  allEntries: Array<{ key: string; value: string }>;
  resolved: {
    tab: WorkspaceTab;
    dmSection: DmSectionTab;
    roomId: string;
    role: 'GM' | 'Player';
    reason: string;
  };
}

function getCaseInsensitiveParam(
  params: URLSearchParams,
  candidates: string[]
): string | null {
  for (const name of candidates) {
    const direct = params.get(name);
    if (direct !== null && direct.trim() !== '') {
      return direct.trim();
    }
  }
  const lowerCandidates = new Set(candidates.map((c) => c.toLowerCase()));
  for (const [key, value] of params.entries()) {
    if (lowerCandidates.has(key.toLowerCase()) && value.trim() !== '') {
      return value.trim();
    }
  }
  return null;
}

function extractHashQueryString(rawHash: string): string {
  const trimmed = rawHash.trim();
  if (!trimmed) return '';
  const withoutHash = trimmed.startsWith('#') ? trimmed.slice(1) : trimmed;
  const qIndex = withoutHash.indexOf('?');
  if (qIndex >= 0) {
    return withoutHash.slice(qIndex + 1);
  }
  if (withoutHash.includes('=')) {
    return withoutHash;
  }
  return '';
}

/**
 * Parses URLSearchParams from window.location.search (falling back to hash params
 * if an auth redirect or iframe wrapper relocates query strings into the hash)
 * and deterministically resolves initial workspace tab, DM sub-section, room ID, and role.
 */
export function parseShareLinkParams(
  rawSearch = '',
  rawHash = ''
): ParsedShareLinkState {
  const searchParams = new URLSearchParams(rawSearch);
  const hashQuery = extractHashQueryString(rawHash);
  const hashParams = new URLSearchParams(hashQuery);

  const searchEntries = Array.from(searchParams.entries()).map(([key, value]) => ({
    key,
    value,
  }));
  const hashEntries = Array.from(hashParams.entries()).map(([key, value]) => ({
    key,
    value,
  }));

  const hasSearch = searchEntries.length > 0;
  const hasHashParams = hashEntries.length > 0;
  const source: 'search' | 'hash' | 'none' = hasSearch
    ? 'search'
    : hasHashParams
      ? 'hash'
      : 'none';

  // Merge search + hash (query string takes priority over hash fallback)
  const merged = new URLSearchParams(hashParams);
  for (const [k, v] of searchParams.entries()) {
    merged.set(k, v);
  }

  const allEntries = Array.from(merged.entries()).map(([key, value]) => ({
    key,
    value,
  }));

  const join = getCaseInsensitiveParam(merged, ['join', 'campaign', 'code']);
  const room = getCaseInsensitiveParam(merged, ['room']);
  const tabRaw = getCaseInsensitiveParam(merged, ['tab']);
  const user = getCaseInsensitiveParam(merged, ['user']);
  const roleRaw = getCaseInsensitiveParam(merged, ['role']);

  const normalizedTab = tabRaw ? tabRaw.toLowerCase() : null;

  let resolvedTab: WorkspaceTab = 'sheet';
  let resolvedDmSection: DmSectionTab = 'combat';
  let reason = 'Default landing route (no join or tab query parameter)';

  if (join) {
    resolvedTab = 'options';
    resolvedDmSection = 'combat';
    reason = `Detected "join=${join}" parameter — routed to Options & Join Campaign as Player`;
  } else if (normalizedTab === 'combat') {
    resolvedTab = 'dm';
    resolvedDmSection = 'combat';
    reason = 'Detected "tab=combat" — routed to Dungeon Master → Combat Table';
  } else if (normalizedTab === 'map-editor') {
    resolvedTab = 'dm';
    resolvedDmSection = 'map-editor';
    reason = 'Detected "tab=map-editor" — routed to Dungeon Master → Map Editor';
  } else if (normalizedTab === 'campaigns') {
    resolvedTab = 'dm';
    resolvedDmSection = 'campaigns';
    reason = 'Detected "tab=campaigns" — routed to Dungeon Master → Campaigns';
  } else if (normalizedTab === 'homebrew') {
    resolvedTab = 'dm';
    resolvedDmSection = 'homebrew';
    reason = 'Detected "tab=homebrew" — routed to Dungeon Master → Homebrew Studio';
  } else if (normalizedTab === 'dm') {
    resolvedTab = 'dm';
    resolvedDmSection = 'combat';
    reason = 'Detected "tab=dm" — routed to Dungeon Master Area';
  } else if (normalizedTab === 'rules') {
    resolvedTab = 'rules';
    resolvedDmSection = 'combat';
    reason = 'Detected "tab=rules" — routed to Official Rules Compendium';
  } else if (normalizedTab === 'options') {
    resolvedTab = 'options';
    resolvedDmSection = 'combat';
    reason = 'Detected "tab=options" — routed to Options & Join Campaign';
  } else if (normalizedTab === 'sheet') {
    resolvedTab = 'sheet';
    resolvedDmSection = 'combat';
    reason = 'Detected "tab=sheet" — routed to Character Sheet';
  } else if (normalizedTab) {
    resolvedTab = 'sheet';
    resolvedDmSection = 'combat';
    reason = `Unrecognized "tab=${tabRaw}" — fell back safely to Character Sheet`;
  }

  const resolvedRoomId = room || 'table-alpha';
  const resolvedRole: 'GM' | 'Player' =
    join || roleRaw?.toLowerCase() === 'player' ? 'Player' : 'GM';

  return {
    rawSearch,
    rawHash,
    source,
    params: {
      join,
      room,
      tab: tabRaw,
      user,
      role: roleRaw,
    },
    allEntries,
    resolved: {
      tab: resolvedTab,
      dmSection: resolvedDmSection,
      roomId: resolvedRoomId,
      role: resolvedRole,
      reason,
    },
  };
}

export function readWindowShareLinkParams(): ParsedShareLinkState {
  if (typeof window === 'undefined') {
    return parseShareLinkParams('', '');
  }
  return parseShareLinkParams(window.location.search, window.location.hash);
}
