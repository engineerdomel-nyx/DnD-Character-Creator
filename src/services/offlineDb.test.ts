import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clearOfflineMutations,
  deduplicatePendingMutations,
  enqueueOfflineMutation,
  getOfflineScope,
  getOfflineVaultSummary,
  listOfflineMutations,
  loadOfflineCustomSheets,
  loadOfflineWorkspaceSnapshot,
  mergeOfflineWorkspaceSnapshot,
  removeOfflineMutation,
  resetMemoryOfflineStore,
  saveOfflineCustomSheets,
  saveOfflineWorkspaceSnapshot,
  type OfflinePendingMutation,
  type OfflineWorkspaceSnapshot,
} from './offlineDb';
import { isIOSUserAgent, resolveApiUrl } from '../utils/platformRuntime';
import { createCustomSheetFromPreset } from '../utils/customSheetBlocks';

test('getOfflineScope namespaces authenticated users separately from guest mode', () => {
  assert.equal(getOfflineScope(null), 'guest');
  assert.equal(getOfflineScope(''), 'guest');
  assert.equal(getOfflineScope('   '), 'guest');
  assert.equal(getOfflineScope('uid-12345'), 'user:uid-12345');
});

test('deduplicatePendingMutations collapses repeated edits per entity in chronological order', () => {
  const mutations: OfflinePendingMutation[] = [
    {
      id: 'm1',
      scope: 'user:abc',
      collection: 'characters',
      entityId: 'char-1',
      operation: 'upsert',
      payload: { hp: 20 },
      createdAt: 1000,
      updatedAt: 1000,
    },
    {
      id: 'm2',
      scope: 'user:abc',
      collection: 'maps',
      entityId: 'map-1',
      operation: 'upsert',
      payload: { name: 'Crypt' },
      createdAt: 1500,
      updatedAt: 1500,
    },
    {
      id: 'm3',
      scope: 'user:abc',
      collection: 'characters',
      entityId: 'char-1',
      operation: 'upsert',
      payload: { hp: 14 },
      createdAt: 2000,
      updatedAt: 2000,
    },
  ];

  const deduped = deduplicatePendingMutations(mutations);
  assert.equal(deduped.length, 2);
  assert.equal(deduped[0].entityId, 'map-1');
  assert.equal(deduped[1].entityId, 'char-1');
  assert.deepEqual(deduped[1].payload, { hp: 14 });
  assert.equal(deduped[1].createdAt, 1000);
});

test('mergeOfflineWorkspaceSnapshot preserves offline-only entities while honoring newer updates', () => {
  const remote: OfflineWorkspaceSnapshot = {
    scope: 'user:hero',
    updatedAt: 2000,
    characters: [{ id: 'c1', name: 'Remote Hero' } as OfflineWorkspaceSnapshot['characters'][number]],
    campaigns: [],
    maps: [],
    homebrew: [],
  };
  const local: OfflineWorkspaceSnapshot = {
    scope: 'user:hero',
    updatedAt: 1000,
    characters: [
      { id: 'c1', name: 'Stale Local Hero' } as OfflineWorkspaceSnapshot['characters'][number],
      { id: 'c2', name: 'Offline Created Hero' } as OfflineWorkspaceSnapshot['characters'][number],
    ],
    campaigns: [],
    maps: [],
    homebrew: [],
  };

  const merged = mergeOfflineWorkspaceSnapshot(remote, local);
  assert.ok(merged);
  assert.equal(merged.characters.length, 2);
  assert.equal(merged.characters.find((c) => c.id === 'c1')?.name, 'Remote Hero');
  assert.equal(merged.characters.find((c) => c.id === 'c2')?.name, 'Offline Created Hero');
});

test('offline vault snapshot, custom sheets, and mutation queue persist and clear cleanly', async () => {
  resetMemoryOfflineStore();
  const scope = getOfflineScope('player-99');

  await saveOfflineWorkspaceSnapshot({
    scope,
    updatedAt: 5000,
    characters: [{ id: 'c-1' } as OfflineWorkspaceSnapshot['characters'][number]],
    campaigns: [{ id: 'camp-1' } as OfflineWorkspaceSnapshot['campaigns'][number]],
    maps: [],
    homebrew: [],
  });

  const sheet = createCustomSheetFromPreset(
    'Offline Sheet',
    '5e-2024',
    'Adventurer',
    'full'
  );
  await saveOfflineCustomSheets(scope, [sheet]);

  const queued = await enqueueOfflineMutation({
    scope,
    collection: 'characters',
    entityId: 'c-1',
    operation: 'upsert',
    payload: { id: 'c-1' },
  });

  const loadedSnap = await loadOfflineWorkspaceSnapshot(scope);
  const loadedSheets = await loadOfflineCustomSheets(scope);
  const mutations = await listOfflineMutations(scope);
  const summary = await getOfflineVaultSummary(scope);

  assert.equal(loadedSnap?.characters.length, 1);
  assert.equal(loadedSheets?.sheets.length, 1);
  assert.equal(mutations.length, 1);
  assert.equal(summary.charactersCount, 1);
  assert.equal(summary.campaignsCount, 1);
  assert.equal(summary.customSheetsCount, 1);
  assert.equal(summary.pendingMutationsCount, 1);
  assert.equal(summary.storageBackend, 'memory-fallback');

  await removeOfflineMutation(queued.id);
  assert.equal((await listOfflineMutations(scope)).length, 0);

  await enqueueOfflineMutation({
    scope,
    collection: 'maps',
    entityId: 'm-1',
    operation: 'delete',
  });
  await clearOfflineMutations(scope);
  assert.equal((await listOfflineMutations(scope)).length, 0);
});

test('platformRuntime helpers detect iOS user agents and resolve native Capacitor API URLs', () => {
  assert.equal(
    isIOSUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X)'),
    true
  );
  assert.equal(
    isIOSUserAgent('Mozilla/5.0 (Linux; Android 14; Pixel 8)'),
    false
  );
  assert.equal(resolveApiUrl('/api/compendium', ''), '/api/compendium');
  assert.equal(
    resolveApiUrl('/api/compendium', 'https://mythosforge.example.com/'),
    'https://mythosforge.example.com/api/compendium'
  );
  assert.equal(
    resolveApiUrl('https://cdn.example.com/file.pdf', 'https://mythosforge.example.com'),
    'https://cdn.example.com/file.pdf'
  );
});
