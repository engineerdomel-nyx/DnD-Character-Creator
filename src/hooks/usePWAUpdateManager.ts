import { useCallback, useEffect, useRef, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';
import {
  cleanupOutdatedAndSensitiveCaches,
  MYTHOSFORGE_PWA_VERSION,
  MYTHOSFORGE_SW_UPDATE_CHECK_INTERVAL_MS,
} from '../services/pwaLifecycle';
import { isNativeCapacitorApp } from '../utils/platformRuntime';

export interface PWAUpdateManagerState {
  appVersion: string;
  swRegistered: boolean;
  offlineReady: boolean;
  needRefresh: boolean;
  checkingForUpdate: boolean;
  lastCheckedAt: string | null;
  updateStatusNote: string;
  checkForUpdates: () => Promise<boolean>;
  applyUpdate: () => Promise<void>;
  dismissUpdate: () => void;
}

const VISIBILITY_RECHECK_MIN_MS = 10 * 60 * 1000;

/**
 * Manages safe, user-confirmed PWA Service Worker registration, versioned cache cleanup,
 * periodic update polling, and manual update checks without disrupting active gameplay.
 */
export function usePWAUpdateManager(): PWAUpdateManagerState {
  const [swRegistered, setSwRegistered] = useState(false);
  const [offlineReady, setOfflineReady] = useState(false);
  const [needRefresh, setNeedRefresh] = useState(false);
  const [checkingForUpdate, setCheckingForUpdate] = useState(false);
  const [lastCheckedAt, setLastCheckedAt] = useState<string | null>(null);
  const [updateStatusNote, setUpdateStatusNote] = useState('');

  const updateSwFnRef = useRef<((reloadPage?: boolean) => Promise<void>) | null>(
    null
  );
  const registrationRef = useRef<ServiceWorkerRegistration | null>(null);
  const lastCheckEpochRef = useRef<number>(0);

  const runUpdateCheck = useCallback(async (manual: boolean): Promise<boolean> => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      if (manual) {
        setUpdateStatusNote(
          'Offline — reconnect to check for newer MythosForge builds.'
        );
      }
      return false;
    }

    const reg = registrationRef.current;
    if (!reg) {
      if (manual) {
        setUpdateStatusNote(
          'Service worker is initializing or unavailable in this browser context.'
        );
      }
      return false;
    }

    setCheckingForUpdate(true);
    try {
      await reg.update();
      lastCheckEpochRef.current = Date.now();
      setLastCheckedAt(new Date().toISOString());
      const hasWaiting = Boolean(reg.waiting);
      if (hasWaiting) {
        setNeedRefresh(true);
        setUpdateStatusNote('A newer MythosForge version is ready to activate.');
      } else if (manual) {
        setUpdateStatusNote(
          `MythosForge v${MYTHOSFORGE_PWA_VERSION} is up to date.`
        );
      }
      return hasWaiting;
    } catch {
      if (manual) {
        setUpdateStatusNote(
          'Could not check for updates right now. Try again shortly.'
        );
      }
      return false;
    } finally {
      setCheckingForUpdate(false);
    }
  }, []);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      isNativeCapacitorApp() ||
      !('serviceWorker' in navigator)
    ) {
      return;
    }

    // Safely prune legacy v1 runtime caches or disallowed API caches without touching active precache
    void cleanupOutdatedAndSensitiveCaches().catch(() => {});

    const updateSW = registerSW({
      immediate: true,
      onNeedRefresh() {
        setNeedRefresh(true);
        setUpdateStatusNote('A newer MythosForge version is ready to activate.');
      },
      onOfflineReady() {
        setOfflineReady(true);
      },
      onRegisteredSW(_swUrl, registration) {
        setSwRegistered(true);
        if (registration) {
          registrationRef.current = registration;
          if (registration.waiting) {
            setNeedRefresh(true);
          }
        }
      },
      onRegisterError(error) {
        console.warn('MythosForge service worker registration warning:', error);
      },
    });

    updateSwFnRef.current = updateSW;

    const intervalId = window.setInterval(() => {
      void runUpdateCheck(false);
    }, MYTHOSFORGE_SW_UPDATE_CHECK_INTERVAL_MS);

    const handleVisibilityChange = () => {
      if (document.visibilityState !== 'visible') return;
      if (Date.now() - lastCheckEpochRef.current < VISIBILITY_RECHECK_MIN_MS) {
        return;
      }
      void runUpdateCheck(false);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [runUpdateCheck]);

  const checkForUpdates = useCallback(
    () => runUpdateCheck(true),
    [runUpdateCheck]
  );

  const applyUpdate = useCallback(async () => {
    setNeedRefresh(false);
    setUpdateStatusNote('Activating updated MythosForge version…');
    if (updateSwFnRef.current) {
      await updateSwFnRef.current(true);
    } else if (typeof window !== 'undefined') {
      window.location.reload();
    }
  }, []);

  const dismissUpdate = useCallback(() => {
    setNeedRefresh(false);
  }, []);

  return {
    appVersion: MYTHOSFORGE_PWA_VERSION,
    swRegistered,
    offlineReady,
    needRefresh,
    checkingForUpdate,
    lastCheckedAt,
    updateStatusNote,
    checkForUpdates,
    applyUpdate,
    dismissUpdate,
  };
}
