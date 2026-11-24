import test from 'node:test';
import assert from 'node:assert/strict';
import { NPC_CODEX } from '../data/npcCodexData.ts';
import {
  getNpcBooksForSystem,
  getNpcRoles,
  searchNpcCodex,
  toStagedNpc,
} from './npcCodex.ts';
import {
  addMonsterToOnDeck,
  buildTokenFromStagedMonster,
} from './monsterCodex.ts';
import type { GameSystem } from '../types/ttrpg.ts';

const ALL_EDITIONS: GameSystem[] = ['5e-2014', '5e-2024', 'pf1e', 'pf2e'];

test('Every edition has comprehensive official NPCs across multiple source books and roles', () => {
  for (const edition of ALL_EDITIONS) {
    const editionNpcs = searchNpcCodex(NPC_CODEX, { system: edition });
    assert.ok(
      editionNpcs.length >= 20,
      `Expected >= 20 NPCs for ${edition}, got ${editionNpcs.length}`
    );
    const books = getNpcBooksForSystem(NPC_CODEX, edition);
    assert.ok(books.length >= 1, `Expected source books for ${edition}`);
  }
  const roles = getNpcRoles(NPC_CODEX);
  assert.ok(roles.length >= 6, `Expected >= 6 NPC role categories, got ${roles.length}`);
});

test('NPC search filters cleanly by edition, role, source book, and query', () => {
  const pf1eGuards = searchNpcCodex(NPC_CODEX, {
    system: 'pf1e',
    role: 'Guard & Soldier',
  });
  assert.ok(pf1eGuards.length >= 2);
  assert.ok(pf1eGuards.every((n) => n.system === 'pf1e' && n.role === 'Guard & Soldier'));

  const archmages = searchNpcCodex(NPC_CODEX, {
    query: 'Archmage',
  });
  assert.equal(archmages.length, 4, 'Expected 1 Archmage per edition across all 4 editions');

  const pf2eRemaster = searchNpcCodex(NPC_CODEX, {
    system: 'pf2e',
    sourceBook: 'PF2e NPC Core (Remaster)',
  });
  assert.ok(pf2eRemaster.length >= 15);
  assert.ok(pf2eRemaster.every((n) => n.sourceBook === 'PF2e NPC Core (Remaster)'));
});

test('toStagedNpc integrates cleanly with On Deck staging and Combat Table token placement', () => {
  const npc = NPC_CODEX.find((n) => n.id === 'npc-pf1e-pathfinder-venture-agent');
  assert.ok(npc, 'Expected PF1e Pathfinder Society Agent NPC');

  const staged = toStagedNpc(npc, 2);
  assert.equal(staged.entryKind, 'npc');
  assert.equal(staged.npcRole, 'Guild & Adventurer');
  assert.equal(staged.quantity, 2);

  const onDeck = addMonsterToOnDeck([], staged, 1);
  assert.equal(onDeck.length, 1);
  assert.equal(onDeck[0].entryKind, 'npc');

  const token = buildTokenFromStagedMonster(staged, [], {}, 16, 12, undefined, 'pf1e');
  assert.equal(token.kind, 'npc');
  assert.equal(token.name, npc.name);
  assert.equal(token.ac, npc.ac);
  assert.equal(token.hpMax, npc.hpMax);
});
