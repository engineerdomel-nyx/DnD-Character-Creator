import type http from 'node:http';
import type net from 'node:net';
import type express from 'express';

const DEV_ALLOWED_ORIGINS = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
];

const NATIVE_CAPACITOR_ORIGINS = [
  'http://localhost',
  'https://localhost',
  'capacitor://localhost',
];

export function buildAllowedOriginSet(
  extraOrigins?: string[],
  options?: { isProduction?: boolean }
): Set<string> {
  const isProd = options?.isProduction ?? process.env.NODE_ENV === 'production';
  const allowed = new Set<string>(NATIVE_CAPACITOR_ORIGINS);
  if (!isProd) {
    for (const origin of DEV_ALLOWED_ORIGINS) {
      allowed.add(origin);
    }
  }

  const appUrlRaw = (process.env.APP_URL || '').trim();
  if (appUrlRaw && appUrlRaw !== 'MY_APP_URL') {
    try {
      const parsed = new URL(appUrlRaw);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        allowed.add(parsed.origin);
      }
    } catch {
      // Ignore malformed APP_URL values
    }
  }

  const envRaw = process.env.ALLOWED_ORIGINS || '';
  for (const item of envRaw.split(',')) {
    const trimmed = item.trim();
    if (trimmed) allowed.add(trimmed);
  }
  if (extraOrigins) {
    for (const item of extraOrigins) {
      const trimmed = item.trim();
      if (trimmed) allowed.add(trimmed);
    }
  }
  return allowed;
}

export function buildContentSecurityPolicy(isProduction = process.env.NODE_ENV === 'production'): string {
  const scriptSrc = isProduction
    ? "script-src 'self' 'unsafe-inline' https://apis.google.com https://www.gstatic.com"
    : "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://apis.google.com https://www.gstatic.com";

  return [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    scriptSrc,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "img-src 'self' data: blob: https:",
    "worker-src 'self' blob:",
    "connect-src 'self' ws: wss: https://*.googleapis.com https://*.firebaseio.com https://*.firebaseapp.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://firestore.googleapis.com https://firebasestorage.googleapis.com",
    "frame-src 'self' https://*.firebaseapp.com https://accounts.google.com",
  ].join('; ');
}

/**
 * Applies hardened HTTP security headers compatible with AI Studio iframe
 * embedding (intentionally omits X-Frame-Options: DENY and frame-ancestors 'none').
 */
export function applySecurityHeaders(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-site');
  res.setHeader('Content-Security-Policy', buildContentSecurityPolicy());

  const forwardedProto = (req.header('x-forwarded-proto') || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  if (req.secure || forwardedProto === 'https') {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }

  next();
}

/**
 * Enforces an explicit CORS allowlist. Same-origin requests (no Origin header or
 * matching Host) are always allowed. Disallowed cross-origin requests attempting
 * authenticated API calls are explicitly rejected with 403.
 */
export function createCorsMiddleware(
  extraOrigins?: string[],
  options?: { isProduction?: boolean }
) {
  const allowedOrigins = buildAllowedOriginSet(extraOrigins, options);

  return (
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ): void => {
    const origin = req.header('origin');
    if (!origin) {
      next();
      return;
    }

    const host = req.header('host');
    let isSameOrigin = false;
    if (host) {
      try {
        const parsedOrigin = new URL(origin);
        isSameOrigin = parsedOrigin.host === host;
      } catch {
        isSameOrigin = false;
      }
    }

    const isAllowed = isSameOrigin || allowedOrigins.has(origin);
    if (isAllowed) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader(
        'Access-Control-Allow-Methods',
        'GET, POST, PUT, PATCH, DELETE, OPTIONS'
      );
      res.setHeader(
        'Access-Control-Allow-Headers',
        'Authorization, Content-Type, X-File-Name'
      );
      if (req.method === 'OPTIONS') {
        res.status(204).end();
        return;
      }
      next();
      return;
    }

    if (req.path.startsWith('/api/')) {
      res.status(403).json({
        error: 'Cross-origin request denied by server CORS policy.',
      });
      return;
    }

    next();
  };
}

export interface RateLimiterOptions {
  windowMs: number;
  maxRequests: number;
  keyPrefix: string;
}

/**
 * Lightweight bounded in-memory rate limiter keyed by authenticated UID (when
 * available) or client IP, preventing upload/endpoint abuse without external deps.
 */
