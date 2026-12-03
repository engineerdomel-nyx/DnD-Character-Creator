import crypto from 'node:crypto';
import { isSafeUid } from '../server/auth.ts';
import {
  buildCampaignDmPrivatePayload,
  buildCampaignFirestorePayload,
  buildCharacterFirestorePayload,
  buildCombatRoomFirestorePayload,
  buildHomebrewFirestorePayload,
  buildTacticalMapFirestorePayload,
  clampString,
  dedupeBoundedUids,
  generateInviteCode,
  normalizeInviteCode,
  sanitizeFirestoreId,
  stripUndefinedDeep,
} from '../services/firestorePayloads.ts';
import type {
  Campaign,
  CharacterSheet,
  CombatRoomState,
  HomebrewEntry,
  TacticalMap,
} from '../types/ttrpg.ts';
import type {
  ConflictPolicy,
  EntityMigrationSummary,
  IntegrityCheckItem,
  IntegrityValidationResult,
  LegacyCustomSheetRecord,
  LegacyJsonBundle,
  LegacyPdfManifestEntry,
  MigrationEntityType,
  MigrationFailure,
  MigrationPlan,
  MigrationReport,
  MigrationTargetStore,
  MigrationWarning,
  PlannedDocumentWrite,
  RollbackExecutionResult,
  RollbackManifest,
  RollbackOperation,
  UnresolvedRecord,
} from './types.ts';

const ALL_ENTITY_TYPES: readonly MigrationEntityType[] = [
  'character',
  'campaign',
  'map',
  'combatRoom',
  'homebrew',
  'customSheet',
  'sourcebookPdf',
];

function emptyEntityCounts(): Record<MigrationEntityType, number> {
  return {
    character: 0,
    campaign: 0,
    map: 0,
    combatRoom: 0,
    homebrew: 0,
    customSheet: 0,
    sourcebookPdf: 0,
  };
}

/**
 * Produces deterministic canonical JSON serialization (recursively sorted keys)
 * so SHA-256 content hashes remain identical regardless of property order.
 */
export function canonicalizeValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => canonicalizeValue(item));
  }
  if (value && typeof value === 'object') {
    const proto = Object.getPrototypeOf(value);
    if (proto === Object.prototype || proto === null) {
      const sorted: Record<string, unknown> = {};
      for (const key of Object.keys(value as Record<string, unknown>).sort()) {
        const val = (value as Record<string, unknown>)[key];
        if (val !== undefined) {
          sorted[key] = canonicalizeValue(val);
        }
      }
      return sorted;
    }
  }
  return value;
}

const VOLATILE_TIMESTAMP_KEYS = new Set(['createdAt', 'updatedAt', '_migrationContentHash']);

export function computePayloadHash(payload: Record<string, unknown>): string {
  const withoutTimestamps: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(payload)) {
    if (!VOLATILE_TIMESTAMP_KEYS.has(k) && v !== undefined) {
      withoutTimestamps[k] = v;
    }
  }
  const serialized = JSON.stringify(canonicalizeValue(withoutTimestamps));
  return crypto.createHash('sha256').update(serialized, 'utf-8').digest('hex');
}

/**
 * Parses a legacy MythosForge JSON database object (or browser localStorage export)
 * into a normalized LegacyJsonBundle without dropping or mutating source records.
 */
export function parseLegacyJsonBundle(
  raw: Record<string, unknown>,
  sourceLabel = 'legacy-json'
): LegacyJsonBundle {
  const characters = Array.isArray(raw.characters)
    ? (raw.characters as CharacterSheet[])
    : [];
  const campaigns = Array.isArray(raw.campaigns)
    ? (raw.campaigns as Campaign[])
    : [];
  const maps = Array.isArray(raw.maps) ? (raw.maps as TacticalMap[]) : [];

  let combatRooms: CombatRoomState[] = [];
  if (Array.isArray(raw.combatRooms)) {
    combatRooms = raw.combatRooms as CombatRoomState[];
  } else if (Array.isArray(raw.rooms)) {
    combatRooms = raw.rooms as CombatRoomState[];
  } else if (raw.rooms && typeof raw.rooms === 'object') {
    combatRooms = Object.values(raw.rooms as Record<string, CombatRoomState>);
  } else if (raw.combatRooms && typeof raw.combatRooms === 'object') {
    combatRooms = Object.values(raw.combatRooms as Record<string, CombatRoomState>);
  }

  const homebrew = Array.isArray(raw.homebrew)
    ? (raw.homebrew as HomebrewEntry[])
    : [];

  const customSheetsRaw =
    raw.customSheets ?? raw.tome_custom_sheets ?? raw.savedCustomSheets;
  const customSheets = Array.isArray(customSheetsRaw)
    ? (customSheetsRaw as LegacyCustomSheetRecord[])
    : [];

  const sourcebookPdfs: LegacyPdfManifestEntry[] = [];
  if (Array.isArray(raw.sourcebookPdfs)) {
    for (const item of raw.sourcebookPdfs as LegacyPdfManifestEntry[]) {
      if (item && typeof item === 'object') sourcebookPdfs.push(item);
    }
  } else if (raw.pdfManifest && typeof raw.pdfManifest === 'object') {
    for (const [bookId, meta] of Object.entries(
      raw.pdfManifest as Record<string, Record<string, unknown>>
    )) {
      if (meta && typeof meta === 'object') {
        sourcebookPdfs.push({
          bookId,
          fileName: String(meta.fileName || `${bookId}.pdf`),
          sizeBytes: Number(meta.sizeBytes) || 0,
          uploadedAt:
            typeof meta.uploadedAt === 'string' ? meta.uploadedAt : undefined,
          ownerUid:
            typeof meta.ownerUid === 'string' ? meta.ownerUid : undefined,
        });
      }
    }
  }

  return {
    sourceLabel,
    characters,
    campaigns,
    maps,
    combatRooms,
    homebrew,
    customSheets,
    sourcebookPdfs,
  };
}

/**
 * Resolves record ownership strictly from verifiable data in the bundle,
 * preserves relationships, quarantines unassignable records without inventing
 * ownership, and outputs a deterministic idempotent migration plan.
 */
