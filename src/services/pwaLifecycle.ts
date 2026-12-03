/**
 * MythosForge Progressive Web App Lifecycle, Version & Cache-Safety Policy
 *
 * Centralizes:
 * - Versioned runtime cache allowlist & stale-cache cleanup
 * - Strict sensitive-endpoint exclusion rules (never cache authenticated API/auth responses)
 * - Logout cache hygiene (clears non-precache runtime caches without wiping the static app shell or user IndexedDB)
 * - Safe update polling interval & service worker registration helpers
 */

export const MYTHOSFORGE_PWA_VERSION = '2026.5.0';
export const MYTHOSFORGE_SW_UPDATE_CHECK_INTERVAL_MS = 60 * 60 * 1000; // 60 minutes

/**
 * Active versioned Workbox runtime cache names allowed to persist on device.
 * Any older MythosForge runtime cache (e.g. v1 caches) is safely purged on activation/cleanup.
 */
export const ACTIVE_RUNTIME_CACHE_NAMES = [
  'mythosforge-fonts-css-v2',
  'mythosforge-fonts-files-v2',
  'mythosforge-static-art-v2',
] as const;

export const LEGACY_RUNTIME_CACHE_PREFIXES = [
  'mythosforge-google-fonts-',
  'mythosforge-static-art-cache',
  'mythosforge-sourcebooks-',
  'mythosforge-api-',
] as const;

const SENSITIVE_URL_PATTERNS: RegExp[] = [
  /\/api\//i,
  /\/ws(\/|$)/i,
  /\/__\/(auth|firebase)\//i,
  /^https:\/\/(identitytoolkit|securetoken|firestore|firebasestorage|firebaseinstallations|oauth2)\.googleapis\.com\//i,
];

const PUBLIC_CACHEABLE_ASSET_PATTERNS: RegExp[] = [
  /^https:\/\/fonts\.googleapis\.com\//i,
  /^https:\/\/fonts\.gstatic\.com\//i,
  /\/(images|assets)\/.+\.(png|jpg|jpeg|webp|svg|ico|woff|woff2)$/i,
];

export interface CacheSafetyCheckInput {
  url: string;
  method?: string;
  hasAuthorizationHeader?: boolean;
  hasPrivateCacheControl?: boolean;
}

/**
 * Pure policy gate verifying whether a given HTTP request is safe to store in a shared Service Worker cache.
 * Authenticated requests, non-GET methods, Firebase/Auth/Firestore APIs, and /api/* endpoints are NEVER cacheable.
 */
export function isRequestSafeForServiceWorkerCache(
  input: CacheSafetyCheckInput
): boolean {
  const method = (input.method || 'GET').toUpperCase();
  if (method !== 'GET') return false;
  if (input.hasAuthorizationHeader) return false;
  if (input.hasPrivateCacheControl) return false;

  const trimmedUrl = (input.url || '').trim();
  if (!trimmedUrl) return false;

  for (const pattern of SENSITIVE_URL_PATTERNS) {
    if (pattern.test(trimmedUrl)) {
      return false;
    }
  }

  return PUBLIC_CACHEABLE_ASSET_PATTERNS.some((pattern) =>
    pattern.test(trimmedUrl)
  );
}

function isStaticPrecacheBucket(cacheName: string): boolean {
  return (
    cacheName.startsWith('workbox-precache-') ||
    cacheName.startsWith('mythosforge-shell-precache-')
  );
}

/**
 * Classifies CacheStorage bucket names into:
 * - 'keep': active Workbox precache or current versioned static runtime cache
 * - 'purge-stale': outdated versioned caches that should be cleaned up automatically
 * - 'purge-sensitive': any unexpected API/auth cache that should never exist
 */
export function classifyCacheBucket(
  cacheName: string
): 'keep' | 'purge-stale' | 'purge-sensitive' {
  const lower = cacheName.toLowerCase();
  if (
    lower.includes('api') ||
    lower.includes('auth') ||
    lower.includes('sourcebook') ||
    lower.includes('token') ||
    lower.includes('firestore')
  ) {
    return 'purge-sensitive';
  }
  if (isStaticPrecacheBucket(cacheName)) {
    return 'keep';
  }
  if (
    (ACTIVE_RUNTIME_CACHE_NAMES as readonly string[]).includes(cacheName)
  ) {
    return 'keep';
  }
  if (
    LEGACY_RUNTIME_CACHE_PREFIXES.some((prefix) =>
      cacheName.startsWith(prefix)
    )
  ) {
    return 'purge-stale';
  }
  return 'keep';
}