export function createRateLimiter(options: RateLimiterOptions) {
  const buckets = new Map<string, { count: number; resetAt: number }>();

  return (
    req: express.Request & { authUser?: { uid?: string } },
    res: express.Response,
    next: express.NextFunction
  ): void => {
    const now = Date.now();
    if (buckets.size > 5000) {
      for (const [k, v] of buckets.entries()) {
        if (v.resetAt <= now) buckets.delete(k);
      }
    }

    const identity = req.authUser?.uid || req.ip || req.socket.remoteAddress || 'unknown';
    const key = `${options.keyPrefix}:${identity}`;
    const existing = buckets.get(key);

    if (!existing || existing.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + options.windowMs });
      next();
      return;
    }

    if (existing.count >= options.maxRequests) {
      const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({
        error: 'Too many requests. Please wait a moment and try again.',
      });
      return;
    }

    existing.count += 1;
    next();
  };
}

export function sanitizeQueryParam(raw: unknown, maxLen = 120): string {
  if (typeof raw !== 'string') return '';
  return raw.trim().slice(0, maxLen);
}

/**
 * Guards raw HTTP -> WebSocket upgrade requests on the Express HTTP server.
 * - Authenticated `/ws/combat` upgrades (with no spoofed role/uid query params)
 *   are delegated to `options.handleAuthorizedUpgrade` when provided.
 * - Legacy unauthenticated `/ws` and `/api/ws` endpoints (including `?role=GM`
 *   attempts) are explicitly rejected with HTTP 401/403 and socket termination.
 * - Preserves Vite dev HMR upgrades when running in development mode.
 */
export function attachWebSocketUpgradeGuard(
  server: http.Server,
  options: {
    isProduction: boolean;
    handleAuthorizedUpgrade?: (
      req: http.IncomingMessage,
      socket: net.Socket,
      head: Buffer
    ) => boolean;
  }
): void {
  server.on('upgrade', (req: http.IncomingMessage, socket: net.Socket, head: Buffer) => {
    const rawUrl = req.url || '/';
    let pathname = '/';
    let hasSpoofedRoleParam = false;
    try {
      const parsed = new URL(rawUrl, 'http://localhost');
      pathname = parsed.pathname;
      hasSpoofedRoleParam =
        parsed.searchParams.has('role') ||
        parsed.searchParams.has('ownerUid') ||
        parsed.searchParams.has('userId') ||
        parsed.searchParams.has('isAdmin');
    } catch {
      socket.write('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n');
      socket.destroy();
      return;
    }

    // Never permit spoofed role/owner/uid query params on ANY WebSocket path
    if (hasSpoofedRoleParam) {
      const statusLine =
        pathname === '/ws' || pathname.startsWith('/ws/')
          ? 'HTTP/1.1 401 Unauthorized'
          : 'HTTP/1.1 403 Forbidden';
      socket.write(
        `${statusLine}\r\nContent-Type: text/plain\r\nConnection: close\r\n\r\nWebSocket upgrade rejected: untrusted client identity/role parameters are forbidden.`
      );
      socket.destroy();
      return;
    }

    // Delegate authenticated /ws/combat upgrades to the server-authoritative CombatRealtimeHub
    if (pathname === '/ws/combat' && options.handleAuthorizedUpgrade) {
      const handled = options.handleAuthorizedUpgrade(req, socket, head);
      if (handled) return;
    }

    const isLegacyAppWs =
      pathname === '/ws' ||
      pathname.startsWith('/ws/') ||
      pathname === '/api/ws' ||
      pathname.startsWith('/api/ws/');

    // Always reject legacy unauthenticated app WebSocket paths
    if (isLegacyAppWs) {
      socket.write(
        'HTTP/1.1 401 Unauthorized\r\nContent-Type: text/plain\r\nConnection: close\r\n\r\nWebSocket upgrade rejected: authentication and room authorization required.'
      );
      socket.destroy();
      return;
    }

    // In production, no unauthenticated WebSocket server is exposed on other endpoints
    if (options.isProduction) {
      socket.write(
        'HTTP/1.1 401 Unauthorized\r\nContent-Type: text/plain\r\nConnection: close\r\n\r\nWebSocket connections are not enabled on this endpoint.'
      );
      socket.destroy();
    }
  });
}