export function buildMigrationPlan(bundle: LegacyJsonBundle): MigrationPlan {
  const sourceCounts = emptyEntityCounts();
  const resolvedCounts = emptyEntityCounts();
  const unresolvedCounts = emptyEntityCounts();
  const plannedWrites: PlannedDocumentWrite[] = [];
  const unresolvedRecords: UnresolvedRecord[] = [];
  const warnings: MigrationWarning[] = [];

  const seenDocPaths = new Set<string>();
  const addWrite = (write: Omit<PlannedDocumentWrite, 'contentHash'>) => {
    const cleanPayload = stripUndefinedDeep(write.payload);
    const contentHash = computePayloadHash(cleanPayload);
    if (seenDocPaths.has(write.docPath)) {
      warnings.push({
        entityType: write.entityType,
        recordId: write.sourceRecordId,
        code: 'DUPLICATE_TARGET_PATH_DEDUPED',
        message: `Duplicate source record targeting ${write.docPath} was deduplicated to prevent duplicate documents.`,
      });
      return;
    }
    seenDocPaths.add(write.docPath);
    plannedWrites.push({
      ...write,
      payload: cleanPayload,
      contentHash,
    });
  };

  // Track resolved campaign metadata for cross-entity relationship preservation
  const resolvedCampaignById = new Map<
    string,
    { campaign: Campaign; safeId: string; dmUid: string; memberUids: string[]; roomId: string }
  >();
  const resolvedCampaignByRoomId = new Map<
    string,
    { campaign: Campaign; safeId: string; dmUid: string; memberUids: string[] }
  >();
  // Map characterId -> distinct verified player UIDs found across campaign rosters
  const rosterOwnerCandidatesByCharId = new Map<string, Set<string>>();
  // Map characterId -> resolved DM UIDs for sharedWithDmUids relationship preservation
  const dmUidsByCharId = new Map<string, Set<string>>();

  // ---------------------------------------------------------------------------
  // 1. Campaigns (must resolve first so characters/maps/rooms can inherit links)
  // ---------------------------------------------------------------------------
  sourceCounts.campaign = bundle.campaigns.length;
  for (const camp of bundle.campaigns) {
    if (!camp || typeof camp !== 'object' || typeof camp.id !== 'string' || !camp.id.trim()) {
      unresolvedCounts.campaign += 1;
      unresolvedRecords.push({
        entityType: 'campaign',
        recordId: String((camp as { id?: unknown })?.id || 'unknown-campaign'),
        displayName: String((camp as { name?: unknown })?.name || 'Malformed Campaign'),
        reasonCode: 'INVALID_RECORD',
        reason: 'Campaign record is missing a valid identifier.',
        remediation: 'Assign a stable campaign ID and valid Firebase Auth dmUid before migrating.',
        originalRecord: (camp ?? {}) as unknown as Record<string, unknown>,
      });
      continue;
    }

    if (!isSafeUid(camp.dmUid)) {
      unresolvedCounts.campaign += 1;
      unresolvedRecords.push({
        entityType: 'campaign',
        recordId: camp.id,
        displayName: camp.name || camp.id,
        reasonCode: camp.dmUid ? 'INVALID_OWNER_UID' : 'MISSING_DM_OWNER',
        reason: camp.dmUid
          ? `Campaign dmUid "${camp.dmUid}" is not a valid Firebase Auth UID.`
          : `Campaign "${camp.name}" has only dmName "${camp.dmName || 'unknown'}" and no verified dmUid.`,
        remediation:
          'Map this campaign to an authenticated Dungeon Master Firebase UID manually; ownership will not be invented.',
        originalRecord: camp as unknown as Record<string, unknown>,
      });
      continue;
    }

    const dmUid = camp.dmUid;
    const safeId = sanitizeFirestoreId(camp.id, 'camp');
    const safeRoomId = sanitizeFirestoreId(camp.roomId || `room-${safeId}`, 'room');
    const players = Array.isArray(camp.players) ? camp.players : [];

    const verifiedPlayerUids: string[] = [];
    for (const p of players) {
      if (isSafeUid(p.userId)) {
        verifiedPlayerUids.push(p.userId);
        if (p.characterId) {
          const candidates =
            rosterOwnerCandidatesByCharId.get(p.characterId) ?? new Set<string>();
          candidates.add(p.userId);
          rosterOwnerCandidatesByCharId.set(p.characterId, candidates);
        }
      } else {
        warnings.push({
          entityType: 'campaign',
          recordId: camp.id,
          code: 'UNVERIFIED_PLAYER_ROSTER_SLOT',
          message: `Player slot "${p.playerName || p.id}" in campaign "${camp.name}" has no verified userId; preserved in players[] display roster but excluded from memberUids/members subcollection.`,
        });
      }
      if (p.characterId) {
        const dms = dmUidsByCharId.get(p.characterId) ?? new Set<string>();
        dms.add(dmUid);
        dmUidsByCharId.set(p.characterId, dms);
      }
    }

    const memberUids = dedupeBoundedUids([dmUid, ...verifiedPlayerUids], 25);
    const normalizedInviteCode =
      normalizeInviteCode(camp.inviteCode) || generateInviteCode(camp.name, safeId.slice(-4));

    const campaignPayload = buildCampaignFirestorePayload(
      dmUid,
      { ...camp, id: safeId, roomId: safeRoomId },
      memberUids
    );

    addWrite({
      docPath: `campaigns/${safeId}`,
      entityType: 'campaign',
      sourceRecordId: camp.id,
      ownerUid: dmUid,
      resolutionMethod: 'direct_dm_uid',
      payload: campaignPayload,
    });

    // DM-private subdoc (inviteCode + staged onDeckMonsters)
    addWrite({
      docPath: `campaigns/${safeId}/private/dm`,
      entityType: 'campaign',
      sourceRecordId: camp.id,
      ownerUid: dmUid,
      resolutionMethod: 'direct_dm_uid',
      payload: buildCampaignDmPrivatePayload(
        safeId,
        dmUid,
        normalizedInviteCode,
        camp.onDeckMonsters ?? []
      ),
      isSubdocument: true,
    });

    // Campaign DM member doc
    addWrite({
      docPath: `campaigns/${safeId}/members/${dmUid}`,
      entityType: 'campaign',
      sourceRecordId: camp.id,
      ownerUid: dmUid,
      resolutionMethod: 'direct_dm_uid',
      payload: {
        uid: dmUid,
        campaignId: safeId,
        dmUid,
        role: 'dm',
        displayName: clampString(camp.dmName, 80, 'Dungeon Master'),
      },
      isSubdocument: true,
    });

    // Verified player member docs
    for (const p of players) {
      if (!isSafeUid(p.userId) || p.userId === dmUid) continue;
      const memberPayload: Record<string, unknown> = {
        uid: p.userId,
        campaignId: safeId,
        dmUid,
        role: 'player',
        displayName: clampString(p.playerName, 80, 'Adventurer'),
      };
      if (p.characterId) {
        memberPayload.characterId = sanitizeFirestoreId(p.characterId, 'char');
      }
      addWrite({
        docPath: `campaigns/${safeId}/members/${p.userId}`,
        entityType: 'campaign',
        sourceRecordId: camp.id,
        ownerUid: dmUid,
        resolutionMethod: 'direct_dm_uid',
        payload: memberPayload,
        isSubdocument: true,
      });
    }

    // Exact-code campaign invite lookup doc
    addWrite({
      docPath: `campaignInvites/${normalizedInviteCode}`,
      entityType: 'campaign',
      sourceRecordId: camp.id,
      ownerUid: dmUid,
      resolutionMethod: 'direct_dm_uid',
      payload: {
        inviteCode: normalizedInviteCode,
        campaignId: safeId,
        dmUid,
        campaignName: clampString(camp.name, 120, 'Untitled Campaign'),
        system: campaignPayload.system,
        roomId: safeRoomId,
      },
      isSubdocument: true,
    });

    resolvedCampaignById.set(camp.id, {
      campaign: camp,
      safeId,
      dmUid,
      memberUids,
      roomId: safeRoomId,
    });
    resolvedCampaignById.set(safeId, {
      campaign: camp,
      safeId,
      dmUid,
      memberUids,
      roomId: safeRoomId,
    });
    resolvedCampaignByRoomId.set(camp.roomId, {
      campaign: camp,
      safeId,
      dmUid,
      memberUids,
    });
    resolvedCampaignByRoomId.set(safeRoomId, {
      campaign: camp,
      safeId,
      dmUid,
      memberUids,
    });
    resolvedCounts.campaign += 1;
  }

  // ---------------------------------------------------------------------------
  // 2. Characters
  // ---------------------------------------------------------------------------
  const resolvedCharOwnerById = new Map<string, string>();
  sourceCounts.character = bundle.characters.length;
  for (const ch of bundle.characters) {
    if (!ch || typeof ch !== 'object' || typeof ch.id !== 'string' || !ch.id.trim()) {
      unresolvedCounts.character += 1;
      unresolvedRecords.push({
        entityType: 'character',
        recordId: String((ch as { id?: unknown })?.id || 'unknown-character'),
        displayName: String((ch as { name?: unknown })?.name || 'Malformed Character'),
        reasonCode: 'INVALID_RECORD',
        reason: 'Character record is missing a valid identifier.',
        remediation: 'Assign a stable character ID and verified ownerUid before migrating.',
        originalRecord: (ch ?? {}) as unknown as Record<string, unknown>,
      });
      continue;
    }

    let ownerUid: string | null = null;
    let method: 'direct_owner_uid' | 'inferred_from_campaign_roster' = 'direct_owner_uid';

    if (isSafeUid(ch.ownerUid)) {
      ownerUid = ch.ownerUid;
      method = 'direct_owner_uid';
    } else if (ch.ownerUid) {
      unresolvedCounts.character += 1;
      unresolvedRecords.push({
        entityType: 'character',
        recordId: ch.id,
        displayName: ch.name || ch.id,
        reasonCode: 'INVALID_OWNER_UID',
        reason: `Character ownerUid "${ch.ownerUid}" is malformed.`,
        remediation: 'Replace with a valid Firebase Auth UID before retrying migration.',
        originalRecord: ch as unknown as Record<string, unknown>,
      });
      continue;
    } else {
      const candidates = rosterOwnerCandidatesByCharId.get(ch.id);
      if (candidates && candidates.size === 1) {
        ownerUid = Array.from(candidates)[0];
        method = 'inferred_from_campaign_roster';
        warnings.push({
          entityType: 'character',
          recordId: ch.id,
          code: 'OWNER_INFERRED_FROM_CAMPAIGN',
          message: `Character "${ch.name}" lacked ownerUid; unambiguously resolved to ${ownerUid} from campaign player roster.`,
        });
      } else if (candidates && candidates.size > 1) {
        unresolvedCounts.character += 1;
        unresolvedRecords.push({
          entityType: 'character',
          recordId: ch.id,
          displayName: ch.name || ch.id,
          reasonCode: 'CONFLICTING_OWNER',
          reason: `Character "${ch.name}" is linked to multiple distinct player UIDs across campaigns (${Array.from(candidates).join(', ')}).`,
          remediation: 'Confirm the authoritative ownerUid in the source JSON before migrating.',
          originalRecord: ch as unknown as Record<string, unknown>,
        });
        continue;
      } else {
        unresolvedCounts.character += 1;
        unresolvedRecords.push({
          entityType: 'character',
          recordId: ch.id,
          displayName: ch.name || ch.id,
          reasonCode: 'MISSING_OWNER',
          reason: `Character "${ch.name}" has no ownerUid and is not linked to any verified campaign player UID.`,
          remediation:
            'Assign the character to a verified Firebase Auth UID or export it to an admin quarantine review file.',
          originalRecord: ch as unknown as Record<string, unknown>,
        });
        continue;
      }
    }

    const safeId = sanitizeFirestoreId(ch.id, 'char');
    const sharedDms = new Set<string>(dmUidsByCharId.get(ch.id) ?? []);
    if (ch.campaignId) {
      const linkedCamp = resolvedCampaignById.get(ch.campaignId);
      if (linkedCamp && linkedCamp.dmUid !== ownerUid) {
        sharedDms.add(linkedCamp.dmUid);
      }
    }
    sharedDms.delete(ownerUid);

    const payload = buildCharacterFirestorePayload(
      ownerUid,
      { ...ch, id: safeId, ownerUid },
      Array.from(sharedDms)
    );

    addWrite({
      docPath: `characters/${safeId}`,
      entityType: 'character',
      sourceRecordId: ch.id,
      ownerUid,
      resolutionMethod: method,
      payload,
    });
    resolvedCharOwnerById.set(ch.id, ownerUid);
    resolvedCharOwnerById.set(safeId, ownerUid);
    resolvedCounts.character += 1;
  }

  // ---------------------------------------------------------------------------
  // 3. Tactical Maps
  // ---------------------------------------------------------------------------
  sourceCounts.map = bundle.maps.length;
  for (const mp of bundle.maps) {
    if (!mp || typeof mp !== 'object' || typeof mp.id !== 'string' || !mp.id.trim()) {
      unresolvedCounts.map += 1;
      unresolvedRecords.push({
        entityType: 'map',
        recordId: String((mp as { id?: unknown })?.id || 'unknown-map'),
        displayName: String((mp as { name?: unknown })?.name || 'Malformed Map'),
        reasonCode: 'INVALID_RECORD',
        reason: 'Tactical map is missing a valid identifier.',
        remediation: 'Assign a stable map ID and ownerUid before migrating.',
        originalRecord: (mp ?? {}) as unknown as Record<string, unknown>,
      });
      continue;
    }

    const linkedCamp = mp.campaignId ? resolvedCampaignById.get(mp.campaignId) : undefined;
    let ownerUid: string | null = null;
    let method: 'direct_owner_uid' | 'inherited_from_campaign_dm' = 'direct_owner_uid';

    if (isSafeUid(mp.ownerUid)) {
      ownerUid = mp.ownerUid;
      method = 'direct_owner_uid';
    } else if (mp.ownerUid) {
      unresolvedCounts.map += 1;
      unresolvedRecords.push({
        entityType: 'map',
        recordId: mp.id,
        displayName: mp.name || mp.id,
        reasonCode: 'INVALID_OWNER_UID',
        reason: `Map ownerUid "${mp.ownerUid}" is malformed.`,
        remediation: 'Correct ownerUid to a valid Firebase Auth UID.',
        originalRecord: mp as unknown as Record<string, unknown>,
      });
      continue;
    } else if (linkedCamp) {
      ownerUid = linkedCamp.dmUid;
      method = 'inherited_from_campaign_dm';
    } else {
      unresolvedCounts.map += 1;
      unresolvedRecords.push({
        entityType: 'map',
        recordId: mp.id,
        displayName: mp.name || mp.id,
        reasonCode: 'MISSING_OWNER',
        reason: `Map "${mp.name}" has no ownerUid and is not attached to a campaign with a resolved DM.`,
        remediation: 'Assign an explicit ownerUid or link to a campaign with a valid dmUid.',
        originalRecord: mp as unknown as Record<string, unknown>,
      });
      continue;
    }

    const safeId = sanitizeFirestoreId(mp.id, 'map');
    const memberUids = linkedCamp ? linkedCamp.memberUids : [ownerUid];
    const payload = buildTacticalMapFirestorePayload(
      ownerUid,
      {
        ...mp,
        id: safeId,
        ownerUid,
        campaignId: linkedCamp?.safeId ?? mp.campaignId,
      },
      memberUids
    );

    addWrite({
      docPath: `maps/${safeId}`,
      entityType: 'map',
      sourceRecordId: mp.id,
      ownerUid,
      resolutionMethod: method,
      payload,
    });
    resolvedCounts.map += 1;
  }

  // ---------------------------------------------------------------------------
  // 4. Combat Rooms (+ isolated dmState/deck)
  // ---------------------------------------------------------------------------
  sourceCounts.combatRoom = bundle.combatRooms.length;
  for (const room of bundle.combatRooms) {
    if (!room || typeof room !== 'object' || typeof room.roomId !== 'string' || !room.roomId.trim()) {
      unresolvedCounts.combatRoom += 1;
      unresolvedRecords.push({
        entityType: 'combatRoom',
        recordId: String((room as { roomId?: unknown })?.roomId || 'unknown-room'),
        displayName: String((room as { name?: unknown })?.name || 'Malformed Room'),
        reasonCode: 'INVALID_RECORD',
        reason: 'Combat room is missing a valid roomId.',
        remediation: 'Assign a stable roomId and ownerUid before migrating.',
        originalRecord: (room ?? {}) as unknown as Record<string, unknown>,
      });
      continue;
    }

    const linkedCamp =
      (room.campaignId ? resolvedCampaignById.get(room.campaignId) : undefined) ??
      resolvedCampaignByRoomId.get(room.roomId);

    let ownerUid: string | null = null;
    let method: 'direct_owner_uid' | 'inherited_from_campaign_dm' = 'direct_owner_uid';

    if (isSafeUid(room.ownerUid)) {
      ownerUid = room.ownerUid;
      method = 'direct_owner_uid';
    } else if (room.ownerUid) {
      unresolvedCounts.combatRoom += 1;
      unresolvedRecords.push({
        entityType: 'combatRoom',
        recordId: room.roomId,
        displayName: room.name || room.roomId,
        reasonCode: 'INVALID_OWNER_UID',
        reason: `Combat room ownerUid "${room.ownerUid}" is malformed.`,
        remediation: 'Provide a valid Firebase Auth UID for the room owner.',
        originalRecord: room as unknown as Record<string, unknown>,
      });
      continue;
    } else if (linkedCamp) {
      ownerUid = linkedCamp.dmUid;
      method = 'inherited_from_campaign_dm';
    } else {
      unresolvedCounts.combatRoom += 1;
      unresolvedRecords.push({
        entityType: 'combatRoom',
        recordId: room.roomId,
        displayName: room.name || room.roomId,
        reasonCode: 'MISSING_OWNER',
        reason: `Combat room "${room.roomId}" has no ownerUid and is not linked to a resolved campaign.`,
        remediation: 'Assign a verified ownerUid or link to its campaign before migrating.',
        originalRecord: room as unknown as Record<string, unknown>,
      });
      continue;
    }

    const safeRoomId = sanitizeFirestoreId(room.roomId, 'room');
    const memberUids = linkedCamp ? linkedCamp.memberUids : [ownerUid];

    // Preserve/enrich PC token ownerUid strictly from verified character ownership (never invent!)
    const enrichedTokens = (room.tokens ?? []).map((tok) => {
      if (tok.kind === 'pc' && !isSafeUid(tok.ownerUid) && tok.characterId) {
        const charOwner = resolvedCharOwnerById.get(tok.characterId);
        if (charOwner) {
          return { ...tok, ownerUid: charOwner };
        }
      }
      return tok;
    });

    const roomPayload = buildCombatRoomFirestorePayload(
      ownerUid,
      {
        ...room,
        roomId: safeRoomId,
        ownerUid,
        campaignId: linkedCamp?.safeId ?? room.campaignId,
        tokens: enrichedTokens,
      },
      memberUids
    );

    addWrite({
      docPath: `combatRooms/${safeRoomId}`,
      entityType: 'combatRoom',
      sourceRecordId: room.roomId,
      ownerUid,
      resolutionMethod: method,
      payload: roomPayload,
    });

    addWrite({
      docPath: `combatRooms/${safeRoomId}/dmState/deck`,
      entityType: 'combatRoom',
      sourceRecordId: room.roomId,
      ownerUid,
      resolutionMethod: method,
      payload: {
        roomId: safeRoomId,
        ownerUid,
        onDeckMonsters: stripUndefinedDeep((room.onDeckMonsters ?? []).slice(0, 60)),
      },
      isSubdocument: true,
    });

    resolvedCounts.combatRoom += 1;
  }

  // ---------------------------------------------------------------------------
  // 5. Homebrew Content
  // ---------------------------------------------------------------------------
  sourceCounts.homebrew = bundle.homebrew.length;
  for (const hb of bundle.homebrew) {
    if (!hb || typeof hb !== 'object' || typeof hb.id !== 'string' || !hb.id.trim()) {
      unresolvedCounts.homebrew += 1;
      unresolvedRecords.push({
        entityType: 'homebrew',
        recordId: String((hb as { id?: unknown })?.id || 'unknown-homebrew'),
        displayName: String((hb as { title?: unknown })?.title || 'Malformed Homebrew'),
        reasonCode: 'INVALID_RECORD',
        reason: 'Homebrew entry is missing a valid identifier.',
        remediation: 'Assign a stable ID and verified authorUid.',
        originalRecord: (hb ?? {}) as unknown as Record<string, unknown>,
      });
      continue;
    }

    if (!isSafeUid(hb.authorUid)) {
      unresolvedCounts.homebrew += 1;
      unresolvedRecords.push({
        entityType: 'homebrew',
        recordId: hb.id,
        displayName: hb.title || hb.id,
        reasonCode: hb.authorUid ? 'INVALID_OWNER_UID' : 'MISSING_AUTHOR_UID',
        reason: hb.authorUid
          ? `Homebrew authorUid "${hb.authorUid}" is malformed.`
          : `Homebrew "${hb.title}" has display author "${hb.author || 'unknown'}" but no verified authorUid.`,
        remediation:
          'Map this entry to its verified creator UID or retain it in the read-only bundled seed catalog.',
        originalRecord: hb as unknown as Record<string, unknown>,
      });
      continue;
    }

    const safeId = sanitizeFirestoreId(hb.id, 'hb');
    const basePayload = buildHomebrewFirestorePayload(hb.authorUid, {
      id: safeId,
      title: hb.title,
      system: hb.system,
      category: hb.category,
      author: hb.author,
      levelOrCr: hb.levelOrCr,
      summary: hb.summary,
      mechanicsText: hb.mechanicsText,
      damageDice: hb.damageDice,
      saveOrAc: hb.saveOrAc,
      itemProperties: hb.itemProperties,
    });

    // Preserve verified historical vote counts & voter UIDs cleanly within rule bounds
    const validVoters = dedupeBoundedUids(
      [hb.authorUid, ...(Array.isArray(hb.upvotedBy) ? hb.upvotedBy : [])],
      500
    );
    const preservedUpvotes = Math.max(
      validVoters.length,
      typeof hb.upvotes === 'number' && Number.isFinite(hb.upvotes)
        ? Math.min(1_000_000, Math.round(hb.upvotes))
        : validVoters.length
    );

    addWrite({
      docPath: `homebrew/${safeId}`,
      entityType: 'homebrew',
      sourceRecordId: hb.id,
      ownerUid: hb.authorUid,
      resolutionMethod: 'direct_author_uid',
      payload: {
        ...basePayload,
        upvotes: preservedUpvotes,
        upvotedBy: validVoters,
      },
    });
    resolvedCounts.homebrew += 1;
  }

  // ---------------------------------------------------------------------------
  // 6. Custom Character Sheets
  // ---------------------------------------------------------------------------
  sourceCounts.customSheet = bundle.customSheets.length;
  for (const sheet of bundle.customSheets) {
    if (!sheet || typeof sheet !== 'object' || typeof sheet.id !== 'string' || !sheet.id.trim()) {
      unresolvedCounts.customSheet += 1;
      unresolvedRecords.push({
        entityType: 'customSheet',
        recordId: String((sheet as { id?: unknown })?.id || 'unknown-sheet'),
        displayName: String((sheet as { name?: unknown })?.name || 'Malformed Sheet'),
        reasonCode: 'INVALID_RECORD',
        reason: 'Custom character sheet is missing a valid identifier.',
        remediation: 'Assign a stable sheet ID and verified ownerUid.',
        originalRecord: (sheet ?? {}) as unknown as Record<string, unknown>,
      });
      continue;
    }

    if (!isSafeUid(sheet.ownerUid)) {
      unresolvedCounts.customSheet += 1;
      unresolvedRecords.push({
        entityType: 'customSheet',
        recordId: sheet.id,
        displayName: sheet.name || sheet.id,
        reasonCode: sheet.ownerUid ? 'INVALID_OWNER_UID' : 'MISSING_OWNER',
        reason: `Custom character sheet "${sheet.name}" has no verified ownerUid (legacy localStorage record).`,
        remediation:
          'Prompt the user to sign in and import their local custom sheet, or assign their Firebase UID explicitly.',
        originalRecord: sheet as unknown as Record<string, unknown>,
      });
      continue;
    }

    const safeId = sanitizeFirestoreId(sheet.id, 'sheet');
    const payload: Record<string, unknown> = {
      id: safeId,
      ownerUid: sheet.ownerUid,
      title: clampString(sheet.name, 120, 'Custom Character Sheet'),
      system: sheet.system || '5e-2024',
      preset: 'full',
      author: clampString(sheet.author, 80, 'Adventurer'),
      blocks: stripUndefinedDeep(Array.isArray(sheet.blocks) ? sheet.blocks.slice(0, 40) : []),
    };
    if (sheet.characterClass) {
      payload.className = clampString(sheet.characterClass, 80);
    }

    addWrite({
      docPath: `users/${sheet.ownerUid}/customSheets/${safeId}`,
      entityType: 'customSheet',
      sourceRecordId: sheet.id,
      ownerUid: sheet.ownerUid,
      resolutionMethod: 'direct_owner_uid',
      payload,
    });
    resolvedCounts.customSheet += 1;
  }

  // ---------------------------------------------------------------------------
  // 7. Sourcebook PDF Metadata Manifests
  // ---------------------------------------------------------------------------
  sourceCounts.sourcebookPdf = bundle.sourcebookPdfs.length;
  for (const pdf of bundle.sourcebookPdfs) {
    if (!pdf || typeof pdf !== 'object' || !pdf.bookId) {
      unresolvedCounts.sourcebookPdf += 1;
      unresolvedRecords.push({
        entityType: 'sourcebookPdf',
        recordId: String((pdf as { bookId?: unknown })?.bookId || 'unknown-pdf'),
        displayName: String((pdf as { fileName?: unknown })?.fileName || 'Malformed PDF Meta'),
        reasonCode: 'INVALID_RECORD',
        reason: 'PDF manifest entry is missing bookId.',
        remediation: 'Verify manifest JSON structure before migrating.',
        originalRecord: (pdf ?? {}) as unknown as Record<string, unknown>,
      });
      continue;
    }

    if (!isSafeUid(pdf.ownerUid)) {
      unresolvedCounts.sourcebookPdf += 1;
      unresolvedRecords.push({
        entityType: 'sourcebookPdf',
        recordId: pdf.bookId,
        displayName: pdf.fileName || pdf.bookId,
        reasonCode: pdf.ownerUid ? 'INVALID_OWNER_UID' : 'MISSING_OWNER',
        reason: `Legacy PDF manifest entry "${pdf.bookId}" (${pdf.fileName}) has no ownerUid${pdf.sourcePath ? ` in ${pdf.sourcePath}` : ''}.`,
        remediation:
          'Confirm which user uploaded this PDF or leave it unmigrated; retail PDFs are strictly isolated per ownerUid.',
        originalRecord: pdf as unknown as Record<string, unknown>,
      });
      continue;
    }

    const safeBookId = sanitizeFirestoreId(pdf.bookId, 'book');
    addWrite({
      docPath: `users/${pdf.ownerUid}/sourcebookPdfs/${safeBookId}`,
      entityType: 'sourcebookPdf',
      sourceRecordId: pdf.bookId,
      ownerUid: pdf.ownerUid,
      resolutionMethod: pdf.sourcePath?.includes(pdf.ownerUid)
        ? 'directory_uid'
        : 'direct_owner_uid',
      payload: {
        bookId: safeBookId,
        ownerUid: pdf.ownerUid,
        fileName: clampString(pdf.fileName, 160, `${safeBookId}.pdf`),
        sizeBytes: Math.max(0, Math.round(Number(pdf.sizeBytes) || 0)),
        uploadedAt: pdf.uploadedAt || new Date().toISOString(),
      },
    });
    resolvedCounts.sourcebookPdf += 1;
  }

  return {
    sourceLabel: bundle.sourceLabel,
    sourceCounts,
    resolvedCounts,
    unresolvedCounts,
    plannedWrites,
    unresolvedRecords,
    warnings,
  };
}

