import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type DocumentData,
  type Unsubscribe,
} from 'firebase/firestore';
import { CAMPAIGN_MODULES } from '../data/campaignModulesData';
import {
  createInitialRoomState,
  SEED_HOMEBREW,
  type PresetMapDefinition,
} from '../data/seedCharacters';
import {
  buildTacticalMapsFromModule,
  cloneModuleBooksForCampaign,
  cloneModuleMapFoliosForCampaign,
  getModuleById,
} from '../engine/campaignModules';
import { hydrateCharacterSheet } from '../engine/editionSkills';
import { db, handleFirestoreError, isOfflinePersistenceEnabled, OperationType } from '../firebase';
import type {
  Campaign,
  CampaignPlayer,
  CharacterSheet,
  CombatRoomState,
  ConnectedRoomUser,
  GameSystem,
  HomebrewCategory,
  HomebrewEntry,
  StagedMonsterEntry,
  TacticalMap,
} from '../types/ttrpg';
import {
  buildCampaignDmPrivatePayload,
  buildCampaignFirestorePayload,
  buildCharacterFirestorePayload,
  buildCombatRoomFirestorePayload,
  buildHomebrewFirestorePayload,
  buildStarterWorkspaceForUser,
  buildTacticalMapFirestorePayload,
  clampString,
  computeCombatRoomMutation,
  dedupeBoundedUids,
  generateInviteCode,
  normalizeInviteCode,
  sanitizeFirestoreId,
  stripUndefinedDeep,
  type MapLoadPayload,
} from './firestorePayloads';

export interface CloudSyncMetadata {
  hasPendingWrites: boolean;
  fromCache: boolean;
  persistenceEnabled: boolean;
}

function timestampToIsoDate(value: unknown): string {
  if (value && typeof value === 'object' && 'toDate' in value && typeof (value as { toDate: () => Date }).toDate === 'function') {
    return (value as { toDate: () => Date }).toDate().toISOString().slice(0, 10);
  }
  if (typeof value === 'string' && value.trim()) return value;
  return new Date().toISOString().slice(0, 10);
}

function docToCharacter(data: DocumentData): CharacterSheet {
  const {
    createdAt: _c,
    updatedAt: _u,
    sharedWithDmUids: _s,
    ...rest
  } = data;
  return hydrateCharacterSheet(rest as CharacterSheet);
}

function docToCampaign(
  data: DocumentData,
  privateDmData?: DocumentData | null
): Campaign {
  return {
    id: String(data.id || ''),
    name: String(data.name || 'Untitled Campaign'),
    system: (data.system as GameSystem) || '5e-2024',
    dmUid: typeof data.dmUid === 'string' ? data.dmUid : undefined,
    dmName: String(data.dmName || 'Dungeon Master'),
    description: String(data.description || ''),
    inviteCode:
      typeof privateDmData?.inviteCode === 'string'
        ? privateDmData.inviteCode
        : '',
    roomId: String(data.roomId || ''),
    status:
      data.status === 'Preparing' || data.status === 'Paused'
        ? data.status
        : 'Active',
    campaignType:
      data.campaignType === 'module' || data.campaignType === 'homebrew'
        ? data.campaignType
        : undefined,
    moduleId: typeof data.moduleId === 'string' ? data.moduleId : undefined,
    moduleTitle: typeof data.moduleTitle === 'string' ? data.moduleTitle : undefined,
    modulePublisher:
      typeof data.modulePublisher === 'string' ? data.modulePublisher : undefined,
    moduleLevelRange:
      typeof data.moduleLevelRange === 'string' ? data.moduleLevelRange : undefined,
    moduleSupportedSystems: Array.isArray(data.moduleSupportedSystems)
      ? (data.moduleSupportedSystems as GameSystem[])
      : undefined,
    moduleBooks: Array.isArray(data.moduleBooks) ? data.moduleBooks : undefined,
    moduleMapFolios: Array.isArray(data.moduleMapFolios)
      ? data.moduleMapFolios
      : undefined,
    players: Array.isArray(data.players)
      ? (data.players as CampaignPlayer[])
      : [],
    onDeckMonsters: Array.isArray(privateDmData?.onDeckMonsters)
      ? (privateDmData.onDeckMonsters as StagedMonsterEntry[])
      : undefined,
    createdAt: timestampToIsoDate(data.createdAt),
  };
}

function docToTacticalMap(data: DocumentData): PresetMapDefinition {
  return {
    id: String(data.id || ''),
    ownerUid: typeof data.ownerUid === 'string' ? data.ownerUid : undefined,
    name: String(data.name || 'Tactical Map'),
    description: String(data.description || ''),
    gridCols: Number(data.gridCols) || 16,
    gridRows: Number(data.gridRows) || 12,
    terrain: (data.terrain as TacticalMap['terrain']) || {},
    fog: (data.fog as Record<string, boolean>) || {},
    campaignId: typeof data.campaignId === 'string' ? data.campaignId : undefined,
    visibleToPlayers: data.visibleToPlayers !== false,
    stagedMonsters: Array.isArray(data.stagedMonsters)
      ? (data.stagedMonsters as StagedMonsterEntry[])
      : undefined,
    backgroundImageUrl:
      typeof data.backgroundImageUrl === 'string' && data.backgroundImageUrl
        ? data.backgroundImageUrl
        : undefined,
    backgroundFileName:
      typeof data.backgroundFileName === 'string' && data.backgroundFileName
        ? data.backgroundFileName
        : undefined,
    backgroundFileType:
      data.backgroundFileType === 'image' || data.backgroundFileType === 'pdf'
        ? data.backgroundFileType
        : undefined,
    backgroundOpacity:
      typeof data.backgroundOpacity === 'number'
        ? data.backgroundOpacity
        : undefined,
    backgroundFit:
      data.backgroundFit === 'stretch' ||
      data.backgroundFit === 'contain' ||
      data.backgroundFit === 'cover'
        ? data.backgroundFit
        : undefined,
    backgroundOffsetX:
      typeof data.backgroundOffsetX === 'number'
        ? data.backgroundOffsetX
        : undefined,
    backgroundOffsetY:
      typeof data.backgroundOffsetY === 'number'
        ? data.backgroundOffsetY
        : undefined,
    backgroundScale:
      typeof data.backgroundScale === 'number' ? data.backgroundScale : undefined,
    customGrids: Array.isArray(data.customGrids) ? data.customGrids : undefined,
    updatedAt: timestampToIsoDate(data.updatedAt),
  };
}

