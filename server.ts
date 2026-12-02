import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import { WebSocket, WebSocketServer } from 'ws';
import {
  COMPENDIUM_ENTRIES,
  EDITION_COMPARISONS,
  OFFICIAL_RULEBOOKS,
} from './src/data/compendiumData.ts';
import {
  createInitialRoomState,
  PRESET_MAPS,
  SEED_CAMPAIGNS,
  SEED_CHARACTERS,
  SEED_HOMEBREW,
  type PresetMapDefinition,
} from './src/data/seedCharacters.ts';
import { hydrateCharacterSheet } from './src/engine/editionSkills.ts';
import { CAMPAIGN_MODULES } from './src/data/campaignModulesData.ts';
import { MONSTER_CODEX } from './src/data/monsterCodexData.ts';
import { NPC_CODEX } from './src/data/npcCodexData.ts';
import {
  buildTacticalMapsFromModule,
  cloneModuleBooksForCampaign,
  cloneModuleMapFoliosForCampaign,
  getCompatibleModuleCounts,
  getModuleById,
  isModuleCompatibleWithSystem,
  searchCampaignModules,
  type ModuleCompatibilityFilter,
} from './src/engine/campaignModules.ts';
import {
  addMonsterToOnDeck,
  buildTokenFromStagedMonster,
  getCodexBooksForSystem,
  mergeOnDeckLists,
  removeMonsterFromOnDeck,
  searchMonsterCodex,
  updateOnDeckQuantity,
} from './src/engine/monsterCodex.ts';
import {
  getNpcBooksForSystem,
  getNpcRoles,
  searchNpcCodex,
} from './src/engine/npcCodex.ts';
import { calculateArmorClass } from './src/engine/rulesMath.ts';
import {
  buildSourcebookReferencePdf,
  sanitizePdfFilename,
  validatePdfUploadBuffer,
} from './src/engine/sourcebookPdfGenerator.ts';
import { sanitizeCustomMapGrids } from './src/utils/mapBackgroundLoader.ts';
import { applyFogToCellKeys, sanitizeFogRecord } from './src/utils/fogOfWar.ts';
import type {
  AoETemplate,
  Campaign,
  CampaignSourceType,
  CharacterSheet,
  CombatRollEvent,
  CombatRoomState,
  CreatureType,
  GameSystem,
  HomebrewEntry,
  MapToken,
  NpcRoleCategory,
  StagedMonsterEntry,
  TacticalMap,
  TerrainType,
} from './src/types/ttrpg.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BUNDLED_DATA_DIR = path.join(__dirname, 'data');

function resolveWritableDataDir(): string {
  const candidates = [
    process.env.MYTHOSFORGE_DATA_DIR,
    BUNDLED_DATA_DIR,
    path.join(os.tmpdir(), 'mythosforge-data'),
  ].filter((p): p is string => Boolean(p && p.trim()));

  for (const dir of candidates) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      fs.accessSync(dir, fs.constants.W_OK);
      return dir;
    } catch {
      // Try next writable directory candidate
    }
  }
  return path.join(os.tmpdir(), 'mythosforge-data');
}

const DATA_DIR = resolveWritableDataDir();
const STORE_PATH = path.join(DATA_DIR, 'tome-store.json');
const BUNDLED_STORE_PATH = path.join(BUNDLED_DATA_DIR, 'tome-store.json');
const PDFS_DIR = path.resolve(DATA_DIR, 'pdfs');
const PDF_MANIFEST_PATH = path.resolve(PDFS_DIR, 'manifest.json');

interface UploadedPdfMeta {
  fileName: string;
  sizeBytes: number;
  uploadedAt: string;
}

const BOOK_BY_ID = new Map(OFFICIAL_RULEBOOKS.map((b) => [b.id, b]));

function resolveConfinedBookPdfPath(bookId: string): string | null {
  if (!BOOK_BY_ID.has(bookId) || !/^[a-z0-9-]+$/i.test(bookId)) {
    return null;
  }
  const resolved = path.resolve(PDFS_DIR, `${bookId}.pdf`);
  if (!resolved.startsWith(PDFS_DIR + path.sep)) {
    return null;
  }
  return resolved;
}

function loadPdfManifest(): Record<string, UploadedPdfMeta> {
  try {
    if (!fs.existsSync(PDF_MANIFEST_PATH)) return {};
    const parsed = JSON.parse(fs.readFileSync(PDF_MANIFEST_PATH, 'utf-8')) as Record<
      string,
      UploadedPdfMeta
    >;
    const clean: Record<string, UploadedPdfMeta> = {};
    for (const [bookId, meta] of Object.entries(parsed)) {
      const pdfPath = resolveConfinedBookPdfPath(bookId);
      if (pdfPath && fs.existsSync(pdfPath) && meta && typeof meta.fileName === 'string') {
        clean[bookId] = meta;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

function savePdfManifest(manifest: Record<string, UploadedPdfMeta>): void {
  fs.mkdirSync(PDFS_DIR, { recursive: true });
  fs.writeFileSync(PDF_MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf-8');
}

interface PersistedStore {
  characters: CharacterSheet[];
  homebrew: HomebrewEntry[];
  maps: PresetMapDefinition[];
  campaigns: Campaign[];
  rooms: Record<string, CombatRoomState>;
}

const VALID_HOMEBREW_CATEGORIES = new Set<string>([
  'Weapon',
  'Armor',
  'Magic Weapon',
  'Magic Armor',
  'Spell',
  'Feat',
  'Class',
  'Subclass',
]);

function normalizeHomebrewEntries(existing?: HomebrewEntry[]): HomebrewEntry[] {
  if (!existing?.length) return [...SEED_HOMEBREW];
  const migrated: HomebrewEntry[] = [];
  const seenIds = new Set<string>();

  for (const item of existing) {
    const rawCat = String(item.category);
    let nextCat: HomebrewEntry['category'] | null = null;
    if (VALID_HOMEBREW_CATEGORIES.has(rawCat)) {
      nextCat = rawCat as HomebrewEntry['category'];
    } else if (rawCat === 'Magic Item') {
      nextCat = 'Magic Armor';
    }
    if (!nextCat) continue;
    seenIds.add(item.id);
    migrated.push({ ...item, category: nextCat });
  }

  for (const seed of SEED_HOMEBREW) {
    if (!seenIds.has(seed.id)) {
      migrated.push(seed);
    }
  }

  return migrated;
}

function findBestCampaignForSystem(
  campaigns: Campaign[],
  system: GameSystem
): Campaign | undefined {
  return (
    campaigns.find((c) => c.system === system) ??
    campaigns[0]
  );
}

function normalizeCampaignsAndRooms(
  campaigns: Campaign[],
  rooms: Record<string, CombatRoomState>,
  maps: PresetMapDefinition[],
  characters: CharacterSheet[]
) {
  const legacyCharMap: Record<string, { id: string; name: string }> = {
    'char-55e-paladin': { id: 'char-kaelen-5e24', name: 'Kaelen Voss' },
    'char-5e-wizard': { id: 'char-seraphina-5e14', name: 'Seraphina Vance' },
    'char-pf2e-cleric': { id: 'char-lyra-pf2e', name: 'Lyra Ashwind' },
  };

  // Ensure the seeded PF1e campaign exists if Varek Ironveil is present and no PF1e campaign exists
  const hasPf1eChar = characters.some((c) => c.system === 'pf1e');
  const hasPf1eCampaign = campaigns.some((c) => c.system === 'pf1e');
  if (hasPf1eChar && !hasPf1eCampaign) {
    const seedVarisian = SEED_CAMPAIGNS.find((c) => c.id === 'camp-varisian-spire');
    if (seedVarisian) {
      campaigns.push({
        ...seedVarisian,
        players: seedVarisian.players.map((p) => ({ ...p })),
      });
    }
    const seedVarisianMap = PRESET_MAPS.find((m) => m.id === 'map-varisian-keep');
    if (seedVarisianMap && !maps.some((m) => m.id === seedVarisianMap.id)) {
      maps.push({ ...seedVarisianMap, terrain: { ...seedVarisianMap.terrain } });
    }
  }

  for (const camp of campaigns) {
    for (const pl of camp.players) {
      if (pl.characterId && legacyCharMap[pl.characterId]) {
        const mapped = legacyCharMap[pl.characterId];
        pl.characterId = mapped.id;
        pl.characterName = mapped.name;
      }
    }
  }

  // Ensure every map belongs to a valid campaign
  const validCampaignIds = new Set(campaigns.map((c) => c.id));
  const fallbackCampaignId = campaigns[0]?.id;
  for (const m of maps) {
    if (m.visibleToPlayers === undefined) {
      m.visibleToPlayers = m.id !== 'map-crossroads-tavern';
    }
    if ((!m.campaignId || !validCampaignIds.has(m.campaignId)) && fallbackCampaignId) {
      m.campaignId = fallbackCampaignId;
    }
  }

  // Ensure every character is placed in a respective campaign and has campaignId synced
  for (const char of characters) {
    let assignedCamp = campaigns.find((c) =>
      c.players.some(
        (p) =>
          p.characterId === char.id ||
          (p.characterName && p.characterName.toLowerCase() === char.name.toLowerCase())
      )
    );
    if (!assignedCamp && campaigns.length > 0) {
      assignedCamp =
        (char.campaignId && campaigns.find((c) => c.id === char.campaignId)) ||
        findBestCampaignForSystem(campaigns, char.system);
      if (assignedCamp) {
        assignedCamp.players.push({
          id: `cp-auto-${char.id}`,
          playerName: `${char.name.split(' ')[0]}'s Player`,
          characterId: char.id,
          characterName: char.name,
          joinedAt: new Date().toISOString().slice(0, 10),
        });
      }
    }
    if (assignedCamp) {
      char.campaignId = assignedCamp.id;
    }
  }

  // Migrate any legacy /src/assets/images/ URLs to production-safe /images/
  for (const char of characters) {
    if (char.portraitUrl?.startsWith('/src/assets/images/')) {
      char.portraitUrl = char.portraitUrl.replace('/src/assets/images/', '/images/');
    }
  }

  for (const room of Object.values(rooms)) {
    if (room.playersCanViewMap === undefined) {
      room.playersCanViewMap = true;
    }
    for (const tok of room.tokens) {
      if (tok.portraitUrl?.startsWith('/src/assets/images/')) {
        tok.portraitUrl = tok.portraitUrl.replace('/src/assets/images/', '/images/');
      }
      if (!tok.characterId) {
        if (tok.id === 'tok-kaelen' || tok.name === 'Kaelen Voss') {
          tok.characterId = 'char-kaelen-5e24';
          tok.ownerName = tok.ownerName || 'Alex';
        } else if (tok.id === 'tok-seraphina' || tok.name === 'Seraphina Vance') {
          tok.characterId = 'char-seraphina-5e14';
          tok.ownerName = tok.ownerName || 'Morgan';
        }
      }
    }
  }
}

function loadStore(): PersistedStore {
  try {
    const readPath = fs.existsSync(STORE_PATH)
      ? STORE_PATH
      : fs.existsSync(BUNDLED_STORE_PATH)
        ? BUNDLED_STORE_PATH
        : null;
    if (readPath) {
      const raw = fs.readFileSync(readPath, 'utf-8');
      const parsed = JSON.parse(raw) as PersistedStore;
      const characters = parsed.characters?.length
        ? parsed.characters.map(hydrateCharacterSheet)
        : [...SEED_CHARACTERS];
      const maps = parsed.maps?.length ? parsed.maps : [...PRESET_MAPS];
      const campaigns = parsed.campaigns?.length ? parsed.campaigns : [...SEED_CAMPAIGNS];
      const rooms = parsed.rooms ?? { 'table-alpha': createInitialRoomState('table-alpha') };
      normalizeCampaignsAndRooms(campaigns, rooms, maps, characters);
      return {
        characters,
        homebrew: normalizeHomebrewEntries(parsed.homebrew),
        maps,
        campaigns,
        rooms,
      };
    }
  } catch (err) {
    console.warn('Failed to load tome-store.json, initializing defaults:', err);
  }

  const characters = SEED_CHARACTERS.map((c) => ({ ...c }));
  const maps = PRESET_MAPS.map((m) => ({ ...m, terrain: { ...m.terrain } }));
  const campaigns = SEED_CAMPAIGNS.map((c) => ({
    ...c,
    players: c.players.map((p) => ({ ...p })),
  }));
  const rooms = {
    'table-alpha': createInitialRoomState('table-alpha'),
  };
  normalizeCampaignsAndRooms(campaigns, rooms, maps, characters);
  return {
    characters,
    homebrew: [...SEED_HOMEBREW],
    maps,
    campaigns,
    rooms,
  };
}

let store: PersistedStore = loadStore();

let saveTimeout: NodeJS.Timeout | null = null;
function scheduleSave() {
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to persist store:', err);
    }
  }, 150);
}

function getOrCreateRoom(roomId: string): CombatRoomState {
  const safeId = roomId.trim() || 'table-alpha';
  if (!store.rooms[safeId]) {
    const campaign = store.campaigns.find((c) => c.roomId === safeId);
    const campMap = campaign
      ? store.maps.find((m) => m.campaignId === campaign.id)
      : undefined;

    if (campaign) {
      const pcTokens: MapToken[] = campaign.players
        .map((pl, idx) => {
          const char = store.characters.find(
            (c) =>
              c.id === pl.characterId ||
              (pl.characterName &&
                c.name.toLowerCase() === pl.characterName.toLowerCase())
          );
          if (!char) return null;
          const ac = calculateArmorClass(char).standard;
          const dexMod = Math.floor((char.abilities.dex - 10) / 2);
          return {
            id: `tok-${char.id}`,
            characterId: char.id,
            ownerName: pl.playerName,
            name: char.name,
            kind: 'pc' as const,
            system: char.system,
            x: 3 + (idx % 4) * 2,
            y: 8 + Math.floor(idx / 4),
            sizeSquares: 1,
            color: idx % 2 === 0 ? '#be123c' : '#1d4ed8',
            hpCurrent: char.hp.current,
            hpMax: char.hp.max,
            ac,
            initiative: 10 + dexMod,
            initMod: dexMod,
            actionsRemaining: char.system === 'pf2e' ? 3 : 1,
            maxActions: char.system === 'pf2e' ? 3 : 1,
            conditions: char.conditions,
            portraitUrl: char.portraitUrl,
          };
        })
        .filter((t): t is NonNullable<typeof t> => t !== null);

      store.rooms[safeId] = {
        roomId: safeId,
        name: campMap?.name || `${campaign.name} — Battlemap`,
        activeMapId: campMap?.id,
        playersCanViewMap: campMap ? campMap.visibleToPlayers !== false : true,
        system: campaign.system,
        gridCols: campMap?.gridCols ?? 16,
        gridRows: campMap?.gridRows ?? 12,
        round: 1,
        activeTurnIndex: 0,
        terrain: campMap ? { ...campMap.terrain } : {},
        backgroundImageUrl: campMap?.backgroundImageUrl,
        backgroundFileName: campMap?.backgroundFileName,
        backgroundFileType: campMap?.backgroundFileType,
        backgroundOpacity: campMap?.backgroundOpacity,
        backgroundFit: campMap?.backgroundFit,
        backgroundOffsetX: campMap?.backgroundOffsetX,
        backgroundOffsetY: campMap?.backgroundOffsetY,
        backgroundScale: campMap?.backgroundScale,
        customGrids: campMap?.customGrids
          ? sanitizeCustomMapGrids(campMap.customGrids)
          : undefined,
        fog: campMap?.fog
          ? sanitizeFogRecord(
              campMap.fog,
              campMap.gridCols ?? 16,
              campMap.gridRows ?? 12
            )
          : {},
        aoeTemplates: [],
        connectedUsers: [],
        onDeckMonsters: mergeOnDeckLists(
          campaign.onDeckMonsters ?? [],
          campMap?.stagedMonsters ?? []
        ),
        tokens: pcTokens,
        rollLog: [
          {
            id: `roll-init-${Date.now()}`,
            timestamp: new Date().toTimeString().slice(0, 5),
            actorName: campaign.dmName,
            system: campaign.system,
            label: `${campaign.name} table initialized`,
            formula: 'Ready',
            rolls: [],
            total: 0,
          },
        ],
      };
    } else {
      store.rooms[safeId] = createInitialRoomState(safeId);
    }
    scheduleSave();
  }
  return store.rooms[safeId];
}

const app = express();
app.use(express.json({ limit: '15mb' }));

// Health check endpoints (Cloud Run / load balancer probes)
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, rooms: Object.keys(store.rooms).length });
});
app.get('/healthz', (_req, res) => {
  res.status(200).json({ ok: true });
});

