import { Capacitor } from '@capacitor/core';

export type RuntimePlatform = 'web' | 'android' | 'ios';

/**
 * Returns true when MythosForge is running inside a packaged Capacitor
 * Android or iOS native shell rather than a standard web browser.
 */
export function isNativeCapacitorApp(): boolean {
  try {
    return typeof Capacitor !== 'undefined' && Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export function getRuntimePlatform(): RuntimePlatform {
  try {
    const platform = Capacitor.getPlatform();
    if (platform === 'android' || platform === 'ios') {
      return platform;
    }
  } catch {
    // Default to web outside Capacitor runtime
  }
  return 'web';
}

export function isStandaloneDisplayMode(): boolean {
  if (typeof window === 'undefined') return false;
  if (isNativeCapacitorApp()) return true;
  const mediaStandalone =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches;
  const iosStandalone =
    (window.navigator as unknown as { standalone?: boolean }).standalone === true;
  return mediaStandalone || iosStandalone;
}

export function isIOSUserAgent(userAgent?: string): boolean {
  const ua = (
    userAgent ??
    (typeof window !== 'undefined' ? window.navigator.userAgent : '')
  ).toLowerCase();
  return /iphone|ipad|ipod/.test(ua);
}

/**
 * Resolves relative `/api/...` paths cleanly across web and packaged Capacitor
 * shells (which can point to a hosted backend via `VITE_API_BASE_URL`).
 */
export function resolveApiUrl(
  path: string,
  envBaseUrl?: string
): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const metaEnv =
    typeof import.meta !== 'undefined'
      ? (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      : undefined;
  const rawBase = envBaseUrl ?? metaEnv?.VITE_API_BASE_URL ?? '';
  const trimmedBase = rawBase.trim().replace(/\/+$/, '');
  if (!trimmedBase) return normalizedPath;
  return `${trimmedBase}${normalizedPath}`;
}
