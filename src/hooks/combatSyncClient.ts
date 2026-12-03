import { resolveApiUrl } from '../utils/platformRuntime';

export interface QueuedCombatEvent {
  eventId: string;
  type: string;
  payload: Record<string, unknown>;
  queuedAt: number;
}

const MAX_PENDING_EVENTS = 100;

/**
 * Generates a collision-resistant client event ID used for server-side
 * idempotency and duplicate-event prevention across retries and reconnects.
 */
export function createClientEventId(prefix = 'evt'): string {
  const randomPart =
    typeof globalThis !== 'undefined' &&
    globalThis.crypto &&
    typeof globalThis.crypto.randomUUID === 'function'
      ? globalThis.crypto.randomUUID().replace(/-/g, '').slice(0, 16)
      : `${Math.random().toString(36).slice(2, 10)}${Math.random()
          .toString(36)
          .slice(2, 10)}`;
  return `${prefix}-${Date.now().toString(36)}-${randomPart}`.slice(0, 120);
}

/**
 * Resolves a server-returned WebSocket path (e.g. `/ws/combat?room=...&ticket=...`)
 * into a full `ws://` or `wss://` URL compatible with browser, preview, and
 * Capacitor native shells (`VITE_API_BASE_URL`).
 */
export function resolveCombatWsUrl(
  wsPath: string,
  options?: {
    lastSeq?: number;
    envBaseUrl?: string;
    windowLocation?: { protocol: string; host: string };
  }
): string {
  const httpResolved = resolveApiUrl(wsPath, options?.envBaseUrl);
  let url: URL;

  if (/^wss?:\/\//i.test(httpResolved)) {
    url = new URL(httpResolved);
  } else if (/^https?:\/\//i.test(httpResolved)) {
    url = new URL(httpResolved);
    url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
  } else {
    const loc =
      options?.windowLocation ??
      (typeof window !== 'undefined'
        ? { protocol: window.location.protocol, host: window.location.host }
        : { protocol: 'http:', host: 'localhost:3000' });
    const wsProto = loc.protocol === 'https:' ? 'wss:' : 'ws:';
    url = new URL(httpResolved, `${wsProto}//${loc.host}`);
  }

  if (
    typeof options?.lastSeq === 'number' &&
    Number.isFinite(options.lastSeq) &&
    options.lastSeq > 0
  ) {
    url.searchParams.set('lastSeq', String(Math.floor(options.lastSeq)));
  }

  return url.toString();
}

/**
 * Exponential reconnect backoff with bounded jitter to prevent reconnect storms.
 */
export function computeReconnectDelayMs(
  attempt: number,
  options?: {
    baseMs?: number;
    maxMs?: number;
    jitterRatio?: number;
    randomFn?: () => number;
  }
): number {
  const baseMs = options?.baseMs ?? 500;
  const maxMs = options?.maxMs ?? 10_000;
  const jitterRatio = options?.jitterRatio ?? 0.2;
  const rng = options?.randomFn ?? Math.random;

  const safeAttempt = Math.max(0, Math.floor(attempt));
  const rawDelay = Math.min(maxMs, baseMs * Math.pow(2, safeAttempt));
  const jitterSpan = rawDelay * jitterRatio;
  const offset = (rng() * 2 - 1) * jitterSpan;
  return Math.max(100, Math.round(rawDelay + offset));
}

/**
 * Monotonic version guard preventing stale out-of-order updates or offline
 * cache echoes from regressing newer authoritative WebSocket state.
 */
export function shouldAcceptIncomingVersion(
  currentVersion: number,
  incomingVersion: number | undefined
): boolean {
  if (typeof incomingVersion !== 'number' || !Number.isFinite(incomingVersion)) {
    return true;
  }
  return incomingVersion >= currentVersion;
}

/**
 * Bounded FIFO queue of in-flight / offline combat events preserving each
 * event's original `eventId` across retries so server idempotency guarantees
 * zero duplicate mutations after network drops.
 */
export class PendingCombatEventQueue {
  private readonly items: QueuedCombatEvent[] = [];
  private readonly maxItems: number;

  constructor(maxItems = MAX_PENDING_EVENTS) {
    this.maxItems = Math.max(1, maxItems);
  }

  enqueue(
    type: string,
    payload: Record<string, unknown>,
    eventId = createClientEventId()
  ): QueuedCombatEvent {
    const existing = this.items.find((item) => item.eventId === eventId);
    if (existing) return existing;

    const entry: QueuedCombatEvent = {
      eventId,
      type,
      payload,
      queuedAt: Date.now(),
    };
    this.items.push(entry);
    if (this.items.length > this.maxItems) {
      this.items.splice(0, this.items.length - this.maxItems);
    }
    return entry;
  }

  acknowledge(eventId: string): boolean {
    const idx = this.items.findIndex((item) => item.eventId === eventId);
    if (idx === -1) return false;
    this.items.splice(idx, 1);
    return true;
  }

  peekAll(): QueuedCombatEvent[] {
    return [...this.items];
  }

  size(): number {
    return this.items.length;
  }

  clear(): void {
    this.items.length = 0;
  }
}
