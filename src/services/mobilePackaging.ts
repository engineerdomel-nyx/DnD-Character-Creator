import type { DmSectionTab, WorkspaceTab } from '../engine/shareLinkParams';

/**
 * MythosForge Native Mobile Packaging (Capacitor Android & iOS) Policy & Deep-Link Parser
 *
 * Centralizes:
 * - Application identity & URL scheme constants shared by Web, Android, and iOS
 * - Safe deep-link parsing & sanitization (mythosforge://, app.mythosforge.ttrpg://, https://)
 * - Backend/WebSocket URL validation for packaged native builds
 * - Verified native plugin & OS permission audit (zero unnecessary plugins/permissions)
 */

export const MYTHOSFORGE_MOBILE_APP_ID = 'app.mythosforge.ttrpg';
export const MYTHOSFORGE_MOBILE_APP_NAME = 'MythosForge';
export const MYTHOSFORGE_MOBILE_VERSION = '1.0.0';
export const MYTHOSFORGE_DEEP_LINK_SCHEMES = [
  'mythosforge',
  'app.mythosforge.ttrpg',
] as const;

export interface ParsedMobileDeepLink {
  valid: boolean;
  reason?: string;
  scheme?: string;
  tab?: WorkspaceTab;
  dmSection?: DmSectionTab;
  joinCode?: string;
  roomId?: string;
  /**
   * Deep links NEVER grant GM privileges; any client-supplied role=GM is stripped.
   */
  forcedRole: 'Player';
}

const SAFE_JOIN_CODE_RE = /^[A-Za-z0-9_-]{3,48}$/;
const SAFE_ROOM_ID_RE = /^[A-Za-z0-9_-]{2,80}$/;

const TAB_MAP: Record<string, { tab: WorkspaceTab; dmSection?: DmSectionTab }> = {
  sheet: { tab: 'sheet' },
  character: { tab: 'sheet' },
  characters: { tab: 'sheet' },
  dm: { tab: 'dm', dmSection: 'combat' },
  combat: { tab: 'dm', dmSection: 'combat' },
  'map-editor': { tab: 'dm', dmSection: 'map-editor' },
  maps: { tab: 'dm', dmSection: 'map-editor' },
  campaigns: { tab: 'dm', dmSection: 'campaigns' },
  homebrew: { tab: 'dm', dmSection: 'homebrew' },
  rules: { tab: 'rules' },
  compendium: { tab: 'rules' },
  options: { tab: 'options' },
  settings: { tab: 'options' },
};

/**
 * Safely parses incoming custom-scheme or Universal/App Link URLs for MythosForge.
 *
 * Supported formats:
 * - `mythosforge://join/VAELOR-5524`
 * - `mythosforge://join?code=VAELOR-5524`
 * - `mythosforge://tab/rules`
 * - `mythosforge://room/camp-123`
 * - `app.mythosforge.ttrpg://join/VAELOR-5524`
 * - `https://mythosforge.app/?join=VAELOR-5524`
 * - `https://ais-pre-...run.app/?tab=rules`
 *
 * Security guarantees:
 * - Rejects `javascript:`, `data:`, `file:`, `http:` (unless localhost dev), or unknown schemes.
 * - Rejects malformed/oversized codes and strips any `role=GM` escalation attempt.
 */
