import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import test from 'node:test';
import { createMythosForgeApp } from '../../server.ts';
import {
  ACTIVE_RUNTIME_CACHE_NAMES,
  classifyCacheBucket,
  cleanupOutdatedAndSensitiveCaches,
  isRequestSafeForServiceWorkerCache,
  purgeSensitiveCachesOnLogout,
  resolvePwaHttpCachePolicy,
  type CacheStorageLike,
} from './pwaLifecycle.ts';

function createMemoryCacheStorage(initialKeys: string[]): {
  storage: CacheStorageLike;
  remaining: () => string[];
} {
  const keys = new Set(initialKeys);
  return {
    storage: {
      async keys() {
        return Array.from(keys);
      },
      async delete(name: string) {
        return keys.delete(name);
      },
    },
    remaining: () => Array.from(keys).sort(),
  };
}

test('PWA cache-safety policy blocks all authenticated, API, Firebase, and non-GET requests', () => {
  // Never cache /api/* or sourcebooks or combat tickets
  assert.equal(
    isRequestSafeForServiceWorkerCache({
      url: 'https://mythosforge.app/api/sourcebooks/rb-5e14-phb/pdf',
    }),
    false
  );
  assert.equal(
    isRequestSafeForServiceWorkerCache({
      url: 'https://mythosforge.app/api/combat/ws-ticket',
      method: 'POST',
    }),
    false
  );
  assert.equal(
    isRequestSafeForServiceWorkerCache({
      url: 'https://mythosforge.app/api/rules?system=5e-2024',
    }),
    false
  );

  // Never cache Firebase Auth, Firestore, or Cloud Storage traffic
  assert.equal(
    isRequestSafeForServiceWorkerCache({
      url: 'https://identitytoolkit.googleapis.com/v1/accounts:lookup',
    }),
    false
  );
  assert.equal(
    isRequestSafeForServiceWorkerCache({
      url: 'https://firestore.googleapis.com/google.firestore.v1.Firestore/Listen/channel',
    }),
    false
  );
  assert.equal(
    isRequestSafeForServiceWorkerCache({
      url: 'https://firebasestorage.googleapis.com/v0/b/bucket/o/private.pdf',
    }),
    false
  );
  assert.equal(
    isRequestSafeForServiceWorkerCache({
      url: 'https://mythosforge.app/__/auth/handler',
    }),
    false
  );

  // Never cache requests carrying Authorization headers or private Cache-Control
  assert.equal(
    isRequestSafeForServiceWorkerCache({
      url: 'https://mythosforge.app/images/portrait.jpg',
      hasAuthorizationHeader: true,
    }),
    false
  );
  assert.equal(
    isRequestSafeForServiceWorkerCache({
      url: 'https://mythosforge.app/images/portrait.jpg',
      hasPrivateCacheControl: true,
    }),
    false
  );
  assert.equal(
    isRequestSafeForServiceWorkerCache({
      url: 'https://mythosforge.app/images/portrait.jpg',
      method: 'POST',
    }),
    false
  );

  // Allow public static fonts & art assets
  assert.equal(
    isRequestSafeForServiceWorkerCache({
      url: 'https://fonts.googleapis.com/css2?family=Cinzel',
    }),
    true
  );
  assert.equal(
    isRequestSafeForServiceWorkerCache({
      url: 'https://fonts.gstatic.com/s/cinzel/v23/abc.woff2',
    }),
    true
  );
  assert.equal(
    isRequestSafeForServiceWorkerCache({
      url: 'https://mythosforge.app/images/mf_art_character_hall.jpg',
    }),
    true
  );
});

test('Outdated and sensitive CacheStorage cleanup preserves active precache & v2 caches while purging legacy/API caches', async () => {
  assert.equal(classifyCacheBucket('workbox-precache-v2-https://app/'), 'keep');
  assert.equal(classifyCacheBucket(ACTIVE_RUNTIME_CACHE_NAMES[0]), 'keep');
  assert.equal(classifyCacheBucket('mythosforge-google-fonts-css'), 'purge-stale');
  assert.equal(classifyCacheBucket('mythosforge-static-art-cache'), 'purge-stale');
  assert.equal(classifyCacheBucket('mythosforge-sourcebooks-v1'), 'purge-sensitive');
  assert.equal(classifyCacheBucket('custom-auth-token-cache'), 'purge-sensitive');

  const mem = createMemoryCacheStorage([
    'workbox-precache-v2-https://mythosforge.app/',
    'mythosforge-fonts-css-v2',
    'mythosforge-fonts-files-v2',
    'mythosforge-static-art-v2',
    'mythosforge-google-fonts-css',
    'mythosforge-static-art-cache',
    'mythosforge-sourcebooks-cache',
    'api-responses-cache',
  ]);

  const result = await cleanupOutdatedAndSensitiveCaches(mem.storage);
  assert.deepEqual(
    result.deleted.sort(),
    [
      'api-responses-cache',
      'mythosforge-google-fonts-css',
      'mythosforge-sourcebooks-cache',
      'mythosforge-static-art-cache',
    ]
  );
  assert.deepEqual(mem.remaining(), [
    'mythosforge-fonts-css-v2',
    'mythosforge-fonts-files-v2',
    'mythosforge-static-art-v2',
    'workbox-precache-v2-https://mythosforge.app/',
  ]);
});