function docToCombatRoom(
  data: DocumentData,
  presence: ConnectedRoomUser[],
  dmDeck?: StagedMonsterEntry[]
): CombatRoomState {
  return {
    roomId: String(data.roomId || ''),
    ownerUid: typeof data.ownerUid === 'string' ? data.ownerUid : undefined,
    campaignId: typeof data.campaignId === 'string' ? data.campaignId : undefined,
    name: String(data.name || 'Combat Table'),
    activeMapId: typeof data.activeMapId === 'string' ? data.activeMapId : undefined,
    playersCanViewMap: data.playersCanViewMap !== false,
    system: (data.system as GameSystem) || '5e-2024',
    gridCols: Number(data.gridCols) || 16,
    gridRows: Number(data.gridRows) || 12,
    round: Number(data.round) || 1,
    activeTurnIndex: Number(data.activeTurnIndex) || 0,
    tokens: Array.isArray(data.tokens) ? data.tokens : [],
    terrain: (data.terrain as CombatRoomState['terrain']) || {},
    fog: (data.fog as Record<string, boolean>) || {},
    aoeTemplates: Array.isArray(data.aoeTemplates) ? data.aoeTemplates : [],
    backgroundImageUrl:
      typeof data.backgroundImageUrl === 'string' && data.backgroundImageUrl
        ? data.backgroundImageUrl
        : undefined,
    backgroundFileName:
      typeof data.backgroundFileName === 'string' && data.backgroundFileName
        ? data.backgroundFileName
        : undefined,
    backgroundFileType:
      data.backgroundFileType === 'image' || data.backgroundFileType === 'pdf'
        ? data.backgroundFileType
        : undefined,
    backgroundOpacity:
      typeof data.backgroundOpacity === 'number'
        ? data.backgroundOpacity
        : undefined,
    backgroundFit:
      data.backgroundFit === 'stretch' ||
      data.backgroundFit === 'contain' ||
      data.backgroundFit === 'cover'
        ? data.backgroundFit
        : undefined,
    backgroundOffsetX:
      typeof data.backgroundOffsetX === 'number'
        ? data.backgroundOffsetX
        : undefined,
    backgroundOffsetY:
      typeof data.backgroundOffsetY === 'number'
        ? data.backgroundOffsetY
        : undefined,
    backgroundScale:
      typeof data.backgroundScale === 'number' ? data.backgroundScale : undefined,
    customGrids: Array.isArray(data.customGrids) ? data.customGrids : undefined,
    rollLog: Array.isArray(data.rollLog) ? data.rollLog : [],
    connectedUsers: presence,
    onDeckMonsters: dmDeck,
  };
}

function docToHomebrew(data: DocumentData): HomebrewEntry {
  return {
    id: String(data.id || ''),
    title: String(data.title || 'Untitled Homebrew'),
    system: (data.system as GameSystem) || '5e-2024',
    category: (data.category as HomebrewCategory) || 'Weapon',
    author: String(data.author || 'Community Creator'),
    authorUid: typeof data.authorUid === 'string' ? data.authorUid : undefined,
    levelOrCr: String(data.levelOrCr || ''),
    summary: String(data.summary || ''),
    mechanicsText: String(data.mechanicsText || ''),
    damageDice: typeof data.damageDice === 'string' ? data.damageDice : undefined,
    saveOrAc: typeof data.saveOrAc === 'string' ? data.saveOrAc : undefined,
    itemProperties:
      data.itemProperties && typeof data.itemProperties === 'object'
        ? (data.itemProperties as Record<string, string>)
        : undefined,
    upvotes: Number(data.upvotes) || 0,
    upvotedBy: Array.isArray(data.upvotedBy)
      ? (data.upvotedBy as string[])
      : [],
    createdAt: timestampToIsoDate(data.createdAt),
  };
}

// ============================================================================
// 1. Starter Workspace Seeding (Idempotent per UID)
// ============================================================================
const seedingPromises = new Map<string, Promise<void>>();