export function parseMythosForgeDeepLink(rawUrl: string): ParsedMobileDeepLink {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed || trimmed.length > 512) {
    return { valid: false, reason: 'Empty or oversized deep link URL.', forcedRole: 'Player' };
  }

  // Reject raw path-traversal or control-character obfuscation before URL normalization collapses `..`
  if (/(^|[/?#\\])\.\.([/?#\\]|$)|%2e%2e|[\u0000-\u001f]/i.test(trimmed)) {
    return {
      valid: false,
      reason: 'Deep link contains disallowed path traversal or control characters.',
      forcedRole: 'Player',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, reason: 'Malformed deep link URL.', forcedRole: 'Player' };
  }

  const scheme = parsed.protocol.replace(/:$/, '').toLowerCase();
  const isCustomScheme = (MYTHOSFORGE_DEEP_LINK_SCHEMES as readonly string[]).includes(
    scheme
  );
  const isHttps = scheme === 'https';
  const isLocalHttp =
    scheme === 'http' &&
    (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1');

  if (!isCustomScheme && !isHttps && !isLocalHttp) {
    return {
      valid: false,
      reason: `Unsupported deep link scheme "${scheme}".`,
      forcedRole: 'Player',
    };
  }

  const params = parsed.searchParams;
  const hostSegment = isCustomScheme ? parsed.hostname.toLowerCase() : '';
  const pathSegments = parsed.pathname
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);

  // Extract join code from query (?join= / ?code= / ?campaign=) or path (/join/CODE)
  const rawJoinQuery =
    params.get('join') || params.get('code') || params.get('campaign') || '';
  let rawJoin = rawJoinQuery.trim();
  if (!rawJoin && hostSegment === 'join' && pathSegments[0]) {
    rawJoin = pathSegments[0];
  } else if (
    !rawJoin &&
    pathSegments[0]?.toLowerCase() === 'join' &&
    pathSegments[1]
  ) {
    rawJoin = pathSegments[1];
  }

  if (rawJoin) {
    if (!SAFE_JOIN_CODE_RE.test(rawJoin)) {
      return {
        valid: false,
        reason: 'Invalid campaign invite code in deep link.',
        forcedRole: 'Player',
      };
    }
    return {
      valid: true,
      scheme,
      tab: 'options',
      joinCode: rawJoin,
      forcedRole: 'Player',
    };
  }

  // Extract room deep link (?room=ID or mythosforge://room/ID)
  const rawRoom =
    (params.get('room') || '').trim() ||
    (hostSegment === 'room' ? pathSegments[0] || '' : '') ||
    (pathSegments[0]?.toLowerCase() === 'room' ? pathSegments[1] || '' : '');

  if (rawRoom) {
    if (!SAFE_ROOM_ID_RE.test(rawRoom)) {
      return {
        valid: false,
        reason: 'Invalid combat room identifier in deep link.',
        forcedRole: 'Player',
      };
    }
    return {
      valid: true,
      scheme,
      tab: 'dm',
      dmSection: 'combat',
      roomId: rawRoom,
      forcedRole: 'Player',
    };
  }

  // Extract tab navigation (?tab=rules or mythosforge://tab/rules or mythosforge://rules)
  const rawTab =
    (params.get('tab') || '').trim().toLowerCase() ||
    (hostSegment === 'tab' ? (pathSegments[0] || '').toLowerCase() : '') ||
    (TAB_MAP[hostSegment] ? hostSegment : '') ||
    (pathSegments[0] && TAB_MAP[pathSegments[0].toLowerCase()]
      ? pathSegments[0].toLowerCase()
      : '');

  if (rawTab && TAB_MAP[rawTab]) {
    const mapped = TAB_MAP[rawTab];
    return {
      valid: true,
      scheme,
      tab: mapped.tab,
      dmSection: mapped.dmSection,
      forcedRole: 'Player',
    };
  }

  return {
    valid: false,
    reason: 'Deep link did not specify a recognized MythosForge route.',
    forcedRole: 'Player',
  };
}

export interface MobileBackendValidationResult {
  valid: boolean;
  apiBaseUrl: string | null;
  wsOrigin: string | null;
  warning?: string;
}

/**
 * Validates backend connectivity configuration for native Capacitor Android/iOS shells.
 * Packaged mobile apps run from `https://localhost` or `capacitor://localhost` and require
 * an HTTPS `VITE_API_BASE_URL` pointing to the hosted MythosForge Express + WebSocket backend.
 */
export function validateMobileBackendConfig(
  rawApiBaseUrl: string | undefined,
  isNative: boolean
): MobileBackendValidationResult {
  const trimmed = (rawApiBaseUrl || '').trim().replace(/\/+$/, '');
  if (!trimmed) {
    if (isNative) {
      return {
        valid: false,
        apiBaseUrl: null,
        wsOrigin: null,
        warning:
          'VITE_API_BASE_URL is not configured for this native build. Set an HTTPS MythosForge backend URL before running npm run cap:sync.',
      };
    }
    return {
      valid: true,
      apiBaseUrl: null,
      wsOrigin: null,
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      valid: false,
      apiBaseUrl: null,
      wsOrigin: null,
      warning: 'VITE_API_BASE_URL is not a valid URL.',
    };
  }

  const isLocal =
    parsed.hostname === 'localhost' ||
    parsed.hostname === '127.0.0.1' ||
    parsed.hostname === '10.0.2.2';

  if (parsed.protocol !== 'https:' && !isLocal) {
    return {
      valid: false,
      apiBaseUrl: null,
      wsOrigin: null,
      warning:
        'Production native mobile builds must use an https:// VITE_API_BASE_URL (cleartext HTTP is blocked by Android Network Security Config and iOS ATS).',
    };
  }

  const wsProtocol = parsed.protocol === 'https:' ? 'wss:' : 'ws:';
  return {
    valid: true,
    apiBaseUrl: parsed.origin,
    wsOrigin: `${wsProtocol}//${parsed.host}`,
  };
}

export interface NativePluginAuditItem {
  capability: 'Camera' | 'File Picker & PDF Uploads' | 'Local Storage' | 'Push Notifications' | 'Deep Links & Auth';
  pluginAdded: boolean;
  nativePermissionAdded: boolean;
  decision: string;
}

/**
 * Verified Phase 5B native capability & plugin audit.
 * Prevents adding unnecessary Capacitor plugins or invasive Android/iOS permissions.
 */
export const MOBILE_PLUGIN_REQUIREMENTS_AUDIT: readonly NativePluginAuditItem[] = [
  {
    capability: 'Camera',
    pluginAdded: false,
    nativePermissionAdded: false,
    decision:
      'Not needed. Character portraits and tactical map art are imported via standard OS photo/document picker (<input type="file">), requiring zero CAMERA permissions on Android or iOS.',
  },
  {
    capability: 'File Picker & PDF Uploads',
    pluginAdded: false,
    nativePermissionAdded: false,
    decision:
      'Handled safely by WebView native file chooser (Android Photo Picker / SAF and iOS UIDocumentPickerView) with server-side PDF magic-byte validation and per-UID isolation.',
  },
  {
    capability: 'Local Storage',
    pluginAdded: false,
    nativePermissionAdded: false,
    decision:
      'Uses IndexedDB (mythosforge-offline-v1 vault + Firebase Auth indexedDBLocalPersistence + Firestore persistentLocalCache) with Android allowBackup=false to prevent cloud backup token leakage.',
  },
  {
    capability: 'Push Notifications',
    pluginAdded: false,
    nativePermissionAdded: false,
    decision:
      'Deferred intentionally. Requires user-owned Firebase Cloud Messaging (google-services.json) and Apple APNs key/certificates; no POST_NOTIFICATIONS permission or push plugin added prematurely.',
  },
  {
    capability: 'Deep Links & Auth',
    pluginAdded: false,
    nativePermissionAdded: false,
    decision:
      'Custom schemes (mythosforge:// and app.mythosforge.ttrpg://) configured in AndroidManifest.xml and Info.plist, paired with strict client deep-link validation and Firebase Auth redirect fallback for mobile WebViews.',
  },
];