/**
 * In-memory Firestore target adapter for dry-runs, verification, and unit tests.
 */
export class InMemoryMigrationTarget implements MigrationTargetStore {
  private docs = new Map<string, Record<string, unknown>>();

  constructor(initialDocs?: Record<string, Record<string, unknown>>) {
    if (initialDocs) {
      for (const [docPath, data] of Object.entries(initialDocs)) {
        this.docs.set(docPath, structuredClone(data));
      }
    }
  }

  async getDocument(docPath: string): Promise<Record<string, unknown> | null> {
    const found = this.docs.get(docPath);
    return found ? structuredClone(found) : null;
  }

  async setDocument(
    docPath: string,
    data: Record<string, unknown>,
    options: { isCreate: boolean }
  ): Promise<void> {
    const now = new Date().toISOString();
    const prev = this.docs.get(docPath);
    const next: Record<string, unknown> = {
      ...structuredClone(data),
      createdAt: options.isCreate ? now : prev?.createdAt ?? now,
      updatedAt: now,
    };
    this.docs.set(docPath, next);
  }

  async deleteDocument(docPath: string): Promise<void> {
    this.docs.delete(docPath);
  }

  snapshot(): Record<string, Record<string, unknown>> {
    const out: Record<string, Record<string, unknown>> = {};
    for (const key of Array.from(this.docs.keys()).sort()) {
      out[key] = structuredClone(this.docs.get(key)!);
    }
    return out;
  }

