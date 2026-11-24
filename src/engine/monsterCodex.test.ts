import test from 'node:test';
import assert from 'node:assert/strict';
import { MONSTER_CODEX } from '../data/monsterCodexData';
import {
  addMonsterToOnDeck,
  buildTokenFromStagedMonster,
  getCodexBooksForSystem,
  removeMonsterFromOnDeck,
  searchMonsterCodex,
  toStagedMonster,
  totalOnDeckCount,
  updateOnDeckQuantity,
} from './monsterCodex';
import type { GameSystem, MapToken, TerrainType } from '../types/ttrpg';

test('MONSTER_CODEX covers all 4 editions and multiple official codex books per edition', () => {
  const editions: GameSystem[] = ['5e-2024', '5e-2014', 'pf2e', 'pf1e'];
  for (const sys of editions) {
    const entries = searchMonsterCodex(MONSTER_CODEX, { system: sys });
    assert.ok(entries.length >= 20, `Expected >=20 monsters for ${sys}, got ${entries.length}`);
    const books = getCodexBooksForSystem(MONSTER_CODEX, sys);
    assert.ok(books.length >= 3, `Expected >=3 codex books for ${sys}, got ${books.length}`);
  }
});

test('searchMonsterCodex filters by query, edition, codex book, and creature type accurately', () => {
  const dragons = searchMonsterCodex(MONSTER_CODEX, {
    query: 'dragon',
    system: 'all',
    creatureType: 'Dragon',
  });
  assert.ok(dragons.length >= 6);
  assert.ok(dragons.every((m) => m.creatureType === 'Dragon'));

  const pf2eRemaster = searchMonsterCodex(MONSTER_CODEX, {
    system: 'pf2e',
    sourceBook: 'Monster Core (Remaster)',
  });
  assert.ok(pf2eRemaster.length >= 10);
  assert.ok(pf2eRemaster.every((m) => m.system === 'pf2e' && m.sourceBook === 'Monster Core (Remaster)'));

  const pf1eCodex = searchMonsterCodex(MONSTER_CODEX, {
    system: 'pf1e',
    sourceBook: 'PF1e Monster Codex',
  });
  assert.ok(pf1eCodex.length >= 3);
  assert.ok(pf1eCodex.some((m) => /Goblin Commando/i.test(m.name)));

  const voloHit = searchMonsterCodex(MONSTER_CODEX, {
    query: 'Froghemoth',
    system: '5e-2014',
  });
  assert.equal(voloHit.length, 1);
  assert.equal(voloHit[0].sourceBook, "Volo's Guide to Monsters");
});

test('On Deck staging helpers add, increment, decrement, and remove monsters cleanly', () => {
  const goblin = MONSTER_CODEX.find((m) => m.id === 'mon-5e24-goblin-warrior')!;
  const owlbear = MONSTER_CODEX.find((m) => m.id === 'mon-5e24-owlbear')!;

  let deck = addMonsterToOnDeck([], goblin, 2);
  deck = addMonsterToOnDeck(deck, owlbear, 1);
  deck = addMonsterToOnDeck(deck, goblin, 1);

  assert.equal(deck.length, 2);
  assert.equal(deck.find((d) => d.monsterId === goblin.id)?.quantity, 3);
  assert.equal(totalOnDeckCount(deck), 4);

  deck = updateOnDeckQuantity(deck, goblin.id, -2);
  assert.equal(deck.find((d) => d.monsterId === goblin.id)?.quantity, 1);

  deck = updateOnDeckQuantity(deck, goblin.id, -1);
  assert.equal(deck.length, 1);

  deck = removeMonsterFromOnDeck(deck, owlbear.id);
  assert.equal(deck.length, 0);
  assert.equal(totalOnDeckCount(deck), 0);
});

test('buildTokenFromStagedMonster auto-numbers duplicates, avoids walls/occupied cells, and applies PF2e 3-action economy', () => {
  const pf2eOwlbear = toStagedMonster(
    MONSTER_CODEX.find((m) => m.id === 'mon-pf2e-owlbear')!,
    2
  );
  const terrain: Record<string, TerrainType> = {
    '7,4': 'wall',
    '8,4': 'wall',
  };
  const first = buildTokenFromStagedMonster(
    pf2eOwlbear,
    [],
    terrain,
    16,
    12,
    undefined,
    'pf2e'
  );
  assert.equal(first.name, 'Owlbear');
  assert.equal(first.sizeSquares, 2);
  assert.equal(first.maxActions, 3);
  assert.equal(first.actionsRemaining, 3);
  // Must not overlap wall at (7,4) or (8,4)
  for (let dx = 0; dx < first.sizeSquares; dx++) {
    for (let dy = 0; dy < first.sizeSquares; dy++) {
      assert.notEqual(terrain[`${first.x + dx},${first.y + dy}`], 'wall');
    }
  }

  const second = buildTokenFromStagedMonster(
    pf2eOwlbear,
    [first],
    terrain,
    16,
    12,
    undefined,
    'pf2e'
  );
  assert.equal(second.name, 'Owlbear 2');
  const overlapsFirst =
    second.x < first.x + first.sizeSquares &&
    second.x + second.sizeSquares > first.x &&
    second.y < first.y + first.sizeSquares &&
    second.y + second.sizeSquares > first.y;
  assert.equal(overlapsFirst, false);

  const explicit = buildTokenFromStagedMonster(
    pf2eOwlbear,
    [first, second] as MapToken[],
    terrain,
    16,
    12,
    { x: 2, y: 9 },
    '5e-2024'
  );
  assert.equal(explicit.name, 'Owlbear 3');
  assert.equal(explicit.x, 2);
  assert.equal(explicit.y, 9);
  assert.equal(explicit.maxActions, 1);
});