export interface CacheStorageLike {
  keys(): Promise<string[]>;
  delete(cacheName: string): Promise<boolean>;
}

/**
 * Removes outdated runtime caches and any disallowed API/auth caches without
 * touching the active Workbox precache or IndexedDB offline vault.
 */
export async function cleanupOutdatedAndSensitiveCaches(
  cacheStorage?: CacheStorageLike | null
): Promise<{ deleted: string[]; kept: string[] }> {
  const storage =
    cacheStorage ??
    (typeof window !== 'undefined' && 'caches' in window ? window.caches : null);
  if (!storage) {
    return { deleted: [], kept: [] };
  }

  const names = await storage.keys();
  const deleted: string[] = [];
  const kept: string[] = [];

  for (const name of names) {
    const decision = classifyCacheBucket(name);
    if (decision === 'keep') {
      kept.push(name);
    } else {
      const removed = await storage.delete(name);
      if (removed) deleted.push(name);
    }
  }

  return { deleted, kept };
}

/**
 * Runs on user sign-out to guarantee no account-linked or dynamic runtime cache entries
 * remain on shared devices while keeping static precached app-shell bundles intact.
 */
export async function purgeSensitiveCachesOnLogout(
  cacheStorage?: CacheStorageLike | null
): Promise<string[]> {
  const storage =
    cacheStorage ??
    (typeof window !== 'undefined' && 'caches' in window ? window.caches : null);
  if (!storage) return [];

  const names = await storage.keys();
  const purged: string[] = [];

  for (const name of names) {
    // Preserve static Workbox app-shell precache and public font caches; purge anything dynamic/sensitive/legacy
    const isSafeStaticCache =
      isStaticPrecacheBucket(name) ||
      name === 'mythosforge-fonts-css-v2' ||
      name === 'mythosforge-fonts-files-v2';
    if (!isSafeStaticCache) {
      const ok = await storage.delete(name);
      if (ok) purged.push(name);
    }
  }

  return purged;
}

export interface HttpCacheHeaderPolicy {
  cacheControl: string;
  contentType?: string;
  vary?: string;
}

/**
 * Server-side HTTP Cache-Control policy for PWA production delivery.
 * Ensures:
 * - /api/* is NEVER cached by browsers, proxies, or Service Workers
 * - sw.js, workbox-*.js, manifest.webmanifest, and index.html always revalidate cleanly for safe updates
 * - Fingerprinted /assets/* bundles cache immutably for fast standalone launches
 */
export function resolvePwaHttpCachePolicy(
  requestPath: string
): HttpCacheHeaderPolicy {
  const normalized = (requestPath || '/').split('?')[0];

  if (normalized.startsWith('/api/')) {
    return {
      cacheControl: 'private, no-store, no-cache, must-revalidate',
      vary: 'Authorization',
    };
  }

  if (
    normalized === '/sw.js' ||
    normalized === '/registerSW.js' ||
    /^\/workbox-[^/]+\.js$/i.test(normalized)
  ) {
    return {
      cacheControl: 'no-cache, no-store, must-revalidate',
    };
  }

  if (normalized === '/manifest.webmanifest') {
    return {
      cacheControl: 'no-cache, must-revalidate',
      contentType: 'application/manifest+json; charset=utf-8',
    };
  }

  if (normalized === '/' || normalized === '/index.html') {
    return {
      cacheControl: 'no-cache, must-revalidate',
    };
  }

  if (
    normalized.startsWith('/assets/') &&
    /\-[a-zA-Z0-9_-]{6,}\.(js|css|woff2?|png|jpg|webp|svg)$/i.test(normalized)
  ) {
    return {
      cacheControl: 'public, max-age=31536000, immutable',
    };
  }

  return {
    cacheControl: 'public, max-age=3600',
  };
}