// Serve legacy /src/assets/images/* URLs transparently from built dist/images or public/images
const distImagesDir = path.join(__dirname, 'dist', 'images');
const publicImagesDir = path.join(__dirname, 'public', 'images');
app.use('/src/assets/images', (req, res, next) => {
  const activeDir = fs.existsSync(distImagesDir) ? distImagesDir : publicImagesDir;
  express.static(activeDir, { maxAge: '7d' })(req, res, next);
});

// Cloud Rules Compendium API
app.get('/api/rules', (req, res) => {
  const system = String(req.query.system || 'all');
  const category = String(req.query.category || 'all');
  const book = String(req.query.book || 'all');
  const bookType = String(req.query.bookType || 'all');
  const q = String(req.query.q || '').trim().toLowerCase();

  const filteredEntries = COMPENDIUM_ENTRIES.filter((entry) => {
    if (system !== 'all' && entry.system !== system) return false;
    if (category !== 'all' && entry.category !== category) return false;
    if (book !== 'all' && entry.bookId !== book) return false;
    if (q) {
      const hay = [
        entry.title,
        entry.summary,
        entry.sourceBook,
        ...entry.mechanics,
        ...entry.tags,
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const systemBooks = OFFICIAL_RULEBOOKS.filter(
    (b) => system === 'all' || b.system === system
  );

  const filteredBooks = systemBooks.filter((b) => {
    if (bookType !== 'all' && b.bookType !== bookType) return false;
    if (q) {
      const hay = [
        b.title,
        b.shortCode,
        b.bookType,
        b.scopeSummary,
        ...b.highlights,
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  res.json({
    books: filteredBooks,
    allSystemBooks: systemBooks,
    totalBooksCount: OFFICIAL_RULEBOOKS.length,
    entries: filteredEntries,
    comparisons: EDITION_COMPARISONS,
    totalCount: COMPENDIUM_ENTRIES.length,
  });
});

// List user-uploaded sourcebook PDF documents
app.get('/api/sourcebooks/pdfs', (_req, res) => {
  res.json({ uploaded: loadPdfManifest() });
});

// Serve or download a real PDF document for ANY official sourcebook
// Uses user-uploaded retail PDF if present; otherwise generates a full multi-page Reference PDF on demand
app.get('/api/sourcebooks/:bookId/pdf', (req, res) => {
  const bookId = String(req.params.bookId || '');
  const book = BOOK_BY_ID.get(bookId);
  const confinedPath = resolveConfinedBookPdfPath(bookId);
  if (!book || !confinedPath) {
    res.status(404).json({ error: 'Sourcebook not found.' });
    return;
  }

  const isDownload = req.query.download === '1' || req.query.download === 'true';
  const manifest = loadPdfManifest();
  const uploadedMeta = manifest[book.id];

  let pdfBuffer: Buffer;
  let filename: string;

  if (uploadedMeta && fs.existsSync(confinedPath)) {
    pdfBuffer = fs.readFileSync(confinedPath);
    filename = sanitizePdfFilename(uploadedMeta.fileName || `${book.shortCode}-${book.title}`);
  } else {
    const bookEntries = COMPENDIUM_ENTRIES.filter((entry) => entry.bookId === book.id);
    pdfBuffer = buildSourcebookReferencePdf(book, bookEntries);
    filename = sanitizePdfFilename(`${book.shortCode}-${book.title}-Reference.pdf`);
  }

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader(
    'Content-Disposition',
    `${isDownload ? 'attachment' : 'inline'}; filename="${filename}"`
  );
  res.setHeader('Content-Length', String(pdfBuffer.length));
  res.end(pdfBuffer);
});

// Upload a legally owned commercial PDF document for any sourcebook
app.post(
  '/api/sourcebooks/:bookId/pdf',
  express.raw({ type: 'application/pdf', limit: '35mb' }),
  (req, res) => {
    const bookId = String(req.params.bookId || '');
    const book = BOOK_BY_ID.get(bookId);
    const confinedPath = resolveConfinedBookPdfPath(bookId);
    if (!book || !confinedPath) {
      res.status(404).json({ error: 'Sourcebook not found.' });
      return;
    }

    const bodyBuf = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
    const validation = validatePdfUploadBuffer(bodyBuf);
    if (!validation.valid) {
      res.status(400).json({ error: validation.error });
      return;
    }

    let rawName = `${book.shortCode}-${book.title}.pdf`;
    const headerName = req.header('x-file-name');
    if (headerName) {
      try {
        rawName = decodeURIComponent(headerName);
      } catch {
        rawName = headerName;
      }
    }
    const safeName = sanitizePdfFilename(rawName);

    try {
      fs.mkdirSync(PDFS_DIR, { recursive: true });
      fs.writeFileSync(confinedPath, bodyBuf);

      const manifest = loadPdfManifest();
      const meta: UploadedPdfMeta = {
        fileName: safeName,
        sizeBytes: bodyBuf.length,
        uploadedAt: new Date().toISOString(),
      };
      manifest[book.id] = meta;
      savePdfManifest(manifest);

      res.status(201).json({ ok: true, bookId: book.id, uploaded: meta });
    } catch (err) {
      console.error('Failed to store uploaded PDF:', err);
      res.status(500).json({ error: 'Unable to save PDF file on server storage.' });
    }
  }
);

// Delete a user-uploaded sourcebook PDF (reverts to built-in Reference PDF)
app.delete('/api/sourcebooks/:bookId/pdf', (req, res) => {
  const bookId = String(req.params.bookId || '');
  const confinedPath = resolveConfinedBookPdfPath(bookId);
  if (!confinedPath) {
    res.status(404).json({ error: 'Sourcebook not found.' });
    return;
  }

  try {
    if (fs.existsSync(confinedPath)) {
      fs.unlinkSync(confinedPath);
    }
    const manifest = loadPdfManifest();
    if (manifest[bookId]) {
      delete manifest[bookId];
      savePdfManifest(manifest);
    }
    res.json({ ok: true, bookId });
  } catch (err) {
    console.error('Failed to delete uploaded PDF:', err);
    res.status(500).json({ error: 'Unable to remove PDF file from server storage.' });
  }
});

// Multi-Edition Monster Codex Search API (DM Bestiary across all editions & codex books)
app.get('/api/monsters', (req, res) => {
  const systemRaw = String(req.query.system || 'all');
  const system =
    systemRaw === '5e-2014' ||
    systemRaw === '5e-2024' ||
    systemRaw === 'pf1e' ||
    systemRaw === 'pf2e'
      ? systemRaw
      : 'all';
  const sourceBook = String(req.query.book || 'all');
  const creatureType = String(req.query.type || 'all') as CreatureType | 'all';
  const query = String(req.query.q || '');

  const monsters = searchMonsterCodex(MONSTER_CODEX, {
    query,
    system,
    sourceBook,
    creatureType,
  });
  const books = getCodexBooksForSystem(MONSTER_CODEX, system);

  res.json({
    monsters,
    books,
    totalCount: MONSTER_CODEX.length,
  });
});

// Multi-Edition NPC Codex Search API (DM NPCs across all editions & source books)
app.get('/api/npcs', (req, res) => {
  const systemRaw = String(req.query.system || 'all');
  const system =
    systemRaw === '5e-2014' ||
    systemRaw === '5e-2024' ||
    systemRaw === 'pf1e' ||
    systemRaw === 'pf2e'
      ? systemRaw
      : 'all';
  const sourceBook = String(req.query.book || 'all');
  const role = String(req.query.role || 'all') as NpcRoleCategory | 'all';
  const query = String(req.query.q || '');

  const npcs = searchNpcCodex(NPC_CODEX, {
    query,
    system,
    sourceBook,
    role,
  });
  const books = getNpcBooksForSystem(NPC_CODEX, system);
  const roles = getNpcRoles(NPC_CODEX);

  res.json({
    npcs,
    books,
    roles,
    totalCount: NPC_CODEX.length,
  });
});

// Characters API
app.get('/api/characters', (_req, res) => {
  res.json({ characters: store.characters });
});

app.post('/api/characters', (req, res) => {
  const body = req.body as Partial<CharacterSheet>;
  if (!body.name || !body.system || !body.className) {
    res.status(400).json({ error: 'Name, system, and className are required.' });
    return;
  }
  const targetCampaign =
    (body.campaignId && store.campaigns.find((c) => c.id === body.campaignId)) ||
    findBestCampaignForSystem(store.campaigns, body.system);

  const newChar: CharacterSheet = hydrateCharacterSheet({
    ...(SEED_CHARACTERS.find((c) => c.system === body.system) ?? SEED_CHARACTERS[0]),
    ...body,
    id: body.id || `char-${Date.now()}`,
    campaignId: targetCampaign?.id,
  });
  store.characters.unshift(newChar);

  if (targetCampaign) {
    targetCampaign.players.push({
      id: `cp-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      playerName: `${newChar.name.split(' ')[0]}'s Player`,
      characterId: newChar.id,
      characterName: newChar.name,
      joinedAt: new Date().toISOString().slice(0, 10),
    });
    broadcastGlobal({ type: 'campaign:updated', campaign: targetCampaign });
  }

  scheduleSave();
  broadcastGlobal({ type: 'character:updated', character: newChar });
  res.status(201).json({ character: newChar, campaign: targetCampaign });
});

app.put('/api/characters/:id', (req, res) => {
  const id = req.params.id;
  const idx = store.characters.findIndex((c) => c.id === id);
  if (idx === -1) {
    res.status(404).json({ error: 'Character not found' });
    return;
  }
  const updated: CharacterSheet = hydrateCharacterSheet({
    ...store.characters[idx],
    ...req.body,
    id,
  });
  store.characters[idx] = updated;

  // Keep any placed tokens for this character in sync across active combat rooms
  const computedAc = calculateArmorClass(updated).standard;
  for (const room of Object.values(store.rooms)) {
    let touched = false;
    room.tokens = room.tokens.map((tok) => {
      if (tok.characterId === id || tok.id === `tok-${id}`) {
        touched = true;
        return {
          ...tok,
          characterId: id,
          name: updated.name,
          hpCurrent: updated.hp.current,
          hpMax: updated.hp.max,
          ac: computedAc,
          conditions: updated.conditions,
        };
      }
      return tok;
    });
    if (touched) {
      broadcastToRoom(room.roomId, { type: 'room:sync', room });
    }
  }

  scheduleSave();
  broadcastGlobal({ type: 'character:updated', character: updated });
  res.json({ character: updated });
});

// Homebrew Community Database API
app.get('/api/homebrew', (req, res) => {
  const system = String(req.query.system || 'all');
  const category = String(req.query.category || 'all');
  const q = String(req.query.q || '').trim().toLowerCase();
  const sort = String(req.query.sort || 'popular');

  let items = store.homebrew.filter((item) => {
    if (system !== 'all' && item.system !== system) return false;
    if (category !== 'all' && item.category !== category) return false;
    if (q) {
      const hay = [
        item.title,
        item.summary,
        item.mechanicsText,
        item.author,
        ...(item.itemProperties ? Object.values(item.itemProperties) : []),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (sort === 'popular') {
    items = [...items].sort((a, b) => b.upvotes - a.upvotes);
  } else {
    items = [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  res.json({ items });
});

app.post('/api/homebrew', (req, res) => {
  const body = req.body as Partial<HomebrewEntry>;
  if (
    !body.title?.trim() ||
    !body.system ||
    !body.category ||
    !VALID_HOMEBREW_CATEGORIES.has(body.category) ||
    !body.summary?.trim()
  ) {
    res.status(400).json({
      error: 'Title, system, valid category, and summary are required.',
    });
    return;
  }

  let sanitizedItemProperties: Record<string, string> | undefined;
  if (
    body.itemProperties &&
    typeof body.itemProperties === 'object' &&
    !Array.isArray(body.itemProperties)
  ) {
    const cleaned: Record<string, string> = {};
    for (const [k, v] of Object.entries(body.itemProperties)) {
      const key = String(k).trim().slice(0, 64);
      const val = String(v ?? '').trim().slice(0, 400);
      if (key && val && val !== '—') {
        cleaned[key] = val;
      }
    }
    if (Object.keys(cleaned).length > 0) {
      sanitizedItemProperties = cleaned;
    }
  }

  const created: HomebrewEntry = {
    id: `hb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: body.title.trim(),
    system: body.system,
    category: body.category,
    author: body.author?.trim() || 'Community Creator',
    levelOrCr: body.levelOrCr?.trim() || 'Level 1',
    summary: body.summary.trim(),
    mechanicsText: body.mechanicsText?.trim() || body.summary.trim(),
    damageDice: body.damageDice?.trim() || undefined,
    saveOrAc: body.saveOrAc?.trim() || undefined,
    itemProperties: sanitizedItemProperties,
    upvotes: 1,
    createdAt: new Date().toISOString().slice(0, 10),
  };

  store.homebrew.unshift(created);
  scheduleSave();
  res.status(201).json({ item: created });
});

app.post('/api/homebrew/:id/upvote', (req, res) => {
  const item = store.homebrew.find((h) => h.id === req.params.id);
  if (!item) {
    res.status(404).json({ error: 'Homebrew entry not found' });
    return;
  }
  item.upvotes += 1;
  scheduleSave();
  res.json({ item });
});

// Maps API
app.get('/api/maps', (_req, res) => {
  res.json({ maps: store.maps });
});

app.post('/api/maps', (req, res) => {
  const body = req.body as Partial<PresetMapDefinition>;
  if (!body.name?.trim() || !body.terrain) {
    res.status(400).json({ error: 'Map name and terrain grid are required.' });
    return;
  }
  const resolvedCampaignId =
    (body.campaignId &&
      store.campaigns.some((c) => c.id === body.campaignId) &&
      body.campaignId) ||
    store.campaigns[0]?.id;

  const validBgFit =
    body.backgroundFit === 'contain' || body.backgroundFit === 'cover' || body.backgroundFit === 'stretch'
      ? body.backgroundFit
      : undefined;
  const validBgType =
    body.backgroundFileType === 'image' || body.backgroundFileType === 'pdf'
      ? body.backgroundFileType
      : undefined;
  const validBgOpacity =
    typeof body.backgroundOpacity === 'number' && !Number.isNaN(body.backgroundOpacity)
      ? Math.max(0.1, Math.min(1, body.backgroundOpacity))
      : undefined;
  const validBgOffsetX =
    typeof body.backgroundOffsetX === 'number' && Number.isFinite(body.backgroundOffsetX)
      ? Math.max(-36, Math.min(36, body.backgroundOffsetX))
      : undefined;
  const validBgOffsetY =
    typeof body.backgroundOffsetY === 'number' && Number.isFinite(body.backgroundOffsetY)
      ? Math.max(-30, Math.min(30, body.backgroundOffsetY))
      : undefined;
  const validBgScale =
    typeof body.backgroundScale === 'number' && Number.isFinite(body.backgroundScale)
      ? Math.max(0.25, Math.min(4, body.backgroundScale))
      : undefined;

  const saved: PresetMapDefinition = {
    id: `map-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    name: body.name.trim(),
    description: body.description?.trim() || 'Custom tactical map',
    gridCols: Math.max(8, Math.min(36, Math.round(Number(body.gridCols) || 16))),
    gridRows: Math.max(8, Math.min(30, Math.round(Number(body.gridRows) || 12))),
    terrain: body.terrain,
    fog: sanitizeFogRecord(
      body.fog,
      Math.max(8, Math.min(36, Math.round(Number(body.gridCols) || 16))),
      Math.max(8, Math.min(30, Math.round(Number(body.gridRows) || 12)))
    ),
    campaignId: resolvedCampaignId,
    visibleToPlayers:
      body.visibleToPlayers !== undefined ? Boolean(body.visibleToPlayers) : true,
    stagedMonsters: Array.isArray(body.stagedMonsters)
      ? body.stagedMonsters
      : [],
    backgroundImageUrl:
      typeof body.backgroundImageUrl === 'string' && body.backgroundImageUrl
        ? body.backgroundImageUrl
        : undefined,
    backgroundFileName:
      typeof body.backgroundFileName === 'string' && body.backgroundFileName
        ? body.backgroundFileName
        : undefined,
    backgroundFileType: validBgType,
    backgroundOpacity: validBgOpacity,
    backgroundFit: validBgFit,
    backgroundOffsetX: validBgOffsetX,
    backgroundOffsetY: validBgOffsetY,
    backgroundScale: validBgScale,
    customGrids: sanitizeCustomMapGrids(body.customGrids),
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  store.maps.unshift(saved);
  scheduleSave();
  broadcastGlobal({ type: 'maps:updated', maps: store.maps });
  res.status(201).json({ map: saved });
});

app.put('/api/maps/:id', (req, res) => {
  const idx = store.maps.findIndex((m) => m.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Map not found' });
    return;
  }
  const body = req.body as Partial<PresetMapDefinition>;
  const existing = store.maps[idx];
  const nextCampaignId =
    body.campaignId !== undefined
      ? body.campaignId || store.campaigns[0]?.id
      : existing.campaignId || store.campaigns[0]?.id;

  const nextBgUrl =
    body.backgroundImageUrl !== undefined
      ? body.backgroundImageUrl || undefined
      : existing.backgroundImageUrl;
  const nextBgFileName =
    body.backgroundFileName !== undefined
      ? body.backgroundFileName || undefined
      : existing.backgroundFileName;
  const nextBgFileType =
    body.backgroundFileType !== undefined
      ? body.backgroundFileType === 'image' || body.backgroundFileType === 'pdf'
        ? body.backgroundFileType
        : undefined
      : existing.backgroundFileType;
  const nextBgOpacity =
    body.backgroundOpacity !== undefined
      ? typeof body.backgroundOpacity === 'number' && !Number.isNaN(body.backgroundOpacity)
        ? Math.max(0.1, Math.min(1, body.backgroundOpacity))
        : undefined
      : existing.backgroundOpacity;
  const nextBgFit =
    body.backgroundFit !== undefined
      ? body.backgroundFit === 'contain' ||
        body.backgroundFit === 'cover' ||
        body.backgroundFit === 'stretch'
        ? body.backgroundFit
        : undefined
      : existing.backgroundFit;
  const nextBgOffsetX =
    body.backgroundOffsetX !== undefined
      ? typeof body.backgroundOffsetX === 'number' && Number.isFinite(body.backgroundOffsetX)
        ? Math.max(-36, Math.min(36, body.backgroundOffsetX))
        : undefined
      : existing.backgroundOffsetX;
  const nextBgOffsetY =
    body.backgroundOffsetY !== undefined
      ? typeof body.backgroundOffsetY === 'number' && Number.isFinite(body.backgroundOffsetY)
        ? Math.max(-30, Math.min(30, body.backgroundOffsetY))
        : undefined
      : existing.backgroundOffsetY;
  const nextBgScale =
    body.backgroundScale !== undefined
      ? typeof body.backgroundScale === 'number' && Number.isFinite(body.backgroundScale)
        ? Math.max(0.25, Math.min(4, body.backgroundScale))
        : undefined
      : existing.backgroundScale;

  const updated: PresetMapDefinition = {
    ...existing,
    name: body.name !== undefined ? body.name.trim() || existing.name : existing.name,
    description:
      body.description !== undefined ? body.description.trim() : existing.description,
    gridCols:
      body.gridCols !== undefined
        ? Math.max(8, Math.min(36, Math.round(Number(body.gridCols) || existing.gridCols)))
        : existing.gridCols,
    gridRows:
      body.gridRows !== undefined
        ? Math.max(8, Math.min(30, Math.round(Number(body.gridRows) || existing.gridRows)))
        : existing.gridRows,
    terrain: body.terrain !== undefined ? body.terrain : existing.terrain,
    fog:
      body.fog !== undefined
        ? sanitizeFogRecord(
            body.fog,
            body.gridCols !== undefined
              ? Math.max(8, Math.min(36, Math.round(Number(body.gridCols) || existing.gridCols)))
              : existing.gridCols,
            body.gridRows !== undefined
              ? Math.max(8, Math.min(30, Math.round(Number(body.gridRows) || existing.gridRows)))
              : existing.gridRows
          )
        : existing.fog,
    campaignId: nextCampaignId,
    visibleToPlayers:
      body.visibleToPlayers !== undefined
        ? Boolean(body.visibleToPlayers)
        : existing.visibleToPlayers,
    stagedMonsters:
      body.stagedMonsters !== undefined
        ? Array.isArray(body.stagedMonsters)
          ? body.stagedMonsters
          : []
        : existing.stagedMonsters,
    backgroundImageUrl: nextBgUrl,
    backgroundFileName: nextBgUrl ? nextBgFileName : undefined,
    backgroundFileType: nextBgUrl ? nextBgFileType : undefined,
    backgroundOpacity: nextBgUrl ? nextBgOpacity : undefined,
    backgroundFit: nextBgUrl ? nextBgFit : undefined,
    backgroundOffsetX: nextBgUrl ? nextBgOffsetX : undefined,
    backgroundOffsetY: nextBgUrl ? nextBgOffsetY : undefined,
    backgroundScale: nextBgUrl ? nextBgScale : undefined,
    customGrids:
      body.customGrids !== undefined
        ? sanitizeCustomMapGrids(body.customGrids)
        : existing.customGrids,
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  store.maps[idx] = updated;

  // Sync live rooms currently displaying this map
  for (const room of Object.values(store.rooms)) {
    if (room.activeMapId === updated.id) {
      room.playersCanViewMap = Boolean(updated.visibleToPlayers);
      room.gridCols = updated.gridCols;
      room.gridRows = updated.gridRows;
      room.backgroundImageUrl = updated.backgroundImageUrl;
      room.backgroundFileName = updated.backgroundFileName;
      room.backgroundFileType = updated.backgroundFileType;
      room.backgroundOpacity = updated.backgroundOpacity;
      room.backgroundFit = updated.backgroundFit;
      room.backgroundOffsetX = updated.backgroundOffsetX;
      room.backgroundOffsetY = updated.backgroundOffsetY;
      room.backgroundScale = updated.backgroundScale;
      room.customGrids = updated.customGrids
        ? sanitizeCustomMapGrids(updated.customGrids)
        : undefined;
      if (body.fog !== undefined) {
        room.fog = sanitizeFogRecord(updated.fog, updated.gridCols, updated.gridRows);
      }
      if (body.stagedMonsters !== undefined) {
        room.onDeckMonsters = mergeOnDeckLists(
          room.onDeckMonsters ?? [],
          updated.stagedMonsters ?? []
        );
      }
      broadcastToRoom(room.roomId, { type: 'room:sync', room });
    }
  }

  scheduleSave();
  broadcastGlobal({ type: 'maps:updated', maps: store.maps });
  res.json({ map: updated });
});

app.delete('/api/maps/:id', (req, res) => {
  const idx = store.maps.findIndex((m) => m.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Map not found' });
    return;
  }
  store.maps.splice(idx, 1);
  scheduleSave();
  broadcastGlobal({ type: 'maps:updated', maps: store.maps });
  res.json({ ok: true });
});

// Campaigns API (DM Campaigns & Shareable Player Join Links)
function extractInviteCode(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) return '';
  try {
    const asUrl = new URL(trimmed);
    const fromQuery =
      asUrl.searchParams.get('join') ||
      asUrl.searchParams.get('campaign') ||
      asUrl.searchParams.get('code');
    if (fromQuery) return fromQuery.trim().toUpperCase();
    const parts = asUrl.pathname.split('/').filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1].trim().toUpperCase();
  } catch {
    // Not a full URL; check query pattern or bare code
    const match = trimmed.match(/(?:join|campaign|code)=([A-Za-z0-9_-]+)/i);
    if (match) return match[1].trim().toUpperCase();
  }
  return trimmed.toUpperCase();
}

function generateCampaignInviteCode(name: string): string {
  const slug =
    name
      .toUpperCase()
      .replace(/[^A-Z0-9]+/g, '')
      .slice(0, 6) || 'QUEST';
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${slug}-${rand}`;
}

const VALID_GAME_SYSTEMS: GameSystem[] = ['5e-2014', '5e-2024', 'pf1e', 'pf2e'];

app.get('/api/campaign-modules', (req, res) => {
  const sysParam = String(req.query.system || '') as GameSystem;
  const query = String(req.query.q || '');
  const compatParam = String(
    req.query.compatibility || 'all'
  ) as ModuleCompatibilityFilter;
  const compatibility: ModuleCompatibilityFilter =
    compatParam === 'exclusive' || compatParam === 'cross-edition'
      ? compatParam
      : 'all';

  if (!VALID_GAME_SYSTEMS.includes(sysParam)) {
    res.status(400).json({
      error: 'A valid edition (5e-2014, 5e-2024, pf1e, or pf2e) is required.',
    });
    return;
  }

  const modules = searchCampaignModules(CAMPAIGN_MODULES, {
    system: sysParam,
    query,
    compatibility,
  });
  const counts = getCompatibleModuleCounts(CAMPAIGN_MODULES, sysParam);
  res.json({
    modules,
    counts,
    totalCatalogCount: CAMPAIGN_MODULES.length,
  });
});

app.get('/api/campaigns', (_req, res) => {
  res.json({ campaigns: store.campaigns });
});

app.post('/api/campaigns', (req, res) => {
  const body = req.body as Partial<Campaign>;
  if (!body.name?.trim() || !body.system) {
    res.status(400).json({ error: 'Campaign name and edition are required.' });
    return;
  }
  if (!VALID_GAME_SYSTEMS.includes(body.system)) {
    res.status(400).json({ error: 'Unsupported rules edition.' });
    return;
  }

  const campaignType: CampaignSourceType =
    body.campaignType === 'module' || body.moduleId ? 'module' : 'homebrew';

  let resolvedModuleFields: Pick<
    Campaign,
    | 'moduleId'
    | 'moduleTitle'
    | 'modulePublisher'
    | 'moduleLevelRange'
    | 'moduleSupportedSystems'
    | 'moduleBooks'
    | 'moduleMapFolios'
  > = {};
  let matchedModule: ReturnType<typeof getModuleById>;

  if (campaignType === 'module' && body.moduleId) {
    matchedModule = getModuleById(CAMPAIGN_MODULES, body.moduleId);
    if (!matchedModule) {
      res.status(400).json({ error: 'Selected campaign module was not found.' });
      return;
    }
    if (!isModuleCompatibleWithSystem(matchedModule, body.system)) {
      res.status(400).json({
        error: `Module "${matchedModule.title}" is not compatible with ${body.system}.`,
      });
      return;
    }
    resolvedModuleFields = {
      moduleId: matchedModule.id,
      moduleTitle: matchedModule.title,
      modulePublisher: matchedModule.publisher,
      moduleLevelRange: matchedModule.levelRange,
      moduleSupportedSystems: [...matchedModule.supportedSystems],
      moduleBooks: cloneModuleBooksForCampaign(matchedModule),
      moduleMapFolios: cloneModuleMapFoliosForCampaign(matchedModule),
    };
  }

  const slug =
    body.name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 24) || 'campaign';
  const roomId = `camp-${slug}-${Math.random().toString(36).slice(2, 6)}`;
  const inviteCode = generateCampaignInviteCode(body.name);

  const created: Campaign = {
    id: `camp-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    name: body.name.trim(),
    system: body.system,
    dmName: body.dmName?.trim() || 'Dungeon Master',
    description:
      body.description?.trim() ||
      'Tabletop campaign managed from the Dungeon Master hub.',
    inviteCode,
    roomId,
    status: body.status || 'Active',
    campaignType,
    ...resolvedModuleFields,
    players: [],
    createdAt: new Date().toISOString().slice(0, 10),
  };

  // Initialize its linked tactical combat table room
  const room = getOrCreateRoom(roomId);
  room.name = `${created.name} — Battlemap`;
  room.system = created.system;

  // Automatically provision playable tactical maps from all associated Map Folio books
  let generatedMaps: TacticalMap[] = [];
  if (matchedModule) {
    generatedMaps = buildTacticalMapsFromModule(matchedModule, created.id);
    if (generatedMaps.length > 0) {
      store.maps.unshift(...generatedMaps);
      broadcastGlobal({ type: 'maps:updated', maps: store.maps });
    }
  }

  store.campaigns.unshift(created);
  scheduleSave();
  res.status(201).json({ campaign: created, maps: generatedMaps });
});

// DM endpoint to toggle completion status of a published campaign module's book/volume
app.patch('/api/campaigns/:id/books/:volumeNumber', (req, res) => {
  const campaign = store.campaigns.find((c) => c.id === req.params.id);
  if (!campaign) {
    res.status(404).json({ error: 'Campaign not found' });
    return;
  }
  const volumeNumber = Number(req.params.volumeNumber);
  if (!Array.isArray(campaign.moduleBooks)) {
    res.status(404).json({ error: 'Campaign has no module books.' });
    return;
  }
  const book = campaign.moduleBooks.find((b) => b.volumeNumber === volumeNumber);
  if (!book) {
    res.status(404).json({ error: 'Module volume not found.' });
    return;
  }
  const body = req.body as { completed?: boolean };
  book.completed = typeof body.completed === 'boolean' ? body.completed : !book.completed;
  scheduleSave();
  broadcastGlobal({ type: 'campaign:updated', campaign });
  res.json({ campaign });
});

app.delete('/api/campaigns/:id', (req, res) => {
  const idx = store.campaigns.findIndex((c) => c.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Campaign not found' });
    return;
  }
  store.campaigns.splice(idx, 1);
  scheduleSave();
  res.json({ ok: true });
});

// DM endpoint to persist a campaign's "On Deck" staged monster roster & sync to its Combat Table room
app.put('/api/campaigns/:id/ondeck', (req, res) => {
  const campaign = store.campaigns.find((c) => c.id === req.params.id);
  if (!campaign) {
    res.status(404).json({ error: 'Campaign not found' });
    return;
  }
  const body = req.body as { onDeckMonsters?: StagedMonsterEntry[] };
  const nextList = Array.isArray(body.onDeckMonsters)
    ? body.onDeckMonsters.filter((m) => m && m.monsterId && m.quantity > 0)
    : [];
  campaign.onDeckMonsters = nextList;

  const room = getOrCreateRoom(campaign.roomId);
  room.onDeckMonsters = nextList.map((m) => ({ ...m }));

  scheduleSave();
  broadcastGlobal({ type: 'campaign:updated', campaign });
  broadcastToRoom(room.roomId, { type: 'room:sync', room });
  res.json({ campaign, room });
});

app.post('/api/campaigns/join', (req, res) => {
  const body = req.body as {
    joinLinkOrCode?: string;
    playerName?: string;
    characterId?: string;
    characterName?: string;
  };
  const code = extractInviteCode(String(body.joinLinkOrCode || ''));
  if (!code) {
    res.status(400).json({
      error: 'Please enter a valid campaign share link or invite code.',
    });
    return;
  }

  const campaign = store.campaigns.find(
    (c) =>
      c.inviteCode.toUpperCase() === code ||
      c.roomId.toUpperCase() === code ||
      c.id.toUpperCase() === code
  );
  if (!campaign) {
    res.status(404).json({
      error: `No campaign found for "${code}". Check the shareable link from your Dungeon Master.`,
    });
    return;
  }

  const playerName = body.playerName?.trim() || 'Adventurer';
  const existing = campaign.players.find(
    (p) =>
      (body.characterId && p.characterId === body.characterId) ||
      p.playerName.toLowerCase() === playerName.toLowerCase()
  );
  if (existing) {
    existing.playerName = playerName;
    if (body.characterId) existing.characterId = body.characterId;
    if (body.characterName) existing.characterName = body.characterName;
  } else {
    campaign.players.push({
      id: `cp-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      playerName,
      characterId: body.characterId,
      characterName: body.characterName,
      joinedAt: new Date().toISOString().slice(0, 10),
    });
  }

  scheduleSave();
  broadcastGlobal({ type: 'campaign:updated', campaign });
  res.json({ campaign });
});

app.delete('/api/campaigns/:id/players/:playerId', (req, res) => {
  const campaign = store.campaigns.find((c) => c.id === req.params.id);
  if (!campaign) {
    res.status(404).json({ error: 'Campaign not found' });
    return;
  }
  const removed = campaign.players.find((p) => p.id === req.params.playerId);
  campaign.players = campaign.players.filter((p) => p.id !== req.params.playerId);

  // Also remove that player's placed token from the campaign's room if present
  if (removed && store.rooms[campaign.roomId]) {
    const room = store.rooms[campaign.roomId];
    const before = room.tokens.length;
    room.tokens = room.tokens.filter(
      (t) =>
        !(
          (removed.characterId && (t.characterId === removed.characterId || t.id === `tok-${removed.characterId}`)) ||
          (t.ownerName && t.ownerName.toLowerCase() === removed.playerName.toLowerCase())
        )
    );
    if (room.tokens.length !== before) {
      if (room.activeTurnIndex >= room.tokens.length) room.activeTurnIndex = 0;
      broadcastToRoom(room.roomId, { type: 'room:sync', room });
    }
  }

  scheduleSave();
  broadcastGlobal({ type: 'campaign:updated', campaign });
  res.json({ campaign });
});

// DM endpoint to place/move a character directly into a respective campaign
app.post('/api/campaigns/:id/players', (req, res) => {
  const campaign = store.campaigns.find((c) => c.id === req.params.id);
  if (!campaign) {
    res.status(404).json({ error: 'Campaign not found' });
    return;
  }
  const body = req.body as {
    characterId?: string;
    playerName?: string;
    moveFromOtherCampaigns?: boolean;
  };
  if (!body.characterId) {
    res.status(400).json({ error: 'characterId is required.' });
    return;
  }
  const character = store.characters.find((c) => c.id === body.characterId);
  if (!character) {
    res.status(404).json({ error: 'Character not found.' });
    return;
  }

  const playerName =
    body.playerName?.trim() || `${character.name.split(' ')[0]}'s Player`;

  if (body.moveFromOtherCampaigns !== false) {
    for (const other of store.campaigns) {
      if (other.id === campaign.id) continue;
      const before = other.players.length;
      other.players = other.players.filter((p) => p.characterId !== character.id);
      if (other.players.length !== before) {
        broadcastGlobal({ type: 'campaign:updated', campaign: other });
      }
    }
  }

  const existing = campaign.players.find((p) => p.characterId === character.id);
  if (existing) {
    existing.playerName = playerName;
    existing.characterName = character.name;
  } else {
    campaign.players.push({
      id: `cp-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      playerName,
      characterId: character.id,
      characterName: character.name,
      joinedAt: new Date().toISOString().slice(0, 10),
    });
  }

  character.campaignId = campaign.id;
  scheduleSave();
  broadcastGlobal({ type: 'campaign:updated', campaign });
  broadcastGlobal({ type: 'character:updated', character });
  res.json({ campaign, character });
});

// Create HTTP server and attach WebSocket server
const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

interface RoomActor {
  id: string;
  name: string;
  role: 'GM' | 'Player';
  characterId: string;
}

interface ClientMeta extends RoomActor {
  color: string;
  roomId: string;
  ws: WebSocket;
  isAlive?: boolean;
}

interface HttpClientMeta extends RoomActor {
  color: string;
  roomId: string;
  lastSeen: number;
}

const roomClients = new Map<string, Set<ClientMeta>>();
const httpClients = new Map<string, Map<string, HttpClientMeta>>();
const HTTP_PRESENCE_TTL_MS = 18_000;
const USER_COLORS = ['#be123c', '#1d4ed8', '#047857', '#b45309', '#6d28d9'];

function pruneExpiredHttpClients(): boolean {
  const now = Date.now();
  let changed = false;
  for (const [rId, map] of httpClients.entries()) {
    for (const [cId, meta] of map.entries()) {
      if (now - meta.lastSeen > HTTP_PRESENCE_TTL_MS) {
        map.delete(cId);
        changed = true;
      }
    }
    if (map.size === 0) {
      httpClients.delete(rId);
    }
  }
  return changed;
}

function getMergedRoomUsers(roomId: string) {
  pruneExpiredHttpClients();
  const byKey = new Map<
    string,
    { id: string; name: string; role: 'GM' | 'Player'; color: string; characterId?: string }
  >();

  const wsSet = roomClients.get(roomId);
  if (wsSet) {
    for (const c of wsSet) {
      const dedupeKey = `${c.role}:${c.name.toLowerCase()}`;
      byKey.set(dedupeKey, {
        id: c.id,
        name: c.name,
        role: c.role,
        color: c.color,
        characterId: c.characterId || undefined,
      });
    }
  }

  const httpMap = httpClients.get(roomId);
  if (httpMap) {
    for (const c of httpMap.values()) {
      const dedupeKey = `${c.role}:${c.name.toLowerCase()}`;
      if (!byKey.has(dedupeKey)) {
        byKey.set(dedupeKey, {
          id: c.id,
          name: c.name,
          role: c.role,
          color: c.color,
          characterId: c.characterId || undefined,
        });
      }
    }
  }

  return Array.from(byKey.values());
}

function broadcastGlobal(message: unknown) {
  const payload = JSON.stringify(message);
  for (const clients of roomClients.values()) {
    for (const client of clients) {
      if (client.ws.readyState === WebSocket.OPEN) {
        client.ws.send(payload);
      }
    }
  }
}

function canClientControlToken(client: RoomActor, token: MapToken): boolean {
  if (client.role === 'GM') return true;
  if (token.kind !== 'pc') return false;
  if (
    client.characterId &&
    (token.characterId === client.characterId ||
      token.id === `tok-${client.characterId}`)
  ) {
    return true;
  }
  if (
    token.ownerName &&
    client.name &&
    token.ownerName.toLowerCase() === client.name.toLowerCase()
  ) {
    return true;
  }
  return false;
}

function broadcastToRoom(roomId: string, message: unknown) {
  const clients = roomClients.get(roomId);
  if (!clients) return;
  const payload = JSON.stringify(message);
  for (const client of clients) {
    if (client.ws.readyState === WebSocket.OPEN) {
      client.ws.send(payload);
    }
  }
}

function getAllRoomPresence() {
  pruneExpiredHttpClients();
  const roomIds = new Set<string>([
    ...roomClients.keys(),
    ...httpClients.keys(),
  ]);
  const result: Record<
    string,
    { id: string; name: string; role: 'GM' | 'Player'; color: string; characterId?: string }[]
  > = {};
  for (const rId of roomIds) {
    const merged = getMergedRoomUsers(rId);
    if (merged.length > 0) {
      result[rId] = merged;
    }
  }
  return result;
}

function syncRoomUsers(roomId: string) {
  const room = getOrCreateRoom(roomId);
  room.connectedUsers = getMergedRoomUsers(roomId);
  broadcastToRoom(roomId, {
    type: 'presence:update',
    connectedUsers: room.connectedUsers,
  });
  broadcastGlobal({
    type: 'presence:rooms',
    roomPresence: getAllRoomPresence(),
  });
}

function applyRoomEvent(
  roomId: string,
  actor: RoomActor,
  type: string,
  payload: Record<string, unknown>,
  senderWs?: WebSocket
): CombatRoomState {
  const p = payload ?? {};
  const activeRoom = getOrCreateRoom(roomId);
  activeRoom.connectedUsers = getMergedRoomUsers(roomId);

  switch (type) {
    case 'token:move': {
      const tokenId = String(p.tokenId || '');
      const x = Number(p.x);
      const y = Number(p.y);
      const token = activeRoom.tokens.find((t) => t.id === tokenId);
      if (!token) break;
      if (!canClientControlToken(actor, token)) {
        if (senderWs && senderWs.readyState === WebSocket.OPEN) {
          senderWs.send(JSON.stringify({ type: 'room:sync', room: activeRoom }));
        }
        break;
      }
      if (Number.isFinite(x) && Number.isFinite(y)) {
        token.x = Math.max(0, Math.min(activeRoom.gridCols - token.sizeSquares, Math.round(x)));
        token.y = Math.max(0, Math.min(activeRoom.gridRows - token.sizeSquares, Math.round(y)));
        scheduleSave();
        broadcastToRoom(roomId, {
          type: 'token:moved',
          tokenId,
          x: token.x,
          y: token.y,
        });
      }
      break;
    }

    case 'token:upsert': {
      const token = p.token as MapToken | undefined;
      if (!token || !token.id) break;
      if (actor.role !== 'GM' && !canClientControlToken(actor, token)) {
        if (senderWs && senderWs.readyState === WebSocket.OPEN) {
          senderWs.send(JSON.stringify({ type: 'room:sync', room: activeRoom }));
        }
        break;
      }
      const idx = activeRoom.tokens.findIndex((t) => t.id === token.id);
      if (idx === -1) {
        activeRoom.tokens.push(token);
      } else {
        activeRoom.tokens[idx] = token;
      }
      scheduleSave();
      broadcastToRoom(roomId, { type: 'token:upserted', token });
      break;
    }

    case 'token:delete': {
      if (actor.role !== 'GM') break;
      const tokenId = String(p.tokenId || '');
      activeRoom.tokens = activeRoom.tokens.filter((t) => t.id !== tokenId);
      if (activeRoom.activeTurnIndex >= activeRoom.tokens.length) {
        activeRoom.activeTurnIndex = 0;
      }
      scheduleSave();
      broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      break;
    }

    case 'terrain:paint': {
      if (actor.role !== 'GM') break;
      const key = String(p.key || '');
      const terrain = String(p.terrain || 'none') as TerrainType;
      if (!key) break;
      if (terrain === 'none') {
        delete activeRoom.terrain[key];
      } else {
        activeRoom.terrain[key] = terrain;
      }
      scheduleSave();
      broadcastToRoom(roomId, {
        type: 'terrain:updated',
        key,
        terrain,
      });
      break;
    }

    case 'fog:toggle': {
      if (actor.role !== 'GM') break;
      const key = String(p.key || '');
      const hidden = Boolean(p.hidden);
      if (!key) break;
      if (!hidden) {
        delete activeRoom.fog[key];
      } else {
        activeRoom.fog[key] = true;
      }
      scheduleSave();
      broadcastToRoom(roomId, {
        type: 'fog:updated',
        key,
        hidden,
      });
      break;
    }

    case 'fog:cover-all': {
      if (actor.role !== 'GM') break;
      const fullFog: Record<string, boolean> = {};
      for (let x = 0; x < activeRoom.gridCols; x++) {
        for (let y = 0; y < activeRoom.gridRows; y++) {
          fullFog[`${x},${y}`] = true;
        }
      }
      activeRoom.fog = fullFog;
      scheduleSave();
      broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      break;
    }

    case 'fog:clear-all': {
      if (actor.role !== 'GM') break;
      activeRoom.fog = {};
      scheduleSave();
      broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      break;
    }

    case 'fog:batch': {
      if (actor.role !== 'GM') break;
      const rawKeys = Array.isArray(p.keys)
        ? (p.keys as unknown[]).filter((k): k is string => typeof k === 'string')
        : [];
      const hidden = Boolean(p.hidden);
      if (rawKeys.length === 0) break;
      const boundedKeys = rawKeys.filter((key) => {
        const [cx, cy] = key.split(',').map(Number);
        return (
          Number.isInteger(cx) &&
          Number.isInteger(cy) &&
          cx >= 0 &&
          cy >= 0 &&
          cx < activeRoom.gridCols &&
          cy < activeRoom.gridRows
        );
      });
      activeRoom.fog = applyFogToCellKeys(activeRoom.fog, boundedKeys, hidden);
      scheduleSave();
      broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      break;
    }

    case 'map:visibility': {
      if (actor.role !== 'GM') break;
      const visible = Boolean(p.visible);
      activeRoom.playersCanViewMap = visible;
      if (activeRoom.activeMapId) {
        const linked = store.maps.find((m) => m.id === activeRoom.activeMapId);
        if (linked) {
          linked.visibleToPlayers = visible;
          broadcastGlobal({ type: 'maps:updated', maps: store.maps });
        }
      }
      scheduleSave();
      broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      break;
    }

    case 'aoe:add': {
      if (actor.role !== 'GM') break;
      const aoe = p.aoe as AoETemplate | undefined;
      if (!aoe || !aoe.id) break;
      if (!activeRoom.aoeTemplates.some((a) => a.id === aoe.id)) {
        activeRoom.aoeTemplates.push(aoe);
      }
      scheduleSave();
      broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      break;
    }

    case 'aoe:clear': {
      if (actor.role !== 'GM') break;
      activeRoom.aoeTemplates = [];
      scheduleSave();
      broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      break;
    }

    case 'map:load': {
      if (actor.role !== 'GM') break;
      activeRoom.name = String(p.name || 'Tactical Arena');
      activeRoom.activeMapId = p.id ? String(p.id) : undefined;
      activeRoom.playersCanViewMap =
        p.visibleToPlayers !== undefined ? Boolean(p.visibleToPlayers) : true;
      activeRoom.gridCols = Math.max(8, Math.min(36, Number(p.gridCols) || 16));
      activeRoom.gridRows = Math.max(8, Math.min(30, Number(p.gridRows) || 12));
      activeRoom.terrain = (p.terrain as Record<string, TerrainType>) || {};
      const linkedMap = p.id ? store.maps.find((m) => m.id === String(p.id)) : undefined;
      activeRoom.fog =
        p.fog !== undefined
          ? sanitizeFogRecord(p.fog, activeRoom.gridCols, activeRoom.gridRows)
          : linkedMap?.fog
            ? sanitizeFogRecord(linkedMap.fog, activeRoom.gridCols, activeRoom.gridRows)
            : {};
      activeRoom.aoeTemplates = [];
      activeRoom.backgroundImageUrl =
        typeof p.backgroundImageUrl === 'string' && p.backgroundImageUrl
          ? p.backgroundImageUrl
          : p.backgroundImageUrl === ''
            ? undefined
            : linkedMap?.backgroundImageUrl;
      activeRoom.backgroundFileName =
        typeof p.backgroundFileName === 'string' && p.backgroundFileName
          ? p.backgroundFileName
          : activeRoom.backgroundImageUrl
            ? linkedMap?.backgroundFileName
            : undefined;
      activeRoom.backgroundFileType =
        p.backgroundFileType === 'image' || p.backgroundFileType === 'pdf'
          ? p.backgroundFileType
          : activeRoom.backgroundImageUrl
            ? linkedMap?.backgroundFileType
            : undefined;
      activeRoom.backgroundOpacity =
        typeof p.backgroundOpacity === 'number'
          ? Math.max(0.1, Math.min(1, p.backgroundOpacity))
          : activeRoom.backgroundImageUrl
            ? linkedMap?.backgroundOpacity
            : undefined;
      activeRoom.backgroundFit =
        p.backgroundFit === 'contain' || p.backgroundFit === 'cover' || p.backgroundFit === 'stretch'
          ? p.backgroundFit
          : activeRoom.backgroundImageUrl
            ? linkedMap?.backgroundFit
            : undefined;
      activeRoom.backgroundOffsetX =
        typeof p.backgroundOffsetX === 'number' && Number.isFinite(p.backgroundOffsetX)
          ? Math.max(-36, Math.min(36, p.backgroundOffsetX))
          : activeRoom.backgroundImageUrl
            ? linkedMap?.backgroundOffsetX
            : undefined;
      activeRoom.backgroundOffsetY =
        typeof p.backgroundOffsetY === 'number' && Number.isFinite(p.backgroundOffsetY)
          ? Math.max(-30, Math.min(30, p.backgroundOffsetY))
          : activeRoom.backgroundImageUrl
            ? linkedMap?.backgroundOffsetY
            : undefined;
      activeRoom.backgroundScale =
        typeof p.backgroundScale === 'number' && Number.isFinite(p.backgroundScale)
          ? Math.max(0.25, Math.min(4, p.backgroundScale))
          : activeRoom.backgroundImageUrl
            ? linkedMap?.backgroundScale
            : undefined;
      activeRoom.customGrids =
        p.customGrids !== undefined
          ? sanitizeCustomMapGrids(p.customGrids)
          : linkedMap?.customGrids
            ? sanitizeCustomMapGrids(linkedMap.customGrids)
            : [];
      const incomingStaged = Array.isArray(p.stagedMonsters)
        ? (p.stagedMonsters as StagedMonsterEntry[])
        : linkedMap?.stagedMonsters;
      if (Array.isArray(incomingStaged) && incomingStaged.length > 0) {
        activeRoom.onDeckMonsters = mergeOnDeckLists(
          activeRoom.onDeckMonsters ?? [],
          incomingStaged
        );
      }
      activeRoom.tokens = activeRoom.tokens.map((t) => ({
        ...t,
        x: Math.max(0, Math.min(activeRoom.gridCols - t.sizeSquares, t.x)),
        y: Math.max(0, Math.min(activeRoom.gridRows - t.sizeSquares, t.y)),
      }));
      scheduleSave();
      broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      break;
    }

    case 'ondeck:upsert': {
      if (actor.role !== 'GM') break;
      const monster = p.monster as StagedMonsterEntry | undefined;
      const delta = typeof p.delta === 'number' ? p.delta : 1;
      const current = activeRoom.onDeckMonsters ?? [];
      if (monster && monster.monsterId) {
        activeRoom.onDeckMonsters =
          delta < 0
            ? updateOnDeckQuantity(current, monster.monsterId, delta)
            : addMonsterToOnDeck(current, monster, delta);
      } else if (typeof p.monsterId === 'string') {
        activeRoom.onDeckMonsters = updateOnDeckQuantity(
          current,
          p.monsterId,
          delta
        );
      } else {
        break;
      }
      const linkedCamp = store.campaigns.find((c) => c.roomId === roomId);
      if (linkedCamp) {
        linkedCamp.onDeckMonsters = (activeRoom.onDeckMonsters ?? []).map((m) => ({
          ...m,
        }));
        broadcastGlobal({ type: 'campaign:updated', campaign: linkedCamp });
      }
      scheduleSave();
      broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      break;
    }

    case 'ondeck:remove': {
      if (actor.role !== 'GM') break;
      const monsterId = String(p.monsterId || '');
      if (!monsterId) break;
      activeRoom.onDeckMonsters = removeMonsterFromOnDeck(
        activeRoom.onDeckMonsters ?? [],
        monsterId
      );
      const linkedCamp = store.campaigns.find((c) => c.roomId === roomId);
      if (linkedCamp) {
        linkedCamp.onDeckMonsters = (activeRoom.onDeckMonsters ?? []).map((m) => ({
          ...m,
        }));
        broadcastGlobal({ type: 'campaign:updated', campaign: linkedCamp });
      }
      scheduleSave();
      broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      break;
    }

    case 'ondeck:place': {
      if (actor.role !== 'GM') break;
      const monsterId = String(p.monsterId || '');
      const current = activeRoom.onDeckMonsters ?? [];
      const staged =
        current.find((m) => m.monsterId === monsterId) ??
        (p.monster as StagedMonsterEntry | undefined);
      if (!staged) break;
      const preferred =
        typeof p.x === 'number' && typeof p.y === 'number'
          ? { x: p.x, y: p.y }
          : undefined;
      const spawned = buildTokenFromStagedMonster(
        staged,
        activeRoom.tokens,
        activeRoom.terrain,
        activeRoom.gridCols,
        activeRoom.gridRows,
        preferred,
        activeRoom.system
      );
      activeRoom.tokens.push(spawned);
      const consume = p.consume !== false;
      if (consume && current.some((m) => m.monsterId === staged.monsterId)) {
        activeRoom.onDeckMonsters = updateOnDeckQuantity(
          current,
          staged.monsterId,
          -1
        );
        const linkedCamp = store.campaigns.find((c) => c.roomId === roomId);
        if (linkedCamp) {
          linkedCamp.onDeckMonsters = (activeRoom.onDeckMonsters ?? []).map(
            (m) => ({ ...m })
          );
          broadcastGlobal({ type: 'campaign:updated', campaign: linkedCamp });
        }
      }
      scheduleSave();
      broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      break;
    }

    case 'map:resize': {
      if (actor.role !== 'GM') break;
      const nextCols = Math.max(8, Math.min(36, Math.round(Number(p.gridCols) || activeRoom.gridCols)));
      const nextRows = Math.max(8, Math.min(30, Math.round(Number(p.gridRows) || activeRoom.gridRows)));
      activeRoom.gridCols = nextCols;
      activeRoom.gridRows = nextRows;

      const prunedTerrain: Record<string, TerrainType> = {};
      for (const [key, val] of Object.entries(activeRoom.terrain)) {
        const [cx, cy] = key.split(',').map(Number);
        if (cx >= 0 && cx < nextCols && cy >= 0 && cy < nextRows) {
          prunedTerrain[key] = val;
        }
      }
      activeRoom.terrain = prunedTerrain;

      const prunedFog: Record<string, boolean> = {};
      for (const [key, val] of Object.entries(activeRoom.fog)) {
        const [cx, cy] = key.split(',').map(Number);
        if (cx >= 0 && cx < nextCols && cy >= 0 && cy < nextRows) {
          prunedFog[key] = val;
        }
      }
      activeRoom.fog = prunedFog;

      activeRoom.tokens = activeRoom.tokens.map((t) => ({
        ...t,
        x: Math.max(0, Math.min(nextCols - t.sizeSquares, t.x)),
        y: Math.max(0, Math.min(nextRows - t.sizeSquares, t.y)),
      }));

      scheduleSave();
      broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      break;
    }

    case 'terrain:clear': {
      if (actor.role !== 'GM') break;
      activeRoom.terrain = {};
      scheduleSave();
      broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      break;
    }

    case 'combat:system-change': {
      if (actor.role !== 'GM') break;
      const nextSystem = p.system as GameSystem;
      if (['5e-2014', '5e-2024', 'pf1e', 'pf2e'].includes(nextSystem)) {
        activeRoom.system = nextSystem;
        const maxAct = nextSystem === 'pf2e' ? 3 : 1;
        activeRoom.tokens = activeRoom.tokens.map((t) => ({
          ...t,
          maxActions: maxAct,
          actionsRemaining: maxAct,
        }));
        scheduleSave();
        broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      }
      break;
    }

    case 'combat:next-turn': {
      if (actor.role !== 'GM') break;
      if (activeRoom.tokens.length === 0) break;
      const sorted = [...activeRoom.tokens].sort(
        (a, b) => b.initiative - a.initiative
      );
      activeRoom.tokens = sorted;
      const nextIdx = activeRoom.activeTurnIndex + 1;
      if (nextIdx >= activeRoom.tokens.length) {
        activeRoom.activeTurnIndex = 0;
        activeRoom.round += 1;
      } else {
        activeRoom.activeTurnIndex = nextIdx;
      }
      const currentActor = activeRoom.tokens[activeRoom.activeTurnIndex];
      if (currentActor) {
        currentActor.actionsRemaining = currentActor.maxActions;
        currentActor.bonusActionUsed = false;
        currentActor.reactionUsed = false;
      }
      scheduleSave();
      broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      break;
    }

    case 'combat:roll-initiative': {
      if (actor.role !== 'GM') break;
      const rolls: number[] = [];
      activeRoom.tokens = activeRoom.tokens.map((t) => {
        const d20 = Math.floor(Math.random() * 20) + 1;
        const init = d20 + t.initMod;
        rolls.push(init);
        return {
          ...t,
          initiative: init,
          actionsRemaining: t.maxActions,
          bonusActionUsed: false,
          reactionUsed: false,
        };
      });
      activeRoom.tokens.sort((a, b) => b.initiative - a.initiative);
      activeRoom.activeTurnIndex = 0;
      activeRoom.round = 1;
      activeRoom.rollLog.unshift({
        id: `roll-${Date.now()}`,
        timestamp: new Date().toTimeString().slice(0, 5),
        actorName: actor.name,
        system: activeRoom.system,
        label: 'Rolled Group Initiative',
        formula: '1d20 + Init Mod',
        rolls,
        total: rolls[0] ?? 0,
        outcome: activeRoom.tokens[0]
          ? `${activeRoom.tokens[0].name} leads Round 1`
          : 'Sorted',
      });
      activeRoom.rollLog = activeRoom.rollLog.slice(0, 40);
      scheduleSave();
      broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
      break;
    }

    case 'chat:roll': {
      const evt = p.event as CombatRollEvent | undefined;
      if (!evt) break;
      activeRoom.rollLog.unshift(evt);
      activeRoom.rollLog = activeRoom.rollLog.slice(0, 40);
      scheduleSave();
      broadcastToRoom(roomId, { type: 'chat:rolled', event: evt });
      break;
    }
  }

  return activeRoom;
}

// Live per-room connected player presence snapshot
app.get('/api/presence', (_req, res) => {
  res.json({ roomPresence: getAllRoomPresence() });
});

// Room snapshot REST endpoint (immediate load + HTTP fallback when WS is unavailable)
app.get('/api/rooms/:roomId', (req, res) => {
  const room = getOrCreateRoom(req.params.roomId);
  room.connectedUsers = getMergedRoomUsers(room.roomId);
  res.json({ room, roomPresence: getAllRoomPresence() });
});

// HTTP presence heartbeat & live sync endpoint (ensures Combat Table + Presence work even when proxies block WebSockets)
app.post('/api/rooms/:roomId/presence', (req, res) => {
  const safeRoomId = String(req.params.roomId || 'table-alpha').trim() || 'table-alpha';
  const body = req.body as {
    clientId?: string;
    userName?: string;
    role?: 'GM' | 'Player';
    characterId?: string;
  };
  const clientId =
    String(body.clientId || '').trim() ||
    `http-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const userName = String(body.userName || 'Adventurer').trim() || 'Adventurer';
  const role: 'GM' | 'Player' = body.role === 'GM' ? 'GM' : 'Player';
  const characterId = String(body.characterId || '');

  // Remove this client from any previous HTTP room if they switched rooms
  for (const [rId, map] of httpClients.entries()) {
    if (rId !== safeRoomId && map.has(clientId)) {
      map.delete(clientId);
      if (map.size === 0) httpClients.delete(rId);
      syncRoomUsers(rId);
    }
  }

  if (!httpClients.has(safeRoomId)) {
    httpClients.set(safeRoomId, new Map());
  }
  const roomMap = httpClients.get(safeRoomId)!;
  const existing = roomMap.get(clientId);
  const wasNewOrChanged =
    !existing ||
    existing.name !== userName ||
    existing.role !== role ||
    existing.characterId !== characterId;

  roomMap.set(clientId, {
    id: clientId,
    name: userName,
    role,
    characterId,
    color: existing?.color || USER_COLORS[roomMap.size % USER_COLORS.length],
    roomId: safeRoomId,
    lastSeen: Date.now(),
  });

  const room = getOrCreateRoom(safeRoomId);
  if (wasNewOrChanged || pruneExpiredHttpClients()) {
    syncRoomUsers(safeRoomId);
  } else {
    room.connectedUsers = getMergedRoomUsers(safeRoomId);
  }

  res.json({
    room,
    selfId: clientId,
    roomPresence: getAllRoomPresence(),
    maps: store.maps,
    campaigns: store.campaigns,
    characters: store.characters,
  });
});

// HTTP room event fallback endpoint (runs identical server-authoritative logic as WS)
app.post('/api/rooms/:roomId/events', (req, res) => {
  const safeRoomId = String(req.params.roomId || 'table-alpha').trim() || 'table-alpha';
  const body = req.body as {
    clientId?: string;
    userName?: string;
    role?: 'GM' | 'Player';
    characterId?: string;
    type?: string;
    payload?: Record<string, unknown>;
  };
  if (!body.type) {
    res.status(400).json({ error: 'Event type is required.' });
    return;
  }
  const actor: RoomActor = {
    id: String(body.clientId || `http-${Date.now()}`),
    name: String(body.userName || 'Adventurer'),
    role: body.role === 'GM' ? 'GM' : 'Player',
    characterId: String(body.characterId || ''),
  };
  const room = applyRoomEvent(safeRoomId, actor, body.type, body.payload ?? {});
  res.json({ room });
});

app.put('/api/rooms/:roomId/map', (req, res) => {
  const room = getOrCreateRoom(req.params.roomId);
  const body = req.body as Partial<PresetMapDefinition> & { system?: GameSystem };
  room.name = String(body.name || room.name || 'Tactical Arena');
  room.activeMapId = body.id || undefined;
  room.playersCanViewMap =
    body.visibleToPlayers !== undefined ? Boolean(body.visibleToPlayers) : true;
  room.gridCols = Math.max(8, Math.min(36, Math.round(Number(body.gridCols) || 16)));
  room.gridRows = Math.max(8, Math.min(30, Math.round(Number(body.gridRows) || 12)));
  room.terrain = (body.terrain as Record<string, TerrainType>) || {};
  const linkedMap = body.id ? store.maps.find((m) => m.id === body.id) : undefined;
  room.fog =
    body.fog !== undefined
      ? sanitizeFogRecord(body.fog, room.gridCols, room.gridRows)
      : linkedMap?.fog
        ? sanitizeFogRecord(linkedMap.fog, room.gridCols, room.gridRows)
        : {};
  room.aoeTemplates = [];
  room.backgroundImageUrl =
    body.backgroundImageUrl !== undefined
      ? body.backgroundImageUrl || undefined
      : linkedMap?.backgroundImageUrl;
  room.backgroundFileName =
    body.backgroundFileName !== undefined
      ? body.backgroundFileName || undefined
      : room.backgroundImageUrl
        ? linkedMap?.backgroundFileName
        : undefined;
  room.backgroundFileType =
    body.backgroundFileType !== undefined
      ? body.backgroundFileType === 'image' || body.backgroundFileType === 'pdf'
        ? body.backgroundFileType
        : undefined
      : room.backgroundImageUrl
        ? linkedMap?.backgroundFileType
        : undefined;
  room.backgroundOpacity =
    body.backgroundOpacity !== undefined
      ? typeof body.backgroundOpacity === 'number'
        ? Math.max(0.1, Math.min(1, body.backgroundOpacity))
        : undefined
      : room.backgroundImageUrl
        ? linkedMap?.backgroundOpacity
        : undefined;
  room.backgroundFit =
    body.backgroundFit !== undefined
      ? body.backgroundFit === 'contain' ||
        body.backgroundFit === 'cover' ||
        body.backgroundFit === 'stretch'
        ? body.backgroundFit
        : undefined
      : room.backgroundImageUrl
        ? linkedMap?.backgroundFit
        : undefined;
  room.backgroundOffsetX =
    body.backgroundOffsetX !== undefined
      ? typeof body.backgroundOffsetX === 'number' && Number.isFinite(body.backgroundOffsetX)
        ? Math.max(-36, Math.min(36, body.backgroundOffsetX))
        : undefined
      : room.backgroundImageUrl
        ? linkedMap?.backgroundOffsetX
        : undefined;
  room.backgroundOffsetY =
    body.backgroundOffsetY !== undefined
      ? typeof body.backgroundOffsetY === 'number' && Number.isFinite(body.backgroundOffsetY)
        ? Math.max(-30, Math.min(30, body.backgroundOffsetY))
        : undefined
      : room.backgroundImageUrl
        ? linkedMap?.backgroundOffsetY
        : undefined;
  room.backgroundScale =
    body.backgroundScale !== undefined
      ? typeof body.backgroundScale === 'number' && Number.isFinite(body.backgroundScale)
        ? Math.max(0.25, Math.min(4, body.backgroundScale))
        : undefined
      : room.backgroundImageUrl
        ? linkedMap?.backgroundScale
        : undefined;
  room.customGrids =
    body.customGrids !== undefined
      ? sanitizeCustomMapGrids(body.customGrids)
      : linkedMap?.customGrids
        ? sanitizeCustomMapGrids(linkedMap.customGrids)
        : [];
  const incomingStaged = Array.isArray(body.stagedMonsters)
    ? body.stagedMonsters
    : linkedMap?.stagedMonsters;
  if (Array.isArray(incomingStaged) && incomingStaged.length > 0) {
    room.onDeckMonsters = mergeOnDeckLists(
      room.onDeckMonsters ?? [],
      incomingStaged
    );
    const linkedCamp = store.campaigns.find((c) => c.roomId === room.roomId);
    if (linkedCamp) {
      linkedCamp.onDeckMonsters = (room.onDeckMonsters ?? []).map((m) => ({
        ...m,
      }));
      broadcastGlobal({ type: 'campaign:updated', campaign: linkedCamp });
    }
  }
  if (body.system && ['5e-2014', '5e-2024', 'pf1e', 'pf2e'].includes(body.system)) {
    room.system = body.system;
  }
  room.tokens = room.tokens.map((t) => ({
    ...t,
    x: Math.max(0, Math.min(room.gridCols - t.sizeSquares, t.x)),
    y: Math.max(0, Math.min(room.gridRows - t.sizeSquares, t.y)),
  }));
  scheduleSave();
  broadcastToRoom(room.roomId, { type: 'room:sync', room });
  res.json({ room });
});

// Keep WebSocket connections alive across Cloud Run / reverse-proxy idle timeouts
const wsHeartbeat = setInterval(() => {
  for (const clients of roomClients.values()) {
    for (const client of clients) {
      if (client.ws.readyState !== WebSocket.OPEN) continue;
      if (client.isAlive === false) {
        client.ws.terminate();
        continue;
      }
      client.isAlive = false;
      try {
        client.ws.ping();
      } catch {
        // ignore ping errors
      }
    }
  }
}, 25_000);
wsHeartbeat.unref?.();

wss.on('connection', (ws, req) => {
  const url = new URL(req.url || '/ws', 'http://localhost:3000');
  const roomId = url.searchParams.get('room') || 'table-alpha';
  const userName = url.searchParams.get('user') || 'Adventurer';
  const role = url.searchParams.get('role') === 'GM' ? 'GM' : 'Player';
  const characterId = url.searchParams.get('charId') || '';

  if (!roomClients.has(roomId)) {
    roomClients.set(roomId, new Set());
  }
  const existingSet = roomClients.get(roomId)!;

  const clientMeta: ClientMeta = {
    id: `usr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: userName,
    role,
    characterId,
    color: USER_COLORS[existingSet.size % USER_COLORS.length],
    roomId,
    ws,
    isAlive: true,
  };
  existingSet.add(clientMeta);

  ws.on('pong', () => {
    clientMeta.isAlive = true;
  });

  const room = getOrCreateRoom(roomId);
  syncRoomUsers(roomId);

  // Initial state sync
  ws.send(
    JSON.stringify({
      type: 'room:init',
      room,
      selfId: clientMeta.id,
    })
  );

  ws.on('message', (raw) => {
    try {
      const msg = JSON.parse(String(raw)) as { type: string; payload?: Record<string, unknown> };
      applyRoomEvent(roomId, clientMeta, msg.type, msg.payload ?? {}, ws);
    } catch (err) {
      console.error('WS message parse error:', err);
    }
  });

  ws.on('close', () => {
    const set = roomClients.get(roomId);
    if (set) {
      set.delete(clientMeta);
      if (set.size === 0) {
        roomClients.delete(roomId);
      }
    }
    syncRoomUsers(roomId);
  });
});

const STATIC_ASSET_EXT_RE =
  /\.(?:js|mjs|cjs|css|map|jpg|jpeg|png|gif|webp|avif|svg|ico|pdf|woff|woff2|ttf|otf|wasm|json)$/i;

function mountProductionStatic(distDir: string, distIndex: string) {
  app.use(express.static(distDir, { index: 'index.html' }));
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });
  app.get('*', (req, res) => {
    if (STATIC_ASSET_EXT_RE.test(req.path)) {
      res.status(404).send('Asset not found.');
      return;
    }
    if (fs.existsSync(distIndex)) {
      res.sendFile(distIndex);
    } else {
      res.status(503).send('Application build not found. Run npm run build first.');
    }
  });
}

wss.on('error', (err) => {
  console.error('WebSocketServer error:', err);
});

server.on('error', (err) => {
  console.error('HTTP server error:', err);
});

function flushAndShutdown(signal: string) {
  console.log(`MythosForge server received ${signal}, flushing state and shutting down...`);
  if (saveTimeout) {
    clearTimeout(saveTimeout);
    saveTimeout = null;
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to flush store on shutdown:', err);
    }
  }
  clearInterval(wsHeartbeat);
  wss.close();
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 3000).unref?.();
}

process.on('SIGTERM', () => flushAndShutdown('SIGTERM'));
process.on('SIGINT', () => flushAndShutdown('SIGINT'));

async function startServer() {
  const PORT = Number(process.env.PORT) || 3000;
  const distDir = path.join(__dirname, 'dist');
  const distIndex = path.join(distDir, 'index.html');
  const isDevScript =
    process.env.npm_lifecycle_event === 'dev' ||
    process.env.NODE_ENV === 'development';
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    process.env.npm_lifecycle_event === 'start' ||
    (!isDevScript && fs.existsSync(distIndex));

  if (!isProduction) {
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } catch (err) {
      if (fs.existsSync(distIndex)) {
        console.warn('Vite dev middleware unavailable, serving built dist/:', err);
        mountProductionStatic(distDir, distIndex);
      } else {
        throw err;
      }
    }
  } else {
    mountProductionStatic(distDir, distIndex);
  }

  app.use(
    (
      err: unknown,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction
    ) => {
      console.error('Unhandled Express error:', err);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Internal server error.' });
      }
    }
  );

  server.listen(PORT, '0.0.0.0', () => {
    console.log(
      `MythosForge server (${isProduction ? 'production' : 'development'}) listening on http://0.0.0.0:${PORT}`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start MythosForge server:', err);
  process.exit(1);
});
