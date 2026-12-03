import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import {
  COMPENDIUM_ENTRIES,
  EDITION_COMPARISONS,
  OFFICIAL_RULEBOOKS,
} from './src/data/compendiumData.ts';
import { CAMPAIGN_MODULES } from './src/data/campaignModulesData.ts';
import { MONSTER_CODEX } from './src/data/monsterCodexData.ts';
import { NPC_CODEX } from './src/data/npcCodexData.ts';
import {
  getCompatibleModuleCounts,
  searchCampaignModules,
  type ModuleCompatibilityFilter,
} from './src/engine/campaignModules.ts';
import {
  getCodexBooksForSystem,
  searchMonsterCodex,
} from './src/engine/monsterCodex.ts';
import {
  getNpcBooksForSystem,
  getNpcRoles,
  searchNpcCodex,
} from './src/engine/npcCodex.ts';
import {
  buildSourcebookReferencePdf,
  MAX_PDF_UPLOAD_BYTES,
  PDF_UPLOAD_CHUNK_BYTES,
  sanitizePdfFilename,
  validatePdfUploadBuffer,
  validatePdfUploadHeaderAndSize,
} from './src/engine/sourcebookPdfGenerator.ts';
import {
  createFirestoreRoomOwnershipVerifier,
  extractBearerToken,
  getPersonalRoomIdForUser,
  isVerifiedAuthenticatedUser,
  resolveUserPdfPaths,
  verifyFirebaseBearerToken,
  type AuthenticatedUser,
} from './src/server/auth.ts';
import {
  CombatRealtimeHub,
  type CombatRealtimeHubOptions,
} from './src/server/combatRealtimeHub.ts';
import {
  authorizeSourcebookFileAction,
  PERMISSION_MATRIX,
} from './src/server/permissions.ts';
import {
  applySecurityHeaders,
  attachWebSocketUpgradeGuard,
  createCorsMiddleware,
  createRateLimiter,
  sanitizeQueryParam,
} from './src/server/securityMiddleware.ts';
import { resolvePwaHttpCachePolicy } from './src/services/pwaLifecycle.ts';
import type {
  CombatRoomState,
  CreatureType,
  GameSystem,
  NpcRoleCategory,
} from './src/types/ttrpg.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Stateless MythosForge Backend Server
 *
 * All primary persistent user data (Characters, Campaigns, Tactical Maps,
 * Combat Rooms, Homebrew, Custom Sheets, Bookmarks, and User Profiles) is
 * stored durably in Cloud Firestore with real-time onSnapshot synchronization,
 * offline IndexedDB persistence, and database-enforced firestore.rules.
 *
 * This Express server remains stateless across container restarts and horizontal
 * scaling, serving static SPA assets, read-only official compendiums, and
 * authenticated per-user sourcebook PDFs.
 */
function resolveWritablePdfCacheDir(overrideDir?: string): string {
  const candidates = [
    overrideDir,
    process.env.MYTHOSFORGE_PDF_DIR,
    path.join(os.tmpdir(), 'mythosforge-pdfs'),
  ].filter((p): p is string => Boolean(p && p.trim()));

  for (const dir of candidates) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      fs.accessSync(dir, fs.constants.W_OK);
      return dir;
    } catch {
      // Try next writable directory candidate
    }
  }
  return path.join(os.tmpdir(), 'mythosforge-pdfs');
}

interface UploadedPdfMeta {
  fileName: string;
  sizeBytes: number;
  uploadedAt: string;
  ownerUid: string;
}

export type TokenVerifier = (token: string) => Promise<AuthenticatedUser | null>;

const DEFAULT_MAX_USER_PDF_STORAGE_BYTES = 500 * 1024 * 1024; // 500 MB per user
const DEFAULT_MAX_CONCURRENT_CHUNK_UPLOADS = 2;

export interface MythosForgeAppOptions {
  verifyToken?: TokenVerifier;
  pdfsDir?: string;
  allowedOrigins?: string[];
  isProduction?: boolean;
  uploadRateLimitMax?: number;
  uploadRateLimitWindowMs?: number;
  pdfReadRateLimitMax?: number;
  maxUserPdfStorageBytes?: number;
  maxConcurrentChunkUploadsPerUser?: number;
  combatHubOptions?: CombatRealtimeHubOptions;
}

const BOOK_BY_ID = new Map(OFFICIAL_RULEBOOKS.map((b) => [b.id, b]));
const VALID_BOOK_IDS = new Set(OFFICIAL_RULEBOOKS.map((b) => b.id));
const VALID_GAME_SYSTEMS: GameSystem[] = ['5e-2014', '5e-2024', 'pf1e', 'pf2e'];

type AuthedRequest = express.Request & { authUser?: AuthenticatedUser };

function getAuthUser(req: express.Request): AuthenticatedUser | undefined {
  return (req as AuthedRequest).authUser;
}