  size(): number {
    return this.docs.size;
  }
}

/**
 * Executes a MigrationPlan idempotently against a target store, capturing exact
 * rollback operations for every created or updated document and running full
 * post-migration read-back integrity validation.
 */
export async function executeMigrationPlan(
  plan: MigrationPlan,
  target: MigrationTargetStore,
  options: {
    runId?: string;
    mode: 'dry-run' | 'apply';
    conflictPolicy?: ConflictPolicy;
    backupDir?: string;
  }
): Promise<{ report: MigrationReport; rollbackManifest: RollbackManifest }> {
  const runId =
    options.runId ||
    `mig-${new Date().toISOString().replace(/[:.]/g, '-')}-${crypto.randomBytes(3).toString('hex')}`;
  const conflictPolicy: ConflictPolicy = options.conflictPolicy ?? 'skip';
  const executedAt = new Date().toISOString();

  const byEntity = {} as Record<MigrationEntityType, EntityMigrationSummary>;
  for (const entityType of ALL_ENTITY_TYPES) {
    byEntity[entityType] = {
      sourceTotal: plan.sourceCounts[entityType],
      resolvedRecords: plan.resolvedCounts[entityType],
      unresolvedRecords: plan.unresolvedCounts[entityType],
      docsPlanned: 0,
      docsCreated: 0,
      docsUpdated: 0,
      docsUnchangedSkipped: 0,
      docsConflictSkipped: 0,
      docsFailed: 0,
    };
  }

  const failures: MigrationFailure[] = [];
  const rollbackOps: RollbackOperation[] = [];

  for (const write of plan.plannedWrites) {
    const bucket = byEntity[write.entityType];
    bucket.docsPlanned += 1;

    try {
      const existing = await target.getDocument(write.docPath);
      if (!existing) {
        await target.setDocument(write.docPath, write.payload, { isCreate: true });
        bucket.docsCreated += 1;
        rollbackOps.push({
          docPath: write.docPath,
          action: 'delete_created',
          contentHashAfter: write.contentHash,
        });
        continue;
      }

      const existingHash = computePayloadHash(existing);
      if (existingHash === write.contentHash) {
        bucket.docsUnchangedSkipped += 1;
        continue;
      }

      if (conflictPolicy === 'skip') {
        bucket.docsConflictSkipped += 1;
        continue;
      }

      // conflictPolicy === 'update': preserve pre-image for exact rollback
      await target.setDocument(write.docPath, write.payload, { isCreate: false });
      bucket.docsUpdated += 1;
      rollbackOps.push({
        docPath: write.docPath,
        action: 'restore_previous',
        previousData: existing,
        contentHashAfter: write.contentHash,
      });
    } catch (err) {
      bucket.docsFailed += 1;
      failures.push({
        docPath: write.docPath,
        entityType: write.entityType,
        sourceRecordId: write.sourceRecordId,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  const integrity = await validateMigrationIntegrity(
    plan,
    target,
    conflictPolicy,
    failures
  );

  const totals = {
    sourceRecords: 0,
    resolvedRecords: 0,
    unresolvedRecords: 0,
    docsPlanned: 0,
    docsCreated: 0,
    docsUpdated: 0,
    docsUnchangedSkipped: 0,
    docsConflictSkipped: 0,
    docsFailed: 0,
  };
  for (const entityType of ALL_ENTITY_TYPES) {
    const b = byEntity[entityType];
    totals.sourceRecords += b.sourceTotal;
    totals.resolvedRecords += b.resolvedRecords;
    totals.unresolvedRecords += b.unresolvedRecords;
    totals.docsPlanned += b.docsPlanned;
    totals.docsCreated += b.docsCreated;
    totals.docsUpdated += b.docsUpdated;
    totals.docsUnchangedSkipped += b.docsUnchangedSkipped;
    totals.docsConflictSkipped += b.docsConflictSkipped;
    totals.docsFailed += b.docsFailed;
  }

  const rollbackManifest: RollbackManifest = {
    runId,
    createdAt: executedAt,
    sourceLabel: plan.sourceLabel,
    backupDir: options.backupDir,
    operations: rollbackOps,
  };

  const report: MigrationReport = {
    runId,
    executedAt,
    mode: options.mode,
    conflictPolicy,
    sourceLabel: plan.sourceLabel,
    totals,
    byEntity,
    unresolvedRecords: plan.unresolvedRecords,
    warnings: plan.warnings,
    failures,
    integrity,
    rollbackOperationsCount: rollbackOps.length,
  };

  return { report, rollbackManifest };
}

/**
 * Validates pre/post record accounting (zero silent drops), read-back existence,
 * content hash fidelity, and cross-document relationship integrity.
 */
export async function validateMigrationIntegrity(
  plan: MigrationPlan,
  target: MigrationTargetStore,
  conflictPolicy: ConflictPolicy,
  failures: MigrationFailure[]
): Promise<IntegrityValidationResult> {
  const checks: IntegrityCheckItem[] = [];
  const failedPaths = new Set(failures.map((f) => f.docPath));

  // 1. Zero-silent-drop accounting check
  let accountingOk = true;
  const accountingIssues: string[] = [];
  for (const entityType of ALL_ENTITY_TYPES) {
    const src = plan.sourceCounts[entityType];
    const accounted = plan.resolvedCounts[entityType] + plan.unresolvedCounts[entityType];
    if (src !== accounted) {
      accountingOk = false;
      accountingIssues.push(`${entityType}: source=${src}, accounted=${accounted}`);
    }
  }
  checks.push({
    name: 'zero_silent_drops_accounting',
    passed: accountingOk,
    details: accountingOk
      ? 'Every source record is accounted for as either resolved or explicitly quarantined.'
      : `Accounting mismatch: ${accountingIssues.join('; ')}`,
  });

  // 2. Read-back document presence & content hash fidelity
  let missingCount = 0;
  let hashMismatchCount = 0;
  let checkedDocuments = 0;

  for (const write of plan.plannedWrites) {
    if (failedPaths.has(write.docPath)) continue;
    checkedDocuments += 1;
    const stored = await target.getDocument(write.docPath);
    if (!stored) {
      missingCount += 1;
      continue;
    }
    const storedHash = computePayloadHash(stored);
    if (storedHash !== write.contentHash && conflictPolicy !== 'skip') {
      hashMismatchCount += 1;
    }
  }

  checks.push({
    name: 'post_migration_readback_existence',
    passed: missingCount === 0,
    details:
      missingCount === 0
        ? `Verified all ${checkedDocuments} migrated documents exist in target store.`
        : `${missingCount} migrated documents could not be read back from target store.`,
  });

  checks.push({
    name: 'post_migration_content_hash_integrity',
    passed: hashMismatchCount === 0,
    details:
      hashMismatchCount === 0
        ? `All ${checkedDocuments} verified documents matched expected canonical hashes.`
        : `${hashMismatchCount} documents had content hash mismatches after write.`,
  });

  // 3. Relational integrity checks (campaign private/dm, DM membership, room dmState/deck)
  let relationIssues = 0;
  for (const write of plan.plannedWrites) {
    if (failedPaths.has(write.docPath)) continue;
    if (write.entityType === 'campaign' && !write.isSubdocument) {
      const safeId = String(write.payload.id || '');
      const dmUid = String(write.payload.dmUid || '');
      const privDoc = await target.getDocument(`campaigns/${safeId}/private/dm`);
      const dmMemberDoc = await target.getDocument(`campaigns/${safeId}/members/${dmUid}`);
      if (!privDoc || !dmMemberDoc) {
        relationIssues += 1;
      }
    }
    if (write.entityType === 'combatRoom' && !write.isSubdocument) {
      const safeRoomId = String(write.payload.roomId || '');
      const deckDoc = await target.getDocument(`combatRooms/${safeRoomId}/dmState/deck`);
      if (!deckDoc) {
        relationIssues += 1;
      }
    }
  }

  checks.push({
    name: 'relational_subdocuments_present',
    passed: relationIssues === 0,
    details:
      relationIssues === 0
        ? 'All campaign DM secrets, DM membership records, and combat room DM decks are linked.'
        : `${relationIssues} parent documents are missing required relational subdocuments.`,
  });

  checks.push({
    name: 'zero_write_failures',
    passed: failures.length === 0,
    details:
      failures.length === 0
        ? 'Zero write failures occurred during migration.'
        : `${failures.length} write failures occurred.`,
  });

  return {
    passed: checks.every((c) => c.passed),
    checkedDocuments,
    checks,
  };
}

/**
 * Reverts a MigrationTargetStore using a previously recorded RollbackManifest,
 * deleting ONLY newly created documents and restoring pre-images for updated ones.
 */
export async function executeMigrationRollback(
  target: MigrationTargetStore,
  manifest: RollbackManifest
): Promise<RollbackExecutionResult> {
  let deletedCount = 0;
  let restoredCount = 0;
  const failed: Array<{ docPath: string; error: string }> = [];

  // Process in reverse order so subdocuments are cleaned up cleanly
  for (const op of [...manifest.operations].reverse()) {
    try {
      if (op.action === 'delete_created') {
        await target.deleteDocument(op.docPath);
        deletedCount += 1;
      } else if (op.action === 'restore_previous' && op.previousData) {
        await target.setDocument(op.docPath, op.previousData, { isCreate: false });
        restoredCount += 1;
      }
    } catch (err) {
      failed.push({
        docPath: op.docPath,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  // Verify rollback state
  let verified = failed.length === 0;
  if (verified) {
    for (const op of manifest.operations) {
      const current = await target.getDocument(op.docPath);
      if (op.action === 'delete_created' && current !== null) {
        verified = false;
        break;
      }
      if (op.action === 'restore_previous' && op.previousData) {
        if (!current || computePayloadHash(current) !== computePayloadHash(op.previousData)) {
          verified = false;
          break;
        }
      }
    }
  }

  return {
    runId: manifest.runId,
    rolledBackAt: new Date().toISOString(),
    deletedCount,
    restoredCount,
    failed,
    verified,
  };
}

/**
 * Formats a MigrationReport into a clear Markdown audit report.
 */
export function formatMigrationReportMarkdown(report: MigrationReport): string {
  const lines: string[] = [
    `# MythosForge Migration Report (${report.runId})`,
    '',
    `- **Executed At**: ${report.executedAt}`,
    `- **Mode**: \`${report.mode}\``,
    `- **Conflict Policy**: \`${report.conflictPolicy}\``,
    `- **Source**: \`${report.sourceLabel}\``,
    `- **Integrity Verification**: ${report.integrity.passed ? 'PASSED' : 'FAILED'}`,
    `- **Rollback Operations Recorded**: ${report.rollbackOperationsCount}`,
  ];

  if (report.backup) {
    lines.push(
      `- **Pre-Migration Backup**: \`${report.backup.backupDir}\` (${report.backup.files.length} files, verified=${report.backup.verified})`
    );
  }

  lines.push(
    '',
    '## Entity Summary',
    '',
    '| Entity | Source | Resolved | Unresolved | Docs Planned | Created | Updated | Skipped (Unchanged) | Failed |',
    '| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |'
  );

  for (const entityType of ALL_ENTITY_TYPES) {
    const b = report.byEntity[entityType];
    lines.push(
      `| ${entityType} | ${b.sourceTotal} | ${b.resolvedRecords} | ${b.unresolvedRecords} | ${b.docsPlanned} | ${b.docsCreated} | ${b.docsUpdated} | ${b.docsUnchangedSkipped} | ${b.docsFailed} |`
    );
  }

  lines.push('', '## Integrity Checks', '');
  for (const check of report.integrity.checks) {
    lines.push(`- [${check.passed ? 'PASS' : 'FAIL'}] **${check.name}**: ${check.details}`);
  }

  lines.push('', `## Unresolved / Quarantined Records (${report.unresolvedRecords.length})`, '');
  if (report.unresolvedRecords.length === 0) {
    lines.push('None.');
  } else {
    for (const u of report.unresolvedRecords) {
      lines.push(
        `- **${u.entityType}** \`${u.recordId}\` (${u.displayName}) — \`${u.reasonCode}\`: ${u.reason} *Remediation:* ${u.remediation}`
      );
    }
  }

  if (report.warnings.length > 0) {
    lines.push('', `## Warnings (${report.warnings.length})`, '');
    for (const w of report.warnings) {
      lines.push(`- **${w.entityType}** \`${w.recordId}\` (\`${w.code}\`): ${w.message}`);
    }
  }

  if (report.failures.length > 0) {
    lines.push('', `## Failures (${report.failures.length})`, '');
    for (const f of report.failures) {
      lines.push(`- **${f.entityType}** \`${f.docPath}\` (${f.sourceRecordId}): ${f.error}`);
    }
  }

  return lines.join('\n') + '\n';
}
