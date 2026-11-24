import fs from 'node:fs';
import http from 'node:http';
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
import type {
  AoETemplate,
  Campaign,
  CharacterSheet,
  CombatRollEvent,
  CombatRoomState,
  GameSystem,
  HomebrewEntry,
  MapToken,
  TerrainType,
} from './src/types/ttrpg.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'tome-store.json');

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

function loadStore(): PersistedStore {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as PersistedStore;
      return {
        characters: parsed.characters?.length ? parsed.characters : [...SEED_CHARACTERS],
        homebrew: normalizeHomebrewEntries(parsed.homebrew),
        maps: parsed.maps?.length ? parsed.maps : [...PRESET_MAPS],
        campaigns: parsed.campaigns?.length ? parsed.campaigns : [...SEED_CAMPAIGNS],
        rooms: parsed.rooms ?? { 'table-alpha': createInitialRoomState('table-alpha') },
      };
    }
  } catch (err) {
    console.warn('Failed to load tome-store.json, initializing defaults:', err);
  }

  return {
    characters: [...SEED_CHARACTERS],
    homebrew: [...SEED_HOMEBREW],
    maps: [...PRESET_MAPS],
    campaigns: [...SEED_CAMPAIGNS],
    rooms: {
      'table-alpha': createInitialRoomState('table-alpha'),
    },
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
    store.rooms[safeId] = createInitialRoomState(safeId);
    scheduleSave();
  }
  return store.rooms[safeId];
}

const app = express();
app.use(express.json({ limit: '2mb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, rooms: Object.keys(store.rooms).length });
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
  const newChar: CharacterSheet = {
    ...(SEED_CHARACTERS.find((c) => c.system === body.system) ?? SEED_CHARACTERS[0]),
    ...body,
    id: body.id || `char-${Date.now()}`,
  };
  store.characters.unshift(newChar);
  scheduleSave();
  res.status(201).json({ character: newChar });
});

app.put('/api/characters/:id', (req, res) => {
  const id = req.params.id;
  const idx = store.characters.findIndex((c) => c.id === id);
  if (idx === -1) {
    res.status(404).json({ error: 'Character not found' });
    return;
  }
  const updated = { ...store.characters[idx], ...req.body, id };
  store.characters[idx] = updated;
  scheduleSave();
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
  const saved: PresetMapDefinition = {
    id: `map-${Date.now()}`,
    name: body.name.trim(),
    description: body.description?.trim() || 'Custom tactical map',
    gridCols: body.gridCols || 16,
    gridRows: body.gridRows || 12,
    terrain: body.terrain,
  };
  store.maps.unshift(saved);
  scheduleSave();
  res.status(201).json({ map: saved });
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

app.get('/api/campaigns', (_req, res) => {
  res.json({ campaigns: store.campaigns });
});

app.post('/api/campaigns', (req, res) => {
  const body = req.body as Partial<Campaign>;
  if (!body.name?.trim() || !body.system) {
    res.status(400).json({ error: 'Campaign name and edition are required.' });
    return;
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
    players: [],
    createdAt: new Date().toISOString().slice(0, 10),
  };

  // Initialize its linked tactical combat table room
  const room = getOrCreateRoom(roomId);
  room.name = `${created.name} — Battlemap`;
  room.system = created.system;

  store.campaigns.unshift(created);
  scheduleSave();
  res.status(201).json({ campaign: created });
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
  res.json({ campaign });
});

// Room snapshot REST fallback
app.get('/api/rooms/:roomId', (req, res) => {
  const room = getOrCreateRoom(req.params.roomId);
  res.json({ room });
});

// Create HTTP server and attach WebSocket server
const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

interface ClientMeta {
  id: string;
  name: string;
  role: 'GM' | 'Player';
  color: string;
  roomId: string;
  ws: WebSocket;
}

const roomClients = new Map<string, Set<ClientMeta>>();
const USER_COLORS = ['#be123c', '#1d4ed8', '#047857', '#b45309', '#6d28d9'];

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

function syncRoomUsers(roomId: string) {
  const room = getOrCreateRoom(roomId);
  const clients = roomClients.get(roomId);
  room.connectedUsers = clients
    ? Array.from(clients).map((c) => ({
        id: c.id,
        name: c.name,
        role: c.role,
        color: c.color,
      }))
    : [];
  broadcastToRoom(roomId, {
    type: 'presence:update',
    connectedUsers: room.connectedUsers,
  });
}

wss.on('connection', (ws, req) => {
  const url = new URL(req.url || '/ws', 'http://localhost:3000');
  const roomId = url.searchParams.get('room') || 'table-alpha';
  const userName = url.searchParams.get('user') || 'Adventurer';
  const role = url.searchParams.get('role') === 'GM' ? 'GM' : 'Player';

  if (!roomClients.has(roomId)) {
    roomClients.set(roomId, new Set());
  }
  const existingSet = roomClients.get(roomId)!;

  const clientMeta: ClientMeta = {
    id: `usr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: userName,
    role,
    color: USER_COLORS[existingSet.size % USER_COLORS.length],
    roomId,
    ws,
  };
  existingSet.add(clientMeta);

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
      const p = msg.payload ?? {};
      const activeRoom = getOrCreateRoom(roomId);

      switch (msg.type) {
        case 'token:move': {
          const tokenId = String(p.tokenId || '');
          const x = Number(p.x);
          const y = Number(p.y);
          const token = activeRoom.tokens.find((t) => t.id === tokenId);
          if (token && Number.isFinite(x) && Number.isFinite(y)) {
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

        case 'fog:clear-all': {
          activeRoom.fog = {};
          scheduleSave();
          broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
          break;
        }

        case 'aoe:add': {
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
          activeRoom.aoeTemplates = [];
          scheduleSave();
          broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
          break;
        }

        case 'map:load': {
          activeRoom.name = String(p.name || 'Tactical Arena');
          activeRoom.gridCols = Math.max(8, Math.min(36, Number(p.gridCols) || 16));
          activeRoom.gridRows = Math.max(8, Math.min(30, Number(p.gridRows) || 12));
          activeRoom.terrain = (p.terrain as Record<string, TerrainType>) || {};
          activeRoom.fog = {};
          activeRoom.aoeTemplates = [];
          activeRoom.tokens = activeRoom.tokens.map((t) => ({
            ...t,
            x: Math.max(0, Math.min(activeRoom.gridCols - t.sizeSquares, t.x)),
            y: Math.max(0, Math.min(activeRoom.gridRows - t.sizeSquares, t.y)),
          }));
          scheduleSave();
          broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
          break;
        }

        case 'map:resize': {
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
          activeRoom.terrain = {};
          scheduleSave();
          broadcastToRoom(roomId, { type: 'room:sync', room: activeRoom });
          break;
        }

        case 'combat:system-change': {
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
            actorName: clientMeta.name,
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

async function startServer() {
  const PORT = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Tome & Table server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