export function createMythosForgeApp(options: MythosForgeAppOptions = {}) {
  const verifyToken: TokenVerifier = options.verifyToken ?? verifyFirebaseBearerToken;
  const pdfsDir = path.resolve(resolveWritablePdfCacheDir(options.pdfsDir));
  const envQuotaRaw = Number(process.env.MYTHOSFORGE_MAX_USER_PDF_BYTES);
  const maxUserPdfStorageBytes =
    options.maxUserPdfStorageBytes ??
    (Number.isFinite(envQuotaRaw) && envQuotaRaw >= 1024
      ? Math.floor(envQuotaRaw)
      : DEFAULT_MAX_USER_PDF_STORAGE_BYTES);
  const maxConcurrentChunkUploadsPerUser =
    options.maxConcurrentChunkUploadsPerUser ?? DEFAULT_MAX_CONCURRENT_CHUNK_UPLOADS;

  const combatHub = new CombatRealtimeHub({
    verifyRoomOwnership:
      options.combatHubOptions?.verifyRoomOwnership ??
      createFirestoreRoomOwnershipVerifier(),
    ...options.combatHubOptions,
  });

  function resolveUserBookPdf(uid: string, bookId: string) {
    return resolveUserPdfPaths(pdfsDir, uid, bookId, VALID_BOOK_IDS);
  }

  function loadUserPdfManifest(uid: string): Record<string, UploadedPdfMeta> {
    const probe = resolveUserPdfPaths(
      pdfsDir,
      uid,
      OFFICIAL_RULEBOOKS[0]?.id ?? 'rb-5e14-phb',
      VALID_BOOK_IDS
    );
    if (!probe) return {};
    try {
      if (!fs.existsSync(probe.manifestPath)) return {};
      const parsed = JSON.parse(fs.readFileSync(probe.manifestPath, 'utf-8')) as Record<
        string,
        UploadedPdfMeta
      >;
      const clean: Record<string, UploadedPdfMeta> = {};
      for (const [bookId, meta] of Object.entries(parsed)) {
        const paths = resolveUserBookPdf(uid, bookId);
        if (
          paths &&
          fs.existsSync(paths.pdfPath) &&
          meta &&
          typeof meta.fileName === 'string' &&
          (!meta.ownerUid || meta.ownerUid === uid)
        ) {
          clean[bookId] = { ...meta, ownerUid: uid };
        }
      }
      return clean;
    } catch {
      return {};
    }
  }

  function saveUserPdfManifest(
    uid: string,
    manifest: Record<string, UploadedPdfMeta>
  ): void {
    const probe = resolveUserPdfPaths(
      pdfsDir,
      uid,
      OFFICIAL_RULEBOOKS[0]?.id ?? 'rb-5e14-phb',
      VALID_BOOK_IDS
    );
    if (!probe) return;
    fs.mkdirSync(probe.userDir, { recursive: true });
    fs.writeFileSync(probe.manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');
  }

  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(applySecurityHeaders);
  app.use(
    createCorsMiddleware(options.allowedOrigins, {
      isProduction: options.isProduction,
    })
  );
  app.use(express.json({ limit: '5mb' }));

  // Prevent browsers, CDNs, or Service Workers from caching authenticated/dynamic API responses
  app.use('/api', (req, res, next) => {
    const policy = resolvePwaHttpCachePolicy(`/api${req.path || ''}`);
    res.setHeader('Cache-Control', policy.cacheControl);
    res.setHeader('Pragma', 'no-cache');
    if (policy.vary) {
      res.vary(policy.vary);
    }
    next();
  });

  const uploadLimiter = createRateLimiter({
    windowMs: options.uploadRateLimitWindowMs ?? 60_000,
    maxRequests: options.uploadRateLimitMax ?? 20,
    keyPrefix: 'pdf-mutation',
  });

  const pdfReadLimiter = createRateLimiter({
    windowMs: 60_000,
    maxRequests: options.pdfReadRateLimitMax ?? 30,
    keyPrefix: 'pdf-read',
  });

  const combatTicketLimiter = createRateLimiter({
    windowMs: 60_000,
    maxRequests: 60,
    keyPrefix: 'combat-ws-ticket',
  });

  const combatEventHttpLimiter = createRateLimiter({
    windowMs: 10_000,
    maxRequests: 60,
    keyPrefix: 'combat-http-event',
  });

  /**
   * Optional authentication for hybrid guest/authenticated routes.
   * - No Authorization header -> guest mode (req.authUser remains undefined).
   * - Authorization header present -> strictly verified; invalid/malformed tokens
   *   are rejected with 401 rather than silently downgraded.
   */
  async function optionalAuth(
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) {
    const rawHeader = req.header('authorization');
    if (!rawHeader) {
      next();
      return;
    }
    const token = extractBearerToken(rawHeader);
    if (!token) {
      res.status(401).json({
        error: 'Malformed Authorization header. Expected Bearer token.',
      });
      return;
    }
    const verified = await verifyToken(token);
    if (!verified) {
      res.status(401).json({
        error: 'Invalid or expired authentication session. Please sign in again.',
      });
      return;
    }
    (req as AuthedRequest).authUser = verified;
    next();
  }

  async function requireAuth(
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) {
    const token = extractBearerToken(req.header('authorization'));
    if (!token) {
      res.status(401).json({
        error: 'Authentication required. Please sign in with your MythosForge account.',
      });
      return;
    }
    const verified = await verifyToken(token);
    if (!verified) {
      res.status(401).json({
        error: 'Invalid or expired authentication session. Please sign in again.',
      });
      return;
    }
    (req as AuthedRequest).authUser = verified;
    next();
  }

  function requireVerifiedAuth(
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) {
    void requireAuth(req, res, () => {
      const user = getAuthUser(req);
      if (!isVerifiedAuthenticatedUser(user)) {
        res.status(403).json({
          error:
            'Email verification is required before modifying protected MythosForge files or cloud data.',
          code: 'EMAIL_UNVERIFIED',
        });
        return;
      }
      next();
    });
  }

  // Health check endpoints (Cloud Run / load balancer probes)
  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      persistence: 'cloud-firestore',
      realtimeMultiplayer: 'hybrid-ws-firestore',
      localFileStore: false,
    });
  });

  app.get('/healthz', (_req, res) => {
    res.status(200).json({ ok: true });
  });

  // Authenticated account identity (strictly derived from verified token; ignores client headers/query)
  app.get('/api/me', requireAuth, (req, res) => {
    const user = getAuthUser(req)!;
    res.setHeader('Cache-Control', 'private, no-store, no-cache, must-revalidate');
    res.json({
      user: {
        uid: user.uid,
        name: user.name,
        email: user.email,
        emailVerified: user.emailVerified,
        isAdmin: user.isAdmin,
      },
      personalRoomId: getPersonalRoomIdForUser(user.uid),
    });
  });

  // Authenticated server-side permission matrix & caller capability summary
  app.get('/api/permissions', requireAuth, (req, res) => {
    const user = getAuthUser(req)!;
    res.setHeader('Cache-Control', 'private, no-store, no-cache, must-revalidate');
    res.json({
      identity: {
        uid: user.uid,
        emailVerified: user.emailVerified,
        isAdmin: user.isAdmin,
        personalRoomId: getPersonalRoomIdForUser(user.uid),
      },
      capabilities: {
        canMutateCloudData: isVerifiedAuthenticatedUser(user),
        canUploadSourcebookPdfs: isVerifiedAuthenticatedUser(user),
        canDeleteOwnSourcebookPdfs: isVerifiedAuthenticatedUser(user),
        canTrustClientRoleClaims: false,
      },
      matrix: PERMISSION_MATRIX,
    });
  });

  // Serve legacy /src/assets/images/* URLs transparently from built dist/images or public/images
  const distImagesDir = path.join(__dirname, 'dist', 'images');
  const publicImagesDir = path.join(__dirname, 'public', 'images');
  app.use('/src/assets/images', (req, res, next) => {
    const activeDir = fs.existsSync(distImagesDir) ? distImagesDir : publicImagesDir;
    express.static(activeDir, { maxAge: '7d' })(req, res, next);
  });

  // Official Rules Compendium API (Read-only bundled catalog)
  app.get('/api/rules', (req, res) => {
    const system = sanitizeQueryParam(req.query.system, 24) || 'all';
    const category = sanitizeQueryParam(req.query.category, 48) || 'all';
    const book = sanitizeQueryParam(req.query.book, 64) || 'all';
    const bookType = sanitizeQueryParam(req.query.bookType, 48) || 'all';
    const q = sanitizeQueryParam(req.query.q, 120).toLowerCase();

    const filteredEntries = COMPENDIUM_ENTRIES.filter((entry) => {
      if (system !== 'all' && entry.system !== system) return false;
      if (category !== 'all' && entry.category !== category) return false;
      if (book !== 'all' && entry.bookId !== book) return false;
      if (q) {
        const hay = [
          entry.title,
          entry.summary,
          entry.sourceBook,
          ...entry.mechanics,
          ...entry.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const systemBooks = OFFICIAL_RULEBOOKS.filter(
      (b) => system === 'all' || b.system === system
    );

    const filteredBooks = systemBooks.filter((b) => {
      if (bookType !== 'all' && b.bookType !== bookType) return false;
      if (q) {
        const hay = [
          b.title,
          b.shortCode,
          b.bookType,
          b.scopeSummary,
          ...b.highlights,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    res.json({
      books: filteredBooks,
      allSystemBooks: systemBooks,
      totalBooksCount: OFFICIAL_RULEBOOKS.length,
      entries: filteredEntries,
      comparisons: EDITION_COMPARISONS,
      totalCount: COMPENDIUM_ENTRIES.length,
    });
  });

  // List ONLY the signed-in user's own uploaded sourcebook PDF documents
  app.get('/api/sourcebooks/pdfs', optionalAuth, (req, res) => {
    const user = getAuthUser(req);
    res.setHeader('Cache-Control', 'private, no-store, no-cache, must-revalidate');
    if (!user) {
      res.json({ uploaded: {} });
      return;
    }
    const decision = authorizeSourcebookFileAction(
      user,
      'list',
      user.uid,
      null,
      VALID_BOOK_IDS,
      pdfsDir
    );
    if (!decision.allowed) {
      res.status(decision.status).json({ error: decision.reason, code: decision.code });
      return;
    }
    res.json({ uploaded: loadUserPdfManifest(user.uid) });
  });

  // Serve or download a PDF document for ANY official sourcebook.
  // Authenticated users receive their own isolated upload if present; guests receive the generated reference PDF.
  app.get('/api/sourcebooks/:bookId/pdf', optionalAuth, pdfReadLimiter, (req, res) => {
    const bookId = sanitizeQueryParam(req.params.bookId, 64);
    const book = BOOK_BY_ID.get(bookId);
    if (!book) {
      res.status(404).json({ error: 'Sourcebook not found.' });
      return;
    }

    const user = getAuthUser(req);
    const isDownload = req.query.download === '1' || req.query.download === 'true';

    let pdfBuffer: Buffer;
    let filename: string;

    const userPaths = user ? resolveUserBookPdf(user.uid, book.id) : null;
    const uploadedMeta = user ? loadUserPdfManifest(user.uid)[book.id] : undefined;

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'private, no-store, no-cache, must-revalidate');

    if (
      user &&
      userPaths &&
      uploadedMeta &&
      uploadedMeta.ownerUid === user.uid &&
      fs.existsSync(userPaths.pdfPath)
    ) {
      const stat = fs.statSync(userPaths.pdfPath);
      filename = sanitizePdfFilename(uploadedMeta.fileName || `${book.shortCode}-${book.title}`);
      res.setHeader(
        'Content-Disposition',
        `${isDownload ? 'attachment' : 'inline'}; filename="${filename}"`
      );
      res.setHeader('Content-Length', String(stat.size));
      fs.createReadStream(userPaths.pdfPath).pipe(res);
      return;
    }

    const bookEntries = COMPENDIUM_ENTRIES.filter((entry) => entry.bookId === book.id);
    pdfBuffer = buildSourcebookReferencePdf(book, bookEntries);
    filename = sanitizePdfFilename(`${book.shortCode}-${book.title}-Reference.pdf`);
    res.setHeader(
      'Content-Disposition',
      `${isDownload ? 'attachment' : 'inline'}; filename="${filename}"`
    );
    res.setHeader('Content-Length', String(pdfBuffer.length));
    res.end(pdfBuffer);
  });

  // Chunked streaming PDF upload session store (supports up to 150 MB without RAM buffering or HTTP/1.1 32 MiB limit)
  interface ChunkedPdfUploadSession {
    uploadId: string;
    uid: string;
    bookId: string;
    fileName: string;
    totalBytes: number;
    totalChunks: number;
    nextExpectedChunk: number;
    receivedBytes: number;
    tempPath: string;
    targetPdfPath: string;
    createdAt: number;
  }
  const activeChunkedPdfUploads = new Map<string, ChunkedPdfUploadSession>();
  const chunkUploadLimiter = createRateLimiter({
    windowMs: 60_000,
    maxRequests: 160,
    keyPrefix: 'pdf-chunk',
  });

  function cleanupExpiredChunkedUploads() {
    const cutoff = Date.now() - 30 * 60 * 1000;
    for (const [id, sess] of activeChunkedPdfUploads.entries()) {
      if (sess.createdAt < cutoff) {
        activeChunkedPdfUploads.delete(id);
        void fs.promises.unlink(sess.tempPath).catch(() => {});
      }
    }
  }

  function countActiveChunkUploadsForUser(uid: string): number {
    let count = 0;
    for (const sess of activeChunkedPdfUploads.values()) {
      if (sess.uid === uid) count += 1;
    }
    return count;
  }

  function computeUserProjectedPdfBytes(
    uid: string,
    replacingBookId: string,
    incomingBytes: number
  ): number {
    const manifest = loadUserPdfManifest(uid);
    let total = 0;
    for (const [existingBookId, meta] of Object.entries(manifest)) {
      if (existingBookId !== replacingBookId && Number.isFinite(meta.sizeBytes)) {
        total += meta.sizeBytes;
      }
    }
    for (const sess of activeChunkedPdfUploads.values()) {
      if (sess.uid === uid && sess.bookId !== replacingBookId) {
        total += sess.totalBytes;
      }
    }
    return total + incomingBytes;
  }

  // Step 1 of chunked upload: initialize session and reserve temp .part file
  app.post(
    '/api/sourcebooks/:bookId/pdf/upload/init',
    requireVerifiedAuth,
    uploadLimiter,
    async (req, res) => {
      cleanupExpiredChunkedUploads();
      const user = getAuthUser(req)!;
      const bookId = sanitizeQueryParam(req.params.bookId, 64);
      const decision = authorizeSourcebookFileAction(
        user,
        'upload',
        user.uid,
        bookId,
        VALID_BOOK_IDS,
        pdfsDir
      );
      const book = BOOK_BY_ID.get(bookId);
      const userPaths = resolveUserBookPdf(user.uid, bookId);
      if (!decision.allowed || !book || !userPaths) {
        res.status(decision.allowed ? 404 : decision.status).json({
          error: decision.allowed ? 'Sourcebook not found.' : decision.reason,
          code: decision.code,
        });
        return;
      }

      if (countActiveChunkUploadsForUser(user.uid) >= maxConcurrentChunkUploadsPerUser) {
        res.status(429).json({
          error: `You already have ${maxConcurrentChunkUploadsPerUser} sourcebook uploads in progress. Please wait for one to finish or cancel it before starting another.`,
        });
        return;
      }

      const body = (req.body ?? {}) as Record<string, unknown>;
      const totalBytes = Number(body.totalBytes);
      const totalChunks = Number(body.totalChunks);
      const rawName =
        typeof body.fileName === 'string' && body.fileName.trim()
          ? body.fileName.trim()
          : `${book.shortCode}-${book.title}.pdf`;

      if (!Number.isFinite(totalBytes) || totalBytes < 16 || totalBytes > MAX_PDF_UPLOAD_BYTES) {
        res.status(400).json({
          error: `PDF size must be between 16 bytes and ${Math.round(MAX_PDF_UPLOAD_BYTES / (1024 * 1024))} MB.`,
        });
        return;
      }
      if (!Number.isInteger(totalChunks) || totalChunks < 1 || totalChunks > 64) {
        res.status(400).json({ error: 'Invalid chunk count.' });
        return;
      }

      const projectedBytes = computeUserProjectedPdfBytes(
        user.uid,
        book.id,
        Math.floor(totalBytes)
      );
      if (projectedBytes > maxUserPdfStorageBytes) {
        res.status(413).json({
          error: `Uploading this PDF would exceed your ${Math.round(maxUserPdfStorageBytes / (1024 * 1024))} MB sourcebook storage quota. Remove an existing uploaded PDF and try again.`,
        });
        return;
      }

      const uploadId = crypto.randomBytes(16).toString('hex');
      const safeName = sanitizePdfFilename(rawName);
      const tempPath = path.join(userPaths.userDir, `.upload-${uploadId}.part`);

      try {
        await fs.promises.mkdir(userPaths.userDir, { recursive: true });
        await fs.promises.writeFile(tempPath, Buffer.alloc(0));
        activeChunkedPdfUploads.set(uploadId, {
          uploadId,
          uid: user.uid,
          bookId: book.id,
          fileName: safeName,
          totalBytes: Math.floor(totalBytes),
          totalChunks,
          nextExpectedChunk: 0,
          receivedBytes: 0,
          tempPath,
          targetPdfPath: userPaths.pdfPath,
          createdAt: Date.now(),
        });
        res.status(201).json({
          ok: true,
          uploadId,
          chunkSizeBytes: PDF_UPLOAD_CHUNK_BYTES,
          maxBytes: MAX_PDF_UPLOAD_BYTES,
        });
      } catch (err) {
        console.error('Failed to initialize chunked PDF upload:', err);
        res.status(500).json({ error: 'Unable to initialize PDF upload session.' });
      }
    }
  );

  // Step 2 of chunked upload: append sequential 4-8 MB chunk directly to disk (non-blocking)
  app.put(
    '/api/sourcebooks/:bookId/pdf/upload/:uploadId/chunk/:index',
    requireVerifiedAuth,
    chunkUploadLimiter,
    express.raw({ type: 'application/octet-stream', limit: '8mb' }),
    async (req, res) => {
      const user = getAuthUser(req)!;
      const bookId = sanitizeQueryParam(req.params.bookId, 64);
      const uploadId = sanitizeQueryParam(req.params.uploadId, 64);
      const chunkIndex = Number.parseInt(req.params.index ?? '', 10);
      const session = activeChunkedPdfUploads.get(uploadId);

      if (!session || session.uid !== user.uid || session.bookId !== bookId) {
        res.status(404).json({ error: 'Upload session not found or expired.' });
        return;
      }
      if (!Number.isInteger(chunkIndex) || chunkIndex !== session.nextExpectedChunk) {
        res.status(409).json({
          error: `Unexpected chunk index ${chunkIndex}; expected ${session.nextExpectedChunk}.`,
        });
        return;
      }

      const chunkBuf = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
      if (chunkBuf.length === 0) {
        res.status(400).json({ error: 'Empty upload chunk.' });
        return;
      }

      const nextTotal = session.receivedBytes + chunkBuf.length;
      if (nextTotal > MAX_PDF_UPLOAD_BYTES || nextTotal > session.totalBytes + 1024) {
        activeChunkedPdfUploads.delete(uploadId);
        await fs.promises.unlink(session.tempPath).catch(() => {});
        res.status(413).json({
          error: `PDF exceeds maximum upload size of ${Math.round(MAX_PDF_UPLOAD_BYTES / (1024 * 1024))} MB.`,
        });
        return;
      }

      if (chunkIndex === 0) {
        const headerCheck = validatePdfUploadHeaderAndSize(
          chunkBuf,
          session.totalBytes,
          MAX_PDF_UPLOAD_BYTES
        );
        if (!headerCheck.valid) {
          activeChunkedPdfUploads.delete(uploadId);
          await fs.promises.unlink(session.tempPath).catch(() => {});
          res.status(400).json({ error: headerCheck.error });
          return;
        }
      }

      try {
        await fs.promises.appendFile(session.tempPath, chunkBuf);
        session.receivedBytes = nextTotal;
        session.nextExpectedChunk += 1;
        res.json({
          ok: true,
          chunkIndex,
          receivedBytes: session.receivedBytes,
          totalBytes: session.totalBytes,
        });
      } catch (err) {
        console.error('Failed writing PDF upload chunk:', err);
        res.status(500).json({ error: 'Failed to store PDF chunk.' });
      }
    }
  );

  // Step 3 of chunked upload: verify final size/signature and commit atomically (non-blocking)
  app.post(
    '/api/sourcebooks/:bookId/pdf/upload/:uploadId/complete',
    requireVerifiedAuth,
    uploadLimiter,
    async (req, res) => {
      const user = getAuthUser(req)!;
      const bookId = sanitizeQueryParam(req.params.bookId, 64);
      const uploadId = sanitizeQueryParam(req.params.uploadId, 64);
      const session = activeChunkedPdfUploads.get(uploadId);

      if (!session || session.uid !== user.uid || session.bookId !== bookId) {
        res.status(404).json({ error: 'Upload session not found or expired.' });
        return;
      }

      if (session.nextExpectedChunk !== session.totalChunks || !fs.existsSync(session.tempPath)) {
        res.status(400).json({ error: 'Upload is incomplete. Please retry.' });
        return;
      }

      try {
        const stat = await fs.promises.stat(session.tempPath);
        const headerBuf = Buffer.alloc(16);
        const fh = await fs.promises.open(session.tempPath, 'r');
        try {
          await fh.read(headerBuf, 0, Math.min(16, stat.size), 0);
        } finally {
          await fh.close();
        }

        const validation = validatePdfUploadHeaderAndSize(
          headerBuf,
          stat.size,
          MAX_PDF_UPLOAD_BYTES
        );
        if (!validation.valid) {
          activeChunkedPdfUploads.delete(uploadId);
          await fs.promises.unlink(session.tempPath).catch(() => {});
          res.status(400).json({ error: validation.error });
          return;
        }

        await fs.promises.rename(session.tempPath, session.targetPdfPath);
        activeChunkedPdfUploads.delete(uploadId);

        const manifest = loadUserPdfManifest(user.uid);
        const meta: UploadedPdfMeta = {
          fileName: session.fileName,
          sizeBytes: stat.size,
          uploadedAt: new Date().toISOString(),
          ownerUid: user.uid,
        };
        manifest[bookId] = meta;
        saveUserPdfManifest(user.uid, manifest);

        res.status(201).json({ ok: true, bookId, uploaded: meta });
      } catch (err) {
        console.error('Failed to finalize chunked PDF upload:', err);
        res.status(500).json({ error: 'Unable to finalize PDF upload.' });
      }
    }
  );

  // Abort & clean up an in-progress chunked PDF upload
  app.delete(
    '/api/sourcebooks/:bookId/pdf/upload/:uploadId',
    requireVerifiedAuth,
    uploadLimiter,
    async (req, res) => {
      const user = getAuthUser(req)!;
      const uploadId = sanitizeQueryParam(req.params.uploadId, 64);
      const session = activeChunkedPdfUploads.get(uploadId);
      if (session && session.uid === user.uid) {
        activeChunkedPdfUploads.delete(uploadId);
        await fs.promises.unlink(session.tempPath).catch(() => {});
      }
      res.json({ ok: true });
    }
  );

  // Single-request upload fallback for small PDFs (<= 30 MB) strictly into the verified user's isolated directory
  app.post(
    '/api/sourcebooks/:bookId/pdf',
    requireVerifiedAuth,
    uploadLimiter,
    express.raw({ type: 'application/pdf', limit: '30mb' }),
    async (req, res) => {
      const user = getAuthUser(req)!;
      const bookId = sanitizeQueryParam(req.params.bookId, 64);
      const decision = authorizeSourcebookFileAction(
        user,
        'upload',
        user.uid,
        bookId,
        VALID_BOOK_IDS,
        pdfsDir
      );
      const book = BOOK_BY_ID.get(bookId);
      const userPaths = resolveUserBookPdf(user.uid, bookId);
      if (!decision.allowed || !book || !userPaths) {
        res.status(decision.allowed ? 404 : decision.status).json({
          error: decision.allowed ? 'Sourcebook not found.' : decision.reason,
          code: decision.code,
        });
        return;
      }

      const bodyBuf = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
      const validation = validatePdfUploadBuffer(bodyBuf);
      if (!validation.valid) {
        res.status(400).json({ error: validation.error });
        return;
      }

      const projectedBytes = computeUserProjectedPdfBytes(
        user.uid,
        book.id,
        bodyBuf.length
      );
      if (projectedBytes > maxUserPdfStorageBytes) {
        res.status(413).json({
          error: `Uploading this PDF would exceed your ${Math.round(maxUserPdfStorageBytes / (1024 * 1024))} MB sourcebook storage quota. Remove an existing uploaded PDF and try again.`,
        });
        return;
      }

      let rawName = `${book.shortCode}-${book.title}.pdf`;
      const headerName = req.header('x-file-name');
      if (headerName) {
        try {
          rawName = decodeURIComponent(headerName);
        } catch {
          rawName = headerName;
        }
      }
      const safeName = sanitizePdfFilename(rawName);

      try {
        await fs.promises.mkdir(userPaths.userDir, { recursive: true });
        await fs.promises.writeFile(userPaths.pdfPath, bodyBuf);

        const manifest = loadUserPdfManifest(user.uid);
        const meta: UploadedPdfMeta = {
          fileName: safeName,
          sizeBytes: bodyBuf.length,
          uploadedAt: new Date().toISOString(),
          ownerUid: user.uid,
        };
        manifest[book.id] = meta;
        saveUserPdfManifest(user.uid, manifest);

        res.status(201).json({ ok: true, bookId: book.id, uploaded: meta });
      } catch (err) {
        console.error('Failed to store uploaded PDF:', err);
        res.status(500).json({ error: 'Unable to save PDF file.' });
      }
    }
  );

  // Delete ONLY the verified authenticated user's own uploaded sourcebook PDF
  app.delete(
    '/api/sourcebooks/:bookId/pdf',
    requireVerifiedAuth,
    uploadLimiter,
    (req, res) => {
      const user = getAuthUser(req)!;
      const bookId = sanitizeQueryParam(req.params.bookId, 64);
      const decision = authorizeSourcebookFileAction(
        user,
        'delete',
        user.uid,
        bookId,
        VALID_BOOK_IDS,
        pdfsDir
      );
      const userPaths = resolveUserBookPdf(user.uid, bookId);
      if (!decision.allowed || !userPaths) {
        res.status(decision.allowed ? 404 : decision.status).json({
          error: decision.allowed ? 'Sourcebook not found.' : decision.reason,
          code: decision.code,
        });
        return;
      }

      try {
        const manifest = loadUserPdfManifest(user.uid);
        if (manifest[bookId] && manifest[bookId].ownerUid !== user.uid) {
          res.status(403).json({
            error: 'Cannot delete a file owned by another user.',
          });
          return;
        }
        if (fs.existsSync(userPaths.pdfPath)) {
          fs.unlinkSync(userPaths.pdfPath);
        }
        if (manifest[bookId]) {
          delete manifest[bookId];
          saveUserPdfManifest(user.uid, manifest);
        }
        res.json({ ok: true, bookId });
      } catch (err) {
        console.error('Failed to delete uploaded PDF:', err);
        res.status(500).json({ error: 'Unable to remove PDF file.' });
      }
    }
  );

  // Multi-Edition Monster Codex Search API (Read-only bundled catalog)
  app.get('/api/monsters', (req, res) => {
    const systemRaw = sanitizeQueryParam(req.query.system, 24) || 'all';
    const system =
      systemRaw === '5e-2014' ||
      systemRaw === '5e-2024' ||
      systemRaw === 'pf1e' ||
      systemRaw === 'pf2e'
        ? systemRaw
        : 'all';
    const sourceBook = sanitizeQueryParam(req.query.book, 80) || 'all';
    const creatureType = (sanitizeQueryParam(req.query.type, 40) || 'all') as
      | CreatureType
      | 'all';
    const query = sanitizeQueryParam(req.query.q, 120);

    const monsters = searchMonsterCodex(MONSTER_CODEX, {
      query,
      system,
      sourceBook,
      creatureType,
    });
    const books = getCodexBooksForSystem(MONSTER_CODEX, system);

    res.json({
      monsters,
      books,
      totalCount: MONSTER_CODEX.length,
    });
  });

  // Multi-Edition NPC Codex Search API (Read-only bundled catalog)
  app.get('/api/npcs', (req, res) => {
    const systemRaw = sanitizeQueryParam(req.query.system, 24) || 'all';
    const system =
      systemRaw === '5e-2014' ||
      systemRaw === '5e-2024' ||
      systemRaw === 'pf1e' ||
      systemRaw === 'pf2e'
        ? systemRaw
        : 'all';
    const sourceBook = sanitizeQueryParam(req.query.book, 80) || 'all';
    const role = (sanitizeQueryParam(req.query.role, 40) || 'all') as
      | NpcRoleCategory
      | 'all';
    const query = sanitizeQueryParam(req.query.q, 120);

    const npcs = searchNpcCodex(NPC_CODEX, {
      query,
      system,
      sourceBook,
      role,
    });
    const books = getNpcBooksForSystem(NPC_CODEX, system);
    const roles = getNpcRoles(NPC_CODEX);

    res.json({
      npcs,
      books,
      roles,
      totalCount: NPC_CODEX.length,
    });
  });

  // Campaign Module Catalog Search API (Read-only bundled catalog)
  app.get('/api/campaign-modules', (req, res) => {
    const sysParam = sanitizeQueryParam(req.query.system, 24) as GameSystem;
    const query = sanitizeQueryParam(req.query.q, 120);
    const compatParam = (sanitizeQueryParam(req.query.compatibility, 24) ||
      'all') as ModuleCompatibilityFilter;
    const compatibility: ModuleCompatibilityFilter =
      compatParam === 'exclusive' || compatParam === 'cross-edition'
        ? compatParam
        : 'all';

    if (!VALID_GAME_SYSTEMS.includes(sysParam)) {
      res.status(400).json({
        error: 'A valid edition (5e-2014, 5e-2024, pf1e, or pf2e) is required.',
      });
      return;
    }

    const modules = searchCampaignModules(CAMPAIGN_MODULES, {
      system: sysParam,
      query,
      compatibility,
    });
    const counts = getCompatibleModuleCounts(CAMPAIGN_MODULES, sysParam);
    res.json({
      modules,
      counts,
      totalCatalogCount: CAMPAIGN_MODULES.length,
    });
  });

  // ============================================================================
  // Phase 4: Authenticated Server-Authoritative Real-Time Combat Multiplayer API
  // ============================================================================
  app.post(
    '/api/combat/ws-ticket',
    requireVerifiedAuth,
    combatTicketLimiter,
    async (req, res) => {
      try {
        const user = getAuthUser(req)!;
        res.setHeader('Cache-Control', 'private, no-store, no-cache, must-revalidate');
        const body = (req.body && typeof req.body === 'object' ? req.body : {}) as {
          roomId?: unknown;
          characterId?: unknown;
          bootstrapRoom?: Partial<CombatRoomState> & { memberUids?: string[] };
          bootstrapMembers?: unknown;
        };
        const result = await combatHub.issueWsTicket(user, {
          roomId: typeof body.roomId === 'string' ? body.roomId : '',
          characterId: typeof body.characterId === 'string' ? body.characterId : undefined,
          bootstrapRoom:
            body.bootstrapRoom && typeof body.bootstrapRoom === 'object'
              ? body.bootstrapRoom
              : undefined,
          bootstrapMembers: Array.isArray(body.bootstrapMembers)
            ? body.bootstrapMembers.filter((u): u is string => typeof u === 'string')
            : undefined,
        });
        if (!result.ok) {
          res.status(result.status).json({ error: result.error, code: result.code });
          return;
        }
        res.status(200).json({
          ticket: result.ticket,
          roomId: result.roomId,
          role: result.role,
          stateVersion: result.stateVersion,
          wsPath: result.wsPath,
        });
      } catch (err) {
        console.error('Failed issuing combat WebSocket ticket:', err);
        res.status(500).json({ error: 'Unable to initialize combat room connection.' });
      }
    }
  );

  app.get('/api/combat/rooms/:roomId/state', requireVerifiedAuth, (req, res) => {
    const user = getAuthUser(req)!;
    res.setHeader('Cache-Control', 'private, no-store, no-cache, must-revalidate');
    const roomId = sanitizeQueryParam(req.params.roomId, 128);
    const sinceSeqRaw = sanitizeQueryParam(req.query.sinceSeq, 16);
    const sinceSeq = /^\d+$/.test(sinceSeqRaw)
      ? Number.parseInt(sinceSeqRaw, 10)
      : undefined;

    const snap = combatHub.getRoomSnapshotForActor(user, roomId, sinceSeq);
    if (!snap.ok) {
      res.status(snap.status).json({ error: snap.error });
      return;
    }
    res.json({
      roomId,
      role: snap.role,
      stateVersion: snap.stateVersion,
      room: snap.room,
      presence: snap.presence,
      missedEvents: snap.missedEvents,
      requiresFullResync: snap.requiresFullResync,
    });
  });

  app.post(
    '/api/combat/rooms/:roomId/events',
    requireVerifiedAuth,
    combatEventHttpLimiter,
    (req, res) => {
      const user = getAuthUser(req)!;
      res.setHeader('Cache-Control', 'private, no-store, no-cache, must-revalidate');
      const roomId = sanitizeQueryParam(req.params.roomId, 128);
      const body = (req.body && typeof req.body === 'object' ? req.body : {}) as {
        eventId?: unknown;
        type?: unknown;
        payload?: Record<string, unknown>;
      };

      const result = combatHub.applyCombatEvent({
        actor: user,
        roomId,
        eventId: typeof body.eventId === 'string' ? body.eventId : undefined,
        eventType: typeof body.type === 'string' ? body.type : '',
        payload:
          body.payload && typeof body.payload === 'object' && !Array.isArray(body.payload)
            ? body.payload
            : {},
      });

      if (!result.ok) {
        if (result.retryAfterMs) {
          res.setHeader(
            'Retry-After',
            String(Math.max(1, Math.ceil(result.retryAfterMs / 1000)))
          );
        }
        res.status(result.status).json({
          error: result.message,
          code: result.code,
          eventId: result.eventId,
          retryAfterMs: result.retryAfterMs,
        });
        return;
      }

      res.status(200).json({
        ok: true,
        eventId: result.eventId,
        seq: result.seq,
        duplicate: Boolean(result.duplicate),
        room: result.room,
      });
    }
  );

  app.post(
    '/api/combat/rooms/:roomId/members',
    requireVerifiedAuth,
    combatEventHttpLimiter,
    (req, res) => {
      const user = getAuthUser(req)!;
      res.setHeader('Cache-Control', 'private, no-store, no-cache, must-revalidate');
      const roomId = sanitizeQueryParam(req.params.roomId, 128);
      const body = (req.body && typeof req.body === 'object' ? req.body : {}) as {
        memberUids?: unknown;
        characterOwners?: Array<{
          characterId: string;
          ownerUid: string;
          name?: string;
        }>;
      };
      const memberUids = Array.isArray(body.memberUids)
        ? body.memberUids.filter((u): u is string => typeof u === 'string')
        : [];
      const result = combatHub.syncRoomMembers(
        user,
        roomId,
        memberUids,
        Array.isArray(body.characterOwners) ? body.characterOwners : undefined
      );
      if (!result.ok) {
        res.status(result.status).json({ error: result.error });
        return;
      }
      res.json({ ok: true, memberCount: result.memberCount });
    }
  );

  // Legacy local-file persistence & unauthenticated room-event routes are decommissioned in favor of Cloud Firestore + /api/combat/*
  const DECOMMISSIONED_ROUTES = [
    '/api/characters',
    '/api/campaigns',
    '/api/maps',
    '/api/rooms',
    '/api/presence',
    '/api/homebrew',
    '/api/ws-ticket',
  ];
  for (const prefix of DECOMMISSIONED_ROUTES) {
    app.use(prefix, (_req, res) => {
      res.status(410).json({
        error:
          'Local JSON file storage has been decommissioned. Persistent user data is stored in Cloud Firestore.',
      });
    });
  }

  return { app, pdfsDir, combatHub };
}

const STATIC_ASSET_EXT_RE =
  /\.(?:js|mjs|cjs|css|map|jpg|jpeg|png|gif|webp|avif|svg|ico|pdf|woff|woff2|ttf|otf|wasm|json|webmanifest)$/i;

function mountProductionStatic(
  app: express.Express,
  distDir: string,
  distIndex: string
) {
  app.use(
    express.static(distDir, {
      index: 'index.html',
      setHeaders: (res, filePath) => {
        const relPath =
          '/' + path.relative(distDir, filePath).split(path.sep).join('/');
        const policy = resolvePwaHttpCachePolicy(relPath);
        res.setHeader('Cache-Control', policy.cacheControl);
        if (policy.contentType) {
          res.setHeader('Content-Type', policy.contentType);
        }
      },
    })
  );
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });
  app.get('*', (req, res) => {
    if (STATIC_ASSET_EXT_RE.test(req.path)) {
      res.status(404).send('Asset not found.');
      return;
    }
    if (fs.existsSync(distIndex)) {
      res.setHeader('Cache-Control', resolvePwaHttpCachePolicy('/index.html').cacheControl);
      res.sendFile(distIndex);
    } else {
      res.status(503).send('Application build not found. Run npm run build first.');
    }
  });
}

export function resolveServerBindConfig(
  argv: string[] = process.argv.slice(2),
  env: NodeJS.ProcessEnv = process.env,
  isDevScript = false
): { port: number; host: string } {
  let cliPort: number | null = null;
  let cliHost: string | null = null;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--port' || arg === '-p') {
      const nextVal = Number(argv[i + 1]);
      if (Number.isInteger(nextVal) && nextVal > 0 && nextVal <= 65535) {
        cliPort = nextVal;
        i += 1;
      }
    } else if (arg.startsWith('--port=')) {
      const nextVal = Number(arg.slice('--port='.length));
      if (Number.isInteger(nextVal) && nextVal > 0 && nextVal <= 65535) {
        cliPort = nextVal;
      }
    } else if (arg === '--host' || arg === '-H') {
      const nextHost = (argv[i + 1] || '').trim();
      if (nextHost) {
        cliHost = nextHost;
        i += 1;
      }
    } else if (arg.startsWith('--host=')) {
      const nextHost = arg.slice('--host='.length).trim();
      if (nextHost) {
        cliHost = nextHost;
      }
    }
  }

  const envPortRaw = Number(env.PORT);
  const validEnvPort =
    Number.isInteger(envPortRaw) && envPortRaw > 0 && envPortRaw <= 65535
      ? envPortRaw
      : null;

  // In dev mode, default to 3000 unless --port was explicitly passed (avoids parent proxy PORT=8080 collisions).
  // In production (`npm start`), honor process.env.PORT (e.g. Cloud Run) unless --port overrides it.
  const port = cliPort ?? (isDevScript ? 3000 : validEnvPort ?? 3000);
  const host = cliHost ?? '0.0.0.0';
  return { port, host };
}

async function startServer() {
  const { app, combatHub } = createMythosForgeApp();
  const server = http.createServer(app);

  server.on('error', (err) => {
    console.error('HTTP server error:', err);
  });

  function gracefulShutdown(signal: string) {
    console.log(`MythosForge stateless server received ${signal}, shutting down...`);
    combatHub.close();
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 3000).unref?.();
  }

  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));

  const distDir = path.join(__dirname, 'dist');
  const distIndex = path.join(distDir, 'index.html');
  const isDevScript =
    process.env.npm_lifecycle_event === 'dev' ||
    process.env.NODE_ENV === 'development' ||
    process.argv.some((a) => a === '--port' || a.startsWith('--port='));
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    process.env.npm_lifecycle_event === 'start' ||
    (!isDevScript && fs.existsSync(distIndex));
  const { port: PORT, host: HOST } = resolveServerBindConfig(
    process.argv.slice(2),
    process.env,
    !isProduction
  );

  // Delegate authenticated /ws/combat upgrades to CombatRealtimeHub;
  // reject legacy unauthenticated /ws, /api/ws, and ?role=GM attempts.
  attachWebSocketUpgradeGuard(server, {
    isProduction,
    handleAuthorizedUpgrade: (req, socket, head) =>
      combatHub.handleUpgrade(req, socket, head),
  });

  if (!isProduction) {
    try {
      const { createServer: createViteServer } = await import('vite');
      const hmrDisabled = process.env.DISABLE_HMR === 'true';
      const vite = await createViteServer({
        server: {
          middlewareMode: true,
          hmr: !hmrDisabled,
          ws: { server },
        },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } catch (err) {
      if (fs.existsSync(distIndex)) {
        console.warn('Vite dev middleware unavailable, serving built dist/:', err);
        mountProductionStatic(app, distDir, distIndex);
      } else {
        throw err;
      }
    }
  } else {
    mountProductionStatic(app, distDir, distIndex);
  }

  app.use(
    (
      err: unknown,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction
    ) => {
      console.error('Unhandled Express error:', err);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Internal server error.' });
      }
    }
  );

  server.listen(PORT, HOST, () => {
    console.log(
      `MythosForge stateless server (${isProduction ? 'production' : 'development'}) listening on http://${HOST}:${PORT}`
    );
  });
}

const isMainModule =
  Boolean(process.argv[1]) &&
  path.resolve(process.argv[1]) === path.resolve(__filename);

if (isMainModule) {
  startServer().catch((err) => {
    console.error('Failed to start MythosForge server:', err);
    process.exit(1);
  });
}
