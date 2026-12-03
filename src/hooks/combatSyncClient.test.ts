import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeReconnectDelayMs,
  createClientEventId,
  PendingCombatEventQueue,
  resolveCombatWsUrl,
  shouldAcceptIncomingVersion,
} from './combatSyncClient';

test('createClientEventId generates unique bounded IDs', () => {
  const seen = new Set<string>();
  for (let i = 0; i < 50; i++) {
    const id = createClientEventId('mf');
    assert.ok(id.startsWith('mf-'));
    assert.ok(id.length <= 120);
    assert.equal(seen.has(id), false);
    seen.add(id);
  }
});

test('resolveCombatWsUrl builds proper ws:// and wss:// URLs across web, preview, and Capacitor bases', () => {
  assert.equal(
    resolveCombatWsUrl('/ws/combat?room=room-1&ticket=abc', {
      windowLocation: { protocol: 'http:', host: 'localhost:3000' },
    }),
    'ws://localhost:3000/ws/combat?room=room-1&ticket=abc'
  );

  assert.equal(
    resolveCombatWsUrl('/ws/combat?room=room-1&ticket=abc', {
      lastSeq: 14,
      windowLocation: { protocol: 'https:', host: 'mythosforge.example' },
    }),
    'wss://mythosforge.example/ws/combat?room=room-1&ticket=abc&lastSeq=14'
  );

  assert.equal(
    resolveCombatWsUrl('/ws/combat?room=room-1&ticket=abc', {
      envBaseUrl: 'https://api.mythosforge.app/',
      lastSeq: 7,
    }),
    'wss://api.mythosforge.app/ws/combat?room=room-1&ticket=abc&lastSeq=7'
  );
});

test('computeReconnectDelayMs grows exponentially with bounded cap', () => {
  const d0 = computeReconnectDelayMs(0, { jitterRatio: 0, baseMs: 500, maxMs: 10000 });
  const d1 = computeReconnectDelayMs(1, { jitterRatio: 0, baseMs: 500, maxMs: 10000 });
  const d2 = computeReconnectDelayMs(2, { jitterRatio: 0, baseMs: 500, maxMs: 10000 });
  const d9 = computeReconnectDelayMs(9, { jitterRatio: 0, baseMs: 500, maxMs: 10000 });

  assert.equal(d0, 500);
  assert.equal(d1, 1000);
  assert.equal(d2, 2000);
  assert.equal(d9, 10000);
});

test('shouldAcceptIncomingVersion enforces monotonic state reconciliation', () => {
  assert.equal(shouldAcceptIncomingVersion(5, 6), true);
  assert.equal(shouldAcceptIncomingVersion(5, 5), true);
  assert.equal(shouldAcceptIncomingVersion(5, 4), false);
  assert.equal(shouldAcceptIncomingVersion(5, undefined), true);
});

test('PendingCombatEventQueue deduplicates by eventId, preserves FIFO order, and prunes on ack', () => {
  const queue = new PendingCombatEventQueue(3);
  const e1 = queue.enqueue('token:move', { tokenId: 't1', x: 1, y: 1 }, 'evt-1');
  const dup = queue.enqueue('token:move', { tokenId: 't1', x: 1, y: 1 }, 'evt-1');
  assert.equal(e1.eventId, dup.eventId);
  assert.equal(queue.size(), 1);

  queue.enqueue('fog:toggle', { key: '1,1', hidden: true }, 'evt-2');
  queue.enqueue('combat:next-turn', {}, 'evt-3');
  queue.enqueue('chat:roll', { formula: '1d20' }, 'evt-4');
  // Bounded to 3 -> evt-1 dropped, evt-2..4 retained
  assert.deepEqual(
    queue.peekAll().map((e) => e.eventId),
    ['evt-2', 'evt-3', 'evt-4']
  );

  assert.equal(queue.acknowledge('evt-3'), true);
  assert.equal(queue.acknowledge('evt-nonexistent'), false);
  assert.deepEqual(
    queue.peekAll().map((e) => e.eventId),
    ['evt-2', 'evt-4']
  );
});