export async function ensureStarterWorkspaceInFirestore(user: User): Promise<void> {
  const uid = user.uid;
  const inflight = seedingPromises.get(uid);
  if (inflight) return inflight;

  const task = (async () => {
    try {
      const [charSnap, campSnap] = await Promise.all([
        getDocs(query(collection(db, 'characters'), where('ownerUid', '==', uid), limit(1))),
        getDocs(query(collection(db, 'campaigns'), where('memberUids', 'array-contains', uid), limit(1))),
      ]);
      if (!charSnap.empty || !campSnap.empty) return;

      const displayName = clampString(
        user.displayName || user.email?.split('@')[0],
        80,
        'Dungeon Master'
      );
      const bundle = buildStarterWorkspaceForUser(uid, displayName);

      // Batch 1: Campaigns, DM Private Secrets, DM Members, Invites
      const campBatch = writeBatch(db);
      for (const camp of bundle.campaigns) {
        const campRef = doc(db, 'campaigns', camp.id);
        campBatch.set(campRef, {
          ...buildCampaignFirestorePayload(uid, camp),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        const dmPrivateRef = doc(db, 'campaigns', camp.id, 'private', 'dm');
        campBatch.set(dmPrivateRef, {
          ...buildCampaignDmPrivatePayload(
            camp.id,
            uid,
            camp.inviteCode,
            camp.onDeckMonsters ?? []
          ),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        const memberRef = doc(db, 'campaigns', camp.id, 'members', uid);
        campBatch.set(memberRef, {
          uid,
          campaignId: camp.id,
          dmUid: uid,
          role: 'dm',
          displayName,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        const inviteRef = doc(db, 'campaignInvites', camp.inviteCode);
        campBatch.set(inviteRef, {
          inviteCode: camp.inviteCode,
          campaignId: camp.id,
          dmUid: uid,
          campaignName: clampString(camp.name, 120, 'Campaign'),
          system: camp.system,
          roomId: camp.roomId,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await campBatch.commit();

      // Batch 2: Characters, Maps, Combat Rooms, DM Room Decks
      const assetBatch = writeBatch(db);
      for (const ch of bundle.characters) {
        assetBatch.set(doc(db, 'characters', ch.id), {
          ...buildCharacterFirestorePayload(uid, ch, []),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const mp of bundle.maps) {
        assetBatch.set(doc(db, 'maps', mp.id), {
          ...buildTacticalMapFirestorePayload(uid, mp, [uid]),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const room of bundle.rooms) {
        assetBatch.set(doc(db, 'combatRooms', room.roomId), {
          ...buildCombatRoomFirestorePayload(uid, room, [uid]),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        assetBatch.set(doc(db, 'combatRooms', room.roomId, 'dmState', 'deck'), {
          roomId: room.roomId,
          ownerUid: uid,
          onDeckMonsters: stripUndefinedDeep((room.onDeckMonsters ?? []).slice(0, 60)),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await assetBatch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `starterWorkspace/${uid}`);
    }
  })();

  seedingPromises.set(uid, task);
  try {
    await task;
  } finally {
    seedingPromises.delete(uid);
  }
}

// ============================================================================
// 2. Characters (Real-time Subscriptions + Owner/DM Tiered Writes)
// ============================================================================
export function subscribeUserCharacters(
  uid: string,
  onData: (characters: CharacterSheet[], meta: CloudSyncMetadata) => void
): Unsubscribe {
  const ownMap = new Map<string, CharacterSheet>();
  const sharedMap = new Map<string, CharacterSheet>();
  let latestMeta: CloudSyncMetadata = {
    hasPendingWrites: false,
    fromCache: false,
    persistenceEnabled: isOfflinePersistenceEnabled,
  };

  const emit = () => {
    const merged = new Map<string, CharacterSheet>();
    for (const [id, c] of ownMap) merged.set(id, c);
    for (const [id, c] of sharedMap) {
      if (!merged.has(id)) merged.set(id, c);
    }
    onData(Array.from(merged.values()), latestMeta);
  };

  const unsubOwn = onSnapshot(
    query(collection(db, 'characters'), where('ownerUid', '==', uid)),
    { includeMetadataChanges: true },
    (snap) => {
      ownMap.clear();
      snap.docs.forEach((d) => {
        const char = docToCharacter(d.data());
        ownMap.set(char.id, char);
      });
      latestMeta = {
        hasPendingWrites: snap.metadata.hasPendingWrites,
        fromCache: snap.metadata.fromCache,
        persistenceEnabled: isOfflinePersistenceEnabled,
      };
      emit();
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'characters (owned)')
  );

  const unsubShared = onSnapshot(
    query(
      collection(db, 'characters'),
      where('sharedWithDmUids', 'array-contains', uid)
    ),
    (snap) => {
      sharedMap.clear();
      snap.docs.forEach((d) => {
        const char = docToCharacter(d.data());
        sharedMap.set(char.id, char);
      });
      emit();
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'characters (shared)')
  );

  return () => {
    unsubOwn();
    unsubShared();
  };
}

export async function saveCharacterInFirestore(
  actorUid: string,
  char: CharacterSheet,
  sharedWithDmUids?: string[]
): Promise<CharacterSheet> {
  const charId = sanitizeFirestoreId(char.id, 'char');
  const path = `characters/${charId}`;
  const ref = doc(db, 'characters', charId);

  try {
    const existingSnap = await getDoc(ref);
    if (!existingSnap.exists()) {
      const payload = buildCharacterFirestorePayload(
        actorUid,
        { ...char, id: charId },
        sharedWithDmUids ?? []
      );
      await setDoc(ref, {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return hydrateCharacterSheet({ ...char, id: charId, ownerUid: actorUid });
    }

    const existingData = existingSnap.data();
    const ownerUid = String(existingData.ownerUid || actorUid);
    const currentShared = Array.isArray(existingData.sharedWithDmUids)
      ? (existingData.sharedWithDmUids as string[])
      : [];

    if (ownerUid === actorUid) {
      const nextShared = sharedWithDmUids ?? currentShared;
      const fullPayload = buildCharacterFirestorePayload(
        ownerUid,
        { ...char, id: charId },
        nextShared
      );
      const { id: _id, ownerUid: _owner, ...updatable } = fullPayload;
      await updateDoc(ref, {
        ...updatable,
        updatedAt: serverTimestamp(),
      });
    } else if (currentShared.includes(actorUid)) {
      // Tier 2 Campaign DM combat sync (strictly bounded allowed fields)
      const fullPayload = buildCharacterFirestorePayload(
        ownerUid,
        { ...char, id: charId },
        currentShared
      );
      const dmPatch: Record<string, unknown> = {
        hp: fullPayload.hp,
        conditions: fullPayload.conditions,
        weapons: fullPayload.weapons,
        heroPoints: fullPayload.heroPoints,
        updatedAt: serverTimestamp(),
      };
      if (fullPayload.inventory !== undefined) {
        dmPatch.inventory = fullPayload.inventory;
      }
      if (fullPayload.goldPieces !== undefined) {
        dmPatch.goldPieces = fullPayload.goldPieces;
      }
      await updateDoc(ref, dmPatch);
    }

    return hydrateCharacterSheet({ ...char, id: charId, ownerUid });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCharacterInFirestore(charId: string): Promise<void> {
  const safeId = sanitizeFirestoreId(charId, 'char');
  const path = `characters/${safeId}`;
  try {
    await deleteDoc(doc(db, 'characters', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ============================================================================
// 3. Campaigns, DM Private Secrets & Invite Join
// ============================================================================
export function subscribeUserCampaigns(
  uid: string,
  onData: (campaigns: Campaign[], meta: CloudSyncMetadata) => void
): Unsubscribe {
  let baseDocs: DocumentData[] = [];
  const dmPrivateCache = new Map<string, DocumentData>();
  const dmPrivateUnsubs = new Map<string, Unsubscribe>();
  let latestMeta: CloudSyncMetadata = {
    hasPendingWrites: false,
    fromCache: false,
    persistenceEnabled: isOfflinePersistenceEnabled,
  };

  const emit = () => {
    const list = baseDocs.map((d) =>
      docToCampaign(d, d.dmUid === uid ? dmPrivateCache.get(String(d.id)) : null)
    );
    onData(list, latestMeta);
  };

  const unsubCampaigns = onSnapshot(
    query(collection(db, 'campaigns'), where('memberUids', 'array-contains', uid)),
    { includeMetadataChanges: true },
    (snap) => {
      baseDocs = snap.docs.map((d) => d.data());
      latestMeta = {
        hasPendingWrites: snap.metadata.hasPendingWrites,
        fromCache: snap.metadata.fromCache,
        persistenceEnabled: isOfflinePersistenceEnabled,
      };

      // Manage DM-only private listeners for campaigns owned by this user
      const ownedIds = new Set(
        baseDocs.filter((d) => d.dmUid === uid).map((d) => String(d.id))
      );

      for (const [campId, unsub] of dmPrivateUnsubs.entries()) {
        if (!ownedIds.has(campId)) {
          unsub();
          dmPrivateUnsubs.delete(campId);
          dmPrivateCache.delete(campId);
        }
      }

      for (const campId of ownedIds) {
        if (dmPrivateUnsubs.has(campId)) continue;
        const privPath = `campaigns/${campId}/private/dm`;
        const privUnsub = onSnapshot(
          doc(db, 'campaigns', campId, 'private', 'dm'),
          (privSnap) => {
            if (privSnap.exists()) {
              dmPrivateCache.set(campId, privSnap.data());
            } else {
              dmPrivateCache.delete(campId);
            }
            emit();
          },
          (err) => handleFirestoreError(err, OperationType.GET, privPath)
        );
        dmPrivateUnsubs.set(campId, privUnsub);
      }

      emit();
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'campaigns')
  );

  return () => {
    unsubCampaigns();
    for (const unsub of dmPrivateUnsubs.values()) {
      unsub();
    }
    dmPrivateUnsubs.clear();
  };
}

export async function createCampaignInFirestore(
  user: User,
  payload: {
    name: string;
    system: GameSystem;
    dmName: string;
    description: string;
    status: Campaign['status'];
    experienceProgression?: Campaign['experienceProgression'];
    campaignType?: Campaign['campaignType'];
    moduleId?: string;
    moduleTitle?: string;
    modulePublisher?: string;
    moduleLevelRange?: string;
    moduleSupportedSystems?: GameSystem[];
  }
): Promise<{ campaign: Campaign; maps: PresetMapDefinition[] }> {
  const uid = user.uid;
  const campId = sanitizeFirestoreId(
    `camp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    'camp'
  );
  const roomId = sanitizeFirestoreId(
    `room-${campId.replace(/^camp-/, '')}`,
    'room'
  );
  const inviteCode = generateInviteCode(payload.name);

  const selectedModule =
    payload.campaignType === 'module' && payload.moduleId
      ? getModuleById(CAMPAIGN_MODULES, payload.moduleId)
      : undefined;

  const moduleBooks = selectedModule
    ? cloneModuleBooksForCampaign(selectedModule)
    : undefined;
  const moduleMapFolios = selectedModule
    ? cloneModuleMapFoliosForCampaign(selectedModule)
    : undefined;

  const campaign: Campaign = {
    id: campId,
    name: clampString(payload.name, 120, 'New Campaign'),
    system: payload.system,
    dmUid: uid,
    dmName: clampString(
      payload.dmName || user.displayName || user.email?.split('@')[0],
      80,
      'Dungeon Master'
    ),
    description: clampString(payload.description, 2000, ''),
    inviteCode,
    roomId,
    status: payload.status || 'Active',
    experienceProgression: payload.experienceProgression,
    campaignType: payload.campaignType,
    moduleId: selectedModule?.id ?? payload.moduleId,
    moduleTitle: selectedModule?.title ?? payload.moduleTitle,
    modulePublisher: selectedModule?.publisher ?? payload.modulePublisher,
    moduleLevelRange: selectedModule?.levelRange ?? payload.moduleLevelRange,
    moduleSupportedSystems:
      selectedModule?.supportedSystems ?? payload.moduleSupportedSystems,
    moduleBooks,
    moduleMapFolios,
    players: [],
    onDeckMonsters: [],
    createdAt: new Date().toISOString().slice(0, 10),
  };

  const generatedMaps: PresetMapDefinition[] = selectedModule
    ? buildTacticalMapsFromModule(selectedModule, campId).map((m) => ({
        ...m,
        id: sanitizeFirestoreId(m.id, 'map'),
        ownerUid: uid,
        campaignId: campId,
        visibleToPlayers: true,
      }))
    : [];

  const initialRoom = createInitialRoomState(roomId);
  const firstMap = generatedMaps[0];
  const room: CombatRoomState = {
    ...initialRoom,
    roomId,
    ownerUid: uid,
    campaignId: campId,
    name: firstMap?.name || campaign.name,
    activeMapId: firstMap?.id,
    playersCanViewMap: true,
    system: campaign.system,
    gridCols: firstMap?.gridCols ?? initialRoom.gridCols,
    gridRows: firstMap?.gridRows ?? initialRoom.gridRows,
    terrain: firstMap ? { ...firstMap.terrain } : { ...initialRoom.terrain },
    fog: {},
    tokens: [],
    connectedUsers: [],
    onDeckMonsters: [],
  };

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'campaigns', campId), {
      ...buildCampaignFirestorePayload(uid, campaign),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.set(doc(db, 'campaigns', campId, 'private', 'dm'), {
      ...buildCampaignDmPrivatePayload(campId, uid, inviteCode, []),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.set(doc(db, 'campaigns', campId, 'members', uid), {
      uid,
      campaignId: campId,
      dmUid: uid,
      role: 'dm',
      displayName: campaign.dmName,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.set(doc(db, 'campaignInvites', inviteCode), {
      inviteCode,
      campaignId: campId,
      dmUid: uid,
      campaignName: campaign.name,
      system: campaign.system,
      roomId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.set(doc(db, 'combatRooms', roomId), {
      ...buildCombatRoomFirestorePayload(uid, room, [uid]),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.set(doc(db, 'combatRooms', roomId, 'dmState', 'deck'), {
      roomId,
      ownerUid: uid,
      onDeckMonsters: [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    for (const mp of generatedMaps) {
      batch.set(doc(db, 'maps', mp.id), {
        ...buildTacticalMapFirestorePayload(uid, mp, [uid]),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    await batch.commit();
    return { campaign, maps: generatedMaps };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `campaigns/${campId}`);
  }
}

export async function updateCampaignBookInFirestore(
  campaign: Campaign,
  volumeNumber: number,
  completed: boolean
): Promise<void> {
  if (!Array.isArray(campaign.moduleBooks)) return;
  const path = `campaigns/${campaign.id}`;
  const nextBooks = campaign.moduleBooks.map((bk) =>
    bk.volumeNumber === volumeNumber ? { ...bk, completed } : bk
  );
  try {
    await updateDoc(doc(db, 'campaigns', campaign.id), {
      moduleBooks: stripUndefinedDeep(nextBooks.slice(0, 20)),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateCampaignOnDeckInFirestore(
  uid: string,
  campaign: Campaign,
  onDeckMonsters: StagedMonsterEntry[]
): Promise<void> {
  const privPath = `campaigns/${campaign.id}/private/dm`;
  const cleanDeck = stripUndefinedDeep(onDeckMonsters.slice(0, 60));
  try {
    const privRef = doc(db, 'campaigns', campaign.id, 'private', 'dm');
    const privSnap = await getDoc(privRef);
    if (privSnap.exists()) {
      await updateDoc(privRef, {
        onDeckMonsters: cleanDeck,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(privRef, {
        ...buildCampaignDmPrivatePayload(
          campaign.id,
          uid,
          campaign.inviteCode || generateInviteCode(campaign.name),
          cleanDeck
        ),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    if (campaign.roomId) {
      const deckRef = doc(db, 'combatRooms', campaign.roomId, 'dmState', 'deck');
      const deckSnap = await getDoc(deckRef);
      if (deckSnap.exists()) {
        await updateDoc(deckRef, {
          onDeckMonsters: cleanDeck,
          updatedAt: serverTimestamp(),
        });
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, privPath);
  }
}

export async function deleteCampaignInFirestore(campaign: Campaign): Promise<void> {
  const path = `campaigns/${campaign.id}`;
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, 'campaigns', campaign.id));
    batch.delete(doc(db, 'campaigns', campaign.id, 'private', 'dm'));
    if (campaign.inviteCode) {
      const safeCode = normalizeInviteCode(campaign.inviteCode);
      if (safeCode) batch.delete(doc(db, 'campaignInvites', safeCode));
    }
    if (campaign.roomId) {
      batch.delete(doc(db, 'combatRooms', campaign.roomId));
      batch.delete(doc(db, 'combatRooms', campaign.roomId, 'dmState', 'deck'));
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function removeCampaignPlayerInFirestore(
  campaign: Campaign,
  playerId: string
): Promise<void> {
  const path = `campaigns/${campaign.id}`;
  const removed = campaign.players.find((p) => p.id === playerId);
  const nextPlayers = campaign.players.filter((p) => p.id !== playerId);
  const nextMemberUids = dedupeBoundedUids(
    [campaign.dmUid, ...nextPlayers.map((p) => p.userId)],
    25
  );

  try {
    await updateDoc(doc(db, 'campaigns', campaign.id), {
      players: stripUndefinedDeep(nextPlayers.slice(0, 25)),
      memberUids: nextMemberUids,
      updatedAt: serverTimestamp(),
    });
    if (removed?.userId && removed.userId !== campaign.dmUid) {
      await deleteDoc(
        doc(db, 'campaigns', campaign.id, 'members', removed.userId)
      ).catch(() => {});
      if (campaign.roomId) {
        await updateDoc(doc(db, 'combatRooms', campaign.roomId), {
          memberUids: nextMemberUids,
          updatedAt: serverTimestamp(),
        }).catch(() => {});
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function joinCampaignByInviteCodeInFirestore(
  user: User,
  payload: {
    joinLinkOrCode: string;
    playerName: string;
    characterId?: string;
    characterName?: string;
  }
): Promise<{ campaign?: Campaign; error?: string }> {
  const code = normalizeInviteCode(payload.joinLinkOrCode);
  if (!code) {
    return { error: 'Enter a valid invite link or campaign code.' };
  }

  try {
    const inviteSnap = await getDoc(doc(db, 'campaignInvites', code));
    if (!inviteSnap.exists()) {
      return { error: 'No campaign found for that invite link or code.' };
    }
    const invite = inviteSnap.data();
    const campaignId = String(invite.campaignId || '');
    const dmUid = String(invite.dmUid || '');
    const roomId = String(invite.roomId || '');
    const uid = user.uid;
    const displayName = clampString(
      payload.playerName || user.displayName || user.email?.split('@')[0],
      80,
      'Adventurer'
    );

    // Step 1: Create verified member document proving knowledge of inviteCode
    const memberRef = doc(db, 'campaigns', campaignId, 'members', uid);
    const existingMember = await getDoc(memberRef);
    if (!existingMember.exists() && dmUid !== uid) {
      const memberDoc: Record<string, unknown> = {
        uid,
        campaignId,
        dmUid,
        role: 'player',
        displayName,
        inviteCode: code,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (payload.characterId) {
        memberDoc.characterId = clampString(payload.characterId, 128);
      }
      await setDoc(memberRef, memberDoc);
    }

    // Step 2: Read campaign (now permitted via verified member doc!) and enroll in memberUids + players
    const campRef = doc(db, 'campaigns', campaignId);
    const campSnap = await getDoc(campRef);
    if (!campSnap.exists()) {
      return { error: 'That campaign is no longer active.' };
    }
    const campData = campSnap.data();
    const existingPlayers = Array.isArray(campData.players)
      ? (campData.players as CampaignPlayer[])
      : [];
    const existingMemberUids = Array.isArray(campData.memberUids)
      ? (campData.memberUids as string[])
      : [dmUid];

    const alreadyInPlayers = existingPlayers.some(
      (p) =>
        p.userId === uid &&
        (!payload.characterId || p.characterId === payload.characterId)
    );
    const nextPlayers: CampaignPlayer[] = alreadyInPlayers
      ? existingPlayers
      : [
          ...existingPlayers.filter(
            (p) => !(payload.characterId && p.characterId === payload.characterId)
          ),
          stripUndefinedDeep({
            id: `cp-${uid.slice(0, 8)}-${Date.now()}`,
            userId: uid,
            playerName: displayName,
            characterId: payload.characterId,
            characterName: payload.characterName,
            joinedAt: new Date().toISOString().slice(0, 10),
          }),
        ].slice(0, 25);

    const nextMemberUids = dedupeBoundedUids([...existingMemberUids, uid], 25);

    await updateDoc(campRef, {
      players: stripUndefinedDeep(nextPlayers),
      memberUids: nextMemberUids,
      updatedAt: serverTimestamp(),
    });

    // Step 3: Enroll player in Combat Room memberUids (atomic Tier 3 rule)
    if (roomId) {
      const roomRef = doc(db, 'combatRooms', roomId);
      const roomSnap = await getDoc(roomRef);
      if (roomSnap.exists()) {
        const roomMembers = Array.isArray(roomSnap.data().memberUids)
          ? (roomSnap.data().memberUids as string[])
          : [dmUid];
        if (!roomMembers.includes(uid)) {
          await updateDoc(roomRef, {
            memberUids: dedupeBoundedUids([...roomMembers, uid], 25),
            updatedAt: serverTimestamp(),
          });
        }
      }
    }

    // Step 4: Share selected character with the Campaign DM for live combat sync
    if (payload.characterId && dmUid && dmUid !== uid) {
      const charRef = doc(db, 'characters', payload.characterId);
      const charSnap = await getDoc(charRef);
      if (charSnap.exists() && charSnap.data().ownerUid === uid) {
        const prevShared = Array.isArray(charSnap.data().sharedWithDmUids)
          ? (charSnap.data().sharedWithDmUids as string[])
          : [];
        await updateDoc(charRef, {
          campaignId,
          sharedWithDmUids: dedupeBoundedUids([...prevShared, dmUid], 10),
          updatedAt: serverTimestamp(),
        });
      }
    }

    return {
      campaign: docToCampaign(
        { ...campData, players: nextPlayers, memberUids: nextMemberUids },
        null
      ),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `campaignInvites/${code}`);
  }
}

export async function assignCharacterToCampaignInFirestore(
  user: User,
  targetCampaign: Campaign,
  character: CharacterSheet,
  playerName?: string
): Promise<void> {
  const uid = user.uid;
  const displayName = clampString(
    playerName || user.displayName || user.email?.split('@')[0],
    80,
    'Adventurer'
  );
  const nextPlayers: CampaignPlayer[] = [
    ...targetCampaign.players.filter((p) => p.characterId !== character.id),
    stripUndefinedDeep({
      id: `cp-${character.id}`,
      userId: character.ownerUid || uid,
      playerName: displayName,
      characterId: character.id,
      characterName: character.name,
      joinedAt: new Date().toISOString().slice(0, 10),
    }),
  ].slice(0, 25);

  const nextMemberUids = dedupeBoundedUids(
    [targetCampaign.dmUid, ...nextPlayers.map((p) => p.userId), uid],
    25
  );

  try {
    await updateDoc(doc(db, 'campaigns', targetCampaign.id), {
      players: stripUndefinedDeep(nextPlayers),
      memberUids: nextMemberUids,
      updatedAt: serverTimestamp(),
    });

    if (character.ownerUid === uid) {
      const sharedWithDmUids =
        targetCampaign.dmUid && targetCampaign.dmUid !== uid
          ? [targetCampaign.dmUid]
          : [];
      await updateDoc(doc(db, 'characters', character.id), {
        campaignId: targetCampaign.id,
        sharedWithDmUids,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.UPDATE,
      `campaigns/${targetCampaign.id}`
    );
  }
}

// ============================================================================
// 4. Tactical Maps
// ============================================================================
export function subscribeUserMaps(
  uid: string,
  onData: (maps: PresetMapDefinition[], meta: CloudSyncMetadata) => void
): Unsubscribe {
  const ownMaps = new Map<string, PresetMapDefinition>();
  const sharedMaps = new Map<string, PresetMapDefinition>();
  let latestMeta: CloudSyncMetadata = {
    hasPendingWrites: false,
    fromCache: false,
    persistenceEnabled: isOfflinePersistenceEnabled,
  };

  const emit = () => {
    const merged = new Map<string, PresetMapDefinition>();
    for (const [id, m] of ownMaps) merged.set(id, m);
    for (const [id, m] of sharedMaps) {
      if (!merged.has(id)) merged.set(id, m);
    }
    onData(Array.from(merged.values()), latestMeta);
  };

  const unsubOwn = onSnapshot(
    query(collection(db, 'maps'), where('ownerUid', '==', uid)),
    { includeMetadataChanges: true },
    (snap) => {
      ownMaps.clear();
      snap.docs.forEach((d) => {
        const mp = docToTacticalMap(d.data());
        ownMaps.set(mp.id, mp);
      });
      latestMeta = {
        hasPendingWrites: snap.metadata.hasPendingWrites,
        fromCache: snap.metadata.fromCache,
        persistenceEnabled: isOfflinePersistenceEnabled,
      };
      emit();
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'maps (owned)')
  );

  const unsubShared = onSnapshot(
    query(
      collection(db, 'maps'),
      where('visibleToPlayers', '==', true),
      where('memberUids', 'array-contains', uid)
    ),
    (snap) => {
      sharedMaps.clear();
      snap.docs.forEach((d) => {
        const mp = docToTacticalMap(d.data());
        sharedMaps.set(mp.id, mp);
      });
      emit();
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'maps (shared)')
  );

  return () => {
    unsubOwn();
    unsubShared();
  };
}

export async function createMapInFirestore(
  uid: string,
  mapData: Omit<PresetMapDefinition, 'id'>,
  memberUids: string[] = []
): Promise<PresetMapDefinition> {
  const id = sanitizeFirestoreId(
    `map-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    'map'
  );
  const fullMap: PresetMapDefinition = {
    ...mapData,
    id,
    ownerUid: uid,
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  const path = `maps/${id}`;
  try {
    await setDoc(doc(db, 'maps', id), {
      ...buildTacticalMapFirestorePayload(uid, fullMap, memberUids),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return fullMap;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateMapInFirestore(
  uid: string,
  mapId: string,
  existingMap: PresetMapDefinition,
  patch: Partial<TacticalMap>,
  memberUids: string[] = []
): Promise<PresetMapDefinition> {
  const safeId = sanitizeFirestoreId(mapId, 'map');
  const path = `maps/${safeId}`;
  const merged: PresetMapDefinition = {
    ...existingMap,
    ...patch,
    id: safeId,
    ownerUid: existingMap.ownerUid || uid,
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  const payload = buildTacticalMapFirestorePayload(uid, merged, memberUids);
  const { id: _id, ownerUid: _owner, ...updatable } = payload;
  try {
    const ref = doc(db, 'maps', safeId);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        ...updatable,
        updatedAt: serverTimestamp(),
      });
    }
    return merged;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteMapInFirestore(mapId: string): Promise<void> {
  const safeId = sanitizeFirestoreId(mapId, 'map');
  const path = `maps/${safeId}`;
  try {
    await deleteDoc(doc(db, 'maps', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ============================================================================
// 5. Combat Rooms (Real-time Virtual Tabletop + Offline Sync)
// ============================================================================
export function subscribeCombatRoomInFirestore(
  roomId: string,
  uid: string,
  onRoom: (
    room: CombatRoomState,
    serverRole: 'GM' | 'Player',
    meta: CloudSyncMetadata
  ) => void,
  onAccessError: (message: string) => void
): Unsubscribe {
  const safeRoomId = sanitizeFirestoreId(roomId, 'room');
  let latestRoomDoc: DocumentData | null = null;
  let latestPresence: ConnectedRoomUser[] = [];
  let latestDmDeck: StagedMonsterEntry[] | undefined = undefined;
  let latestMeta: CloudSyncMetadata = {
    hasPendingWrites: false,
    fromCache: false,
    persistenceEnabled: isOfflinePersistenceEnabled,
  };
  let dmDeckUnsub: Unsubscribe | null = null;

  const emit = () => {
    if (!latestRoomDoc) return;
    const isDm = latestRoomDoc.ownerUid === uid;
    const built = docToCombatRoom(
      latestRoomDoc,
      latestPresence,
      isDm ? latestDmDeck ?? [] : undefined
    );
    onRoom(built, isDm ? 'GM' : 'Player', latestMeta);
  };

  const roomPath = `combatRooms/${safeRoomId}`;
  const unsubRoom = onSnapshot(
    doc(db, 'combatRooms', safeRoomId),
    { includeMetadataChanges: true },
    (snap) => {
      if (!snap.exists()) {
        onAccessError(
          'Combat room not initialized yet. Select or create a campaign to open its table.'
        );
        return;
      }
      latestRoomDoc = snap.data();
      latestMeta = {
        hasPendingWrites: snap.metadata.hasPendingWrites,
        fromCache: snap.metadata.fromCache,
        persistenceEnabled: isOfflinePersistenceEnabled,
      };

      const isDm = latestRoomDoc.ownerUid === uid;
      if (isDm && !dmDeckUnsub) {
        const deckPath = `combatRooms/${safeRoomId}/dmState/deck`;
        dmDeckUnsub = onSnapshot(
          doc(db, 'combatRooms', safeRoomId, 'dmState', 'deck'),
          (deckSnap) => {
            latestDmDeck = deckSnap.exists()
              ? ((deckSnap.data().onDeckMonsters as StagedMonsterEntry[]) ?? [])
              : [];
            emit();
          },
          (err) => handleFirestoreError(err, OperationType.GET, deckPath)
        );
      } else if (!isDm && dmDeckUnsub) {
        dmDeckUnsub();
        dmDeckUnsub = null;
        latestDmDeck = undefined;
      }

      emit();
    },
    (err) => {
      onAccessError('Sign in or join this campaign to access its combat table.');
      handleFirestoreError(err, OperationType.GET, roomPath);
    }
  );

  const presencePath = `combatRooms/${safeRoomId}/presence`;
  const unsubPresence = onSnapshot(
    query(
      collection(db, 'combatRooms', safeRoomId, 'presence'),
      where('roomMemberUids', 'array-contains', uid)
    ),
    (snap) => {
      latestPresence = snap.docs.map((d) => {
        const p = d.data();
        return {
          id: String(p.uid || d.id),
          uid: String(p.uid || d.id),
          name: String(p.name || 'Adventurer'),
          role: p.role === 'GM' ? 'GM' : 'Player',
          color: String(p.color || '#D99A32'),
          characterId:
            typeof p.characterId === 'string' && p.characterId
              ? p.characterId
              : undefined,
        };
      });
      emit();
    },
    (err) => handleFirestoreError(err, OperationType.LIST, presencePath)
  );

  return () => {
    unsubRoom();
    unsubPresence();
    if (dmDeckUnsub) dmDeckUnsub();
  };
}

export async function upsertCombatPresenceInFirestore(
  roomId: string,
  uid: string,
  roomOwnerUid: string,
  roomMemberUids: string[],
  userName: string,
  characterId?: string
): Promise<void> {
  const safeRoomId = sanitizeFirestoreId(roomId, 'room');
  const path = `combatRooms/${safeRoomId}/presence/${uid}`;
  const ref = doc(db, 'combatRooms', safeRoomId, 'presence', uid);
  const isDm = roomOwnerUid === uid;
  const members = dedupeBoundedUids([roomOwnerUid, ...roomMemberUids, uid], 25);

  const fields: Record<string, unknown> = {
    roomMemberUids: members,
    name: clampString(userName, 80, 'Adventurer'),
    role: isDm ? 'GM' : 'Player',
    color: isDm ? '#D99A32' : '#8B5CF6',
    updatedAt: serverTimestamp(),
  };
  if (characterId) {
    fields.characterId = clampString(characterId, 128);
  }

  try {
    const existing = await getDoc(ref);
    if (!existing.exists()) {
      await setDoc(ref, {
        uid,
        roomId: safeRoomId,
        roomOwnerUid,
        ...fields,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, fields);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function applyCombatRoomEventInFirestore(
  room: CombatRoomState,
  eventType: string,
  payload: Record<string, unknown>,
  actorUid: string,
  isDm: boolean,
  actorCharacterId?: string
): Promise<{ deniedReason?: string }> {
  const result = computeCombatRoomMutation(
    room,
    eventType,
    payload,
    actorUid,
    isDm,
    actorCharacterId
  );
  if (result.deniedReason) {
    return { deniedReason: result.deniedReason };
  }

  const safeRoomId = sanitizeFirestoreId(room.roomId, 'room');
  const roomPath = `combatRooms/${safeRoomId}`;

  try {
    if (result.roomPatch && Object.keys(result.roomPatch).length > 0) {
      await updateDoc(doc(db, 'combatRooms', safeRoomId), {
        ...result.roomPatch,
        updatedAt: serverTimestamp(),
      });
    }
    if (isDm && result.dmDeckMonsters !== undefined) {
      const deckRef = doc(db, 'combatRooms', safeRoomId, 'dmState', 'deck');
      const deckSnap = await getDoc(deckRef);
      const cleanDeck = stripUndefinedDeep(result.dmDeckMonsters.slice(0, 60));
      if (deckSnap.exists()) {
        await updateDoc(deckRef, {
          onDeckMonsters: cleanDeck,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(deckRef, {
          roomId: safeRoomId,
          ownerUid: actorUid,
          onDeckMonsters: cleanDeck,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }
    return {};
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, roomPath);
  }
}

export async function pushMapToCombatRoomInFirestore(
  uid: string,
  targetRoomId: string,
  map: MapLoadPayload,
  campaign?: Campaign
): Promise<void> {
  const safeRoomId = sanitizeFirestoreId(targetRoomId, 'room');
  const roomPath = `combatRooms/${safeRoomId}`;
  const roomRef = doc(db, 'combatRooms', safeRoomId);

  try {
    const snap = await getDoc(roomRef);
    const memberUids = dedupeBoundedUids(
      [
        uid,
        ...(campaign?.players ?? []).map((p) => p.userId),
      ],
      25
    );

    if (!snap.exists()) {
      const freshRoom = createInitialRoomState(safeRoomId);
      const mutation = computeCombatRoomMutation(
        { ...freshRoom, ownerUid: uid, campaignId: campaign?.id },
        'map:load',
        map as unknown as Record<string, unknown>,
        uid,
        true
      );
      const mergedRoom: CombatRoomState = {
        ...freshRoom,
        ...(mutation.roomPatch as Partial<CombatRoomState>),
        roomId: safeRoomId,
        ownerUid: uid,
        campaignId: campaign?.id,
        system: campaign?.system ?? freshRoom.system,
        tokens: [],
      };
      await setDoc(roomRef, {
        ...buildCombatRoomFirestorePayload(uid, mergedRoom, memberUids),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      if (mutation.dmDeckMonsters) {
        await setDoc(doc(db, 'combatRooms', safeRoomId, 'dmState', 'deck'), {
          roomId: safeRoomId,
          ownerUid: uid,
          onDeckMonsters: stripUndefinedDeep(mutation.dmDeckMonsters.slice(0, 60)),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      return;
    }

    const currentRoom = docToCombatRoom(snap.data(), []);
    await applyCombatRoomEventInFirestore(
      currentRoom,
      'map:load',
      map as unknown as Record<string, unknown>,
      uid,
      true
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, roomPath);
  }
}

// ============================================================================
// 6. Community Homebrew (Public Compendium + Anti-Stuffing Upvotes)
// ============================================================================
export function subscribeHomebrewInFirestore(
  onData: (entries: HomebrewEntry[]) => void
): Unsubscribe {
  const q = query(collection(db, 'homebrew'), where('isPublic', '==', true));
  return onSnapshot(
    q,
    (snap) => {
      const byId = new Map<string, HomebrewEntry>();
      for (const seed of SEED_HOMEBREW) {
        byId.set(seed.id, seed);
      }
      for (const d of snap.docs) {
        const entry = docToHomebrew(d.data());
        byId.set(entry.id, entry);
      }
      onData(Array.from(byId.values()));
    },
    (err) => {
      // Fallback cleanly to curated seed catalog while reporting structured diagnostics
      onData([...SEED_HOMEBREW]);
      handleFirestoreError(err, OperationType.LIST, 'homebrew');
    }
  );
}

export async function fetchHomebrewOnceFromFirestore(): Promise<HomebrewEntry[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'homebrew'), where('isPublic', '==', true))
    );
    const byId = new Map<string, HomebrewEntry>();
    for (const seed of SEED_HOMEBREW) byId.set(seed.id, seed);
    for (const d of snap.docs) {
      const entry = docToHomebrew(d.data());
      byId.set(entry.id, entry);
    }
    return Array.from(byId.values());
  } catch {
    return [...SEED_HOMEBREW];
  }
}

export async function createHomebrewInFirestore(
  user: User,
  input: {
    title: string;
    system: GameSystem;
    category: HomebrewCategory;
    author: string;
    levelOrCr?: string;
    summary: string;
    mechanicsText?: string;
    damageDice?: string;
    saveOrAc?: string;
    itemProperties?: Record<string, string>;
  }
): Promise<HomebrewEntry> {
  const id = sanitizeFirestoreId(
    `hb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    'hb'
  );
  const path = `homebrew/${id}`;
  const payload = buildHomebrewFirestorePayload(user.uid, { ...input, id });
  try {
    await setDoc(doc(db, 'homebrew', id), {
      ...payload,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docToHomebrew({
      ...payload,
      createdAt: new Date().toISOString().slice(0, 10),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function toggleHomebrewUpvoteInFirestore(
  user: User,
  entry: HomebrewEntry
): Promise<HomebrewEntry> {
  const safeId = sanitizeFirestoreId(entry.id, 'hb');
  const path = `homebrew/${safeId}`;
  const ref = doc(db, 'homebrew', safeId);

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      // Built-in seed entry: toggle locally in memory without mutating author ownership
      const prevVoters = entry.upvotedBy ?? [];
      const hasVoted = prevVoters.includes(user.uid);
      const nextVoters = hasVoted
        ? prevVoters.filter((u) => u !== user.uid)
        : [...prevVoters, user.uid];
      return {
        ...entry,
        upvotes: Math.max(0, entry.upvotes + (hasVoted ? -1 : 1)),
        upvotedBy: nextVoters,
      };
    }

    const data = snap.data();
    const existingVoters = Array.isArray(data.upvotedBy)
      ? (data.upvotedBy as string[])
      : [];
    const existingVotes = Number(data.upvotes) || 0;
    const hasVoted = existingVoters.includes(user.uid);
    const nextVoters = hasVoted
      ? existingVoters.filter((u) => u !== user.uid)
      : [...existingVoters, user.uid];
    const nextVotes = hasVoted ? Math.max(0, existingVotes - 1) : existingVotes + 1;

    await updateDoc(ref, {
      upvotes: nextVotes,
      upvotedBy: nextVoters,
      updatedAt: serverTimestamp(),
    });

    return docToHomebrew({
      ...data,
      upvotes: nextVotes,
      upvotedBy: nextVoters,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteHomebrewInFirestore(entryId: string): Promise<void> {
  const safeId = sanitizeFirestoreId(entryId, 'hb');
  const path = `homebrew/${safeId}`;
  try {
    await deleteDoc(doc(db, 'homebrew', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