test('Logout cache hygiene purges dynamic runtime caches while preserving static app shell precache', async () => {
  const mem = createMemoryCacheStorage([
    'mythosforge-shell-precache-v2-https://mythosforge.app/',
    'workbox-precache-v2-https://mythosforge.app/',
    'mythosforge-fonts-css-v2',
    'mythosforge-fonts-files-v2',
    'mythosforge-static-art-v2',
    'custom-runtime-session-cache',
  ]);

  const purged = await purgeSensitiveCachesOnLogout(mem.storage);
  assert.deepEqual(purged.sort(), [
    'custom-runtime-session-cache',
    'mythosforge-static-art-v2',
  ]);
  assert.deepEqual(mem.remaining(), [
    'mythosforge-fonts-css-v2',
    'mythosforge-fonts-files-v2',
    'mythosforge-shell-precache-v2-https://mythosforge.app/',
    'workbox-precache-v2-https://mythosforge.app/',
  ]);
});

test('HTTP Cache-Control policy enforces no-store for APIs, no-cache for SW/manifest/HTML, and immutable for hashed assets', () => {
  const apiPolicy = resolvePwaHttpCachePolicy('/api/sourcebooks/pdfs');
  assert.equal(apiPolicy.cacheControl, 'private, no-store, no-cache, must-revalidate');
  assert.equal(apiPolicy.vary, 'Authorization');

  const swPolicy = resolvePwaHttpCachePolicy('/sw.js');
  assert.equal(swPolicy.cacheControl, 'no-cache, no-store, must-revalidate');

  const wbPolicy = resolvePwaHttpCachePolicy('/workbox-abc12345.js');
  assert.equal(wbPolicy.cacheControl, 'no-cache, no-store, must-revalidate');

  const manifestPolicy = resolvePwaHttpCachePolicy('/manifest.webmanifest');
  assert.equal(manifestPolicy.cacheControl, 'no-cache, must-revalidate');
  assert.equal(
    manifestPolicy.contentType,
    'application/manifest+json; charset=utf-8'
  );

  const htmlPolicy = resolvePwaHttpCachePolicy('/index.html');
  assert.equal(htmlPolicy.cacheControl, 'no-cache, must-revalidate');

  const hashedAssetPolicy = resolvePwaHttpCachePolicy('/assets/index-D4x9Kp2Q.js');
  assert.equal(hashedAssetPolicy.cacheControl, 'public, max-age=31536000, immutable');
});

test('Express API server emits private no-store and Vary: Authorization headers on /api routes', async () => {
  const { app, combatHub } = createMythosForgeApp();
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 0;

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/sourcebooks/pdfs`);
    assert.equal(res.status, 200);
    assert.equal(
      res.headers.get('cache-control'),
      'private, no-store, no-cache, must-revalidate'
    );
    assert.ok(
      (res.headers.get('vary') || '').toLowerCase().includes('authorization'),
      'Expected Vary header to include Authorization'
    );
  } finally {
    combatHub.close();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('Required PWA PNG icons and iOS apple-touch-icon exist with valid PNG headers and exact dimensions', () => {
  const publicDir = path.resolve(process.cwd(), 'public');
  const expectedPngs: Array<{ file: string; width: number; height: number }> = [
    { file: 'apple-touch-icon.png', width: 180, height: 180 },
    { file: 'pwa-192x192.png', width: 192, height: 192 },
    { file: 'pwa-512x512.png', width: 512, height: 512 },
    { file: 'pwa-maskable-512x512.png', width: 512, height: 512 },
  ];

  for (const item of expectedPngs) {
    const fullPath = path.join(publicDir, item.file);
    assert.ok(fs.existsSync(fullPath), `Missing PWA icon: ${item.file}`);
    const buf = fs.readFileSync(fullPath);
    // Validate PNG magic signature (89 50 4E 47 0D 0A 1A 0A)
    assert.equal(buf[0], 0x89);
    assert.equal(buf[1], 0x50);
    assert.equal(buf[2], 0x4e);
    assert.equal(buf[3], 0x47);
    assert.equal(buf.readUInt32BE(16), item.width, `${item.file} width mismatch`);
    assert.equal(buf.readUInt32BE(20), item.height, `${item.file} height mismatch`);
  }

  assert.ok(fs.existsSync(path.join(publicDir, 'icon.svg')));
  assert.ok(fs.existsSync(path.join(publicDir, 'favicon.ico')));
});
